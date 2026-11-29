
export const roadmapTracks = [
  {
    id: "foundations",
    title: "Engineering Foundations",
    subtitle: "Build strong fundamentals from absolute zero",
    category: "Foundation",
    color: "blue",
    subjects: [
      {
        id: "mathematics",
        title: "Engineering Mathematics",
        modules: [
          { title: "Basic Mathematics", topics: ["Number systems", "Fractions, ratios and percentages", "Powers and roots", "Algebraic expressions", "Linear and quadratic equations", "Logarithms", "Functions and graphs"] },
          { title: "Calculus", topics: ["Limits and continuity", "Differentiation", "Applications of derivatives", "Integration", "Definite integrals", "Partial derivatives", "Multiple integrals"] },
          { title: "Linear Algebra", topics: ["Matrices and determinants", "Rank of a matrix", "Systems of linear equations", "Eigenvalues and eigenvectors", "Vector spaces"] },
          { title: "Probability and Statistics", topics: ["Basic probability", "Conditional probability", "Bayes theorem", "Random variables", "Probability distributions", "Mean, variance and standard deviation", "Correlation and regression"] },
          { title: "Differential Equations", topics: ["First-order differential equations", "Higher-order linear equations", "Initial-value problems", "Applications of differential equations"] },
          { title: "Complex Variables and Numerical Methods", topics: ["Complex numbers", "Analytic functions", "Cauchy-Riemann equations", "Numerical solutions of equations", "Numerical integration"] }
        ]
      },
      {
        id: "physics",
        title: "Physics for Electronics",
        modules: [
          { title: "Basic Physics", topics: ["Units and dimensions", "Scalars and vectors", "Force and motion", "Work, energy and power", "Waves and oscillations"] },
          { title: "Electricity and Magnetism", topics: ["Electric charge", "Electric field", "Electric potential", "Current and voltage", "Resistance", "Magnetic fields", "Electromagnetic induction"] },
          { title: "Atomic and Semiconductor Physics", topics: ["Structure of atoms", "Electron energy levels", "Conductors, insulators and semiconductors", "Energy bands", "Intrinsic and extrinsic semiconductors", "Electron and hole movement"] }
        ]
      },
      {
        id: "electrical-basics",
        title: "Electrical and Electronics Basics",
        modules: [
          { title: "Electrical Fundamentals", topics: ["Charge, current, voltage and power", "Ohm's law", "Series and parallel circuits", "Kirchhoff's laws", "DC circuits", "AC fundamentals", "RMS and average values", "Frequency and phase"] },
          { title: "Passive Components", topics: ["Resistors and resistor ratings", "Capacitors and capacitance", "Inductors and inductance", "Transformers", "Component datasheets and markings"] },
          { title: "Circuit Analysis", topics: ["Voltage and current division", "Mesh analysis", "Nodal analysis", "Thevenin theorem", "Norton theorem", "Superposition theorem", "Maximum power transfer"] },
          { title: "Measurement and Safety", topics: ["Multimeter operation", "Oscilloscope fundamentals", "Function generator", "Power supply usage", "Grounding and polarity", "Electrical safety"] }
        ]
      },
      {
        id: "programming",
        title: "Programming Foundations",
        modules: [
          { title: "C Programming", topics: ["Programming fundamentals", "Variables and data types", "Operators", "Conditional statements", "Loops", "Functions", "Arrays and strings", "Pointers", "Structures and unions", "Memory management", "File handling", "Bitwise operations"] },
          { title: "Python Programming", topics: ["Python syntax", "Variables and data types", "Conditions and loops", "Functions", "Lists, tuples, sets and dictionaries", "Files and exceptions", "Object-oriented programming", "NumPy fundamentals", "Matplotlib fundamentals"] },
          { title: "Computer Science Basics", topics: ["Number representation", "Binary and hexadecimal", "Data structures", "Algorithms", "Time and space complexity", "Git and GitHub", "Linux command line"] }
        ]
      }
    ]
  },
  {
    id: "gate",
    title: "GATE ECE 2028",
    subtitle: "Complete Electronics and Communication Engineering examination preparation",
    category: "GATE",
    color: "violet",
    subjects: [
      {
        id: "gate-maths",
        title: "Engineering Mathematics",
        modules: [
          { title: "Linear Algebra", topics: ["Matrix algebra", "Systems of linear equations", "Eigenvalues and eigenvectors"] },
          { title: "Calculus", topics: ["Functions of one variable", "Limit and continuity", "Differentiation", "Mean value theorems", "Definite and improper integrals", "Partial derivatives", "Multiple integrals", "Vector identities", "Directional derivatives", "Line, surface and volume integrals", "Stokes, Gauss and Green theorems"] },
          { title: "Differential Equations", topics: ["First-order equations", "Higher-order linear differential equations", "Cauchy-Euler equations", "Initial and boundary value problems"] },
          { title: "Complex Variables", topics: ["Analytic functions", "Cauchy-Riemann equations", "Cauchy's integral theorem", "Cauchy's integral formula", "Taylor and Laurent series", "Residue theorem"] },
          { title: "Probability and Statistics", topics: ["Probability axioms", "Conditional probability", "Bayes theorem", "Discrete random variables", "Continuous random variables", "Common distributions", "Mean and variance", "Conditional expectation"] }
        ]
      },
      {
        id: "gate-networks",
        title: "Networks, Signals and Systems",
        modules: [
          { title: "Network Theory", topics: ["Circuit elements and sources", "Kirchhoff's laws", "Network theorems", "Transient response of circuits", "Sinusoidal steady-state analysis", "Resonance", "Coupled circuits", "Two-port networks", "Graph theory"] },
          { title: "Signals and Systems", topics: ["Continuous-time and discrete-time signals", "Signal operations", "Linear time-invariant systems", "Convolution", "Fourier series", "Fourier transform", "Laplace transform", "Z-transform", "Sampling theorem"] }
        ]
      },
      {
        id: "gate-devices",
        title: "Electronic Devices",
        modules: [
          { title: "Semiconductor Fundamentals", topics: ["Energy bands", "Carrier concentration", "Drift and diffusion currents", "Mobility and conductivity", "PN junction"] },
          { title: "Electronic Devices", topics: ["Diode characteristics", "BJT operation", "MOS capacitor", "MOSFET operation", "JFET fundamentals", "LED and photodiode", "Solar cell", "Device capacitances and switching characteristics"] }
        ]
      },
      {
        id: "gate-analog",
        title: "Analog Circuits",
        modules: [
          { title: "Diode Circuits", topics: ["Rectifiers", "Clippers and clampers", "Voltage regulators"] },
          { title: "Transistor Circuits", topics: ["BJT biasing", "MOSFET biasing", "Small-signal models", "Single-stage amplifiers", "Multistage amplifiers", "Frequency response", "Feedback amplifiers", "Oscillators"] },
          { title: "Operational Amplifiers", topics: ["Ideal and practical op-amp", "Inverting and non-inverting amplifiers", "Summing and difference amplifiers", "Integrators and differentiators", "Comparators", "Active filters"] }
        ]
      },
      {
        id: "gate-digital",
        title: "Digital Circuits",
        modules: [
          { title: "Digital Fundamentals", topics: ["Number systems", "Binary arithmetic", "Boolean algebra", "Logic gates", "Karnaugh maps", "Combinational circuits", "Multiplexers and decoders", "Adders and subtractors"] },
          { title: "Sequential Circuits", topics: ["Latches and flip-flops", "Counters", "Registers", "Finite-state machines", "Timing diagrams", "Setup and hold time", "Memory devices", "ADC and DAC"] }
        ]
      },
      {
        id: "gate-control",
        title: "Control Systems",
        modules: [
          { title: "Control Fundamentals", topics: ["Open-loop and closed-loop systems", "Transfer functions", "Block diagram reduction", "Signal flow graphs", "Time-domain analysis", "Stability", "Routh-Hurwitz criterion", "Root locus", "Bode plots", "Nyquist criterion", "State-space analysis"] }
        ]
      },
      {
        id: "gate-communication",
        title: "Communications",
        modules: [
          { title: "Analog Communication", topics: ["Amplitude modulation", "Frequency modulation", "Phase modulation", "Transmitters and receivers", "Noise in communication systems"] },
          { title: "Digital Communication", topics: ["Sampling and quantization", "PCM and delta modulation", "Digital modulation schemes", "Detection and estimation", "Information theory", "Error-control coding"] }
        ]
      },
      {
        id: "gate-em",
        title: "Electromagnetics",
        modules: [
          { title: "Electromagnetic Theory", topics: ["Electrostatics", "Magnetostatics", "Maxwell's equations", "Wave propagation", "Plane waves", "Reflection and refraction", "Transmission lines", "Waveguides", "Antennas"] }
        ]
      },
      {
        id: "gate-aptitude",
        title: "General Aptitude",
        modules: [
          { title: "Verbal Aptitude", topics: ["English grammar", "Vocabulary", "Reading comprehension", "Sentence completion"] },
          { title: "Quantitative and Analytical Aptitude", topics: ["Numerical computation", "Data interpretation", "Ratios and percentages", "Logical reasoning", "Spatial aptitude"] }
        ]
      }
    ]
  },
  {
    id: "digital-rtl",
    title: "Digital Design and RTL Engineering",
    subtitle: "Your primary specialisation — from logic gates to synthesizable RTL",
    category: "Primary Specialisation",
    color: "cyan",
    subjects: [
      {
        id: "digital-logic",
        title: "Digital Logic Design",
        modules: [
          { title: "Number Systems and Codes", topics: ["Binary, octal and hexadecimal", "Signed number representation", "1's and 2's complement", "Binary arithmetic", "BCD and Gray code", "Fixed-point representation"] },
          { title: "Boolean Logic", topics: ["Boolean postulates", "Boolean theorems", "De Morgan's laws", "Canonical forms", "SOP and POS", "Karnaugh maps", "Quine-McCluskey method"] },
          { title: "Combinational Design", topics: ["Logic gates", "Adders and subtractors", "Comparators", "Multiplexers", "Demultiplexers", "Encoders and decoders", "Priority encoders", "ALU design"] },
          { title: "Sequential Design", topics: ["Latches", "SR, D, JK and T flip-flops", "Registers", "Shift registers", "Counters", "Finite-state machines", "Mealy and Moore machines"] },
          { title: "Timing and Memory", topics: ["Propagation delay", "Setup and hold time", "Clock skew", "Clock domain basics", "SRAM and DRAM fundamentals", "ROM and memory organisation"] }
        ]
      },
      {
        id: "computer-architecture",
        title: "Computer Architecture and Microarchitecture",
        modules: [
          { title: "Processor Fundamentals", topics: ["Instruction set architecture", "Datapath and control unit", "Instruction execution cycle", "Register files", "ALU architecture"] },
          { title: "Processor Design", topics: ["Single-cycle processor", "Multi-cycle processor", "Pipelining", "Pipeline hazards", "Forwarding and stalls", "Branch prediction basics"] },
          { title: "Memory and Interconnect", topics: ["Memory hierarchy", "Cache organisation", "Cache mapping", "Virtual memory basics", "Bus protocols", "AMBA overview: APB, AHB and AXI"] }
        ]
      },
      {
        id: "verilog",
        title: "Verilog HDL",
        modules: [
          { title: "Verilog Foundations", topics: ["HDL concepts", "Modules and ports", "Nets and variables", "Data types", "Operators", "Continuous assignments", "Procedural blocks"] },
          { title: "RTL Coding", topics: ["Combinational always blocks", "Sequential always blocks", "Blocking and non-blocking assignments", "If and case statements", "Loops and generate blocks", "Parameterized modules", "Functions and tasks"] },
          { title: "RTL Design Practice", topics: ["Half and full adders", "Multiplexer and decoder", "Counters and timers", "Sequence detector", "FIFO design", "UART transmitter and receiver", "Finite-state machine design"] }
        ]
      },
      {
        id: "systemverilog",
        title: "SystemVerilog",
        modules: [
          { title: "Language Fundamentals", topics: ["SystemVerilog data types", "Always_comb and always_ff", "Enumerations and structures", "Arrays and queues", "Interfaces and modports", "Packages"] },
          { title: "Verification Language Basics", topics: ["Classes and objects", "Inheritance and polymorphism", "Randomization", "Constraints", "Events and mailboxes", "Functional coverage basics"] }
        ]
      },
      {
        id: "rtl-flow",
        title: "RTL-to-Gates Design Flow",
        modules: [
          { title: "Design Methodology", topics: ["Specification analysis", "Microarchitecture planning", "RTL coding guidelines", "Linting", "Elaboration", "Simulation and debugging"] },
          { title: "Synthesis Fundamentals", topics: ["RTL synthesis concepts", "Technology libraries", "Logic optimisation", "Area estimation", "Timing estimation", "Synthesis reports"] },
          { title: "Timing-Aware RTL", topics: ["Critical paths", "Timing constraints", "Clock definitions", "Input and output delays", "False and multicycle paths", "Pipelining for timing closure"] }
        ]
      }
    ]
  },
  {
    id: "vlsi",
    title: "VLSI and Semiconductor Engineering",
    subtitle: "Understand transistors, CMOS, ASIC design and physical implementation",
    category: "Core Specialisation",
    color: "purple",
    subjects: [
      {
        id: "semiconductor-devices",
        title: "Semiconductor Device Physics",
        modules: [
          { title: "Solid-State Foundations", topics: ["Crystal structure", "Energy bands", "Fermi level", "Intrinsic semiconductors", "Doping", "Carrier concentration", "Drift and diffusion", "Recombination and generation"] },
          { title: "PN Junction and MOS Devices", topics: ["PN junction formation", "Depletion region", "Diode current equation", "MOS capacitor", "Accumulation, depletion and inversion", "Threshold voltage", "MOSFET I-V characteristics", "Short-channel effects"] }
        ]
      },
      {
        id: "cmos",
        title: "CMOS Circuit Design",
        modules: [
          { title: "MOSFET Circuit Fundamentals", topics: ["NMOS and PMOS", "Operating regions", "MOSFET as a switch", "CMOS inverter", "Voltage transfer characteristics"] },
          { title: "CMOS Logic Design", topics: ["Static CMOS gates", "NAND and NOR design", "Complex gates", "Transmission gates", "Pass transistor logic", "Dynamic logic basics"] },
          { title: "Power and Performance", topics: ["Dynamic power", "Static power", "Leakage current", "Delay and load capacitance", "Power-delay trade-offs", "Low-power design techniques"] }
        ]
      },
      {
        id: "asic",
        title: "ASIC Design Flow",
        modules: [
          { title: "Front-End Design", topics: ["Specification", "Architecture", "RTL development", "Functional simulation", "Lint and CDC checks", "Logic synthesis", "Design constraints"] },
          { title: "Back-End Design", topics: ["Floorplanning", "Power planning", "Placement", "Clock-tree synthesis", "Routing", "Parasitic extraction", "Static timing analysis", "Physical verification"] },
          { title: "Sign-Off", topics: ["Timing sign-off", "Power sign-off", "IR drop", "Electromigration", "Design rule checks", "Layout versus schematic", "Tape-out overview"] }
        ]
      },
      {
        id: "sta",
        title: "Static Timing Analysis",
        modules: [
          { title: "Timing Fundamentals", topics: ["Timing paths", "Arrival and required times", "Setup analysis", "Hold analysis", "Clock latency and skew", "Slack"] },
          { title: "Advanced Timing", topics: ["Timing constraints", "SDC basics", "Clock uncertainty", "On-chip variation", "Multi-corner multi-mode analysis", "Timing closure techniques"] }
        ]
      },
      {
        id: "physical-design",
        title: "Physical Design",
        modules: [
          { title: "Implementation", topics: ["Floorplan planning", "Standard cells", "Placement optimisation", "Clock-tree synthesis", "Global routing", "Detailed routing"] },
          { title: "Physical Verification", topics: ["Design rule checking", "Layout versus schematic", "Antenna checks", "Parasitic extraction", "IR drop analysis", "Electromigration analysis"] }
        ]
      }
    ]
  },
  {
    id: "verification",
    title: "Design Verification and Validation",
    subtitle: "Prove that digital designs work correctly",
    category: "Core Skill",
    color: "green",
    subjects: [
      {
        id: "verification-fundamentals",
        title: "Functional Verification",
        modules: [
          { title: "Verification Foundations", topics: ["Design specification", "Verification planning", "Testbench architecture", "Directed testing", "Corner-case testing", "Regression testing"] },
          { title: "Simulation and Debug", topics: ["Event-driven simulation", "Waveform analysis", "Race conditions", "X-propagation", "Debug methodology", "Code coverage"] },
          { title: "SystemVerilog Assertions", topics: ["Assertion fundamentals", "Immediate assertions", "Concurrent assertions", "Sequences and properties", "Temporal operators", "Protocol checking"] }
        ]
      },
      {
        id: "uvm",
        title: "Universal Verification Methodology",
        modules: [
          { title: "UVM Foundations", topics: ["UVM architecture", "Test and environment", "Agent, driver and monitor", "Sequencer and sequence", "Transaction-level modelling", "Scoreboard"] },
          { title: "Advanced UVM", topics: ["Factory and configuration database", "Virtual sequences", "Functional coverage", "Constrained-random verification", "UVM register model", "Regression and coverage closure"] }
        ]
      },
      {
        id: "formal",
        title: "Advanced Verification",
        modules: [
          { title: "Formal and Structural Checks", topics: ["Formal verification concepts", "Equivalence checking", "Property checking", "Clock-domain crossing", "Reset-domain crossing", "Lint and design-rule checks"] },
          { title: "DFT Fundamentals", topics: ["Design for testability", "Fault models", "Scan chains", "Automatic test pattern generation", "Built-in self-test", "Memory BIST"] }
        ]
      }
    ]
  },
  {
    id: "embedded",
    title: "Embedded Systems Engineering",
    subtitle: "Supporting specialisation — firmware, microcontrollers and real-world hardware",
    category: "Supporting Domain",
    color: "teal",
    subjects: [
      {
        id: "embedded-c",
        title: "Embedded C Programming",
        modules: [
          { title: "C for Embedded Systems", topics: ["Integer types and fixed-width types", "Pointers and memory addresses", "Structures and unions", "Bitwise operations", "Volatile and const", "Memory-mapped registers", "Interrupt service routines"] },
          { title: "Firmware Design", topics: ["Modular firmware", "State machines", "Timers and delays", "Watchdog timers", "Error handling", "Low-power firmware"] }
        ]
      },
      {
        id: "microcontrollers",
        title: "Microcontrollers and Architecture",
        modules: [
          { title: "MCU Fundamentals", topics: ["Microcontroller architecture", "CPU, memory and buses", "GPIO", "Timers and counters", "PWM", "Interrupts", "ADC and DAC", "DMA fundamentals"] },
          { title: "Platforms", topics: ["Arduino architecture", "ESP32 architecture", "ARM Cortex-M architecture", "STM32 introduction", "Boot process and startup code", "Debugging with SWD"] }
        ]
      },
      {
        id: "communication-protocols",
        title: "Embedded Communication Protocols",
        modules: [
          { title: "Serial Protocols", topics: ["UART", "SPI", "I2C", "CAN bus", "USB fundamentals", "RS-232 and RS-485", "Protocol timing and debugging"] },
          { title: "Connectivity", topics: ["Wi-Fi fundamentals", "Bluetooth and BLE", "MQTT", "TCP/IP basics", "IoT communication architecture"] }
        ]
      },
      {
        id: "rtos",
        title: "Real-Time Operating Systems",
        modules: [
          { title: "RTOS Fundamentals", topics: ["Tasks and scheduling", "Priority and preemption", "Context switching", "Semaphores", "Mutexes", "Queues", "Timers", "Interrupt interaction", "Deadlocks and race conditions"] },
          { title: "Embedded Development Practice", topics: ["Device drivers", "Sensor interfacing", "Hardware debugging", "Power management", "Firmware testing"] }
        ]
      }
    ]
  },
  {
    id: "ai-hardware",
    title: "AI, Edge AI and AI Hardware",
    subtitle: "Connect artificial intelligence with electronics and semiconductor design",
    category: "Supporting Specialisation",
    color: "orange",
    subjects: [
      {
        id: "ai-foundations",
        title: "Artificial Intelligence Foundations",
        modules: [
          { title: "AI and Mathematics", topics: ["What is AI", "AI history and applications", "Data and datasets", "Vectors and matrices for AI", "Probability for AI", "Derivatives and gradients", "Loss functions"] },
          { title: "Machine Learning", topics: ["Supervised learning", "Unsupervised learning", "Regression", "Classification", "Decision trees", "Clustering", "Overfitting and underfitting", "Model evaluation"] },
          { title: "Deep Learning", topics: ["Neural network fundamentals", "Perceptrons", "Activation functions", "Forward propagation", "Backpropagation", "Optimisers", "Convolutional neural networks", "Recurrent neural networks", "Transformers"] }
        ]
      },
      {
        id: "edge-ai",
        title: "Edge AI and TinyML",
        modules: [
          { title: "Model Deployment", topics: ["Training versus inference", "Model conversion", "Quantisation", "Pruning", "Knowledge distillation", "Memory and latency optimisation"] },
          { title: "TinyML Practice", topics: ["Microcontroller AI constraints", "TensorFlow Lite for Microcontrollers", "Sensor-based inference", "On-device classification", "Edge AI evaluation"] }
        ]
      },
      {
        id: "ai-accelerators",
        title: "AI Hardware Architecture",
        modules: [
          { title: "Hardware Foundations", topics: ["CPU and GPU architecture", "Parallel computing", "MAC units", "Dataflow architectures", "Memory bandwidth", "Memory hierarchy for AI"] },
          { title: "Accelerator Design", topics: ["Systolic arrays", "Neural processing units", "Fixed-point arithmetic", "Quantised datapaths", "RTL design for accelerators", "FPGA-based AI acceleration", "Hardware-software co-design"] }
        ]
      }
    ]
  },
  {
    id: "projects-career",
    title: "Projects, Research and Career Preparation",
    subtitle: "Turn your knowledge into demonstrable engineering ability",
    category: "Career",
    color: "pink",
    subjects: [
      {
        id: "hardware-projects",
        title: "Engineering Projects",
        modules: [
          { title: "LOGICSCAN AI", topics: ["System architecture and requirements", "Component health tester", "Digital IC tester", "Arduino and ESP32 fault analyser", "PCB and circuit fault analyser", "Sensor acquisition and signal conditioning", "Fault classification logic", "System integration and validation", "Project documentation and demonstration"] },
          { title: "RTL Portfolio Projects", topics: ["Combinational logic library", "Counter and timer designs", "UART module", "SPI controller", "FIFO design", "Arbiter design", "RISC-V single-cycle CPU", "Verification testbenches"] },
          { title: "FPGA and Embedded Projects", topics: ["FPGA development workflow", "Hardware interfacing", "Sensor data acquisition", "RTOS-based embedded application", "Edge AI prototype"] }
        ]
      },
      {
        id: "research",
        title: "Research and Technical Communication",
        modules: [
          { title: "Research Skills", topics: ["Reading research papers", "Literature review", "Identifying research gaps", "Experimental methodology", "Comparing results", "Technical paper writing", "Patent search fundamentals"] },
          { title: "Engineering Documentation", topics: ["Technical reports", "Block diagrams", "Schematics", "Timing diagrams", "Datasheet analysis", "Project presentations", "Technical communication"] }
        ]
      },
      {
        id: "career",
        title: "Industry and Job Preparation",
        modules: [
          { title: "Engineering Tools", topics: ["Git and GitHub portfolio", "Linux fundamentals", "Python scripting", "EDA tool fundamentals", "Simulation tools", "Synthesis tools", "Version control and documentation"] },
          { title: "Career Preparation", topics: ["Resume development", "LinkedIn and portfolio", "Internship search", "Technical interview preparation", "Digital design interview questions", "Verilog interview questions", "Semiconductor fundamentals interviews", "Project demonstrations", "Job applications and tracking"] }
        ]
      }
    ]
  }
];

export const roadmapStatusOptions = [
  "Not Started",
  "Learning",
  "Completed",
  "Needs Revision"
];

export const roadmapStatusColors = {
  "Not Started": "muted",
  "Learning": "blue",
  "Completed": "green",
  "Needs Revision": "orange"
};
