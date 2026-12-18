import { ModuleData } from '../types';

export const module5Data: ModuleData = {
  id: 5,
  code: 'Module 5',
  title: 'High-level Vision: Registration, Smooth Surfaces & Outlines, Range Data & Recognition',
  shortTitle: 'High-level Vision',
  syllabusRefs:
    'T2: Chap 12-12.1 to 12.3, Chap 13-13.1 to 13.3, Chap 14-14.1 to 14.4, Chap 17-17.1 to 17.3; T1: Chap 6-6.1 to 6.6',
  syllabusSummary:
    'High-level Vision: Registration (Rigid Objects, Verification, Image Mosaics, Homography Estimation, Iterated Closest Points, Deformable Registration), Smooth Surfaces and their Outlines (Contour Geometry, Differential Geometry, Gauss Map, Occluding Contours, Surface Geometry, Visual Events & Aspect Graph), Range Data, Detecting Objects in Images, and Recognition.',
  contactHours: '08 Hours',
  slideCount: 81,
  labId: 'module5',
  labTitle: 'Module 5 Interactive 3D Registration & Surface Contour Lab',
  labSubtitle:
    'Explore Iterated Closest Points (ICP) 3D point-cloud alignment, smooth surface occluding contours (v ⊥ N), and Gauss Map inflection folding.',
  sections: [
    {
      id: 'm5-rigid-registration',
      title: 'Registering Rigid Objects',
      slideRef: 'Slides 2–7',
      summary:
        'Registering rigid objects is the process of aligning or mapping two or more rigid bodies (objects that do not deform or change shape) into a common coordinate system in computer vision or 3D geometry so corresponding points match as closely as possible.',
      points: [
        '**Rigid Objects**: No deformation or internal changes occur; only spatial transformations (rigid body motion) are applied — **no distortion, shearing, or non-linear transformations** are involved.',
        '**Allowed Transformations**: **Translation** (shifting along the $x$, $y$, or $z$ axis), **Rotation** (rotating around an axis), and **Scaling** (uniformly resizing the object, optional in some cases).',
        '**Applications**: **3D modeling and reconstruction**, **Medical imaging** (e.g., aligning rigid anatomical structures like bones), **Robotics** (e.g., aligning sensor data with 3D maps), and **Augmented reality** (aligning virtual objects with the real-world environment).',
      ],
      numberedPoints: [
        '**Feature Extraction**: Identify key points or landmarks on the rigid objects (e.g., edges, corners, or geometric features).',
        '**Correspondence Matching**: Establish correspondences between points on the objects to align.',
        '**Transformation Estimation**: Compute the rigid transformation (rotation and translation) that minimizes the alignment error.',
        '**Apply Transformation**: Use the computed transformation to align one object to the other.',
      ],
      formulas: [
        {
          id: 'm5-f-rigid-ls',
          label: 'Least-Squares Rigid Registration Objective (Slide 5)',
          latex: String.raw`\sum_{i} \left\| s R(\theta) x_i + t - y_{c(i)} \right\|^2`,
          where: [
            String.raw`$x_i \in S$: A point in the source set`,
            String.raw`$y_{c(i)} \in T$: The corresponding point in the target set $T$ (known mapping via $c(i)$)`,
            String.raw`$s$: Uniform scale factor`,
            String.raw`$R(\theta)$: Rotation matrix parameterized by $\theta$`,
            String.raw`$t$: Translation vector`,
          ],
          examNote:
            'This objective measures the squared distance between each transformed source point and its corresponding target point.',
        },
      ],
      examTip:
        'State all three allowed transformations (translation, rotation, optional uniform scale) and explicitly mention that shearing, distortion, and non-linear deformations are excluded in rigid registration.',
    },
    {
      id: 'm5-verification',
      title: 'Verification: Comparing Transformed and Rendered Source to Target',
      slideRef: 'Slides 8–10',
      summary:
        'Verification validates the registration of a 3D object with an actual 2D image by rendering the transformed model through the camera model and scoring how well it agrees with image edges.',
      numberedPoints: [
        '**Estimate the transformation parameters** aligning the 3D source object with the target image.',
        '**Render the transformed model** using the camera model.',
        '**Compare the rendering** with the actual image.',
      ],
      points: [
        '**Scoring Function (Slide 9)**: Overlay the object silhouette on the image, compare **predicted edges** with **actual image edges**, and measure similarity (e.g., the fraction of overlapping edges).',
        '**Reliability Challenge**: Edge points are **unreliable in textured regions**, where background or surface texture creates misleading edges.',
        '**Improving Verification — Hidden Lines (Slide 10)**: Exclude invisible components of the 3D model from scoring.',
        '**Improving Verification — Edge Orientation**: Compare **edge orientations** (not just edge locations) to improve matching reliability.',
        '**Improving Verification — Textured Regions**: **Smooth textures** to suppress noise before edge comparison.',
      ],
      examTip:
        'For verification questions, always include the 3-step pipeline (Estimate -> Render -> Compare) plus the 3 improvements: Hidden Lines, Edge Orientation, and Smoothing Textured Regions.',
    },
    {
      id: 'm5-image-mosaics',
      title: 'Application: Building Image Mosaics & Transformation Types',
      slideRef: 'Slides 11–16, 23–29, 32–33',
      summary:
        'An image mosaic stitches multiple overlapping images into a single seamless larger image that appears captured in one shot, built on image registration — aligning two or more images to a common coordinate frame by matching key points ("tokens").',
      diagram: {
        id: 'm5-diag-reg-pipeline',
        title: 'Image Registration & Mosaic Stitching Pipeline',
        caption:
          'Five-stage workflow: overlapping capture (20–40%), SIFT/ORB/SURF feature matching, 3×3 homography + RANSAC estimation, image warping, and feathering / multi-band blending (Slides 13–15).',
        type: 'registration-pipeline',
      },
      numberedPoints: [
        '**Capture Overlapping Images**: Collect images with **20–40% overlap** so common features are visible between adjacent frames, maintaining consistent camera settings to avoid lighting or exposure mismatches.',
        '**Detect and Match Features ("Tokens")**: Extract distinctive keypoints/tokens (corners, edges, or unique textures) using **SIFT** (Scale-Invariant Feature Transform), **ORB** (Oriented FAST and Rotated BRIEF), or **SURF** (Speeded-Up Robust Features), and match them efficiently across images (e.g., using **Approximate Nearest Neighbors** for large datasets).',
        '**Compute Geometric Transformation**: Calculate the homography matrix (e.g., `cv2.findHomography()`) from matched features and apply **RANSAC** (Random Sample Consensus) for robust outlier handling.',
        '**Warp and Align Images**: Warp each image to align geometrically with its neighbors in a common coordinate frame.',
        '**Blend and Create the Final Mosaic**: Merge aligned images using **feathering** or **multi-band blending** to eliminate seams and smooth transitions.',
      ],
      table: {
        title: 'Types of 2D / Planar Registration Transformations (Slide 27)',
        headers: [
          'Transformation Type',
          'Preserves Shape',
          'Preserves Angles',
          'Preserves Parallelism',
          'Allows Scaling',
          'Handles Perspective Distortion',
        ],
        rows: [
          ['**Rigid (Euclidean)** — slide & rotate without changing shape', 'Yes', 'Yes', 'Yes', 'No', 'No'],
          ['**Rigid with Scaling** — adds uniform resizing to rigid motion', 'Yes', 'Yes', 'Yes', 'Uniform', 'No'],
          ['**Affine** — adds stretching to scaling and rotation', 'No', 'No', 'Yes', 'Yes', 'No'],
          ['**Projective (Homography)** — plane projective 3D-to-2D mapping', 'No', 'No', 'No', 'Yes', 'Yes'],
        ],
      },
      points: [
        '**Real-World Applications (Slides 12, 25, 29)**: **Panoramic photography** (cylindrical/spherical views for landscapes, real estate, VR/AR), **Aerial & Satellite imaging** (flight path mosaics for agriculture, urban planning, disaster management), **Medical imaging**, **Robotics & autonomous navigation**, and **Surveillance / Video analysis** (registering frames to separate moving objects from the background and analyze trajectories).',
        '**Tools & Libraries (Slides 15, 33)**: **OpenCV** (feature detection, matching, `cv2.findHomography()`, warping, real-time image/video processing), **NumPy** (matrix operations), **Matplotlib** (visualization), **Lourakis Library** (C/C++ homography estimation tools), and **MATLAB Functions** (multiple view geometry).',
        '**Key Limitations & Challenges (Slides 16, 32)**: **Parallax effects** (depth differences causing misalignment), **Lighting and exposure differences** (visible seams and inconsistent color transitions), **Lens distortion** (wide-angle or fisheye lenses), **Featureless areas** (empty skies or uniform surfaces lacking keypoints), **Accumulated errors** across multiple images, **Camera tilt**, and **Computational complexity** on high-resolution datasets.',
        '**Solutions to Registration Challenges (Slide 32)**: Apply **Bundle Adjustment** to jointly optimize accumulated errors across all images, and **Feathering / Multi-band Blending** for seamless transitions.',
      ],
      examTip:
        'Memorize the Slide 27 Transformation Comparison Table (Rigid, Rigid+Scale, Affine, Homography) and the 5 limitations + 2 solutions (Bundle Adjustment and Feathering).',
    },
    {
      id: 'm5-homography',
      title: 'Homography Estimation',
      slideRef: 'Slides 30–31',
      summary:
        'A homography maps points from one image plane $\\mathcal{I}_1$ to another $\\mathcal{I}_2$ using a generic $3 \\times 3$ matrix $\\mathcal{H}$ with nonzero determinant in homogeneous coordinates; it handles perspective distortions and requires at least four corresponding points.',
      points: [
        String.raw`**Homogeneous Coordinates**: The $i$-th point $\boldsymbol{x}_1^{(i)} = (x_1^{(i)}, y_1^{(i)}, 1)$ in $\mathcal{I}_1$ maps to its corresponding point $\boldsymbol{x}_2^{(i)} = (x_2^{(i)}, y_2^{(i)}, 1)$ in $\mathcal{I}_2$ through the $3 \times 3$ homography matrix $\mathcal{H}$ ($\det(\mathcal{H}) \neq 0$).`,
        '**Minimum Correspondences**: Estimating the elements of $\\mathcal{H}$ requires **four or more corresponding points** on the plane between the two images (each pair provides two linear equations).',
        '**Purpose**: Handles perspective distortions such as aligning aerial views or correcting camera viewing angles.',
      ],
      formulas: [
        {
          id: 'm5-f-homography-map',
          label: 'Projective Mapping via 3×3 Homography Matrix (Slide 31)',
          latex: String.raw`\begin{pmatrix} x_2^{(i)} \\ y_2^{(i)} \end{pmatrix} = \begin{pmatrix} \dfrac{h_{11}x_1^{(i)} + h_{12}y_1^{(i)} + h_{13}}{h_{31}x_1^{(i)} + h_{32}y_1^{(i)} + h_{33}} \\[12pt] \dfrac{h_{21}x_1^{(i)} + h_{22}y_1^{(i)} + h_{23}}{h_{31}x_1^{(i)} + h_{32}y_1^{(i)} + h_{33}} \end{pmatrix}`,
          where: [
            String.raw`$(x_1^{(i)}, y_1^{(i)})$: Coordinates of the $i$-th point in image $\mathcal{I}_1$`,
            String.raw`$(x_2^{(i)}, y_2^{(i)})$: Coordinates of its corresponding point in image $\mathcal{I}_2$`,
            String.raw`$h_{jk}$: Elements of the $3 \times 3$ homography matrix $\mathcal{H}$ with $\det(\mathcal{H}) \neq 0$`,
          ],
        },
        {
          id: 'm5-f-homography-obj',
          label: 'Robust Reprojection Error Objective (Slide 31)',
          latex: String.raw`\sum_{i \in \text{points}} g\!\left( \left( x_2^{(i)} - \frac{h_{11}x_1^{(i)} + h_{12}y_1^{(i)} + h_{13}}{h_{31}x_1^{(i)} + h_{32}y_1^{(i)} + h_{33}} \right)^2 + \left( y_2^{(i)} - \frac{h_{21}x_1^{(i)} + h_{22}y_1^{(i)} + h_{23}}{h_{31}x_1^{(i)} + h_{32}y_1^{(i)} + h_{33}} \right)^2 \right)`,
          where: [
            String.raw`$g(\cdot)$: Robust cost function applied to the squared reprojection error across all matched points`,
          ],
        },
        {
          id: 'm5-f-homography-lin',
          label: 'Linearized Homography Equations (Slide 31)',
          latex: String.raw`\begin{aligned}
x_2^{(i)}(h_{31}x_1^{(i)} + h_{32}y_1^{(i)} + h_{33}) - (h_{11}x_1^{(i)} + h_{12}y_1^{(i)} + h_{13}) &= 0 \\
y_2^{(i)}(h_{31}x_1^{(i)} + h_{32}y_1^{(i)} + h_{33}) - (h_{21}x_1^{(i)} + h_{22}y_1^{(i)} + h_{23}) &= 0
\end{aligned}`,
          examNote:
            'Clearing the denominator converts the rational mapping into two linear equations per correspondence; 4 point pairs give 8 equations to solve for H up to scale.',
        },
      ],
    },
    {
      id: 'm5-icp',
      title: 'Iterated Closest Points (ICP)',
      slideRef: 'Slides 17–22',
      summary:
        'Iterated Closest Points (ICP) is a widely used algorithm in computer vision and robotics for aligning 3D shapes by iteratively minimizing the distance difference between two point clouds.',
      labPreset: {
        label: 'Open 3D ICP Alignment Lab',
        presetId: 'icp',
      },
      numberedPoints: [
        '**Step 1 — Initialization**: Start with an initial alignment guess (e.g., the identity transformation $\\mathcal{T}_{init}$).',
        '**Step 2 — Correspondence**: Find closest point associations via nearest-neighbor search (e.g., using **KD-trees**).',
        '**Step 3 — Transformation Estimation**: Compute the best-fit rigid transformation using methods like **Singular Value Decomposition (SVD)**.',
        '**Step 4 — Apply Transformation**: Update the source (reading) point cloud with the estimated transformation.',
        '**Step 5 — Convergence Check**: Stop when convergence criteria are satisfied (e.g., error reduction drops below a threshold).',
      ],
      algorithm: {
        title: 'Algorithm 1: Summary of ICP Algorithm (Slide 19)',
        steps: [
          'Require: Reading cloud P (frame A), Reference cloud Q (frame B), and initial transform T_init.',
          "Filter input clouds: P' ← datafilter(P) and Q' ← datafilter(Q).",
          'Initialize transform: T_(i-1 -> i) ← T_init.',
          'Repeat:',
          "  Move reading cloud: P'_i ← T_(i-1 -> i)(P'_(i-1)).",
          "  Associate nearest points: M_i ← match(P'_i, Q').",
          '  Filter outliers: W_i ← outlier(M_i).',
          "  Estimate optimal update: T_(i -> i+1) ← argmin_T error(T(P'_i), Q').",
          'Until convergence.',
          'Ensure: Composed final transformation T_(A -> B) = (○_i T_(i-1 -> i)) ○ T_init.',
        ],
      },
      formulas: [
        {
          id: 'm5-f-icp-dist',
          label: 'ICP Sum of Squared Distances Objective Function (Slide 20)',
          latex: String.raw`\begin{aligned}
E_{dist}(\omega, T) &= \sum_{i=1}^{n} \left| R_{\omega} \cdot P_i + T - P'_i \right|^2 \\
&= \sum_{i=1}^{n} \Big( (x_i \cos\omega - y_i \sin\omega + T_x - x'_i)^2 + (x_i \sin\omega + y_i \cos\omega + T_y - y'_i)^2 \Big)
\end{aligned}`,
          where: [
            String.raw`$P_i = (x_i, y_i)$: Source point in the moving point cloud`,
            String.raw`$P'_i = (x'_i, y'_i)$: Corresponding nearest-neighbor point in the reference cloud`,
            String.raw`$R_{\omega}$: Rotation matrix parameterized by rotation angle $\omega$`,
            String.raw`$T = (T_x, T_y)$: Translation vector`,
          ],
          examNote:
            'Minimizes the sum of squared Euclidean distances between corresponding points across iterations.',
        },
      ],
      points: [
        '**Variants of ICP (Slide 21)**: **Point-to-Point ICP**, **Point-to-Plane ICP**, **Generalized ICP**, and **Robust ICP** (for handling outliers). (Slide 18 also contrasts standard ICP, **kd-tree ICP**, and **GF-ICP** on 3D Stanford Bunny point clouds.)',
        '**Applications of ICP (Slide 22)**: **3D Object Recognition**, **Robotic Navigation and Mapping (SLAM)**, **Medical Imaging** (e.g., aligning scans), and **Augmented Reality**.',
      ],
    },
    {
      id: 'm5-deformable-registration',
      title: 'Registering Deformable Objects',
      slideRef: 'Slides 63–69',
      summary:
        'Deformable (non-rigid) object registration aligns objects whose shapes change in complex, unpredictable ways — essential across medical imaging, computer vision, graphics, and robotics.',
      points: [
        '**Importance in Medical Imaging (Slide 64)**: Accurate alignment of medical images is crucial for **diagnosis**, **treatment planning**, and **surgical guidance**.',
        '**Importance in Computer Vision (Slide 64)**: Registration enables **object tracking**, **motion analysis**, and **shape reconstruction**.',
        '**Challenges (Slide 65)**: **Non-rigid deformations** (organs or muscles change shape in complex, unpredictable ways), **Noise and artifacts** (medical scans contain noise/artifacts hindering accuracy), and **Computational complexity** (demands efficient algorithms).',
        '**Applications (Slide 69)**: **Medical Imaging** (surgical planning, image-guided therapy, disease diagnosis), **Computer Graphics** (image morphing, animation, virtual reality), and **Robotics** (object manipulation, navigation, path planning).',
      ],
      table: {
        title: 'Registration Techniques & Deformation Models (Slides 66–68)',
        headers: ['Comparison Axis', 'Approach A', 'Approach B'],
        rows: [
          [
            '**Transformation Type (Slide 66)**',
            '**Rigid Registration**: Assumes objects only undergo translations and rotations.',
            '**Non-rigid Registration**: Accounts for complex, deformable changes in object shape.',
          ],
          [
            '**Matching Cue (Slide 67)**',
            '**Feature-based**: Relies on identifying and matching salient features, such as points or lines.',
            '**Intensity-based**: Compares the intensity values of corresponding pixels in the images.',
          ],
          [
            '**Deformation Model (Slide 68)**',
            '**Parametric Models**: Represent deformations using mathematical functions, providing smoothness and control.',
            '**Non-parametric Models**: Represent deformations using local transformations, allowing flexibility but potentially introducing noise.',
          ],
        ],
      },
      examTip:
        'Slide 67 is the direct source for Important Question Q2 (Feature-based vs. Intensity-based registration), and Slide 64 supports Q1 (Importance of image registration).',
    },
    {
      id: 'm5-contour-diff-geom',
      title: 'Contour Geometry & Differential Geometry of Curves',
      slideRef: 'Slides 34–45',
      summary:
        'Contour geometry studies curves, shapes, and boundaries of objects or isolines; differential geometry provides the mathematical framework for analyzing curves, cusps, folds, and T-junctions in computer vision.',
      points: [
        '**Definition of a Contour (Slides 35–36)**: A curve or boundary connecting points of equal value in space — representing edges of shapes, intersections of surfaces, or isolines in 2D and 3D.',
        '**Applications of Contour Geometry (Slide 37)**: **Topography & Cartography** (elevation/depth contour lines on maps), **Computer Graphics & Vision** (contour detection, object recognition, 3D rendering), **Engineering & Design** (complex surfaces in automotive, aerospace, product design), and **Medical Imaging** (analyzing and segmenting structures in MRI/CT scans).',
        '**Mathematical Foundations (Slide 38)**: Described via parametric equations, implicit functions, or differential equations using **Coordinate Systems** (Cartesian, polar, spherical), **Curvature and Slope** (shape behavior), and **Intersection and Projection**.',
        '**Visualization & Representation (Slide 39)**: **Graphical techniques** (line drawings, shading, 3D models) and **Data structures** (meshes, polygons, parametric curves).',
      ],
      table: {
        title: 'Elements of Differential Geometry in Computer Vision (Slides 40–45)',
        headers: ['Geometric Element', 'Definition', 'Role in Computer Vision'],
        rows: [
          [
            '**Curves (Slide 41)**',
            'Smooth, continuous lines or paths defined in 2D or 3D space.',
            'Edge detection (object boundaries), feature extraction (e.g., Hough Transform for lines/circles), shape analysis, 3D reconstruction.',
          ],
          [
            '**Cusps (Slides 42–43)**',
            String.raw`Points on a curve where curvature becomes undefined or changes abruptly, forming a sharp point (e.g., $y = \sqrt{|x|} + \tfrac{1}{2}$ at $(0, 0.5)$ or sharp cusps on an evolute).`,
            'Keypoint detection (distinctive matching features), corner detection (e.g., Harris corner detection for high curvature), morphological analysis & character recognition.',
          ],
          [
            '**Folds (Slide 44)**',
            'Regions where a surface bends or transitions sharply, like creases or ridges.',
            '3D surface reconstruction (key features), texture analysis (textures/deformities), occlusion analysis (visibility when parts fold over others).',
          ],
          [
            '**T-Junctions (Slide 45)**',
            'Points where one curve or line intersects another, forming a T-like shape.',
            'Depth perception (occlusion and depth cues between surfaces), scene understanding (object overlaps in 2D/3D), segmentation (boundary intersections).',
          ],
        ],
      },
    },
    {
      id: 'm5-gauss-map',
      title: 'The Gaussian Image (Gauss Map) of a Plane Curve',
      slideRef: 'Slides 46–50',
      summary:
        'The Gauss map associates each point on a curve with a point on the unit circle (2D) or unit sphere (3D) via the tip of its unit normal vector, revealing curvature, sign changes, singular points, and double-covering folds.',
      labPreset: {
        label: 'Open Interactive Gauss Map Folding Lab',
        presetId: 'gaussmap',
      },
      points: [
        '**The Gauss Map (Slide 47)**: Places the normal vector (perpendicular to the curve) at each curve point onto the unit circle (2D) or unit sphere (3D); the tip of the normal vector gives the Gaussian image point.',
        '**Link to Curvature (Slides 47, 50)**: Curvature measures how much a curve bends — directly related to how fast the normal vector direction changes. Formally, it is understood from the limiting ratio of arc lengths on the unit circle to arc lengths on the curve as two points approach each other. Smaller change in normal direction means smaller curvature.',
        '**Curvature Sign & Orientation (Slide 48)**: **Positive curvature** occurs when the curve bends outward (**convex**); **Negative curvature** occurs when it bends inward (**concave**); curvature **changes sign at inflection points**.',
        '**Inflection Folding & Double Covering (Slides 49–50)**: At an inflection point $P$, the curve flattens momentarily and bends the opposite way. Nearby points $P^{\'\'}$ on either side have parallel tangents and normals, so the two sides of the curve map to the same arc on the unit circle — the Gauss map **reverses direction and folds over itself**, covering the unit circle twice (**double covering**).',
        '**3D Twisted Space Curves (Slide 48)**: A 3D curve can twist out of a single plane. At each point, the plane containing the tangent vector and the curve is the **osculating plane**. The 3D Gauss map maps tangent and normal vectors to the **unit sphere**; curvature is measured using the **osculating circle** in the normal plane, and 3D twisted curves typically have **no inflection points**.',
      ],
      table: {
        title: 'Point Classification via the Gauss Map (Slides 48–50)',
        headers: ['Curve Point Type', 'Local Curve Behavior', 'Gaussian Image Behavior'],
        rows: [
          ['**Regular Points**', 'Smooth bend, nonzero curvature.', 'Changes smoothly in the **same direction** as curve traversal.'],
          ['**Inflection Points**', 'Curve flattens momentarily; curvature sign flips.', 'Gauss map **reverses direction** and **folds** (double covering).'],
          ['**Cusps (First Kind)**', 'Sharp pointed singularity.', 'Direction of Gaussian image **remains unchanged**; map folds.'],
          ['**Cusps (Second Kind)**', 'Sharp pointed singularity.', 'Direction of Gaussian image **reverses**; map folds.'],
        ],
      },
      examTip:
        'Be ready to sketch Slide 49: an S-shaped curve γ with points P, P′ (inflection), P′′ on the left, mapping via the Gauss Map to a unit circle arc Q → Q′ that reverses and folds back through Q′′.',
    },
    {
      id: 'm5-smooth-surfaces',
      title: 'Smooth Surfaces, Occluding Contours & Surface Geometry',
      slideRef: 'Slides 51–62',
      summary:
        'Explains how grazing viewing rays define occluding contours and their 2D image projections, what contour singularities appear on smooth 3D surfaces, and the core concepts of differential surface geometry.',
      diagram: {
        id: 'm5-diag-surface-contour',
        title: 'Smooth 3D Surface Occluding Contour & Projected 2D Image Contour',
        caption:
          'Viewing ray v grazes the smooth surface at point P on the occluding contour perpendicular to outward surface normal N (v ⊥ N), separating front-facing and back-facing regions and projecting to point p on the 2D image contour (Slides 51–55, 74–77).',
        type: 'surface-contour',
      },
      labPreset: {
        label: 'Open 3D Occluding Contour Lab',
        presetId: 'contour',
      },
      points: [
        '**Occluding Contour vs. Image Contour (Slides 51–52, 75)**: The **occluding contour** is the 3D curve where the viewing cone grazes the surface ($v \\perp N$), dividing **front-facing** from **back-facing** regions. The **image contour** is its 2D projection onto the image plane.',
        '**Viewing Cone vs. Orthographic Projection (Slide 52)**: Under perspective projection, the viewing cone has its apex at the pinhole and grazes along the occluding contour. Under **orthographic projection**, the viewing cone becomes a **cylinder with parallel generators**. **Key Insight**: The **tangent plane** at the occluding contour projects directly onto the **tangent of the image contour**.',
        '**Conjugate Directions & Contour Singularities (Slides 53–55)**: The tangent of the occluding contour and the viewing direction are **conjugate directions**. **Inflection points** form at **parabolic points** on the surface; **cusps of the first kind** appear at **hyperbolic points** where curvature becomes infinite; **T-junctions** arise from image contour self-intersections. Notably, there are **no cusps of the second kind** for general viewpoints. Understanding these singularities aids shadow-boundary analysis and 3D reconstruction.',
        '**Parametrization & Tangent Planes (Slide 57)**: Surfaces are represented mathematically using **parametrization** (each surface point described by two parameters); a **tangent plane** at each point gives a local approximation of the surface.',
        '**Curvature & Gaussian Curvature (Slide 58)**: **Curvature** measures how a surface deviates from being flat; **Gaussian curvature** captures the **intrinsic** curvature measuring how much a surface bends at a point.',
        '**First & Second Fundamental Forms (Slide 59)**: The **First Fundamental Form** describes **metric properties** of the surface (distances and angles); the **Second Fundamental Form** captures **curvature information** of the surface.',
        '**Geodesics & Parallel Transport (Slide 60)**: **Geodesics** are shortest paths between two points on a surface (analogous to straight lines in Euclidean space); **Parallel transport** moves a vector along a curve while keeping its direction constant relative to the surface.',
        '**Intrinsic vs. Extrinsic Properties (Slide 61)**: **Intrinsic properties** can be measured solely from within the surface; **Extrinsic properties** depend on how the surface is embedded in 3D space.',
        '**Practical Applications of Surface Geometry (Slide 62)**: **Engineering** (designing aircraft wings and boat hulls), **Computer Graphics** (creating realistic 3D models and animations), and **Textile Design** (developing complex, aesthetically pleasing fabric patterns).',
      ],
    },
    {
      id: 'm5-visual-events',
      title: 'Visual Events, Aspect Graph & Contour Curvature Geometry',
      slideRef: 'Slides 70–81',
      summary:
        'Analyzes how contour features behave under moving observers via local/multilocal visual events and the Aspect Graph, and links 3D Gaussian curvature K to the viewing direction and contour curvature at point P.',
      points: [
        '**Stable Contour Features (Slide 71)**: Features such as inflections (where the surface curve changes direction and intersects the contour), cusps, and T-junctions are **stable** and usually survive small viewpoint changes (the contour deforms slightly while features persist nearby).',
        '**Gauss Map & Asymptotic Spherical Map (Slide 72)**: The **Gauss Map** projects surface normals onto a sphere (e.g., where a ridge crosses a parabolic line, a cusp forms on the Gauss map); the **Asymptotic Spherical Map** identifies boundaries where inflections or cusps appear or vanish.',
        '**Local Visual Events (Slide 72)**: Small, surface-geometry-driven transitions in contour features (e.g., inflections appearing when curves bend in specific ways, or cusps disappearing at a surface boundary).',
        '**Multilocal Visual Events (Slide 73)**: Global contour changes occurring when **multiple points of contact** between viewing rays and a surface interact.',
        '**Aspect Graph (Slide 73)**: Maps all possible appearances of an object from every viewpoint by combining **local** and **multilocal visual events** to track all contour transitions.',
        '**Geometry at Point $P$ (Slides 74–77, 79–80)**: At point $P$ on the occluding contour (Fig. 13.15), the **tangent plane** contains special directions $u$ and $v$ (alongside contour tangent $\\mathbf{t}$, projected tangent $\\mathbf{w}$, and viewing ray $\\mathbf{v}$), with outward **normal vector $\\mathbf{N}$**. How the 3D surface curves and how we view it combine to form the observed 2D outline.',
        '**Applications in Computer Vision (Slide 81)**: **Object Recognition** (identifying 3D object shapes/boundaries in 2D images via occluding contours), **3D Reconstruction** (inferring 3D shape from contours and curvatures for robotics and AR), and **Depth Estimation** (using the curvature–viewing-direction relationship to estimate depth from single or multiple views).',
      ],
      formulas: [
        {
          id: 'm5-f-k-sin2-theta',
          label: 'Gaussian Curvature & Viewing Direction Relation at Point P (Slide 78)',
          latex: String.raw`K \sin^2 \theta = \kappa_u \cdot \kappa_v`,
          where: [
            String.raw`$K$: Gaussian curvature at point $P$ (product of curvatures along two directions $u$ and $v$, measuring how curvy the surface is)`,
            String.raw`$\kappa_u, \kappa_v$: Curvatures along the two special directions $u$ and $v$ on the tangent plane`,
            String.raw`$\theta$: Angle between the viewing direction ($v$) and the special direction ($u$)`,
          ],
          examNote:
            'Connects intrinsic 3D surface curvature (K) directly to viewing geometry (θ) and observed contour curvature. (Slide 78 prints the heading inline without superscripts/subscripts as Ksin2θ = κu * κv.)',
        },
      ],
    },
  ],
  importantQuestions: [
    {
      id: 'm5-q1',
      number: 1,
      question: 'Define image registration. Explain its importance in computer vision.',
      marksHint: '6–8 Marks',
      slideRef: 'Slides 3, 26, 64',
      linkedSectionId: 'm5-rigid-registration',
      directAnswerIntro:
        '**Image registration** is the process of aligning or mapping two or more images (or rigid/deformable 3D objects) into a **common coordinate system/frame** so that corresponding points ("tokens" or features) match as closely as possible under a geometric transformation.',
      structuredPoints: [
        {
          heading: '1. Definition & Core Process (Slides 3, 26)',
          bullets: [
            'Aligns multiple images or 3D objects into a single unified coordinate frame under transformations such as **Rigid (Euclidean)**, **Rigid + Scale**, **Affine**, **Homography (Projective)**, or **Non-rigid (Deformable)**.',
            '**Three-step workflow (Slide 26)**: (i) Identify key points or **"tokens"** (corners, edges, unique textures) in each image, (ii) **Match** these corresponding points across images, and (iii) **Apply a mathematical transformation** minimizing alignment error.',
          ],
          latex: String.raw`\min_{s, R, t} \sum_{i} \left\| s R(\theta) x_i + t - y_{c(i)} \right\|^2`,
          where: [
            String.raw`$x_i \in S$: Source point; $y_{c(i)} \in T$: Corresponding target point`,
            String.raw`$s, R(\theta), t$: Scale, rotation matrix, and translation vector (for rigid registration)`,
          ],
        },
        {
          heading: '2. Importance in Computer Vision & Key Applications (Slides 7, 12, 22, 64, 69)',
          bullets: [
            '**Object Tracking & Motion Analysis (Slide 64)**: Aligning successive frames lets vision systems track moving objects, separate them from the background, and analyze trajectories (Slide 29).',
            '**3D Modeling & Shape Reconstruction (Slides 7, 64)**: Combines multiple views or 3D scans (e.g., via ICP) into complete 3D models.',
            '**Image Mosaics & Panoramas (Slides 12, 25)**: Stitches overlapping images into seamless panoramas, aerial/satellite maps (agriculture, urban planning, disaster management), and VR/AR environments.',
            '**Medical Imaging (Slides 7, 64, 69)**: Aligns rigid structures (bones) or deformable organs across scans for accurate **diagnosis, treatment planning, image-guided therapy, and surgical guidance**.',
            '**Robotics & Augmented Reality (Slides 7, 22, 69)**: Aligns sensor data with 3D maps (SLAM), aids object manipulation/navigation, and accurately overlays virtual objects onto the real world.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m5-q1',
        title: 'Image Registration Coordinate Alignment & 3-Step Flow (Slide 3)',
        type: 'registration-alignment',
        caption: 'Registration aligns misaligned images into a common coordinate frame around origin O by identifying tokens, matching features, and applying transformation T.',
      },
    },
    {
      id: 'm5-q2',
      number: 2,
      question: 'What is the difference between feature-based and intensity-based registration?',
      marksHint: '6–8 Marks',
      slideRef: 'Slides 6, 28, 67',
      linkedSectionId: 'm5-deformable-registration',
      directAnswerIntro:
        'Image registration techniques fall into two primary categories based on what image information drives alignment: **feature-based registration** matches extracted salient geometric tokens (points, edges, lines), whereas **intensity-based registration** directly compares pixel intensity values across the overlapping images.',
      structuredPoints: [
        {
          heading: '1. Feature-Based Registration (Slides 6, 14, 28, 67)',
          bullets: [
            'Relies on **identifying and matching salient features ("tokens")** such as points, corners, edges, lines, or unique textures.',
            '**Workflow**: Extract keypoints using descriptors like **SIFT**, **ORB**, or **SURF** -> establish correspondences (e.g., via **Approximate Nearest Neighbors**) -> estimate the geometric transformation (least squares, Homography + **RANSAC**, or ICP) -> warp/align.',
            'Handles large displacements, rotations, and scale changes effectively, but struggles in **featureless areas** (such as empty skies or uniform surfaces — Slide 16).',
          ],
        },
        {
          heading: '2. Intensity-Based Registration (Slides 16, 65, 67)',
          bullets: [
            'Directly **compares the intensity values of corresponding pixels** in the source and target images without first extracting sparse keypoints.',
            'Optimizes a similarity/error metric directly over pixel intensities to iteratively adjust rigid or deformable transformation parameters.',
            'Useful in domains like **medical imaging** where distinct geometric corners are scarce, but more sensitive to **lighting/exposure differences**, **noise, and imaging artifacts** (Slides 16, 65).',
          ],
        },
        {
          heading: '3. Side-by-Side Comparison',
          table: {
            title: 'Feature-Based vs. Intensity-Based Registration',
            headers: ['Aspect', 'Feature-Based Registration', 'Intensity-Based Registration'],
            rows: [
              ['**Primary Matching Cue**', 'Salient extracted features/tokens (points, corners, edges, lines).', 'Raw pixel intensity values across corresponding image locations.'],
              ['**Typical Algorithms**', 'SIFT, ORB, SURF + Approximate Nearest Neighbors + Homography/RANSAC.', 'Direct pixel-intensity similarity/error optimization over transformation parameters.'],
              ['**Computation Scope**', 'Operates on a sparse set of detected keypoints.', 'Operates densely across image pixels (higher computational cost for deformable models).'],
              ['**Main Challenges**', 'Fails in featureless areas (uniform surfaces, empty skies) or mismatched tokens.', 'Sensitive to brightness/exposure variations, noise, and medical scan artifacts.'],
              ['**Typical Use Cases**', 'Image mosaics, panoramas, aerial mapping, robotics, 3D landmark alignment.', 'Medical image registration (MRI/CT alignment) and dense deformable registration.'],
            ],
          },
        },
      ],
      diagram: {
        id: 'iq-m5-q2',
        title: 'Feature-Based vs. Intensity-Based Registration Pipelines (Slide 67)',
        type: 'feature-vs-intensity-reg',
        caption: 'Feature-based registration matches sparse keypoints (SIFT/ORB) to estimate a transform, whereas intensity-based methods directly optimize dense pixel similarity.',
      },
    },
    {
      id: 'm5-q3',
      number: 3,
      question: 'Explain the concept of smooth surfaces and their outlines in high-level vision.',
      marksHint: '8–10 Marks',
      slideRef: 'Slides 34–62, 70–81',
      linkedSectionId: 'm5-smooth-surfaces',
      directAnswerIntro:
        'In high-level vision, a smooth 3D object produces an informative 2D outline (**image contour**) formed by projecting the 3D **occluding contour** — the curve where viewing rays graze the surface tangentially ($v \\perp N$). Differential geometry links the curvature and singularities of this outline directly to the 3D surface shape.',
      structuredPoints: [
        {
          heading: '1. Occluding Contour & Image Contour (Slides 51–52, 75)',
          bullets: [
            '**Occluding Contour**: The 3D curve on a smooth surface where the viewing cone grazes the surface tangentially ($\\mathbf{v} \\perp \\mathbf{N}$), separating **front-facing** from **back-facing** regions.',
            '**Image Contour**: The 2D projection of the occluding contour onto the image plane.',
            '**Perspective vs. Orthographic**: Under perspective projection, rays form a **viewing cone** with apex at the pinhole; under **orthographic projection**, this becomes a **cylinder with parallel generators**.',
            '**Key Geometric Insight**: The **tangent plane** at the occluding contour projects directly onto the **tangent** of the 2D image contour, and the contour tangent and viewing direction are **conjugate directions** (Slide 53).',
          ],
        },
        {
          heading: '2. Surface Geometry, Curvature & Viewing Relation (Slides 57–61, 77–78)',
          bullets: [
            'Smooth surfaces are described by **two-parameter parametrization**, local **tangent planes**, the **First Fundamental Form** (metric properties: distances/angles), and the **Second Fundamental Form** (curvature).',
            '**Gaussian curvature $K$** is an **intrinsic** surface property (measurable within the surface), whereas **extrinsic** properties depend on 3D embedding.',
            'At any point $P$ on the occluding contour, surface Gaussian curvature $K$, viewing angle $\\theta$, and directional curvatures $\\kappa_u, \\kappa_v$ are linked by:',
          ],
          latex: String.raw`K \sin^2 \theta = \kappa_u \cdot \kappa_v`,
          where: [
            String.raw`$K$: Gaussian curvature of the 3D surface at point $P$`,
            String.raw`$\kappa_u, \kappa_v$: Curvatures along special tangent-plane directions $u$ and $v$`,
            String.raw`$\theta$: Angle between the viewing direction ($v$) and direction $u$`,
          ],
        },
        {
          heading: '3. Contour Singularities & The Gauss Map (Slides 47–55)',
          bullets: [
            '**Gauss Map**: Maps each point\'s unit normal onto the unit circle/sphere; reverses direction and **folds** (producing a **double covering**) at **inflection points** where curvature changes sign.',
            '**Inflections on Image Contours**: Arise at **parabolic points** of the smooth 3D surface.',
            '**Cusps of the First Kind**: Appear at **hyperbolic points** where image contour curvature becomes infinite (no cusps of the second kind occur for general viewpoints).',
            '**T-Junctions**: Formed by self-intersections of the image contour, providing strong depth and occlusion cues.',
          ],
        },
        {
          heading: '4. Visual Events, Aspect Graph & CV Applications (Slides 71–73, 81)',
          bullets: [
            '**Stability & Visual Events**: Inflections, cusps, and T-junctions are stable under small camera motions, changing only at **local visual events** (governed by the Gauss & asymptotic spherical maps) or **multilocal visual events** (multiple ray–surface contacts).',
            '**Aspect Graph**: Catalogs all qualitatively distinct views of a 3D object by combining local and multilocal events.',
            '**Applications**: **Object Recognition** (identifying 3D shapes from 2D boundaries), **3D Reconstruction** (inferring 3D shape from contour curvature), and **Depth Estimation**.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m5-q3',
        title: 'Smooth 3D Surface Occluding Contour & Projected 2D Outline (Slides 54 & 74)',
        type: 'surface-contour',
        caption: 'The occluding contour separates front-facing and back-facing halves where outward surface normal N is perpendicular to the grazing viewing ray v.',
      },
    },
    {
      id: 'm5-q4',
      number: 4,
      question: 'Describe how range data is used for detecting objects in images.',
      marksHint: '6–8 Marks',
      slideRef: 'Syllabus Q (M3 & M4.docx · T2 Ch. 14/17)',
      linkedSectionId: 'm5-icp',
      directAnswerIntro:
        '**Range data** directly measures the 3D distance (depth) from a sensor to scene surfaces, yielding a depth map $z(x, y)$ or 3D point cloud. Because range measurements encode true 3D geometry largely independent of lighting, color, and surface albedo, they simplify separating objects from cluttered backgrounds and matching 3D object shapes.',
      structuredPoints: [
        {
          heading: '1. Range Data Acquisition (T2 Ch. 14.1)',
          bullets: [
            '**Active Triangulation (Structured Light / Laser Striping)**: Projects a known light stripe or pattern onto the scene and triangulates 3D depth from the observed shift in the camera image.',
            '**Time-of-Flight (LiDAR / Laser Rangefinders)**: Measures the travel time or phase shift of emitted light pulses returning from scene surfaces to directly record 3D point clouds.',
          ],
        },
        {
          heading: '2. Surface Geometry & Discontinuity Extraction (T2 Ch. 14.2)',
          bullets: [
            '**Jump Edges (Depth Discontinuities)**: Sharp jumps in depth values immediately reveal object occlusion boundaries and separate foreground objects from the background.',
            '**Crease Edges (Orientation Discontinuities)**: Sudden changes in estimated local surface normals identify folds, corners, and edges where two object faces meet.',
            '**Curvature Classification**: Computing local surface normals and intrinsic curvatures (Gaussian curvature $K$ and mean curvature $H$) classifies surface regions into planar, cylindrical, convex, or concave patches.',
          ],
        },
        {
          heading: '3. Segmentation, Matching & Object Detection (T2 Ch. 14.3–14.4)',
          bullets: [
            '**Range Segmentation**: Groups neighboring 3D points with consistent normals or fitted geometric primitives (planes, cylinders, spheres) into candidate object regions.',
            '**Model Alignment & Pose Estimation**: Matches extracted 3D patches or local 3D descriptors against known object models to propose pose hypotheses, refined using **Iterated Closest Points (ICP)** (Slides 18–20).',
            '**Verification**: Projects the aligned 3D model back onto the range image to verify depth consistency and confirm no impossible free-space occlusion violations occur.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m5-q4',
        title: 'Range Data Object Detection Pipeline',
        type: 'range-detection-pipeline',
        caption: 'End-to-end 3D detection from active range sensing through jump/crease edge extraction, surface patch segmentation, ICP matching, and verification.',
      },
    },
    {
      id: 'm5-q5',
      number: 5,
      question: 'Explain the process of object recognition in computer vision.',
      marksHint: '8 Marks',
      slideRef: 'Syllabus Q (M3 & M4.docx · T2 Ch. 14/17)',
      linkedSectionId: 'm5-verification',
      directAnswerIntro:
        '**Object recognition** is the high-level computer vision process of determining **which known objects** are present in an input image (or 3D scan) and estimating their **location and pose** despite variations in viewpoint, illumination, clutter, and partial occlusion.',
      structuredPoints: [
        {
          heading: '1. End-to-End Object Recognition Pipeline (T2 Ch. 17 & Slides 6–10)',
          bullets: [
            '**Step 1 — Preprocessing & Feature Extraction**: Smooth noise and extract distinctive visual representations — low-level keypoints/descriptors (e.g., **SIFT**, corners, edges), **occluding contours**, **shape descriptors**, or 3D surface patches.',
            '**Step 2 — Grouping & Segmentation**: Organize low-level features into coherent candidate regions or perceptual groups to suppress background clutter and isolate potential object parts.',
            '**Step 3 — Indexing & Hypothesis Generation**: Match extracted features against a stored library of object models using **nearest-neighbor search**, **Hough voting**, or **geometric hashing** to propose candidate object identities and approximate poses.',
            '**Step 4 — Pose Alignment / Registration**: Estimate the geometric transformation (rigid, similarity, affine, homography, or 3D pose via least-squares / **RANSAC** / **ICP**) mapping the candidate model onto the image.',
            '**Step 5 — Hypothesis Verification (Slides 8–10)**: Render or project the aligned model into the image frame and score agreement with actual image evidence (e.g., overlapping edge fractions, edge orientations, silhouette/contour consistency) to accept or reject the match.',
          ],
        },
        {
          heading: '2. Recognition Tasks & Output',
          bullets: [
            '**Identification / Instance Recognition**: Matching a specific known object instance (e.g., a particular CAD part or landmark) and recovering its exact 2D/3D pose.',
            '**Categorization / Class Recognition**: Assigning a detected object to a broader semantic class (e.g., car, face, chair) despite intra-class shape and appearance variation.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m5-q5',
        title: 'End-to-End Object Recognition Pipeline',
        type: 'object-recognition-flow',
        caption: 'Model-based recognition proceeds from feature grouping and hypothesis indexing through RANSAC/ICP pose alignment to rendering-based edge verification.',
      },
    },
    {
      id: 'm5-q6',
      number: 6,
      question: 'What is the role of shape descriptors in object recognition?',
      marksHint: '6–8 Marks',
      slideRef: 'Syllabus Q (M3 & M4.docx · T2 Ch. 14/17)',
      linkedSectionId: 'm5-contour-diff-geom',
      directAnswerIntro:
        '**Shape descriptors** are compact mathematical representations that encode the geometric structure of an object\'s 2D contour, 2D region, or 3D surface so that objects can be compared, indexed, and recognized reliably even when color, texture, or lighting changes.',
      structuredPoints: [
        {
          heading: '1. Core Role in Recognition',
          bullets: [
            '**Dimensionality Reduction**: Converts complex raw pixel boundaries or 3D meshes into compact feature vectors for fast distance comparison and database indexing.',
            '**Appearance Independence**: Captures intrinsic geometry so recognition succeeds even when surface color, paint, or illumination varies dramatically.',
            '**Correspondence & Matching**: Enables matching whole objects or local object parts across different viewpoints.',
          ],
        },
        {
          heading: '2. Key Categories of Shape Descriptors',
          bullets: [
            '**Contour / Boundary-Based (2D)**: Describe the outer boundary curve — e.g., **curvature signatures**, **Fourier descriptors** (frequency spectrum of boundary coordinates), **chain codes**, and **shape context** (log-polar histograms of surrounding boundary points).',
            '**Region-Based (2D)**: Describe the entire interior shape — e.g., **geometric moments**, **Hu invariant moments**, area, compactness, and eccentricity.',
            '**3D Surface Descriptors (Range Data)**: Capture local 3D surface geometry around oriented points — e.g., **Gaussian/mean curvature signatures** and **spin images** (2D histograms of neighboring 3D point distances relative to a point\'s normal).',
          ],
        },
        {
          heading: '3. Desirable Properties of a Good Shape Descriptor',
          bullets: [
            '**Transformation Invariance**: Unchanged under translation, rotation, and uniform scaling (and ideally resilient to mild perspective distortion).',
            '**Robustness**: Tolerant to boundary noise, minor non-rigid deformations, and partial occlusion (local descriptors handle occlusion far better than global ones).',
            '**Discriminability**: Produces similar vectors for objects of the same shape class and well-separated vectors for distinct shapes.',
          ],
        },
      ],
    },
    {
      id: 'm5-q7',
      number: 7,
      question: 'Describe the generalized Hough transform for shape detection.',
      marksHint: '8 Marks',
      slideRef: 'Syllabus Q (M3 & M4.docx · T2 Ch. 14/17)',
      linkedSectionId: 'm5-contour-diff-geom',
      directAnswerIntro:
        'The **Generalized Hough Transform (GHT)** extends the standard Hough Transform (which detects analytic shapes like lines or circles) to detect **arbitrary, non-parametric 2D shapes** by encoding the template boundary in a lookup table (**R-table**) and using edge pixels to vote for the shape\'s reference center in an accumulator array.',
      structuredPoints: [
        {
          heading: '1. Offline Model Training — Constructing the R-Table',
          algorithm: {
            title: 'Building the R-Table for an Arbitrary 2D Template',
            steps: [
              'Choose a reference point (x_c, y_c) inside the template shape (e.g., its centroid).',
              'Extract all boundary points (x_b, y_b) of the template and compute each point\'s local edge gradient orientation φ.',
              'For each boundary point, compute the displacement vector (r, α) pointing from (x_b, y_b) to the reference point (x_c, y_c), where r is distance and α is angle.',
              'Store each (r, α) pair in the R-table row indexed by the quantized gradient orientation φ.',
            ],
          },
        },
        {
          heading: '2. Online Shape Detection — Accumulator Voting',
          bullets: [
            'Initialize a 2D accumulator array $A(x_c, y_c) = 0$ (or 4D $A(x_c, y_c, s, \\theta)$ if scale $s$ and rotation $\\theta$ are unknown).',
            'For every detected edge pixel $(x_i, y_i)$ in the test image with gradient orientation $\\phi_i$, look up all stored $(r, \\alpha)$ entries in row $\\phi_i$ of the R-table and increment votes for candidate centers:',
          ],
          latex: String.raw`x_c = x_i + r \cos\alpha, \qquad y_c = y_i + r \sin\alpha`,
          where: [
            String.raw`$(x_i, y_i)$: Detected edge pixel in the input image with gradient direction $\phi_i$`,
            String.raw`$(r, \alpha)$: Displacement vector retrieved from row $\phi_i$ of the R-table`,
            String.raw`$(x_c, y_c)$: Candidate shape reference center receiving a vote in $A(x_c, y_c)$`,
          ],
        },
        {
          heading: '3. Peak Detection, Strengths & Limitations',
          bullets: [
            '**Detection**: Local maxima (peaks) in the accumulator array exceeding a threshold pinpoint the locations (and poses) of detected shape instances.',
            '**Advantages**: Works for any arbitrary 2D contour; inherently **robust to noise, fragmented edges, and partial occlusion** because unoccluded boundary segments still vote coherently for the true center.',
            '**Limitations**: Computational cost and accumulator memory grow exponentially when extending to unknown scale $s$ and rotation $\\theta$ (4D voting space).',
          ],
        },
      ],
      diagram: {
        id: 'iq-m5-q7',
        title: 'Generalized Hough Transform: Arbitrary Shape, R-Table & Accumulator Peak',
        type: 'generalized-hough-transform',
        caption: 'Each boundary point with gradient angle φ indexes displacement vectors (r, α) in the R-table to cast votes for the reference centroid (x_c, y_c).',
      },
    },
    {
      id: 'm5-q8',
      number: 8,
      question: 'Explain the concept of template matching in object recognition.',
      marksHint: '6–8 Marks',
      slideRef: 'Syllabus Q (M3 & M4.docx · T2 Ch. 14/17)',
      linkedSectionId: 'm5-verification',
      directAnswerIntro:
        '**Template matching** is a direct recognition and detection technique that locates instances of a known prototype pattern (**template** $T$) inside a larger target image $I$ by sliding the template across candidate positions and computing a pixel-level similarity or dissimilarity score.',
      structuredPoints: [
        {
          heading: '1. Matching Process & Scoring Metrics',
          bullets: [
            'The template $T(u, v)$ is translated to every position $(x, y)$ in image $I$, producing a 2D response map; peaks (for similarity) or minima (for error) indicate candidate object locations.',
            '**Sum of Squared Differences (SSD)** (minimize for best match): measures raw squared intensity discrepancy; simple but sensitive to global brightness shifts.',
            '**Normalized Cross-Correlation (NCC)** (maximize, range $[-1, +1]$): subtracts local means and divides by standard deviations, providing invariance to linear brightness and contrast changes.',
          ],
          latex: String.raw`\text{SSD}(x, y) = \sum_{u,v} \big(I(x+u, y+v) - T(u, v)\big)^2`,
          where: [
            String.raw`$I(x+u, y+v)$: Target image intensity at window offset $(x, y)$`,
            String.raw`$T(u, v)$: Template intensity at local coordinate $(u, v)$`,
          ],
        },
        {
          heading: '2. Extensions for Real-World Recognition (T2 Ch. 17)',
          bullets: [
            '**Multi-Scale & Multi-Orientation Search**: Apply templates across a **Gaussian image pyramid** (for scale) and rotated template banks (for in-plane rotation).',
            '**Edge / Gradient Templates**: Match edge maps or gradient orientations (e.g., Chamfer matching) instead of raw intensities to improve robustness against illumination changes.',
            '**Part-Based / Deformable Templates**: Represent an object as a spatial configuration of local part templates connected by spring-like geometric relations (Forsyth & Ponce Ch. 17) to tolerate pose variations and articulation.',
          ],
        },
        {
          heading: '3. Advantages & Limitations',
          bullets: [
            '**Advantages**: Conceptually simple, requires minimal training data, and achieves sub-pixel localization for rigid, fixed-pose patterns (e.g., industrial PCB inspection, fiducial detection).',
            '**Limitations**: Computationally expensive across large pose/scale spaces and brittle under **3D out-of-plane rotation, partial occlusion, background clutter**, and non-linear lighting.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m5-q8',
        title: 'Sliding Template Matching & 2D Correlation Response Map',
        type: 'template-matching',
        caption: 'Sliding template window T(u, v) over target image I produces a 2D response surface whose sharp peak at (x*, y*) pinpoints the matching object.',
      },
    },
    {
      id: 'm5-q9',
      number: 9,
      question: 'What is the difference between appearance-based and model-based recognition?',
      marksHint: '6–8 Marks',
      slideRef: 'Syllabus Q (M3 & M4.docx · T2 Ch. 14/17)',
      linkedSectionId: 'm5-verification',
      directAnswerIntro:
        '**Appearance-based recognition** identifies objects directly from their 2D visual appearance learned across example images (intensities, histograms, eigenspaces, local descriptors), whereas **model-based recognition** relies on explicit 3D geometric object models, estimating 3D pose via feature correspondences and verifying projected geometry against the image.',
      structuredPoints: [
        {
          heading: '1. Core Paradigm Differences (T2 Ch. 17)',
          bullets: [
            '**Appearance-Based Recognition**: Represents each object by a collection of 2D views or appearance features (e.g., raw intensity templates, PCA/eigenspaces, color/texture histograms, SIFT bags-of-features). Recognition matches input image appearance against stored training views without explicitly reconstructing 3D geometry.',
            '**Model-Based Recognition**: Represents each object by an explicit **3D geometric model** (CAD mesh, surface primitives, wireframes, or Aspect Graph). Recognition extracts image features, hypothesizes 2D–3D (or 3D–3D) correspondences to solve for pose, and verifies by rendering/projecting the model onto the image (Slides 8–10).',
          ],
        },
        {
          heading: '2. Detailed Comparison Table',
          table: {
            title: 'Appearance-Based vs. Model-Based Object Recognition',
            headers: ['Criterion', 'Appearance-Based Recognition', 'Model-Based Recognition'],
            rows: [
              ['**Object Representation**', '2D training images, appearance templates, PCA eigenspaces, histograms, local patch descriptors.', 'Explicit 3D geometric CAD/surface models, geometric primitives, wireframes, aspect graphs.'],
              ['**Viewpoint & Pose Handling**', 'Requires many training views covering expected viewpoints; yields discrete/approximate pose.', 'Explicitly solves for continuous 3D pose (rotation & translation) from correspondences.'],
              ['**Illumination Sensitivity**', 'Higher sensitivity unless lighting variations are included in training or normalized features are used.', 'More robust because matching relies primarily on geometric edges, contours, or 3D range geometry.'],
              ['**Occlusion & Clutter**', 'Global appearance methods degrade under occlusion; local patch methods handle partial occlusion better.', 'Naturally tolerates partial occlusion since only a minimal subset of geometric features is needed for pose.'],
              ['**Modeling / Training Effort**', 'Easier to acquire for complex/organic objects (just capture images — no manual 3D CAD needed).', 'Requires accurate 3D geometric models; excels for rigid manufactured parts and robotics.'],
              ['**Typical Techniques**', 'Template matching, Eigenfaces/PCA, SIFT matching, classifiers on image features.', 'Alignment & verification (Slides 8–10), Generalized Hough, Geometric Hashing, ICP on range data.'],
            ],
          },
        },
      ],
    },
    {
      id: 'm5-q10',
      number: 10,
      question: 'Explain the role of invariants in object recognition.',
      marksHint: '6–8 Marks',
      slideRef: 'Syllabus Q (M3 & M4.docx · T2 Ch. 14/17)',
      linkedSectionId: 'm5-image-mosaics',
      directAnswerIntro:
        'An **invariant** is a quantitative geometric or photometric property of an object that **remains unchanged** when the image undergoes a specific family of transformations (such as translation, rotation, scaling, viewpoint change, or lighting shift). Invariants allow recognition systems to identify objects directly without exhaustively searching over all possible poses.',
      structuredPoints: [
        {
          heading: '1. Hierarchy of Geometric Invariants (Linked to Slide 27)',
          bullets: [
            '**Rigid (Euclidean) Invariants**: Distances between points, lengths, angles, and areas remain unchanged under translation and rotation.',
            '**Similarity (Rigid + Scale) Invariants**: **Ratios of lengths** and **angles** remain invariant under translation, rotation, and uniform scaling.',
            '**Affine Invariants**: **Parallelism**, **ratios of lengths along parallel lines**, and **ratios of areas** remain invariant under affine stretching/shearing (e.g., weak-perspective camera views).',
            '**Projective (Homography) Invariants**: Collinearity, tangency, intersections, and the **cross-ratio** of four collinear points $(A, B, C, D)$ remain invariant under full 3D-to-2D perspective projection:',
          ],
          latex: String.raw`\text{CR}(A, B, C, D) = \frac{|AC|\,|BD|}{|AD|\,|BC|}`,
          where: [
            String.raw`$A, B, C, D$: Four collinear points on a line in 3D space or its perspective image`,
            String.raw`$|AC|, |BD|, |AD|, |BC|$: Signed distances between the respective point pairs`,
          ],
        },
        {
          heading: '2. Photometric Invariants',
          bullets: [
            'Normalized color ratios (chromaticity), image gradient orientations, and normalized descriptors (such as **SIFT**) suppress sensitivity to global illumination scaling and offset.',
          ],
        },
        {
          heading: '3. Key Roles in Object Recognition',
          bullets: [
            '**Direct Database Indexing**: Computed invariant values serve as hash keys (e.g., in **geometric hashing**) to retrieve candidate object models in near-constant time without testing every model at every pose.',
            '**Viewpoint-Independent Matching**: Ensures the same planar or 3D feature group yields identical signatures across arbitrary camera angles.',
            '**Limitations**: General 3D non-coplanar point sets have no single viewpoint-invariant function from a single 2D image alone, and higher-order projective invariants can amplify feature-localization noise.',
          ],
        },
      ],
    },
    {
      id: 'm5-q11',
      number: 11,
      question: 'Describe the process of 3D object recognition from range data.',
      marksHint: '8 Marks',
      slideRef: 'Syllabus Q (M3 & M4.docx · T2 Ch. 14/17)',
      linkedSectionId: 'm5-icp',
      directAnswerIntro:
        '**3D object recognition from range data** identifies known 3D objects and recovers their exact 6-DOF pose $(R, t)$ directly from 3D point clouds or depth maps by extracting intrinsic surface features, generating pose hypotheses against a 3D model library, refining alignment with **ICP**, and verifying geometric overlap.',
      structuredPoints: [
        {
          heading: '1. Step-by-Step 3D Recognition Pipeline (T2 Ch. 14 & Slides 18–22)',
          algorithm: {
            title: '3D Object Recognition Process from Range Data',
            steps: [
              '1. Range Acquisition & Filtering: Capture a 3D point cloud or depth image (LiDAR / structured light) and smooth sensor noise while preserving jump and crease edges.',
              '2. Surface Normal & Curvature Computation: Estimate local surface normals N and intrinsic curvatures (Gaussian K, mean H) at each 3D point.',
              '3. Segmentation & 3D Feature Extraction: Segment smooth surface patches (planes, cylinders, curved surfaces) and compute pose-invariant local 3D descriptors (e.g., spin images or point-pair features).',
              '4. Model Matching & Coarse Pose Hypothesis: Match scene descriptors/patches to precomputed 3D model descriptors in the database to generate candidate object identities and coarse rigid transforms (R, t).',
              '5. Fine Registration via ICP: Refine each candidate pose by iteratively minimizing the squared point-to-point or point-to-plane distance E_dist(ω, T) between the transformed model and scene cloud.',
              '6. Geometric Verification: Accept hypotheses with high surface-overlap support and no free-space occlusion contradictions (model points should not block observed background range measurements).',
            ],
          },
        },
        {
          heading: '2. Why Range Data Excels for 3D Recognition',
          bullets: [
            '**Metric 3D Scale**: True distances and angles are directly observable without perspective scale ambiguity.',
            '**Illumination & Texture Invariance**: Active range sensing works reliably even on untextured objects or under harsh shadows and poor lighting.',
            '**Direct 3D Alignment**: Supports accurate 6-DOF pose estimation for **robotic grasping, SLAM, industrial inspection, and medical scan alignment** (Slide 22).',
          ],
        },
      ],
      diagram: {
        id: 'iq-m5-q11',
        title: '3D Object Recognition from Range Data Pipeline',
        type: 'range-3d-recognition-pipeline',
        caption: 'Denoised range scans yield local 3D patch/spin-image descriptors for coarse library matching, refined via ICP and confirmed by overlap and visibility checks.',
      },
    },
    {
      id: 'm5-q12',
      number: 12,
      question: 'What is the role of segmentation in object recognition?',
      marksHint: '6–8 Marks',
      slideRef: 'Syllabus Q (M3 & M4.docx · T2 Ch. 14/17)',
      linkedSectionId: 'm5-contour-diff-geom',
      directAnswerIntro:
        '**Segmentation** partitions an image or 3D range scan into coherent, semantically meaningful regions or surfaces. In object recognition, it serves as the critical mid-level bridge separating candidate foreground objects from background clutter so shape features and models can be matched accurately and efficiently.',
      structuredPoints: [
        {
          heading: '1. Core Roles of Segmentation in Recognition',
          bullets: [
            '**Figure–Ground Separation**: Isolates foreground candidate objects from complex, cluttered backgrounds so irrelevant background features do not corrupt descriptors or produce false matches.',
            '**Boundary & Shape Extraction**: Produces clean closed outlines, occluding contours, and T-junctions (Slides 36, 45) required to compute 2D/3D shape descriptors and curvature signatures.',
            '**Search-Space Reduction**: Restricts model matching and hypothesis generation to coherent candidate regions rather than searching combinatorially over all subsets of image pixels or edges.',
            '**Part Decomposition**: Segments complex or articulated objects into simpler constituent parts or 3D surface patches (planes, cylinders) for part-based recognition.',
          ],
        },
        {
          heading: '2. Practical Challenges & Coupling with Recognition',
          bullets: [
            '**Over-Segmentation vs. Under-Segmentation**: Over-segmentation fragments one object across multiple regions (e.g., due to patterned texture or shadows), while under-segmentation merges touching or overlapping objects.',
            '**Recognition-Guided Segmentation**: Because perfect bottom-up segmentation without knowing the object is difficult, high-level vision systems often combine **bottom-up region/contour proposals** with **top-down model alignment and verification** to refine final object boundaries.',
          ],
        },
      ],
    },
    {
      id: 'm5-q13',
      number: 13,
      question: 'Explain the concept of perceptual grouping for object detection.',
      marksHint: '6–8 Marks',
      slideRef: 'Syllabus Q (M3 & M4.docx · T2 Ch. 14/17)',
      linkedSectionId: 'm5-contour-diff-geom',
      directAnswerIntro:
        '**Perceptual grouping** (inspired by **Gestalt psychology**) is the mid-level vision process of organizing fragmented low-level image tokens (edgels, line segments, blobs) into coherent structural groups (smooth contours, parallel ribbons, closed shapes) that are likely to originate from a single physical object rather than accidental background clutter.',
      structuredPoints: [
        {
          heading: '1. Gestalt Grouping Principles (T2 Ch. 14/15/17)',
          bullets: [
            '**Proximity**: Tokens that lie close together tend to belong to the same object.',
            '**Similarity**: Elements sharing similar color, intensity, texture, size, or orientation are grouped together.',
            '**Good Continuity (Smoothness)**: Edge fragments aligning along a smooth curve with minimal curvature change are linked across gaps or partial occlusions.',
            '**Closure**: Contours forming closed loops strongly signify bounded object regions.',
            '**Symmetry & Parallelism**: Parallel edge pairs (ribbons) and symmetric contours are highly indicative of man-made and biological object parts.',
            '**Common Fate**: Features moving with consistent velocity/trajectory across video frames are grouped as a single moving object.',
          ],
        },
        {
          heading: '2. Non-Accidental Properties & Role in Object Detection',
          bullets: [
            '**Non-Accidental Properties**: Geometric relationships such as collinearity, parallelism, symmetry, and cotermination (corners/T-junctions) rarely occur by chance in random clutter and stay preserved across wide ranges of viewpoints.',
            '**Bridging Low-Level to High-Level Vision**: Grouping aggregates thousands of noisy edge pixels into a small number of meaningful mid-level structures (curves, ribbons, closed contours), dramatically reducing hypothesis search complexity and enabling reliable object detection under noise and partial occlusion.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m5-q13',
        title: 'Perceptual Grouping Cues for Object Detection',
        type: 'perceptual-grouping-gestalt',
        caption: 'Proximity, Good Continuity across occlusion, Closure of broken boundaries, and Parallelism/Symmetry assemble fragmented edges into whole object hypotheses.',
      },
    },
    {
      id: 'm5-q14',
      number: 14,
      question: 'Describe the use of geometric hashing in object recognition.',
      marksHint: '8 Marks',
      slideRef: 'Syllabus Q (M3 & M4.docx · T2 Ch. 14/17)',
      linkedSectionId: 'm5-image-mosaics',
      directAnswerIntro:
        '**Geometric hashing** (Lamdan & Wolfson) is a fast, occlusion-tolerant **model-based recognition** indexing technique that precomputes transformation-invariant coordinates of model feature points in a hash table offline, reducing online recognition to rapid table lookups and histogram voting.',
      structuredPoints: [
        {
          heading: '1. Offline Preprocessing — Building the Hash Table',
          algorithm: {
            title: 'Geometric Hashing: Offline Indexing Phase',
            steps: [
              '1. Extract a set of n interest/feature points from each known object model M in the database.',
              '2. Choose a transformation group and its minimal coordinate basis size (2 points for similarity, 3 non-collinear points for affine, 4 points for projective).',
              '3. For every ordered minimal basis B in model M, define an invariant local coordinate frame using B.',
              '4. Express every remaining model point p (not in B) in the invariant coordinates (u, v) relative to basis B.',
              '5. Quantize (u, v) to a hash-table bin and append the entry (model M, basis B) to that bin.',
            ],
          },
        },
        {
          heading: '2. Online Recognition — Lookup, Voting & Verification',
          algorithm: {
            title: 'Geometric Hashing: Online Recognition Phase',
            steps: [
              '1. Extract feature points from the input scene image.',
              '2. Select a candidate minimal basis B_s from the scene points and compute invariant coordinates (u, v) of all other scene points relative to B_s.',
              '3. For each (u, v), access the hash table and cast a vote for every (model M, basis B) stored in that bin.',
              '4. Identify (M, B) pairs with high vote counts; compute the exact alignment transform mapping model basis B to scene basis B_s.',
              '5. Verify the candidate match by projecting all model features/edges onto the scene (Slides 8–10). If no strong match is found, repeat with another scene basis B_s.',
            ],
          },
        },
        {
          heading: '3. Advantages & Trade-Offs',
          bullets: [
            '**Fast Recognition Across Large Libraries**: Online matching scales efficiently with the number of stored models via $O(1)$ hash lookups instead of testing every model sequentially.',
            '**Occlusion & Clutter Tolerance**: Recognizes partially occluded objects as long as at least one valid minimal basis of points remains visible.',
            '**Trade-Offs**: Requires substantial offline hash-table memory ($O(n^3)$ entries per model for similarity, $O(n^4)$ for affine) and can suffer vote dispersion if basis points are noisy (mitigated by rehashing / bin neighborhoods).',
          ],
        },
      ],
      diagram: {
        id: 'iq-m5-q14',
        title: 'Geometric Hashing: Offline Model Indexing & Online Scene Voting',
        type: 'geometric-hashing',
        caption: 'Invariant (u, v) coordinates defined by basis pairs store (M, B) entries offline; online scene lookups accumulate votes peaking sharply at the true (M*, B*).',
      },
    },
    {
      id: 'm5-q15',
      number: 15,
      question: 'Explain the challenges in recognizing objects under varying illumination and pose.',
      marksHint: '8 Marks',
      slideRef: 'Syllabus Q (M3 & M4.docx · T2 Ch. 14/17)',
      linkedSectionId: 'm5-visual-events',
      directAnswerIntro:
        'Variations in **illumination** and **3D pose (viewpoint)** are two of the hardest challenges in computer vision: changes in lighting or camera angle can alter pixel intensities of the *same* object far more than the difference between *two completely different* objects seen under fixed conditions.',
      structuredPoints: [
        {
          heading: '1. Challenges Caused by Varying Illumination (T2 Ch. 17 & Slide 16)',
          bullets: [
            '**Shading & Contrast Changes**: Moving a light source alters brightness gradients across curved surfaces, inverting bright/dark regions and breaking raw intensity-based matching.',
            '**Cast & Attached Shadows**: Shadows introduce strong spurious edges that mimic real object boundaries while hiding true contours in dark regions.',
            '**Specular Highlights & Reflections**: Shiny surfaces produce view-dependent bright glares that saturate pixels and obscure surface texture.',
            '**Color & Exposure Shifts**: Changes in light source spectrum (color temperature) or camera exposure distort color histograms and seam consistency (Slide 16).',
          ],
        },
        {
          heading: '2. Challenges Caused by Varying Pose & Viewpoint (Slides 27, 54, 71–73)',
          bullets: [
            '**Perspective Distortion & Foreshortening**: 3D rotations and viewpoint shifts change apparent aspect ratios, angles, and relative sizes (requiring projective/homography models rather than rigid 2D templates).',
            '**Self-Occlusion**: As a 3D object rotates, previously visible parts move behind the surface while newly exposed surfaces appear.',
            '**Visual Events & Outline Topology Changes (Slides 71–73)**: Across critical viewpoints, local and multilocal visual events cause contour inflections, cusps, and T-junctions to appear or vanish, drastically changing the object\'s 2D silhouette.',
            '**Scale & Background Clutter Interaction**: Distance changes shrink fine features while background objects alter silhouette boundaries.',
          ],
        },
        {
          heading: '3. Mitigation Strategies in Computer Vision',
          bullets: [
            '**Illumination-Robust Features**: Use normalized gradient descriptors (**SIFT**, **ORB**), **Normalized Cross-Correlation (NCC)**, edge-orientation verification (Slide 10), and photometric normalization.',
            '**Pose-Robust Representations**: Employ **geometric invariants**, multi-view appearance libraries / **Aspect Graphs** (Slide 73), explicit **3D models** with pose alignment (**RANSAC**, **Geometric Hashing**), or **3D range data + ICP** (Slides 18–22) which decouple 3D geometry from lighting.',
          ],
        },
      ],
    },
  ],
};
