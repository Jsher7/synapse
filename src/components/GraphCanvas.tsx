'use client';

import { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

interface Node {
  id: string;
  label: string;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  color: string;
  size: number;
}

interface Edge {
  source: string;
  target: string;
}

const COLORS = ['#C8102E', '#FF2D47', '#FF6B35', '#ffffff'];

function generateGraphData(nodeCount: number = 30): { nodes: Node[]; edges: Edge[] } {
  const nodes: Node[] = [];
  const edges: Edge[] = [];
  const labels = [
    'AI', 'Neural', 'Network', 'Data', 'Model', 'Query', 'Search',
    'Graph', 'Node', 'Edge', 'Vector', 'Embedding', 'Knowledge',
    'Semantic', 'LLM', 'GPT', 'Token', 'Token', 'Attention',
    'Transformer', 'BERT', 'RAG', 'Memory', 'Context', 'Prompt',
    'Fine-tune', 'Training', 'Inference', 'API', 'System'
  ];

  for (let i = 0; i < nodeCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const radius = 2 + Math.random() * 3;
    
    nodes.push({
      id: `node-${i}`,
      label: labels[i % labels.length],
      x: radius * Math.sin(phi) * Math.cos(theta),
      y: radius * Math.sin(phi) * Math.sin(theta),
      z: radius * Math.cos(phi),
      vx: 0,
      vy: 0,
      vz: 0,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: 0.1 + Math.random() * 0.15
    });
  }

  const edgesPerNode = 2;
  for (let i = 0; i < nodeCount; i++) {
    const numEdges = Math.floor(Math.random() * edgesPerNode) + 1;
    for (let j = 0; j < numEdges; j++) {
      const target = Math.floor(Math.random() * nodeCount);
      if (target !== i) {
        edges.push({
          source: `node-${i}`,
          target: `node-${target}`
        });
      }
    }
  }

  return { nodes, edges };
}

function GraphNodes({ nodes, hoveredNode, setHoveredNode }: { 
  nodes: Node[], 
  hoveredNode: string | null,
  setHoveredNode: (id: string | null) => void 
}) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((_, delta) => {
    if (!groupRef.current) return;
    
    const damping = 0.98;
    const repulsion = 0.5;
    const attraction = 0.01;
    const centerAttraction = 0.02;
    
    const positions = nodes.map(n => ({ x: n.x, y: n.y, z: n.z }));
    
    for (let i = 0; i < nodes.length; i++) {
      let fx = 0, fy = 0, fz = 0;
      
      for (let j = 0; j < nodes.length; j++) {
        if (i === j) continue;
        const dx = positions[i].x - positions[j].x;
        const dy = positions[i].y - positions[j].y;
        const dz = positions[i].z - positions[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz) + 0.1;
        const force = repulsion / (dist * dist);
        fx += (dx / dist) * force;
        fy += (dy / dist) * force;
        fz += (dz / dist) * force;
      }
      
      fx -= positions[i].x * centerAttraction;
      fy -= positions[i].y * centerAttraction;
      fz -= positions[i].z * centerAttraction;
      
      nodes[i].vx = (nodes[i].vx + fx) * damping;
      nodes[i].vy = (nodes[i].vy + fy) * damping;
      nodes[i].vz = (nodes[i].vz + fz) * damping;
      
      nodes[i].x += nodes[i].vx;
      nodes[i].y += nodes[i].vy;
      nodes[i].z += nodes[i].vz;
    }
    
    groupRef.current.children.forEach((child, i) => {
      if (nodes[i]) {
        child.position.set(nodes[i].x, nodes[i].y, nodes[i].z);
        const scale = hoveredNode === nodes[i].id ? 1.5 : 1;
        child.scale.setScalar(scale);
      }
    });
  });

  return (
    <group ref={groupRef}>
      {nodes.map((node) => (
        <mesh
          key={node.id}
          onPointerOver={() => setHoveredNode(node.id)}
          onPointerOut={() => setHoveredNode(null)}
        >
          <sphereGeometry args={[node.size, 32, 32]} />
          <meshStandardMaterial 
            color={node.color} 
            emissive={node.color}
            emissiveIntensity={hoveredNode === node.id ? 0.5 : 0.2}
            roughness={0.3}
            metalness={0.8}
          />
        </mesh>
      ))}
    </group>
  );
}

