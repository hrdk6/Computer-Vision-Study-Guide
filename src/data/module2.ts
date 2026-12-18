import { ModuleData } from '../types';

export const module2Data: ModuleData = {
  id: 2,
  code: 'Module 2',
  title: 'Early Vision: Just One Image',
  shortTitle: 'Early Vision (One Image)',
  syllabusRefs: 'T2: Chap 4 (4.1–4.5), Chap 5 (5.1–5.5), Chap 6 (6.1–6.3, 6.5)',
  syllabusSummary:
    'Early Vision – One Image: Linear Filters and Convolution, Shift Invariant Linear Systems, Spatial Frequency and Fourier Transforms, Sampling and Aliasing, Filters as Templates, Local Image Features, Texture.',
  contactHours: '08 Contact Hours',
  slideCount: 30,
  labId: 'module2',
  labTitle: 'Module 2 Interactive 3D Signal & Filter Lab',
  labSubtitle:
    '3D symmetric Gaussian bell kernel, sliding linear convolution & edge derivatives, and 2D Nyquist sampling/aliasing',

  sections: [
    {
      id: 'm2-linear-filters',
      title: 'Linear Filters & Visual Examples',
      slideRef: 'Slides 1–3',
      summary:
        'A **linear filter** applies a linear transformation to an image so that each output pixel value is a weighted sum of input pixel values from a defined neighborhood around the pixel being processed.',
      points: [
        '**Core applications**: Linear filters perform fundamental image processing tasks including **smoothing**, **edge detection**, and **noise reduction**.',
        '**Shift Invariance**: Linear filters are shift-invariant — the output value depends only on the intensity pattern within a neighborhood, not on the specific spatial position in the image.',
        '**Linearity (Linear Filtering)**: Applying a linear filter to a sum of images yields the exact same result as summing the filtered outputs of the individual images.',
      ],
      formulas: [
        {
          id: 'm2-f-averaging-block',
          label: 'Neighborhood Averaging Linear Filter',
          latex: String.raw`R_{ij} = \frac{1}{(2k+1)^2} \sum_{u=i-k}^{i+k} \sum_{v=j-k}^{j+k} F_{uv}`,
          where: [
            String.raw`$R_{ij}$: Output pixel value at target coordinates $(i, j)$`,
            String.raw`$F_{uv}$: Input image pixel value at coordinates $(u, v)$`,
            String.raw`$(2k+1) \times (2k+1)$: Square block neighborhood centered around pixel $(i, j)$`,
          ],
          examNote: String.raw`Dividing by $(2k+1)^2$ computes the equal-weight average of all pixels inside the square window.`,
        },
      ],
      table: {
        title: 'Visual Comparison of Common Linear Filters (Slide 3 — Urban Street Scene)',
        headers: ['Panel / Filter', 'Visual Effect on Scene', 'Primary Role'],
        rows: [
          [
            '**Original**',
            'Grayscale version of a simple urban street scene with sharp building outlines and surface detail.',
            'Baseline input image $F$.',
          ],
          [
            '**Gaussian Blur**',
            'Smoothed version of the scene with softened edges and reduced noise.',
            'Noise reduction and smoothing prior to further analysis.',
          ],
          [
            '**Sobel Edge Detection**',
            'Edge-detected version highlighting building edges and strong intensity transitions.',
            'Highlighting structural boundaries via linear filtering.',
          ],
        ],
      },
      examTip:
        'In exam definitions of a linear filter, always state three things: (1) weighted sum of neighborhood pixels, (2) linearity, and (3) shift invariance, plus the averaging block formula.',
      labPreset: {
        label: 'Explore Linear Filters in 3D Lab',
        presetId: 'convolution',
      },
    },

    {
      id: 'm2-convolution',
      title: 'Convolution & Convolution Kernel',
      slideRef: 'Slide 4',
      summary:
        '**Convolution** is the process of moving a filter mask (convolution kernel) across an image and computing weighted sums at every pixel position. It is fundamental for blurring, sharpening, and edge detection.',
      numberedPoints: [
        '**Kernel of the Filter**: A neighborhood operation using a filter mask (also called a **convolution kernel**) that assigns weights to each pixel relative to its neighbors during filtering.',
        '**Convolution Operation**: Moving the kernel across the image and computing the weighted sum of overlapping pixels to produce each output pixel.',
        String.raw`**Result Statement**: Saying "$H$ has been convolved with $F$ to yield $R$" means the kernel $H$ has been applied to input image $F$ through convolution to produce output image $R$.`,
      ],
      formulas: [
        {
          id: 'm2-f-2d-conv-kernel',
          label: '2D Convolution Formula',
          latex: String.raw`R_{ij} = \sum_{u,v} H_{i-u,\, j-v} F_{u,v}`,
          where: [
            String.raw`$F$: Input image, with pixel value $F_{u,v}$ at coordinates $(u, v)$`,
            String.raw`$H$: Convolution kernel (filter mask), with shifted weight $H_{i-u,\, j-v}$`,
            String.raw`$R$: Output image, with $(i, j)$-th component $R_{ij}$`,
          ],
          examNote: String.raw`Note the reversed indices $i-u$ and $j-v$ in $H_{i-u,\, j-v}$: convolution shifts and flips the kernel relative to the pixel position $(i, j)$.`,
        },
      ],
      examTip:
        'Write the exact index notation $H_{i-u, j-v} F_{u,v}$ — never omit the minus signs in $i-u$ and $j-v$, because flipping distinguishes convolution from plain correlation.',
      labPreset: {
        label: 'Animate Sliding Convolution Kernel',
        presetId: 'convolution',
      },
    },

    {
      id: 'm2-smoothing-gaussian',
      title: 'Smoothing by Averaging & Symmetric Gaussian Kernel',
      slideRef: 'Slides 5–7',
      summary:
        '**Smoothing** (or **blurring**) reduces noise and fine detail in an image, making it less sharp. It prepares images for further analysis (such as edge detection) and reduces noise in low-quality images.',
      points: [
        '**Box Averaging vs. Gaussian Smoothing (Slide 5)**: Smoothing a textured grass/straw image with a uniform square (box) averaging kernel creates noticeable **boxy artifacts**, whereas smoothing with a fuzzy blob (**Gaussian**) kernel produces a clean, smooth blur without blocky artifacts.',
        String.raw`**Continuous Symmetric Gaussian Kernel**: Models the fuzzy blob using an exponential function centered at the origin $(0, 0)$ that decreases smoothly as $x$ and $y$ move away from the center.`,
        String.raw`**Role of Standard Deviation** $\sigma$: Controls the **spread** or **width** of the Gaussian function — larger $\sigma$ spreads the bell wider for stronger smoothing, while smaller $\sigma$ keeps weights concentrated near the center.`,
        String.raw`**3D Bell Surface Plot**: Plotting $G_\sigma(x, y)$ over $x, y \in [-5, 5]$ forms a symmetric 3D **bell-shaped surface** peaking at the center $(0, 0)$ (height near $0.4$ in the slide plot) and decaying radially outward.`,
        String.raw`**Discretization to** $H_{ij}$: In practical image processing applications, the continuous Gaussian is sampled onto a discrete $(2k+1) \times (2k+1)$ array where $k$ guarantees symmetry and $i, j$ are 1-indexed array positions.`,
      ],
      formulas: [
        {
          id: 'm2-f-gaussian-continuous',
          label: 'Continuous Symmetric Gaussian Kernel',
          latex: String.raw`G_\sigma(x, y) = \frac{1}{2\pi\sigma^2} \exp\left(-\frac{x^2 + y^2}{2\sigma^2}\right)`,
          where: [
            String.raw`$\sigma$: Standard deviation controlling the spread (width) of the Gaussian kernel`,
            String.raw`$x, y$: Spatial coordinates with the kernel centered at the origin $(0, 0)$`,
            String.raw`$\frac{1}{2\pi\sigma^2}$: Normalization factor scaling the peak height at $(0, 0)$`,
          ],
          examNote: String.raw`Because $x^2 + y^2$ depends only on distance from the origin, $G_\sigma(x, y)$ is rotationally symmetric and bell-shaped.`,
        },
        {
          id: 'm2-f-gaussian-discrete',
          label: 'Discrete Gaussian Smoothing Kernel',
          latex: String.raw`H_{ij} = \frac{1}{2\pi\sigma^2} \exp\left(-\frac{(i - k - 1)^2 + (j - k - 1)^2}{2\sigma^2}\right)`,
          where: [
            String.raw`$H_{ij}$: Value at row $i$ and column $j$ of the discrete kernel array (1-indexed)`,
            String.raw`$k$: Integer parameter chosen so the kernel has symmetric size $(2k+1) \times (2k+1)$`,
            String.raw`$(k+1, k+1)$: Center index of the 1-indexed $(2k+1) \times (2k+1)$ discrete array`,
            String.raw`$\sigma$: Standard deviation controlling the blur spread`,
          ],
          examNote: String.raw`Verify the centering offset: when $i = k+1$ and $j = k+1$, both $(i-k-1)$ and $(j-k-1)$ equal $0$, placing the Gaussian peak at the center of the $(2k+1) \times (2k+1)$ mask.`,
        },
      ],
      table: {
        title: 'Uniform Box Averaging vs. Symmetric Gaussian Smoothing (Slide 5)',
        headers: ['Aspect', 'Uniform Square (Box) Averaging Kernel', 'Symmetric Gaussian Kernel'],
        rows: [
          [
            '**Weight Profile**',
            String.raw`Equal weight $\frac{1}{(2k+1)^2}$ across every pixel in the $(2k+1) \times (2k+1)$ square.`,
            String.raw`Bell-shaped weights highest at center $(0, 0)$ and exponentially decreasing outward via $\sigma$.`,
          ],
          [
            '**Visual Result (Textured Image)**',
            'Reduces noise and detail but introduces **boxy / blocky artifacts**.',
            'Produces a **smoother** result with **no blocky artifacts**.',
          ],
          [
            '**Purpose**',
            'Simple baseline averaging filter.',
            'Formal fuzzy-blob model widely used for smoothing before edge detection.',
          ],
        ],
      },
      examTip:
        'Questions 3, 4, and 5 target this exact pair of formulas! Always check the 1-indexed centering term $(i - k - 1)^2 + (j - k - 1)^2$ in $H_{ij}$.',
      labPreset: {
        label: 'Tune σ and k on 3D Gaussian Bell',
        presetId: 'gaussian',
      },
    },

    {
      id: 'm2-derivatives-finite-diff',
      title: 'Derivatives and Finite Differences',
      slideRef: 'Slides 8–9',
      summary:
        'Image derivatives measure how rapidly pixel intensities change across space and can be approximated directly as a discrete **convolution** using **symmetric finite differences**.',
      points: [
        String.raw`**From Continuous Limit to Finite Differences**: The exact partial derivative $\frac{\partial f}{\partial x}$ requires taking $\epsilon \to 0$. On discrete pixel grids we approximate it with finite differences without taking a limit.`,
        String.raw`**Symmetric Finite Difference**: Estimates the rate of change along the $x$-axis by subtracting the pixel value on the left ($h_{i-1, j}$) from the pixel value on the right ($h_{i+1, j}$).`,
        String.raw`**Why the Kernel Entries Are** $[1,\; 0,\; -1]$: Remember that convolution **flips the kernel**! Therefore convolving with middle row $[1,\; 0,\; -1]$ multiplies the right neighbor by $+1$ and the left neighbor by $-1$, yielding $h_{i+1,j} - h_{i-1,j}$.`,
        '**Use in Edge Detection**: This kernel highlights areas where there are **rapid changes in pixel values in the horizontal direction**, marking strong vertical edges.',
      ],
      formulas: [
        {
          id: 'm2-f-partial-limit',
          label: 'Partial Derivative Definition (Continuous Limit)',
          latex: String.raw`\frac{\partial f}{\partial x} = \lim_{\epsilon \to 0} \frac{f(x + \epsilon, y) - f(x, y)}{\epsilon}`,
          where: [
            String.raw`$f(x, y)$: Continuous 2D image intensity function`,
            String.raw`$\epsilon$: Infinitesimal spatial step along the $x$-direction`,
          ],
        },
        {
          id: 'm2-f-finite-diff',
          label: 'Symmetric Finite Difference Approximation',
          latex: String.raw`\frac{\partial h}{\partial x} \approx h_{i+1, j} - h_{i-1, j}`,
          where: [
            String.raw`$h_{i+1, j}, h_{i-1, j}$: Discrete pixel intensity values at adjacent positions in the $x$-direction`,
          ],
        },
        {
          id: 'm2-f-deriv-kernel',
          label: '3×3 Partial Derivative Convolution Kernel (wrt x)',
          latex: String.raw`\mathcal{H} = \begin{bmatrix} 0 & 0 & 0 \\ 1 & 0 & -1 \\ 0 & 0 & 0 \end{bmatrix}`,
          where: [
            String.raw`$\mathcal{H}$: $3 \times 3$ convolution kernel estimating $\frac{\partial h}{\partial x}$`,
          ],
          examNote:
            'Explicitly note in the exam that convolution flips the kernel, so middle row [1, 0, -1] computes right pixel minus left pixel.',
        },
      ],
      diagram: {
        id: 'diag-m2-conv',
        title: 'Sliding 2D Convolution & Horizontal Derivative Kernel',
        caption:
          'Convolving input image F with the 3×3 partial derivative kernel H flips the kernel and computes right pixel minus left pixel, generating a strong positive peak at a vertical intensity boundary.',
        type: 'conv-sliding',
      },
      labPreset: {
        label: 'Inspect Derivative ∂/∂x Filter in 3D',
        presetId: 'convolution',
      },
    },

    {
      id: 'm2-shift-invariant-systems',
      title: 'Shift Invariant Linear Systems',
      slideRef: 'Slides 10–11',
      summary:
        'Convolution mathematically represents the behavior of a large class of imaging systems. A device that is both **linear** (superposition and scaling) and **shift-invariant** is called a **shift invariant linear system** (or simply a **system**).',
      numberedPoints: [
        String.raw`**Superposition**: The response to the sum of two stimuli equals the sum of the individual responses — $R(f + g) = R(f) + R(g)$.`,
        String.raw`**Scaling**: The response to a zero input is zero. Combined with superposition, the response to a scaled stimulus is a scaled version of the response to the original stimulus — $R(kf) = kR(f)$. A device exhibiting both superposition and scaling is **linear**.`,
        '**Shift Invariance**: The response to a translated stimulus is simply a translation of the response to the original stimulus. Example: if a small light aimed at the center of a camera appears as a small bright blob, moving the light to the periphery produces the exact same small bright blob translated in the image. This ensures features are recognized similarly regardless of their position in the field of view.',
      ],
      formulas: [
        {
          id: 'm2-f-superposition-scaling',
          label: 'Linearity Properties: Superposition & Scaling',
          latex: String.raw`R(f + g) = R(f) + R(g), \qquad R(kf) = kR(f)`,
          where: [
            String.raw`$R(\cdot)$: System response operator`,
            String.raw`$f, g$: Input stimuli (signals or images)`,
            String.raw`$k$: Scalar scaling factor`,
          ],
        },
        {
          id: 'm2-f-shift-invariance',
          label: 'Shift Invariance Property',
          latex: String.raw`R(\operatorname{Shift}(f, k)) = \operatorname{Shift}(R(f), k)`,
          where: [
            String.raw`$\operatorname{Shift}(f, k)$: Stimulus $f$ translated by offset $k$`,
          ],
        },
      ],
      examTip:
        'Include the camera small-light-blob example when explaining shift invariance — it comes straight from Slide 11 and makes the physical meaning crystal clear.',
    },

    {
      id: 'm2-discrete-convolution',
      title: 'Discrete Convolution in 1D and 2D',
      slideRef: 'Slides 12–15',
      summary:
        '**Discrete convolution** operates on discrete signals and 2D matrices of pixel values, forming the foundation for image filtering, feature extraction, and neural networks. Any shift-invariant linear system is completely characterized by its **impulse response**.',
      numberedPoints: [
        String.raw`**1D Impulse Decomposition**: Represent any 1D discrete signal $f$ as a weighted sum of shifted unit impulses $e_0$ (basis vector centered at the origin): $f = \sum_i f_i \operatorname{Shift}(e_0, i)$.`,
        String.raw`**Apply Linearity (Superposition & Scaling)**: Pass the sum through system $R$: $R(f) = R\!\left(\sum_i f_i \operatorname{Shift}(e_0, i)\right) = \sum_i R(f_i \operatorname{Shift}(e_0, i)) = \sum_i f_i R(\operatorname{Shift}(e_0, i))$.`,
        String.raw`**Apply Shift Invariance**: Move the shift outside the response operator: $R(\operatorname{Shift}(e_0, i)) = \operatorname{Shift}(R(e_0), i)$.`,
        String.raw`**Define 1D Impulse Response** $g = R(e_0)$: Substituting $g$ gives $R(f) = \sum_i f_i \operatorname{Shift}(g, i) = g * f$, combining $f$ and $g$ by summing shifted, scaled copies of $g$ weighted by $f_i$.`,
        String.raw`**2D Arrays & 2D Impulse Response**: Work with 2D matrices where element $(i, j)$ of array $D$ is $D_{ij}$ ($i$ row index, $j$ column index). Let $G$ be the system's response to the 2D unit impulse $E_{00}$. Then the system's response to any arbitrary 2D image $F$ is obtained by convolving $F$ with $G$: $R = G * F$ (also written $R = G * H$ in slide array notation).`,
      ],
      formulas: [
        {
          id: 'm2-f-1d-impulse-rep',
          label: '1D Discrete Signal via Shifted Unit Impulse',
          latex: String.raw`f = \sum_i f_i \operatorname{Shift}(e_0, i)`,
          where: [
            String.raw`$f_i$: Discrete value of signal $f$ at index $i$`,
            String.raw`$e_0$: 1D unit impulse (basis vector) centered at the origin`,
            String.raw`$\operatorname{Shift}(e_0, i)$: Unit impulse shifted to position $i$`,
          ],
        },
        {
          id: 'm2-f-1d-derivation',
          label: 'Derivation of 1D Discrete Convolution R(f) = g * f',
          latex: String.raw`\begin{aligned}
R(f) &= R\!\left(\sum_i f_i \operatorname{Shift}(e_0, i)\right) \\
     &= \sum_i R\!\left(f_i \operatorname{Shift}(e_0, i)\right) = \sum_i f_i R\!\left(\operatorname{Shift}(e_0, i)\right) \\
     &= \sum_i f_i \operatorname{Shift}\!\left(R(e_0), i\right) \\
     &= \sum_i f_i \operatorname{Shift}(g, i) = g * f \qquad \text{where } g = R(e_0)
\end{aligned}`,
          where: [
            String.raw`$g = R(e_0)$: Impulse response of the 1D shift-invariant linear system`,
            String.raw`$g * f$: 1D discrete convolution of impulse response $g$ with input signal $f$`,
          ],
          examNote: String.raw`Memorize this exact 4-line derivation for Q9 — clearly label each step: (1) impulse expansion, (2) superposition & scaling, (3) shift invariance, (4) substitute $g = R(e_0)$.`,
        },
        {
          id: 'm2-f-2d-discrete-conv',
          label: '2D Discrete Convolution Formula',
          latex: String.raw`R_{ij} = \sum_{u,v} G_{i-u,\, j-v} F_{uv}, \qquad R = G * F`,
          where: [
            String.raw`$G$: System response to the 2D unit impulse $E_{00}$ (2D impulse response)`,
            String.raw`$F$: Arbitrary 2D input stimulus (image array) with elements $F_{uv}$`,
            String.raw`$R_{ij}$: Output array value at row $i$, column $j$ (slides also note $R = G * H$ for two arrays)`,
          ],
        },
      ],
      examTip:
        'For Q9 and Q10, state explicitly how knowing the single impulse response ($g = R(e_0)$ in 1D or $G = R(E_{00})$ in 2D) lets us predict the output for ANY input stimulus via convolution.',
    },

    {
      id: 'm2-continuous-convolution',
      title: 'Continuous Convolution',
      slideRef: 'Slides 16–18',
      summary:
        'The same linearity and shift-invariance framework extends to continuous signals by approximating a continuous input as a weighted sum of shifted narrow box functions.',
      points: [
        String.raw`**Linearity Property**: $R(kf) = kR(f)$.`,
        String.raw`**Continuous Shift Operator & Shift Invariance**: Shifting $f$ by continuous offset $c$ is defined as $\operatorname{Shift}(f, c) = f(u - c)$, and shift invariance gives $R(\operatorname{Shift}(f, c)) = \operatorname{Shift}(R(f), c)$.`,
        String.raw`**Box Function Approximation**: Approximate the continuous input function as a weighted sum of narrow box functions $\operatorname{box}_\epsilon$ shifted to locations $x_i$: $\sum_i f_i \operatorname{Shift}(\operatorname{box}_\epsilon, x_i)$.`,
        String.raw`**Scaling by** $\epsilon$: Applying linearity, shift invariance, and rewriting $\operatorname{box}_\epsilon = \frac{\operatorname{box}_\epsilon}{\epsilon}\cdot\epsilon$ pulls the factor $\epsilon$ outside $R$, setting up the continuous convolution form.`,
      ],
      formulas: [
        {
          id: 'm2-f-cont-shift',
          label: 'Continuous Shift Operator & Shift Invariance',
          latex: String.raw`\operatorname{Shift}(f, c) = f(u - c), \qquad R(\operatorname{Shift}(f, c)) = \operatorname{Shift}(R(f), c)`,
          where: [
            String.raw`$c$: Continuous shift amount along coordinate $u$`,
            String.raw`$R$: Continuous shift-invariant linear system`,
          ],
        },
        {
          id: 'm2-f-cont-box-derivation',
          label: 'Continuous Box-Function Approximation Derivation',
          latex: String.raw`\begin{aligned}
R\!\left(\sum_i f_i \operatorname{Shift}(\operatorname{box}_\epsilon, x_i)\right)
  &= \sum_i R\!\left(f_i \operatorname{Shift}(\operatorname{box}_\epsilon, x_i)\right)
   = \sum_i f_i R\!\left(\operatorname{Shift}(\operatorname{box}_\epsilon, x_i)\right) \\
  &= \sum_i f_i \operatorname{Shift}\!\left(R\!\left(\frac{\operatorname{box}_\epsilon}{\epsilon}\epsilon\right), x_i\right)
   = \sum_i f_i \operatorname{Shift}\!\left(R\!\left(\frac{\operatorname{box}_\epsilon}{\epsilon}\right), x_i\right)\epsilon
\end{aligned}`,
          where: [
            String.raw`$\operatorname{box}_\epsilon$: Narrow box function of width $\epsilon$`,
            String.raw`$x_i$: Shift location of the $i$-th box element weighted by $f_i$`,
          ],
          examNote: String.raw`Notice how linearity extracts both $f_i$ and the scalar width $\epsilon$ outside the response operator $R$.`,
        },
      ],
    },

    {
      id: 'm2-edge-effects',
      title: 'Edge Effects in Discrete Convolutions',
      slideRef: 'Slide 19',
      summary:
        'At the borders of a finite image, a convolution kernel extends beyond the available pixels. **Padding** adds extra rows and columns around the image edges to preserve dimensions, creating a trade-off between two standard strategies.',
      points: [
        '**Padding Definition**: In image processing, padding refers to adding extra rows and columns around the edges of an image to maintain image dimensions after applying filters.',
      ],
      table: {
        title: 'Handling Boundary / Edge Effects in Discrete Convolutions (Slide 19)',
        headers: ['Strategy', 'How It Works', 'Advantage', 'Drawback'],
        rows: [
          [
            '**1. Ignore boundary locations**',
            'Compute outputs only at positions where all required input pixels under the kernel are available.',
            'Keeps output "honest" by avoiding artificial/padded pixel values.',
            'Output dimensions are smaller than input, so the image **shrinks** with repeated convolutions.',
          ],
          [
            '**2. Pad with constant values**',
            'Pad image boundaries with constant values (such as zeros or a fixed number) before convolving.',
            'Maintains the original image size and prevents shrinking.',
            'Introduces **sharp gradients** at the boundaries, making edges appear artificially abrupt.',
          ],
        ],
      },
      examTip:
        'Whenever asked about edge effects in convolution, contrast both strategies with their exact pros and cons: honest output vs. shrinking, and preserved size vs. artificial boundary gradients.',
    },

    {
      id: 'm2-sampling-aliasing',
      title: 'Sampling, Fourier Spectrum & Aliasing (Nyquist Theorem)',
      slideRef: 'Slides 20–25',
      summary:
        '**Sampling** converts a continuous image into digital form by measuring pixel values at regular discrete intervals. Insufficient sampling causes **aliasing**, where high-frequency details masquerade as lower frequencies.',
      points: [
        String.raw`**Fourier Phase vs. Magnitude Spectrum (Fig. 4.6, Slide 20)**: Swapping the magnitude spectra between a zebra and a cheetah image (with phase scaled from $-\pi$ dark to $\pi$ light) adds substantial noise, yet visual interpretation still follows the image whose **phase spectrum** was kept — showing that the **phase spectrum is more important for perception than the magnitude spectrum**.`,
        '**Checkerboard Sampling Phenomena (Fig. 4.7, Slide 22)**: Dense sampling (top checkerboards) accurately captures the checkerboard pattern, while sparse sampling (bottom checkerboards) falsely suggests fewer checks than actually exist. Two key phenomena emerge: (1) successful sampling schemes sample often enough; (2) unsuccessful sampling schemes cause **high-frequency information to appear as lower-frequency information** (aliasing).',
        '1D and 2D Sampling Operators (Figs. 4.8 & 4.9, Slide 23): `Sample_1D` takes a 1D continuous function and returns an infinite-dimensional vector of values at integer sample points (both negative and positive indices). `Sample_2D` takes a 2D continuous surface function and returns a 2D array of sampled heights at integer grid locations.',
        '**Aliasing & Resampling Issues (Slide 24)**: Aliasing is distortion or artifacts caused when high-frequency signals (fine details, edges, textures) are sampled at an insufficient resolution during acquisition, resizing, or transformation. Shrinking an image by simply taking every $k$-th pixel without preprocessing causes aliasing.',
        '**Need for Low-Pass Filtering Before Resampling (Slide 24)**: To prevent aliasing before downsampling, remove high-frequency components exceeding the new sampling frequency by applying a **low-pass filter** to smooth the image first.',
        '**Frequency-Domain Shifted Copies (Fig. 4.10, Slide 25)**: The Fourier transform of a sampled signal is a sum of copies of the original signal\'s Fourier transform, shifted by multiples of the sampling frequency. If shifted copies **do not intersect**, multiplying by a box filter isolates one clean copy and the Inverse Fourier Transform reconstructs the original signal. If copies **do intersect**, overlapping regions add together and cannot be separated — the signal has **aliased**.',
        '**Practical Limitation of Ideal Frequency Filtering (Slide 25)**: In theory, exact low-pass filtering multiplies the image\'s Fourier transform by a scaled 2D bar/box function, removing frequencies beyond the cutoff; however, applying such an ideal filter in practice is computationally expensive and often impractical.',
      ],
      formulas: [
        {
          id: 'm2-f-1d-sampling',
          label: '1D Signal Sampling & Sampling Frequency',
          latex: String.raw`f[n] = f(nT), \qquad f_s = \frac{1}{T}`,
          where: [
            String.raw`$f(t)$: 1D continuous signal`,
            String.raw`$T$: Sampling period (seconds between consecutive samples)`,
            String.raw`$f[n]$: Discrete sample at the $n$-th interval ($n = 0, 1, 2, \dots$)`,
            String.raw`$f_s$: Sampling frequency in samples per second (Hz)`,
          ],
        },
        {
          id: 'm2-f-nyquist',
          label: "Nyquist's Sampling Theorem",
          latex: String.raw`f_s \ge 2 f_{\max}`,
          where: [
            String.raw`$f_s$: Sampling rate (sampling frequency)`,
            String.raw`$f_{\max}$: Highest frequency component present in the signal`,
          ],
          examNote:
            'To avoid aliasing, the sampling rate must be at least twice the highest frequency in the signal; otherwise smooth with a low-pass filter before downsampling.',
        },
      ],
      diagram: {
        id: 'diag-m2-aliasing',
        title: 'Frequency-Domain Shifted Copies: Clean Reconstruction vs. Aliasing (Fig. 4.10)',
        caption:
          'Sampling replicates the Fourier spectrum at intervals of the sampling frequency. Non-overlapping copies (left) allow exact recovery via a box low-pass filter and Inverse Fourier Transform; overlapping copies (right) add together, causing aliasing.',
        type: 'aliasing-spectrum',
      },
      examTip: String.raw`Remember the three pillars of Sampling & Aliasing from the slides: (1) phase > magnitude for perception (Fig. 4.6), (2) Nyquist condition $f_s \ge 2f_{\max}$ + low-pass filtering before downsampling, and (3) non-intersecting vs. intersecting spectral copies (Fig. 4.10).`,
      labPreset: {
        label: 'Test Nyquist Sampling & Aliasing in 3D',
        presetId: 'sampling',
      },
    },

    {
      id: 'm2-filters-templates-tv',
      title: 'Filters as Templates & Application: Controlling the Television',
      slideRef: 'Slides 26–29',
      summary:
        'Filters act as natural pattern detectors because **filters respond most strongly to pattern elements that look like the filter**. This principle powers template-matching applications such as gesture-based television control.',
      points: [
        String.raw`**Derivative-of-Gaussian Templates (Fig. 4.15, Slide 26)**: Smoothed derivative-of-Gaussian filters respond strongly wherever the intensity derivative is large. The left kernel ($x$-derivative) looks like a **vertical light blob next to a vertical dark blob** (detecting large horizontal $x$-changes), while the right kernel ($y$-derivative) looks like a **horizontal light blob above a horizontal dark blob** (detecting large vertical $y$-changes).`,
        '**State Machine UI Model (Slides 27–28)**: A television user interface is modeled as a **state machine** with distinct states (e.g., menu, channel selection) and transitions triggered by a small set of events — **button presses** (power, volume, channel) and **pointer motions** (menu navigation).',
        '**Role of Vision**: Computer vision detects these gesture events from the camera feed to drive state transitions.',
        '**Hand Detection (Freeman et al., 1998; Slides 28–29)**: Recognizes an open hand held up in a specific position and orientation to turn the television on.',
        '**Constant Distance Simplification**: Assumes the user sits or stands at a roughly constant distance from the camera so the hand size in the image remains predictable.',
        '**Normalized Correlation for Hand Recognition**: Computes a **normalized correlation** score between the input image and a predefined hand template; regions with high correlation scores identify the hand location.',
        '**Gesture Control Sequence (Fig. 4.16, Slide 29)**: Moving the open hand sideways tracks an on-screen slider to control volume or channel, and a closed hand turns the television off.',
      ],
      table: {
        title: 'Freeman et al. (1998) Television Control State Sequence (Fig. 4.16)',
        headers: ['Stage', 'User Action / Vision Event', 'Television System Response'],
        rows: [
          ['**(a) Asleep**', 'System watches the user passively.', 'TV remains off, monitoring for an open hand.'],
          ['**(b) Wake / Power On**', 'User holds up an **open hand** (detected via normalized correlation).', 'TV turns on and displays the on-screen UI panel.'],
          ['**(c) Focus Tracking**', 'User moves the open hand.', 'Interface focus tracks hand movement.'],
          ['**(d) Slider Control**', 'User moves the open hand sideways.', 'Adjusts the volume or channel slider.'],
          ['**(e) Power Off**', 'User shows a **closed hand**.', 'Turns the television set off.'],
        ],
      },
      examTip:
        'For the TV control application, always mention Freeman et al. (1998), the state machine model, constant distance assumption, normalized correlation template matching, and the open-hand / sideways-motion / closed-hand gestures.',
    },

    {
      id: 'm2-gradient-edges',
      title: 'Gradient-Based Edge Detectors (Algorithm 5.1)',
      slideRef: 'Slide 30',
      summary:
        '**Gradient-based edge detectors** locate edges — significant changes in intensity or color that often correspond to object boundaries — by computing the **gradient of pixel intensity** to identify regions of abrupt change.',
      points: [
        '**Why Curve Extraction Is Needed**: The gradient magnitude is typically large along a **thick trail** in the image, whereas true occluding contours are thin **curves**. Therefore, edge detection must trace a curve of the most distinctive points (**local maxima**) along that thick gradient trail.',
      ],
      algorithm: {
        title: 'Algorithm 5.1: Gradient-Based Edge Detection',
        steps: [
          'Form an estimate of the image gradient',
          'Compute the gradient magnitude',
          'While there are points with high gradient magnitude that have not been visited:',
          '    Find a start point that is a local maximum in the direction perpendicular to the gradient, erasing points that have been checked',
          '    While possible, expand a chain through the current point by:',
          '        1) predicting a set of next points, using the direction perpendicular to the gradient',
          '        2) finding which (if any) is a local maximum in the gradient direction',
          '        3) testing if the gradient magnitude at the maximum is sufficiently large',
          '        4) leaving a record that the point and neighbors have been visited',
          '        record the next point, which becomes the current point',
          '    end',
          'end',
        ],
      },
      examTip:
        'Write Algorithm 5.1 cleanly with its two nested While loops and the 4 numbered chain-expansion steps: predict next points (perpendicular to gradient), find local maximum (in gradient direction), test magnitude threshold, and mark visited.',
      labPreset: {
        label: 'Inspect Edge Gradient Response in 3D',
        presetId: 'convolution',
      },
    },
  ],

  importantQuestions: [
    {
      id: 'm2-q1',
      number: 1,
      question: 'Define a linear filter. Explain its two key properties: linearity and shift invariance.',
      marksHint: '6–8 Marks',
      slideRef: 'Slides 2–3',
      linkedSectionId: 'm2-linear-filters',
      directAnswerIntro:
        'In computer vision, a **linear filter** is an image processing filter that applies a linear transformation to an image so that every output pixel value is computed as a **weighted sum of input pixel values** from a defined neighborhood around the pixel being processed. Linear filters are widely used for smoothing, edge detection, and noise reduction.',
      structuredPoints: [
        {
          heading: '1. Definition & Neighborhood Averaging Example',
          paragraph: String.raw`For a pixel at coordinates $(i, j)$, an averaging linear filter averages all pixels inside a $(2k+1) \times (2k+1)$ neighborhood block around $(i, j)$:`,
          latex: String.raw`R_{ij} = \frac{1}{(2k+1)^2} \sum_{u=i-k}^{i+k} \sum_{v=j-k}^{j+k} F_{uv}`,
          where: [
            String.raw`$R_{ij}$: Output pixel value at target coordinates $(i, j)$`,
            String.raw`$F_{uv}$: Input pixel values within the $(2k+1) \times (2k+1)$ neighborhood`,
          ],
          bullets: [
            '**Common examples (Slide 3)**: **Gaussian blur** (smooths the image, softening edges and reducing noise) and **Sobel edge detection** (highlights object/building edges).',
          ],
        },
        {
          heading: '2. Property 1 — Linearity (Linear Filtering)',
          bullets: [
            'Linear filters are **linear**, meaning that applying the filter to a sum of images yields the exact same result as summing the filtered outputs of the individual images.',
            'This property is known as **linear filtering**.',
          ],
        },
        {
          heading: '3. Property 2 — Shift Invariance',
          bullets: [
            'Linear filters are **shift-invariant**, meaning the output pixel value depends solely on the pattern of pixel values within the local neighborhood and **not** on the specific spatial position of that neighborhood in the image.',
            'Thus, identical local visual patterns located anywhere in the image produce identical filter responses.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m2-q1',
        title: 'Linear Filter Neighborhood Weighting & Filtering Effects',
        type: 'linear-filter-overview',
        caption: 'Each output pixel R(i, j) is a weighted linear combination of its (2k+1)×(2k+1) neighborhood; kernel choice yields smoothing (Gaussian) or edge detection (Sobel).',
      },
    },

    {
      id: 'm2-q2',
      number: 2,
      question: 'What is a convolution kernel? Write the 2D convolution formula and explain each term.',
      marksHint: '6–8 Marks',
      slideRef: 'Slide 4',
      linkedSectionId: 'm2-convolution',
      directAnswerIntro:
        'A **convolution kernel** (also called a **filter mask**) is a small array of weights used in a neighborhood operation to compute each output pixel value by weighting every pixel relative to its neighbors during image filtering.',
      structuredPoints: [
        {
          heading: '1. Convolution Kernel & Convolution Process',
          bullets: [
            '**Kernel of the filter**: Defines the local neighborhood weights applied to input pixels around each target location.',
            '**Convolution**: The process of sliding the kernel across the image and computing the weighted sum at every pixel position.',
            '**Applications**: Fundamental in image processing for **blurring**, **sharpening**, and **edge detection**.',
          ],
        },
        {
          heading: '2. 2D Convolution Formula',
          paragraph: String.raw`Given an input image $F$ and a convolution kernel $H$, convolving $H$ with $F$ yields an output image $R$ whose $(i, j)$-th pixel value is:`,
          latex: String.raw`R_{ij} = \sum_{u,v} H_{i-u,\, j-v} F_{u,v}`,
          where: [
            String.raw`$R_{ij}$: Output pixel value at coordinates $(i, j)$ in output image $R$`,
            String.raw`$F_{u,v}$: Pixel intensity at coordinates $(u, v)$ in the input image $F$`,
            String.raw`$H_{i-u,\, j-v}$: Kernel weight from filter mask $H$, shifted appropriately for target pixel position $(i, j)$ (with flipped indices $i-u, j-v$)`,
            String.raw`$\sum_{u,v}$: Summation over all overlapping pixel coordinates $(u, v)$`,
          ],
        },
        {
          heading: '3. Interpretation of the Result',
          paragraph: String.raw`The statement "$H$ has been convolved with $F$ to yield $R$" indicates that the convolution process has applied the filter kernel $H$ across the input image $F$ to produce the filtered output image $R$.`,
        },
      ],
      diagram: {
        id: 'iq-m2-q2',
        title: '2D Discrete Convolution with a 3×3 Kernel H',
        type: 'conv-kernel-grid',
        caption: 'The flipped 3×3 kernel H multiplies the local neighborhood in input image F and sums to produce output pixel R(i, j).',
      },
    },

    {
      id: 'm2-q3',
      number: 3,
      question: 'Explain smoothing by averaging. How does it reduce noise and detail in an image?',
      marksHint: '6–8 Marks',
      slideRef: 'Slides 2, 5',
      linkedSectionId: 'm2-smoothing-gaussian',
      directAnswerIntro:
        'In image processing, **smoothing** (or **blurring**) refers to techniques that reduce noise and fine detail in an image, making it appear less sharp. **Smoothing by averaging** achieves this by replacing each pixel with the uniform average of pixels in its surrounding neighborhood.',
      structuredPoints: [
        {
          heading: '1. Purpose of Smoothing',
          bullets: [
            'Reduces random noise in low-quality images.',
            'Prepares images for further analysis, such as **edge detection**, by suppressing minor intensity variations.',
          ],
        },
        {
          heading: '2. Neighborhood Averaging Mechanism',
          paragraph: String.raw`Each output pixel $R_{ij}$ is computed as the equal-weight average over a $(2k+1) \times (2k+1)$ square block around pixel $(i, j)$:`,
          latex: String.raw`R_{ij} = \frac{1}{(2k+1)^2} \sum_{u=i-k}^{i+k} \sum_{v=j-k}^{j+k} F_{uv}`,
          where: [
            String.raw`$F_{uv}$: Input pixel values inside the local $(2k+1) \times (2k+1)$ window`,
            String.raw`$\frac{1}{(2k+1)^2}$: Uniform weight dividing the sum by the total number of pixels in the block`,
          ],
        },
        {
          heading: '3. How It Reduces Noise and Detail (and Boxy Limitation)',
          bullets: [
            '**Noise & detail reduction**: Because each output pixel combines values from its entire local neighborhood, isolated noisy intensity spikes and rapid fine-scale details are averaged down with surrounding pixels, making the image smoother and less sharp.',
            '**Box averaging vs. Gaussian fuzzy blob (Slide 5)**: Using a uniform square (box) averaging kernel on textured images (such as grass/straw) introduces noticeable **boxy artifacts**. Using a fuzzy blob (**Gaussian**) kernel instead achieves cleaner smoothing without blocky artifacts.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m2-q3',
        title: 'Original Image vs. Box Averaging vs. Gaussian Smoothing',
        type: 'box-vs-gaussian-blur',
        caption: 'Uniform box averaging introduces blocky horizontal/vertical artifacts, whereas isotropic Gaussian weighting gives smooth, natural blur.',
      },
    },

    {
      id: 'm2-q4',
      number: 4,
      question: 'Write the formula for the symmetric Gaussian kernel Gσ(x,y). Explain the role of σ.',
      marksHint: '6–8 Marks',
      slideRef: 'Slides 6–7',
      linkedSectionId: 'm2-smoothing-gaussian',
      directAnswerIntro: String.raw`The **symmetric Gaussian kernel** $G_\sigma(x, y)$ provides a formal mathematical model for a smooth "fuzzy blob" kernel used to blur an image without the boxy artifacts of uniform averaging.`,
      structuredPoints: [
        {
          heading: '1. Symmetric Gaussian Kernel Formula',
          latex: String.raw`G_\sigma(x, y) = \frac{1}{2\pi\sigma^2} \exp\left(-\frac{x^2 + y^2}{2\sigma^2}\right)`,
          where: [
            String.raw`$x, y$: Spatial coordinates with the kernel centered at the origin $(0, 0)$`,
            String.raw`$\sigma$: Standard deviation of the Gaussian distribution`,
            String.raw`$\exp\!\left(-\frac{x^2+y^2}{2\sigma^2}\right)$: Exponential decay function that decreases symmetrically as $(x, y)$ moves away from the center`,
          ],
        },
        {
          heading: '2. Role of σ (Standard Deviation)',
          bullets: [
            String.raw`**Controls spread / width**: $\sigma$ is the standard deviation and directly controls the **spread** or **width** of the Gaussian bell function.`,
            String.raw`**Effect of larger** $\sigma$: Produces a wider, flatter bell curve that gives weight to more distant neighbors, resulting in stronger smoothing/blurring.`,
            String.raw`**Effect of smaller** $\sigma$: Produces a narrower, sharper peak concentrated near $(0, 0)$, giving lighter smoothing that preserves more local detail.`,
            String.raw`**Peak height scaling**: The prefactor $\frac{1}{2\pi\sigma^2}$ scales the peak value at $(0, 0)$ inversely with $\sigma^2$.`,
          ],
        },
        {
          heading: '3. Geometric Shape (3D Bell Surface)',
          bullets: [
            String.raw`In 3D, $G_\sigma(x, y)$ forms a symmetric **bell-shaped surface** whose height is highest at the center $(0, 0)$ and smoothly decreases toward zero as you move farther from the origin.`,
          ],
        },
      ],
      diagram: {
        id: 'iq-m2-q4',
        title: 'Symmetric 2D Gaussian Bell G_σ(x, y) & Effect of σ',
        type: 'gaussian-bell-sigma',
        caption: 'Peak height at (0, 0) scales inversely with σ²; small σ yields a narrow sharp bell (light blur), while large σ yields a wide flat bell (strong blur).',
      },
    },

    {
      id: 'm2-q5',
      number: 5,
      question: 'How is a discrete Gaussian kernel Hij obtained from the continuous Gaussian function?',
      marksHint: '6–8 Marks',
      slideRef: 'Slides 6–7',
      linkedSectionId: 'm2-smoothing-gaussian',
      directAnswerIntro: String.raw`Because digital images are stored on discrete pixel grids, the continuous symmetric Gaussian kernel $G_\sigma(x, y)$ is **discretized** into a finite $(2k+1) \times (2k+1)$ array of filter weights $H_{ij}$ suitable for discrete convolution.`,
      structuredPoints: [
        {
          heading: '1. Starting Continuous Gaussian Function',
          latex: String.raw`G_\sigma(x, y) = \frac{1}{2\pi\sigma^2} \exp\left(-\frac{x^2 + y^2}{2\sigma^2}\right)`,
        },
        {
          heading: '2. Discretization Steps',
          bullets: [
            String.raw`**Choose symmetric array size**: Select an integer parameter $k$ to construct a discrete kernel array of size $(2k+1) \times (2k+1)$. Using an odd dimension $(2k+1)$ ensures the kernel is **symmetric** around a single central element.`,
            String.raw`**Center the 1-indexed grid at the origin**: For 1-indexed array coordinates $i, j \in \{1, 2, \dots, 2k+1\}$, shift the coordinates by $(k + 1)$ so that the center cell $(i = k+1,\, j = k+1)$ corresponds to continuous origin $(x = 0,\, y = 0)$.`,
            String.raw`**Sample the continuous Gaussian**: Substitute $x = i - k - 1$ and $y = j - k - 1$ into $G_\sigma(x, y)$ to obtain each discrete entry $H_{ij}$.`,
          ],
        },
        {
          heading: '3. Discrete Gaussian Kernel Formula',
          latex: String.raw`H_{ij} = \frac{1}{2\pi\sigma^2} \exp\left(-\frac{(i - k - 1)^2 + (j - k - 1)^2}{2\sigma^2}\right)`,
          where: [
            String.raw`$H_{ij}$: $(i, j)$-th weight of the discrete Gaussian smoothing kernel (1-indexed)`,
            String.raw`$k$: Half-width parameter making the kernel size $(2k+1) \times (2k+1)$`,
            String.raw`$i, j$: Row and column indices in the discrete kernel array`,
            String.raw`$\sigma$: Standard deviation controlling the spread of the Gaussian filter`,
          ],
        },
      ],
      diagram: {
        id: 'iq-m2-q5',
        title: 'Discretizing G_σ(x, y) onto a (2k+1)×(2k+1) Kernel Grid H_ij',
        type: 'discrete-gaussian-grid',
        caption: 'Centering offset x = i − k − 1, y = j − k − 1 places the peak of the continuous Gaussian bell directly at cell (k+1, k+1).',
      },
    },

    {
      id: 'm2-q6',
      number: 6,
      question: 'Explain how finite differences are used to approximate image derivatives.',
      marksHint: '6–8 Marks',
      slideRef: 'Slides 8–9',
      linkedSectionId: 'm2-derivatives-finite-diff',
      directAnswerIntro:
        'Image derivatives measure the rate of change of pixel intensity across an image. Since digital images consist of discrete pixels rather than continuous functions, we cannot take an infinitesimal limit; instead, derivatives are approximated using **symmetric finite differences**, which can be implemented directly as a **convolution**.',
      structuredPoints: [
        {
          heading: '1. Continuous Partial Derivative Definition',
          paragraph: String.raw`For a continuous image function $f(x, y)$, the partial derivative with respect to $x$ is defined as a limit:`,
          latex: String.raw`\frac{\partial f}{\partial x} = \lim_{\epsilon \to 0} \frac{f(x + \epsilon, y) - f(x, y)}{\epsilon}`,
          bullets: [
            String.raw`In practical discrete image processing, we cannot let $\epsilon \to 0$ because pixel spacing is discrete.`,
          ],
        },
        {
          heading: '2. Symmetric Finite Difference Approximation',
          paragraph: String.raw`We estimate the partial derivative without taking a limit by computing the **symmetric finite difference** between adjacent pixels along the $x$-direction:`,
          latex: String.raw`\frac{\partial h}{\partial x} \approx h_{i+1, j} - h_{i-1, j}`,
          where: [
            String.raw`$h_{i+1, j}$: Image intensity at the adjacent pixel to the right in the $x$-direction`,
            String.raw`$h_{i-1, j}$: Image intensity at the adjacent pixel to the left in the $x$-direction`,
          ],
        },
        {
          heading: '3. Implementation via Convolution',
          paragraph: String.raw`This symmetric finite difference is equivalent to convolving the image with the $3 \times 3$ kernel $\mathcal{H}$:`,
          latex: String.raw`\mathcal{H} = \begin{bmatrix} 0 & 0 & 0 \\ 1 & 0 & -1 \\ 0 & 0 & 0 \end{bmatrix}`,
          bullets: [
            String.raw`Because convolution flips the kernel, applying $\mathcal{H}$ subtracts the left pixel value from the right pixel value, directly estimating the horizontal rate of change.`,
          ],
        },
      ],
      diagram: {
        id: 'iq-m2-q6',
        title: 'Symmetric Finite Difference Along the Horizontal x-Axis',
        type: 'finite-diff-strip',
        caption: 'Adjacent pixels h(i−1, j) and h(i+1, j) approximate the horizontal partial derivative ∂h/∂x ≈ h(i+1, j) − h(i−1, j).',
      },
    },

    {
      id: 'm2-q7',
      number: 7,
      question: 'Write the convolution kernel for computing the partial derivative with respect to x. Explain its use in edge detection.',
      marksHint: '6–8 Marks',
      slideRef: 'Slides 8–9',
      linkedSectionId: 'm2-derivatives-finite-diff',
      directAnswerIntro: String.raw`The partial derivative of an image with respect to $x$ can be computed using a $3 \times 3$ **convolution kernel** that implements the symmetric finite difference across adjacent horizontal pixels.`,
      structuredPoints: [
        {
          heading: '1. Convolution Kernel for Partial Derivative wrt x',
          paragraph: String.raw`The $3 \times 3$ convolution kernel $\mathcal{H}$ for computing $\frac{\partial h}{\partial x}$ is:`,
          latex: String.raw`\mathcal{H} = \begin{bmatrix} 0 & 0 & 0 \\ 1 & 0 & -1 \\ 0 & 0 & 0 \end{bmatrix}`,
        },
        {
          heading: '2. Symmetric Finite Difference & Kernel Flip Mechanism',
          paragraph: String.raw`This kernel realizes the symmetric finite difference approximation:`,
          latex: String.raw`\frac{\partial h}{\partial x} \approx h_{i+1, j} - h_{i-1, j}`,
          bullets: [
            String.raw`**Why the weights are** $[1,\; 0,\; -1]$: Remember that **convolution flips the kernel**! When flipped over the image neighborhood, $+1$ aligns with the pixel on the right ($h_{i+1, j}$) and $-1$ aligns with the pixel on the left ($h_{i-1, j}$).`,
            'Applying this kernel therefore subtracts the left pixel value from the right pixel value, estimating the partial derivative with respect to $x$.',
          ],
        },
        {
          heading: '3. Use in Edge Detection',
          bullets: [
            String.raw`**Uniform regions**: Where neighboring horizontal pixels have nearly equal intensities, $h_{i+1, j} - h_{i-1, j} \approx 0$ (weak/zero response).`,
            '**Rapid intensity transitions (edges)**: Where pixel values change abruptly in the horizontal direction, the derivative produces a large-magnitude response, highlighting vertical edges and object boundaries.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m2-q7',
        title: 'Step Edge Response of Partial Derivative Kernel H (∂/∂x)',
        type: 'conv-sliding',
        caption: 'Convolving [0 0 0; 1 0 −1; 0 0 0] across a 20 → 95 step edge yields 0 on uniform regions and a sharp +75 peak right on the vertical boundary.',
      },
    },

    {
      id: 'm2-q8',
      number: 8,
      question: 'Define a shift-invariant linear system. Explain superposition, scaling, and shift invariance.',
      marksHint: '8 Marks',
      slideRef: 'Slides 10–11',
      linkedSectionId: 'm2-shift-invariant-systems',
      directAnswerIntro:
        'A **shift-invariant linear system** (often called simply a **system**) is a device or imaging transformation that satisfies both **linearity** (superposition and scaling) and **shift invariance**. Convolution represents the exact effect of this entire class of systems.',
      structuredPoints: [
        {
          heading: '1. Superposition',
          paragraph:
            'The system response to the sum of two stimuli is equal to the sum of the individual responses to each stimulus:',
          latex: String.raw`R(f + g) = R(f) + R(g)`,
        },
        {
          heading: '2. Scaling (and Linearity)',
          paragraph:
            'The response to a zero input is zero. Taken together with superposition, the response to a scaled stimulus is simply a scaled version of the response to the original stimulus:',
          latex: String.raw`R(kf) = kR(f)`,
          bullets: [
            'A device that exhibits both **superposition** and **scaling** is called **linear**.',
          ],
        },
        {
          heading: '3. Shift Invariance',
          paragraph:
            'In a shift-invariant system, the response to a translated stimulus is simply a translation of the response to the original stimulus:',
          latex: String.raw`R(\operatorname{Shift}(f, k)) = \operatorname{Shift}(R(f), k)`,
          bullets: [
            '**Camera example (Slide 11)**: If a small light aimed at the center of a camera appears as a small bright blob, then moving the light to the periphery produces the exact same small bright blob, only translated.',
            '**Importance in image processing**: Ensures that visual features are recognized consistently regardless of their position in the field of view.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m2-q8',
        title: 'Physical Illustration of Shift Invariance (Slide 11)',
        type: 'shift-invariance-camera',
        caption: 'Translating the point light source by (Δx, Δy) produces the exact same output blob shifted by the identical offset.',
      },
    },

    {
      id: 'm2-q9',
      number: 9,
      question: 'Derive the relation R(f)=g∗f from the properties of a shift-invariant linear system.',
      marksHint: '8–10 Marks',
      slideRef: 'Slides 12–14',
      linkedSectionId: 'm2-discrete-convolution',
      directAnswerIntro:
        'Using only **linearity** (superposition and scaling) and **shift invariance**, we can prove that the response $R(f)$ of any 1D discrete shift-invariant linear system to an arbitrary input signal $f$ is the discrete convolution $g * f$ of its **impulse response** $g$ with $f$.',
      structuredPoints: [
        {
          heading: 'Step 1 — Represent Discrete Input f Using Unit Impulse e0',
          paragraph: String.raw`Express any 1D discrete signal $f$ as a weighted sum of shifted versions of the unit impulse (basis vector) $e_0$ centered at the origin:`,
          latex: String.raw`f = \sum_i f_i \operatorname{Shift}(e_0, i)`,
          where: [
            String.raw`$f_i$: Value of signal $f$ at index $i$`,
            String.raw`$e_0$: Unit impulse centered at the origin`,
            String.raw`$\operatorname{Shift}(e_0, i)$: Unit impulse shifted to position $i$`,
          ],
        },
        {
          heading: 'Step 2 — State System Properties',
          bullets: [
            String.raw`**Shift invariance**: $R(\operatorname{Shift}(f, k)) = \operatorname{Shift}(R(f), k)$`,
            String.raw`**Linearity (superposition & scaling)**: $R(f + h) = R(f) + R(h)$ and $R(kf) = kR(f)$`,
          ],
        },
        {
          heading: 'Step 3 — Substitute f and Apply Linearity',
          paragraph: String.raw`Apply the system response $R$ to the impulse expansion, then expand using superposition and pull out the scalar weights $f_i$ using scaling:`,
          latex: String.raw`R(f) = R\!\left(\sum_i f_i \operatorname{Shift}(e_0, i)\right) = \sum_i R\!\left(f_i \operatorname{Shift}(e_0, i)\right) = \sum_i f_i R\!\left(\operatorname{Shift}(e_0, i)\right)`,
        },
        {
          heading: 'Step 4 — Apply Shift Invariance',
          paragraph: String.raw`By shift invariance, $R(\operatorname{Shift}(e_0, i)) = \operatorname{Shift}(R(e_0), i)$, so:`,
          latex: String.raw`R(f) = \sum_i f_i \operatorname{Shift}\!\left(R(e_0), i\right)`,
        },
        {
          heading: 'Step 5 — Substitute Impulse Response g = R(e0)',
          paragraph: String.raw`Let $g = R(e_0)$ denote the **impulse response** of the system. Substituting $g$ gives the 1D discrete convolution relation:`,
          latex: String.raw`R(f) = \sum_i f_i \operatorname{Shift}(g, i) = g * f`,
          bullets: [
            'Hence, the output $R(f)$ is formed by summing shifted and scaled copies of the impulse response $g$, weighted by the values $f_i$ of the input signal.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m2-q9',
        title: 'Impulse Decomposition & LSI Convolution Derivation: R(f) = g * f',
        type: 'lsi-impulse-derivation',
        caption: 'Superposition, scaling, and shift invariance map shifted input impulses directly to summed shifted impulse responses g = R(e₀).',
      },
    },

    {
      id: 'm2-q10',
      number: 10,
      question: 'Write the 1D and 2D discrete convolution formulas. Explain the role of the impulse response.',
      marksHint: '8 Marks',
      slideRef: 'Slides 12–15',
      linkedSectionId: 'm2-discrete-convolution',
      directAnswerIntro:
        'Discrete convolution expresses the output of any shift-invariant linear system in 1D (signals) or 2D (images) directly in terms of its **impulse response** and the input stimulus.',
      structuredPoints: [
        {
          heading: '1. 1D Discrete Convolution Formula',
          paragraph: String.raw`For a 1D discrete input signal $f$ with values $f_i$ and 1D impulse response $g = R(e_0)$:`,
          latex: String.raw`R(f) = \sum_i f_i \operatorname{Shift}(g, i) = g * f`,
          where: [
            String.raw`$f_i$: Discrete signal value at index $i$`,
            String.raw`$g = R(e_0)$: 1D impulse response (system response to unit impulse $e_0$ at the origin)`,
            String.raw`$\operatorname{Shift}(g, i)$: Impulse response shifted to index $i$`,
          ],
        },
        {
          heading: '2. 2D Discrete Convolution Formula',
          paragraph: String.raw`For a 2D image array $F$ with elements $F_{uv}$ and 2D impulse response $G = R(E_{00})$, the output pixel $R_{ij}$ at row $i$ and column $j$ is:`,
          latex: String.raw`R_{ij} = \sum_{u,v} G_{i-u,\, j-v} F_{uv}, \qquad R = G * F`,
          where: [
            String.raw`$G$: System response to the 2D unit impulse $E_{00}$`,
            String.raw`$F_{uv}$: Input image pixel value at coordinates $(u, v)$`,
            String.raw`$R_{ij}$: Output array element computed as the weighted sum of overlapping shifted values of $G$ and $F$ (slides also note $R = G * H$ for two arrays)`,
          ],
        },
        {
          heading: '3. Role of the Impulse Response',
          bullets: [
            String.raw`**Complete characterization of the system**: In 1D, the impulse response $g = R(e_0)$ is the system's output when given a single unit impulse $e_0$ at the origin; in 2D, $G = R(E_{00})$ is the response to the 2D unit impulse $E_{00}$.`,
            String.raw`**Predicting response to any arbitrary stimulus**: Because any discrete input can be broken down into weighted, shifted unit impulses, knowing the impulse response $g$ (or $G$) alone lets us compute the system's response to **any** arbitrary input signal $f$ (or image $F$) simply by convolving the input with the impulse response.`,
            '**Acts as the convolution kernel**: The impulse response supplies the exact shifting weights applied across the image in filtering, feature extraction, and neural networks.',
          ],
        },
      ],
      diagram: {
        id: 'iq-m2-q10',
        title: '2D Unit Impulse E₀₀, Impulse Response G = R(E₀₀) & Convolution G * F',
        type: 'impulse-response-2d',
        caption: 'Passing a single 2D unit impulse E₀₀ through an LSI system reveals G, which completely characterizes R(F) = G * F for any input image F.',
      },
    },
  ],
};
