import type { Vector2D, VehicleState, Track, CheckpointPosition, CollisionBox } from '@/types';
import { PHYSICS } from '@/types';

export class RacingEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private vehicles: Map<string, VehicleState> = new Map();
  private track: Track | null = null;
  private animationId: number | null = null;
  private lastUpdate: number = 0;
  
  // Input state
  private keys: Set<string> = new Set();
  private touchControls = {
    left: false,
    right: false,
    accelerate: false,
    brake: false,
  };
  
  // Callbacks
  private onCheckpointReached?: (checkpointId: string) => void;
  private onLapCompleted?: (lapNumber: number) => void;
  
  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not get 2D context');
    this.ctx = ctx;
    
    this.setupCanvas();
    this.setupInputHandlers();
  }
  
  private setupCanvas() {
    const resize = () => {
      const parent = this.canvas.parentElement;
      if (!parent) return;
      
      this.canvas.width = parent.clientWidth;
      this.canvas.height = parent.clientHeight;
    };
    
    resize();
    window.addEventListener('resize', resize);
  }
  
  private setupInputHandlers() {
    // Keyboard
    window.addEventListener('keydown', (e) => {
      this.keys.add(e.key.toLowerCase());
    });
    
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.key.toLowerCase());
    });
    
    // Touch controls (handled by React components)
  }
  
  public setTrack(track: Track) {
    this.track = track;
  }
  
  public addVehicle(id: string, participantId: string, startPosition: Vector2D) {
    const vehicle: VehicleState = {
      id,
      participant_id: participantId,
      position: { ...startPosition },
      velocity: { x: 0, y: 0 },
      rotation: 0,
      speed: 0,
      lap: 0,
      last_checkpoint: -1,
      active_power_ups: [],
      is_boosting: false,
      is_shielded: false,
    };
    
    this.vehicles.set(id, vehicle);
  }
  
  public removeVehicle(id: string) {
    this.vehicles.delete(id);
  }
  
  public getVehicle(id: string): VehicleState | undefined {
    return this.vehicles.get(id);
  }
  
  public updateVehiclePosition(id: string, position: Vector2D, rotation: number) {
    const vehicle = this.vehicles.get(id);
    if (vehicle) {
      vehicle.position = position;
      vehicle.rotation = rotation;
    }
  }
  
  public setTouchControls(controls: typeof this.touchControls) {
    this.touchControls = controls;
  }
  
  public setOnCheckpointReached(callback: (checkpointId: string) => void) {
    this.onCheckpointReached = callback;
  }
  
  public setOnLapCompleted(callback: (lapNumber: number) => void) {
    this.onLapCompleted = callback;
  }
  
  public start() {
    this.lastUpdate = performance.now();
    this.gameLoop();
  }
  
  public stop() {
    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }
  
  public pause() {
    this.stop();
  }
  
  public resume() {
    this.start();
  }
  
  private gameLoop = (timestamp: number = performance.now()) => {
    const deltaTime = Math.min((timestamp - this.lastUpdate) / 1000, 0.1); // Cap at 100ms
    this.lastUpdate = timestamp;
    
    this.update(deltaTime);
    this.render();
    
    this.animationId = requestAnimationFrame(this.gameLoop);
  };
  
  private update(deltaTime: number) {
    this.vehicles.forEach((vehicle, id) => {
      // Only update player vehicle based on input
      if (id === 'player') {
        this.updatePlayerVehicle(vehicle, deltaTime);
        this.checkCheckpoints(vehicle);
      }
    });
  }
  
  private updatePlayerVehicle(vehicle: VehicleState, deltaTime: number) {
    const isAccelerating = this.keys.has('arrowup') || 
                          this.keys.has('w') || 
                          this.touchControls.accelerate;
    const isBraking = this.keys.has('arrowdown') || 
                      this.keys.has('s') || 
                      this.touchControls.brake;
    const isTurningLeft = this.keys.has('arrowleft') || 
                          this.keys.has('a') || 
                          this.touchControls.left;
    const isTurningRight = this.keys.has('arrowright') || 
                           this.keys.has('d') || 
                           this.touchControls.right;
    
    // Speed update
    const boostMultiplier = vehicle.is_boosting ? PHYSICS.BOOST_MULTIPLIER : 1;
    const maxSpeed = PHYSICS.MAX_SPEED * boostMultiplier;
    
    if (isAccelerating) {
      vehicle.speed = Math.min(vehicle.speed + PHYSICS.ACCELERATION, maxSpeed);
    } else if (isBraking) {
      vehicle.speed = Math.max(vehicle.speed - PHYSICS.DECELERATION * 2, -maxSpeed * 0.5);
    } else {
      vehicle.speed *= PHYSICS.FRICTION;
    }
    
    // Rotation update (only when moving)
    if (Math.abs(vehicle.speed) > 0.1) {
      if (isTurningLeft) {
        vehicle.rotation -= PHYSICS.TURN_SPEED * Math.sign(vehicle.speed);
      }
      if (isTurningRight) {
        vehicle.rotation += PHYSICS.TURN_SPEED * Math.sign(vehicle.speed);
      }
    }
    
    // Normalize rotation
    vehicle.rotation = ((vehicle.rotation % 360) + 360) % 360;
    
    // Convert rotation to velocity
    const rad = (vehicle.rotation * Math.PI) / 180;
    vehicle.velocity.x = Math.cos(rad) * vehicle.speed;
    vehicle.velocity.y = Math.sin(rad) * vehicle.speed;
    
    // Update position
    vehicle.position.x += vehicle.velocity.x;
    vehicle.position.y += vehicle.velocity.y;
    
    // Boundary collision (simple wrap-around for now)
    if (vehicle.position.x < 0) vehicle.position.x = this.canvas.width;
    if (vehicle.position.x > this.canvas.width) vehicle.position.x = 0;
    if (vehicle.position.y < 0) vehicle.position.y = this.canvas.height;
    if (vehicle.position.y > this.canvas.height) vehicle.position.y = 0;
  }
  
  private checkCheckpoints(vehicle: VehicleState) {
    if (!this.track) return;
    
    const checkpoints = this.track.layout_data.checkpoints;
    
    checkpoints.forEach((checkpoint, index) => {
      if (index === vehicle.last_checkpoint + 1 || 
          (index === 0 && vehicle.last_checkpoint === checkpoints.length - 1)) {
        
        const distance = Math.sqrt(
          Math.pow(vehicle.position.x - checkpoint.position.x, 2) +
          Math.pow(vehicle.position.y - checkpoint.position.y, 2)
        );
        
        if (distance < checkpoint.trigger_radius) {
          vehicle.last_checkpoint = index;
          
          if (this.onCheckpointReached) {
            this.onCheckpointReached(checkpoint.id);
          }
          
          // Check if lap completed
          if (index === checkpoints.length - 1) {
            vehicle.lap++;
            vehicle.last_checkpoint = -1;
            
            if (this.onLapCompleted) {
              this.onLapCompleted(vehicle.lap);
            }
          }
        }
      }
    });
  }
  
  private render() {
    // Clear canvas
    this.ctx.fillStyle = '#0A0A0A';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Draw track
    this.drawTrack();
    
    // Draw checkpoints
    this.drawCheckpoints();
    
    // Draw vehicles
    this.vehicles.forEach((vehicle) => {
      this.drawVehicle(vehicle);
    });
    
    // Draw UI overlay
    this.drawUI();
  }
  
  private drawTrack() {
    if (!this.track) return;
    
    const ctx = this.ctx;
    
    // Draw track boundaries (simple circuit for now)
    ctx.strokeStyle = '#2A2A2A';
    ctx.lineWidth = 100;
    ctx.beginPath();
    
    const centerX = this.canvas.width / 2;
    const centerY = this.canvas.height / 2;
    const radiusX = this.canvas.width / 3;
    const radiusY = this.canvas.height / 3;
    
    ctx.ellipse(centerX, centerY, radiusX, radiusY, 0, 0, Math.PI * 2);
    ctx.stroke();
    
    // Draw racing lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 2;
    ctx.setLineDash([10, 10]);
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, radiusX, radiusY, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Draw start/finish line
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY - radiusY - 50);
    ctx.lineTo(centerX, centerY - radiusY + 50);
    ctx.stroke();
    
    // Checkered pattern
    const checkSize = 10;
    for (let i = 0; i < 5; i++) {
      for (let j = 0; j < 2; j++) {
        ctx.fillStyle = (i + j) % 2 === 0 ? '#FFFFFF' : '#000000';
        ctx.fillRect(
          centerX - 4 + i * checkSize,
          centerY - radiusY - 50 + j * checkSize,
          checkSize,
          checkSize
        );
      }
    }
  }
  
  private drawCheckpoints() {
    if (!this.track) return;
    
    const ctx = this.ctx;
    
    this.track.layout_data.checkpoints.forEach((checkpoint, index) => {
      ctx.fillStyle = 'rgba(0, 217, 255, 0.3)';
      ctx.beginPath();
      ctx.arc(checkpoint.position.x, checkpoint.position.y, checkpoint.trigger_radius, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.fillStyle = '#00D9FF';
      ctx.font = 'bold 16px Orbitron';
      ctx.textAlign = 'center';
      ctx.fillText(`${index + 1}`, checkpoint.position.x, checkpoint.position.y + 5);
    });
  }
  
  private drawVehicle(vehicle: VehicleState) {
    const ctx = this.ctx;
    const isPlayer = vehicle.id === 'player';
    
    ctx.save();
    ctx.translate(vehicle.position.x, vehicle.position.y);
    ctx.rotate((vehicle.rotation * Math.PI) / 180);
    
    // Vehicle body
    const width = 30;
    const height = 50;
    
    // Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.fillRect(-width / 2 + 2, -height / 2 + 2, width, height);
    
    // Main body
    ctx.fillStyle = isPlayer ? '#E63946' : '#00D9FF';
    ctx.fillRect(-width / 2, -height / 2, width, height);
    
    // Spoiler
    ctx.fillStyle = isPlayer ? '#C1121F' : '#00B8D4';
    ctx.fillRect(-width / 2 - 5, -height / 2, width + 10, 10);
    
    // Windows
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(-width / 2 + 5, -height / 2 + 15, width - 10, 15);
    
    // Boost effect
    if (vehicle.is_boosting) {
      ctx.strokeStyle = '#FFD60A';
      ctx.lineWidth = 3;
      ctx.strokeRect(-width / 2 - 2, -height / 2 - 2, width + 4, height + 4);
      
      // Flame trail
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = `rgba(255, 214, 10, ${0.7 - i * 0.2})`;
        ctx.beginPath();
        ctx.arc(0, height / 2 + i * 10, 5 - i, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    // Player indicator
    if (isPlayer) {
      ctx.fillStyle = '#06FFA5';
      ctx.font = 'bold 12px Orbitron';
      ctx.textAlign = 'center';
      ctx.fillText('YOU', 0, -height / 2 - 10);
    }
    
    ctx.restore();
  }
  
  private drawUI() {
    const playerVehicle = this.vehicles.get('player');
    if (!playerVehicle) return;
    
    const ctx = this.ctx;
    
    // Speed indicator
    const speed = Math.abs(playerVehicle.speed);
    const speedPercent = (speed / PHYSICS.MAX_SPEED) * 100;
    
    ctx.fillStyle = 'rgba(10, 10, 10, 0.8)';
    ctx.fillRect(20, this.canvas.height - 100, 150, 80);
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 12px Orbitron';
    ctx.fillText('SPEED', 30, this.canvas.height - 80);
    
    ctx.fillStyle = speed > PHYSICS.MAX_SPEED * 0.7 ? '#E63946' : '#00D9FF';
    ctx.font = 'bold 24px Orbitron';
    ctx.fillText(`${Math.round(speedPercent)}`, 30, this.canvas.height - 50);
    
    // Lap counter
    ctx.fillStyle = 'rgba(10, 10, 10, 0.8)';
    ctx.fillRect(this.canvas.width - 170, 20, 150, 60);
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 14px Orbitron';
    ctx.fillText('LAP', this.canvas.width - 160, 45);
    
    ctx.fillStyle = '#00D9FF';
    ctx.font = 'bold 28px Orbitron';
    ctx.fillText(`${playerVehicle.lap + 1}/3`, this.canvas.width - 80, 60);
  }
  
  public destroy() {
    this.stop();
    this.vehicles.clear();
  }
}
