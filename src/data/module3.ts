import { ModuleData } from '../types';

export const module3Data: ModuleData = {
  id: 3,
  code: 'Module 3',
  title: 'Early Vision – Multiple Images: Stereopsis & Structure from Motion',
  shortTitle: 'Stereopsis & SfM',
  syllabusRefs: 'T2: Chapter 7 (7.1–7.7), Chapter 8 (8.1–8.3)',
  syllabusSummary:
    'Early Vision – Multiple Images: Stereopsis, Epipolar Geometry, Reconstruction & Triangulation, Stereo Rectification, Human Stereopsis, Local and Global Binocular Fusion, Multi-Camera Stereo, and Structure from Motion (Euclidean, Affine, and Projective).',
  contactHours: '08 Hours',
  slideCount: 74,
  labId: 'module3',
  labTitle: 'Module 3 Interactive 3D Stereo & Epipolar Lab',
  labSubtitle:
    'Epipolar plane & triangulation depth Z = fB/d, stereo rectification alignment, and 3-camera ghost-match disambiguation',
  sections: [
    {
      id: 'm3-stereopsis-intro',
      title: '1. Stereopsis, Binocular Vision & Stereo Camera Systems',
      slideRef: 'Slides 1–5',
      summary:
        'Stereopsis (from stereo = solid/three-dimensional and opsis = appearance/sight) is the process by which the brain perceives depth and 3D structure from the differences (disparities) between the images captured by the left and right eyes.',
      numberedPoints: [
        '**Binocular Disparity:** Each eye observes a slightly different view of the same scene because of the horizontal separation between the eyes (**interpupillary distance**). This viewpoint difference is called **binocular disparity**.',
        '**Fusion:** The brain combines the two images into a single 3D perception. Scene points falling on corresponding retinal locations are perceived as one object.',
        '**Depth Perception:** The brain interprets binocular disparities to estimate relative depth — **larger disparities** correspond to **closer objects**, while **smaller disparities** correspond to **farther objects**.',
      ],
      points: [
        '**Horopter Illustration (Slide 3):** A man standing directly on the **horopter** (curved arc) projects identically to both eyes, whereas a tree positioned behind the horopter shifts horizontally in opposite directions in each eye (appearing to the left of the man in the left eye and to the right of the man in the right eye).',
        '**Computer Stereo Vision (Slide 4):** Extraction of 3D information from 2D images (such as those produced by a CCD camera) by comparing multiple perspectives and combining relative object positions across views — used in **advanced driver assistance systems** and **robot navigation**.',
        '**Multi-Camera Motivation (Slide 5, Fig. 7.1):** Although two eyes are sufficient for stereo fusion, mobile robots are often equipped with three or more cameras to improve reliability and map environments.',
      ],
      table: {
        title: 'Mobile Robot Stereo Setups (Figure 7.1, Slide 5)',
        headers: ['Robot System', 'Camera Configuration', 'How Stereo Views Are Captured'],
        rows: [
          [
            '**Stanford Cart** (Hans Moravec)',
            'Single camera on a horizontal linear track',
            'Moves in discrete increments along a straight line to capture multiple snapshots of outdoor scenes.',
          ],
          [
            '**INRIA Mobile Robot** (Olivier Faugeras)',
            'Three cameras mounted on a vertical mast',
            'Uses three viewpoints simultaneously to map its environment.',
          ],
          [
            '**NYU Mobile Robot** (Yann LeCun)',
            'Two stereo camera rigs',
            'Each stereo rig delivers an image pair for outdoor rough-terrain navigation.',
          ],
        ],
      },
      examTip:
        'Start any stereopsis answer with its Greek root (**stereo** = solid/3D, **opsis** = sight/appearance), followed by the 3-stage pipeline: **Binocular Disparity -> Fusion -> Depth Perception** (larger disparity = closer object).',
    },
    {
      id: 'm3-epipolar-triangulation',
      title: '2. Epipolar Geometry, Reconstruction / Triangulation & Prism Binocular',
      slideRef: 'Slides 6–10',
      summary:
        'Epipolar geometry describes the geometric relationship between two cameras viewing the same 3D scene, while reconstruction (triangulation) recovers the 3D position of a point from its 2D projections and measured disparity.',
      points: [
        '**Epipoles** ($e, e\'$): The point where the line connecting the optical centers (camera centers) of the two cameras intersects each image plane.',
        '**Epipolar Plane:** The plane defined by the 3D point $P$ being viewed and the optical centers $O$ and $O\'$ of the two cameras.',
        '**Epipolar Lines** ($l, l\'$): The intersection of the epipolar plane with each image plane.',
        '**Triangulation Geometry (Slides 7–8):** Optical centers $O$ and $O\'$ are separated by the **baseline** $B$. Real-world 3D point $P$ projects to $p$ on the left image plane and $p\'$ on the right image plane along rays $O \\rightarrow P$ and $O\' \\rightarrow P$.',
        '**Prism Binocular (Slide 10):** A cutaway prism binocular directs light rays through the **objective lens**, reflects them internally across two **prisms** inside the **body**, and outputs through the **eyepiece**, equipped with a **center focusing ring** and a **hinge and axle to adjust for distance between eyes** (interpupillary separation driving binocular disparity and depth perception).',
      ],
      numberedPoints: [
        '**Image Capture:** Left and right cameras capture 2D projections $p$ and $p\'$ of the 3D point $P$.',
        '**Disparity Measurement:** Measure **disparity** — the positional difference between $p$ and $p\'$ on their image planes.',
        '**Depth Calculation:** Compute depth $Z$ from focal length $f$, baseline $B$, and disparity.',
        '**Triangulation:** Intersect the back-projected rays $O \\rightarrow P$ and $O\' \\rightarrow P$ to recover the 3D coordinates of $P$.',
      ],
      formulas: [
        {
          id: 'm3-depth-disparity',
          label: 'Stereo Depth from Disparity (Triangulation)',
          latex: String.raw`Z = \frac{f \cdot B}{\text{disparity}}`,
          where: [
            '$Z$: Depth of 3D point $P$ from the camera plane',
            '$f$: Focal length of the cameras',
            '$B$: Baseline distance between the optical centers $O$ and $O\'$',
            '**Disparity:** Difference in image positions of corresponding projections $p$ and $p\'$',
          ],
          examNote:
            'Depth $Z$ is inversely proportional to disparity: closer objects yield larger disparity, while distant objects yield smaller disparity.',
        },
      ],
      diagram: {
        id: 'm3-diag-epipolar',
        title: 'Epipolar Geometry & Stereo Triangulation',
        caption:
          'Optical centers O and O\' separated by baseline B form the epipolar plane with 3D point P. The baseline meets image planes Π and Π\' at epipoles e and e\', and the epipolar plane intersects them along epipolar lines l and l\'.',
        type: 'epipolar-2d',
      },
      labPreset: {
        label: 'Explore Epipolar Plane & Z = fB/d in 3D Lab',
        presetId: 'epipolar',
      },
    },
    {
      id: 'm3-binocular-fusion',
      title: '3. Binocular Fusion & Correspondence Ambiguity',
      slideRef: 'Slides 11–13',
      summary:
        'Binocular fusion combines matched projections from two viewpoints (eyes or cameras) into a single cohesive 3D scene perception, resolving which projections correspond to the same real-world points.',
      points: [
        '**Setup (Slides 11–12):** Two optical centers $O$ (left) and $O\'$ (right) separated by a baseline observe four real-world 3D points $A, B, C, D$.',
        '**Projections:** Left image plane records projections $a, b, c, d$ (red rays through $O$), and right image plane records $a\', b\', c\', d\'$ (blue rays through $O\'$).',
        '**Ghost Intersections (Slide 11):** Rays from non-corresponding image points also intersect in space (e.g., blue ray $O\'A$ crossing red rays $OB, OC, OD$, as well as $O\'B$ crossing $OC, OD$ and $O\'C$ crossing $OD$), producing false candidate 3D points whenever correspondences are ambiguous.',
      ],
      numberedPoints: [
        '**Two Views, One Scene:** Horizontal baseline separation projects $A, B, C, D$ onto distinct positions in each image plane.',
        '**Correspondence Matching:** The brain (or stereo algorithm) identifies matching pairs across views ($a \\leftrightarrow a\'$, $b \\leftrightarrow b\'$, $c \\leftrightarrow c\'$, $d \\leftrightarrow d\'$).',
        '**Fusion of Projections:** Matched pairs fuse into single perceived 3D points (e.g., $a$ and $a\'$ fuse into $A$; $b$ and $b\'$ fuse into $B$).',
        '**Depth Perception (Stereopsis):** Disparity between matched projections determines depth — e.g., closer point $A$ exhibits larger disparity than farther point $D$.',
      ],
      labPreset: {
        label: 'Inspect 2-View Ghost Matches in 3D Lab',
        presetId: 'threecam',
      },
    },
    {
      id: 'm3-reconstruction-methods',
      title: '4. 3D Reconstruction: Geometric vs. Algebraic Approaches',
      slideRef: 'Slides 14–17',
      summary:
        'Given two calibrated cameras with optical centers O, O\', image planes Π, Π\', and projection matrices M, M\', 3D point P is reconstructed from projections p and p\' using either a geometric ray-midpoint method or algebraic (linear and non-linear) methods.',
      points: [
        '**Geometric Approach (Slides 14–16):** Back-project rays $R$ (from $O$ through $p$ on $\\Pi$) and $R\'$ (from $O\'$ through $p\'$ on $\\Pi\'$). Ideally $P$ lies at their intersection, but due to noise or imperfections $R$ and $R\'$ generally do not intersect in 3D. The estimate is chosen as the **midpoint of the shortest line segment mutually perpendicular** to both rays $R$ and $R\'$. Intuitive, but less precise for complex or noisy scenarios.',
        '**Algebraic — Linear Method (Slides 14–15, 17):** Uses projection matrices $\\mathcal{M}$ and $\\mathcal{M}\'$ to enforce collinearity between image rays and projected 3D point via cross products $\\boldsymbol{p} \\times \\mathcal{M}\\boldsymbol{P} = 0$ and $\\boldsymbol{p}\' \\times \\mathcal{M}\'\\boldsymbol{P} = 0$, solved as a homogeneous linear system. Fast and efficient, but assumes perfect data and gives approximate solutions under noise.',
        '**Algebraic — Non-Linear Method (Slides 14–15, 17):** Iteratively refines 3D point $Q$ (approximating $P$) so that its reprojections $q$ and $q\'$ on $\\Pi$ and $\\Pi\'$ minimize the sum of squared image reprojection distances $d^2(p, q) + d^2(p\', q\')$. More robust and accurate in real-world noisy applications.',
      ],
      formulas: [
        {
          id: 'm3-linear-triangulation',
          label: 'Algebraic Linear Reconstruction System',
          latex: String.raw`\begin{cases} \boldsymbol{p} \times \mathcal{M}\boldsymbol{P} = 0 \\ \boldsymbol{p}' \times \mathcal{M}'\boldsymbol{P} = 0 \end{cases} \Longleftrightarrow \begin{pmatrix} [\boldsymbol{p}_{\times}]\mathcal{M} \\ [\boldsymbol{p}'_{\times}]\mathcal{M}' \end{pmatrix}\boldsymbol{P} = 0`,
          where: [
            String.raw`$\mathcal{M}, \mathcal{M}'$: Camera projection matrices mapping 3D world coordinates to 2D image coordinates`,
            String.raw`$\boldsymbol{p}, \boldsymbol{p}'$: Observed 2D projections on left and right image planes`,
            String.raw`$[\boldsymbol{p}_\times], [\boldsymbol{p}'_\times]$: Skew-symmetric cross-product matrices of $\boldsymbol{p}$ and $\boldsymbol{p}'$`,
            String.raw`$\boldsymbol{P}$: Homogeneous 3D point to be reconstructed`,
          ],
        },
        {
          id: 'm3-nonlinear-triangulation',
          label: 'Algebraic Non-Linear Reconstruction Objective',
          latex: String.raw`\min_{Q}\; d^2(p, q) + d^2(p', q')`,
          where: [
            '$p, p\'$: Observed 2D image projections in the left and right images',
            '$q, q\'$: Computed 2D reprojections of the candidate 3D point $Q$ onto $\\Pi$ and $\\Pi\'$',
          ],
          examNote:
            'Minimizes geometric reprojection error directly in the image planes, giving higher accuracy than the linear method under noise.',
        },
      ],
      table: {
        title: 'Comparison of 3D Reconstruction Approaches (Slides 14–17)',
        headers: ['Approach', 'Core Formulation', 'Strengths & Limitations'],
        rows: [
          [
            '**Geometric**',
            'Midpoint of shortest mutually perpendicular segment joining rays $R$ and $R\'$',
            'Purely visual and intuitive; less precise for complex scenarios or noisy data.',
          ],
          [
            '**Algebraic (Linear)**',
            String.raw`Solve $\begin{pmatrix} [\boldsymbol{p}_\times]\mathcal{M} \\ [\boldsymbol{p}'_\times]\mathcal{M}' \end{pmatrix}\boldsymbol{P} = 0$`,
            'Efficient and quick; assumes perfect data and yields approximate solutions under noise.',
          ],
          [
            '**Algebraic (Non-Linear)**',
            'Minimize $d^2(p, q) + d^2(p\', q\')$ iteratively',
            'Robust against noise; iteratively reduces reprojection error for higher real-world accuracy.',
          ],
        ],
      },
    },
    {
      id: 'm3-rectification',
      title: '5. Stereo Rectification',
      slideRef: 'Slides 18–19',
      summary:
        'Stereo rectification transforms two original stereo image planes into coplanar rectified planes so that all epipolar lines become horizontal and parallel, placing corresponding points on the same scanline.',
      points: [
        '**Cameras** ($O$ and $O\'$): Two optical centers of the stereo camera rig connected by the baseline.',
        '**Original Image Planes** ($\\Pi$ and $\\Pi\'$): Unrectified capture planes where 3D point $P$ projects to $p$ and $p\'$, and epipolar lines $l, l\'$ converge at finite epipoles $e, e\'$ (projections of the opposite optical centers).',
        String.raw`**Rectified Image Planes** ($\bar{\Pi}, \bar{\Pi}'$, also denoted $\Pi_r, \Pi'_r$): Coplanar transformed image planes where **all epipolar lines are horizontal and parallel**.`,
        String.raw`**Rectified Correspondence:** Rays $O \rightarrow P$ and $O' \rightarrow P$ intersect the rectified planes at $\bar{p}$ and $\bar{p}'$ lying on the same horizontal epipolar line ($\bar{l}$ and $\bar{l}'$), greatly simplifying stereo correspondence matching and depth calculation.`,
      ],
      examTip:
        'Always write the key boxed property from Slide 18: **All epipolar lines are parallel (and horizontal) in the rectified image plane**, reducing stereo matching to a 1D search along matching rows.',
      labPreset: {
        label: 'Animate Stereo Rectification in 3D Lab',
        presetId: 'rectification',
      },
    },
    {
      id: 'm3-human-stereopsis',
      title: '6. Human Stereopsis & the Vieth-Müller Circle',
      slideRef: 'Slides 20–21',
      summary:
        'In human stereopsis, fixating on a near target aligns its images on both foveas with zero disparity, whereas points off the Vieth-Müller Circle project to displaced retinal positions and generate depth-signaling disparity.',
      points: [
        '**Fixated Dot:** The close-by dot that both eyes focus on directly. Its sight lines pass through both optical centers onto the **center of the foveas** in both eyes (subtending angle $F$), yielding **no disparity**.',
        '**Disparate Dot:** A farther dot not directly fixated. Its sight lines (subtending angle $D$) strike displaced points on the two retinas (retinal offsets $r$ and $l$), creating positional **disparity** indicating a different depth.',
        '**Vieth-Müller Circle:** An imaginary circle passing through the **fixated dot** and the optical centers (nodal points) of both eyes. Every point on this circle has **zero disparity** (same perceived depth as the fixated dot); any object not on this circle produces disparity indicating a different depth.',
      ],
    },
    {
      id: 'm3-local-correlation',
      title: '7. Local Binocular Fusion: Correlation-Based Window Matching',
      slideRef: 'Slides 22–26',
      summary:
        'Local binocular fusion estimates disparity by matching small, localized pixel windows along corresponding epipolar lines using mean-subtracted cosine similarity (normalized correlation).',
      numberedPoints: [
        '**Windows Along Epipolar Lines (Fig. 7.9):** Extract a $3 \\times 5$ rectangular window $\\boldsymbol{w}$ centered at $(u, v)$ in the left image and a candidate $3 \\times 5$ window $\\boldsymbol{w}\'$ centered at $(u + d, v)$ in the right image, shifted by disparity offset $d$.',
        String.raw`**Vector Representation:** Reshape the 15 pixel intensities of each $3 \times 5$ window into vectors $\boldsymbol{w}, \boldsymbol{w}' \in \mathbb{R}^{15}$.`,
        String.raw`**Mean-Subtracted Vectors:** Subtract each window's average intensity to form $\mathbf{w} - \overline{\mathbf{w}}$ and $\mathbf{w}' - \overline{\mathbf{w}'}$.`,
        String.raw`**Correlation via Cosine Similarity:** Compute $\cos(\theta)$ between the two mean-subtracted vectors. A value close to $1$ indicates a **strong match**, while a value close to $0$ indicates a **poor match**.`,
      ],
      points: [
        '**3D Face Reconstruction Results (Fig. 7.11, Devernay & Faugeras 1994, Slides 25–26):** From a stereo pair of a man\'s face (a), correlation matching reconstructs a texture-mapped 3D facial surface (b).',
        '**Regular vs. Refined Correlation (Fig. 7.11c):** In complex regions like the nose, **regular correlation** produces rough surfaces, errors, and missing patches/artifacts, whereas **refined correlation** (better correlation metrics / post-processing) yields a noticeably smoother and more accurate 3D surface.',
      ],
      formulas: [
        {
          id: 'm3-cosine-similarity',
          label: 'Window Correlation via Cosine Similarity (Figure 7.9)',
          latex: String.raw`\cos(\theta) = \frac{(\mathbf{w} - \overline{\mathbf{w}}) \cdot (\mathbf{w}' - \overline{\mathbf{w}'})}{\|\mathbf{w} - \overline{\mathbf{w}}\|\,\|\mathbf{w}' - \overline{\mathbf{w}'}\|}`,
          where: [
            String.raw`$\mathbf{w}, \mathbf{w}' \in \mathbb{R}^{15}$: Intensity vectors from $3 \times 5$ windows centered at $(u, v)$ and $(u + d, v)$`,
            String.raw`$\overline{\mathbf{w}}, \overline{\mathbf{w}'}$: Mean intensities of the left and right windows`,
            String.raw`$\theta$: Angle between the mean-subtracted intensity vectors ($\cos(\theta) \approx 1 \Rightarrow$ strong match; $\approx 0 \Rightarrow$ poor match)`,
          ],
        },
      ],
    },
    {
      id: 'm3-multiscale-edge',
      title: '8. Local Binocular Fusion: Multi-Scale Edge Matching',
      slideRef: 'Slides 27–28',
      summary:
        'Because slanted surfaces distort pixel-by-pixel intensity windows, multi-scale binocular fusion matches physically significant edge features (Laplacian zero crossings) from coarse to fine scales.',
      points: [
        '**Problem with Slanted Surfaces:** On tilted/slanted surfaces, raw pixel-by-pixel correlation struggles because image intensities and edges do not align identically across left and right patches.',
        '**Coarse-to-Fine Edge Strategy:** Detect physically meaningful **edges** (zero crossings of filtered images) at multiple scales $\\sigma_1 < \\sigma_2 < \\sigma_3 < \\sigma_4$ and let coarse-scale disparities guide fine-scale matching.',
      ],
      formulas: [
        {
          id: 'm3-multiscale-range',
          label: 'Multi-Scale Filter & Disparity Search Range',
          latex: String.raw`\nabla^2 G_{\sigma}, \quad \sigma_1 < \sigma_2 < \sigma_3 < \sigma_4, \qquad d \in [-w_{\sigma},\; +w_{\sigma}], \quad w_{\sigma} = 2\sqrt{2}\,\sigma`,
          where: [
            String.raw`$\nabla^2 G_\sigma$: Laplacian filter at Gaussian scale $\sigma$`,
            String.raw`$[-w_\sigma, +w_\sigma]$: Allowed disparity search window for matching zero crossings at scale $\sigma$`,
            String.raw`$w_\sigma = 2\sqrt{2}\,\sigma$: Disparity range bound scaling linearly with $\sigma$`,
          ],
        },
      ],
      algorithm: {
        title: 'Multi-Scale Binocular Fusion Algorithm (Slide 27)',
        steps: [
          'Convolve the two rectified images with ∇²G_σ filters of increasing standard deviations σ₁ < σ₂ < σ₃ < σ₄.',
          'Find zero crossings of the Laplacian along horizontal scanlines of the filtered images.',
          'For each filter scale σ, match zero crossings with the same parity and roughly equal orientations within a [-w_σ, +w_σ] disparity range, where w_σ = 2√2 σ.',
          'Use the disparities found at larger (coarser) scales to offset the images in the neighborhood of matches so unmatched regions at smaller (finer) scales come into correspondence.',
        ],
      },
    },
    {
      id: 'm3-global-dp',
      title: '9. Global Binocular Fusion: Ordering Constraints & Dynamic Programming',
      slideRef: 'Slides 29–34',
      summary:
        'Purely local methods ignore constraints linking neighboring points; dynamic programming enforces the ordering constraint globally along corresponding epipolar scanlines to compute a minimum-cost correspondence path.',
      points: [
        '**Motivation for Global Methods (Slide 29):** Local brightness/edge matchers operate on individual pixels while ignoring spatial relationships linking nearby scene points.',
        '**Ordering Constraint — Usual Case (Slides 30–31):** When all surface points $A, B, C$ are visible to both cameras $O$ and $O\'$, their projections maintain the **same order** along both oriented epipolar lines: $(c, b, a)$ in the left image and $(c\', b\', a\')$ in the right image.',
        '**Exception — Occlusions (Slide 30):** When a small object carrying point $D$ lies in front of a larger surface ($A, B, C$), some points are occluded in one view ($A$ is unseen in the right image; $C$ is unseen in the left image) and **point order reverses**: $b$ is to the right of $d$ in the left image ($d, b, a$), whereas $b\'$ is to the left of $d\'$ in the right image ($c\', b\', d\'$).',
        '**Scanline Intensity Profiles as Grid Paths (Slide 34):** Matching intervals between two scanline intensity profiles (with $m$ and $n$ edge breakpoints) corresponds to tracing a path from $(1, 1)$ to $(m, n)$ on an $m \\times n$ grid. Diagonal arcs match non-empty intervals in both images, while vertical or horizontal steps match an interval in one image to a **zero-length interval** (unmatched/occluded segment) in the other.',
      ],
      formulas: [
        {
          id: 'm3-dp-recurrence',
          label: 'Dynamic-Programming Scanline Transition Cost',
          latex: String.raw`d = C(i, j) + \operatorname{Arc\text{-}Cost}(i, j, k, l), \qquad C(1, 1) = 0`,
          where: [
            '$C(k, l)$: Minimum cumulative cost to reach node $(k, l)$ (initialized to $+\\infty$ for all other nodes)',
            '$B(k, l)$: Backward predecessor pointer (initialized to `nil`) used to reconstruct optimal path $P$',
            String.raw`$\operatorname{Inferior\text{-}Neighbors}(k, l)$: List of predecessor nodes $(i, j)$ satisfying $i \le k$ and $j \le l$`,
            String.raw`$\operatorname{Arc\text{-}Cost}(i, j, k, l)$: Cost of matching scanline interval $(i, k)$ with interval $(j, l)$`,
          ],
        },
      ],
      algorithm: {
        title: 'Dynamic-Programming Scanline Stereo Matching Algorithm (Slide 32)',
        steps: [
          'Initialize C(1, 1) ← 0 (for correctness, starting node cost is zero).',
          'For k = 1 to m and l = 1 to n (ascending order): set C(k, l) ← +∞ and B(k, l) ← nil.',
          'For each inferior neighbor (i, j) ∈ Inferior-Neighbors(k, l) (where i ≤ k and j ≤ l): compute d ← C(i, j) + Arc-Cost(i, j, k, l).',
          'If d < C(k, l), update C(k, l) ← d and B(k, l) ← (i, j).',
          'Reconstruct optimal path by backtracking from (m, n): set P ← {(m, n)}, (i, j) ← (m, n); while B(i, j) ≠ nil do (i, j) ← B(i, j); P ← {(i, j)} ∪ P.',
        ],
      },
      examTip:
        'In the Slide 34 diagram, draw both the two intensity profiles (breakpoints 1–6 connected by matching polygons/triangles) and the corresponding 6×6 grid path showing diagonal matches plus vertical/horizontal zero-length steps.',
    },
    {
      id: 'm3-global-graphs',
      title: '10. Global Binocular Fusion: Smoothness Constraints & Graph Energy Minimization',
      slideRef: 'Slides 35–37',
      summary:
        'Smoothness-based global stereo models rectified images as a 2D pixel graph G = (V, E) and finds the integer disparity assignment minimizing the sum of unary matching costs and pairwise smoothness penalties.',
      points: [
        String.raw`**Graph Representation** $\mathcal{G} = (\mathcal{V}, \mathcal{E})$: Nodes $\mathcal{V}$ represent the $n$ pixels of the first rectified image; edges $\mathcal{E}$ link adjacent pixels across the 2D image grid (**not restricted to the same scanline**).`,
        String.raw`**Allowed Disparity Range** $\mathcal{D}$: Each pixel $p \in \mathcal{V}$ is assigned a horizontal integer disparity $d_p$ from $\mathcal{D} = \{-K, \dots, K\} \subset \mathbb{Z}$.`,
        '**Unary Term** $U_p(d_p)$: Measures the individual cost of assigning disparity $d_p$ to pixel $p$.',
        '**Pairwise Term** $B_{pq}(d_p, d_q)$: Encodes **smoothness constraints** by penalizing large disparity differences between neighboring pixels $p$ and $q$.',
      ],
      formulas: [
        {
          id: 'm3-graph-energy',
          label: 'Graph Energy Function for Stereo Fusion (Eq. 7.4)',
          latex: String.raw`E(\boldsymbol{d}) = \sum_{p \in \mathcal{V}} U_p(d_p) + \sum_{(p, q) \in \mathcal{E}} B_{pq}(d_p, d_q)`,
          where: [
            String.raw`$E : \mathcal{D}^n \to \mathbb{R}$: Total energy of disparity assignment $\boldsymbol{d} = \{d_p \mid p \in \mathcal{V}\}$`,
            String.raw`$\mathcal{D} = \{-K, \dots, K\} \subset \mathbb{Z}$: Allowed discrete disparity range`,
            String.raw`$U_p(d_p)$: Unary data cost for assigning disparity $d_p$ to pixel $p$`,
            String.raw`$B_{pq}(d_p, d_q)$: Pairwise smoothness cost between adjacent pixels $(p, q) \in \mathcal{E}$`,
          ],
        },
      ],
      table: {
        title: 'Local vs. Global Binocular Fusion Methods (Slides 22–37)',
        headers: ['Method', 'Category', 'Mechanism / Constraint', 'Key Property'],
        rows: [
          [
            '**Window Correlation**',
            'Local',
            'Cosine similarity $\\cos(\\theta)$ on mean-subtracted $3 \\times 5$ windows',
            'Simple pixel-patch matching; struggles on slanted surfaces.',
          ],
          [
            '**Multi-Scale Edge Matching**',
            'Local',
            String.raw`$\nabla^2 G_\sigma$ Laplacian zero crossings over $[-w_\sigma, +w_\sigma]$`,
            'Coarse scales guide fine scales; matches physical edges rather than raw intensities.',
          ],
          [
            '**Dynamic Programming**',
            'Global (1D scanline)',
            'Ordering constraint along corresponding epipolar scanlines',
            'Finds globally optimal scanline path; ordering breaks under occlusions.',
          ],
          [
            '**Graph Energy Minimization**',
            'Global (2D grid)',
            'Unary $U_p(d_p)$ + pairwise smoothness $B_{pq}(d_p, d_q)$ on $\\mathcal{G}=(\\mathcal{V},\\mathcal{E})$',
            'Links adjacent pixels across scanlines in 2D via combinatorial optimization.',
          ],
        ],
      },
    },
    {
      id: 'm3-more-cameras',
      title: '11. Using More Cameras: Multi-View Disambiguation',
      slideRef: 'Slides 38–41',
      summary:
        'Adding a third camera (or capturing multi-image sequences) resolves two-view ghost matching ambiguities by verifying whether candidate 3D reconstructions project onto actual feature points in additional views.',
      points: [
        '**Two-Camera Ambiguity (Slides 38–39):** Two cameras $O_1$ and $O_2$ observing four 3D points ($A, B, C, D$) produce four true intersections plus **six incorrect ("ghost") reconstructions** (gray discs $1$–$6$, e.g., disc $1$ from falsely matching $b_1$ with $a_2$).',
        '**Resolution by Third Camera** ($O_3$): Introducing a central third camera $O_3$ eliminates false matches in two equivalent ways: (1) none of $O_3$\'s true rays ($a_3 \\to A, b_3 \\to B, c_3 \\to C, d_3 \\to D$) passes through any of discs $1$–$6$, and (2) reprojecting hypothetical reconstruction $1$ into the third image lands between $b_3$ and $a_3$, where **no feature point exists**.',
        '**10-Image Multi-View Reconstruction (Slides 40–41):** Capturing a sequence of 10 images from slightly varying camera positions provides diverse perspectives aggregated to reconstruct a 3D surface model.',
        '**Periodic Pattern Ambiguity (Slides 40–41):** A **gridboard** near the top of the 10-image scene generates a nearly periodic brightness signal; repeating intensity patterns create depth ambiguities because different depth levels look photometrically identical.',
      ],
      labPreset: {
        label: 'Toggle 3rd Camera O₃ to Eliminate Ghost Matches',
        presetId: 'threecam',
      },
    },
    {
      id: 'm3-sfm-calibrated',
      title: '12. Structure from Motion: Internally Calibrated Perspective Cameras',
      slideRef: 'Slides 42–45',
      summary:
        'Structure from Motion (SfM) recovers both 3D scene structure and camera poses from matched 2D feature tracks across views; even with internally calibrated cameras, reconstruction is inherently defined only up to a global rigid motion and overall scale.',
      points: [
        '**House Dataset Illustration (Slide 42):** Example SfM benchmark showing **38 matched feature points** tracked across **6 camera viewpoints** with ground-truth 3D wireframe display (line segments are visual aids only and are never used in any computation).',
        '**Perspective Projection (Known Intrinsics):** Each 3D point $P_j$ projects into image $i$ as $\\boldsymbol{p}_{ij}$ scaled inversely by depth $Z_{ij}$ via extrinsic rotation $\\mathcal{R}_i$ and translation $\\boldsymbol{t}_i$.',
        '**Natural Ambiguity 1 — Rigid Coordinate Frame:** Transforming all cameras by an arbitrary rigid motion $(\\mathcal{R}, \\boldsymbol{t})$ and all 3D points by its inverse $(\\mathcal{R}^T, -\\mathcal{R}^T\\boldsymbol{t})$ produces identical 2D projections.',
        '**Natural Ambiguity 2 — Global Scale** ($\\lambda$): Multiplying all translations $\\boldsymbol{t}_i$, 3D points $\\boldsymbol{P}_j$, and depths $Z_{ij}$ by a scalar $\\lambda$ leaves all image projections unchanged.',
        '**Evaluation Function (Slide 45):** Optimization minimizes the mean squared difference $E$ between observed 2D projections and model-predicted projections across all $m$ views and $n$ points.',
      ],
      formulas: [
        {
          id: 'm3-calibrated-proj',
          label: 'Internally Calibrated Perspective Projection',
          latex: String.raw`\boldsymbol{p}_{ij} = \frac{1}{Z_{ij}} \begin{pmatrix} \mathcal{R}_i & \boldsymbol{t}_i \end{pmatrix} \begin{pmatrix} \boldsymbol{P}_j \\ 1 \end{pmatrix}`,
          where: [
            String.raw`$\boldsymbol{p}_{ij}$: 2D projection of 3D point $P_j$ in image $i$`,
            '$Z_{ij}$: Depth of 3D point $P_j$ along camera $i$\'s optical axis',
            String.raw`$\mathcal{R}_i, \boldsymbol{t}_i$: Rotation matrix and translation vector for camera pose $i$`,
            String.raw`$\boldsymbol{P}_j$: 3D point in homogeneous coordinates $[X, Y, Z, 1]^T$`,
          ],
        },
        {
          id: 'm3-natural-ambiguities',
          label: 'Natural Rigid-Motion & Scale Ambiguities',
          latex: String.raw`\boldsymbol{p}_{ij} = \frac{1}{Z_{ij}} \left( \begin{pmatrix} \mathcal{R}_i & \boldsymbol{t}_i \end{pmatrix} \begin{pmatrix} \mathcal{R} & \boldsymbol{t} \\ \mathbf{0}^T & 1 \end{pmatrix} \right) \left( \begin{pmatrix} \mathcal{R}^T & -\mathcal{R}^T \boldsymbol{t} \\ \mathbf{0}^T & 1 \end{pmatrix} \begin{pmatrix} \boldsymbol{P}_j \\ 1 \end{pmatrix} \right) = \frac{1}{\lambda Z_{ij}} \begin{pmatrix} \mathcal{R}_i & \lambda \boldsymbol{t}_i \end{pmatrix} \begin{pmatrix} \lambda \boldsymbol{P}_j \\ 1 \end{pmatrix}`,
          examNote:
            'Euclidean SfM recovers 3D structure and camera motion only up to an arbitrary global rigid transformation (R, t) and global scale factor λ.',
        },
        {
          id: 'm3-calibrated-error',
          label: 'Calibrated SfM Evaluation / Reprojection Error Function',
          latex: String.raw`E = \frac{1}{mn} \sum_{i,j} \left\| \boldsymbol{p}_{ij} - \frac{1}{Z_{ij}} \begin{pmatrix} \mathcal{R}_i & \boldsymbol{t}_i \end{pmatrix} \begin{pmatrix} \boldsymbol{P}_j \\ 1 \end{pmatrix} \right\|^2`,
        },
      ],
    },
    {
      id: 'm3-weak-calibration',
      title: '13. Euclidean SfM from Two Images: Weak Calibration & Fundamental Matrix',
      slideRef: 'Slides 46–49',
      summary:
        'Weak calibration estimates the 3×3 Fundamental Matrix F directly from 2D point correspondences when camera parameters are only partially known, using either linear algebraic least squares or symmetric epipolar distance.',
      points: [
        '**Euclidean Two-View Pipeline (Slide 46):** Comprises (1) Weak Calibration, (2) From Essential Matrix to Camera Motion, and (3) The Eight-Point Algorithm.',
        '**Weak Calibration Concept (Slide 46):** Camera parameters (position, orientation, and internal settings such as focal length) are only partially known or approximate — e.g., knowing field of view without exact focal length, or assuming a level camera without exact orientation.',
        '**Epipolar Constraint:** The $3 \\times 3$ **Fundamental Matrix** $\\mathcal{F}$ constrains homogeneous corresponding points $\\boldsymbol{p} = [u, v, 1]^T$ and $\\boldsymbol{p}\' = [u\', v\', 1]^T$ so each lies on the other\'s epipolar line: $\\boldsymbol{p}^T \\mathcal{F} \\boldsymbol{p}\' = 0$.',
        '**Linear System Formulation:** Stacking $n$ correspondences produces an $n \\times 9$ design matrix $\\mathcal{U}$ and $9 \\times 1$ vectorized fundamental matrix $\\boldsymbol{f}$; minimizing $E = \\frac{1}{n}\\|\\mathcal{U}\\boldsymbol{f}\\|^2$ estimates $\\mathcal{F}$ (with normalized coordinates $\\tilde{\\boldsymbol{p}}_i, \\tilde{\\boldsymbol{p}}\'_i$ improving conditioning).',
        '**Symmetric Epipolar Distance:** Measures geometric error symmetrically by summing squared distances from $\\boldsymbol{p}_i$ to epipolar line $\\mathcal{F}\\boldsymbol{p}\'_i$ and from $\\boldsymbol{p}\'_i$ to epipolar line $\\mathcal{F}^T\\boldsymbol{p}_i$.',
      ],
      formulas: [
        {
          id: 'm3-fundamental-constraint',
          label: 'Epipolar Constraint with Fundamental Matrix F',
          latex: String.raw`\boldsymbol{p}^T \mathcal{F} \boldsymbol{p}' = [u, v, 1] \begin{pmatrix} F_{11} & F_{12} & F_{13} \\ F_{21} & F_{22} & F_{23} \\ F_{31} & F_{32} & F_{33} \end{pmatrix} \begin{pmatrix} u' \\ v' \\ 1 \end{pmatrix} = 0`,
        },
        {
          id: 'm3-design-matrix-u',
          label: 'n × 9 Design Matrix U and Vectorized Fundamental Matrix f',
          latex: String.raw`\mathcal{U} = \begin{pmatrix} x_1 x'_1 & x_1 y'_1 & x_1 & y_1 x'_1 & y_1 y'_1 & y_1 & x'_1 & y'_1 & 1 \\ x_2 x'_2 & x_2 y'_2 & x_2 & y_2 x'_2 & y_2 y'_2 & y_2 & x'_2 & y'_2 & 1 \\ \vdots & \vdots & \vdots & \vdots & \vdots & \vdots & \vdots & \vdots & \vdots \\ x_n x'_n & x_n y'_n & x_n & y_n x'_n & y_n y'_n & y_n & x'_n & y'_n & 1 \end{pmatrix}, \qquad \boldsymbol{f} = \begin{pmatrix} F_{11} \\ F_{12} \\ F_{13} \\ F_{21} \\ F_{22} \\ F_{23} \\ F_{31} \\ F_{32} \\ F_{33} \end{pmatrix}`,
          where: [
            '$\\mathcal{U}$: $n \\times 9$ design matrix built from correspondences $\\boldsymbol{p}_i = [x_i, y_i, 1]^T$ and $\\boldsymbol{p}\'_i = [x\'_i, y\'_i, 1]^T$',
            '$\\boldsymbol{f}$: $9 \\times 1$ vectorized entries of the $3 \\times 3$ fundamental matrix $\\mathcal{F}$',
          ],
        },
        {
          id: 'm3-fundamental-errors',
          label: 'Algebraic Error & Symmetric Epipolar Distance',
          latex: String.raw`E = \frac{1}{n} \|\mathcal{U} \boldsymbol{f}\|^2 = \frac{1}{n} \sum_{i=1}^n (\boldsymbol{p}_i^T \mathcal{F} \boldsymbol{p}'_i)^2, \qquad E_{\text{sym}} = \frac{1}{n} \sum_{i=1}^n \left[ d^2(\boldsymbol{p}_i, \mathcal{F} \boldsymbol{p}'_i) + d^2(\boldsymbol{p}'_i, \mathcal{F}^T \boldsymbol{p}_i) \right]`,
          examNote:
            'In Hartley\'s normalized formulation (Slide 47 & 53), linear least squares minimizes $\\frac{1}{n} \\sum_{i=1}^n (\\tilde{\\boldsymbol{p}}_i^T \\tilde{\\mathcal{F}} \\tilde{\\boldsymbol{p}}\'_i)^2$.',
        },
      ],
    },
    {
      id: 'm3-essential-eight-point',
      title: '14. Essential Matrix, Eight-Point Algorithm & Multi-View Euclidean SfM',
      slideRef: 'Slides 50–55',
      summary:
        'For calibrated cameras, the Essential Matrix E = [t]× R encodes relative rotation and translation and decomposes via SVD into candidate poses (R′, R″) and (±u₃), forming the core of the Eight-Point Algorithm and multi-view Euclidean SfM.',
      points: [
        '**Essential Matrix Definition (Slides 50–51):** Relates corresponding normalized points $\\mathbf{x}_1, \\mathbf{x}_2$ in two calibrated cameras via $\\mathbf{x}_2^T \\mathbf{E} \\mathbf{x}_1 = 0$, where $\\mathbf{E} = [\\mathbf{t}]_\\times \\mathbf{R}$ encodes relative rotation $\\mathbf{R}$ and translation $\\mathbf{t}$.',
        '**SVD Decomposition (Slides 51–52):** Decomposing $\\mathbf{E} = \\mathbf{U}\\operatorname{diag}(1, 1, 0)\\mathbf{V}^T$ yields **two possible orthonormal rotations** $\\mathbf{R}\' = \\mathbf{U}\\mathbf{W}\\mathbf{V}^T$ and $\\mathbf{R}\'\' = \\mathbf{U}\\mathbf{W}^T\\mathbf{V}^T$ (using orthogonal matrix $\\mathbf{W}$) and **two opposite translation directions** $\\boldsymbol{t}\' = \\boldsymbol{u}_3$ and $\\boldsymbol{t}\'\' = -\\boldsymbol{u}_3$.',
        '**Multi-View Euclidean SfM (Slides 54–55):** Recovers 3D geometry and camera trajectory across multiple images in a **Euclidean coordinate system** where **distances and angles are preserved** (unlike projective or affine reconstructions), aligning view pairs via similarity/rigid alignment objective $\\frac{1}{n_{kl}}\\sum_{j \\in J_{kl}} \\|{}^k P_j - \\mathcal{S}_{kl}\\,{}^l P_j\\|^2$.',
        '**House Reconstruction Benchmark (Slide 55):** Nonlinear optimization cleans up both the 6-camera trajectory and the reconstructed house wireframe; aligned with ground truth, the **mean absolute error** is $0.38\\text{ cm}$ and the **mean relative error** is $1.4\\%$.',
      ],
      formulas: [
        {
          id: 'm3-essential-def',
          label: 'Essential Matrix Constraint, Factorization & SVD',
          latex: String.raw`\mathbf{x}_2^T \mathbf{E} \mathbf{x}_1 = 0, \qquad \mathbf{E} = [\mathbf{t}]_\times \mathbf{R} = \mathbf{U}\operatorname{diag}(1, 1, 0)\mathbf{V}^T`,
          where: [
            '$\\mathbf{x}_1, \\mathbf{x}_2$: Corresponding points in calibrated first and second cameras',
            '$\\mathbf{R}$: Relative rotation of the second camera with respect to the first',
            '$[\\mathbf{t}]_\\times$: Skew-symmetric matrix representing relative translation direction $\\mathbf{t}$',
          ],
        },
        {
          id: 'm3-essential-motion',
          label: 'Recovering Relative Rotation & Translation from SVD of E',
          latex: String.raw`\mathcal{R}' = \mathcal{U}\mathcal{W}\mathcal{V}^T, \quad \mathcal{R}'' = \mathcal{U}\mathcal{W}^T\mathcal{V}^T, \quad \mathcal{W} = \begin{pmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}`,
          where: [
            String.raw`$[\boldsymbol{t}'_\times]\mathcal{R}' = (\boldsymbol{u}_2 \;\; -\boldsymbol{u}_1 \;\; \mathbf{0})\mathcal{W}\mathcal{V}^T = -(\boldsymbol{u}_1 \;\; \boldsymbol{u}_2 \;\; \mathbf{0})\mathcal{V}^T = -\mathcal{U}\operatorname{diag}(1,1,0)\mathcal{V}^T = -\mathcal{E}$`,
            String.raw`Translation candidates: $\boldsymbol{t}' = \boldsymbol{u}_3$ and $\boldsymbol{t}'' = -\boldsymbol{u}_3$ (third column of $\mathcal{U}$)`,
          ],
        },
        {
          id: 'm3-euclidean-multiview',
          label: 'Multi-View Euclidean Alignment Error (Slide 54)',
          latex: String.raw`\frac{1}{n_{kl}} \sum_{j \in J_{kl}} \left\| {}^k P_j - \mathcal{S}_{kl}\, {}^l P_j \right\|^2`,
        },
      ],
      algorithm: {
        title: 'The Eight-Point Algorithm (Slide 53)',
        steps: [
          '1. Estimate F — (a) Compute Hartley\'s normalization transformations T and T\', and normalized points p̃_i and p̃\'_i.',
          '1. Estimate F — (b) Use homogeneous linear least squares to estimate F̃ minimizing (1/n) Σ (p̃_i^T F̃ p̃\'_i)² subject to ||F̃||_F² = 1.',
          '1. Estimate F — (c) Compute SVD F̃ = U diag(r, s, t) V^T and enforce rank-2 by setting F̄ = U diag(r, s, 0) V^T.',
          '1. Estimate F — (d) Denormalize and output the fundamental matrix F = T^T F̄ T\'.',
          '2. Estimate E — (a) Compute Ẽ = K^T F K\'.',
          '2. Estimate E — (b) Compute the SVD U W V^T of Ẽ and set E = U diag(1, 1, 0) V^T.',
          '3. Compute R and t — (a) Compute rotations R\' = U W V^T, R" = U W^T V^T and translations t\' = u₃, t" = -u₃ (u₃ = 3rd column of U).',
          '3. Compute R and t — (b) Output the combination of (R\', R") and (t\', t") such that reconstructed 3D points lie in front of both cameras.',
        ],
      },
      examTip:
        'Memorize all three stages of the Eight-Point Algorithm verbatim: **(1) Estimate F** (normalize -> least squares -> rank-2 SVD -> denormalize), **(2) Estimate E** (KᵀFK\' -> enforce diag(1,1,0)), **(3) Recover R, t** (pick the pose placing points in front of both cameras).',
    },
    {
      id: 'm3-affine-two-view',
      title: '15. Uncalibrated Weak-Perspective Cameras & Two-View Affine SfM',
      slideRef: 'Slides 56–64',
      summary:
        'Under uncalibrated weak-perspective (affine) cameras with parallel projection rays, epipolar lines become mutually parallel and satisfy a single linear 5-parameter constraint solved from n ≥ 4 correspondences.',
      points: [
        '**Weak-Perspective / Affine Camera Model (Slides 56–57):** Given $n$ 3D points $P_j$ observed by $m$ affine cameras with unknown intrinsic and extrinsic parameters, projection simplifies to $\\boldsymbol{p}_{ij} = \\mathcal{A}_i \\boldsymbol{P}_j + \\boldsymbol{b}_i$ (linear $2 \\times 3$ matrix $\\mathcal{A}_i$ for rotation/scaling + $2$-vector translation $\\boldsymbol{b}_i$).',
        '**Affine Epipolar Geometry (Slides 58–61):** Because projection rays are **parallel** (instead of converging at a camera center), a 3D point $P$ and the two parallel projection directions span an epipolar plane intersecting the image planes along **parallel epipolar lines** ($l, l\'$). Any match $p$ for $p\'$ must lie on $l$.',
        '**Affine Weak Calibration (Slides 62–63):** Treats the camera like a flat window without heavy perspective distortion. Using $n \\ge 4$ point correspondences produces an $n \\times 5$ homogeneous linear system $\\mathcal{U}\\boldsymbol{f} = 0$ for the 5 affine fundamental parameters.',
        '**House Sequence Result (Slide 63):** Linear least squares with Hartley\'s normalization on two house images yields mutually parallel epipolar lines with mean point-to-epipolar-line distances of $3.24$ pixels and $3.15$ pixels.',
        '**From Affine Fundamental Matrix to Camera Motion (Slide 64):** Up to a $4 \\times 4$ affine transformation $\\mathcal{Q}$, canonical projection matrices $\\tilde{\\mathcal{M}}, \\tilde{\\mathcal{M}}\'$ express the affine epipolar constraint directly as a $4 \\times 4$ determinant.',
      ],
      formulas: [
        {
          id: 'm3-weak-perspective-eq',
          label: 'Weak-Perspective (Affine) Projection Equation',
          latex: String.raw`\boldsymbol{p}_{ij} = \mathcal{M}_i \begin{pmatrix} \boldsymbol{P}_j \\ 1 \end{pmatrix} = \mathcal{A}_i \boldsymbol{P}_j + \boldsymbol{b}_i \qquad (i = 1, \dots, m;\; j = 1, \dots, n)`,
          where: [
            '$\\boldsymbol{P}_j$: 3D scene point; $\\boldsymbol{p}_{ij}$: nonhomogeneous 2D image coordinates in view $i$',
            '$\\mathcal{A}_i$: $2 \\times 3$ affine linear transformation matrix (rotation and scaling)',
            '$\\boldsymbol{b}_i$: $2$-dimensional translation vector (camera position in the image plane)',
            '$\\mathcal{M}_i$: Combined affine projection matrix',
          ],
        },
        {
          id: 'm3-affine-epipolar-linear',
          label: 'Affine Epipolar Linear Constraint & n × 5 Weak-Calibration System',
          latex: String.raw`\alpha x + \beta y + \alpha' x' + \beta' y' + \delta = 0 \;\Longleftrightarrow\; \mathcal{U}\boldsymbol{f} = \begin{pmatrix} x_1 & y_1 & x'_1 & y'_1 & 1 \\ x_2 & y_2 & x'_2 & y'_2 & 1 \\ \vdots & \vdots & \vdots & \vdots & \vdots \\ x_n & y_n & x'_n & y'_n & 1 \end{pmatrix} \begin{pmatrix} \alpha \\ \beta \\ \alpha' \\ \beta' \\ \delta \end{pmatrix} = 0`,
          examNote:
            'Requires only $n \\ge 4$ point correspondences (5 unknowns up to scale) instead of 8 as in perspective weak calibration.',
        },
        {
          id: 'm3-affine-cam-motion',
          label: 'Canonical Affine Camera Matrices & Determinant Epipolar Constraint (Slide 64)',
          latex: String.raw`\mathcal{Q} = \begin{pmatrix} \mathcal{C} & \boldsymbol{d} \\ \mathbf{0}^T & 1 \end{pmatrix}, \quad \tilde{\mathcal{M}} = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \end{pmatrix}, \quad \tilde{\mathcal{M}}' = \begin{pmatrix} 0 & 0 & 1 & 0 \\ a & b & c & d \end{pmatrix}`,
          where: [
            String.raw`Determinant form: $\operatorname{Det}\begin{pmatrix} 1 & 0 & 0 & x \\ 0 & 1 & 0 & y \\ 0 & 0 & 1 & x' \\ a & b & c & y' - d \end{pmatrix} = -ax - by - cx' + y' - d = 0$`,
          ],
        },
      ],
    },
    {
      id: 'm3-tomasi-kanade',
      title: '16. Affine SfM from Multiple Images: Tomasi–Kanade Factorization',
      slideRef: 'Slides 65–68',
      summary:
        'Centering coordinates at the observable center of mass removes camera translations and stacks all tracked points into a rank-3 measurement matrix D = A P, which the Tomasi–Kanade algorithm factors via SVD.',
      points: [
        '**Eliminating Translations via Centering (Slides 65–66):** Subtracting reference point $\\boldsymbol{p}_{i0} = \\mathcal{A}_i \\boldsymbol{P}_0 + \\boldsymbol{b}_i$ gives $\\boldsymbol{p}_{ij} - \\boldsymbol{p}_{i0} = \\mathcal{A}_i(\\boldsymbol{P}_j - \\boldsymbol{P}_0)$. Choosing $\\boldsymbol{P}_0 = \\mathbf{0}$ as the world origin and the observable **center of mass** $\\boldsymbol{p}_{i0} = \\mathbf{0}$ as each image origin simplifies projection to $\\boldsymbol{p}_{ij} = \\mathcal{A}_i \\boldsymbol{P}_j$, reducing the affine ambiguity to a **linear** one.',
        '**Measurement Matrix Factorization:** Stacking all $mn$ centered 2D observations produces the $2m \\times n$ **measurement matrix** $\\mathcal{D} = \\mathcal{A}\\mathcal{P}$, where $\\mathcal{A}$ ($2m \\times 3$) stacks all camera motion matrices and $\\mathcal{P}$ ($3 \\times n$) holds all 3D point coordinates.',
        '**Rank-3 SVD Solution (Slides 67–68):** Because motion and structure are 3D, retaining only the **top 3 singular values and vectors** minimizes the Frobenius-norm error $E = \\|\\mathcal{D} - \\mathcal{A}\\mathcal{P}\\|_F^2$ linearly without nonlinear optimization.',
      ],
      formulas: [
        {
          id: 'm3-affine-matrix-form',
          label: 'Centered Affine Projection & Measurement Matrix D = A P (Eq. 8.12)',
          latex: String.raw`\boldsymbol{p}_{ij} = \mathcal{A}_i \boldsymbol{P}_j \;\Longrightarrow\; \mathcal{D} = \mathcal{A}\mathcal{P}, \quad \mathcal{D} = \begin{pmatrix} \boldsymbol{p}_{11} & \dots & \boldsymbol{p}_{1n} \\ \vdots & \ddots & \vdots \\ \boldsymbol{p}_{m1} & \dots & \boldsymbol{p}_{mn} \end{pmatrix}, \quad \mathcal{A} = \begin{pmatrix} \mathcal{A}_1 \\ \vdots \\ \mathcal{A}_m \end{pmatrix}, \quad \mathcal{P} = \begin{pmatrix} \boldsymbol{P}_1 & \dots & \boldsymbol{P}_n \end{pmatrix}`,
        },
        {
          id: 'm3-tomasi-kanade-formulas',
          label: 'Tomasi–Kanade Error Objective & Rank-3 SVD Estimates',
          latex: String.raw`E = \sum_{i,j} \|\boldsymbol{p}_{ij} - \mathcal{A}_i \boldsymbol{P}_j\|^2 = \sum_j \|\boldsymbol{q}_j - \mathcal{A}\boldsymbol{P}_j\|^2 = \|\mathcal{D} - \mathcal{A}\mathcal{P}\|_F^2, \qquad \mathcal{A}_0 = \mathcal{U}_3 \sqrt{\mathcal{W}_3}, \quad \mathcal{P}_0 = \sqrt{\mathcal{W}_3}\,\mathcal{V}_3^T`,
          where: [
            String.raw`$\mathcal{D} = \mathcal{U}\mathcal{W}\mathcal{V}^T$ (also written $D = U\Sigma V^T$): SVD of the $2m \times n$ measurement matrix`,
            String.raw`$\mathcal{U}_3, \mathcal{V}_3$: Leftmost 3 columns of $\mathcal{U}$ and $\mathcal{V}$; $\mathcal{W}_3$: top $3 \times 3$ singular-value submatrix`,
            String.raw`$\mathcal{A}_0$ ($2m \times 3$): Estimated camera motion matrix; $\mathcal{P}_0$ ($3 \times n$): Estimated 3D scene structure matrix`,
          ],
        },
      ],
      algorithm: {
        title: 'The Tomasi–Kanade Factorization Algorithm (Slide 67)',
        steps: [
          'Compute the Singular Value Decomposition D = U W V^T (where U encodes motion, W/Σ holds singular values, and V^T encodes structure).',
          'Construct U₃, V₃, and W₃ from the three leftmost columns of U and V, and the corresponding top 3×3 submatrix of W.',
          'Define camera motion estimate A₀ = U₃ √W₃ (size 2m × 3) and 3D scene structure estimate P₀ = √W₃ V₃^T (size 3 × n).',
        ],
      },
    },
    {
      id: 'm3-projective-sfm',
      title: '17. Uncalibrated Perspective Cameras & Projective SfM (Factorization, Bilinear SfM & Bundle Adjustment)',
      slideRef: 'Slides 69–73',
      summary:
        'When perspective cameras have unknown intrinsic parameters (focal length, principal point, pixel scaling), multi-view reconstruction handles perspective effects such as foreshortening via Projective Factorization, Bilinear Projective SfM, and Bundle Adjustment.',
      points: [
        '**Uncalibrated Perspective Cameras (Slide 69):** Cameras whose **intrinsic parameters** are unknown — specifically **(1) Focal length** ($f$, how strongly the lens focuses light), **(2) Principal point** ($c_x, c_y$, optical axis intersection with the image plane), and **(3) Pixel scaling factors** ($s_x, s_y$, physical sensor distance to pixel ratio).',
        '**1. Projective Factorization (Slide 71):** Extends factorization to the projective camera model (accounting for perspective effects like **foreshortening**) by scaling each image observation $\\boldsymbol{p}_{ij}$ by its projective depth $Z_{ij}$ so $\\mathcal{D} = \\mathcal{M}\\mathcal{P}$, minimizing Frobenius error $E = \\|\\mathcal{D} - \\mathcal{M}\\mathcal{P}\\|_F^2$.',
        '**2. Bilinear Projective SfM (Slide 72):** Extends projective factorization and addresses **projective ambiguity** in a **bilinear form** (reflecting the bilinear interaction between unknown camera parameters $\\mathcal{M}_i$ and 3D points $\\boldsymbol{P}_j$) by minimizing cross-product alignment error $E = \\sum_{i,j} \\|\\boldsymbol{p}_{ij} \\times (\\mathcal{M}_i \\boldsymbol{P}_j)\\|^2$.',
        '**3. Bundle Adjustment (Slide 73):** Nonlinear optimization technique that jointly refines both **(1) Camera parameters** (position, orientation, and intrinsic parameters such as focal length) and **(2) 3D point locations** (scene structure) by minimizing the mean squared 2D image reprojection error across all views and points.',
      ],
      formulas: [
        {
          id: 'm3-uncalibrated-persp-proj',
          label: 'Uncalibrated Perspective Projection Equations (Slide 69)',
          latex: String.raw`\begin{cases} x_{ij} = \dfrac{\boldsymbol{m}_{i1} \cdot \boldsymbol{P}_j}{\boldsymbol{m}_{i3} \cdot \boldsymbol{P}_j} \\[10pt] y_{ij} = \dfrac{\boldsymbol{m}_{i2} \cdot \boldsymbol{P}_j}{\boldsymbol{m}_{i3} \cdot \boldsymbol{P}_j} \end{cases} \qquad (i = 1, \dots, m;\; j = 1, \dots, n)`,
          where: [
            String.raw`$\boldsymbol{m}_{i1}, \boldsymbol{m}_{i2}, \boldsymbol{m}_{i3}$: The three rows of camera $i$'s $3 \times 4$ projection matrix $\mathcal{M}_i$`,
            String.raw`$(x_{ij}, y_{ij})$: Observed 2D image coordinates of 3D point $\boldsymbol{P}_j$ in view $i$`,
          ],
        },
        {
          id: 'm3-projective-factorization',
          label: 'Projective Factorization Matrix & Objective (Eqs. 8.19–8.20)',
          latex: String.raw`\mathcal{D} = \mathcal{M}\mathcal{P}, \quad \mathcal{D} = \begin{pmatrix} Z_{11}\boldsymbol{p}_{11} & \dots & Z_{1n}\boldsymbol{p}_{1n} \\ \vdots & \ddots & \vdots \\ Z_{m1}\boldsymbol{p}_{m1} & \dots & Z_{mn}\boldsymbol{p}_{mn} \end{pmatrix}, \qquad E = \sum_{i,j} \|Z_{ij}\boldsymbol{p}_{ij} - \mathcal{M}_i \boldsymbol{P}_j\|^2 = \|\mathcal{D} - \mathcal{M}\mathcal{P}\|_F^2`,
        },
        {
          id: 'm3-bilinear-sfm',
          label: 'Bilinear Projective SfM Error Objective (Slide 72)',
          latex: String.raw`E = \sum_{i,j} \|\boldsymbol{p}_{ij} \times (\mathcal{M}_i \boldsymbol{P}_j)\|^2`,
        },
        {
          id: 'm3-bundle-adjustment',
          label: 'Bundle Adjustment Reprojection Error (Slide 73)',
          latex: String.raw`E = \frac{1}{mn} \sum_{i,j} \left[ \left( x_{ij} - \frac{\boldsymbol{m}_{i1} \cdot \boldsymbol{P}_j}{\boldsymbol{m}_{i3} \cdot \boldsymbol{P}_j} \right)^2 + \left( y_{ij} - \frac{\boldsymbol{m}_{i2} \cdot \boldsymbol{P}_j}{\boldsymbol{m}_{i3} \cdot \boldsymbol{P}_j} \right)^2 \right]`,
          examNote:
            'Bundle Adjustment directly minimizes true 2D image reprojection error over both camera parameters (extrinsics + intrinsics) and 3D point coordinates.',
        },
      ],
      table: {
        title: 'Summary of Structure from Motion (SfM) Frameworks in Module 3',
        headers: ['SfM Framework', 'Camera Model & Calibration', 'Core Two-View / Multi-View Methods', 'Preserved Geometry'],
        rows: [
          [
            '**Euclidean SfM** (Slides 43–55)',
            'Internally calibrated perspective cameras (known $\\mathcal{K}$)',
            'Weak Calibration ($\\mathcal{F}$), Essential Matrix ($\\mathbf{E} = [\\mathbf{t}]_\\times \\mathbf{R}$), Eight-Point Algorithm, Multi-view Euclidean optimization',
            'Euclidean distances & angles (up to rigid motion & scale $\\lambda$).',
          ],
          [
            '**Affine SfM** (Slides 56–68)',
            'Uncalibrated weak-perspective (parallel-projection) cameras',
            'Affine Epipolar Geometry ($n \\times 5$ system, $n \\ge 4$), **Tomasi–Kanade Factorization** (rank-3 SVD of $\\mathcal{D} = \\mathcal{A}\\mathcal{P}$)',
            'Affine geometry (parallel lines & ratios; ignores perspective foreshortening).',
          ],
          [
            '**Projective SfM** (Slides 69–73)',
            'Uncalibrated perspective cameras (unknown $f, c_x, c_y, s_x, s_y$)',
            '**Projective Factorization** ($\\mathcal{D} = \\mathcal{M}\\mathcal{P}$), **Bilinear Projective SfM**, **Bundle Adjustment**',
            'Projective geometry (accounts for perspective foreshortening).',
          ],
        ],
      },
    },
  ],
  importantQuestions: [
    {
      id: 'm3-q1',
      number: 1,
      question: 'Define stereopsis. Explain the role of binocular disparity in depth perception.',
      slideRef: 'Slides 2–4',
      linkedSectionId: 'm3-stereopsis-intro',
      directAnswerIntro:
        '**Stereopsis** (from Greek *stereo* = solid/three-dimensional and *opsis* = appearance/sight) is the process by which the brain perceives depth and 3D structure based on the differences (**disparities**) between the images captured by the left and right eyes. It is a key component of binocular vision that enables humans and animals to judge relative distances of objects.',
      structuredPoints: [
        {
          heading: '1. Three Stages of How Stereopsis Works',
          bullets: [
            '**Binocular Disparity:** Because the left and right eyes are separated horizontally by the **interpupillary distance**, each eye captures a slightly different perspective of the same 3D scene. This positional difference between viewpoints is called **binocular disparity**.',
            '**Fusion:** The brain combines the two 2D retinal images into a single coherent 3D perception. Scene points that fall on corresponding areas of the two retinas are perceived as a single object.',
            '**Depth Perception:** The brain interprets binocular disparities to estimate object depth. **Larger disparities** correspond to **closer objects**, whereas **smaller disparities** correspond to **farther objects**.',
          ],
        },
        {
          heading: '2. Horopter Example & Computer Stereo Vision',
          bullets: [
            '**Horopter Illustration (Slide 3):** A man standing directly on the **horopter** (curved arc) falls on corresponding retinal locations in both eyes, whereas a tree positioned behind the horopter shifts in opposite directions in each eye (appearing to the left of the man in the left eye and to the right of the man in the right eye).',
            '**Computer Stereo Vision (Slide 4):** Mirrors human vision by extracting 3D information from 2D images (e.g., from CCD cameras) captured from multiple perspectives and combining relative object positions — used in **advanced driver assistance systems** and **robot navigation**.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m3-q1',
        title: 'Human Stereopsis, Horopter & Binocular Disparity (Slide 3)',
        type: 'stereopsis-horopter',
        caption: 'Fixing on the man on the horopter shifts the distant tree left in the left eye view and right in the right eye view; the brain fuses this disparity into depth.',
      },
    },
    {
      id: 'm3-q2',
      number: 2,
      question: 'What is epipolar geometry? Define epipoles, epipolar plane, and epipolar lines.',
      slideRef: 'Slide 6',
      linkedSectionId: 'm3-epipolar-triangulation',
      directAnswerIntro:
        '**Epipolar geometry** is a fundamental concept in computer vision (particularly in stereo vision and 3D reconstruction) that describes the geometric relationship between two cameras viewing the same 3D scene.',
      structuredPoints: [
        {
          heading: 'Key Geometric Elements',
          bullets: [
            '**Epipoles ($e, e\'$):** The point where the line connecting the optical centers (camera centers $O$ and $O\'$) of the two cameras intersects each image plane. Equivalently, each epipole is the projection of the other camera\'s optical center onto the image plane.',
            '**Epipolar Plane:** The 3D plane defined by the 3D scene point $P$ being viewed together with the optical centers $O$ and $O\'$ of the two cameras.',
            '**Epipolar Lines ($l, l\'$):** The straight line formed by the intersection of the epipolar plane with each camera\'s image plane. Corresponding image points $p$ and $p\'$ lie on their respective epipolar lines, and all epipolar lines in an image pass through its epipole.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m3-q2',
        title: 'Epipolar Geometry: Optical Centers, Baseline, Epipoles & Epipolar Lines (Slide 6)',
        type: 'epipolar-2d',
        caption: 'Epipolar plane O–O′–P intersects image planes Π and Π′ in epipolar lines l and l′, which pass through epipoles e and e′ on baseline B.',
      },
    },
    {
      id: 'm3-q3',
      number: 3,
      question: 'Derive the depth equation Z = (f · B) / disparity and explain each term.',
      slideRef: 'Slides 7–9',
      linkedSectionId: 'm3-epipolar-triangulation',
      directAnswerIntro:
        'In stereo triangulation, the depth $Z$ of a 3D point $P$ is recovered from the horizontal difference (**disparity**) between its projections $p$ and $p\'$ on the left and right camera image planes.',
      structuredPoints: [
        {
          heading: '1. Stereo Triangulation Setup',
          bullets: [
            'Consider two parallel stereo cameras with optical centers $O$ and $O\'$ separated by horizontal **baseline** $B$ and having identical **focal length** $f$ (distance from each optical center to its image plane).',
            'Let a 3D point $P$ at depth $Z$ from the baseline project onto the left image plane at position $p$ (horizontal coordinate $x_L$) and onto the right image plane at position $p\'$ (horizontal coordinate $x_R$).',
          ],
        },
        {
          heading: '2. Derivation by Similar Triangles',
          paragraph:
            'In the parallel stereo geometry, the large triangle formed by $P$ and the baseline segment $OO\'$ (base $B$, altitude $Z$) is similar to the smaller triangle formed between $P$ and the segment joining image points $p$ and $p\'$ (width $B - (x_L - x_R)$ at altitude $Z - f$). Applying the ratio of corresponding sides of similar triangles:',
          latex: String.raw`\frac{B - (x_L - x_R)}{Z - f} = \frac{B}{Z} \;\Longrightarrow\; 1 - \frac{x_L - x_R}{B} = 1 - \frac{f}{Z} \;\Longrightarrow\; \frac{\text{disparity}}{B} = \frac{f}{Z}`,
        },
        {
          heading: '3. Final Depth Equation & Explanation of Terms',
          latex: String.raw`Z = \frac{f \cdot B}{\text{disparity}}`,
          where: [
            '$Z$: Depth (distance) of the 3D point $P$ from the camera plane.',
            '$f$: Focal length of the stereo cameras.',
            '$B$: Baseline distance between the optical centers $O$ and $O\'$ of the two cameras.',
            '$\\text{disparity} = x_L - x_R$: Difference in the horizontal positions of corresponding projections $p$ and $p\'$ in the left and right image planes.',
          ],
        },
        {
          heading: '4. Geometric Interpretation',
          bullets: [
            'Depth $Z$ is **inversely proportional** to disparity: closer objects produce larger disparity, while farther objects produce smaller disparity.',
            'Increasing the focal length $f$ or the baseline $B$ produces larger disparity for a given depth $Z$.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m3-q3',
        title: 'Parallel Stereo Similar Triangles & Depth Equation Z = (f · B) / disparity',
        type: 'stereo-depth-triangles',
        caption: 'Similar triangles formed by baseline B, focal length f, and image projections x_L, x_R yield depth inversely proportional to disparity d = x_L − x_R.',
      },
    },
    {
      id: 'm3-q4',
      number: 4,
      question: 'Explain 3D reconstruction using triangulation with a neat diagram.',
      slideRef: 'Slides 7–9',
      linkedSectionId: 'm3-epipolar-triangulation',
      directAnswerIntro:
        'In stereopsis and stereo vision, **3D reconstruction** estimates the three-dimensional structure of a scene or object from two-dimensional images captured by two cameras (or eyes) by intersecting projection rays — a process called **triangulation**.',
      structuredPoints: [
        {
          heading: '1. Key Geometric Elements',
          bullets: [
            '**Optical Centers ($O$ and $O\'$):** Centers of the two cameras separated by a known **baseline** distance $B$.',
            '**3D Point ($P$):** The real-world point whose 3D coordinates are to be reconstructed.',
            '**Image Projections ($p$ and $p\'$):** The 2D projections of $P$ on the left camera image plane ($O$) and right camera image plane ($O\'$).',
            '**Projection Rays ($O \\rightarrow P$ and $O\' \\rightarrow P$):** Rays extending from each optical center through the corresponding image projections $p$ and $p\'$ toward the real-world point $P$.',
          ],
        },
        {
          heading: '2. Step-by-Step Triangulation Process',
          bullets: [
            '**Step 1 — Image Capture:** Each camera captures a 2D image of the 3D scene, recording $p$ (left image) and $p\'$ (right image).',
            '**Step 2 — Disparity Measurement:** Compute **disparity** — the positional difference between corresponding points $p$ and $p\'$ on their respective image planes.',
            '**Step 3 — Depth Calculation:** Compute depth $Z$ using focal length $f$, baseline $B$, and measured disparity:',
          ],
          latex: String.raw`Z = \frac{f \cdot B}{\text{disparity}}`,
          where: [
            '$Z$: Depth of point $P$ from the camera plane',
            '$f$: Focal length of the cameras',
            '$B$: Baseline distance between $O$ and $O\'$',
            '$\\text{disparity}$: Positional difference between $p$ and $p\'$',
          ],
        },
        {
          heading: '3. Ray Intersection (Triangulation Step)',
          paragraph:
            'The 3D intersection of the back-projected rays $O \\rightarrow P$ and $O\' \\rightarrow P$ uniquely determines the 3D position of $P$ in space, completing the reconstruction.',
        },
      ],
      diagram: {
        id: 'iq-m3-q4',
        title: '3D Reconstruction by Stereo Triangulation (Slide 7)',
        type: 'stereo-triangulation',
        caption: 'Back-projected rays p → O → P and p′ → O′ → P from corresponding stereo observations intersect in 3D space at point P.',
      },
    },
    {
      id: 'm3-q5',
      number: 5,
      question: 'Describe the geometric and algebraic approaches to 3D reconstruction.',
      slideRef: 'Slides 14–17',
      linkedSectionId: 'm3-reconstruction-methods',
      directAnswerIntro:
        'Given two known camera views ($\\Pi, \\Pi\'$ with optical centers $O, O\'$ and projection matrices $\\mathcal{M}, \\mathcal{M}\'$) and corresponding 2D projections $p$ and $p\'$, the 3D point $P$ can be reconstructed using either the **geometric approach** or the **algebraic approach** (linear or non-linear).',
      structuredPoints: [
        {
          heading: '1. Geometric Approach',
          bullets: [
            'Extends back-projected rays $R$ (from $O$ through $p$ on $\\Pi$) and $R\'$ (from $O\'$ through $p\'$ on $\\Pi\'$) into 3D space.',
            'Ideally, $P$ lies at the exact intersection of $R$ and $R\'$. However, due to **noise or calibration imperfections**, the two rays in 3D space are skew and **do not intersect perfectly**.',
            '**Approximation:** Construct the shortest mutually perpendicular line segment connecting skew rays $R$ and $R\'$, and take its **midpoint** as the reconstructed 3D point.',
            '**Trade-off:** Purely visual and intuitive, but less precise in noisy or complex real-world scenarios.',
          ],
        },
        {
          heading: '2. Algebraic Approach — Linear Method',
          paragraph:
            'Uses projection matrices $\\mathcal{M}$ and $\\mathcal{M}\'$ relating 3D point $\\boldsymbol{P}$ to its homogeneous projections $\\boldsymbol{p}$ and $\\boldsymbol{p}\'$. Because $\\boldsymbol{p}$ and $\\mathcal{M}\\boldsymbol{P}$ are parallel, their cross product is zero:',
          latex: String.raw`\begin{cases} \boldsymbol{p} \times \mathcal{M}\boldsymbol{P} = 0 \\ \boldsymbol{p}' \times \mathcal{M}'\boldsymbol{P} = 0 \end{cases} \Longleftrightarrow \begin{pmatrix} [\boldsymbol{p}_{\times}]\mathcal{M} \\ [\boldsymbol{p}'_{\times}]\mathcal{M}' \end{pmatrix}\boldsymbol{P} = 0`,
          bullets: [
            'Forms a system of linear equations solved directly for $\\boldsymbol{P}$.',
            '**Trade-off:** Efficient and quick, but assumes ideal data and gives only approximate results under image noise.',
          ],
        },
        {
          heading: '3. Algebraic Approach — Non-Linear Method',
          paragraph:
            'Finds the 3D point $Q$ whose reprojections $q$ and $q\'$ on image planes $\\Pi$ and $\\Pi\'$ minimize the sum of squared image reprojection errors:',
          latex: String.raw`\min_{Q} \; \left[ d^2(p, q) + d^2(p', q') \right]`,
          bullets: [
            'Iteratively refines the 3D point position to minimize the distance between observed projections ($p, p\'$) and computed reprojections ($q, q\'$).',
            '**Trade-off:** More robust to noise and delivers higher accuracy in real-world applications.',
          ],
        },
        {
          heading: '4. Comparison Summary',
          table: {
            title: 'Geometric vs. Algebraic 3D Reconstruction',
            headers: ['Approach', 'Core Mechanism', 'Strengths / Limitations'],
            rows: [
              ['**Geometric**', 'Midpoint of shortest mutually perpendicular segment between skew rays $R, R\'$', 'Intuitive and visual; less precise under noise.'],
              ['**Algebraic (Linear)**', 'Solve $([\\boldsymbol{p}_\\times]\\mathcal{M};\\;[\\boldsymbol{p}\'_\\times]\\mathcal{M}\')\\boldsymbol{P}=0$', 'Fast and efficient; approximate on noisy data.'],
              ['**Algebraic (Non-Linear)**', 'Minimize $d^2(p,q)+d^2(p\',q\')$ iteratively', 'Most accurate and noise-robust; iterative cost.'],
            ],
          },
        },
      ],
      diagram: {
        id: 'iq-m3-q5',
        title: 'Geometric Midpoint (Skew Rays) vs. Non-Linear Reprojection Minimization (Slide 14)',
        type: 'geometric-vs-algebraic-recon',
        caption: 'Under noise, rays R and R′ are skew: geometric reconstruction takes midpoint P of the shortest perpendicular bridge, while non-linear estimation finds Q minimizing image reprojection error to q, q′.',
      },
    },
    {
      id: 'm3-q6',
      number: 6,
      question: 'Explain stereo rectification. Why is it important for stereo matching?',
      slideRef: 'Slides 18–19',
      linkedSectionId: 'm3-rectification',
      directAnswerIntro:
        '**Stereo rectification** is the geometric transformation process that aligns a pair of stereo image planes ($\\Pi$ and $\\Pi\'$) onto common coplanar rectified planes ($\\bar{\\Pi}$ and $\\bar{\\Pi}\'$, or $\\Pi_r$ and $\\Pi\'_r$) so that **all epipolar lines become horizontal and parallel**, and corresponding points lie on the exact same horizontal row (scanline).',
      structuredPoints: [
        {
          heading: '1. Before vs. After Rectification (Key Elements)',
          bullets: [
            '**Original Unrectified Planes ($\\Pi, \\Pi\'$):** Captured at arbitrary camera orientations; epipolar lines $l$ and $l\'$ are tilted and converge at finite epipoles $e$ and $e\'$ (where the baseline $OO\'$ intersects $\\Pi$ and $\\Pi\'$).',
            '**Rectified Image Planes ($\\bar{\\Pi}, \\bar{\\Pi}\'$):** Transformed to be coplanar and parallel to the baseline $OO\'$.',
            '**Aligned Epipolar Lines ($\\bar{l}, \\bar{l}\'$):** In the rectified planes, all epipolar lines become **horizontal and parallel** (epipoles move to infinity).',
            '**Aligned Correspondences:** Any 3D point $P$ projects to rectified points $\\bar{p}$ and $\\bar{p}\'$ sharing the exact same vertical coordinate ($v$-row) along matching horizontal lines $\\bar{l}$ and $\\bar{l}\'$.',
          ],
        },
        {
          heading: '2. Why Stereo Rectification Is Important for Stereo Matching',
          bullets: [
            '**Simplifies 2D Search to 1D Search:** Instead of searching along arbitrarily slanted 2D epipolar lines across the second image, matching a pixel at $(u, v)$ in the left image only requires scanning along the **same horizontal scanline** $(u + d, v)$ in the right image.',
            '**Enables Fast Local & Global Stereo Algorithms:** Correlation window matching (Fig. 7.9), multi-scale zero-crossing matching along horizontal scanlines, dynamic programming scanline matching, and graph-based disparity optimization all assume rectified image pairs.',
            '**Direct Disparity-to-Depth Computation:** Horizontal offset $d$ directly equals the disparity used to compute depth $Z = \\frac{f \\cdot B}{\\text{disparity}}$.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m3-q6',
        title: 'Stereo Rectification: Tilted Planes to Coplanar Scanlines (Slide 18)',
        type: 'stereo-rectification',
        caption: 'Reprojecting tilted planes Π, Π′ onto coplanar rectified planes Π̄, Π̄′ makes epipolar lines l̄, l̄′ horizontal and collinear, reducing stereo search to 1D.',
      },
    },
    {
      id: 'm3-q7',
      number: 7,
      question: 'What is the Vieth-Müller circle? Explain its relation to fixation and disparity.',
      slideRef: 'Slides 20–21',
      linkedSectionId: 'm3-human-stereopsis',
      directAnswerIntro:
        'The **Vieth-Müller circle** is an imaginary circle passing through the optical centers (nodal points) of both eyes and the **fixated point** in space; it connects all points in space that appear at the same perceptual depth as the fixated point with **zero binocular disparity**.',
      structuredPoints: [
        {
          heading: '1. Relation to Fixation (Fixated Dot — No Disparity)',
          bullets: [
            'When both eyes focus directly on a **fixated dot** lying on the Vieth-Müller circle, sight lines from that dot pass through the optical centers of both eyes and project directly onto the **center of the foveas** (retinal centers) in both eyes.',
            'Because the image lands at corresponding central locations on both retinas, there is **no positional difference** between the two eyes\' views — this is called **no disparity** (zero disparity).',
          ],
        },
        {
          heading: '2. Relation to Disparity (Disparate Dot — Non-Zero Disparity)',
          bullets: [
            'Any object that does **not** lie on the Vieth-Müller circle (such as a farther **disparate dot** outside the circle) projects onto **displaced locations** away from the fovea on the two retinas (angular/retinal offsets $l$ and $r$).',
            'Because the two retinal images deviate by different amounts from the foveal center, a **binocular disparity** is produced (and the vergence angle $D$ subtended at the disparate dot differs from the angle $F$ at the fixated dot).',
            'The human visual system uses this non-zero disparity to perceive that the disparate dot lies at a **different depth** from the fixated dot.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m3-q7',
        title: 'Vieth–Müller Circle, Fixation Angle F & Retinal Disparity (Slide 20)',
        type: 'vieth-muller-circle',
        caption: 'The fixated dot on the Vieth–Müller circle lands on both fovea centers (angle F, zero disparity), whereas a disparate dot outside the circle produces angle D and retinal offsets r, l.',
      },
    },
    {
      id: 'm3-q8',
      number: 8,
      question: 'Explain local methods for binocular fusion using correlation-based matching.',
      slideRef: 'Slides 22–26',
      linkedSectionId: 'm3-local-correlation',
      directAnswerIntro:
        '**Local methods for binocular fusion** estimate stereo disparity by analyzing small, localized neighborhoods (rectangular pixel windows/patches) around individual pixels along corresponding rectified epipolar lines, rather than imposing global constraints across the entire image.',
      structuredPoints: [
        {
          heading: '1. Step-by-Step Correlation-Based Window Matching (Figure 7.9)',
          bullets: [
            '**Step 1 — Select Matching Windows:** Extract a small rectangular window (e.g., $3 \\times 5$ pixels) centered at $(u, v)$ in the left rectified image, and a candidate window of the same size at $(u + d, v)$ along the corresponding horizontal epipolar line in the right image, where $d$ is the tested disparity offset.',
            '**Step 2 — Vector Representation:** Reshape the pixel intensities of the left and right windows into 1D intensity vectors $\\mathbf{w}$ and $\\mathbf{w}\'$ (for a $3 \\times 5$ window, vectors in $\\mathbb{R}^{15}$).',
            '**Step 3 — Mean Subtraction:** Subtract the average window intensity $\\overline{\\mathbf{w}}$ and $\\overline{\\mathbf{w}\'}$ from each vector to obtain zero-mean vectors $(\\mathbf{w} - \\overline{\\mathbf{w}})$ and $(\\mathbf{w}\' - \\overline{\\mathbf{w}\'})$.',
            '**Step 4 — Cosine Similarity Scoring:** Compute the cosine of the angle $\\theta$ between the two mean-subtracted vectors:',
          ],
          latex: String.raw`\cos(\theta) = \frac{(\mathbf{w} - \overline{\mathbf{w}}) \cdot (\mathbf{w}' - \overline{\mathbf{w}'})}{\|\mathbf{w} - \overline{\mathbf{w}}\|\,\|\mathbf{w}' - \overline{\mathbf{w}'}\|}`,
        },
        {
          heading: '2. Matching Decision, Results & Limitations (Slides 24–27)',
          bullets: [
            '**Selecting Disparity:** Test candidate offsets $d$ along the epipolar line; a score close to **$1$** indicates a strong match, whereas a score close to **$0$** indicates a poor match. The offset $d$ maximizing correlation yields the disparity.',
            '**Regular vs. Refined Correlation (Fig. 7.11, Slides 25–26):** Basic (regular) correlation reconstructs 3D surfaces such as a face, but produces rough artifacts in geometrically complex regions (like the nose/nostrils). **Refined correlation** yields noticeably smoother and more accurate surface detail.',
            '**Limitation:** Slanted/tilted surfaces cause problems for correlation-based matchers because window pixel intensities foreshorten and do not align identically across views (motivating multi-scale edge matching).',
          ],
        },
      ],
      diagram: {
        id: 'iq-m3-q8',
        title: 'Correlation-Based Stereo Window Matching (Slide 22 · Figure 7.9)',
        type: 'correlation-matching-windows',
        caption: '3×5 patches at (u, v) and (u+d, v) along epipolar line v flatten to 15-element vectors w, w′ and are scored by cosine of angle θ after mean subtraction.',
      },
    },
    {
      id: 'm3-q9',
      number: 9,
      question: 'Write the formula for cosine similarity in stereo matching. Explain mean subtraction.',
      slideRef: 'Slides 22–24',
      linkedSectionId: 'm3-local-correlation',
      directAnswerIntro:
        'In correlation-based stereo window matching (Figure 7.9), two $3 \\times 5$ pixel windows around $(u, v)$ and $(u + d, v)$ are reshaped into intensity vectors $\\mathbf{w}$ and $\\mathbf{w}\'$, mean-subtracted, and compared using **cosine similarity**.',
      structuredPoints: [
        {
          heading: '1. Cosine Similarity Formula',
          latex: String.raw`\cos(\theta) = \frac{(\mathbf{w} - \overline{\mathbf{w}}) \cdot (\mathbf{w}' - \overline{\mathbf{w}'})}{\|\mathbf{w} - \overline{\mathbf{w}}\|\,\|\mathbf{w}' - \overline{\mathbf{w}'}\|}`,
          where: [
            '$\\mathbf{w}$: Vector of pixel intensities in the left image window centered at $(u, v)$.',
            '$\\mathbf{w}\'$: Vector of pixel intensities in the right image window centered at $(u + d, v)$ for disparity offset $d$.',
            '$\\overline{\\mathbf{w}}, \\overline{\\mathbf{w}\'}$: Mean (average) pixel intensities of the left and right windows respectively.',
            '$\\theta$: Angle between the two mean-subtracted vectors $(\\mathbf{w} - \\overline{\\mathbf{w}})$ and $(\\mathbf{w}\' - \\overline{\\mathbf{w}\'})$.',
            '$\\cos(\\theta) \\approx 1$ indicates a **strong match** (vectors aligned in orientation); $\\cos(\\theta) \\approx 0$ indicates a **poor match**.',
          ],
        },
        {
          heading: '2. Role of Mean Subtraction',
          bullets: [
            '**Computation:** Before computing the dot product and vector norms, the average intensity of each window is subtracted from every component of its vector to produce $\\mathbf{w} - \\overline{\\mathbf{w}}$ and $\\mathbf{w}\' - \\overline{\\mathbf{w}\'}$.',
            '**Purpose:** Removing the average brightness centers each window vector around zero so similarity depends strictly on the **relative intensity pattern (orientation of the vectors)** rather than overall brightness offsets between the left and right camera views.',
            '**Normalization Effect:** Dividing by $\\|\\mathbf{w} - \\overline{\\mathbf{w}}\\|\\|\\mathbf{w}\' - \\overline{\\mathbf{w}\'}\\|$ together with mean subtraction ensures that two patches depicting the same surface texture yield $\\cos(\\theta) \\approx 1$ even under overall illumination/gain differences.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m3-q9',
        title: 'Cosine Similarity of Mean-Subtracted Patch Vectors (Figure 7.9)',
        type: 'cosine-similarity-vectors',
        caption: 'Subtracting patch means centers both vectors at the origin (removing brightness bias), while cos θ measures alignment independently of contrast scale.',
      },
    },
    {
      id: 'm3-q10',
      number: 10,
      question: 'Describe the multi-scale (coarse-to-fine) approach for stereo matching using LoG filters.',
      slideRef: 'Slides 27–28',
      linkedSectionId: 'm3-multiscale-edge',
      directAnswerIntro:
        'Simple pixel-intensity correlation struggles on **slanted/tilted surfaces** where local patches do not align neatly. **Multi-scale edge matching** overcomes this by matching physically meaningful image features (**edges** detected as zero crossings of Laplacian-of-Gaussian $\\nabla^2 G_\\sigma$ filters) across multiple scales from coarse (large $\\sigma$) to fine (small $\\sigma$).',
      structuredPoints: [
        {
          heading: '1. Multi-Scale Binocular Fusion Algorithm (Exact Slide Steps)',
          algorithm: {
            title: 'Multi-Scale Binocular Fusion Algorithm (Slide 27)',
            steps: [
              'Convolve the two (rectified) images with Laplacian-of-Gaussian filters ∇²G_σ of increasing standard deviations σ₁ < σ₂ < σ₃ < σ₄.',
              'Find zero crossings of the Laplacian along horizontal scanlines of the filtered images.',
              'For each filter scale σ, match zero crossings with the same parity and roughly equal orientations within a [-w_σ, +w_σ] disparity search range, where w_σ = 2√2 · σ.',
              'Use the disparities found at larger (coarser) scales to offset the images in the neighborhood of matches so that unmatched regions at smaller (finer) scales come into correspondence.',
            ],
          },
        },
        {
          heading: '2. Disparity Search Range & Coarse-to-Fine Logic',
          latex: String.raw`\text{Filter: } \nabla^2 G_\sigma \quad (\sigma_1 < \sigma_2 < \sigma_3 < \sigma_4), \qquad \text{Search range: } [-w_\sigma,\, +w_\sigma], \quad w_\sigma = 2\sqrt{2}\,\sigma`,
          bullets: [
            '**Multi-Scale Filtering:** Increasing $\\sigma$ captures edges from fine detail ($\\sigma_1$) to coarse structure ($\\sigma_4$).',
            '**Zero Crossings:** Zero crossings of $\\nabla^2 G_\\sigma$ locate physical intensity edges cleanly along horizontal scanlines.',
            '**Feature Consistency:** Matching enforces **same parity** (sign change direction) and **roughly equal edge orientations** within $\\pm w_\\sigma$.',
            '**Coarse-to-Fine Refinement:** Large-scale (coarse $\\sigma$) matches have a wide search window $w_\\sigma$ with fewer ambiguous edges; their estimated disparities shift/offset the images locally so finer-scale zero crossings align accurately without false matches.',
          ],
        },
      ],
    },
    {
      id: 'm3-q11',
      number: 11,
      question: 'State the ordering constraint. Explain how dynamic programming is used for stereo correspondence.',
      slideRef: 'Slides 30–34',
      linkedSectionId: 'm3-global-dp',
      directAnswerIntro:
        'Unlike purely local pixel/patch methods, **global stereo matching** enforces structural constraints across entire scanlines. The **ordering constraint** states that feature points along corresponding oriented epipolar lines normally appear in the **same left-to-right order** in both images — enabling exact global correspondence via **dynamic programming**.',
      structuredPoints: [
        {
          heading: '1. Ordering Constraint & Occlusion Exception (Slides 30–31)',
          bullets: [
            '**Usual Case (Ordering Preserved):** For a continuous visible surface with points $A, B, C$, their projections appear in identical order along the oriented epipolar lines ($c, b, a$ in the left image and $c\', b\', a\'$ in the right image).',
            '**Exception (Occlusion / Small Foreground Object):** When a small foreground object (point $D$) lies in front of a larger background surface ($A, B, C$), some surface points become occluded in one view ($A$ invisible in right view, $C$ invisible in left view), and the left-to-right order **reverses** ($b$ is to the right of $d$ in the left image, but $b\'$ is to the left of $d\'$ in the right image).',
          ],
        },
        {
          heading: '2. Dynamic-Programming Scanline Correspondence Algorithm (Slides 32–33)',
          paragraph:
            'Assume the left and right scanlines have $m$ and $n$ edge points (including endpoints). `Inferior-Neighbors(k, l)` returns predecessors $(i, j)$ with $i \\le k$ and $j \\le l$ (respecting ordering), and `Arc-Cost(i, j, k, l)` evaluates the cost of matching intervals $(i, k)$ and $(j, l)$:',
          algorithm: {
            title: 'Dynamic-Programming Algorithm for Stereo Scanlines (Slide 32)',
            steps: [
              'Initialize starting cost C(1, 1) ← 0.',
              'For k = 1 to m, and for l = 1 to n:',
              '    Set C(k, l) ← +∞ and backward pointer B(k, l) ← nil.',
              '    For each (i, j) ∈ Inferior-Neighbors(k, l):',
              '        Compute d ← C(i, j) + Arc-Cost(i, j, k, l).',
              '        If d < C(k, l), update C(k, l) ← d and B(k, l) ← (i, j).',
              'Reconstruct optimal correspondence path P starting at (m, n): follow backward pointers (i, j) ← B(i, j) until B(i, j) = nil, prepending each node to P.',
            ],
          },
        },
        {
          heading: '3. Recurrence & Graphical Grid Path Interpretation (Slide 34)',
          latex: String.raw`d = C(i, j) + \operatorname{Arc\text{-}Cost}(i, j, k, l)`,
          bullets: [
            'The two scanlines\' intensity profiles (with breakpoints $1 \\dots m$ and $1 \\dots n$) form an $m \\times n$ grid.',
            '**Diagonal steps** match an interval in the left scanline to a corresponding interval in the right scanline.',
            '**Horizontal or vertical steps** correspond to zero-length interval matches (occlusions visible in only one image).',
            'Because transitions move monotonically from $(1,1)$ to $(m,n)$ via inferior neighbors, the minimum-cost path enforces the ordering constraint globally along the scanline.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m3-q11',
        title: 'Ordering Constraint (Slide 30) & 6×6 Dynamic Programming Grid (Slide 34)',
        type: 'ordering-and-dp-stereo',
        caption: 'Smooth surfaces preserve scanline order while small foreground occluders violate it; DP finds the minimum-cost monotonic path with diagonal matches and horizontal/vertical occlusion steps.',
      },
    },
    {
      id: 'm3-q12',
      number: 12,
      question: 'Write the energy function for global stereo matching. Explain unary and pairwise terms.',
      slideRef: 'Slides 35–37',
      linkedSectionId: 'm3-global-graphs',
      directAnswerIntro:
        'In graph-based global stereo fusion, the rectified stereo problem is modeled over a graph $\\mathcal{G} = (\\mathcal{V}, \\mathcal{E})$ using **smoothness constraints** and combinatorial optimization to find the disparity assignment $\\boldsymbol{d}$ that minimizes a global energy function.',
      structuredPoints: [
        {
          heading: '1. Graph Formulation & Allowed Disparity Range',
          bullets: [
            '**Graph $\\mathcal{G} = (\\mathcal{V}, \\mathcal{E})$:** The $n$ nodes $\\mathcal{V}$ represent the pixels of the first image, and the edges $\\mathcal{E}$ link pairs of adjacent pixels on the 2D image grid (not restricted to the same scanline).',
            '**Disparity Range $\\mathcal{D}$:** Each pixel $p \\in \\mathcal{V}$ is assigned an integer disparity $d_p$ from the allowed range $\\mathcal{D} = \\{-K, \\dots, K\\} \\subset \\mathbb{Z}$.',
            '**Goal:** Minimize the global energy function $E : \\mathcal{D}^n \\to \\mathbb{R}$ over all disparity assignments $\\boldsymbol{d} = \\{d_p \\mid p \\in \\mathcal{V}\\}$.',
          ],
        },
        {
          heading: '2. Global Stereo Energy Function (Equation 7.4)',
          latex: String.raw`E(\boldsymbol{d}) = \sum_{p \in \mathcal{V}} U_p(d_p) + \sum_{(p, q) \in \mathcal{E}} B_{pq}(d_p, d_q)`,
          where: [
            '$\\boldsymbol{d} = \\{d_p \\mid p \\in \\mathcal{V}\\}$: Disparity label assigned to every pixel $p$ in the image.',
            '$\\mathcal{V}$: Set of image pixels (graph nodes); $\\mathcal{E}$: set of neighboring pixel pairs (graph edges).',
          ],
        },
        {
          heading: '3. Explanation of Unary and Pairwise Terms',
          bullets: [
            '**Unary Term $U_p(d_p)$:** Represents the individual data cost of assigning disparity $d_p$ to pixel $p$ (measuring how well pixel $p$ in the first image matches the shifted pixel in the second image at disparity $d_p$).',
            '**Pairwise Term $B_{pq}(d_p, d_q)$:** Encodes **smoothness constraints** across neighboring pixels $(p, q) \\in \\mathcal{E}$ by penalizing large disparity jumps between adjacent pixels, ensuring spatially coherent depth maps across both horizontal and vertical neighbors.',
          ],
        },
      ],
    },
    {
      id: 'm3-q13',
      number: 13,
      question: 'Explain how adding a third camera eliminates ambiguity in stereo matching.',
      slideRef: 'Slides 38–39',
      linkedSectionId: 'm3-more-cameras',
      directAnswerIntro:
        'In two-view stereo vision, multiple rays from the left and right cameras intersect not only at true 3D scene points, but also at **false (ghost) intersections**, creating matching ambiguity. Adding a **third camera ($O_3$)** introduces an extra geometric constraint that eliminates this two-view ambiguity.',
      structuredPoints: [
        {
          heading: '1. Source of Ambiguity in Two-View Stereo ($O_1$ and $O_2$)',
          bullets: [
            'Consider two cameras ($O_1$ and $O_2$) viewing four 3D points $A, B, C, D$, producing image features $a_1, b_1, c_1, d_1$ and $a_2, b_2, c_2, d_2$.',
            'When back-projecting rays from $O_1$ and $O_2$, the rays intersect at the 4 true 3D points ($A, B, C, D$), **plus 6 false intersections** (marked as gray discs $1$–$6$ in Slide 38).',
            '**Example:** Matching $b_1$ in the left image with $a_2$ in the right image produces a false hypothetical 3D reconstruction (disc $1$) that does not correspond to any real-world point.',
          ],
        },
        {
          heading: '2. Disambiguation with a Third Camera ($O_3$)',
          bullets: [
            '**Triple-Ray Consistency:** Introducing a central third camera $O_3$ (with projections $a_3, b_3, c_3, d_3$) enforces that every true 3D point must lie on the intersection of rays from **all three cameras**. None of the rays from $O_3$ pass through any of the 6 false gray discs.',
            '**Verification by Reprojection:** Any hypothetical 3D point reconstructed from a candidate pair in cameras $O_1$ and $O_2$ is **reprojected into the third image**.',
            '**Rejecting False Matches:** When hypothetical point $1$ (from mismatched pair $b_1$ and $a_2$) is projected through $O_3$ onto the third image plane, it lands between $b_3$ and $a_3$ where **no feature point exists** — immediately proving the match $(b_1, a_2)$ is wrong.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m3-q13',
        title: 'Trinocular Stereo Disambiguation with Third Camera O₃ (Slide 38)',
        type: 'three-camera-disambiguation',
        caption: 'Rays from O₁ and O₂ create 6 false ghost intersections (1–6); reprojecting ghost 1 through third camera O₃ lands on an empty gap between a₃ and b₃, rejecting the false match.',
      },
    },
    {
      id: 'm3-q14',
      number: 14,
      question: "Define weak calibration. Write the epipolar constraint pᵀFp' = 0.",
      slideRef: 'Slides 46–49',
      linkedSectionId: 'm3-weak-calibration',
      directAnswerIntro:
        '**Weak calibration** refers to a scenario where a camera or imaging system\'s parameters (such as position, orientation, and internal settings like focal length) are only **partially known or estimated with limited precision**, so a full calibrated camera model is unavailable (for example, knowing approximate field of view without exact focal length, or assuming a camera is level without exact orientation).',
      structuredPoints: [
        {
          heading: '1. The Epipolar Constraint & Fundamental Matrix F',
          paragraph:
            'In two-view weak calibration, corresponding homogeneous image points $\\boldsymbol{p} = [u, v, 1]^T$ (first view) and $\\boldsymbol{p}\' = [u\', v\', 1]^T$ (second view) are related by the $3 \\times 3$ **fundamental matrix** $\\mathcal{F}$ through the epipolar constraint:',
          latex: String.raw`\boldsymbol{p}^T \mathcal{F} \boldsymbol{p}' = \begin{bmatrix} u & v & 1 \end{bmatrix} \begin{pmatrix} F_{11} & F_{12} & F_{13} \\ F_{21} & F_{22} & F_{23} \\ F_{31} & F_{32} & F_{33} \end{pmatrix} \begin{pmatrix} u' \\ v' \\ 1 \end{pmatrix} = 0`,
          where: [
            '$\\mathcal{F}$ ($F$): The $3 \\times 3$ **fundamental matrix** relating two views of a 3D scene.',
            '$\\boldsymbol{p} = [u, v, 1]^T$ and $\\boldsymbol{p}\' = [u\', v\', 1]^T$: Homogeneous coordinates of corresponding image points.',
            '**Geometric Meaning:** Ensures that each point lies on the epipolar line induced by its corresponding point in the other view.',
          ],
        },
        {
          heading: '2. Estimating F from n Point Correspondences (Slides 47–49)',
          paragraph:
            'Stacking $n$ point correspondences $(x_i, y_i) \\leftrightarrow (x\'_i, y\'_i)$ gives the $n \\times 9$ design matrix $\\mathcal{U}$ and vectorized matrix $\\boldsymbol{f}$:',
          latex: String.raw`\mathcal{U} = \begin{pmatrix} x_1 x'_1 & x_1 y'_1 & x_1 & y_1 x'_1 & y_1 y'_1 & y_1 & x'_1 & y'_1 & 1 \\ \vdots & \vdots & \vdots & \vdots & \vdots & \vdots & \vdots & \vdots & \vdots \\ x_n x'_n & x_n y'_n & x_n & y_n x'_n & y_n y'_n & y_n & x'_n & y'_n & 1 \end{pmatrix}, \quad \boldsymbol{f} = \begin{pmatrix} F_{11} \\ F_{12} \\ \vdots \\ F_{33} \end{pmatrix}`,
        },
        {
          heading: '3. Algebraic Error & Symmetric Epipolar Distance',
          latex: String.raw`E = \frac{1}{n}\|\mathcal{U}\boldsymbol{f}\|^2 = \frac{1}{n}\sum_{i=1}^n (\boldsymbol{p}_i^T \mathcal{F}\boldsymbol{p}'_i)^2 \qquad \text{and} \qquad \frac{1}{n}\sum_{i=1}^n \left[ d^2(\boldsymbol{p}_i, \mathcal{F}\boldsymbol{p}'_i) + d^2(\boldsymbol{p}'_i, \mathcal{F}^T\boldsymbol{p}_i) \right]`,
          bullets: [
            'Minimizing $E$ estimates $\\mathcal{F}$ via linear least squares (average squared epipolar constraint error).',
            'The **symmetric epipolar distance** refines $\\mathcal{F}$ by measuring the geometric distance from each point to its corresponding epipolar line in both images.',
          ],
        },
      ],
    },
    {
      id: 'm3-q15',
      number: 15,
      question: 'Explain the Tomasi-Kanade factorization algorithm for affine shape from motion.',
      slideRef: 'Slides 65–68',
      linkedSectionId: 'm3-tomasi-kanade',
      directAnswerIntro:
        'The **Tomasi–Kanade factorization algorithm** reconstructs both the **3D scene structure** ($n$ 3D points) and **camera motion** ($m$ camera views) simultaneously from 2D tracked point positions across multiple images under the **affine (weak-perspective) camera model** using Singular Value Decomposition (SVD).',
      structuredPoints: [
        {
          heading: '1. Problem Formulation & Centering (Slides 65–66)',
          bullets: [
            'Under the affine camera model, the 2D projection of 3D point $\\boldsymbol{P}_j$ in view $i$ is $\\boldsymbol{p}_{ij} = \\mathcal{A}_i \\boldsymbol{P}_j + \\boldsymbol{b}_i$.',
            'Choosing reference centroid $\\boldsymbol{P}_0 = \\mathbf{0}$ as the 3D world origin and each image\'s center of mass $\\boldsymbol{p}_{i0} = \\mathbf{0}$ as the 2D image origin eliminates the translation terms $\\boldsymbol{b}_i$, giving the purely linear model $\\boldsymbol{p}_{ij} = \\mathcal{A}_i \\boldsymbol{P}_j$.',
            'Stacking all $m$ views and $n$ tracked points forms the $2m \\times n$ **measurement matrix** $\\mathcal{D}$:',
          ],
          latex: String.raw`\mathcal{D} = \mathcal{A}\mathcal{P}, \qquad E = \sum_{i,j} \|\boldsymbol{p}_{ij} - \mathcal{A}_i \boldsymbol{P}_j\|^2 = \|\mathcal{D} - \mathcal{A}\mathcal{P}\|_F^2`,
          where: [
            '$\\mathcal{D}$ ($2m \\times n$): Measurement matrix containing centered 2D point coordinates across all $m$ images.',
            '$\\mathcal{A}$ ($2m \\times 3$): Stacked affine camera motion matrices $\\mathcal{A}_1, \\dots, \\mathcal{A}_m$.',
            '$\\mathcal{P}$ ($3 \\times n$): 3D structure matrix containing all $n$ 3D scene points $\\boldsymbol{P}_1, \\dots, \\boldsymbol{P}_n$.',
          ],
        },
        {
          heading: '2. Exact 3-Step Tomasi–Kanade Factorization Algorithm (Slides 67–68)',
          algorithm: {
            title: 'Tomasi–Kanade Factorization Algorithm for Affine Shape from Motion',
            steps: [
              'Compute the Singular Value Decomposition (SVD) of the 2m × n measurement matrix: D = U W Vᵀ (where U encodes motion information, W = Σ is diagonal singular values, and Vᵀ encodes 3D structure information).',
              'Extract the top 3 components (since affine motion and 3D structure have rank 3): form U₃ (first 3 columns of U), V₃ (first 3 columns of V), and W₃ (top-left 3 × 3 submatrix of W).',
              'Compute the affine camera motion estimate A₀ = U₃ √W₃ (size 2m × 3) and the 3D scene structure estimate P₀ = √W₃ V₃ᵀ (size 3 × n).',
            ],
          },
        },
        {
          heading: '3. Factorization Output Equations',
          latex: String.raw`\mathcal{D} = \mathcal{U}\mathcal{W}\mathcal{V}^T \;\Longrightarrow\; \mathcal{A}_0 = \mathcal{U}_3 \sqrt{\mathcal{W}_3}, \qquad \mathcal{P}_0 = \sqrt{\mathcal{W}_3}\,\mathcal{V}_3^T`,
          bullets: [
            '$\\mathcal{A}_0$ ($2m \\times 3$) estimates the **camera motion** across all $m$ frames.',
            '$\\mathcal{P}_0$ ($3 \\times n$) estimates the **3D coordinates (structure)** of all $n$ scene points in a single linear rank-3 factorization step minimizing the Frobenius norm error $E = \\|\\mathcal{D} - \\mathcal{A}\\mathcal{P}\\|_F^2$.',
          ],
        },
      ],
    },
  ],
};
