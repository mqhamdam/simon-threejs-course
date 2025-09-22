import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// Fill in the code

class App {

  #threejs_ = null;
  #scene_ = null
  #camera_ = null;

  constructor() {}

  Initialize() {
    this.#threejs_ = new THREE.WebGLRenderer();
    this.#threejs_.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(this.#threejs_.domElement);

    const aspectRatio = window.innerWidth / window.innerHeight;
    this.#camera_ = new THREE.PerspectiveCamera(50, aspectRatio, 0.1, 1000);
    this.#camera_.position.z = 5;
    this.#scene_ = new THREE.Scene();

    const controls = new OrbitControls(this.#camera_, this.#threejs_.domElement);
    controls.enableDamping = true;
    controls.target.set(0, 0, 0);
    controls.update();

    this.#scene_ = new THREE.Scene();

    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(),
      new THREE.MeshBasicMaterial({ color: 0xff0000, wireframe: true })
    );

    this.#scene_.add(mesh);
  }

  Render() {
    requestAnimationFrame(() => this.Render());

    this.#threejs_.render(this.#scene_, this.#camera_);
  }

}

const app = new App();
app.Initialize();
app.Render();