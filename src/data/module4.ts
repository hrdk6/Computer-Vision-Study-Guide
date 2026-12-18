import type { ModuleData } from '../types';

export const module4Data: ModuleData = {
  id: 4,
  code: 'Module 4',
  title: 'Mid-level Vision: Segmentation by Clustering, Grouping, Model Fitting & Tracking',
  shortTitle: 'Mid-level Vision',
  syllabusRefs: 'T2: Chap 9 (9.1–9.4), Chap 10 (10.1–10.7), Chap 11 (11.1–11.3)',
  syllabusSummary:
    'Mid-level Vision: Segmentation by Clustering, Grouping and Model fitting, Tracking.',
  contactHours: '08 Contact Hours',
  slideCount: 91,
  labId: 'module4',
  labTitle: 'Module 4 Interactive 3D Clustering & Model Fitting Lab',
  labSubtitle:
    'Mean Shift density modes, K-Means 3D pixel clusters, 3D Hough accumulator votes, and RANSAC vs Least Squares outlier handling',

  sections: [
    {
      id: 'm4-seg-clustering',
      title: '1. Segmentation by Clustering',
      slideRef: 'Slides 1–6',
      summary:
        'Mid-level vision organizes raw pixels into meaningful regions, structures, and assemblies. Clustering provides an unsupervised way to partition an image into segments based on visual features.',
      points: [
        '**Clustering:** A machine learning technique that groups similar data points into clusters or categories based on their characteristics. It is an **unsupervised learning method** — it does not require labeled data and instead identifies patterns or structures directly from the data.',
        '**Segmentation:** Partitioning an image into distinct regions where each region corresponds to a specific object or part of an object, simplifying or transforming the image into something more meaningful and easier to analyze.',
        '**Segmentation in Clustering:** Dividing an image into meaningful parts or regions based on visual features such as **color, texture, intensity, or other attributes** to identify objects, boundaries, or regions of interest.',
        '**Cluster-to-Segment Correspondence:** Clustering groups similar pixels or regions based on chosen features so that **each cluster represents a segment** in the image.',
        '**Visual Examples in Slides:** (1) Unlabeled 2D scatter points automatically separated into three color-coded clusters; (2) Street-scene semantic segmentation partitioning pixels into classes such as Road, Sidewalk, Building, Vegetation, Sky, Person, Car, Truck, and Bus; (3) Split-screen landscape segmented into distinct color clusters.',
        '**Perceptual Assemblies (Slide 6):** Even in flat 2D patterns made of blobs (circles, dots, squares), the **arrangement and spacing** of the blobs organize them into textured surfaces that appear to bulge outward in 3D.',
      ],
      examTip:
        'Always mention that clustering is **unsupervised** (no labeled training data required), list the pixel visual features (**color, texture, intensity**), and state clearly that **each cluster corresponds to an image segment**.',
    },

    {
      id: 'm4-gestalt-grouping',
      title: '2. Human Vision: Grouping, Gestalt Principles & Occlusion',
      slideRef: 'Slides 7–17',
      summary:
        'The Gestalt movement explains how human vision perceives unified wholes from spatial relationships among parts. Computer vision applies these grouping cues to image segmentation, object detection, and scene understanding.',
      points: [
        '**Gestalt Movement:** A psychological and philosophical approach originating in Germany in the early 20th century ("Gestalt" means "form" or "shape"). It emphasizes that humans perceive objects, patterns, and experiences as **unified wholes** rather than as collections of isolated parts ("gestaltqualität" — properties of the relationships forming the whole).',
        '**Müller-Lyer Illusion (Slides 7–8):** Two parallel horizontal line segments of identical length appear different — the line with outward-facing arrowheads looks longer than the line with inward-facing arrowheads. The brain interprets the whole figure and judges size from context and arrow-line relationships rather than separate segment lengths.',
        '**Figure-Ground Segmentation & Ambiguity (Slide 9):** One view of segmentation is deciding which image component forms the **figure** (object of focus) and which forms the **ground** (background). In the slide example (nested frames enclosing a solid black rectangle with a centered white circle), two interpretations arise: (1) **Figure:** the black rectangle with a white circle inside is the object; (2) **Ground:** the white circle is a "hole" revealing the white background behind the black rectangle.',
        '**Occlusion as a Grouping Cue (Slides 14–15):** Occlusion is the blocking or obstruction of parts of an object by overlapping elements. When black curved fragments are overlaid with gray occluders (rather than white), occluded digits become clearly perceivable as continuous shapes; similarly, partial geometric tokens (wedges, notched squares) induce perception of complete occluding triangles or circles whose boundaries lack contrast with the background.',
        '**Real-Life Grouping Disambiguation — U.C. Berkeley Elevator (Slides 16–17):** Originally, equal gaps separated floor numbers (`1–7`) from circular push-buttons on both left and right, making the **proximity cue ambiguous**. Filling the gap with solid connecting bars/lines between each number and its button **disambiguated the proximity cue** and removed the confusion.',
      ],
      table: {
        title: 'All 9 Gestalt Principles of Grouping (Slides 10–13)',
        headers: ['Gestalt Principle', 'Grouping Rule', 'Example from Slides'],
        rows: [
          [
            '**1. Proximity**',
            'Tokens that are nearby / close to each other tend to be grouped together.',
            'A cluster of dots close together; 6 circles arranged into 3 close pairs; U.C. Berkeley elevator buttons.',
          ],
          [
            '**2. Similarity**',
            'Similar tokens (same shape, color, fill, orientation, or size) are grouped together.',
            'All blue circles among blue circles and red squares; hollow vs. solid circles; horizontal vs. vertical ellipses.',
          ],
          [
            '**3. Common Fate**',
            'Tokens moving coherently in the same direction are seen as one group.',
            'A flock of birds flying together; circles sharing matching directional motion arrows.',
          ],
          [
            '**4. Common Region**',
            'Tokens lying inside the same closed boundary (box, circle, oval) are grouped together.',
            'Objects inside a circle; ovals enclosing adjacent circles (even overriding proximity cues).',
          ],
          [
            '**5. Parallelism**',
            'Parallel lines, curves, or tokens are naturally grouped together.',
            'Two parallel lines; pairs of parallel wavy vertical curves.',
          ],
          [
            '**6. Closure**',
            'Tokens or curves that tend to form closed shapes are grouped; the brain fills in gaps.',
            'A broken circle still perceived as a complete circle; smooth curves joined at ends into closed loops.',
          ],
          [
            '**7. Symmetry**',
            'Symmetrical curves or shapes are grouped as part of the same object.',
            'Two symmetrical halves of a heart; mirror-symmetric pairs of wavy vertical curves.',
          ],
          [
            '**8. Continuity**',
            'Tokens forming smooth, continuous paths (joining up nicely) are grouped rather than turning sharply.',
            'A smoothly bending line; three intersecting smooth curves perceived as continuous curves.',
          ],
          [
            '**9. Familiar Configuration**',
            'Tokens that together form a familiar recognized shape are grouped.',
            'Scattered dots arranged to form a smiley face.',
          ],
        ],
      },
      examTip:
        'In computer vision, explicitly link Gestalt principles to **image segmentation**, **object detection**, and **scene understanding**. If asked about proximity or common region, draw the 6-dot strip diagrams from Slide 12.',
    },

    {
      id: 'm4-background-subtraction',
      title: '3. Applications: Background Subtraction',
      slideRef: 'Slides 18–23',
      summary:
        'Background subtraction separates moving foreground objects from a static background in video sequences by maintaining a background model and thresholding frame differences.',
      points: [
        '**Purpose & Applications:** Distinguishes moving objects (**foreground**) from the static **background** in a video sequence. Serves as a crucial preprocessing step in **object detection**, **tracking**, and **video surveillance**.',
        '**Step 1 — Background Modeling:** Create a model of the static background using the first few frames or statistical methods (starting from an initial estimate $\\mathcal{B}^{(0)}$).',
        '**Step 2 — Foreground Detection:** Compare each new frame $\\mathcal{F}$ against the background model; pixels deviating significantly from the model are classified as foreground.',
        '**Step 3 — Post-Processing:** Apply morphological operations, filtering, or thresholding to refine detected foreground regions and remove noise and small artifacts.',
        '**Averaging & Threshold Trade-off (Slides 22–23):** In the 120-frame sequence ($80 \\times 60$ resolution) of a child playing on a patterned sofa, averaging all 120 frames causes a faint blur where the child lingered longer. Testing smaller vs. larger thresholds demonstrates that in each case there are both **excess pixels** (textured background noise) and **missing pixels** (holes on the child).',
      ],
      formulas: [
        {
          id: 'm4-bg-update',
          label: 'Background Estimate Update Equation',
          latex: String.raw`\mathcal{B}^{(n+1)} = \frac{w_a \mathcal{F} + \sum_i w_i \mathcal{B}^{(n-i)}}{w_c}`,
          where: [
            String.raw`$\mathcal{B}^{(n+1)}$: Updated background estimate for the next step`,
            String.raw`$\mathcal{F}$: Current video frame`,
            String.raw`$\mathcal{B}^{(n-i)}$: Previous background estimates (past models)`,
            String.raw`$w_a$: Weight assigned to the current frame`,
            String.raw`$w_i$: Weights assigned to previous background estimates`,
            String.raw`$w_c$: Normalizing constant (sum of all weights)`,
          ],
          examNote:
            'After updating the background model, subtract $\\mathcal{B}$ from $\\mathcal{F}$ and classify pixels where $|\\mathcal{F} - \\mathcal{B}|$ exceeds a threshold as foreground.',
        },
        {
          id: 'm4-bg-thresh',
          label: 'Foreground Detection Condition',
          latex: String.raw`|\mathcal{F} - \mathcal{B}| > T`,
          where: [
            String.raw`$|\mathcal{F} - \mathcal{B}|$: Magnitude of pixel-wise intensity difference between current frame and background estimate`,
            String.raw`$T$: Predefined detection threshold`,
          ],
        },
      ],
      algorithm: {
        title: 'Background Subtraction Algorithm (Slides 20–21)',
        steps: [
          'Form an initial background estimate B^(0).',
          'For each new frame F:',
          '  Update the background estimate: B^(n+1) = (w_a * F + sum_i w_i * B^(n-i)) / w_c for chosen weights w_a, w_i, and normalizing constant w_c.',
          '  Subtract the background estimate B from the current frame F.',
          '  Report each pixel where the magnitude of the difference |F - B| is greater than a chosen threshold.',
          'End.',
        ],
      },
      examTip:
        'Slide 18 is explicitly marked **IMPORTANT**. Write all three stages (Background Modeling, Foreground Detection, Post-Processing) together with the weighted update formula and the $|\\mathcal{F} - \\mathcal{B}|$ thresholding step.',
    },

    {
      id: 'm4-shot-boundary',
      title: '4. Shot Boundary Detection Using Interframe Differences',
      slideRef: 'Slides 24–26',
      summary:
        'Shot boundary detection segments a video into continuous camera shots by measuring dissimilarity between consecutive frames and flagging transitions above a threshold.',
      points: [
        '**Shot:** A continuous sequence of frames captured from a single camera without interruption.',
        '**Shot Boundary:** Occurs when there is a transition to a different camera view, scene, or visual content.',
        '**Workflow:** Take a video frame sequence as input, compute a dissimilarity distance between each frame and the previous frame (via pixel differences, histograms, blocks, or edges), check whether the distance exceeds a predefined threshold, and mark qualifying frames as **shot boundaries**.',
      ],
      algorithm: {
        title: 'Shot Boundary Detection Algorithm (Slides 24–25)',
        steps: [
          'Input: A sequence of frames from a video.',
          'For each frame in the image sequence:',
          '  Compute a distance (dissimilarity measure) between this frame and the previous frame.',
          '  If the computed distance is larger than a predefined threshold, classify the frame as a shot boundary.',
          'End and output all frames marked as shot boundaries.',
        ],
      },
      table: {
        title: 'Four Standard Interframe Distance Methods (Slide 26)',
        headers: ['Method', 'How Interframe Distance Is Computed'],
        rows: [
          [
            '**1. Frame Differencing**',
            'Takes pixel-by-pixel differences between each two consecutive frames and sums the squares of the differences.',
          ],
          [
            '**2. Histogram-Based**',
            'Computes color histograms for each frame and computes a distance between the two histograms.',
          ],
          [
            '**3. Block Comparison**',
            'Cuts each frame into a grid of boxes (blocks) and compares corresponding boxes across frames.',
          ],
          [
            '**4. Edge Differencing**',
            'Computes edge maps for each frame and compares these edge maps between consecutive frames.',
          ],
        ],
      },
    },

    {
      id: 'm4-interactive-matting',
      title: '5. Interactive Segmentation, GrabCut & Alpha Matting',
      slideRef: 'Slides 27–29',
      summary:
        'User-guided segmentation incorporates strokes or bounding boxes to infer foreground and background models, while matting produces continuous transparency weights for soft boundaries such as hair or fur.',
      points: [
        '**Interactive Segmentation (Slide 27):** Separates an object from its background with user guidance — drawing strokes, clicking points, or marking foreground/background areas. Commonly used in **photo editing**, **medical imaging**, and **creating datasets**.',
        '**Stroke-Based Workflow:** From user-marked foreground and background pixels, the system builds appearance models for foreground and background pixels and uses them to decide a figure–ground segmentation (shown on kitten and city-skyline examples).',
        '**GrabCut Interface (Slide 28):** The user draws a **bounding box** around the object of interest (e.g., flowers, llama). Foreground and background models are inferred by a **clustering method** to segment the object. If the segmentation is unsatisfactory, the user can additionally paint foreground and background strokes to guide the model.',
        '**Alpha Matting (Slide 29):** Extracts foreground objects with **soft edges or transparency** (hair, fur, smoke, occluding boundaries) where pixels contain an average of foreground and background values.',
        '**Real-Valued Alpha Matte** ($[0, 1]$): Instead of a binary mask, matting estimates a real-valued mask between $0$ and $1$: bright ($1$) for pure foreground, dark ($0$) for pure background, and intermediate gray values for mixed pixels (such as curly hair strands). When transferring the foreground onto a new background, gray pixels become a **weighted sum** of foreground and background using the matte value as the weight.',
      ],
    },

    {
      id: 'm4-basic-clustering',
      title: '6. Basic Clustering Methods & Dendrograms',
      slideRef: 'Slides 30–34',
      summary:
        'Hierarchical pixel clustering groups data either bottom-up by merging (agglomerative) or top-down by splitting (divisive), and represents merge distances in a dendrogram.',
      points: [
        '**Agglomerative Clustering (Clustering by Merging — Slide 30):** Bottom-up ("building up") approach. Starts with each pixel/data point as its own cluster and repeatedly merges the two clusters with the **smallest inter-cluster distance** until the clustering is satisfactory.',
        '**Divisive Clustering (Clustering by Splitting — Slide 31):** Top-down ("breaking down") approach. Starts with all pixels/data points in one single cluster and repeatedly splits the cluster yielding the two components with the **largest inter-cluster distance** until the clustering is satisfactory.',
        '**Two Major Clustering Issues (Slide 32):** (1) **What is a good inter-cluster distance?** (2) **How many clusters are there?**',
        '**Dendrogram (Slides 33–34):** A tree diagram showing how data points are grouped together based on their similarity or distance (e.g., built via **single-link clustering**, which starts with each point as a separate cluster and repeatedly merges the two closest clusters until all points form one big cluster).',
        '**Determining Number of Clusters:** Draw a horizontal line across the dendrogram at a chosen distance value; the number of branches intersected by the line gives the number of clusters (e.g., drawing a line at distance $4$ cuts the dendrogram twice, indicating $2$ clusters).',
        '**Judging Cluster Quality:** **Longer branches** before a cut indicate more distinct, well-separated clusters; **shorter branches** suggest clusters that are not very well separated.',
      ],
      table: {
        title: 'Agglomerative vs. Divisive Clustering (Slides 30–31)',
        headers: ['Aspect', 'Agglomerative Clustering (Merging)', 'Divisive Clustering (Splitting)'],
        rows: [
          ['**Direction**', 'Bottom-up ("building up")', 'Top-down ("breaking down")'],
          [
            '**Initial State**',
            'Each point/pixel starts as its own separate cluster.',
            'All points/pixels start together in one single cluster.',
          ],
          [
            '**Iterative Step**',
            'Merge the two clusters with the **smallest** inter-cluster distance.',
            'Split the cluster that yields two components with the **largest** inter-cluster distance.',
          ],
          [
            '**Termination**',
            'Stop when the clustering / number of clusters is satisfactory.',
            'Stop when the clustering / number of clusters is satisfactory.',
          ],
        ],
      },
      algorithm: {
        title: 'Agglomerative & Divisive Clustering Pseudocode (Slides 30–31)',
        steps: [
          '--- Agglomerative (Merging) ---',
          '1. Make each point a separate cluster.',
          '2. Until the clustering is satisfactory: merge the two clusters with the smallest inter-cluster distance.',
          '--- Divisive (Splitting) ---',
          '1. Construct a single cluster containing all points.',
          '2. Until the clustering is satisfactory: split the cluster that yields the two components with the largest inter-cluster distance.',
        ],
      },
      diagram: {
        id: 'm4-diag-dendrogram',
        title: 'Single-Link Clustering & Dendrogram Cut (Slides 33–34)',
        caption:
          'A horizontal line across the dendrogram at a chosen distance value cuts the tree into clusters. Long vertical branches before the cut indicate well-separated clusters.',
        type: 'clustering-dendrogram',
      },
    },

    {
      id: 'm4-mean-shift',
      title: '7. Mean Shift: Finding Local Modes & Mean Shift Clustering',
      slideRef: 'Slides 35–36, 42–46',
      summary:
        'Mean Shift models data density with a kernel bump function and iteratively shifts each point uphill to the nearest local density maximum (mode), clustering points without specifying the number of clusters in advance.',
      points: [
        '**Core Concept (Slide 43):** Finds dense areas (local modes) of data points by repeatedly moving each point toward the weighted mean of nearby points within a window defined by bandwidth $h$. Points converging to the same dense region form a cluster.',
        '**Key Advantage & Limitation (Slide 43):** You **do not need to know the number of clusters in advance**, but the algorithm can be **slow for large datasets**.',
        '**Spatial and Appearance Bandwidths** $(h_s, h_r)$ **(Slide 42):** $h_s$ controls neighborhood size in image space (spatial bandwidth) and $h_r$ controls pixel intensity/color similarity (appearance or range bandwidth).',
        '**Bandwidth Effect (Mandrill Example, Slide 42):** **Smaller** $h_s, h_r$ (e.g., $(8, 8)$) captures fine details and creates more clusters; **larger** $h_s, h_r$ (e.g., $(8, 16)$ or $(16, 8)$) smoothens details and creates fewer, broader segments.',
        '**Clustering Modes (Slides 45–46):** After running Mean Shift from every data point $\\boldsymbol{x}_i$ to obtain converged modes $\\boldsymbol{y}_i$, group close modes using **agglomerative clustering with group average distance** (stopping when average distance exceeds a small threshold), then assign each $\\boldsymbol{x}_i$ to its mode\'s cluster.',
      ],
      formulas: [
        {
          id: 'm4-kde-kernel',
          label: 'Bump Function & Kernel Density Estimate (Slide 35, Eq. 9.1)',
          latex: String.raw`K(\boldsymbol{x}; h) = \frac{(2\pi)^{-d/2}}{h^d}\exp\!\left(-\frac{1}{2}\frac{\|\boldsymbol{x}\|^2}{h}\right), \qquad f(\boldsymbol{x}) = \frac{1}{n}\sum_{i=1}^{n} K(\boldsymbol{x}_i - \boldsymbol{x}; h) = C\sum_{i=1}^{n} k\!\left(\left\|\frac{\boldsymbol{x}-\boldsymbol{x}_i}{h}\right\|^2\right)`,
          where: [
            String.raw`$h > 0$: Positive scale parameter (bandwidth) controlling neighborhood size`,
            String.raw`$d$: Dimension of data vectors $\boldsymbol{x}_i$; $n$: number of data points`,
            String.raw`$k(u) = \exp\!\left(-\frac{1}{2}u\right)$: Kernel profile`,
            String.raw`$C = \frac{(2\pi)^{-d/2}}{n h^d}$: Normalization constant`,
          ],
          examNote:
            'Slide 35 literally prints $h$ in the denominator inside $\\exp$ for $K(\\boldsymbol{x}; h)$ and $\\left\\|(\\boldsymbol{x}-\\boldsymbol{x}_i)/h\\right\\|^2$ in Eq. 9.1.',
        },
        {
          id: 'm4-ms-gradient',
          label: 'Zero-Gradient Condition at Local Mode (Slide 36)',
          latex: String.raw`\begin{aligned}
\nabla f(\boldsymbol{x})\big|_{\boldsymbol{x}=\boldsymbol{y}} &= 0 = C \sum_i \nabla k\!\left(\left\|\frac{\boldsymbol{x}_i - \boldsymbol{y}}{h}\right\|^2\right) \\
&= C\frac{2}{h}\sum_i [\boldsymbol{x}_i - \boldsymbol{y}]\,g\!\left(\left\|\frac{\boldsymbol{x}_i - \boldsymbol{y}}{h}\right\|^2\right) \\
&= C\frac{2}{h}\left[\frac{\sum_i \boldsymbol{x}_i\, g\!\left(\left\|\frac{\boldsymbol{x}_i - \boldsymbol{y}}{h}\right\|^2\right)}{\sum_i g\!\left(\left\|\frac{\boldsymbol{x}_i - \boldsymbol{y}}{h}\right\|^2\right)} - \boldsymbol{y}\right]\!\left[\sum_i g\!\left(\left\|\frac{\boldsymbol{x}_i - \boldsymbol{y}}{h}\right\|^2\right)\right]
\end{aligned}`,
          where: [
            String.raw`$g$: Derivative of the kernel profile $k$ (commonly Gaussian)`,
            String.raw`Since $\sum_i g(\cdot) \neq 0$, the local maximum occurs when the bracketed mean-shift difference equals $0$`,
          ],
        },
        {
          id: 'm4-ms-update',
          label: 'Mean Shift Iterative Update Equation (Slides 36, 44)',
          latex: String.raw`\boldsymbol{y}^{(j+1)} = \frac{\sum_i \boldsymbol{x}_i\, g\!\left(\left\|\frac{\boldsymbol{x}_i - \boldsymbol{y}^{(j)}}{h}\right\|^2\right)}{\sum_i g\!\left(\left\|\frac{\boldsymbol{x}_i - \boldsymbol{y}^{(j)}}{h}\right\|^2\right)}`,
          where: [
            String.raw`$\boldsymbol{x}_i$: The $i$-th data point in the dataset`,
            String.raw`$\boldsymbol{y}^{(j)}$: Current estimate of the mode (cluster center) at iteration $j$`,
            String.raw`$\boldsymbol{y}^{(j+1)}$: Updated estimate of the mode at iteration $j+1$`,
            String.raw`$h$: Bandwidth (scaling constant) controlling neighborhood size`,
            String.raw`$g$: Derivative of the kernel profile function (commonly a Gaussian kernel)`,
          ],
        },
        {
          id: 'm4-ms-joint-kernel',
          label: 'Joint Spatial–Range Kernel for Image Segmentation (Slide 45)',
          latex: String.raw`K(\boldsymbol{x}; h_s, h_r) = \left[\frac{(2\pi)^{-d_s/2}}{h_s^{d_s}}\,k\!\left(\frac{\boldsymbol{x}^s}{h_s}\right)\right]\left[\frac{(2\pi)^{-d_r/2}}{h_r^{d_r}}\,k\!\left(\frac{\boldsymbol{x}^r}{h_r}\right)\right]`,
          where: [
            String.raw`$\boldsymbol{x}^s, d_s, h_s$: Spatial coordinates, spatial dimension, and spatial bandwidth`,
            String.raw`$\boldsymbol{x}^r, d_r, h_r$: Appearance (range) features, range dimension, and range bandwidth`,
          ],
        },
      ],
      algorithm: {
        title: 'Finding a Mode (Alg. 9.5) & Mean Shift Clustering (Slides 44–46)',
        steps: [
          '--- Finding a Mode with Mean Shift (Algorithm 9.5) ---',
          'Start with mode estimate y^(0), n data vectors x_i of dimension d, bandwidth h, and kernel profile derivative g.',
          'Repeat until the update ||y^(j+1) - y^(j)|| is tiny:',
          '  Compute y^(j+1) = [ sum_i x_i * g( ||(x_i - y^(j))/h||^2 ) ] / [ sum_i g( ||(x_i - y^(j))/h||^2 ) ].',
          '--- Mean Shift Clustering ---',
          'For each data point x_i: run Algorithm 9.5 starting from y^(0) = x_i and record its converged mode as y_i.',
          'Cluster the modes y_i into small tight clusters (e.g., agglomerative clustering with group average distance stopping at a small threshold).',
          'Assign each data point x_i to the cluster that its mode y_i belongs to.',
        ],
      },
      labPreset: {
        label: 'Explore Mean Shift Mode Seeking in 3D Lab',
        presetId: 'meanshift',
      },
    },

    {
      id: 'm4-watershed-kmeans',
      title: '8. Watershed Algorithm & K-Means Image Segmentation',
      slideRef: 'Slides 38–41',
      summary:
        'The Watershed algorithm segments an image by simulating water flooding over its topographical gradient surface, while K-Means partitions pixels into K intensity/feature clusters via iterative centroid updates.',
      points: [
        String.raw`**Watershed Algorithm** ($\|\nabla I\|$, **Slides 38–39**): Treats an image as a topographical landscape with hills and valleys to divide it into regions based on where water flows.`,
        '**Watershed Step 1 — Image as a Landscape:** Each pixel\'s intensity value represents its elevation.',
        '**Watershed Step 2 — Identifying Peaks and Valleys:** Identify local maxima (peaks) and local minima (valleys) in the landscape.',
        '**Watershed Step 3 — Flooding the Valleys:** Starting from the lowest points, gradually raise the water level to flood the valleys.',
        '**Watershed Step 4 — Watershed Lines:** Wherever water rising from different valleys would merge, form **watershed lines** that partition the image into distinct regions (as illustrated on the dessert image, fine gradient detail can yield many small catchment basins).',
        '**K-Means Clustering (Slides 40–41):** An **unsupervised machine learning algorithm** that partitions a dataset into $K$ **distinct clusters**, **minimizing variance within clusters** and **maximizing variance between clusters**.',
        '**K-Means Iterative Process:** Alternates between (1) assigning each data point/pixel to the closest of the $K$ centroids based on distance, and (2) updating each centroid to the mean of all points assigned to that cluster.',
        '**K-Means for Image Segmentation (Mixed Vegetables Example):** Replacing each pixel with the mean value of its cluster acts like **adaptive requantization** — fewer clusters yield coarser quantization, while individual clusters isolate components such as the light background, bright bell-pepper outlines, dark chili peppers, and textured cabbage/lettuce.',
      ],
      algorithm: {
        title: 'K-Means Image Segmentation Steps (Slides 40–41)',
        steps: [
          'Choose the number of clusters K and initialize K cluster centroids.',
          'Assignment Step: Assign every pixel (data point) to the nearest of the K cluster centroids based on distance.',
          'Update Step: Recompute each cluster centroid as the mean of all pixels assigned to that cluster.',
          'Repeat the assignment and update steps until convergence (assignments stabilize).',
          'Segment Output: Replace each pixel with its cluster label or cluster mean value (adaptive requantization).',
        ],
      },
      labPreset: {
        label: 'Explore K-Means 3D Clustering in Lab',
        presetId: 'kmeans',
      },
    },

    {
      id: 'm4-graph-segmentation',
      title: '9. Graph-Based Segmentation, Graph Cuts & Normalized Cuts',
      slideRef: 'Slides 37, 47–52',
      summary:
        'Representing pixels as graph vertices and pairwise affinities as weighted edges enables agglomerative graph merging, S–D foreground/background min-cut energy minimization, and Normalized Cuts.',
      points: [
        '**Network Flow & Cuts (Slide 37):** In a directed flow graph, all flow arriving at a vertex leaves it (**Kirchoff\'s law**). The dual problem decomposes vertices into disjoint sets $\\mathcal{S}$ ($s \\in \\mathcal{S}$) and $\\mathcal{T}$ ($t \\in \\mathcal{T}$) — a **cut** whose value is the sum of capacities $c(e)$ of edges crossing from $\\mathcal{S}$ to $\\mathcal{T}$.',
        '**Agglomerative Clustering with a Graph (Slides 47–48):** Start with each pixel as an individual cluster ("island"), sort edges from strongest to weakest weight, and traverse edges in order: if an edge connects two different clusters $\\mathcal{C}_l, \\mathcal{C}_m$ whose difference satisfies $\\text{diff}(\\mathcal{C}_l, \\mathcal{C}_m) \\le \\text{MInt}(\\mathcal{C}_l, \\mathcal{C}_m)$, merge them; otherwise skip.',
        String.raw`**Divisive Clustering with a Graph / S–D Graph Cut (Slides 49–50):** Formulates foreground/background segmentation as minimizing energy $E^*(\delta)$ subject to $\delta_k = 1$ for marked foreground $k \in \mathcal{F}$ and $\delta_k = 0$ for marked background $k \in \mathcal{B}$ (as stated on Slide 49). Every pixel node connects to source $S$ and sink $D$, and neighboring pixels connect with weight $B(\boldsymbol{p}_i, \boldsymbol{p}_j)$.`,
        '**Cut Property (Slide 50):** In an optimal $S$–$D$ cut, each pixel stays linked to **either** $S$ (foreground) **or** $D$ (background), never both (otherwise $S$ and $D$ remain connected) and never neither (otherwise restoring one edge produces a better cut value).',
        '**Combining Pixel Affinities (Slide 51):** Exponential affinity functions have the attractive property that location, intensity, color, and texture affinities can be combined simply by **multiplying** them.',
        '**Normalized Cuts (Slide 52):** Normalizes the cut cost between partitions $A$ and $B$ by total edge associations $\\text{assoc}(A, V)$ and $\\text{assoc}(B, V)$ (demonstrated on tiger-in-water and balustrade images using intensity and texture affinities from Table 9.1).',
      ],
      formulas: [
        {
          id: 'm4-kirchoff-cut',
          label: 'Flow Conservation (Kirchoff\'s Law), Flow Value & Cut Value (Slide 37)',
          latex: String.raw`\sum_{e \text{ arriving at } v} f(e) - \sum_{e \text{ leaving from } v} f(e) = 0, \qquad \text{Flow} = \sum_{e \text{ arriving at } t} f(e), \qquad \text{Cut} = \sum_{e \in \mathcal{W}} c(e)`,
          where: [
            String.raw`$f(e)$: Flow on directed edge $e$; $t$: sink vertex`,
            String.raw`$\mathcal{W} \in E$: Set of directed edges from $\mathcal{S}$ to $\mathcal{T}$ (with $s \in \mathcal{S}$, $t \in \mathcal{T}$)`,
            String.raw`$c(e)$: Capacity/weight of edge $e$`,
          ],
        },
        {
          id: 'm4-graph-cut-energy',
          label: 'Divisive Graph Cut Energy Function (Slide 49)',
          latex: String.raw`E^*(\delta) = \sum_{i \in \mathcal{I}} \left[d_f(\boldsymbol{p}_i)\frac{1}{2}(1 + \delta_i) + d_b(\boldsymbol{p}_i)\frac{1}{2}(1 - \delta_i)\right] + \sum_{i \in \mathcal{I}} \sum_{j \in \mathcal{N}(i)} B(\boldsymbol{p}_i, \boldsymbol{p}_j)\left(\frac{1}{2}\right)(1 - \delta_i \delta_j)`,
          where: [
            String.raw`$\mathcal{I}$: Set of image pixels; $\mathcal{N}(i)$: neighbors of pixel $i$`,
            String.raw`$d_f(\boldsymbol{p}_i), d_b(\boldsymbol{p}_i)$: Foreground and background unary data costs for pixel $\boldsymbol{p}_i$`,
            String.raw`$B(\boldsymbol{p}_i, \boldsymbol{p}_j)$: Boundary/pairwise edge weight between neighboring pixels $i$ and $j$`,
            String.raw`Minimized subject to $\delta_k = 1$ for $k \in \mathcal{F}$ and $\delta_k = 0$ for $k \in \mathcal{B}$ (verbatim from Slide 49)`,
          ],
        },
        {
          id: 'm4-normalized-cuts',
          label: 'Normalized Cuts Criterion (Slide 52)',
          latex: String.raw`\frac{cut(A, B)}{assoc(A, V)} + \frac{cut(A, B)}{assoc(B, V)}`,
          where: [
            String.raw`$cut(A, B)$: Sum of edge weights cut between vertex subsets $A$ and $B$`,
            String.raw`$assoc(A, V), assoc(B, V)$: Total connection weights from $A$ (or $B$) to all vertices $V$ in the graph`,
          ],
        },
      ],
      algorithm: {
        title: 'Agglomerative Clustering with a Graph (Slides 47–48)',
        steps: [
          'Start with a set of clusters C_i, one cluster per pixel.',
          'Sort all graph edges by weight w(e_1) >= w(e_2) >= ... >= w(e_r) (strongest to weakest connection; slide literally writes "non-decreasing").',
          'For i = 1 to r:',
          '  If edge e_i lies inside a single cluster: do nothing.',
          '  Else (one endpoint is in C_l and the other is in C_m):',
          '    If diff(C_l, C_m) <= MInt(C_l, C_m), merge C_l and C_m into a single cluster.',
          'Report the remaining set of clusters.',
        ],
      },
      table: {
        title: 'Graph Cut Edge Weights (Slide 50) & Pixel Affinity Functions (Table 9.1, Slide 51)',
        headers: ['Category / Edge', 'Weight or Affinity Formula', 'Condition / Notes'],
        rows: [
          [
            '**Graph Cut** $(i, j)$',
            String.raw`$B(\boldsymbol{p}_i, \boldsymbol{p}_j)$`,
            '$i, j$ are neighboring pixels',
          ],
          [
            String.raw`**Graph Cut** $(S \to i)$`,
            String.raw`$K$ / $0$ / $d_f(i)$`,
            String.raw`$p \in \mathcal{F}$ / $p \in \mathcal{B}$ / otherwise`,
          ],
          [
            String.raw`**Graph Cut** $(i \to D)$`,
            String.raw`$K$ / $0$ / $d_b(i)$`,
            String.raw`$p \in \mathcal{B}$ / $p \in \mathcal{F}$ / otherwise`,
          ],
          [
            '**Affinity: Distance**',
            String.raw`$\exp\!\left\{-\left((\boldsymbol{x}-\boldsymbol{y})^t(\boldsymbol{x}-\boldsymbol{y}) / 2\sigma_d^2\right)\right\}$`,
            'Spatial proximity between pixel locations',
          ],
          [
            '**Affinity: Intensity**',
            String.raw`$\exp\!\left\{-\left((I(\boldsymbol{x})-I(\boldsymbol{y}))^t(I(\boldsymbol{x})-I(\boldsymbol{y})) / 2\sigma_I^2\right)\right\}$`,
            String.raw`$I(\boldsymbol{x})$ is pixel intensity at $\boldsymbol{x}$`,
          ],
          [
            '**Affinity: Color**',
            String.raw`$\exp\!\left\{-\left(\text{dist}(\boldsymbol{c}(\boldsymbol{x}), \boldsymbol{c}(\boldsymbol{y}))^2 / 2\sigma_c^2\right)\right\}$`,
            String.raw`$\boldsymbol{c}(\boldsymbol{x})$ is pixel color at $\boldsymbol{x}$`,
          ],
          [
            '**Affinity: Texture**',
            String.raw`$\exp\!\left\{-\left((\boldsymbol{f}(\boldsymbol{x})-\boldsymbol{f}(\boldsymbol{y}))^t(\boldsymbol{f}(\boldsymbol{x})-\boldsymbol{f}(\boldsymbol{y})) / 2\sigma_I^2\right)\right\}$`,
            String.raw`$\boldsymbol{f}(\boldsymbol{x})$ is filter output vector (slide prints $2\sigma_I^2$)`,
          ],
        ],
      },
    },

    {
      id: 'm4-hough-transform',
      title: '10. Grouping & Model Fitting: The Hough Transform',
      slideRef: 'Slides 53–57',
      summary:
        'Model fitting finds mathematical descriptions of geometric structures. The Hough Transform uses a parameter-space voting array to detect lines, circles, and ellipses even under noise or partial occlusion.',
      points: [
        '**Overview of Fitting Techniques (Slide 54):** Fitting models shapes, detects objects, tracks motion, and matches features via three primary paradigms: (1) **Least Squares Fitting** (minimizes sum of squared distances, e.g., $y = mx + c$); (2) **RANSAC** (iterative random subset consensus for noisy data with outliers); (3) **Hough Transform** (voting in parameter space such as $(r, \\theta)$).',
        '**Hough Transform Concept (Slide 55):** Detects simple geometric shapes (lines, circles, ellipses) even if incomplete, noisy, or obscured. Maps each point-like token in image space to a **curve of all possible lines** (or parametric curves) passing through that point in parameter space.',
        '**Accumulator Array Voting (Slide 55):** Parameter space is quantized into an accumulator array whose gray level / count records votes. For **clean collinear points**, sinusoidal curves intersect sharply at a single bright peak. For **slightly noisy points**, the curves intersect in a slightly spread-out bright region around the peak.',
        '**Accidental Peaks from Random Points (Slide 56):** Even purely random points with no coherent line produce dense overlapping curves and several bright spots (high false vote counts) in the accumulator array.',
        '**Issue 1 — Grid Dimension (Slide 57):** The accumulator array has **dimension 2 for lines**, but **dimension 3 for circles** in the plane (dimensionality grows with parameter count).',
        '**Issue 2 — Quantization Errors (Slide 57):** Choosing an appropriate grid size is difficult; **too coarse a grid** produces large false votes because many distinct structures fall into a single bucket.',
        '**Issue 3 — Noise (Slide 57):** The attraction of the Hough transform is that it connects widely separated tokens lying close to a structure, though noise/random tokens add spurious votes.',
      ],
      diagram: {
        id: 'm4-diag-hough',
        title: 'Hough Transform Image-to-Accumulator Duality (Slides 55–57)',
        caption:
          'Each collinear token in image space votes along a sinusoidal curve in the (θ, r) accumulator array; their shared intersection produces a bright vote peak identifying the line.',
        type: 'hough-duality',
      },
      labPreset: {
        label: 'Explore 3D Hough Accumulator Votes in Lab',
        presetId: 'hough',
      },
    },

    {
      id: 'm4-fitting-lines-curves',
      title: '11. Fitting Lines, Planes, Multiple Lines & Curved Structures',
      slideRef: 'Slides 58–66',
      summary:
        'Single lines and planes are fitted via algebraic or perpendicular-distance least squares (an eigenvalue problem). Multiple lines use incremental or K-means fitting, while curved structures require orthogonality conditions.',
      points: [
        '**2D Line & 3D Plane Representations (Slide 60):** A 2D line is written as $y = mx + c$ (slope-intercept) or $ax + by + c = 0$ (general form). A 3D plane can be written as $z = ux + vy + w$ (solved with ordinary least squares) or $ax + by + cz + d = 0$ with $a^2 + b^2 + c^2 = 1$, where squared perpendicular distance from $\\boldsymbol{x}_i = (x_i, y_i, z_i)$ is $(a x_i + b y_i + c z_i + d)^2$ (solved by the same eigenvalue formulation with small changes).',
        '**Incremental Line Fitting (Algorithm 10.1, Slide 61):** Takes connected curves of edge points in order along the curve, starts a line from the first few points, repeatedly adds subsequent points and refits while the fit remains good enough, returns the last point(s) when error becomes too large, refits, and stores the line.',
        '**K-Means Line Fitting (Algorithm 10.2, Slides 62–63):** Extends K-means to fit $k$ lines simultaneously by minimizing $\\sum_{l_i \\in \\text{lines}} \\sum_{x_j \\in \\text{data due to } i\\text{th line}} \\text{dist}(l_i, x_j)^2$ through two alternating phases: (1) allocate each point to its closest line; (2) refit the best line to each line\'s allocated points.',
        '**Fitting Curved Structures (Slide 64):** Fits non-linear geometries (circles, ellipses, parabolas, parametric curves). Unlike lines, fitting curves is hard because **more than one point on a curve can locally appear closest** to a data token (each satisfying the local right-angle test between the connecting segment and the curve tangent).',
        String.raw`**Closest Point on an Implicit Curve** $\phi(x, y) = 0$ **(Slide 65):** A closest point $(u, v)$ to data point $(d_x, d_y)$ must satisfy: (1) $\phi(u, v) = 0$ (point lies on curve) and (2) $\boldsymbol{s} = (d_x, d_y) - (u, v)$ is normal to the curve (i.e., orthogonal to tangent $\boldsymbol{T}$, so $\boldsymbol{T} \cdot \boldsymbol{s} = 0$).`,
        '**Closest Point on a Parametric Curve (Slide 66):** Using tangent vector $(\\frac{dx}{dt}(\\tau), \\frac{dy}{dt}(\\tau))$, parameter $\\tau$ must satisfy the tangent-orthogonality equation.',
      ],
      formulas: [
        {
          id: 'm4-ls-vertical',
          label: 'Single Line Vertical Least Squares (Slide 58)',
          latex: String.raw`\overline{u} = \frac{\sum u_i}{k}, \qquad \min_{a,b}\sum_i (y_i - a x_i - b)^2 \;\Longrightarrow\; \begin{pmatrix} \overline{y^2} \\ \overline{y} \end{pmatrix} = \begin{pmatrix} \overline{x^2} & \overline{x} \\ \overline{x} & 1 \end{pmatrix}\begin{pmatrix} a \\ b \end{pmatrix}`,
          where: [
            String.raw`$\overline{u}$: Sample mean over $k$ known points belonging to the line`,
          ],
          examNote:
            'Transcribed verbatim from Slide 58 (note that the slide literally prints $\\overline{y^2}$ in the top-left vector entry).',
        },
        {
          id: 'm4-ls-perp',
          label: 'Perpendicular-Distance Line Fitting & Eigenvalue Problem (Slide 59)',
          latex: String.raw`\begin{aligned}
\min \sum_i (a x_i + b y_i + c)^2 \;\; \text{s.t. } a^2 + b^2 = 1 &\;\Longrightarrow\; \begin{pmatrix} \overline{x^2} & \overline{xy} & \overline{x} \\ \overline{xy} & \overline{y^2} & \overline{y} \\ \overline{x} & \overline{y} & 1 \end{pmatrix}\begin{pmatrix} a \\ b \\ c \end{pmatrix} = \lambda\begin{pmatrix} 2a \\ 2b \\ 0 \end{pmatrix} \\
c = -a\overline{x} - b\overline{y} &\;\Longrightarrow\; \begin{pmatrix} \overline{x^2} - \overline{x}\,\overline{x} & \overline{xy} - \overline{x}\,\overline{y} \\ \overline{xy} - \overline{x}\,\overline{y} & \overline{y^2} - \overline{y}\,\overline{y} \end{pmatrix}\begin{pmatrix} a \\ b \end{pmatrix} = \mu\begin{pmatrix} a \\ b \end{pmatrix}
\end{aligned}`,
          where: [
            String.raw`Distance from $(u, v)$ to $ax + by + c = 0$ is $\operatorname{abs}(au + bv + c)$ when $a^2 + b^2 = 1$`,
            String.raw`Third equation yields $c = -a\overline{x} - b\overline{y}$, reducing the system to a $2 \times 2$ eigenvalue problem`,
          ],
        },
        {
          id: 'm4-kmeans-lines-obj',
          label: 'Multiple-Line Fitting Objective (Slide 62)',
          latex: String.raw`\sum_{l_i \in \text{lines}} \sum_{x_j \in \text{data due to } i\text{th line}} \text{dist}(l_i, x_j)^2`,
        },
        {
          id: 'm4-curve-orthogonality',
          label: 'Implicit & Parametric Curve Closest-Point Equations (Slides 65–66)',
          latex: String.raw`\begin{aligned}
\text{Implicit } \phi(u, v) = 0:\quad & \psi(u, v; d_x, d_y) = \frac{\partial \phi}{\partial y}(u, v)\{d_x - u\} - \frac{\partial \phi}{\partial x}(u, v)\{d_y - v\} = 0 \\
\text{Parametric } (x(\tau), y(\tau)):\quad & \frac{dx}{dt}(\tau)\{d_x - x(\tau)\} + \frac{dy}{dt}(\tau)\{d_y - y(\tau)\} = 0
\end{aligned}`,
          where: [
            String.raw`Normal to implicit curve at $(u, v)$ is $\left(\frac{\partial \phi}{\partial x}, \frac{\partial \phi}{\partial y}\right)$; orthogonality requires $\boldsymbol{T} \cdot \boldsymbol{s} = 0$`,
            String.raw`Tangent to parametric curve at $\tau$ is $\left(\frac{dx}{dt}(\tau), \frac{dy}{dt}(\tau)\right)$`,
          ],
        },
      ],
      algorithm: {
        title: 'Algorithm 10.1 (Incremental) & Algorithm 10.2 (K-Means Line Fitting)',
        steps: [
          '--- Algorithm 10.1: Incremental Line Fitting (Slide 61) ---',
          'Put all points on curve list in order along the curve; empty line point list and line list.',
          'Until there are too few points on the curve:',
          '  Transfer first few points on curve to line point list and fit line.',
          '  While fitted line is good enough: transfer next point on curve to line point list and refit.',
          '  Transfer last point(s) back to curve, refit line, and attach line to line list.',
          '--- Algorithm 10.2: K-Means Line Fitting (Slide 63) ---',
          'Hypothesize k lines (perhaps uniformly at random), OR hypothesize point-to-line assignments and fit lines.',
          'Until convergence: (1) Allocate each point to the closest line; (2) Refit lines to allocated points.',
        ],
      },
    },

    {
      id: 'm4-robustness-mestimators-ransac',
      title: '12. Robustness: M-Estimators & RANSAC',
      slideRef: 'Slides 67–76',
      summary:
        'Standard least squares breaks down when even a single point is corrupted. M-Estimators bound outlier influence with saturating loss functions, while RANSAC searches for clean inlier consensus subsets.',
      points: [
        '**Outlier Sensitivity of Least Squares (Slide 67):** Corrupting just a single point\'s $x$-coordinate or $y$-coordinate causes the quadratic error term $u^2$ to severely rotate or shift the least-squares fitted line away from the true cluster of inliers.',
        '**M-Estimators (Slides 68–69):** Replace squared error with a better-behaved bounded loss function $\\rho(u; \\sigma) = \\frac{u^2}{\\sigma^2 + u^2}$. Unlike the unbounded parabola $y = x^2$, $\\rho$ saturates toward $1$ as $|u| \\to \\infty$ (plotted on Slide 69 for $\\sigma^2 = 0.1, 1, 10$), reducing the influence of distant outliers.',
        '**M-Estimator Scale & Trials (Slides 70–72):** Algorithm 10.3 runs $k$ trials initialized by least squares on random $r$-point subsets, alternating parameter minimization steps with MAD scale updates $\\sigma^{(n)}$, and selects the trial with the best median residual. Weighting deemphasizes distant points, though poor scale choices can still produce bad fits (Slides 71–72).',
        '**RANSAC — Searching for Good Points (Slides 73–76):** Random Sample Consensus iteratively draws minimal random samples of $n$ points ($n = 2$ for lines, $n = 3$ for circles), fits a structure, counts points within distance threshold $t$, and refits on all close points whenever at least $d$ points agree.',
        '**RANSAC Core Decisions (Slide 76):** (1) **Telling Whether a Point Is Close** — compute point-to-line distance and compare against threshold; (2) **Number of Points That Must Agree** — count points lying within distance threshold of the line.',
      ],
      formulas: [
        {
          id: 'm4-mestimator-loss',
          label: 'M-Estimator Objective, Bounded Loss & Scale Update (Slides 68, 70)',
          latex: String.raw`\min_{\theta} \sum_i \rho\!\left(r_i(\boldsymbol{x}_i, \theta); \sigma\right), \qquad \rho(u; \sigma) = \frac{u^2}{\sigma^2 + u^2}, \qquad \sigma^{(n)} = 1.4826 \operatorname{median}_i \left|r_i^{(n)}(x_i; \theta^{(n-1)})\right|`,
          where: [
            String.raw`$r_i(\boldsymbol{x}_i, \theta)$: Residual error of data point $\boldsymbol{x}_i$ under model parameters $\theta$`,
            String.raw`$\sigma$: Scale parameter controlling where $\rho(u; \sigma)$ saturates toward $1$`,
            String.raw`Slide 68 prints the minimization criterion verbatim as $\sum_i \rho(r_i(\boldsymbol{x}_i, \theta); \sigma)\frac{\partial \rho}{\partial \theta} = 0$`,
          ],
        },
        {
          id: 'm4-ransac-samples',
          label: 'RANSAC Expected Samples, Standard Deviation & Confidence Formula (Slide 74)',
          latex: String.raw`\begin{aligned}
\mathrm{E}[k] &= w^n + 2(1 - w^n)w^n + 3(1 - w^n)^2 w^n + \dots = w^{-n} \\
SD(k) &= \frac{\sqrt{1 - w^n}}{w^n} \\
(1 - w^n)^k = z &\;\Longrightarrow\; k = \frac{\log(z)}{\log(1 - w^n)}
\end{aligned}`,
          where: [
            String.raw`$w$: Probability (fraction) that a randomly drawn point is a good point (inlier)`,
            String.raw`$n$: Smallest number of points needed to fit the model ($n = 2$ for lines, $n = 3$ for circles)`,
            String.raw`$k$: Number of random draw iterations required`,
            String.raw`$z$: Low target probability of seeing only bad samples across all $k$ draws`,
          ],
        },
      ],
      algorithm: {
        title: 'Algorithm 10.3 (M-Estimator) & Algorithm 10.4 (RANSAC) (Slides 70, 73, 75)',
        steps: [
          '--- Algorithm 10.3: M-Estimator Least-Squares Fit (Slide 70) ---',
          'For s = 1 to k: draw r distinct points uniformly at random; fit initial theta_s^0 via least squares; estimate sigma_s^0.',
          '  Until convergence (|theta_s^n - theta_s^(n-1)| is small): take minimizing step using (theta_s^(n-1), sigma_s^(n-1)) to get theta_s^n; recompute sigma_s^n.',
          'Report the best fit across all k trials using the median of residuals as criterion.',
          '--- Algorithm 10.4: RANSAC (Slides 73, 75) ---',
          'Determine: n (min points: 2 for lines, 3 for circles), k (iterations), t (closeness threshold), d (min nearby points for a good fit).',
          'Until k iterations occur:',
          '  Draw n points uniformly at random and fit the structure to those n points.',
          '  For each point outside the sample: if distance to structure < t, mark the point as close.',
          '  If d or more points are close: refit structure using all close points and add to good-fits collection.',
          'Return the best fit from the good-fits collection using fitting error as criterion.',
        ],
      },
      diagram: {
        id: 'm4-diag-ransac',
        title: 'Least Squares vs. RANSAC Outlier Rejection (Slides 67, 73)',
        caption:
          'A single outlier drags standard least squares off the true line, whereas RANSAC isolates the inlier consensus band (±t) and refits exclusively on inliers.',
        type: 'ransac-outliers',
      },
      labPreset: {
        label: 'Compare RANSAC vs Least Squares in 3D Lab',
        presetId: 'ransac',
      },
    },

    {
      id: 'm4-probabilistic-em',
      title: '13. Probabilistic Models, Missing Data, Mixture Models & EM Algorithm',
      slideRef: 'Slides 77–83',
      summary:
        'Probabilistic fitting interprets least squares as maximum likelihood under Gaussian noise. When component memberships (inlier vs. outlier, or pixel segment) are hidden, Mixture Models and the EM algorithm iteratively estimate parameters.',
      points: [
        '**Maximum Likelihood Line Fitting (Slides 77–78):** Modeling $x_i \\sim U(R)$ and $y_i \\sim N(a x_i + b, \\sigma^2)$ yields a log-likelihood whose maximization reduces to vertical least squares. Modeling perpendicular distance $\\xi_i = \\|a x_i + b y_i + c\\|$ ($a^2 + b^2 = 1$) with points uniform along the line reduces maximum likelihood to perpendicular-distance least squares.',
        '**Missing Data Problems (Slide 79):** Statistical problems where some data (such as which component generated each point or pixel) is unobserved — illustrated by (1) **Outliers and Line Fitting** (mixing line probability $\\pi$ and outlier probability $1 - \\pi$) and (2) **Image Segmentation** (mixing segment component densities with weights $\\pi_l$).',
        '**Mixture Models & Hidden Variables (Slide 80):** A **mixture model** represents subpopulations (separate components) within an overall population. **Hidden (latent) variables** $\\delta_{ij} \\in \\{0, 1\\}$ are unobserved indicators specifying whether item $i$ came from component $j$, enabling the complete log-likelihood $\\mathcal{L}_c(\\Theta)$.',
        '**EM Algorithm Overview (Slide 81):** Iterative optimization method for maximum likelihood estimation with missing/hidden variables, alternating between the **E-step** (estimate missing data / soft component weights from current parameters) and the **M-step** (update parameters by maximizing expected complete log-likelihood).',
        '**EM for Line Fitting (Slide 81):** E-step estimates which points lie on the line vs. off the line using the current line estimate; M-step refines the line parameters from that classification.',
        '**EM for Image Segmentation (Slide 81):** E-step estimates which component (object or background) each pixel belongs to using current parameters $\\theta_l$; M-step updates $\\theta_l$ and the mixing weights (proportion of pixels in each component).',
        '**Difficulties with EM (Slide 83):** EM can reject outliers when it finds the **correct local minimum** (assigning inliers probability $\\approx 1$ and the outlier probability $0$), but it can also converge to an **incorrect local minimum** yielding a poorly fitted line.',
      ],
      formulas: [
        {
          id: 'm4-ml-line',
          label: 'Probabilistic Maximum Likelihood Line Models (Slides 77–78)',
          latex: String.raw`\begin{aligned}
\mathcal{L}(a, b, \sigma) &= \sum_{i \in \text{data}} -\frac{(y_i - (a x_i + b))^2}{2\sigma^2} - \frac{1}{2}\log 2\pi\sigma^2 + K_b \\
\sum_{i \in \text{data}} \log P(\xi_i \mid \sigma) &= \sum_{i \in \text{data}} -\frac{(a x_i + b y_i + c)^2}{2\sigma^2} - \frac{1}{2}\log 2\pi\sigma^2 \quad (a^2 + b^2 = 1)
\end{aligned}`,
          where: [
            String.raw`Top: vertical-noise model $x_i \sim U(R),\; y_i \sim N(a x_i + b, \sigma^2)$`,
            String.raw`Bottom: perpendicular-noise model with $\xi_i = \|(a x_i + b y_i + c)\|$ and uniform $P(u_i, v_i \mid a, b, c)$`,
          ],
        },
        {
          id: 'm4-missing-mixture',
          label: 'Missing Data Examples & Mixture Likelihood (Slides 79–80)',
          latex: String.raw`\begin{aligned}
P(\boldsymbol{x}_i \mid a, b, c, \pi) &= P(\boldsymbol{x}_i \mid \text{line}, a, b, c)\,\pi + P(\boldsymbol{x}_i \mid \text{outlier}, a, b, c)\,(1 - \pi) \\
p(\boldsymbol{x} \mid \Theta) &= \sum_i p(\boldsymbol{x} \mid \theta_l)\,\pi_l, \qquad \mathcal{L}(\Theta) = \sum_{i \in \text{observations}} \log\!\left(\sum_{j=1}^g \pi_j\, p_j(\boldsymbol{x}_i \mid \theta_j)\right) \\
\delta_{ij} &= \begin{cases} 1 & \text{if item } i \text{ came from component } j \\ 0 & \text{otherwise} \end{cases}, \qquad \mathcal{L}_c(\Theta) = \sum_{i \in \text{observations}} \log P(\boldsymbol{x}_i, \delta_i \mid \Theta)
\end{aligned}`,
          where: [
            String.raw`$\pi_j$: Mixing weight for component $j$; $\theta_j$: parameters of component $j$; $g$: number of components`,
            String.raw`$\delta_{ij}$: Hidden (latent) indicator variable; $\mathcal{L}_c(\Theta)$: complete log-likelihood`,
          ],
        },
        {
          id: 'm4-em-steps',
          label: 'EM Algorithm E-Step Soft Weights & M-Step Objective (Slide 82)',
          latex: String.raw`\begin{aligned}
\text{E-Step:}\quad \alpha_{ij} &= P(\delta_{ij} = 1 \mid \boldsymbol{x}_i, \Theta^{(s)}) = \frac{p_j(\boldsymbol{x}_i \mid \Theta^{(s)})\,\pi_j}{\sum_l p_l(\boldsymbol{x}_i \mid \Theta^{(s)})\,\pi_l} \\
\text{M-Step:}\quad \max_{\Theta}\; Q(\Theta; \Theta^{(s)}) &= \sum_{i \in \text{observations}} \sum_{j \in \text{components}} \left[\left(\log p_l(\boldsymbol{x}_i \mid \theta_l)\,\log \pi_l\right)\alpha_{ij}\right]
\end{aligned}`,
          where: [
            String.raw`$\alpha_{ij}$: Soft weight (posterior probability that observation $i$ came from component $j$)`,
            String.raw`$\Theta^{(s)}$: Current parameter estimates at iteration $s$`,
          ],
          examNote:
            'The $Q(\\Theta; \\Theta^{(s)})$ expression is transcribed verbatim as printed on Slide 82 (with subscript $l$ and without a $+$ between the two $\\log$ terms).',
        },
      ],
      algorithm: {
        title: 'EM Algorithm for Mixture Models (Slides 81–82)',
        steps: [
          'Initialize parameter guess Theta^(0) (component parameters and mixing weights).',
          'Repeat until convergence:',
          '  E-Step (Expectation): Compute soft membership weights alpha_ij = P(delta_ij = 1 | x_i, Theta^(s)) for every observation i and component j.',
          '  M-Step (Maximization): Update Theta^(s+1) by maximizing Q(Theta; Theta^(s)) using the soft weights alpha_ij.',
          'Output converged component parameters and mixing weights (watch out for convergence to incorrect local minima).',
        ],
      },
    },

    {
      id: 'm4-tracking',
      title: '14. Tracking & Simple Tracking Strategies',
      slideRef: 'Slides 84–91',
      summary:
        'Tracking infers object motion across video frames via detection, association, and estimation. Simple strategies include Tracking by Detection (Link/Spawn/Reap/Cleanup), Tracking by Matching, and linearized patch-translation tracking.',
      points: [
        '**Tracking Definition (Slide 84):** Detecting and following objects as they move across a sequence of video frames to establish correspondence across consecutive frames — generating an inference about an object\'s motion given a sequence of images.',
        '**Three Key Components (Slide 84):** (1) **Detection:** identify objects of interest in each frame (people, vehicles, animals); (2) **Association:** match detected objects across frames to determine trajectories; (3) **Estimation:** estimate motion, position, and state from previous and current information.',
        '**Four Important Applications (Slide 84):** (1) **Motion Capture**, (2) **Recognition from Motion**, (3) **Surveillance**, and (4) **Targeting**.',
        '**Tracking by Detection Notation (Slides 86–87):** $\\mathbf{x}_k(i)$ is the $k$-th detector response in frame $i$; $t(k, i)$ is the $k$-th track in frame $i$; $*t(k, i)$ is the detector response attached to track $k$ in frame $i$ (C pointer notation). Assumes a reasonably reliable detector and a distance $d$ such that $d(*t(k, i-1), *t(k, i))$ is always small.',
        '**Tracking by Matching (Slide 88):** Matches detected objects across frames using motion and appearance similarity metrics, assigning correspondences with algorithms such as the **Hungarian algorithm** or **greedy matching**.',
        '**Tracking Translations by Matching (Slides 89–90):** Stabilizes an image box around a moving target (e.g., centering a football player across TV-resolution frames) by finding the translation vector $\\boldsymbol{h}$ that minimizes the squared patch intensity difference $E(\\boldsymbol{h})$.',
      ],
      formulas: [
        {
          id: 'm4-tracking-patch',
          label: 'Patch Matching Error & Linearized Translation System (Slide 90)',
          latex: String.raw`\begin{aligned}
\sum_{i, j} \left(\mathcal{R}_{ij}^{(n)} - \mathcal{R}_{ij}^{(n+1)}\right)^2, &\qquad E(\boldsymbol{h}) = \sum_{\boldsymbol{u} \in \mathcal{P}_t} \left[I(\boldsymbol{u}, t) - I(\boldsymbol{u} + \boldsymbol{h}, t + 1)\right]^2 \\
\nabla_{\boldsymbol{h}} E(\boldsymbol{h}) = 0 &\;\Longrightarrow\; \left[\sum_{\boldsymbol{u} \in \mathcal{P}_t} (\nabla I)(\nabla I)^T\right]\boldsymbol{h} = \sum_{\boldsymbol{u} \in \mathcal{P}_t} \left[I(\boldsymbol{u}, t) - I(\boldsymbol{u}, t + 1)\right]\nabla I
\end{aligned}`,
          where: [
            String.raw`$\mathcal{P}_t$: Indices of pixels belonging to the tracked patch in frame $t$`,
            String.raw`$I(\boldsymbol{x}, t)$: Image intensity at position $\boldsymbol{x}$ in frame $t$`,
            String.raw`$\boldsymbol{h}$: Small translation displacement from $\boldsymbol{x}_t$ in frame $t$ to $\boldsymbol{x}_t + \boldsymbol{h}$ in frame $t+1$`,
            String.raw`Linearization on Slide 90: $I(\boldsymbol{u} + \boldsymbol{h}, t + 1) \approx I(\boldsymbol{u}, t) + \boldsymbol{h}^T \nabla I$`,
          ],
        },
      ],
      algorithm: {
        title: 'Algorithm 11.1 (Tracking by Detection) & Tracking by Matching (Slides 86–88)',
        steps: [
          '--- Algorithm 11.1: Tracking by Detection (Slides 86–87) ---',
          'First frame: Create a track for each detector response x_k(1).',
          'N-th frame — Link: Match existing tracks and current detector responses by solving a bipartite matching problem.',
          'N-th frame — Spawn: Create a new track for each detector response not allocated to a track.',
          'N-th frame — Reap: Remove any track that has not received a detector response for some number of frames.',
          'Cleanup: Link fragmented space-time trajectories where justified (e.g., using a more sophisticated dynamical or appearance model).',
          '--- Tracking by Matching (Slide 88) ---',
          '1. Detect objects in each frame using a detector.',
          '2. Extract features (position, size, appearance) for each detection.',
          '3. Match detections across frames using similarity metrics based on motion and appearance.',
          '4. Assign matches using the Hungarian algorithm or greedy matching.',
          '5. Manage tracks: update matched tracks, spawn new tracks for unmatched detections, and remove inactive tracks.',
        ],
      },
      table: {
        title: 'Comparison of Tracking by Detection vs. Tracking by Matching (Slides 85–88)',
        headers: ['Feature', 'Tracking by Detection (Alg. 11.1)', 'Tracking by Matching'],
        rows: [
          [
            '**Core Assumption**',
            'Relies on a reasonably reliable detector and small frame-to-frame distance $d(*t(k, i-1), *t(k, i))$.',
            'Extracts appearance/motion features per detection and compares similarity across frames.',
          ],
          [
            '**Association Step**',
            'Links tracks and detector responses via a bipartite matching problem.',
            'Assigns matches using similarity metrics with the **Hungarian algorithm** or **greedy matching**.',
          ],
          [
            '**Track Lifecycle**',
            'Explicit **Link → Spawn → Reap → Cleanup** stages (linking fragmented trajectories with dynamical/appearance models).',
            'Update matched objects, create new tracks for unmatched detections, and remove inactive tracks.',
          ],
        ],
      },
    },
  ],

  importantQuestions: [
    {
      id: 'm4-q1',
      number: 1,
      question:
        'Define segmentation by clustering. Explain how clustering is used to partition an image into meaningful regions.',
      marksHint: '6–8 Marks',
      slideRef: 'Slides 2–6',
      linkedSectionId: 'm4-seg-clustering',
      directAnswerIntro:
        '**Segmentation by clustering** is the process of dividing an image into meaningful parts or regions by grouping similar pixels or regions together using an unsupervised clustering technique based on visual features such as color, texture, or intensity.',
      structuredPoints: [
        {
          heading: '1. Core Definitions',
          bullets: [
            '**Clustering:** A machine learning technique that groups similar data points into clusters or categories based on their characteristics. It is an **unsupervised learning method**, meaning it requires no labeled data and instead discovers patterns or structures automatically.',
            '**Segmentation:** Partitioning an image into distinct regions where each region corresponds to a specific object or part of an object, simplifying the image so it is more meaningful and easier to analyze.',
            '**Segmentation in Clustering:** Dividing an image into meaningful parts or regions based on visual features (**color, texture, intensity**, or other attributes) to identify objects, boundaries, or regions of interest.',
          ],
        },
        {
          heading: '2. How Clustering Partitions an Image into Meaningful Regions',
          bullets: [
            '**Feature Representation:** Each pixel or local region is described by visual attributes such as color, intensity, texture, or spatial proximity.',
            '**Unsupervised Grouping:** A clustering algorithm groups pixels or regions with similar feature values together without needing pre-labeled training examples.',
            '**Cluster-to-Segment Mapping:** **Each resulting cluster represents a segment** in the image, separating distinct objects or regions (for example, separating a street scene into Road, Sidewalk, Building, Vegetation, Sky, and Car regions, or separating a landscape into sky, trees, field, and house clusters).',
            '**Perceptual Organization:** Organizing visual elements by similarity and arrangement produces coherent assemblies (even flat 2D blobs arranged by spacing are perceived as 3D textured bulging surfaces).',
          ],
        },
      ],
      diagram: {
        id: 'iq-m4-q1',
        title: 'Image Segmentation by Unsupervised Feature-Space Clustering',
        type: 'clustering-segmentation-intro',
        caption: 'Grouping unlabeled pixel feature vectors into distinct clusters directly partitions the original scene into coherent segmented regions.',
      },
    },

    {
      id: 'm4-q2',
      number: 2,
      question:
        'Explain the Gestalt principles of grouping: proximity, similarity, common fate, and common region.',
      marksHint: '8–10 Marks',
      slideRef: 'Slides 7–13, 16–17',
      linkedSectionId: 'm4-gestalt-grouping',
      directAnswerIntro:
        'The **Gestalt movement** (German for "form" or "shape") emphasizes that humans perceive visual scenes as unified wholes rather than isolated parts. In computer vision, Gestalt grouping principles guide **image segmentation**, **object detection**, and **scene understanding**.',
      structuredPoints: [
        {
          heading: '1. Proximity',
          bullets: [
            '**Principle:** Tokens or objects that are physically close to each other tend to be perceived as belonging to the same group.',
            '**Example:** A cluster of dots placed close together looks like a single group; 6 circles arranged into 3 tightly spaced pairs are perceived as 3 groups.',
            '**Real-World Illustration (U.C. Berkeley Elevator):** Equal gaps between floor numbers and push-buttons made the pairing ambiguous; adding connecting bars between each number and its button disambiguated the proximity cue.',
          ],
        },
        {
          heading: '2. Similarity',
          bullets: [
            '**Principle:** Tokens that look alike — sharing the same **shape, color, fill, orientation, or size** — are naturally grouped together.',
            '**Example:** All blue circles in a mix of blue circles and red squares are perceived as one group; in a row of equally spaced circles, hollow white circles group separately from solid black circles, and horizontal ellipses group separately from vertical ellipses.',
          ],
        },
        {
          heading: '3. Common Fate',
          bullets: [
            '**Principle:** Tokens that exhibit **coherent motion** (moving together in the same direction) are perceived as a single unit.',
            '**Example:** A flock of birds flying together in the same direction feels like one group; in Slide 12, circles whose motion arrows point down-right group together separately from a middle pair moving up-left.',
          ],
        },
        {
          heading: '4. Common Region',
          bullets: [
            '**Principle:** Tokens lying within the same shared **closed boundary** (such as a box, circle, or oval) are grouped together.',
            '**Example:** Objects enclosed inside a circle appear related; enclosing pairs of dots inside ovals groups them together and can even **override proximity** when the ovals cut across closer dot pairs (Slide 12).',
          ],
        },
        {
          heading: '5. Other Related Gestalt Factors (for completeness)',
          paragraph:
            'The slides also list five additional Gestalt grouping factors: **Parallelism** (parallel curves), **Closure** (filling gaps to complete shapes like a broken circle), **Symmetry** (symmetric halves like a heart), **Continuity** (following smooth continuous curves), and **Familiar Configuration** (recognizing a smiley face from scattered dots).',
        },
      ],
      diagram: {
        id: 'iq-m4-q2',
        title: 'Gestalt Principles of Perceptual Grouping (Slide 12)',
        type: 'gestalt-four-strips',
        caption: 'Visual tokens group naturally by spatial closeness (Proximity), shared appearance (Similarity), coherent motion (Common Fate), or shared enclosure (Common Region).',
      },
    },

    {
      id: 'm4-q3',
      number: 3,
      question: 'Describe the figure-ground segmentation problem with an example.',
      marksHint: '6 Marks',
      slideRef: 'Slides 7–9',
      linkedSectionId: 'm4-gestalt-grouping',
      directAnswerIntro:
        '**Figure-ground segmentation** is the perceptual and computational view of segmentation as deciding which component of an image constitutes the **figure** (the foreground object of focus) and which component constitutes the **ground** (the background behind it).',
      structuredPoints: [
        {
          heading: '1. Nature of the Problem & Ambiguity',
          bullets: [
            'In human and computer vision, a key goal of segmentation is separating objects of interest (**figure**) from the surrounding scene (**ground**).',
            'Because perception depends on relationships forming the whole (a Gestalt principle), the exact same visual pattern can admit **ambiguous** figure-ground interpretations where foreground and background swap roles.',
          ],
        },
        {
          heading: '2. Slide Example (Nested Rectangle with White Circle — Slide 9)',
          bullets: [
            '**Visual Setup:** An outer white square encloses a smaller white rectangle, which encloses a **solid black rectangle** containing a **centered solid white circle**.',
            '**Interpretation 1 (Circle as Part of the Figure):** The black rectangle with a solid white circle inside it is perceived as the **figure** (a single object containing a white disk).',
            '**Interpretation 2 (Circle as Ground / Hole):** The white circle is interpreted as a **"hole"** cut through the black rectangle, revealing the white **ground** (background) behind the black rectangle.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m4-q3',
        title: 'Figure–Ground Segmentation Ambiguity (Slide 9)',
        type: 'figure-ground-nested',
        caption: 'The identical nested stimulus supports two valid perceptual segmentations: the centered white circle as part of the foreground object or as a hole showing the background.',
      },
    },

    {
      id: 'm4-q4',
      number: 4,
      question: 'Explain agglomerative and divisive clustering. Compare their approaches.',
      marksHint: '8 Marks',
      slideRef: 'Slides 30–32',
      linkedSectionId: 'm4-basic-clustering',
      directAnswerIntro:
        'Agglomerative and divisive clustering are the two fundamental hierarchical pixel-clustering strategies: **agglomerative clustering** builds clusters bottom-up by merging, whereas **divisive clustering** breaks clusters top-down by splitting.',
      structuredPoints: [
        {
          heading: '1. Agglomerative Clustering (Clustering by Merging)',
          paragraph:
            'Think of agglomerative clustering as **"building up"** smaller groups into bigger ones starting from individual pixels:',
          algorithm: {
            title: 'Agglomerative Clustering Algorithm (Slide 30)',
            steps: [
              'Make each point (pixel) a separate cluster.',
              'Until the clustering is satisfactory:',
              '  Merge the two clusters with the smallest inter-cluster distance.',
              'End.',
            ],
          },
        },
        {
          heading: '2. Divisive Clustering (Clustering by Splitting)',
          paragraph:
            'Think of divisive clustering as **"breaking down"** one large group into smaller parts:',
          algorithm: {
            title: 'Divisive Clustering Algorithm (Slide 31)',
            steps: [
              'Construct a single cluster containing all points (pixels).',
              'Until the clustering is satisfactory:',
              '  Split the cluster that yields the two components with the largest inter-cluster distance.',
              'End.',
            ],
          },
        },
        {
          heading: '3. Comparison of Agglomerative vs. Divisive Approaches',
          table: {
            title: 'Agglomerative vs. Divisive Clustering Comparison',
            headers: ['Criterion', 'Agglomerative (Merging)', 'Divisive (Splitting)'],
            rows: [
              ['**Strategy Direction**', 'Bottom-up ("building up")', 'Top-down ("breaking down")'],
              [
                '**Starting Configuration**',
                'Every pixel/data point begins as its own cluster ($N$ clusters).',
                'All pixels/data points begin in one single cluster ($1$ cluster).',
              ],
              [
                '**Core Operation**',
                'Repeatedly **merges** the two clusters with the **smallest** inter-cluster distance.',
                'Repeatedly **splits** the cluster yielding two parts with the **largest** inter-cluster distance.',
              ],
              [
                '**Stopping Criterion**',
                'Stops when the resulting number/quality of clusters is satisfactory.',
                'Stops when the resulting number/quality of clusters is satisfactory.',
              ],
            ],
          },
        },
        {
          heading: '4. Two Major Issues Shared by Both Approaches (Slide 32)',
          bullets: [
            '**Inter-cluster distance:** How to define a good measure of distance between clusters.',
            '**Number of clusters:** How to decide how many clusters exist in the data.',
          ],
        },
      ],
    },

    {
      id: 'm4-q5',
      number: 5,
      question: 'What is a dendrogram? How is it used to determine the number of clusters?',
      marksHint: '6–8 Marks',
      slideRef: 'Slides 33–34',
      linkedSectionId: 'm4-basic-clustering',
      directAnswerIntro:
        'A **dendrogram** is a tree-like diagram obtained from hierarchical (e.g., single-link agglomerative) clustering that displays how data points are merged into progressively larger clusters as the inter-cluster distance increases.',
      structuredPoints: [
        {
          heading: '1. Structure & Single-Link Construction',
          bullets: [
            '**Tree Representation:** Individual data points appear as leaves along the bottom, while the vertical axis represents the merge **distance** (dissimilarity).',
            '**Single-Link Clustering:** Starts with each data point as a separate cluster and repeatedly merges the two closest clusters until all points are united into one big cluster at the top of the tree.',
          ],
        },
        {
          heading: '2. Determining the Number of Clusters Using a Horizontal Cut',
          bullets: [
            'Select a particular threshold value along the vertical **distance** axis.',
            'Draw a **horizontal line** across the dendrogram at that distance.',
            'Count the number of vertical dendrogram branches intersected (cut) by the horizontal line — this count directly gives the **number of clusters**.',
            '**Slide Example:** Drawing a horizontal line at a distance of $4$ cuts the dendrogram branches twice, indicating $2$ **clusters**.',
          ],
        },
        {
          heading: '3. Assessing Cluster Quality from Branch Lengths',
          bullets: [
            '**Longer branches** before a cut indicate **more distinct, well-separated clusters**.',
            '**Shorter branches** suggest that the clusters are close together and **not very well separated**.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m4-q5',
        title: 'Single-Link Clustering Scatter Plot & Dendrogram Cut',
        type: 'clustering-dendrogram',
        caption: 'Slicing the dendrogram horizontally across the longest vertical distance gap partitions the 6 points cleanly into two clusters {1, 2, 3} and {4, 5, 6}.',
      },
    },

    {
      id: 'm4-q6',
      number: 6,
      question: 'Explain the Mean Shift algorithm for finding local modes in data.',
      marksHint: '8–10 Marks',
      slideRef: 'Slides 35–36, 42–46',
      linkedSectionId: 'm4-mean-shift',
      directAnswerIntro:
        '**Mean Shift** is a non-parametric clustering and mode-seeking algorithm that models data density using a kernel bump function and iteratively shifts every data point toward the nearest local density maximum (**mode**) within a neighborhood controlled by bandwidth $h$.',
      structuredPoints: [
        {
          heading: '1. Kernel Density Estimation Model (Slide 35)',
          paragraph:
            'Given $n$ data vectors $\\boldsymbol{x}_i$ of dimension $d$ and positive bandwidth $h$, the density is modeled as a sum of bump functions using kernel profile $k(u) = \\exp(-\\frac{1}{2}u)$ and constant $C = \\frac{(2\\pi)^{-d/2}}{n h^d}$:',
          latex: String.raw`f(\boldsymbol{x}) = \frac{1}{n}\sum_{i=1}^n K(\boldsymbol{x}_i - \boldsymbol{x}; h) = C\sum_{i=1}^n k\!\left(\left\|\frac{\boldsymbol{x} - \boldsymbol{x}_i}{h}\right\|^2\right)`,
        },
        {
          heading: '2. Finding a Local Mode via Zero Gradient (Slides 36, 44)',
          paragraph:
            'Setting $\\nabla f(\\boldsymbol{x})|_{\\boldsymbol{x}=\\boldsymbol{y}} = 0$ with $g$ as the derivative of $k$ yields the fixed-point update rule that shifts the current mode estimate $\\boldsymbol{y}^{(j)}$ to the weighted mean of neighboring points:',
          latex: String.raw`\boldsymbol{y}^{(j+1)} = \frac{\sum_i \boldsymbol{x}_i\, g\!\left(\left\|\frac{\boldsymbol{x}_i - \boldsymbol{y}^{(j)}}{h}\right\|^2\right)}{\sum_i g\!\left(\left\|\frac{\boldsymbol{x}_i - \boldsymbol{y}^{(j)}}{h}\right\|^2\right)}`,
        },
        {
          heading: '3. Step-by-Step Procedure (Mode Seeking & Clustering — Slides 43–46)',
          algorithm: {
            title: 'Mean Shift Mode Finding & Clustering',
            steps: [
              'Initialization: Given data points x_i and bandwidth h (or spatial/range bandwidths h_s, h_r for images).',
              'Mode Finding (Algorithm 9.5): For each point x_i, set y^(0) = x_i and repeatedly compute the weighted neighborhood mean y^(j+1) until the shift is negligible (convergence). Record the mode as y_i.',
              'Cluster Formation: Group converged modes y_i that lie close together into tight clusters (e.g., using agglomerative clustering with group average distance stopping at a small threshold).',
              'Cluster Assignment: Assign each original data point x_i to the cluster of its converged mode y_i.',
            ],
          },
        },
        {
          heading: '4. Bandwidth Selection & Properties (Slides 42–43)',
          bullets: [
            '**Advantage:** Does **not** require knowing the number of clusters in advance.',
            '**Limitation:** Can be **slow for large datasets**.',
            '**Image Bandwidths** $(h_s, h_r)$: Smaller $(h_s, h_r)$ preserves fine details and creates more clusters; larger $(h_s, h_r)$ smoothens details and yields fewer, broader segments.',
          ],
        },
      ],
    },

    {
      id: 'm4-q7',
      number: 7,
      question: 'Write the Mean Shift update equation and explain each term.',
      marksHint: '6 Marks',
      slideRef: 'Slides 35–36, 44–45',
      linkedSectionId: 'm4-mean-shift',
      directAnswerIntro:
        'The **Mean Shift update equation** iteratively moves a mode estimate toward the weighted average of nearby data points in the direction of increasing local density until the shift becomes negligible.',
      structuredPoints: [
        {
          heading: '1. Mean Shift Update Equation (Slides 36, 44)',
          latex: String.raw`\boldsymbol{y}^{(j+1)} = \frac{\sum_i \boldsymbol{x}_i\, g\!\left(\left\|\frac{\boldsymbol{x}_i - \boldsymbol{y}^{(j)}}{h}\right\|^2\right)}{\sum_i g\!\left(\left\|\frac{\boldsymbol{x}_i - \boldsymbol{y}^{(j)}}{h}\right\|^2\right)}`,
          where: [
            String.raw`$\boldsymbol{x}_i$: The $i$-th data point (vector of dimension $d$) in the dataset`,
            String.raw`$\boldsymbol{y}^{(j)}$: Current estimate of the mode (cluster center) at iteration $j$`,
            String.raw`$\boldsymbol{y}^{(j+1)}$: Updated estimate of the mode at the next iteration $j+1$`,
            String.raw`$h$: Bandwidth (positive scaling constant) controlling the neighborhood window size`,
            String.raw`$g$: Derivative of the kernel profile function $k$ (commonly derived from a Gaussian kernel $k(u)=\exp(-\frac{1}{2}u)$)`,
          ],
        },
        {
          heading: '2. Mathematical Origin & Role of Weights',
          bullets: [
            '**Origin:** Derived by setting the gradient of the kernel density estimate $\\nabla f(\\boldsymbol{x})|_{\\boldsymbol{x}=\\boldsymbol{y}} = 0$ and assuming $\\sum_i g(\\|(\\boldsymbol{x}_i - \\boldsymbol{y})/h\\|^2) \\neq 0$.',
            '**Weighted Mean Interpretation:** The numerator computes the weighted sum of data vectors $\\boldsymbol{x}_i$ (weighting nearby points more strongly through $g$), and the denominator normalizes by the total weight so $\\boldsymbol{y}^{(j+1)}$ is the local weighted center of mass.',
            '**Convergence:** Starting from $\\boldsymbol{y}^{(0)} = \\boldsymbol{x}_i$, iteration continues until the update between $\\boldsymbol{y}^{(j+1)}$ and $\\boldsymbol{y}^{(j)}$ is tiny, locating a local density mode.',
            '**Joint Image Kernel:** For image segmentation, the bandwidth splits into spatial bandwidth $h_s$ and range/appearance bandwidth $h_r$ via $K(\\boldsymbol{x}; h_s, h_r)$.',
          ],
        },
      ],
    },

    {
      id: 'm4-q8',
      number: 8,
      question: 'Describe the K-means clustering algorithm for image segmentation.',
      marksHint: '6–8 Marks',
      slideRef: 'Slides 40–41',
      linkedSectionId: 'm4-watershed-kmeans',
      directAnswerIntro:
        '**K-means clustering** is an unsupervised machine learning algorithm that partitions image pixels into $K$ **distinct clusters** based on similarity, **minimizing variance within clusters** and **maximizing variance between clusters**.',
      structuredPoints: [
        {
          heading: '1. Algorithm Steps for Image Segmentation',
          algorithm: {
            title: 'K-Means Image Segmentation',
            steps: [
              '1. Choose the desired number of clusters K and initialize K cluster centroids in pixel feature space (e.g., intensity or color).',
              '2. Assignment Step: Assign every pixel to one of the K clusters based on its distance to the nearest cluster centroid.',
              '3. Update Step: Recompute each cluster centroid as the mean of all pixels currently assigned to that cluster.',
              '4. Iteration: Repeat the assignment and centroid-update steps until convergence (centroids no longer change significantly).',
              '5. Segment Reconstruction: Replace each pixel with the mean value (or label) of its assigned cluster.',
            ],
          },
        },
        {
          heading: '2. Interpretation as Adaptive Requantization (Slide 41)',
          bullets: [
            'Replacing each pixel with its cluster\'s mean value makes K-means segmentation behave like **adaptive requantization** of the image intensities/colors.',
            'Using fewer clusters $K$ yields coarser quantization with flatter regions, whereas larger $K$ preserves finer tonal detail.',
            '**Slide Example (Mixed Vegetables):** Segmenting a grayscale vegetable image separates distinct visual groups into individual clusters — such as the light background, bright bell-pepper outlines, dark chili peppers, and fine textured regions of the cabbage/lettuce.',
          ],
        },
      ],
    },

    {
      id: 'm4-q9',
      number: 9,
      question:
        'Explain the Hough Transform for line detection. How does the accumulator array work?',
      marksHint: '8–10 Marks',
      slideRef: 'Slides 54–57',
      linkedSectionId: 'm4-hough-transform',
      directAnswerIntro:
        'The **Hough Transform** is a voting-based mathematical technique for detecting geometric shapes (such as lines, circles, and ellipses) in an image, even when the shapes are incomplete, noisy, or obscured, by mapping image points into a quantized **parameter space (accumulator array)**.',
      structuredPoints: [
        {
          heading: '1. Mapping from Image Space to Parameter Space',
          bullets: [
            'A line can be parameterized in parameter space (e.g., $(r, \\theta)$).',
            'Each point-like token in the image space maps to a **curve of all possible lines** passing through that point in parameter space.',
            'Tokens that lie along the same straight line in the image generate parameter-space curves that **all intersect at the same point** corresponding to that line\'s parameters.',
          ],
        },
        {
          heading: '2. How the Accumulator Array Works',
          bullets: [
            '**Grid of Buckets:** Parameter space is discretized into a 2D grid of cells (for lines) called the **accumulator array**, initialized to zero.',
            '**Voting:** For every detected edge/feature point in the image, increment the vote count in every accumulator cell along that point\'s curve.',
            '**Peak Detection:** Gray level / vote count indicates support for each candidate line — bright peaks (cells with high vote counts) identify detected lines.',
            '**Clean vs. Noisy vs. Random Points (Slides 55–56):** Clean collinear points yield a single sharp bright peak; slightly noisy points produce a slightly spread-out bright peak; purely **random points** can still create overlapping intersections with unexpectedly bright accidental peaks.',
          ],
        },
        {
          heading: '3. Practical Issues Using the Hough Transform (Slide 57)',
          bullets: [
            '**Grid Dimension:** Accumulator dimension grows with shape complexity — 2D for lines, 3D for circles in the plane.',
            '**Quantization Errors:** Picking an appropriate grid size is difficult; **too coarse a grid** causes large false votes because many different structures fall into a single bucket.',
            '**Noise:** Connects widely separated tokens lying near a structure, which is a key attraction, but noise and clutter generate spurious votes.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m4-q9',
        title: 'Hough Transform Duality: Image Space to Accumulator Array (θ, r)',
        type: 'hough-duality',
        caption: 'Each collinear edge point casts a sinusoidal vote curve in (θ, r) space; all curves intersect at one peak accumulator cell defining the detected line.',
      },
    },

    {
      id: 'm4-q10',
      number: 10,
      question: 'What is RANSAC? Explain how it handles outliers in line fitting.',
      marksHint: '8–10 Marks',
      slideRef: 'Slides 54, 67, 73–76',
      linkedSectionId: 'm4-robustness-mestimators-ransac',
      directAnswerIntro:
        '**RANSAC (Random Sample Consensus)** is a robust iterative model-fitting method designed for noisy environments containing outliers. Instead of fitting all points at once like standard least squares (where a single corrupted point ruins the line), RANSAC searches for clean random minimal subsets supported by a large consensus of close inlier points.',
      structuredPoints: [
        {
          heading: '1. Four Key Parameters',
          bullets: [
            '$n$: Smallest number of points required to fit the model ($n = 2$ for lines, $n = 3$ for circles).',
            '$k$: Number of random sampling iterations.',
            '$t$: Distance threshold used to identify whether a point fits well (is close to the line).',
            '$d$: Minimum number of nearby points required to assert that a model fits well.',
          ],
        },
        {
          heading: '2. Algorithm 10.4: RANSAC Steps (Slides 73, 75)',
          algorithm: {
            title: 'Algorithm 10.4: RANSAC',
            steps: [
              'Determine parameters n (2 for lines), k, t, and d.',
              'Repeat for k iterations:',
              '  1. Draw a sample of n points uniformly and at random from the data.',
              '  2. Fit a candidate line to that set of n points.',
              '  3. For each data point outside the sample: compute its distance to the line; if distance < t, mark the point as close (inlier).',
              '  4. If d or more points are close: treat as a good fit, refit the line using all close points, and add it to the collection of good fits.',
              'Return the best fit from the collection using fitting error as the criterion.',
            ],
          },
        },
        {
          heading: '3. How RANSAC Handles Outliers & Sample Count Formulas (Slide 74)',
          bullets: [
            '**Avoiding Outlier Corruption:** Because each hypothesis uses only $n = 2$ points, any hypothesis including an outlier fails to gather $d$ close points within threshold $t$ and is discarded. Once an all-inlier pair is drawn, outliers fail the distance $< t$ check and are **excluded from the final refit**.',
            '**Choosing** $k$: If $w$ is the probability that a randomly selected point is good (an inlier), the expected number of draws, standard deviation, and number of samples needed to keep failure probability below $z$ are:',
          ],
          latex: String.raw`\mathrm{E}[k] = w^{-n}, \qquad SD(k) = \frac{\sqrt{1 - w^n}}{w^n}, \qquad (1 - w^n)^k = z \;\Longrightarrow\; k = \frac{\log(z)}{\log(1 - w^n)}`,
        },
      ],
      diagram: {
        id: 'iq-m4-q10',
        title: 'Least Squares Sensitivity to Outliers vs. RANSAC Consensus Band',
        type: 'ransac-outliers',
        caption: 'Quadratic least-squares error is skewed by a single gross outlier, while RANSAC finds the maximal inlier consensus set within threshold ±t and refits cleanly.',
      },
    },

    {
      id: 'm4-q11',
      number: 11,
      question: 'Describe the M-estimator approach for robust fitting.',
      marksHint: '8 Marks',
      slideRef: 'Slides 67–72',
      linkedSectionId: 'm4-robustness-mestimators-ransac',
      directAnswerIntro:
        'An **M-estimator** achieves robust fitting by replacing the unbounded squared-error term of standard least squares with a better-behaved saturating loss function $\\rho$ that deemphasizes distant outliers.',
      structuredPoints: [
        {
          heading: '1. Why Least Squares Fails & M-Estimator Loss Function (Slides 67–69)',
          paragraph:
            'In standard least squares, squaring residuals ($y = x^2$) gives a single corrupted $x$- or $y$-outlier massive leverage. An M-estimator instead minimizes:',
          latex: String.raw`\sum_i \rho\!\left(r_i(\boldsymbol{x}_i, \theta); \sigma\right), \qquad \rho(u; \sigma) = \frac{u^2}{\sigma^2 + u^2}`,
          where: [
            String.raw`$r_i(\boldsymbol{x}_i, \theta)$: Residual of point $\boldsymbol{x}_i$ for parameters $\theta$`,
            String.raw`$\sigma$: Scale parameter (Slide 69 compares $\sigma^2 = 0.1, 1, 10$ against $y = x^2$)`,
          ],
          bullets: [
            '**Bounded Outlier Influence:** Unlike $y = x^2$, $\\rho(u; \\sigma)$ levels off asymptotically toward $1$ as $|u| \\to \\infty$, limiting the pull of distant outliers.',
            String.raw`**Scale** $\sigma$ **Effect:** Smaller $\sigma^2$ narrows the quadratic valley around $0$ and saturates more quickly; larger $\sigma^2$ behaves quadratically over a wider range.`,
          ],
        },
        {
          heading: '2. Robust Scale Estimation & Algorithm 10.3 (Slide 70)',
          paragraph:
            'The scale parameter $\\sigma^{(n)}$ is estimated robustly from the median absolute residual:',
          latex: String.raw`\sigma^{(n)} = 1.4826 \operatorname{median}_i \left|r_i^{(n)}(x_i; \theta^{(n-1)})\right|`,
          algorithm: {
            title: 'Algorithm 10.3: Using an M-Estimator to Fit a Least Squares Model',
            steps: [
              'For s = 1 to k:',
              '  1. Draw a subset of r distinct points uniformly at random.',
              '  2. Fit these points using least squares to obtain initial parameters theta_s^0.',
              '  3. Estimate initial scale sigma_s^0 using theta_s^0.',
              '  4. Until convergence (|theta_s^n - theta_s^(n-1)| is small): take a minimizing step using (theta_s^(n-1), sigma_s^(n-1)) to get theta_s^n, then recompute sigma_s^n.',
              'Report the best fit among the k trials using the median of the residuals as the criterion.',
            ],
          },
        },
        {
          heading: '3. Practical Sensitivity (Slides 71–72)',
          bullets: [
            'Deemphasizing distant points recovers accurate fits on $x$- or $y$-corrupted datasets, though choosing an inappropriate scale or poor starting point can still result in inaccurate fits — which is why Algorithm 10.3 runs $k$ random trials and selects by median residual.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m4-q11',
        title: 'Unbounded Quadratic Loss vs. Bounded M-Estimator ρ(x; σ) (Slide 69)',
        type: 'm-estimator-curves',
        caption: 'Unlike y = x² which penalizes outliers unboundedly, ρ(x; σ) = x²/(σ² + x²) saturates at y = 1 across scales σ² = 0.1, 1, 10.',
      },
    },

    {
      id: 'm4-q12',
      number: 12,
      question: 'Explain the EM algorithm for missing data problems in image segmentation.',
      marksHint: '8–10 Marks',
      slideRef: 'Slides 79–83',
      linkedSectionId: 'm4-probabilistic-em',
      directAnswerIntro:
        'The **Expectation–Maximization (EM) algorithm** is an iterative maximum likelihood optimization method for probabilistic models with **missing or hidden (latent) variables** — such as image segmentation, where the true segment component that generated each pixel is unobserved.',
      structuredPoints: [
        {
          heading: '1. Image Segmentation as a Missing Data / Mixture Model Problem (Slides 79–80)',
          paragraph:
            'Image pixels are modeled as samples from a mixture of $g$ segment components (e.g., object and background), each with parameters $\\theta_j$ and mixing weight $\\pi_j$:',
          latex: String.raw`p(\boldsymbol{x} \mid \Theta) = \sum_i p(\boldsymbol{x} \mid \theta_l)\,\pi_l, \qquad \mathcal{L}(\Theta) = \sum_{i \in \text{observations}} \log\!\left(\sum_{j=1}^g \pi_j\, p_j(\boldsymbol{x}_i \mid \theta_j)\right)`,
          bullets: [
            '**Hidden Indicator Variables:** Define $\\delta_{ij} = 1$ if pixel $i$ came from component $j$, and $0$ otherwise. Because $\\delta_{ij}$ is unknown, the complete log-likelihood $\\mathcal{L}_c(\\Theta) = \\sum_i \\log P(\\boldsymbol{x}_i, \\delta_i \\mid \\Theta)$ cannot be maximized directly.',
          ],
        },
        {
          heading: '2. Iterative E-Step and M-Step Equations (Slides 81–82)',
          latex: String.raw`\begin{aligned}
\text{E-Step:}\quad \alpha_{ij} &= P(\delta_{ij} = 1 \mid \boldsymbol{x}_i, \Theta^{(s)}) = \frac{p_j(\boldsymbol{x}_i \mid \Theta^{(s)})\,\pi_j}{\sum_l p_l(\boldsymbol{x}_i \mid \Theta^{(s)})\,\pi_l} \\
\text{M-Step:}\quad \max_{\Theta}\; Q(\Theta; \Theta^{(s)}) &= \sum_{i \in \text{observations}} \sum_{j \in \text{components}} \left[\left(\log p_l(\boldsymbol{x}_i \mid \theta_l)\,\log \pi_l\right)\alpha_{ij}\right]
\end{aligned}`,
          bullets: [
            '**E-Step (for Image Segmentation):** Using the current parameter estimates $\\theta_l$, estimate soft weights $\\alpha_{ij}$ indicating which image component (e.g., object or background) each pixel\'s feature vector belongs to.',
            '**M-Step (for Image Segmentation):** Using those soft estimates $\\alpha_{ij}$, update the component parameters $\\theta_l$ and mixing weights $\\pi_l$ (proportion of pixels belonging to each component) by maximizing $Q(\\Theta; \\Theta^{(s)})$.',
          ],
        },
        {
          heading: '3. Practical Difficulty with EM (Slide 83)',
          bullets: [
            '**Local Minima:** While EM can converge to the correct solution (and reject outliers), it is sensitive to initialization and can converge to an **incorrect local minimum**, producing a poor fit or misclassified points.',
          ],
        },
      ],
    },

    {
      id: 'm4-q13',
      number: 13,
      question:
        'What is background subtraction? Explain the background modeling and foreground detection steps.',
      marksHint: '8 Marks',
      slideRef: 'Slides 18–23',
      linkedSectionId: 'm4-background-subtraction',
      directAnswerIntro:
        '**Background subtraction** is a computer vision technique used to separate moving objects (**foreground**) from the static **background** in a video sequence. It is an essential preprocessing step in **object detection**, **tracking**, and **video surveillance**.',
      structuredPoints: [
        {
          heading: '1. Background Modeling Step (Slides 19–21)',
          bullets: [
            '**Initialization:** Form an initial model of the static background $\\mathcal{B}^{(0)}$ using the first few frames of the video or statistical methods (such as averaging frames).',
            '**Weighted Running Update:** At each incoming video frame $\\mathcal{F}$, update the background model as a weighted combination of the current frame and previous background estimates:',
          ],
          latex: String.raw`\mathcal{B}^{(n+1)} = \frac{w_a \mathcal{F} + \sum_i w_i \mathcal{B}^{(n-i)}}{w_c}`,
          where: [
            String.raw`$w_a$: Weight for the current frame $\mathcal{F}$`,
            String.raw`$w_i$: Weights for past background estimates $\mathcal{B}^{(n-i)}$`,
            String.raw`$w_c$: Normalizing constant (sum of all weights)`,
          ],
        },
        {
          heading: '2. Foreground Detection Step (Slides 19–21)',
          bullets: [
            'Subtract the updated background model $\\mathcal{B}$ from the current frame $\\mathcal{F}$.',
            'Compute the magnitude of pixel-wise difference $|\\mathcal{F} - \\mathcal{B}|$.',
            'Classify and report every pixel where $|\\mathcal{F} - \\mathcal{B}|$ exceeds a predefined threshold as belonging to the **foreground**.',
          ],
        },
        {
          heading: '3. Post-Processing & Practical Trade-Offs (Slides 19, 22–23)',
          bullets: [
            '**Post-Processing:** Apply morphological operations, filtering, or thresholding to refine foreground regions and eliminate noise and small artifacts.',
            '**Averaging & Threshold Trade-Offs:** In the 120-frame child-on-sofa example ($80 \\times 60$), averaging causes a faint blur where the child lingers longer; regardless of whether a smaller or larger threshold is chosen, some **excess background pixels** and some **missing foreground pixels** occur.',
          ],
        },
      ],
    },

    {
      id: 'm4-q14',
      number: 14,
      question: 'Describe tracking by detection and tracking by matching strategies.',
      marksHint: '8–10 Marks',
      slideRef: 'Slides 84–90',
      linkedSectionId: 'm4-tracking',
      directAnswerIntro:
        '**Tracking** infers object motion across video frames through **detection**, **association**, and **estimation** (used in motion capture, recognition from motion, surveillance, and targeting). The two simple tracking strategies are **Tracking by Detection** and **Tracking by Matching**.',
      structuredPoints: [
        {
          heading: '1. Tracking by Detection (Algorithm 11.1 — Slides 86–87)',
          bullets: [
            '**Notation:** $\\mathbf{x}_k(i)$ = $k$-th detector response in frame $i$; $t(k, i)$ = $k$-th track in frame $i$; $*t(k, i)$ = detector response attached to track $k$ in frame $i$ (pointer notation).',
            '**Assumptions:** A reasonably reliable detector and a distance $d$ such that $d(*t(k, i-1), *t(k, i))$ is always small.',
          ],
          algorithm: {
            title: 'Algorithm 11.1: Tracking by Detection',
            steps: [
              'First frame: Create a track for each detector response.',
              'N-th frame — Link: Associate existing tracks and new detector responses by solving a bipartite matching problem.',
              'N-th frame — Spawn: Start a new track for every unmatched detector response.',
              'N-th frame — Reap: Delete any track that has received no detector response for several frames.',
              'Cleanup: Link fragmented space-time trajectories where justified using a more sophisticated dynamical or appearance model.',
            ],
          },
        },
        {
          heading: '2. Tracking by Matching (Slide 88)',
          algorithm: {
            title: 'Tracking by Matching Steps',
            steps: [
              '1. Detect objects in each frame using a detector.',
              '2. Extract features (e.g., position, size, appearance) for each detection.',
              '3. Match detections across frames using similarity metrics based on motion and appearance.',
              '4. Assign matches using algorithms such as the Hungarian algorithm or greedy matching.',
              '5. Manage tracks by updating matched objects, creating new tracks for unmatched detections, and removing inactive tracks.',
            ],
          },
        },
        {
          heading: '3. Tracking Translations by Matching (Slides 89–90)',
          paragraph:
            'To stabilize a bounding box around a moving target (e.g., centering a football player), find translation $\\boldsymbol{h}$ minimizing patch intensity difference $E(\\boldsymbol{h})$ over patch $\\mathcal{P}_t$:',
          latex: String.raw`E(\boldsymbol{h}) = \sum_{\boldsymbol{u} \in \mathcal{P}_t} \left[I(\boldsymbol{u}, t) - I(\boldsymbol{u} + \boldsymbol{h}, t + 1)\right]^2 \;\Longrightarrow\; \left[\sum_{\boldsymbol{u} \in \mathcal{P}_t} (\nabla I)(\nabla I)^T\right]\boldsymbol{h} = \sum_{\boldsymbol{u} \in \mathcal{P}_t} \left[I(\boldsymbol{u}, t) - I(\boldsymbol{u}, t + 1)\right]\nabla I`,
        },
      ],
    },

    {
      id: 'm4-q15',
      number: 15,
      question: 'Explain shot boundary detection using interframe differences.',
      marksHint: '6–8 Marks',
      slideRef: 'Slides 24–26',
      linkedSectionId: 'm4-shot-boundary',
      directAnswerIntro:
        '**Shot boundary detection** automatically identifies transitions between consecutive camera shots in a video by computing a dissimilarity distance between adjacent frames and flagging any frame whose interframe distance exceeds a predefined threshold.',
      structuredPoints: [
        {
          heading: '1. Definitions (Slide 24)',
          bullets: [
            '**Shot:** A continuous sequence of frames captured from a single camera without interruption.',
            '**Shot Boundary:** A transition point where the video switches to a different camera view, scene, or visual content.',
          ],
        },
        {
          heading: '2. Interframe Difference Algorithm (Slides 24–25)',
          algorithm: {
            title: 'Shot Boundary Detection Algorithm',
            steps: [
              'Input: A sequence of frames from a video.',
              'For each frame in the image sequence:',
              '  1. Compute a distance (dissimilarity) between the current frame and the previous frame.',
              '  2. Threshold Check: If the computed distance is larger than a predefined threshold, classify the frame as a shot boundary.',
              'Output: All frames marked as shot boundaries.',
            ],
          },
        },
        {
          heading: '3. Four Standard Techniques for Computing Interframe Distance (Slide 26)',
          table: {
            title: 'Interframe Distance Computation Methods',
            headers: ['Technique', 'Working Mechanism'],
            rows: [
              [
                '**1. Frame Differencing**',
                'Computes pixel-by-pixel intensity differences between each two consecutive frames and sums the squares of the differences.',
              ],
              [
                '**2. Histogram-Based**',
                'Computes color histograms for each frame and calculates the distance between consecutive histograms.',
              ],
              [
                '**3. Block Comparison**',
                'Divides frames into a grid of boxes (blocks) and compares corresponding blocks between frames.',
              ],
              [
                '**4. Edge Differencing**',
                'Extracts edge maps for each frame and compares those edge maps between consecutive frames.',
              ],
            ],
          },
        },
      ],
    },
  ],
};
