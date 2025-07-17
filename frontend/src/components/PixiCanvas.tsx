import { useRef, useEffect, useState, useCallback } from "preact/hooks";
import { FunctionComponent } from "preact";
import { Application, Graphics } from "pixi.js";
import { initDevtools } from "@pixi/devtools";

interface PixiCanvasProps {
    width: number;
    height: number;
}

const PixiCanvas: FunctionComponent<PixiCanvasProps> = ({ width, height }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const appRef = useRef<Application | null>(null);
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
            console.log("PixiJS Application initialized.");

            // Create a simple graphics object
            const graphics = new Graphics();
            graphics.rect(50, 50, 100, 100).fill(0xff9933);
            graphics.pivot.set(100, 100);
            graphics.position.set(app.screen.width / 2, app.screen.height / 2);

            app.stage.addChild(graphics);
            app.ticker.add(() => {
                graphics.rotation += 0.05;
            });
        } catch (error) {
            console.error("Error initializing PixiJS:", error);
        }
    }, [width, height]);

    useEffect(() => {
        initializePixi();
        return () => {
            if (appRef.current) {
                console.log("Cleaning up PixiJS Application...");
                appRef.current.destroy(true);
                appRef.current = null;
                setInitialized(false);
                console.log("PixiJS Application destroyed.");
            }
        };
    }, [initializePixi]);

    return (
        <div style={{ width, height, display: "flex", justifyContent: "center", alignItems: "center" }}>
            {!initialized && <p>Loading PixiJS...</p>}
            <canvas
                ref={canvasRef}
                style={{
                    display: initialized ? "block" : "none",
                    width: "100%",
                    height: "100%",
                    position: "absolute",
                    top: 0,
                    left: 0,
                }}
            />
        </div>
    );
};

export default PixiCanvas;
