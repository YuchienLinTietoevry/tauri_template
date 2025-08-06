import { useRef, useEffect, useState, useCallback } from 'preact/hooks';
import { FunctionComponent } from 'preact';
import { Application, Graphics } from 'pixi.js';
import { initDevtools } from '@pixi/devtools';

interface PixiCanvasProps {
  width: number;
  height: number;
}

const PixiCanvas: FunctionComponent<PixiCanvasProps> = ({ width, height }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const appRef = useRef<Application | null>(null);
  const graphicsRef = useRef<Graphics | null>(null);
  const animationIdRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const [initialized, setInitialized] = useState(false);

  const initializePixi = useCallback(async () => {
    if (!canvasRef.current || appRef.current) return;

    try {
      let app = new Application();
      await app.init({
        canvas: canvasRef.current,
        width,
        height,
        backgroundColor: 0x1099bb,
        antialias: true,
      });
      initDevtools({ app });

      appRef.current = app;
      setInitialized(true);
      console.log('PixiJS Application initialized.');

      // Create a simple graphics object
      const graphics = new Graphics();
      graphics.rect(50, 50, 100, 100).fill(0xff9933);
      graphics.pivot.set(100, 100);
      graphics.position.set(app.screen.width / 2, app.screen.height / 2);
      graphicsRef.current = graphics;

      app.stage.addChild(graphics);
    } catch (error) {
      console.error('Error initializing PixiJS:', error);
    }
  }, [width, height]);

  // Animation function with timestamp for consistent rotation speed
  const animate = useCallback((timestamp: number) => {
    if (!appRef.current || !graphicsRef.current) return;

    // Calculate time delta for smooth animation
    if (lastTimeRef.current === null) {
      lastTimeRef.current = timestamp;
    }
    const deltaTime = timestamp - lastTimeRef.current;
    lastTimeRef.current = timestamp;

    // Rotate at 1 radians per second (adjust as needed)
    const rotationSpeed = 1;
    graphicsRef.current.rotation += rotationSpeed * (deltaTime / 1000);

    // Continue animation
    animationIdRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    initializePixi();

    return () => {
      // Cleanup function
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
        animationIdRef.current = null;
      }

      if (appRef.current) {
        console.log('Cleaning up PixiJS Application...');
        appRef.current.destroy(true);
        appRef.current = null;
        graphicsRef.current = null;
        lastTimeRef.current = null;
        setInitialized(false);
        console.log('PixiJS Application destroyed.');
      }
    };
  }, [initializePixi, animate]);

  // Start animation when initialized
  useEffect(() => {
    if (initialized && !animationIdRef.current) {
      animationIdRef.current = requestAnimationFrame(animate);
    }
  }, [initialized, animate]);

  return (
    <div
      style={{
        width,
        height,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
      }}
    >
      {!initialized && <p>Loading PixiJS...</p>}
      <canvas
        ref={canvasRef}
        style={{
          display: initialized ? 'block' : 'none',
          width: '100%',
          height: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
        }}
      />
    </div>
  );
};

export default PixiCanvas;