function GraphEdges({ nodes, edges }: { nodes: Node[], edges: Edge[] }) {
  const lineRef = useRef<THREE.LineSegments>(null);
  
  const geometry = useMemo(() => {
    const positions: number[] = [];
    
    edges.forEach(edge => {
      const source = nodes.find(n => n.id === edge.source);
      const target = nodes.find(n => n.id === edge.target);
      if (source && target) {
        positions.push(source.x, source.y, source.z);
        positions.push(target.x, target.y, target.z);
      }
    });
    
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    return geo;
  }, [edges, nodes]);

  useFrame(() => {
    if (!lineRef.current) return;
    
    const positions = lineRef.current.geometry.attributes.position.array as Float32Array;
    let idx = 0;
    
    edges.forEach(edge => {
      const source = nodes.find(n => n.id === edge.source);
      const target = nodes.find(n => n.id === edge.target);
      if (source && target) {
        positions[idx++] = source.x;
        positions[idx++] = source.y;
        positions[idx++] = source.z;
        positions[idx++] = target.x;
        positions[idx++] = target.y;
        positions[idx++] = target.z;
      }
    });
    
    lineRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <lineSegments ref={lineRef} geometry={geometry}>
      <lineBasicMaterial color="#333333" transparent opacity={0.4} />
    </lineSegments>
  );
}

function NodeLabels({ nodes, hoveredNode }: { nodes: Node[], hoveredNode: string | null }) {
  const { camera } = useThree();
  
  return (
    <>
      {nodes.map((node) => (
        <sprite
          key={`label-${node.id}`}
          position={[node.x, node.y + 0.3, node.z]}
          scale={hoveredNode === node.id ? [0.8, 0.4, 1] : [0.6, 0.3, 1]}
        >
          <spriteMaterial transparent opacity={hoveredNode === node.id ? 1 : 0.6} />
        </sprite>
      ))}
    </>
  );
}

function Scene({ nodes, edges }: { nodes: Node[], edges: Edge[] }) {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#C8102E" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#FF2D47" />
      
      <GraphNodes nodes={nodes} hoveredNode={hoveredNode} setHoveredNode={setHoveredNode} />
      <GraphEdges nodes={nodes} edges={edges} />
      
      <OrbitControls 
        enableZoom={true} 
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        minDistance={3}
        maxDistance={15}
      />
    </>
  );
}

export default function GraphCanvas() {
  const [mounted, setMounted] = useState(false);
  const { nodes, edges } = useMemo(() => generateGraphData(25), []);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-[600px] relative bg-black/50 rounded-2xl overflow-hidden border border-white/10">
        <div className="absolute top-4 left-4 z-10">
          <h3 className="text-white font-bebas text-2xl tracking-wider">INTERACTIVE KNOWLEDGE GRAPH</h3>
          <p className="text-white/50 text-sm font-mono">Drag to rotate • Scroll to zoom</p>
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#C8102E]" />
              <span className="text-white/60 text-sm font-mono">Core Entities</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#FF2D47]" />
              <span className="text-white/60 text-sm font-mono">Connections</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-[600px] relative bg-black/50 rounded-2xl overflow-hidden border border-white/10">
      <div className="absolute top-4 left-4 z-10">
        <h3 className="text-white font-bebas text-2xl tracking-wider">INTERACTIVE KNOWLEDGE GRAPH</h3>
        <p className="text-white/50 text-sm font-mono">Drag to rotate • Scroll to zoom</p>
      </div>
      
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <Scene nodes={nodes} edges={edges} />
      </Canvas>
      
      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#C8102E]" />
            <span className="text-white/60 text-sm font-mono">Core Entities</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#FF2D47]" />
            <span className="text-white/60 text-sm font-mono">Connections</span>
          </div>
        </div>
        <div className="text-white/40 text-sm font-mono">
          {nodes.length} nodes • {edges.length} edges
        </div>
      </div>
    </div>
  );
}