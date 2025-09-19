import { VisualizationEvent } from "../components/FeatureProcessor";

export class CircleBarLayer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private isPlaying: boolean = false;
  private animationFrameId: number | null = null;
  private barCount: number = 128; // Number of bars in the circle
  private barData: number[] = new Array(128).fill(0); // Current bar heights
  private smoothedData: number[] = new Array(128).fill(0); // Smoothed bar heights

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Unable to get 2D context');
    }
    this.ctx = ctx;
  }

  public update(event: VisualizationEvent): void {
    if (!this.isPlaying) return;

    // Update bar data based on spectral data
    const centerX = this.canvas.width / 2;
    const centerY = this.canvas.height / 2;
    
    // Convert linear bar data to circular arrangement
    this.draw(centerX, centerY, event);
  }

  private draw(centerX: number, centerY: number, event: VisualizationEvent): void {
    // Do not clear canvas to preserve other layers - only draw the bars
    
    // 根据规范设置基础半径为画布最小尺寸的30%
    const baseRadius = Math.min(this.canvas.width, this.canvas.height) * 0.3; 
    // 根据数据文件中的rms值范围调整缩放因子，防止变得太大
    const rmsNormalized = Math.max(0, Math.min(1.2, event.rms / 0.1)); // 增加归一化因子至0.1并应用双向截断
    // 根据规范，半径变化范围控制在±40像素内
    const radiusVariation = (rmsNormalized - 0.5) * 80; // 调整为±40像素变化范围
    // 根据规范设置最小半径80像素和最大半径为基础半径1.3倍的限制
    const radius = Math.max(80, Math.min(baseRadius + radiusVariation, baseRadius * 1.3)); 
    
    const barWidth = (Math.PI * 2) / this.barCount; // Width of each bar in radians
    
    // Update bar data with new values from multiple features
    for (let i = 0; i < this.barCount; i++) {
      // Use multiple features with position-based variation
      const positionFactor = Math.sin(i * 0.2) * 0.5 + 0.5; // Position-based variation to avoid uniformity
      
      // Normalize and amplify different features (进一步降低缩放因子)
      const normalizedRMS = Math.max(0, Math.min(1.2, event.rms / 0.1)); // 增加RMS归一化因子至0.1并应用双向截断
      const normalizedCentroid = Math.max(0, Math.min(1.2, event.spectralCentroid / 12000)); // 增加频谱质心归一化因子
      const normalizedRolloff = Math.max(0, Math.min(1.2, event.spectralRolloff / 12000)); // 增加频谱滚降归一化因子
      const normalizedBandwidth = Math.max(0, Math.min(1.2, event.spectralBandwidth / 8000)); // 增加频谱带宽归一化因子
      const normalizedZeroCrossing = Math.max(0, Math.min(1.2, event.zeroCrossingRate / 0.5)); // 增加过零率归一化因子
      
      // Combine multiple features for richer visualization with stronger rhythm response
      const combinedValue = (
        normalizedRMS * 0.4 + 
        normalizedCentroid * 0.2 + 
        normalizedRolloff * 0.15 + 
        normalizedBandwidth * 0.15 + 
        normalizedZeroCrossing * 0.1
      ) * positionFactor;
      
      // 使用0.6/0.4的平滑系数在响应灵敏度与动画流畅性之间取得平衡
      this.barData[i] = this.barData[i] * 0.6 + combinedValue * 0.4;
    }
    
    // Draw bars in a circle
    this.ctx.save();
    this.ctx.translate(centerX, centerY);
    
    for (let i = 0; i < this.barCount; i++) {
      const angle = i * barWidth - Math.PI / 2; // Start from top (-90 degrees)
      
      // 使用0.6/0.4的平滑系数在响应灵敏度与动画流畅性之间取得平衡
      this.smoothedData[i] = this.smoothedData[i] * 0.6 + this.barData[i] * 0.4;
      
      // Calculate bar height based on combined feature data with enhanced rhythm response
      // Base height of 5 + variable height up to 40 (降低基础值和最大值)
      let barHeight = 5 + this.smoothedData[i] * 15; // 进一步降低缩放因子
      
      // Add stronger variation based on MFCCs and RMS for rhythm response
      if (event.mfccs.length > 0) {
        const mfccValue = Math.abs(event.mfccs[0] || 0) / 500; // 进一步归一化MFCC值
        barHeight += mfccValue * 3; // 进一步降低MFCC影响
      }
      
      // Enhance rhythm response with RMS energy
      barHeight += Math.max(0, Math.min(1.2, event.rms / 0.1)) * 5; // 进一步降低RMS直接影响
      
      // 根据规范设置合理的长度限制，防止视觉混乱
      barHeight = Math.min(30, Math.max(5, barHeight)); // 进一步降低最大长度
      
      // Create gradient for the bar
      const gradient = this.ctx.createLinearGradient(
        0, 0, 
        Math.cos(angle) * barHeight, 
        Math.sin(angle) * barHeight
      );
      
      // Color based on position and features with enhanced variation
      const hue = (i * 360 / this.barCount) % 360;
      const energyHue = (hue + event.spectralCentroid / 400) % 360; // 进一步降低色调变化幅度
      
      gradient.addColorStop(0, `hsla(${energyHue}, 60%, 50%, 0.8)`); // 进一步降低饱和度和亮度
      gradient.addColorStop(1, `hsla(${(energyHue + 30) % 360}, 50%, 40%, 0.7)`); // 进一步降低颜色对比度
      
      // Draw the bar
      this.ctx.beginPath();
      this.ctx.moveTo(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius
      );
      this.ctx.lineTo(
        Math.cos(angle) * (radius + barHeight),
        Math.sin(angle) * (radius + barHeight)
      );
      
      this.ctx.strokeStyle = gradient;
      // Variable line width based on energy for more visual impact
      const lineWidth = Math.min(5, Math.max(1, barWidth * radius * (0.1 + this.smoothedData[i] * 0.9))); // 进一步调整线宽范围
      this.ctx.lineWidth = lineWidth;
      this.ctx.lineCap = 'round';
      this.ctx.shadowBlur = Math.min(8, this.smoothedData[i] * 8); // 进一步降低发光效果
      this.ctx.shadowColor = `hsla(${energyHue}, 60%, 40%, 0.4)`; // 进一步降低阴影强度
      this.ctx.stroke();
      this.ctx.shadowBlur = 0; // Reset shadow
    }
    
    this.ctx.restore();
  }

  public play(): void {
    this.isPlaying = true;
    this.animate();
  }

  public pause(): void {
    this.isPlaying = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  private animate(): void {
    if (!this.isPlaying) return;
    
    // We don't draw directly here since we need event data
    // Drawing happens in the update method
    this.animationFrameId = requestAnimationFrame(() => this.animate());
  }

  public resize(width: number, height: number): void {
    this.canvas.width = width;
    this.canvas.height = height;
  }
}