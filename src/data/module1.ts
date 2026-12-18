import { ModuleData } from '../types';

export const module1Data: ModuleData = {
  id: 1,
  code: 'Module 1',
  title: 'Introduction and Image Formation',
  shortTitle: 'Intro & Image Formation',
  syllabusRefs: 'T1: Chap 1 (1.1, 1.2), Chap 2 (2.1–2.3) · T2: Chap 1 (1.1–1.3)',
  syllabusSummary:
    'Computer vision fundamentals, human vs. computer vision, inverse problem, applications and brief history (1970s–2020), geometric primitives, 2D/3D transformations, 3D rotations (Euler, Rodrigues, quaternions & SLERP), 3D-to-2D projections, camera intrinsics/extrinsics, photometric image formation, optics & lenses, digital camera pipeline, affine projection models, and geometric camera calibration.',
  contactHours: '08 Contact Hours',
  slideCount: 114,
  labId: 'module1',
  labTitle: 'Module 1 Interactive 3D Optical Lab',
  labSubtitle:
    'Interactive 3D exploration of pinhole perspective, 3D-to-2D projection models, Rodrigues axis-angle rotation, and photometric BRDF shading.',
  sections: [
    {
      id: 'm1-intro-vision',
      title: 'What is Computer Vision, Human vs. CV & the Inverse Problem',
      slideRef: 'Slides 1–4',
      summary:
        'Computer vision (CV) is a subcategory of Artificial Intelligence (AI) focused on building and using digital systems to process, analyze, and interpret visual data so computing devices can correctly identify objects or people in digital images and take appropriate action.',
      points: [
        '**Core Mechanism (Slide 1):** Computer vision uses **Convolutional Neural Networks (CNNs)** to process visual data at the pixel level and deep learning **Recurrent Neural Networks (RNNs)** to understand how one pixel relates to another.',
        '**Comparison with Human Vision (Slide 1):** Computer vision works much like human vision, except humans have a head start — lifetimes of context training them to tell objects apart, judge how far away they are, detect whether they are moving, and spot whether something is wrong in an image.',
        '**Key Vision Capabilities Demonstrated (Slide 2):** (a) **Face detection** coupled with color-based clothing and hair detection to locate and recognize individuals; (b) **Object instance segmentation** describing each person and object in a complex scene; (c) **Structure from Motion (SfM)** reconstructing sparse 3D point clouds from hundreds of partially overlapping photos; (d) **Stereo matching** building detailed 3D models of a building façade from hundreds of differently exposed Internet photographs.',
        '**Human Vision System Architecture (Slide 3):** A visual scene (e.g., a bowl of fruit containing oranges, bananas, lemons, peaches) is captured by the **Eye** (sensing device responsible for capturing images of the environment) and understood by the **Brain** (interpreting device responsible for understanding image content) to produce semantic labels.',
        '**Computer Vision System Architecture (Slide 3):** Visual **Input** (image of the scene) is captured by a **Sensing device** (camera/webcam), processed by an **Interpreting device** (computer/software), and converted into **Output** object labels (`bowl, oranges, bananas, lemons, peaches`).',
        '**Why Vision is Difficult — An Inverse Problem (Slide 4):** Vision is an **inverse problem** in which we seek to recover unknowns given insufficient information to fully specify the solution. To disambiguate between potential solutions, we must resort to **physics-based models**, **probabilistic models**, or **machine learning from large sets of examples** (examples noted: Autonomous Vehicle, Numerical conversion).',
      ],
      table: {
        title: 'Comparison: Human Vision System vs. Computer Vision System (Slides 1 & 3)',
        headers: ['Aspect', 'Human Vision System', 'Computer Vision System'],
        rows: [
          ['Input', 'Real-world visual scene (e.g., bowl of fruit)', 'Digital visual data / Input image'],
          ['Sensing Device', '**Human Eye** — captures images of the environment', '**Camera / Webcam** — captures digital visual frames'],
          ['Interpreting Device', '**Human Brain** — understands image content', '**Computer / Software** (CNNs for pixel-level features, RNNs for pixel relationships)'],
          ['Prior Knowledge', 'Lifetimes of contextual experience (object identity, distance, motion, anomalies)', 'Must learn from large datasets, physics-based models, or probabilistic models'],
          ['Output', 'Semantic understanding (`bowl, oranges, bananas, lemons, peaches`)', 'Predicted labels, detections, masks, or actions (`bowl, oranges, bananas, lemons, peaches`)'],
        ],
      },
      diagram: {
        id: 'diag-human-vs-cv',
        title: 'Human Vision System vs. Computer Vision System (Slide 3)',
        caption:
          'Block-level comparison showing how the Eye/Brain pipeline maps onto the Camera/Computer pipeline for recognizing visual objects.',
        type: 'human-vs-cv',
      },
      examTip:
        'Always mention all three pillars from Slide 1 & Slide 4 in definitions: (1) AI subcategory to process, analyze, and interpret visual data, (2) CNNs (pixel-level) + RNNs (pixel relationships), and (3) why it is an inverse problem solved via physics-based, probabilistic, or ML models.',
    },
    {
      id: 'm1-applications',
      title: 'Real-World Industrial & Consumer Applications',
      slideRef: 'Slides 5–9',
      summary:
        'Computer vision powers both large-scale industrial/scientific systems and everyday consumer photography, video, and augmented reality applications.',
      points: [
        '**Optical Character Recognition (OCR) (Slides 5–6):** Reading handwritten postal codes on letters (e.g., AT&T Research `LeNet 5` digit recognition) and Automatic Number Plate Recognition (ANPR).',
        '**Machine Inspection (Slides 5–6):** Rapid parts inspection for quality assurance using stereo vision with specialized illumination to measure tolerances on aircraft wings or auto body parts, or detecting defects in steel castings using X-ray vision.',
        '**Retail (Slide 5):** Object recognition for automated checkout lanes and fully automated stores.',
        '**Warehouse Logistics (Slides 5–6):** Autonomous package delivery, pallet-carrying "drives", and parts picking by robotic manipulators along conveyor systems.',
        '**Medical Imaging (Slides 5–6):** Registering pre-operative and intra-operative imagery or performing long-term studies of people’s brain morphology as they age.',
        '**Self-Driving Vehicles (Slides 5–6):** Point-to-point autonomous driving between cities (equipped with roof-mounted sensors/LiDAR) as well as autonomous flight.',
        '**3D Model Building / Photogrammetry (Slides 5–6):** Fully automated construction of 3D models from aerial and drone photographs.',
        '**Match Move (Slide 7):** Merging Computer-Generated Imagery (CGI) with live-action footage by tracking feature points in source video to estimate 3D camera motion and environment shape (used widely in Hollywood, e.g., *Jurassic Park*); requires precise matting to insert elements between foreground and background.',
        '**Motion Capture (Mocap) (Slide 7):** Using retro-reflective markers viewed from multiple cameras or other vision-based techniques to capture actors for computer animation.',
        '**Surveillance (Slide 7):** Monitoring for intruders, analyzing highway traffic, and monitoring swimming pools for drowning victims (e.g., swimeye.com).',
        '**Fingerprint Recognition & Biometrics (Slide 7):** Automatic access authentication as well as forensic applications.',
        '**Consumer-Level Applications (Slides 8–9):** **Stitching** (overlapping photos into a seamless panorama), **Exposure bracketing** (merging dark/medium/bright exposures under strong sunlight and shadows into one well-exposed image), **Morphing** (seamless transition between faces, e.g., woman to cheetah), **3D modeling** (snapshots converted to 3D models & smartphone AR depth occlusion placing virtual assets), **Video match move & stabilization** (tracking reference points to insert 2D/3D models or remove camera shake), **Photo-based walkthroughs** (flying in 3D between house interior photos), **Face detection** (better camera focusing & image search), and **Visual authentication** (auto-login via webcam).',
      ],
      table: {
        title: 'Summary of Industrial vs. Consumer Computer Vision Applications (Slides 5–9)',
        headers: ['Category', 'Applications', 'Concrete Examples from Slides'],
        rows: [
          ['Industrial & Scientific (Slides 5–7)', 'OCR, Machine Inspection, Retail, Warehouse Logistics, Medical Imaging, Self-Driving Vehicles, Photogrammetry', 'Handwritten postal codes (`LeNet 5`), ANPR, aircraft wing stereo tolerance checks, X-ray steel castings, robotic bin picking, pre-op/intra-op registration, autonomous cars/flight, drone 3D castle models'],
          ['Entertainment & Security (Slide 7)', 'Match Move, Motion Capture (Mocap), Surveillance, Biometrics', 'Hollywood CGI (*Jurassic Park*) with matting, multi-camera retro-reflective mocap, intruder/traffic/pool drowning monitoring (`swimeye.com`), fingerprint access & forensics'],
          ['Consumer Photo & Video (Slides 8–9)', 'Stitching, Exposure Bracketing, Morphing, 3D Modeling / AR, Video Stabilization, Walkthroughs, Face Detection, Visual Auth', 'Wide lawn panoramas, barn horse HDR exposure fusion, woman-to-cheetah morph, smartphone AR virtual chair/navigation arrows, webcam family login'],
        ],
      },
    },
    {
      id: 'm1-history',
      title: 'A Brief History of Computer Vision (1970s–2020)',
      slideRef: 'Slides 10–15',
      summary:
        'Computer vision evolved from early blocks-world line labeling in the 1970s through quantitative 1980s math, uncalibrated 1990s projective geometry, 2000s graphics/learning fusion, and the 2010s deep learning revolution.',
      points: [
        '**Timeline Overview (~pre-1970 to ~2020, Slide 10):** Digital image processing (~pre-1970) → Blocks world, line labeling (~1970), generalized cylinders, pattern recognition, stereo correspondence, intrinsic images, optical flow → Structure from motion (~1980), image pyramids (~1980), shape from shading/texture/focus, physically-based modeling, regularization, Markov random fields, Kalman filters, 3D range data processing → Projective invariants (~1990), factorization (~1990), physics-based vision, graph cuts, particle filtering → Energy-based segmentation (~2000), face recognition & detection (~2000), image-based modeling & rendering, texture synthesis & inpainting, computational photography → Feature-based & category recognition (~2010), machine learning, modeling & tracking humans, semantic segmentation, SLAM & VIO → Deep learning (~2020) and Vision & language (~2020).',
        '**1970s (Slide 11):** Researchers believed solving the "visual input" problem would be an easy step along the path to higher-level reasoning and planning. Milestones: (a) line labeling algorithms, (b) pictorial structures, (c) articulated body model (generalized cylinders), (d) intrinsic images, (e) stereo correspondence, (f) optical flow.',
        '**1980s (Slide 12):** Focused on more sophisticated mathematical techniques for quantitative image and scene analysis. Milestones: (a) pyramids blending (apple-orange blend), (b) shape from shading, (c) edge detection, (d) physically based models, (e) regularization-based surface reconstruction, (f) range data acquisition and merging.',
        '**1990s (Slide 13):** Much initial activity focused on projective reconstructions that did not require prior camera calibration. Milestones: (a) factorization-based structure from motion, (b) dense stereo matching, (c) multi-view reconstruction, (d) face tracking (yaw/roll/pitch wireframe), (e) image segmentation, (f) face recognition.',
        '**2000s (Slide 14):** Deepened the interplay between vision and graphics and embraced data-driven and learning approaches as core components. Milestones: (a) image-based rendering, (b) image-based modeling techniques, (c) interactive tone mapping, (d) texture synthesis, (e) feature-based recognition, (f) region-based recognition.',
        '**2010s (Slide 15):** Large labeled (and self-supervised) datasets driving machine learning became a tidal wave that revolutionized image recognition. Milestones: (a) the SuperVision deep neural network (CNN), (b) object instance segmentation, (c) whole body, expression, and gesture fitting from a single image, (d) fusing multiple color depth images with KinectFusion in real time, (e) smartphone AR with real-time depth occlusion effects, (f) real-time 3D mapping on a fully autonomous Skydio R1 drone.',
      ],
      table: {
        title: 'Decade-by-Decade Evolution of Computer Vision (Slides 10–15)',
        headers: ['Decade', 'Core Theme', 'Key Milestones Shown in Slides'],
        rows: [
          ['1970s', 'Visual input thought to be an easy step toward AI reasoning & planning', 'Line labeling, pictorial structures, articulated body model, intrinsic images, stereo correspondence, optical flow'],
          ['1980s', 'Sophisticated mathematical techniques for quantitative image & scene analysis', 'Pyramids blending, shape from shading, edge detection, physically based models, regularization-based surface reconstruction, range data merging'],
          ['1990s', 'Uncalibrated projective reconstructions & dense 3D/face analysis', 'Factorization-based SfM, dense stereo matching, multi-view reconstruction, face tracking, image segmentation, face recognition'],
          ['2000s', 'Vision–graphics interplay & data-driven learning approaches', 'Image-based rendering, image-based modeling, interactive tone mapping, texture synthesis, feature-based & region-based recognition'],
          ['2010s–2020', 'Large labeled & self-supervised datasets; deep learning tidal wave', 'SuperVision CNN, object instance segmentation, single-image whole-body/gesture fitting, KinectFusion, AR depth occlusion, Skydio R1 drone 3D map, vision & language'],
        ],
      },
    },
    {
      id: 'm1-geometric-primitives',
      title: 'Geometric Primitives & Homogeneous Coordinates',
      slideRef: 'Slides 16–21',
      summary:
        'Geometric primitives (2D points, 2D lines, 3D points, 3D planes, and 3D lines) are the basic building blocks describing shapes in 2D and 3D using inhomogeneous and projective (homogeneous) coordinates.',
      points: [
        String.raw`**2D Points (Slide 17):** Represented in inhomogeneous coordinates as a column vector $x = [x, y]^T$. In **homogeneous coordinates**, a 2D point is a 3D vector $\tilde{x} = (\tilde{x}, \tilde{y}, \tilde{w}) \in P^2$ (projective space), where vectors differing only by a scalar are equivalent; this allows scaling and translation to be represented effectively.`,
        String.raw`**Homogeneous-to-Inhomogeneous Conversion (Slide 18):** Divide the homogeneous vector by its last component $\tilde{w}$ to recover the usual 2D coordinates.`,
        String.raw`**2D Lines & Cross-Product Duality (Slide 19):** A 2D line is represented homogeneously as $\tilde{\mathbf{l}} = (a, b, c)$. The intersection of two lines and the line joining two points are both computed directly using the 3D cross product.`,
        String.raw`**3D Points & 3D Planes (Slide 20):** A 3D inhomogeneous point $x = (x, y, z) \in \mathbb{R}^3$ becomes $\tilde{x} = (\tilde{x}, \tilde{y}, \tilde{z}, \tilde{w}) \in \mathbb{P}^3$ with augmented vector $\bar{x} = (x, y, z, 1)$ such that $\tilde{x} = \tilde{w}\bar{x}$. A 3D plane is $\tilde{m} = (a, b, c, d)$ where $(a, b, c)$ defines the plane normal direction and $d$ is the offset from the origin.`,
        String.raw`**3D Parametric Line (Slide 21):** Any point $r$ on the line through two 3D points $p$ and $q$ is expressed as a linear combination with parameter $\lambda$; restricting $0 \le \lambda \le 1$ represents the line segment between $p$ and $q$.`,
      ],
      formulas: [
        {
          id: 'f-2d-homog-conv',
          label: '2D Point & Homogeneous-to-Inhomogeneous Conversion (Slides 17–18)',
          latex: String.raw`x = \begin{bmatrix} x \\ y \end{bmatrix}, \qquad \tilde{x} = (\tilde{x}, \tilde{y}, \tilde{w}) \in P^2, \qquad x = \frac{\tilde{x}}{\tilde{w}} = \left(\frac{\tilde{x}}{\tilde{w}}, \frac{\tilde{y}}{\tilde{w}}, 1\right)`,
          where: [
            String.raw`$x$: 2D inhomogeneous point coordinates`,
            String.raw`$\tilde{x} = (\tilde{x}, \tilde{y}, \tilde{w})$: 2D homogeneous vector in projective space $P^2$`,
            String.raw`$\tilde{w}$: scalar projective weight (dividing by $\tilde{w}$ normalizes the last coordinate to $1$)`,
          ],
        },
        {
          id: 'f-2d-lines',
          label: '2D Line Equation, Intersection & Joining Line (Slide 19)',
          latex: String.raw`\bar{\mathbf{x}} \cdot \tilde{\mathbf{l}} = ax + by + c = 0, \qquad \tilde{x} = \tilde{l}_1 \times \tilde{l}_2, \qquad \tilde{l} = \tilde{x}_1 \times \tilde{x}_2`,
          where: [
            String.raw`$\tilde{\mathbf{l}} = (a, b, c)$: homogeneous 2D line vector`,
            String.raw`$\tilde{l}_1 \times \tilde{l}_2$: cross product yielding the homogeneous intersection point $\tilde{x}$ of two lines`,
            String.raw`$\tilde{x}_1 \times \tilde{x}_2$: cross product yielding the homogeneous line $\tilde{l}$ passing through two points`,
          ],
        },
        {
          id: 'f-3d-plane-line',
          label: '3D Plane & 3D Parametric Line Equations (Slides 20–21)',
          latex: String.raw`\tilde{x} \cdot \tilde{m} = ax + by + cz + d = 0, \qquad r = (1 - \lambda)p + \lambda q \quad (0 \le \lambda \le 1 \text{ for segment})`,
          where: [
            String.raw`$\tilde{m} = (a, b, c, d)$: 3D plane vector where $(a, b, c)$ is the normal direction and $d$ is the origin offset`,
            String.raw`$p, q$: two points in 3D space`,
            String.raw`$\lambda$: real parameter ($0 \le \lambda \le 1$ gives the finite segment joining $p$ and $q$)`,
          ],
        },
      ],
    },
    {
      id: 'm1-2d-3d-transforms',
      title: '2D & 3D Geometric Transformations',
      slideRef: 'Slides 22–29',
      summary:
        'Geometric transformations form a nested hierarchy — from translation and rigid Euclidean motion through similarity and affine transformations up to general projective homographies.',
      points: [
        '**2D Transformation Topics Listed (Slide 22):** Translation, Rotation + translation, Scaled rotation, Affine, Projective, Hierarchy of 2D transformations, Co-vectors, Stretch/squash, Planar surface flow, and Bilinear interpolant.',
        '**Visual Hierarchy on a 2D Square (Slide 23):** Translation shifts position without changing orientation/size → Euclidean rotates and translates → Similarity uniformly scales, rotates, and translates → Affine introduces shearing (square becomes a parallelogram) → Projective produces perspective distortion (general quadrilateral/trapezoid with non-parallel opposite sides).',
        String.raw`**1. 2D Translation (Slide 24):** Moves a point $x$ by vector $t$ without rotating or changing shape, using extended vector $\bar{x} = [x_1, x_2, 1]^T$.`,
        String.raw`**2. 2D Rotation + Translation / Euclidean (Slide 25):** Rigid body motion combining a $2\times 2$ rotation matrix $\mathbf{R}(\theta)$ and translation $\mathbf{t}$.`,
        String.raw`**3. 2D Scaled Rotation / Similarity (Slide 26):** Combines uniform scaling factor $s$, rotation $\mathbf{R}$, and translation $t$.`,
        String.raw`**4. 2D Affine Transformation (Slide 27):** Generalizes scaling, rotation, translation, and **shearing** (slanting) into a single $2\times 3$ linear matrix $\mathbf{A}$.`,
        String.raw`**5. 2D Projective Transform / Homography (Slide 28):** Most general 2D transformation; accounts for perspective changes using a $3\times 3$ matrix $\mathbf{H}$ acting on homogeneous coordinates.`,
        String.raw`**3D Transformations (Slide 29):** Analogous hierarchy in 3D: (1) Translation, (2) Rotation + translation (rigid motion $\mathbf{x}' = \mathbf{R}(\mathbf{x} - \mathbf{c}) = \mathbf{R}\mathbf{x} - \mathbf{R}\mathbf{c}$), (3) Scaled rotation, (4) 3D Affine ($3\times 4$ matrix acting on $\bar{\mathbf{x}}$), and (5) 3D Projective.`,
      ],
      formulas: [
        {
          id: 'f-2d-trans-euclid',
          label: '2D Translation & Euclidean (Rigid) Transformation (Slides 24–25)',
          latex: String.raw`x' = x + t = \begin{bmatrix} \mathbf{I} & \mathbf{t} \end{bmatrix}\bar{x}, \qquad x' = \mathbf{R}x + t = \begin{bmatrix} \mathbf{R} & \mathbf{t} \end{bmatrix}\bar{x}, \quad \mathbf{R} = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}`,
          where: [
            String.raw`$\mathbf{I}$: $2\times 2$ identity matrix; $\mathbf{t}$: translation vector`,
            String.raw`$\bar{x} = [x_1, x_2, 1]^T$: extended (augmented) 2D point vector`,
            String.raw`$\mathbf{R}$: $2\times 2$ orthogonal rotation matrix for angle $\theta$`,
          ],
        },
        {
          id: 'f-2d-sim-aff-proj',
          label: '2D Similarity, Affine & Projective (Homography) Transforms (Slides 26–28)',
          latex: String.raw`x' = s\mathbf{R}x + t, \qquad x' = \begin{bmatrix} a_{00} & a_{01} & a_{02} \\ a_{10} & a_{11} & a_{12} \end{bmatrix}\bar{x}, \qquad \bar{x}' = \begin{bmatrix} h_{00} & h_{01} & h_{02} \\ h_{10} & h_{11} & h_{12} \\ h_{20} & h_{21} & h_{22} \end{bmatrix}\bar{x}`,
          where: [
            String.raw`$s$: uniform scaling factor (in Slide 26, scaled rotation is also written using $\mathbf{R} = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}$)`,
            String.raw`$\mathbf{A}$ ($2\times 3$): affine matrix capturing translation, rotation, scaling, and shear`,
            String.raw`$\mathbf{H}$ ($3\times 3$): projective homography matrix capturing perspective changes`,
          ],
        },
        {
          id: 'f-3d-rigid-affine',
          label: '3D Rigid Motion & 3D Affine Transformation (Slide 29)',
          latex: String.raw`\mathbf{x}' = \mathbf{R}(\mathbf{x} - \mathbf{c}) = \mathbf{R}\mathbf{x} - \mathbf{R}\mathbf{c}, \qquad \mathbf{x}' = \begin{bmatrix} a_{00} & a_{01} & a_{02} & a_{03} \\ a_{10} & a_{11} & a_{12} & a_{13} \\ a_{20} & a_{21} & a_{22} & a_{23} \end{bmatrix}\bar{\mathbf{x}}`,
          where: [
            String.raw`$\mathbf{c}$: center of rotation / camera position in 3D rigid motion`,
            String.raw`$\bar{\mathbf{x}}$: 4-element augmented 3D coordinate vector`,
          ],
        },
      ],
      table: {
        title: 'Hierarchy of 2D Geometric Transformations (Slides 23–28)',
        headers: ['Transformation', 'Equation', 'Matrix Size', 'Effect on a 2D Square'],
        rows: [
          ['Translation', String.raw`$x' = [\mathbf{I} \;\; \mathbf{t}]\bar{x}$`, String.raw`$2 \times 3$`, 'Shifts position; preserves orientation, size, and shape'],
          ['Euclidean (Rigid)', String.raw`$x' = [\mathbf{R} \;\; \mathbf{t}]\bar{x}$`, String.raw`$2 \times 3$`, 'Rotates and translates; preserves size and angles'],
          ['Similarity (Scaled Rotation)', String.raw`$x' = s\mathbf{R}x + t$`, String.raw`$2 \times 3$`, 'Uniformly scales, rotates, and translates; preserves shape'],
          ['Affine', String.raw`$x' = \mathbf{A}\bar{x}$`, String.raw`$2 \times 3$`, 'Adds shearing/slanting; square becomes a parallelogram'],
          ['Projective (Homography)', String.raw`$\bar{x}' = \mathbf{H}\bar{x}$`, String.raw`$3 \times 3$`, 'Adds perspective distortion; square becomes a general quadrilateral'],
        ],
      },
    },
    {
      id: 'm1-3d-rotations',
      title: '3D Rotations: Euler Angles, Axis-Angle (Rodrigues) & Unit Quaternions (SLERP)',
      slideRef: 'Slides 30–39',
      summary:
        'Parameterizing 3D rotations is significantly more complex than 2D rotations. Module 1 covers three primary representations: Euler angles, axis-angle (exponential twist / Rodrigues’ formula), and unit quaternions with Spherical Linear Interpolation (SLERP).',
      points: [
        String.raw`**Euler Angles (Slides 30–31):** Forms a 3D rotation matrix by combining three rotations around the three principal (cardinal) axes — **roll** (about the forward $x$-axis), **pitch** (about the lateral wing $y$-axis), and **yaw** (about the vertical $z$-axis). **Major drawback:** susceptible to **gimbal lock**, where one degree of rotational freedom is lost.`,
        String.raw`**Axis-Angle / Exponential Twist (Slides 30, 32–35):** Represents rotation via a fixed unit axis $\hat{n}$ and rotation angle $\theta$. Any vector $\mathbf{v}$ is split into a parallel component $\mathbf{v}_\parallel$ (unchanged during rotation) and a perpendicular component $\mathbf{v}_\perp$ (rotated by $\theta$ inside the plane perpendicular to $\hat{n}$).`,
        String.raw`**Cross-Product 90° Rotations (Slide 34):** Taking $\hat{n} \times \mathbf{v}_\perp = [\hat{n}]_\times \mathbf{v}$ rotates $\mathbf{v}_\perp$ by $90^\circ$ in-plane; applying the cross product a second time yields $\mathbf{v}_{\times\times} = [\hat{n}]_\times^2 \mathbf{v} = -\mathbf{v}_\perp$.`,
        String.raw`**Rodrigues’ Rotation Formula (Slide 35):** Combines the parallel and rotated perpendicular components into a compact matrix $R(\hat{n}, \theta)$ widely used in 3D graphics and robotics because it rotates vectors efficiently without computing separate trigonometric terms for every matrix entry.`,
        '**Unit Quaternions (Slides 30, 36–38):** Consist of four numbers (one real and three imaginary parts), completely avoid **gimbal lock**, have **no discontinuities**, and allow efficient composition and smooth interpolation via **SLERP**.',
        String.raw`**Comparing the Two SLERP Formulas (Slides 37–38):** Equation 2.44 exponentiates the relative quaternion $q_r = q_1 / q_0$ by $\alpha$ and multiplies by $q_0$; Equation 2.45 uses trigonometric sine weighting on the 4D unit sphere along the shortest path. Both give comparable results, though Equation 2.45 requires extra care for numerical precision issues when $q_0$ and $q_1$ are very close together.`,
      ],
      formulas: [
        {
          id: 'f-axis-angle-decomp',
          label: 'Axis-Angle Vector Decomposition & Cross-Product Matrix (Slides 33–34)',
          latex: String.raw`\mathbf{v}_\parallel = \hat{n}(\hat{n} \cdot \mathbf{v}) = (\hat{n}\hat{n}^T)\mathbf{v}, \qquad \mathbf{v}_\perp = \mathbf{v} - \mathbf{v}_\parallel = (I - \hat{n}\hat{n}^T)\mathbf{v}`,
          where: [
            String.raw`$\hat{n} = (\hat{n}_x, \hat{n}_y, \hat{n}_z)^T$: unit vector along the fixed rotation axis`,
            String.raw`$\mathbf{v}_\parallel$: component parallel to $\hat{n}$ (invariant under rotation)`,
            String.raw`$\mathbf{v}_\perp$: component perpendicular to $\hat{n}$ (rotated by $\theta$)`,
          ],
        },
        {
          id: 'f-skew-cross',
          label: '90° Cross-Product Operator & Skew-Symmetric Matrix (Slide 34)',
          latex: String.raw`\mathbf{v}_\times = [\hat{n}]_\times \mathbf{v}, \quad \mathbf{v}_{\times\times} = [\hat{n}]_\times^2 \mathbf{v} = -\mathbf{v}_\perp, \qquad [\hat{n}]_\times = \begin{bmatrix} 0 & -\hat{n}_z & \hat{n}_y \\ \hat{n}_z & 0 & -\hat{n}_x \\ -\hat{n}_y & \hat{n}_x & 0 \end{bmatrix}`,
          where: [
            String.raw`$[\hat{n}]_\times$: $3\times 3$ skew-symmetric matrix representing the cross product $\hat{n} \times (\cdot)$`,
            String.raw`$[\hat{n}]_\times^2 \mathbf{v} = -\mathbf{v}_\perp$: applying the cross product twice rotates $\mathbf{v}_\perp$ by $180^\circ$`,
          ],
        },
        {
          id: 'f-rodrigues',
          label: "Rodrigues' Rotation Formula (Slide 35)",
          latex: String.raw`R(\hat{n}, \theta) = I + \sin\theta\,[\hat{n}]_\times + (1 - \cos\theta)[\hat{n}]_\times^2`,
          where: [
            String.raw`$R(\hat{n}, \theta)$: $3\times 3$ rotation matrix for rotating by angle $\theta$ around unit axis $\hat{n}$`,
            String.raw`$I$: $3\times 3$ identity matrix`,
          ],
          examNote:
            'High-probability exam formula! Know both the geometric decomposition (Slides 33–34) and the closed-form Rodrigues matrix (Slide 35).',
        },
        {
          id: 'f-slerp-both',
          label: 'Quaternion SLERP: Equation 2.44 & Equation 2.45 (Slides 37–38)',
          latex: String.raw`q_2 = q_r^\alpha q_0 \quad \text{(Eq. 2.44)}, \qquad q_2 = \frac{\sin((1 - \alpha)\theta)}{\sin(\theta)} q_0 + \frac{\sin(\alpha\theta)}{\sin(\theta)} q_1 \quad \text{(Eq. 2.45)}`,
          where: [
            String.raw`$q_0, q_1$: start and end unit quaternions; $\alpha \in [0, 1]$: interpolation fraction`,
            String.raw`$q_r = q_1 / q_0$: relative quaternion rotating from $q_0$ to $q_1$`,
            String.raw`$\theta = \cos^{-1}(q_0 \cdot q_1)$: angle between $q_0$ and $q_1$ on the 4D unit sphere`,
          ],
          examNote:
            String.raw`Mention the numerical caveat from Slide 38: Eq. 2.45 requires care when $q_0$ and $q_1$ are very close ($\sin\theta \to 0$).`,
        },
      ],
      algorithm: {
        title: 'Spherical Linear Interpolation — procedure slerp(q_0, q_1, α) (Slide 36)',
        steps: [
          'q_r = q_1 / q_0 = (v_r, w_r)   [compute relative quaternion]',
          'if w_r < 0 then q_r ← -q_r   [ensure shortest-path rotation]',
          'θ_r = 2 tan⁻¹(||v_r|| / w_r)   [extract total relative rotation angle]',
          'n̂_r = N(v_r) = v_r / ||v_r||   [normalize relative rotation axis]',
          'θ_α = α · θ_r   [compute fractional incremental rotation angle]',
        ],
      },
      table: {
        title: 'Comparison of 3D Rotation Representations (Slides 30, 35, 38–39)',
        headers: ['Representation', 'Parameters', 'Key Advantages', 'Limitations'],
        rows: [
          ['Euler Angles', '3 angles (roll, pitch, yaw)', String.raw`Intuitive around cardinal axes ($x, y, z$)`, 'Suffers from **gimbal lock** (loss of a degree of freedom)'],
          ['Axis-Angle (Exponential Twist)', String.raw`Unit axis $\hat{n}$ & angle $\theta$`, String.raw`Minimal representation with **no additional constraints**; intuitive exact poses in degrees; straightforward derivatives of $R$ w.r.t. $\omega$ in radians; efficient via Rodrigues’ formula`, 'Less suited than quaternions for chaining transformations and smooth interpolation'],
          ['Unit Quaternions', '4 numbers (1 real + 3 imaginary)', 'No gimbal lock; **no discontinuities** (ideal for smoothly moving cameras); simplifies **SLERP interpolation** and chaining of rigid transformations', String.raw`Non-minimal (4 numbers); trigonometric SLERP (Eq. 2.45) has numerical precision issues when $q_0$ and $q_1$ are very close`],
        ],
      },
      labPreset: {
        label: 'Explore Rodrigues Axis-Angle Rotation in 3D Lab',
        presetId: 'rodrigues',
      },
    },
    {
      id: 'm1-projections-pinhole',
      title: '3D-to-2D Projections & the Pinhole Camera Model',
      slideRef: 'Slides 40–43, 98',
      summary:
        '3D-to-2D projection models map points in 3D space onto a 2D image plane. Module 1 introduces orthographic, scaled orthographic, and perspective (pinhole / central perspective) models along with the virtual image plane.',
      points: [
        '**3D-to-2D Projection Roadmap (Slide 40):** (1) Orthography and para-perspective, (2) Perspective, (3) Camera intrinsics, (4) A note on focal lengths, (5) Camera matrix, and (6) Object-centered projection.',
        String.raw`**Orthographic Projection (Slide 41):** Simplifies 3D-to-2D mapping by discarding the $z$-component (depth) completely.`,
        String.raw`**Scaled Orthography (Slide 41):** Incorporates a uniform scaling factor $s$; commonly used when reconstructing 3D shapes of distant objects because distant objects exhibit little appearance change along the $z$-axis.`,
        String.raw`**Perspective Projection (Slide 42):** Divides $x$ and $y$ by the depth coordinate $z$, producing realistic depth perception where farther objects appear smaller.`,
        '**The Pinhole Effect (Slide 43):** Light travels in straight lines through a small aperture (pinhole) into a dark enclosed box and forms an **upside-down (inverted) image** on the opposite inner screen (central perspective).',
        '**Finite Pinhole & Virtual Image Plane (Slide 98):** In reality, a pinhole has a finite (small) size, so each image-plane point collects light from a cone of rays subtending a finite solid angle. Because real pinhole images are inverted, it is convenient to place a conceptual **virtual image plane in front of the pinhole** at the same distance as the real image plane — this virtual image is **upright (non-inverted)** and strictly equivalent to the real image.',
      ],
      formulas: [
        {
          id: 'f-orthographic',
          label: 'Orthographic & Scaled Orthographic Projection (Slide 41)',
          latex: String.raw`\mathbf{x} = [I_{2\times 2} \mid 0]\mathbf{p}, \qquad \tilde{\mathbf{x}} = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}\tilde{\mathbf{p}}, \qquad \mathbf{x} = [s I_{2\times 2} \mid 0]\mathbf{p}`,
          where: [
            String.raw`$\mathbf{p}$ and $\tilde{\mathbf{p}}$: inhomogeneous and homogeneous 3D points`,
            String.raw`$\mathbf{x}$ and $\tilde{\mathbf{x}}$: inhomogeneous and homogeneous projected 2D points`,
            String.raw`$s$: uniform scaling factor in scaled orthography`,
          ],
        },
        {
          id: 'f-perspective-basic',
          label: 'Perspective Projection Operator (Slide 42)',
          latex: String.raw`\bar{\mathbf{x}} = \mathcal{P}_z(\mathbf{p}) = \begin{bmatrix} x / z \\ y / z \\ 1 \end{bmatrix}`,
          where: [
            String.raw`$\mathbf{p} = [x, y, z]^T$: 3D point in camera coordinates`,
            String.raw`$\bar{\mathbf{x}}$: projected 2D point on the normalized image plane (farther points with larger $z$ project closer to the center)`,
          ],
        },
      ],
      diagram: {
        id: 'diag-pinhole-geometry',
        title: 'Pinhole Camera Geometry: Real Inverted Image vs. Virtual Upright Image (Slides 43 & 98)',
        caption:
          'Rays from 3D object P(X, Y, Z) pass in straight lines through pinhole O, forming an inverted image at −f and an equivalent upright virtual image at +f.',
        type: 'pinhole-geometry',
      },
      labPreset: {
        label: 'Explore Pinhole Perspective & FOV in 3D Lab',
        presetId: 'pinhole',
      },
    },
    {
      id: 'm1-intrinsics-fov-matrix',
      title: 'Camera Intrinsics, Focal Length & FOV, Camera Matrix, Homography & Lens Distortions',
      slideRef: 'Slides 44–56',
      summary:
        'Connecting ideal pinhole projection to real digital cameras requires sensor intrinsics (pixel spacing, principal point, focal length), extrinsic pose, the combined camera matrix, two-view homographies, and lens distortion models.',
      points: [
        String.raw`**Camera Intrinsics & Sensor Geometry (Slide 44):** After ideal projection, sensor properties map rays onto discrete pixels. Key elements: optical center (nodal point) $O_c$, 3D origin of the sensor plane $\mathbf{c}_s$, pixel spacings $s_x$ and $s_y$, and sensor axes $x_s, y_s$.`,
        String.raw`**Focal Length in Pixel Units & Horizontal FOV (Slides 45–47):** On an integer pixel grid $[0, W) \times [0, H)$ of width $W$ and height $H$ with camera center $(c_x, c_y)$, the right-triangle geometry with half image width $W/2$, focal length $f$, and half horizontal field of view $\theta_H/2$ directly relates $f$, $W$, and $\theta_H$.`,
        String.raw`**Camera Matrix $\mathbf{P} = \mathbf{K}[\mathbf{R} \mid \mathbf{t}]$ (Slides 48–49):** Combines intrinsic calibration matrix $\mathbf{K}$ (focal length, principal point) and extrinsic pose ($\mathbf{R}$ orientation, $\mathbf{t}$ translation) into a $3\times 4$ matrix. Retaining the fourth row gives an invertible $4\times 4$ full-rank matrix $\tilde{\mathbf{P}} = \tilde{\mathbf{K}}\mathbf{E}$, projecting world point $p$ onto screen coordinates as $\tilde{x}_0 \sim \tilde{P}_0 p$.`,
        String.raw`**Two-View Point Projection & Planar Homography (Slides 50–51):** (a) A general 3D point $p = (X, Y, Z, 1)$ projects into two views as $\tilde{x}_0 = (x_0, y_0, 1, d_0)$ and $\tilde{x}_1 = (x_1, y_1, 1, d_1)$ carrying depths $d_0, d_1$, linked by matrix $M_{10}$. (b) When all 3D points lie on a common plane $\hat{n}_0 \cdot p + c_0 = 0$, the mapping between views simplifies to a **planar homography** matrix $H_{10}$.`,
        String.raw`**Object-Centered Projection & Long-Focal-Length Ambiguity (Slides 52–53, 56):** Normalized perspective coordinates $(x_c, y_c)$ are computed after rotation and translation before scaling by $f$ and shifting by $(c_x, c_y)$. With long focal length (telephoto) lenses, focal length and object distance are strongly correlated — an apparent scale change could stem either from zooming or from moving closer/farther, making focal length hard to estimate reliably from images alone.`,
        '**Lens Distortions (Slides 54–55):** Under an ideal linear projection model, straight world lines project to straight image lines. Wide-angle lenses suffer from **radial distortion** (fish-eye bending of straight lines): coordinates shift either toward the center (**barrel distortion**) or away from the center (**pincushion distortion**) proportionally to radial distance. Uncorrected distortion hinders accurate photorealistic 3D reconstructions and causes feature misregistration and **blurring** during mosaic blending.',
      ],
      formulas: [
        {
          id: 'f-fov-focal',
          label: 'Focal Length, Image Width & Horizontal FOV (Slides 45–47)',
          latex: String.raw`\tan\left(\frac{\theta_H}{2}\right) = \frac{W}{2f} \qquad \Longleftrightarrow \qquad f = \frac{W}{2}\left[\tan\left(\frac{\theta_H}{2}\right)\right]^{-1}`,
          where: [
            String.raw`$W$: image width in pixels (grid $[0, W) \times [0, H)$)`,
            String.raw`$f$: camera focal length expressed in pixel units`,
            String.raw`$\theta_H$: horizontal field of view ($\theta_H / 2$ is half the horizontal FOV)`,
          ],
          examNote: String.raw`Directly asked in Important Question 8! Draw the focal triangle showing $W/2$, $f$, and $\theta_H/2$.`,
        },
        {
          id: 'f-camera-matrix',
          label: '3×4 Camera Matrix & 4×4 Full-Rank Camera Matrix (Slides 48–49)',
          latex: String.raw`\mathbf{P} = \mathbf{K}\begin{bmatrix}\mathbf{R} & \mathbf{t}\end{bmatrix}, \qquad \tilde{\mathbf{P}} = \begin{bmatrix}\mathbf{K} & \mathbf{0} \\ \mathbf{0}^T & 1\end{bmatrix}\begin{bmatrix}\mathbf{R} & \mathbf{t} \\ \mathbf{0}^T & 1\end{bmatrix} = \tilde{\mathbf{K}}\mathbf{E}, \qquad \tilde{x}_0 \sim \tilde{K}_0 E_0 p = \tilde{P}_0 p`,
          where: [
            String.raw`$\mathbf{K}$: $3\times 3$ intrinsic calibration matrix; $\tilde{\mathbf{K}}$: $4\times 4$ full-rank calibration matrix`,
            String.raw`$\mathbf{R}, \mathbf{t}$: camera rotation matrix and translation vector relative to the world`,
            String.raw`$\mathbf{E}$: $4\times 4$ 3D rigid-body (Euclidean) extrinsic transformation matrix`,
          ],
        },
        {
          id: 'f-object-centered',
          label: 'Normalized Perspective & Sensor Pixel Coordinates (Slides 52 & 56)',
          latex: String.raw`x_c = \frac{\mathbf{r}_x \cdot \mathbf{p} + t_x}{\mathbf{r}_z \cdot \mathbf{p} + t_z}, \quad y_c = \frac{\mathbf{r}_y \cdot \mathbf{p} + t_y}{\mathbf{r}_z \cdot \mathbf{p} + t_z}, \qquad x_s = f x_c + c_x, \quad y_s = f y_c + c_y`,
          where: [
            String.raw`$\mathbf{r}_x, \mathbf{r}_y, \mathbf{r}_z$: rows of the $3\times 3$ rotation matrix $\mathbf{R}$`,
            String.raw`$t_x, t_y, t_z$: 3D translation components; $\mathbf{p}$: 3D point`,
            String.raw`$(x_c, y_c)$: perspective coordinates prior to scaling by $f$ and shifting by principal point $(c_x, c_y)$`,
          ],
        },
      ],
    },
    {
      id: 'm1-photometric-shading',
      title: 'Photometric Image Formation: Lighting, BRDF, Shading & Global Illumination',
      slideRef: 'Slides 57–69',
      summary:
        'Photometric image formation describes how light emitted from sources interacts with object surfaces (reflectance, BRDF, shading) and travels through optics onto the camera sensor.',
      points: [
        String.raw`**Simplified Photometric Model (Slides 58–59):** Light from a **light source** (e.g., sun) strikes a surface with normal vector $\hat{n}$, reflects in various directions, and a fraction passes through the camera **optics** and **image plane** onto the **sensor plane**. This simplified model ignores multiple inter-reflections.`,
        String.raw`**Light Sources & Environment Maps (Slides 60–61):** **Point light sources** originate from a single point with intensity decreasing as the inverse square of distance ($L(\lambda)$ as function of wavelength $\lambda$). **Area light sources** span an extended surface (e.g., a fluorescent ceiling fixture with a diffuser). An **Environment map** (reflection map) maps every incident direction $\hat{v}$ to radiance $L(\hat{v}; \lambda)$, modeling distant complex outdoor/ambient lighting.`,
        String.raw`**Reflectance & BRDF (Slides 62–63):** **Reflectance** is the fraction of incoming light reflected off a surface instead of absorbed or transmitted. The **Bidirectional Reflectance Distribution Function (BRDF)** $f_r(\theta_i, \phi_i, \theta_r, \phi_r; \lambda)$ quantifies how much light arriving from $\hat{v}_i$ reflects toward $\hat{v}_r$. Key properties: **Reciprocal** (symmetric upon swapping $\hat{v}_i$ and $\hat{v}_r$) and **Isotropic** (rotationally invariant around $\hat{n}$, depending only on $|\phi_r - \phi_i|$).`,
        String.raw`**Diffuse (Lambertian) Reflection & Foreshortening (Slides 64–66):** Matte surfaces (paper, plaster) scatter light uniformly in all directions with a constant BRDF $f_d(\lambda)$, so appearance is independent of viewing direction. Received light depends on $\hat{v}_i \cdot \hat{n}$: perpendicular ($=1$, maximum), oblique ($0 < \hat{v}_i \cdot \hat{n} < 1$), grazing ($=0$), and behind surface ($<0$, self-shadowed).`,
        String.raw`**Specular Reflection & Phong Shading (Slide 67):** Mirror-like reflection bounces symmetrically across $\hat{n}$ along direction $\hat{s}_i$; perceived intensity depends on $\cos(\theta_s) = \hat{v}_r \cdot \hat{s}_i$. **Phong shading** combines **diffuse**, **specular**, and **ambient** illumination ($f_a(\lambda) = k_a(\lambda)L_a(\lambda)$).`,
        String.raw`**Di-Chromatic Reflection Model (Slide 68):** Splits observed reflected radiance into **interface (specular) reflection** $L_i$ (bouncing directly off the surface boundary) and **body (diffuse) reflection** $L_b$ (entering, scattering internally, and re-emerging). Used to segment glossy objects from specular highlights and inspired Bayer pattern demosaicing.`,
        '**Global Illumination (Slide 69):** Simulates multi-bounce indirect lighting across surfaces. **Ray Tracing** traces rays from the camera to capture reflections, refractions, and shadows (highly realistic, high computational cost). **Radiosity** divides scenes into surface patches to solve inter-patch energy transfer (well suited to soft diffuse illumination, poor on shiny/reflective surfaces).',
      ],
      formulas: [
        {
          id: 'f-brdf-integral',
          label: 'Isotropic BRDF & Reflected Radiance Integral (Slide 63)',
          latex: String.raw`f_r(\theta_i, \theta_r, |\phi_r - \phi_i|; \lambda), \qquad L_r(\hat{v}_r; \lambda) = \int L_i(\hat{v}_i; \lambda)\, f_r(\hat{v}_i, \hat{v}_r, \hat{n}; \lambda)\cos\theta_i \, d\hat{v}_i`,
          where: [
            String.raw`$L_r(\hat{v}_r; \lambda)$: outgoing radiance along reflected direction $\hat{v}_r$ at wavelength $\lambda$`,
            String.raw`$L_i(\hat{v}_i; \lambda)$: incoming radiance from incident direction $\hat{v}_i$`,
            String.raw`$\cos\theta_i$: foreshortening factor between incident light direction and surface normal $\hat{n}$`,
          ],
        },
        {
          id: 'f-diffuse-shading',
          label: 'Diffuse (Lambertian) Constant BRDF & Shading Equation (Slides 64 & 66)',
          latex: String.raw`f_d(\hat{v}_i, \hat{v}_r, \hat{n}; \lambda) = f_d(\lambda), \qquad L_d(\hat{v}_r; \lambda) = \sum L_i(\lambda)\, f_d(\lambda)\cos^+\theta_i = \sum L_i(\lambda)\, f_d(\lambda)\,[\hat{v}_i \cdot \hat{n}]^+`,
          where: [
            String.raw`$f_d(\lambda)$: diffuse reflection coefficient depending solely on wavelength $\lambda$`,
            String.raw`$\cos^+\theta_i = [\hat{v}_i \cdot \hat{n}]^+$: clamped non-negative cosine (zero when surface is self-shadowed, $\hat{v}_i \cdot \hat{n} < 0$)`,
          ],
        },
        {
          id: 'f-specular-phong-dichromatic',
          label: 'Specular Reflection, Ambient Term & Di-Chromatic Model (Slides 67–68)',
          latex: String.raw`\hat{s}_i = \hat{v}_\parallel - \hat{v}_\perp = (2\hat{n}\hat{n}^T - I)\hat{v}_i, \quad \cos(\theta_s) = \hat{v}_r \cdot \hat{s}_i, \quad f_a(\lambda) = k_a(\lambda)L_a(\lambda), \quad L_r(\hat{v}_r;\lambda) = L_i + L_b`,
          where: [
            String.raw`$\hat{s}_i$: mirror specular reflection vector symmetric about surface normal $\hat{n}$`,
            String.raw`$k_a(\lambda), L_a(\lambda)$: ambient reflection coefficient and ambient light intensity in Phong shading`,
            String.raw`$L_i, L_b$: interface (specular) and body (diffuse) reflection terms in the Di-Chromatic model`,
          ],
        },
      ],
      table: {
        title: 'Global Illumination Techniques Comparison (Slide 69)',
        headers: ['Technique', 'Mechanism', 'Best Suited For', 'Limitation'],
        rows: [
          ['**Ray Tracing**', 'Traces light rays backward from the camera through the scene', 'Reflections, refractions, sharp shadows, high realism', 'High computational cost'],
          ['**Radiosity**', 'Partitions scene into surface patches and solves light energy transfer between patches', 'Diffuse surfaces with soft, even indirect illumination', 'Performs poorly on shiny / mirror-reflective surfaces'],
        ],
      },
      labPreset: {
        label: 'Explore Photometric Shading & BRDF in 3D Lab',
        presetId: 'shading',
      },
    },
    {
      id: 'm1-optics-eye',
      title: 'Optics, Cameras with Lenses & the Human Eye',
      slideRef: 'Slides 70–78, 99–104',
      summary:
        'Real cameras replace pinholes with lenses to gather ample light while maintaining sharp focus, introducing thin-lens focusing, aperture/depth-of-field trade-offs, aberrations, and vignetting — concepts mirrored in the human eye.',
      points: [
        '**Why Real Cameras Use Lenses (Slide 99):** (1) Gather light much more effectively than an ideal pinhole, and (2) keep the picture in sharp focus while collecting light over a large aperture area.',
        String.raw`**Three Fundamental Ray Optics Principles (Slides 99–100):** (1) Light travels in straight lines in homogeneous media; (2) On reflection, incident ray, reflected ray, and surface normal are coplanar with symmetric angles to the normal; (3) Passing between media of refractive indices $n_1$ and $n_2$ refracts the ray according to **Snell’s Law**.`,
        String.raw`**Thin Lens Parameters & Ray Tracing (Slides 70–71, 101–102):** Key optical parameters: focal length $f$ (e.g., $100\text{ mm}$), object distance $z_o$ (e.g., $5\text{ m}$), image distance $z_i$ (e.g., $102\text{ mm}$), aperture diameter $d$ (with sensor span $W = 35\text{ mm}$), and **Circle of Confusion ($c$)** — the blur disk formed when the image plane is displaced from exact focus. As $z_c \to \infty$, $z_s = f$ (behaving like a pinhole at distance $f$). Three thin-lens rays from $P$ converge at $p$: (1) parallel ray refracts through focal point $F'$, (2) central ray through $O$ is unrefracted (paraxial Snell’s law), (3) ray through $F$ refracts parallel to optical axis.`,
        String.raw`**Aperture, f-Number & Depth of Field (Slides 72–74):** Adjusting lens **aperture** controls the light admitted and the size of the circle of confusion $c$. Narrower apertures yield sharper images and larger **Depth of Field (DOF)** (the depth range of acceptably sharp objects), at the cost of fewer photons and higher noise. Slide 74 DOF comparison: $f/1.4 \Rightarrow 0.8\text{ cm}$, $f/4.0 \Rightarrow 2.2\text{ cm}$, $f/22 \Rightarrow 12.4\text{ cm}$.`,
        String.raw`**Chromatic Aberration (Slides 75–76):** Glass refractive index varies slightly with wavelength, causing simple single-element lenses to focus blue rays closer to the lens and red rays slightly farther (e.g., $f' = 101\text{ mm}$), producing blur and rainbow color fringing on high-contrast edges. Mitigated using compound multi-element glass assemblies and specialized coatings.`,
        '**Vignetting (Slides 77–78):** Gradual drop-off in image brightness toward edges/corners arising from **natural vignetting** (geometric foreshortening of object surface and lens aperture) and **mechanical vignetting** (rays physically blocked by lens barrels/elements). Can be calibrated and corrected.',
        String.raw`**The Human Eye & Helmholtz’s Schematic Eye (Slides 103–104):** Anatomical parts: **Cornea** (transparent outer focusing layer), **Iris**, **Lens** (focuses light onto retina), **Retina** (photoreceptor cells converting light to neural signals), **Fovea** (small retinal pit for sharp central vision), **Vitreous Cavity** (clear gel maintaining eyeball shape), and **Optic Nerve** (transmits signals to the brain). **Helmholtz’s schematic eye** models the unaccommodated eye (focused at infinity) with **three refractive surfaces**, an infinitely thin cornea, and a homogeneous lens: optical length $F'$ to $H' = 20\text{ mm}$, principal-point separation $H'$ to $H = 0.42\text{ mm}$, and $H$ to $F = 15\text{ mm}$.`,
      ],
      formulas: [
        {
          id: 'f-snell',
          label: "Snell's Law of Refraction (Slide 100)",
          latex: String.raw`n_1 \sin\alpha_1 = n_2 \sin\alpha_2`,
          where: [
            String.raw`$n_1, n_2$: refractive indices of the two homogeneous transparent media`,
            String.raw`$\alpha_1, \alpha_2$: angles of the incident ray $r_1$ and refracted ray $r_2$ relative to the interface normal`,
          ],
        },
        {
          id: 'f-thin-lens',
          label: 'Thin Lens Equation (Both Slide Conventions) & Lensmaker Focal Length (Slides 71 & 101)',
          latex: String.raw`\frac{1}{z_s} + \frac{1}{z_c} = \frac{1}{f} \quad \text{(Slide 71)}, \qquad \frac{1}{z} - \frac{1}{Z} = \frac{1}{f} \quad \text{(Slide 101, } Z < 0\text{)}, \qquad f = \frac{R}{2(n - 1)}`,
          where: [
            String.raw`$f$: lens focal length; $R$: lens radius of curvature; $n$: glass refractive index`,
            String.raw`$z_s$ (or $z$): image plane distance from lens; $z_c$ (or $-Z$): object distance from lens`,
          ],
        },
        {
          id: 'f-fnumber',
          label: 'f-Number (Slide 73)',
          latex: String.raw`N = \frac{f}{d} \qquad (\text{written } f/N,\text{ e.g., } f/1.4,\, f/2.8,\, f/8.0)`,
          where: [
            String.raw`$N$: f-number (higher $N$ means narrower aperture and greater depth of field)`,
            String.raw`$f$: focal length; $d$: aperture diameter`,
          ],
        },
      ],
    },
    {
      id: 'm1-digital-camera',
      title: 'The Digital Camera Pipeline: Sensors, Sampling, Color & Compression',
      slideRef: 'Slides 79–97',
      summary:
        'A digital camera transforms continuous scene radiance into a compressed digital JPEG image across three stages: optical light transport in the camera body, photon digitization on the CCD/CMOS sensor, and color/tone/compression processing in the ISP.',
      points: [
        '**Stage 1 — Camera Body / Physical Light Transport (Slides 80–81):** `Scene Radiance → Optics → Aperture → Shutter`. Optics focuses light; aperture regulates light quantity; shutter controls exposure duration.',
        '**Stage 2 — Sensor Chip / Photon Conversion (Slides 80–81):** `Sensor (CCD/CMOS) → Gain (ISO) → ADC → RAW`. Pixels convert photons to electrical signals; ISO gain amplifies dim signals at the expense of added noise; ADC digitizes signals into an unprocessed **RAW** file.',
        '**Stage 3 — Image Signal Processor (ISP) (Slides 80, 82):** `Demosaic → Denoise & Sharpen → White Balance → Gamma/Curve → Compress → JPEG`.',
        '**CCD vs. CMOS Sensors (Slide 83):** Both convert photons to electrons inside each pixel cell. In **CCD** (Charge-Coupled Device), charge shifts vertically down columns into a horizontal shift register feeding a single shared output amplifier. In **CMOS** (Complementary Metal Oxide Semiconductor / Active Pixel Sensor), charge-to-voltage conversion and amplification happen directly inside each pixel cell (with microlens, color filter, photodiode + potential well, and amplifier/reset/row-select/column-bus transistors).',
        '**Point Spread Function (PSF) (Slide 84):** Convolution of the lens blur kernel, the sensor chip’s fill factor (active pixel shape and pitch), and an optional anti-aliasing filter determines overall spatial/frequency response.',
        String.raw`**Sampling & Aliasing (Slides 85–86):** Small chip fill factors without band-limiting cause aliasing — e.g., sinusoids at $f = 3/4$ and $f = 5/4$ sampled at $f = 2$ produce identical sample values. **Shannon’s Sampling Theorem** requires $f_s \ge 2 f_{\max}$ for exact reconstruction. On a 2D **chirp image** (Fig 2.26), $4\times$ downsampling with a 25% fill-factor box produces severe Moiré bands, 100% fill-factor reduces them, and a high-quality 9-tap filter cleanly suppresses high frequencies.`,
        String.raw`**Color Mixing, CIE RGB/XYZ & $L^*a^*b^*$ (Slides 87–88, 91):** Additive mixing (RGB → Yellow, Magenta, Cyan, White) vs. Subtractive mixing (CMY → Blue, Green, Red, Black). **CIE RGB** requires "negative light" for certain pure spectral colors, whereas **CIE XYZ** places all pure spectral colors in the positive octant with $Y$ encoding luminance and normalized chromaticities $(x, y, z)$. Because XYZ does not predict perceptual color differences, **CIE $L^*a^*b^*$** maps luminance to perceptual lightness $L^*$ and chromaticity to green-red ($a^*$) and blue-yellow ($b^*$) axes.`,
        '**Bayer Color Filter Array (CFA) & Demosaicing (Slides 89–90):** Each photosite carries only one filter (`G R / B G` alternating Bayer pattern). Green pixels appear twice as often because human vision is most sensitive to green (luminance & high-frequency detail). Estimating the missing two channels at each pixel from neighbors is called **demosaicing**.',
        String.raw`**White Balance & Gamma Correction (Slides 92–95):** **White balance** neutralizes color casts so neutral gray/white surfaces look neutral under varying lighting. **Gamma correction** accounts for higher human eye sensitivity to intensity differences in darker areas: non-linear encoding ($Y' = Y^{1/\gamma}$) expands dark regions and compresses bright regions prior to quantization, and display decoding ($\hat{Y} = Y'^{\gamma}$) suppresses visible quantization noise in dark regions.`,
        String.raw`**Image Compression — JPEG & DCT (Slides 96–97):** Luminance is preserved with higher fidelity than chrominance (eyes are more sensitive to brightness than color). Uses $8\times 8$ pixel patch-based **Discrete Cosine Transform (DCT)** (an approximation to PCA on natural images) or wavelets, quantizes coefficients to integers, and applies **Huffman coding** (shorter codes for more frequent values). Slide 96 example: Original JPG (824 KB) → 50% lossy (76 KB) → 80% lossy (38 KB, visible blocking artifacts). Modern methods also use deep network-based compression.`,
      ],
      formulas: [
        {
          id: 'f-shannon',
          label: "Shannon's Sampling Theorem & Nyquist Rate (Slide 85)",
          latex: String.raw`f_s \ge 2 f_{\max}, \qquad r_s = \frac{1}{f_s}`,
          where: [
            String.raw`$f_s$: sampling frequency; $f_{\max}$: Nyquist frequency (highest frequency component in the signal)`,
            String.raw`$r_s = 1/f_s$: Nyquist rate (inverse of minimum sampling frequency, as notated on Slide 85)`,
          ],
        },
        {
          id: 'f-cie-xyz',
          label: 'CIE RGB-to-XYZ Transform & Chromaticity Coordinates (Slide 88)',
          latex: String.raw`\begin{bmatrix} X \\ Y \\ Z \end{bmatrix} = \frac{1}{0.17697}\begin{bmatrix} 0.49 & 0.31 & 0.20 \\ 0.17697 & 0.81240 & 0.01063 \\ 0.00 & 0.01 & 0.99 \end{bmatrix}\begin{bmatrix} R \\ G \\ B \end{bmatrix}, \quad x = \frac{X}{X+Y+Z},\; y = \frac{Y}{X+Y+Z},\; z = \frac{Z}{X+Y+Z}`,
          where: [
            String.raw`$Y$: luminance (brightness) channel in CIE XYZ space`,
            String.raw`$x, y, z$: normalized chromaticity coordinates isolating color independent of luminance`,
          ],
        },
        {
          id: 'f-lab-gamma',
          label: 'CIE L*a*b* Space & Gamma Encoding/Decoding (Slides 91, 93–94)',
          latex: String.raw`L^* = 116\,f\!\left(\frac{Y}{Y_n}\right),\; a^* = 500\!\left[f\!\left(\frac{X}{X_n}\right)-f\!\left(\frac{Y}{Y_n}\right)\right],\; b^* = 200\!\left[f\!\left(\frac{Y}{Y_n}\right)-f\!\left(\frac{Z}{Z_n}\right)\right], \qquad Y' = Y^{1/\gamma},\; \hat{Y} = Y'^{\gamma}`,
          where: [
            String.raw`$X_n, Y_n, Z_n$: tristimulus values of reference white; $f(\cdot)$: non-linear visual response function`,
            String.raw`$Y'$: gamma-compressed transmitted luminance; $\hat{Y}$: display-decoded luminance`,
          ],
        },
      ],
      table: {
        title: 'Digital Camera Sensing Pipeline Stages (Slides 80–82)',
        headers: ['Stage', 'Components in Order', 'Primary Function'],
        rows: [
          ['1. Camera Body', 'Scene Radiance → Optics → Aperture → Shutter', 'Focuses light, controls light volume (aperture) and exposure duration (shutter)'],
          ['2. Sensor Chip', 'Sensor (CCD/CMOS) → Gain (ISO) → ADC → **RAW**', 'Converts photons to voltages, applies ISO amplification, digitizes into raw pixel data'],
          ['3. ISP & Output', 'Demosaic → Denoise & Sharpen → White Balance → Gamma/Curve → Compress → **JPEG**', 'Interpolates Bayer CFA colors, removes noise, corrects illuminant cast, applies perceptual gamma, and compresses via 8×8 DCT + quantization + Huffman coding'],
        ],
      },
    },
    {
      id: 'm1-params-affine-calibration',
      title: 'Intrinsic/Extrinsic Parameters, Perspective Theorems, Affine Models & Calibration',
      slideRef: 'Slides 105–113',
      summary:
        'Connects continuous 3D world geometry to discrete sensor pixels via intrinsic and extrinsic parameters, states the algebraic theorems characterizing perspective and affine projection matrices, compares weak-perspective vs. paraperspective approximations, and introduces 3D rig camera calibration.',
      points: [
        '**Discrete Pixels vs. Continuous Scene (Slide 105):** Digital images (like the retina) consist of discrete rectangular pixels sampling a continuous real-world scene.',
        String.raw`**Intrinsic Parameters & Normalized Image Plane (Slides 105–106):** Internal camera parameters (focal length, pixel size, optical center) map camera coordinates to an idealized **normalized image plane** placed at unit distance from the pinhole parallel to the sensor, centered at $\hat{c}$. Normalized coordinates $\hat{x} = X/Z,\; \hat{y} = Y/Z$ are independent of specific focal length or pixel size.`,
        String.raw`**Extrinsic Parameters (Slides 105, 107):** Define the camera’s 3D position and orientation in a fixed world coordinate system via rigid rotation $R$ and translation $T$: $P_{\text{camera}} = R \cdot P_{\text{world}} + T$.`,
        String.raw`**Perspective Projection Matrix — Theorem 1 (Slide 108):** Characterizes when a $3\times 4$ matrix $\mathcal{M} = (\mathcal{A}\;\;\boldsymbol{b})$ is a valid perspective projection matrix, zero-skew perspective projection matrix, or zero-skew unit-aspect-ratio perspective projection matrix using $\text{Det}(\mathcal{A})$ and row cross products.`,
        String.raw`**Affine Projection Models & Theorem 2 (Slides 109–111):** Maps homogeneous 3D point $P = (X, Y, Z, 1)^T$ to non-homogeneous 2D point $p = (x, y)^T$ via a $2\times 4$ matrix $\boldsymbol{p} = \mathcal{M}\boldsymbol{P}$. **Theorem 2:** An affine projection matrix can be written uniquely as a general weak-perspective projection matrix.`,
        String.raw`**Weak-Perspective Projection (Slides 110–111):** Two-step model: (1) orthogonally project 3D point $P$ onto $P'$ on an intermediate plane $\Pi_r$ (parallel to image plane $\pi$ through reference point $R$); (2) perspective project $P'$ onto image point $p$ (reduces to uniform scaling). Assumes small scene depth variation relative to camera distance; lacks depth accuracy for large depth variations.`,
        String.raw`**Paraperspective Projection (Slides 109–111):** Two-step model: (1) project 3D point $P$ onto $P'$ on $\Pi_r$ using **parallel projection along line $\Delta$** (joining optical center $O$ to reference point $R$); (2) perspective project onto $p$. Reduces distortion for objects closer to or farther from the camera — more accurate than weak-perspective, though still an approximation to true perspective.`,
        String.raw`**Geometric Camera Calibration (Slides 112–113):** Process of estimating intrinsic and extrinsic parameters (and correcting lens distortion) to accurately map 3D world points to 2D image points — critical in robotics, 3D reconstruction, AR, and autonomous driving. Uses a **3D calibration rig** consisting of **three mutually orthogonal gridded planes** defining World Coordinate System $(W)$ with origin $O_w$ and axes $(\boldsymbol{i}_w, \boldsymbol{j}_w, \boldsymbol{k}_w)$, observed by Camera Coordinate System $(C)$ with axes $(\boldsymbol{i}_c, \boldsymbol{j}_c, \boldsymbol{k}_c)$ at the optical center. Known 3D grid corners $P$ are matched to observed 2D image coordinates $p'$ to determine camera parameters.`,
      ],
      formulas: [
        {
          id: 'f-int-ext',
          label: 'Normalized Projection & World-to-Camera Extrinsic Transform (Slides 106–107)',
          latex: String.raw`\hat{p} = \begin{pmatrix} \hat{x} \\ \hat{y} \\ 1 \end{pmatrix} = \frac{1}{Z}\begin{pmatrix} \mathrm{Id} & 0 \end{pmatrix} P, \qquad P_{\text{camera}} = R \cdot P_{\text{world}} + T, \qquad \begin{pmatrix} x_{\text{camera}} \\ y_{\text{camera}} \\ z_{\text{camera}} \end{pmatrix} = \begin{pmatrix} R & T \\ 0 & 1 \end{pmatrix}\begin{pmatrix} x_{\text{world}} \\ y_{\text{world}} \\ z_{\text{world}} \\ 1 \end{pmatrix}`,
          where: [
            String.raw`$\hat{x} = X/Z,\; \hat{y} = Y/Z$: normalized image coordinates at unit focal distance`,
            String.raw`$R, T$: extrinsic rotation matrix and translation vector from world frame to camera frame`,
          ],
        },
        {
          id: 'f-theorem1',
          label: 'Theorem 1 — Conditions on Perspective Projection Matrix M = (A | b) (Slide 108)',
          latex: String.raw`\text{Det}(\mathcal{A}) \neq 0, \qquad (\boldsymbol{a}_1 \times \boldsymbol{a}_3)\cdot(\boldsymbol{a}_2 \times \boldsymbol{a}_3) = 0, \qquad (\boldsymbol{a}_1 \times \boldsymbol{a}_3)\cdot(\boldsymbol{a}_1 \times \boldsymbol{a}_3) = (\boldsymbol{a}_2 \times \boldsymbol{a}_3)\cdot(\boldsymbol{a}_2 \times \boldsymbol{a}_3)`,
          where: [
            String.raw`$\mathcal{M} = (\mathcal{A}\;\;\boldsymbol{b})$: $3\times 4$ projection matrix with $\boldsymbol{a}_1^T, \boldsymbol{a}_2^T, \boldsymbol{a}_3^T$ denoting the three rows of $\mathcal{A}$`,
            String.raw`Condition 1 ($\text{Det}(\mathcal{A}) \neq 0$): necessary & sufficient for a perspective projection matrix`,
            String.raw`Conditions 1 + 2: necessary & sufficient for **zero skew**`,
            String.raw`Conditions 1 + 2 + 3: necessary & sufficient for **zero skew and unit aspect ratio**`,
          ],
        },
        {
          id: 'f-affine-proj',
          label: 'Affine Projection Equation & Theorem 2 (Slide 109)',
          latex: String.raw`\boldsymbol{p} = \mathcal{M}\boldsymbol{P}`,
          where: [
            String.raw`$\mathcal{M}$: $2\times 4$ affine projection matrix (Theorem 2: uniquely expressible as a general weak-perspective matrix)`,
            String.raw`$\boldsymbol{P} = (X, Y, Z, 1)^T$: homogeneous 3D world point; $\boldsymbol{p} = (x, y)^T$: non-homogeneous 2D image point`,
          ],
        },
      ],
      table: {
        title: 'Comparison: Perspective vs. Orthographic / Weak-Perspective vs. Paraperspective (Slides 41–42, 108–111)',
        headers: ['Feature', 'Perspective Projection', 'Orthographic / Weak-Perspective', 'Paraperspective Projection'],
        rows: [
          ['Projection Rays', String.raw`Converge at optical center $O$`, String.raw`Parallel rays perpendicular to image plane $\pi$ (or onto $\Pi_r$, then scaled)`, String.raw`Parallel rays slanted along line $\Delta$ (connecting $O$ to reference point $R$) onto $\Pi_r$, then scaled`],
          ['Mathematical Form', String.raw`$\bar{\mathbf{x}} = [x/z, y/z, 1]^T$; $3\times 4$ matrix $\mathbf{P} = \mathbf{K}[\mathbf{R}\mid\mathbf{t}]$`, String.raw`$\mathbf{x} = [sI_{2\times 2}\mid 0]\mathbf{p}$; $2\times 4$ affine $\boldsymbol{p} = \mathcal{M}\boldsymbol{P}$`, String.raw`$2\times 4$ affine projection $\boldsymbol{p} = \mathcal{M}\boldsymbol{P}$ (two-step slanted parallel + scale)`],
          ['Depth Effect', 'True foreshortening: farther objects appear smaller', 'Ignores internal depth variation; uniform scaling only', String.raw`Partially accounts for off-axis angle & depth differences relative to $R$`],
          ['Accuracy & Use Case', 'Exact pinhole geometry; required for close objects & large depth variation', 'Simple computation; valid only when object depth is small vs. camera distance', 'More accurate than weak-perspective with reduced distortion, yet simpler than full perspective'],
        ],
      },
      diagram: {
        id: 'diag-projection-compare',
        title: '3D-to-2D Projection Comparison: Perspective, Orthographic/Weak-Perspective & Paraperspective (Slides 41–42, 109–111)',
        caption:
          'Comparison of ray convergence in perspective projection against orthogonal parallel projection (weak-perspective) and slanted parallel projection along OR (paraperspective).',
        type: 'projection-compare',
      },
      labPreset: {
        label: 'Compare 3D-to-2D Projections in 3D Lab',
        presetId: 'projections',
      },
    },
  ],
  importantQuestions: [
    {
      id: 'm1-q1',
      number: 1,
      question:
        'Define Computer Vision and explain its objectives, challenges and major real-world applications with suitable examples.',
      marksHint: '8–10 Marks',
      slideRef: 'Slides 1–2, 4–9',
      linkedSectionId: 'm1-intro-vision',
      directAnswerIntro:
        '**Computer Vision (CV)** is a subcategory of Artificial Intelligence (AI) that focuses on building and using digital systems to process, analyze, and interpret visual data so computing devices can correctly identify objects or people in digital images and take appropriate action.',
      structuredPoints: [
        {
          heading: '1. Definition & Core Processing Mechanism (Slide 1)',
          bullets: [
            'Enables computing devices to derive meaningful understanding from digital images and videos and act on it.',
            'Uses **Convolutional Neural Networks (CNNs)** to process visual data at the pixel level.',
            'Uses deep learning **Recurrent Neural Networks (RNNs)** to understand how one pixel relates to another.',
          ],
        },
        {
          heading: '2. Primary Objectives of Computer Vision (Slides 1–2)',
          bullets: [
            '**Detection & Recognition:** Locate and identify people and objects (e.g., face detection combined with color-based clothing and hair detection).',
            '**Scene Understanding (Instance Segmentation):** Describe and delineate every person and object with pixel-level masks and labels in complex scenes.',
            '**3D Scene Reconstruction:** Recover 3D geometry from multiple 2D views using **Structure from Motion (SfM)** (sparse 3D point clouds from overlapping photos) and **Stereo Matching** (detailed 3D building façade models from Internet photos).',
            '**Actionable Decision Making:** Translate visual interpretation into automated control (e.g., robotic picking or autonomous driving).',
          ],
        },
        {
          heading: '3. Key Challenges (Slides 1 & 4)',
          bullets: [
            '**Inverse Problem:** Vision attempts to recover unknown 3D scene properties from insufficient 2D image information, so multiple interpretations can match the same image.',
            '**Need for Disambiguation Models:** Solving vision requires **physics-based models**, **probabilistic models**, or **machine learning trained on large sets of examples**.',
            '**Context Gap vs. Human Vision:** Unlike humans — who rely on lifetimes of context to separate objects, judge distance, perceive motion, and spot anomalies — digital systems lack built-in real-world context.',
          ],
        },
        {
          heading: '4. Major Real-World Industrial & Consumer Applications (Slides 5–9)',
          table: {
            title: 'Real-World Computer Vision Applications with Slide Examples',
            headers: ['Application Domain', 'Role & Concrete Example from Slides'],
            rows: [
              ['**Optical Character Recognition (OCR)**', 'Reading handwritten postal codes (`LeNet 5` digit demo) and Automatic Number Plate Recognition (ANPR)'],
              ['**Machine Inspection**', 'Rapid quality-assurance inspection using stereo vision + specialized lighting for aircraft wing / auto body tolerances, and X-ray defect detection in steel castings'],
              ['**Retail & Warehouse Logistics**', 'Automated checkout lanes/stores; autonomous package delivery, pallet-carrying "drives", and robotic bin picking'],
              ['**Medical Imaging**', 'Registering pre-operative and intra-operative imagery; long-term studies of brain morphology as people age'],
              ['**Self-Driving Vehicles & Photogrammetry**', 'Point-to-point autonomous driving and autonomous flight; automated 3D model construction from aerial/drone imagery'],
              ['**Entertainment, Surveillance & Biometrics**', 'Hollywood CGI match move (*Jurassic Park*) with matting, multi-camera motion capture, intruder/traffic/pool drowning surveillance (`swimeye.com`), fingerprint access & forensics'],
              ['**Consumer Photography & AR**', 'Panorama stitching, HDR exposure bracketing, face morphing, snapshot 3D modeling, video stabilization, 3D photo walkthroughs, face detection autofocus, webcam visual authentication'],
            ],
          },
        },
      ],
    },
    {
      id: 'm1-q2',
      number: 2,
      question:
        'Explain the architecture of a Computer Vision system using a neat block diagram. Compare its operation with the human vision system.',
      marksHint: '8–10 Marks',
      slideRef: 'Slides 1, 3, 80–82, 103–104',
      linkedSectionId: 'm1-intro-vision',
      directAnswerIntro:
        'A Computer Vision system mimics the biological sensing-and-interpretation pipeline of human sight by pairing an optical/electronic **sensing device** with a digital **interpreting device** to convert raw visual scenes into structured labels or actions.',
      structuredPoints: [
        {
          heading: '1. Architecture of a Computer Vision System (Slides 3, 80–82)',
          bullets: [
            '**Stage 1 — Visual Input:** Light reflected from a real-world scene (e.g., a bowl containing oranges, bananas, lemons, and peaches) enters the system as visual data.',
            '**Stage 2 — Sensing Device (Camera / Webcam):** Optics, aperture, and shutter collect scene radiance; a **CCD/CMOS sensor chip** converts photons to electrical signals, applies ISO gain, and digitizes them via an **ADC** into a digital image.',
            '**Stage 3 — Interpreting Device (Computer / AI Algorithms):** An Image Signal Processor (demosaicing, denoising, white balance, gamma) prepares the image, and vision algorithms — including **CNNs** (pixel-level processing) and **RNNs** (pixel-to-pixel relationships) — extract features and classify objects.',
            '**Stage 4 — Output:** Produces recognized labels (`bowl, oranges, bananas, lemons, peaches`), bounding boxes, segmentation masks, 3D reconstructions, or control actions.',
          ],
        },
        {
          heading: '2. Operation of the Human Vision System (Slides 1, 3, 103–104)',
          bullets: [
            '**Sensing Organ (Eye):** The **cornea** and **lens** focus light onto the **retina** (with sharp central vision at the **fovea**), where photoreceptor cells convert light into neural signals transmitted along the **optic nerve**.',
            '**Interpreting Organ (Brain):** Processes neural signals using lifetimes of visual context to distinguish objects, judge distances, detect motion, and identify anomalies, yielding immediate understanding (`bowl, oranges, bananas, lemons, peaches`).',
          ],
        },
        {
          heading: '3. Comparison: Human Vision System vs. Computer Vision System',
          table: {
            title: 'Human Vision vs. Computer Vision System (Slides 1, 3, 104)',
            headers: ['Parameter', 'Human Vision System', 'Computer Vision System'],
            rows: [
              ['**Sensing Device**', 'Human Eye (cornea, iris, lens, retina, fovea)', 'Camera / Webcam (optics, aperture, shutter, CCD/CMOS sensor, ADC)'],
              ['**Signal Pathway**', 'Photoreceptors → Optic nerve → Brain', 'Photodiodes → Voltage/ADC → Digital pixel array → Computer'],
              ['**Interpreting Device**', 'Human Brain', 'Computing device running ISP + CNNs / RNNs / vision models'],
              ['**Training & Context**', 'Head start from lifetimes of natural experience', 'Requires large labeled/self-supervised datasets, physics-based or probabilistic models'],
              ['**Example Output**', 'Instant recognition: `bowl, oranges, bananas, lemons, peaches`', 'Predicted output tags/actions: `bowl, oranges, bananas, lemons, peaches`'],
            ],
          },
        },
      ],
      diagramToDraw:
        'Two parallel horizontal block pipelines separated by a dashed divider (Slide 3): Top row = Human Vision System [Bowl of Fruit] → [Eye: Sensing device] → [Brain: Interpreting device] → [bowl, oranges, bananas, lemons, peaches]; Bottom row = Computer Vision System [Input] → [Sensing device: Camera/Webcam] → [Interpreting device: Computer] → [Output labels].',
    },
    {
      id: 'm1-q3',
      number: 3,
      question:
        'Discuss why Computer Vision is an inverse problem. Explain the difficulties involved in recovering 3D information from 2D images.',
      marksHint: '8 Marks',
      slideRef: 'Slides 1, 4, 41–42, 52–55, 58–68, 71–85',
      linkedSectionId: 'm1-intro-vision',
      directAnswerIntro:
        'In **forward image formation** (computer graphics / optics), known 3D geometry, surface reflectance, lighting, and camera parameters deterministically produce a 2D image. **Computer Vision is the inverse problem** (Slide 4): it seeks to recover unknown 3D scene properties from 2D images where insufficient information exists to uniquely specify the solution.',
      structuredPoints: [
        {
          heading: '1. Why Computer Vision is an Inverse Problem (Slide 4)',
          bullets: [
            'A 2D image provides **insufficient information** to uniquely determine the underlying 3D world — many different combinations of 3D shape, depth, lighting, and material can generate the exact same pixel intensities.',
            'Examples cited in Slide 4 include **Autonomous Vehicles** (inferring 3D road/obstacle structure from camera feeds) and **Numerical conversion**.',
            'Because direct inversion is ill-posed, CV must incorporate **physics-based models**, **probabilistic models**, or **machine learning from large sets of examples** to disambiguate among candidate solutions.',
          ],
        },
        {
          heading: '2. Key Difficulties in Recovering 3D Information from 2D Images',
          bullets: [
            String.raw`**Loss of Depth During 3D-to-2D Projection (Slides 41–42, 106):** Perspective projection divides by depth ($\hat{x} = X/Z,\; \hat{y} = Y/Z$), collapsing every 3D point along a viewing ray onto the same 2D pixel; orthographic projection discards $z$ altogether.`,
            String.raw`**Focal Length vs. Distance Ambiguity (Slides 52–53):** Especially with long focal length lenses, focal length and object distance are strongly correlated — an apparent size change cannot be separated cleanly between zooming (changing $f$) and object/camera motion (changing $Z$).`,
            String.raw`**Photometric & Shading Entanglement (Slides 58–68):** Observed image radiance combines incident illumination $L_i(\lambda)$, surface normal $\hat{n}$ (foreshortening $\hat{v}_i \cdot \hat{n}$), and material BRDF $f_r$, further complicated by **self-shadowing** ($\hat{v}_i \cdot \hat{n} < 0$), **specular highlights**, and multi-bounce **global illumination**.`,
            String.raw`**Lens & Optical Distortions (Slides 54–55, 71, 75–77):** Wide-angle radial distortion (barrel/pincushion) bends straight lines; defocus creates a **circle of confusion ($c$)**; **chromatic aberration** causes color fringing; **vignetting** darkens image edges.`,
            String.raw`**Sensor Sampling, Noise & Aliasing (Slides 81, 85–86, 94):** High ISO amplification adds noise, coarse quantization introduces visible errors in dark areas without gamma correction, and insufficient band-limiting ($f_s < 2f_{\max}$) creates irreversible aliasing.`,
            '**Lack of Lifetime Context (Slide 1):** Unlike humans who draw on lifetimes of contextual priors to infer distance and object identity, computer vision systems must explicitly encode or learn all priors.',
          ],
        },
      ],
    },
    {
      id: 'm1-q4',
      number: 4,
      question:
        'Explain the evolution and applications of Computer Vision in areas such as medical imaging, industrial inspection, surveillance and autonomous driving.',
      marksHint: '10 Marks',
      slideRef: 'Slides 5–7, 10–15',
      linkedSectionId: 'm1-history',
      directAnswerIntro:
        'From early blocks-world line labeling in the 1970s to modern deep learning and real-time 3D mapping, Computer Vision has matured into a foundational technology across healthcare, manufacturing, public safety, and autonomous mobility.',
      structuredPoints: [
        {
          heading: '1. Evolution of Computer Vision Across Decades (Slides 10–15)',
          table: {
            title: 'Historical Progression of Computer Vision',
            headers: ['Era', 'Focus & Paradigm', 'Key Developments'],
            rows: [
              ['**1970s**', 'Early symbolic visual input for AI reasoning', 'Blocks world, line labeling, pictorial structures, articulated body models (generalized cylinders), intrinsic images, stereo correspondence, optical flow'],
              ['**1980s**', 'Sophisticated mathematical & quantitative analysis', 'Image pyramids blending, shape from shading/texture/focus, edge detection, physically based models, regularization-based surface reconstruction, Markov random fields, Kalman filters, 3D range data merging'],
              ['**1990s**', 'Uncalibrated projective 3D geometry & faces', 'Projective invariants, factorization-based SfM, dense stereo matching, multi-view reconstruction, graph cuts, particle filtering, face tracking & face recognition, image segmentation'],
              ['**2000s**', 'Vision–graphics synergy & data-driven learning', 'Image-based rendering & modeling, interactive tone mapping, texture synthesis/inpainting, computational photography, feature-based & region-based recognition'],
              ['**2010s–2020**', 'Large datasets & deep learning revolution', 'SuperVision CNN, object instance segmentation, single-image whole-body/gesture fitting, KinectFusion depth fusion, smartphone AR occlusion, SLAM/VIO, autonomous Skydio R1 drone mapping, vision & language'],
            ],
          },
        },
        {
          heading: '2. Applications in Key Domains (Slides 5–7, 15)',
          bullets: [
            '**Medical Imaging (Slides 5–6):** Registering pre-operative and intra-operative imagery (e.g., 3D volume visualization of internal organs/vessels) to guide clinical procedures, and performing long-term studies of human brain morphology as patients age.',
            '**Industrial / Machine Inspection (Slides 5–6):** Rapid parts inspection for quality assurance using multi-camera stereo vision with specialized illumination to verify tight tolerances on aircraft wings and auto body parts; detecting internal defects in steel castings using X-ray vision; and automated robotic manipulators picking parts in warehouse logistics.',
            '**Surveillance & Security (Slide 7):** Continuous monitoring for intruders, automated analysis of highway traffic, monitoring swimming pools to detect drowning victims (e.g., `swimeye.com`), and fingerprint/biometric recognition for access authentication and forensics.',
            '**Autonomous Driving & Flight (Slides 5–6, 15):** Self-driving cars equipped with vision sensors/LiDAR capable of point-to-point navigation between cities, autonomous aerial flight, and real-time 3D surface/path map computation onboard fully autonomous drones (e.g., Skydio R1).',
          ],
        },
      ],
    },
    {
      id: 'm1-q5',
      number: 5,
      question:
        'With a neat diagram, explain the working principle of a pinhole camera and the formation of an inverted image.',
      marksHint: '6–8 Marks',
      slideRef: 'Slides 42–43, 98–99',
      linkedSectionId: 'm1-projections-pinhole',
      directAnswerIntro:
        'A **pinhole camera** operates on the **pinhole effect** (also called **central perspective**): light travels in straight lines through a tiny opening (pinhole) into a light-tight box, projecting an inverted 2D image of a 3D scene onto the opposite interior screen.',
      structuredPoints: [
        {
          heading: '1. Working Principle — The Pinhole Effect (Slides 43 & 98)',
          bullets: [
            'In a homogeneous medium, light travels in straight lines (**light rays**).',
            'If a screen faces an illuminated object without a barrier, rays from every object point strike every point on the screen, producing only a uniform blur.',
            'Placing an opaque dark box with a tiny aperture (**pinhole**) between the subject and the screen restricts incoming light so that rays from each point on the subject pass through the pinhole and strike a unique point on the back **image plane (screen)**.',
          ],
        },
        {
          heading: '2. Formation of an Inverted Image (Slides 43 & 98)',
          bullets: [
            'Light rays originating from the **top** of the subject (e.g., the top of a balloon or candle flame) travel straight downward through the pinhole and strike the **bottom** of the interior back screen.',
            'Light rays originating from the **bottom** of the subject travel straight upward through the pinhole and strike the **top** of the interior back screen.',
            String.raw`Because all rays cross over at the pinhole $O$, the resulting projected image on the real image plane is **upside-down (inverted)** (and left-to-right reversed).`,
          ],
        },
        {
          heading: '3. Virtual Image Plane & Practical Pinhole Considerations (Slides 98–99)',
          bullets: [
            String.raw`**Virtual Image Plane:** To avoid handling negative signs from inversion during mathematical modeling, it is convenient to consider a conceptual **virtual image plane placed in front of the pinhole** at the same distance $f$ as the actual image plane. This virtual image is **upright (non-inverted)** and strictly equivalent to the actual inverted image.`,
            '**Finite Pinhole Size:** A real pinhole has a small finite diameter, so each point on the image plane gathers a cone of rays subtending a finite solid angle (trading brightness against blur).',
            '**Why Real Cameras Add Lenses (Slide 99):** Lenses gather significantly more light from a large aperture while keeping the image in sharp focus.',
          ],
        },
      ],
      diagramToDraw:
        'Side-view pinhole camera box (Slides 43 & 98): Draw an upright object (candle/arrow) on the right, straight rays from its top and bottom crossing through the small pinhole O in the front wall of the dark box, forming an inverted image on the back image plane at distance −f, plus a dashed upright virtual image plane placed in front of the pinhole at distance +f.',
    },
    {
      id: 'm1-q6',
      number: 6,
      question:
        'Derive the mathematical relationship for perspective projection of a 3D point onto a 2D image plane.',
      marksHint: '8–10 Marks',
      slideRef: 'Slides 42, 44, 48, 52, 56, 106–108',
      linkedSectionId: 'm1-projections-pinhole',
      directAnswerIntro:
        String.raw`Perspective projection maps a 3D scene point onto a 2D image plane along a straight ray passing through the camera’s optical center $O$, dividing transverse coordinates by depth $Z$ so farther objects project smaller.`,
      structuredPoints: [
        {
          heading: 'Step 1: Normalized Image Plane (Unit Focal Distance, Slides 42 & 106)',
          paragraph:
            String.raw`Let the camera coordinate frame be centered at optical center $O$ with optical axis along $Z$. Consider a 3D point $P = (X, Y, Z)^T$ in camera coordinates projecting onto the **normalized image plane** located at unit distance $z = 1$ parallel to the sensor:`,
          latex: String.raw`\hat{x} = \frac{X}{Z}, \qquad \hat{y} = \frac{Y}{Z}, \qquad \bar{\mathbf{x}} = \mathcal{P}_z(\mathbf{p}) = \begin{bmatrix} x/z \\ y/z \\ 1 \end{bmatrix} = \frac{1}{Z}\begin{pmatrix} \mathrm{Id} & 0 \end{pmatrix} P`,
          where: [
            String.raw`$(\hat{x}, \hat{y})$: normalized image coordinates independent of focal length or pixel size`,
            String.raw`$Z$: depth of the 3D point along the optical axis`,
          ],
        },
        {
          heading: 'Step 2: Scaling by Focal Length f & Shifting by Principal Point (Slides 44–45, 52)',
          paragraph:
            String.raw`By similar triangles between the 3D point at depth $Z$ and the virtual image plane at focal length $f$, multiplying normalized coordinates by $f$ and adding the image-space center offset (principal point) $(c_x, c_y)$ yields sensor pixel coordinates $(x_s, y_s)$:`,
          latex: String.raw`x = f\frac{X}{Z}, \quad y = f\frac{Y}{Z} \qquad \Longrightarrow \qquad x_s = f\frac{X}{Z} + c_x, \quad y_s = f\frac{Y}{Z} + c_y`,
        },
        {
          heading: 'Step 3: Incorporating World-to-Camera Extrinsics (Slides 52, 56, 107)',
          paragraph:
            String.raw`When the 3D point $\mathbf{p} = P_{\text{world}}$ is expressed in an external world frame, it is first transformed into camera coordinates via extrinsic rotation $\mathbf{R}$ (with rows $\mathbf{r}_x, \mathbf{r}_y, \mathbf{r}_z$) and translation $\mathbf{t} = (t_x, t_y, t_z)^T$: $P_{\text{camera}} = \mathbf{R}P_{\text{world}} + \mathbf{t}$. Perspective division gives normalized coordinates $(x_c, y_c)$ and final pixel coordinates $(x_s, y_s)$:`,
          latex: String.raw`x_c = \frac{\mathbf{r}_x \cdot \mathbf{p} + t_x}{\mathbf{r}_z \cdot \mathbf{p} + t_z}, \quad y_c = \frac{\mathbf{r}_y \cdot \mathbf{p} + t_y}{\mathbf{r}_z \cdot \mathbf{p} + t_z}, \qquad x_s = f\frac{\mathbf{r}_x \cdot \mathbf{p} + t_x}{\mathbf{r}_z \cdot \mathbf{p} + t_z} + c_x, \quad y_s = f\frac{\mathbf{r}_y \cdot \mathbf{p} + t_y}{\mathbf{r}_z \cdot \mathbf{p} + t_z} + c_y`,
        },
        {
          heading: 'Step 4: Unified Homogeneous Camera Matrix Form (Slides 48–49, 108)',
          paragraph:
            String.raw`Combining intrinsic matrix $\mathbf{K}$ and extrinsic pose $[\mathbf{R} \mid \mathbf{t}]$ yields the $3\times 4$ perspective projection matrix $\mathbf{P}$ (or invertible $4\times 4$ form $\tilde{\mathbf{P}} = \tilde{\mathbf{K}}\mathbf{E}$). By **Theorem 1**, a $3\times 4$ matrix $\mathcal{M} = (\mathcal{A}\;\;\boldsymbol{b})$ is a perspective projection matrix if and only if $\text{Det}(\mathcal{A}) \neq 0$:`,
          latex: String.raw`\tilde{\mathbf{x}} \sim \mathbf{P}\tilde{\mathbf{p}} = \mathbf{K}\begin{bmatrix}\mathbf{R} & \mathbf{t}\end{bmatrix}\tilde{\mathbf{p}}, \qquad \tilde{\mathbf{P}} = \begin{bmatrix}\mathbf{K} & \mathbf{0} \\ \mathbf{0}^T & 1\end{bmatrix}\begin{bmatrix}\mathbf{R} & \mathbf{t} \\ \mathbf{0}^T & 1\end{bmatrix} = \tilde{\mathbf{K}}\mathbf{E}`,
        },
      ],
      diagramToDraw:
        'Side-view similar triangles geometry: Optical center O at origin, optical axis Z extending right, virtual image plane perpendicular to Z at distance f, 3D point P(X, Y, Z) at height Y and depth Z, and ray OP intersecting the image plane at height y = f·Y/Z.',
    },
    {
      id: 'm1-q7',
      number: 7,
      question:
        'Explain camera intrinsic parameters, focal length, principal point and pixel spacing. Discuss their role in camera calibration.',
      marksHint: '8–10 Marks',
      slideRef: 'Slides 44–49, 54–55, 105–108, 112–113',
      linkedSectionId: 'm1-intrinsics-fov-matrix',
      directAnswerIntro:
        String.raw`**Camera intrinsic parameters** describe the internal optical and sensor geometry of a camera (represented by the intrinsic calibration matrix $\mathbf{K}$), relating the camera’s 3D coordinate system to discrete 2D pixel measurements on the image sensor.`,
      structuredPoints: [
        {
          heading: '1. Key Camera Intrinsic Parameters (Slides 44–47, 52, 70, 105–106)',
          bullets: [
            String.raw`**Focal Length ($f$):** Distance from the optical center/lens to the focal plane where parallel rays converge. In digital imaging on a pixel grid $[0, W) \times [0, H)$, $f$ is often expressed in **pixel units** rather than millimeters; it controls image scaling and horizontal field of view ($\tan(\theta_H/2) = W/(2f)$).`,
            String.raw`**Principal Point / Camera Center $(c_x, c_y)$:** Point where the camera’s optical axis intersects the image plane (denoted $\hat{c}$ on the normalized plane; sensor plane 3D origin $\mathbf{c}_s$). It provides the pixel-coordinate origin offset, typically near the center of the image.`,
            String.raw`**Pixel Spacing ($s_x, s_y$):** Physical spacing between discrete rectangular pixels along the sensor plane axes $x_s$ and $y_s$. Maps continuous metric sensor coordinates into discrete pixel indices and determines the pixel aspect ratio (Theorem 1 also characterizes zero-skew and unit aspect-ratio conditions).`,
            '**Radial Lens Distortion (Slides 54–55):** Real wide-angle lenses deviate from the linear projection model via barrel or pincushion radial distortion, shifting pixels toward or away from the image center.',
          ],
        },
        {
          heading: '2. Intrinsic Matrix in the Full Camera Model (Slides 48–49)',
          paragraph:
            String.raw`Intrinsics $\mathbf{K}$ combine with extrinsics $[\mathbf{R} \mid \mathbf{t}]$ (camera rotation and translation in world coordinates) to form the complete projection matrix:`,
          latex: String.raw`\mathbf{P} = \mathbf{K}\begin{bmatrix}\mathbf{R} & \mathbf{t}\end{bmatrix}, \qquad \tilde{\mathbf{P}} = \tilde{\mathbf{K}}\mathbf{E}`,
        },
        {
          heading: '3. Role in Geometric Camera Calibration (Slides 112–113)',
          bullets: [
            String.raw`**Objective of Calibration:** Estimate the camera’s intrinsic parameters ($\mathbf{K}$ and lens distortion) and extrinsic parameters ($R, T$) to establish an accurate mathematical mapping between 3D real-world coordinates and 2D sensor pixels.`,
            String.raw`**3D Calibration Rig Setup:** A known 3D calibration rig formed by **three mutually orthogonal gridded planes** defines the World Coordinate System $(W)$ with origin $O_w$ and axes $(\boldsymbol{i}_w, \boldsymbol{j}_w, \boldsymbol{k}_w)$, imaged by Camera Coordinate System $(C)$ with axes $(\boldsymbol{i}_c, \boldsymbol{j}_c, \boldsymbol{k}_c)$ centered at the optical center.`,
            String.raw`**Parameter Estimation Process:** Calibration algorithms match known 3D grid corner positions $P$ on the rig with their observed 2D image locations $p'$ to solve for intrinsic and extrinsic parameters and correct radial lens distortion.`,
            '**Applications Requiring Calibration:** Essential wherever accurate 3D measurements, distances, and positions are needed — including **robotics**, **3D reconstruction**, **augmented reality (AR)**, **photorealistic mosaics**, and **autonomous driving**.',
          ],
        },
      ],
      diagramToDraw:
        'Two neat sketches: (1) Camera sensor plane geometry (Slide 44) showing optical center O_c, sensor origin c_s, axes x_s and y_s with pixel spacing ticks s_x and s_y; (2) 3D corner calibration rig (Slide 112) with three orthogonal gridded planes (O_w, i_w, j_w, k_w) projecting point P_i to image point p_i in camera frame (i_c, j_c, k_c).',
    },
    {
      id: 'm1-q8',
      number: 8,
      question:
        'Derive the relationship between focal length, image width and horizontal field of view using suitable geometry.',
      marksHint: '6–8 Marks',
      slideRef: 'Slides 45–47',
      linkedSectionId: 'm1-intrinsics-fov-matrix',
      directAnswerIntro:
        String.raw`Using the right-triangle projection geometry formed by the camera focal point, the optical axis, and the image sensor plane, the focal length $f$ (in pixel units) is directly related to image width $W$ and horizontal field of view $\theta_H$.`,
      structuredPoints: [
        {
          heading: '1. Geometric Setup (Slides 45 & 47)',
          bullets: [
            String.raw`Consider an image sensor with pixel coordinates numbered over $[0, W) \times [0, H)$, where $W$ is the image width in pixels and $H$ is the image height in pixels.`,
            String.raw`Place the focal point (optical center) at the vertex on the optical axis, and place the image plane perpendicular to the optical axis at distance $f$ (focal length in pixel units).`,
            String.raw`The two extreme rays reaching the left and right borders of the image plane (width $W$) subtend the full horizontal field of view angle $\theta_H$ at the focal point.`,
            String.raw`Bisecting this isosceles triangle along the optical axis produces a **right-angled triangle** with: adjacent side $= f$, opposite side $= W/2$ (half image width), and interior angle at the focal point $= \theta_H / 2$ (half horizontal FOV).`,
          ],
        },
        {
          heading: '2. Trigonometric Derivation (Slides 45–46)',
          paragraph:
            'Applying the tangent ratio to the upper half right-angled triangle:',
          latex: String.raw`\tan\left(\frac{\theta_H}{2}\right) = \frac{\text{Opposite}}{\text{Adjacent}} = \frac{W / 2}{f} = \frac{W}{2f}`,
          where: [
            String.raw`$W / 2$: half of the horizontal image width`,
            String.raw`$f$: focal length measured in pixel units`,
            String.raw`$\theta_H / 2$: half of the horizontal field of view`,
          ],
        },
        {
          heading: '3. Solving for Focal Length f and Horizontal FOV',
          paragraph:
            String.raw`Rearranging the equation gives the focal length $f$ in terms of image width $W$ and horizontal field of view $\theta_H$ (and conversely $\theta_H$ in terms of $W$ and $f$):`,
          latex: String.raw`f = \frac{W}{2}\left[\tan\left(\frac{\theta_H}{2}\right)\right]^{-1} = \frac{W}{2\tan\!\left(\frac{\theta_H}{2}\right)}, \qquad \theta_H = 2\tan^{-1}\!\left(\frac{W}{2f}\right)`,
        },
        {
          heading: '4. Geometric Interpretation (Slides 45–47)',
          bullets: [
            String.raw`Focal length $f$ and horizontal FOV $\theta_H$ are inversely related for a fixed sensor width $W$: a **smaller focal length** yields a **wider field of view**, while a **larger focal length** produces a **narrower field of view**.`,
            String.raw`Expressing $f$ and camera center $(c_x, c_y)$ in pixel units makes the projection equations directly compatible with digital pixel coordinates $[0, W) \times [0, H)$.`,
          ],
        },
      ],
      diagramToDraw:
        'Right-triangle projection diagram (Slide 45): Horizontal optical axis from focal point vertex through vertical image plane at distance f out to depth Z; upper triangle leg at angle θ_H/2 meeting the image plane at vertical height W/2, plus a ray passing through (x, y, 1) to 3D point (X, Y, Z).',
    },
    {
      id: 'm1-q9',
      number: 9,
      question:
        'Explain 3D-to-2D projection and compare perspective, orthographic and para-perspective projection.',
      marksHint: '10 Marks',
      slideRef: 'Slides 40–42, 108–111',
      linkedSectionId: 'm1-params-affine-calibration',
      directAnswerIntro:
        String.raw`**3D-to-2D projection** is the geometric process of mapping 3D scene points $(X, Y, Z)$ onto a 2D image plane $(x, y)$. Depending on scene depth and computational complexity, computer vision uses **perspective**, **orthographic / weak-perspective**, or **paraperspective** projection models.`,
      structuredPoints: [
        {
          heading: '1. Perspective Projection (Slides 42 & 108)',
          paragraph:
            String.raw`Projects 3D points along rays converging at the optical center $O$ by dividing $x$ and $y$ by depth $z$, capturing true depth foreshortening where distant objects appear smaller. Represented by a $3\times 4$ matrix $\mathcal{M} = (\mathcal{A}\;\;\boldsymbol{b})$ with $\text{Det}(\mathcal{A}) \neq 0$ (Theorem 1):`,
          latex: String.raw`\bar{\mathbf{x}} = \mathcal{P}_z(\mathbf{p}) = \begin{bmatrix} x/z \\ y/z \\ 1 \end{bmatrix}`,
        },
        {
          heading: '2. Orthographic, Scaled Orthographic & Weak-Perspective Projection (Slides 41, 109–111)',
          paragraph:
            String.raw`**Pure orthography** drops the $z$-coordinate using parallel rays perpendicular to the image plane; **scaled orthography** multiplies by a uniform scale $s$ (useful for distant objects). **Weak-perspective projection** is a two-step affine model ($\boldsymbol{p} = \mathcal{M}\boldsymbol{P}$, $2\times 4$ matrix): (1) orthogonally project 3D point $P$ onto $P'$ on intermediate plane $\Pi_r$ (parallel to image plane $\pi$ through reference point $R$), then (2) apply perspective projection (uniform scaling) from $\Pi_r$ onto $\pi$. By **Theorem 2**, any affine projection matrix can be written uniquely as a general weak-perspective projection matrix.`,
          latex: String.raw`\mathbf{x} = [I_{2\times 2} \mid 0]\mathbf{p}, \qquad \mathbf{x} = [s I_{2\times 2} \mid 0]\mathbf{p}, \qquad \boldsymbol{p} = \mathcal{M}\boldsymbol{P}`,
        },
        {
          heading: '3. Paraperspective Projection (Slides 109–111)',
          bullets: [
            String.raw`A refined two-step **affine projection model** ($\boldsymbol{p} = \mathcal{M}\boldsymbol{P}$).`,
            String.raw`**Step 1:** Project 3D point $P$ onto point $P'$ on intermediate plane $\Pi_r$ using **parallel projection in the direction of line $\Delta$** (the line joining optical center $O$ to reference point $R$).`,
            String.raw`**Step 2:** Perspective project $P'$ from $\Pi_r$ onto final image point $p$ (uniform scaling).`,
            'Adjusts for off-axis viewing direction to reduce distortions for objects closer to or farther from the camera, making it a **more accurate approximation than weak-perspective**, though still not true perspective.',
          ],
        },
        {
          heading: '4. Detailed Comparison Table',
          table: {
            title: 'Perspective vs. Orthographic / Weak-Perspective vs. Paraperspective',
            headers: ['Property', 'Perspective', 'Orthographic / Weak-Perspective', 'Paraperspective'],
            rows: [
              ['**Ray Direction**', String.raw`All rays converge at optical center $O$`, String.raw`Parallel rays perpendicular to image plane $\pi$ / plane $\Pi_r$`, String.raw`Parallel rays slanted along line $\Delta = OR$ onto $\Pi_r$`],
              ['**Projection Class**', String.raw`Non-linear projective ($3\times 4$ matrix)`, String.raw`Linear / Affine ($2\times 4$ matrix)`, String.raw`Linear / Affine ($2\times 4$ matrix)`],
              ['**Depth Sensitivity**', String.raw`Exact ($1/Z$ scaling per point)`, 'Assumes negligible depth variation vs. camera distance', 'Better accounts for depth/off-axis variation than weak-perspective'],
              ['**Computational Simplicity**', String.raw`Higher complexity (non-linear division by $Z$)`, 'Simplest computation (pure scaling)', 'Simple affine math with higher fidelity than weak-perspective'],
              ['**Best Application**', 'Close scenes, wide FOV, accurate 3D geometry', 'Distant objects with small relative depth', 'Moderate-distance / off-axis objects needing a tighter linear approximation'],
            ],
          },
        },
      ],
      diagramToDraw:
        'Three-panel projection diagram (Slides 41–42, 110): (1) Perspective with rays converging at O; (2) Weak-perspective/Orthographic with horizontal perpendicular projection from P, Q onto reference plane Π_r followed by rays through O to image plane π; (3) Paraperspective with slanted rays parallel to line OR projecting P, Q onto Π_r followed by rays through O to π.',
    },
    {
      id: 'm1-q10',
      number: 10,
      question:
        'Explain axis-angle and quaternion representations of 3D rotations. Discuss their advantages and limitations.',
      marksHint: '10 Marks',
      slideRef: 'Slides 30, 32–39',
      linkedSectionId: 'm1-3d-rotations',
      directAnswerIntro:
        String.raw`Unlike 2D rotations (parameterized by a single angle $\theta$), 3D rotations require careful parameterizations to avoid issues such as Euler-angle **gimbal lock**. Two fundamental representations in computer vision and robotics are **Axis-Angle (Exponential Twist)** and **Unit Quaternions**.`,
      structuredPoints: [
        {
          heading: '1. Axis-Angle Representation & Rodrigues’ Rotation Formula (Slides 30, 32–35)',
          paragraph:
            String.raw`Defines any 3D rotation by a fixed unit axis $\hat{n}$ and rotation angle $\theta$. A vector $\mathbf{v}$ is decomposed into a parallel component $\mathbf{v}_\parallel$ (invariant) and a perpendicular component $\mathbf{v}_\perp$ (rotated by $\theta$ in-plane using the cross-product operator $[\hat{n}]_\times$):`,
          latex: String.raw`\mathbf{v}_\parallel = (\hat{n}\hat{n}^T)\mathbf{v}, \quad \mathbf{v}_\perp = (I - \hat{n}\hat{n}^T)\mathbf{v}, \quad \mathbf{v}_\times = [\hat{n}]_\times \mathbf{v}, \quad \mathbf{v}_{\times\times} = [\hat{n}]_\times^2\mathbf{v} = -\mathbf{v}_\perp`,
          where: [
            String.raw`$[\hat{n}]_\times = \begin{bmatrix} 0 & -\hat{n}_z & \hat{n}_y \\ \hat{n}_z & 0 & -\hat{n}_x \\ -\hat{n}_y & \hat{n}_x & 0 \end{bmatrix}$: skew-symmetric cross-product matrix`,
          ],
        },
        {
          heading: 'Rodrigues’ Matrix Form (Slide 35)',
          paragraph:
            String.raw`Combining these components produces **Rodrigues’ Rotation Formula**, which efficiently computes the $3\times 3$ rotation matrix $R(\hat{n}, \theta)$:`,
          latex: String.raw`R(\hat{n}, \theta) = I + \sin\theta\,[\hat{n}]_\times + (1 - \cos\theta)[\hat{n}]_\times^2`,
        },
        {
          heading: '2. Unit Quaternions & SLERP (Slides 30, 36–38)',
          paragraph:
            String.raw`Unit quaternions represent 3D rotations using **four numbers** (one real and three imaginary parts) lying on a 4D unit sphere, completely eliminating gimbal lock. Smooth interpolation between two orientations $q_0$ and $q_1$ by fraction $\alpha$ is performed using **Spherical Linear Interpolation (SLERP)** via Equation 2.44 or Equation 2.45:`,
          latex: String.raw`q_2 = q_r^\alpha q_0 \;\; \text{(Eq. 2.44)}, \qquad q_2 = \frac{\sin((1-\alpha)\theta)}{\sin\theta} q_0 + \frac{\sin(\alpha\theta)}{\sin\theta} q_1 \;\; \text{(Eq. 2.45)}, \quad \theta = \cos^{-1}(q_0 \cdot q_1)`,
          algorithm: {
            title: 'SLERP Procedure — slerp(q_0, q_1, α) (Slide 36)',
            steps: [
              'q_r = q_1 / q_0 = (v_r, w_r)',
              'if w_r < 0 then q_r ← -q_r',
              'θ_r = 2 tan⁻¹(||v_r|| / w_r)',
              'n̂_r = N(v_r) = v_r / ||v_r||',
              'θ_α = α · θ_r',
            ],
          },
        },
        {
          heading: '3. Advantages and Limitations Comparison (Slides 30, 35, 38–39)',
          table: {
            title: 'Axis-Angle vs. Unit Quaternions',
            headers: ['Representation', 'Advantages', 'Limitations'],
            rows: [
              ['**Axis-Angle (Rodrigues)**', String.raw`1. **Minimal representation** with no additional parameter constraints. 2. Intuitive and straightforward to specify exact poses when $\theta$ is in degrees. 3. Straightforward derivatives of $R$ with respect to $\omega$ when $\theta$ is in radians. 4. Efficient matrix evaluation via Rodrigues’ formula.`, '1. Less convenient for chaining multiple rigid transformations. 2. Less suited than quaternions for smooth continuous interpolation/tracking of moving cameras.'],
              ['**Unit Quaternions**', '1. Completely avoids **gimbal lock**. 2. Has **no discontinuities**, ideal for tracking smoothly moving cameras. 3. Efficient composition/chaining of rigid transformations. 4. Smooth shortest-path rotation interpolation via **SLERP**.', String.raw`1. Non-minimal (uses 4 numbers: 1 real + 3 imaginary, representing points on a unit sphere). 2. Less directly intuitive than an axis and angle in degrees. 3. Trigonometric SLERP (Eq. 2.45) requires extra care for **numerical precision issues** when $q_0$ and $q_1$ are very close together.`],
            ],
          },
        },
      ],
      diagramToDraw:
        'Axis-angle 3D geometric diagram (Slide 32): Draw vertical unit axis n̂ perpendicular to a tilted plane, original vector v split into vertical v_∥ and in-plane v_⊥, perpendicular vector v_× in the plane, rotated in-plane vector u_⊥ at angle θ from v_⊥, and final rotated vector u rising to the same height as v.',
    },
  ],
};
