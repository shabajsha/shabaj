import type { ResearchProject } from "@/lib/types";

// Research projects, newest first. The first non-draft entry is featured on the home page.
//
// Sources: Resume_SWE_v2.tex (Experience), "Honours Project 2026.pdf" (results tables, next
// steps) and the public Summer Project Report 2026.
//
// Double-blind rule: the multi-view segmentation paper is under review. Don't name its title
// or venue here (this file is public on GitHub) until Prof. Garg says it's fine.
// Keep the industry sponsor unnamed.

export const research: ResearchProject[] = [
  {
    slug: "material-aware-3d-perception",
    title: "Material-aware instance segmentation and 3D reconstruction for robotic manipulation",
    kicker: "B.Tech Honours research",
    status: "ongoing",
    period: "Apr 2026 – present",
    group: "Robotics Research Center (RRC)",
    affiliation: "IIIT Hyderabad",
    advisor: "Prof. Sourav Garg",
    programme: "B.Tech Honours",
    summary:
      "A robot asked to pick up “the metal can behind the cereal box” needs more than 2D masks. It needs every object as a separate 3D instance that stays consistent across viewpoints, along with properties like its parts and material, even when the table is crowded. My honours work sits in that perception layer: measuring where open-vocabulary 3D pipelines break down in clutter, and building part- and material-aware 3D masks for a manipulation robot.",
    motivation: [
      "Open-vocabulary vision models can now find objects they were never trained on, straight from a text prompt. But they look at one image at a time, so the same object gets a slightly different mask from every viewpoint.",
      "Lift those masks into 3D and the disagreements pile up: boundaries blur, neighbouring objects bleed into each other and occluded parts go missing. For grasping, those are exactly the details that matter.",
    ],
    problem: [
      "How do you get consistent, object-level 3D instances from a handful of RGB-D views of a cluttered tabletop, reliably enough to plan a grasp?",
      "And beyond what an object is: which part of it to hold, and what it is made of.",
    ],
    progress: [
      "Benchmarked ConceptGraphs as a baseline on 520 RGB-D scenes from GraspClutter6D (500) and HouseCat6D (20) for a multi-view 3D instance segmentation paper now under double-blind review, reporting precision, recall, F1, 3D IoU and AP.",
      "Traced a systematic error in that baseline to a 4 mm point jitter that caps 3D IoU at tabletop scale (see the finding below).",
      "Building perception for an industry-sponsored Vision-Language-Action (VLA) manipulation robot: part- and material-aware 3D masks from SAM 3, Qwen3-VL, SigLIP 2 and DINOv3.",
      // calibration code: github.com/Team-RRC-IIITH/Dataset-Collection-using-MC-Calib (Aug 2026);
      // annotation: the CVAT batches in the honours project's DataSet folder
      "Built the robot project's real-world dataset: synchronised capture from several Intel RealSense cameras, multi-camera calibration with ChArUco boards and MC-Calib, then annotation.",
    ],
    // Plans as of Dec 2026 (user, 4 Dec). Move items into `progress` only once there are results.
    next: [
      "Predicting grasps with GraspNet on the 3D instance maps from ConceptGraphs and from our multi-view segmentation method, to see which gives better grasps.",
      "Testing my own modifications to GraspNet against the original, with and without each change.",
      "Generating a synthetic cluttered-scene dataset in Isaac Sim and running the same grasp pipeline there, to report quantitative grasp results.",
      "Rebuilding real scenes as simulation-ready environments with SceneRig (Luo et al., 2026) and running GraspNet inside them.",
    ],
    pipeline: [
      {
        label: "Sparse RGB-D views",
        detail: "A few calibrated views of a cluttered tabletop.",
        status: "context",
      },
      {
        label: "Open-vocabulary 2D masks",
        detail: "SAM 3 and Grounded-SAM propose object masks in each view.",
        status: "focus",
      },
      {
        label: "Multi-view 3D fusion",
        detail: "Masks merge across views into 3D instances. I measure where this breaks.",
        status: "focus",
      },
      {
        label: "Parts and materials",
        detail: "Attributes from Qwen3-VL, SigLIP 2 and DINOv3 features.",
        status: "focus",
      },
      {
        label: "Grasp and affordance",
        detail: "Deciding where and how to grasp each instance.",
        status: "next",
      },
      {
        label: "Language-guided action",
        detail: "A VLA policy acts on a natural-language instruction.",
        status: "context",
      },
    ],
    themes: [
      { label: "Open-vocabulary perception", status: "active" },
      { label: "Multi-view 3D instance segmentation", status: "active" },
      { label: "Semantic 3D scene understanding", status: "active" },
      { label: "Material- and part-aware segmentation", status: "active" },
      { label: "Grasp and affordance prediction", status: "next" },
      { label: "Synthetic data in Isaac Sim", status: "next" },
      // CONFIRM: no Gaussian Splatting or scene-update work found in the honours files yet.
      // Listed as reading/exploring only; remove if that's not accurate.
      { label: "Feature-enhanced Gaussian Splatting", status: "exploring" },
      { label: "Scene updates after interaction", status: "exploring" },
    ],
    finding: {
      headline: "4 mm",
      title: "A few millimetres of noise, and an IoU ceiling of 0.46",
      body: [
        "ConceptGraphs adds 4 mm of random jitter to every point so that its bounding-box fitting never fails on flat surfaces. At room scale that is about 0.4% of an object and harmless.",
        "On a tabletop it is 80% of an evaluation voxel. Every reconstructed surface gets blurred, and even a perfect segmentation could not score above 0.46 3D IoU.",
        "With the jitter removed (σ = 0), 3D IoU rose 19% on GraspClutter6D and 40% on HouseCat6D, and AP@50 on GraspClutter6D went from 0.04 to 0.37. Precision nearly doubled while recall fell, so the honest summary is a trade-off with a net F1 gain of 10–23%.",
      ],
      highlights: [
        { value: "0.46", label: "Best possible 3D IoU with the jitter on" },
        { value: "0.04 → 0.37", label: "AP@50 on GraspClutter6D with it removed" },
        { value: "+10–23%", label: "Net F1 gain, after the recall trade-off" },
      ],
      tables: [
        {
          caption: "GraspClutter6D, 500 scenes",
          columns: ["Metric", "σ = 4 mm", "σ = 0", "Δ", "Relative"],
          rows: [
            ["3D IoU", "0.3239", "0.3856", "+0.0617", "+19.0%"],
            ["Precision", "0.3910", "0.7723", "+0.3813", "+97.5%"],
            ["Recall", "0.6078", "0.3936", "−0.2142", "−35.2%"],
            ["F1", "0.4584", "0.5031", "+0.0447", "+9.7%"],
            ["AP@25", "0.6464", "0.6143", "−0.0322", "−5.0%"],
            ["AP@50", "0.0366", "0.3663", "+0.3297", "+901%"],
            ["AP", "0.0041", "0.1004", "+0.0963", "+2362%"],
          ],
        },
        {
          caption: "HouseCat6D, 20 scenes",
          columns: ["Metric", "σ = 4 mm", "σ = 0", "Δ", "Relative"],
          rows: [
            ["3D IoU", "0.4252", "0.5963", "+0.1711", "+40.2%"],
            ["Precision", "0.4696", "0.8370", "+0.3673", "+78.2%"],
            ["Recall", "0.7881", "0.6367", "−0.1514", "−19.2%"],
            ["F1", "0.5769", "0.7067", "+0.1299", "+22.5%"],
            ["AP@25", "0.8076", "0.8082", "+0.0006", "+0.1%"],
            ["AP@50", "0.2655", "0.6437", "+0.3783", "+142.5%"],
            ["AP", "0.0342", "0.3307", "+0.2965", "+867%"],
          ],
        },
      ],
    },
    links: [
      {
        label: "Camera calibration and capture code",
        href: "https://github.com/Team-RRC-IIITH/Dataset-Collection-using-MC-Calib",
      },
    ],
  },
  {
    slug: "open-vocabulary-3d-scene-graphs",
    title: "Open-vocabulary 3D scene graphs for tabletop clutter",
    kicker: "Summer research project",
    status: "completed",
    period: "Summer 2026",
    group: "Robotics Research Center (RRC)",
    affiliation: "IIIT Hyderabad",
    advisor: "Prof. Sourav Garg",
    collaborators: ["Soumo Roy", "Sourav Garg", "K. Madhava Krishna"],
    summary:
      "A summer project on building 3D semantic scene graphs that a language model could reason over. I set up an open-vocabulary perception stack (RAM++, Grounding DINO and SAM) on cluttered GraspClutter6D scenes, then worked through what goes wrong when those 2D masks are fused into 3D.",
    motivation: [
      "Language models can reason about space when they are handed the right structure: a graph of objects, their 3D extents and how they relate (on, inside, part of). ConceptGraphs builds such graphs from RGB-D video, but it was designed for room-scale scenes rather than dense tabletop clutter.",
    ],
    problem: [
      "Can an open-vocabulary 3D scene-graph pipeline produce clean, object-level nodes for a crowded bin of household objects?",
    ],
    progress: [
      "Integrated RAM++ for open-vocabulary tagging, Grounding DINO for boxes and SAM for masks inside the ConceptGraphs codebase, and ran the stack on GraspClutter6D.",
      "Traced the “ghosting” in fused point clouds to the dataset's four-camera rig, where frames switch between cameras with different intrinsics, and to a depth-scale mismatch. Built a synchronised proxy dataset from one stable camera to isolate the problem.",
      "On my advisors' feedback, moved the controlled evaluation to the Replica dataset and reproduced SegMASt3R instance-mapping baselines there, alongside GraspClutter6D.",
    ],
    limitations: [
      "Even after these fixes, the fused object point clouds on GraspClutter6D were not rigid enough to build a reliable scene graph on.",
    ],
    themes: [
      { label: "Open-vocabulary perception", status: "active" },
      { label: "3D scene graphs", status: "active" },
      { label: "RGB-D fusion", status: "active" },
    ],
    figures: [
      {
        before: {
          src: "/research/summer-2026/gc6d-rgb.webp",
          alt: "Top-down photo of a grey bin crowded with blue pitchers, cereal boxes and cans.",
          caption: "GraspClutter6D frame",
          width: 1600,
          height: 900,
        },
        after: {
          src: "/research/summer-2026/gc6d-open-vocab-masks.webp",
          alt: "The same bin with coloured masks and bounding boxes over each object.",
          caption: "RAM++ → Grounding DINO → SAM",
          width: 1600,
          height: 900,
        },
        caption:
          "Open-vocabulary 2D perception on dense clutter. RAM++ tags prompt Grounding DINO boxes, which SAM refines into per-object masks.",
      },
      {
        before: {
          src: "/research/summer-2026/gc6d-fusion-raw.webp",
          alt: "A tilted, smeared point cloud with overlapping red bounding boxes.",
          caption: "Raw fusion: smearing and ghosting",
          width: 911,
          height: 874,
        },
        after: {
          src: "/research/summer-2026/gc6d-fusion-refined.webp",
          alt: "A cleaner reconstruction of the bin and its objects viewed from above.",
          caption: "After synchronising to one camera",
          width: 1408,
          height: 874,
        },
        caption:
          "Fusing the masks into 3D. Switching between rig cameras and a depth-scale mismatch smeared the raw reconstruction; synchronising to one camera fixed most of it.",
      },
      {
        before: {
          src: "/research/summer-2026/replica-rgb.webp",
          alt: "A rendered office room with a lamp, a door, a window and a low cabinet.",
          caption: "Replica scene",
          width: 1200,
          height: 680,
        },
        after: {
          src: "/research/summer-2026/replica-segmast3r.webp",
          alt: "The same room with each surface and object painted a distinct colour.",
          caption: "SegMASt3R instance mapping",
          width: 1200,
          height: 680,
        },
        caption: "Reproducing SegMASt3R baselines on Replica, a controlled setting without rig noise.",
      },
    ],
    cover: {
      src: "/research/summer-2026/gc6d-open-vocab-masks.webp",
      alt: "Coloured object masks over a cluttered bin of household objects.",
      caption: "Open-vocabulary masks on GraspClutter6D",
      width: 1600,
      height: 900,
    },
    links: [
      { label: "Project report", href: "https://shabajsha.github.io/summer-project-report-2026/" },
    ],
  },
];
