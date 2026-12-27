// Entrada de prueba independiente. El catálogo Astro no importa este módulo.
import React from "react";
import { createRoot } from "react-dom/client";
import { Box3, Vector3 } from "three";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { gsap } from "gsap";
import Lenis from "lenis";
import { motion } from "motion/react";
import { getProject } from "@theatre/core";

export function Preview({ url }) {
  return <motion.div style={{height: "100%"}} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
    <Canvas>
      <ambientLight intensity={1.5}/>
      <directionalLight position={[3,4,5]} intensity={2}/>
      <React.Suspense fallback={null}><Garment url={url}/></React.Suspense>
      <OrbitControls enablePan={false}/>
    </Canvas>
  </motion.div>;
}

function Garment({url}) {
  const { scene } = useGLTF(url);
  const { center, scale } = React.useMemo(() => {
    const box = new Box3().setFromObject(scene);
    const size = box.getSize(new Vector3());
    return {center: box.getCenter(new Vector3()).negate(), scale: 4 / (Math.max(size.x,size.y,size.z) || 1)};
  }, [scene]);
  return <group scale={scale}><group position={center}><primitive object={scene}/></group></group>;
}

export function mount(container, url) {
  const root = createRoot(container);
  root.render(<Preview url={url}/>);
  return () => root.unmount();
}

export { gsap, Lenis, getProject };
