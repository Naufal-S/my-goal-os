
import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  FlaskConical,
  CheckCircle2,
  Clock3,
  ChevronDown,
  ChevronUp,
  PlayCircle,
  Circle,
  BookOpen,
  Target,
  Plus,
  X,
  Trash2
} from 'lucide-react';

// ============================================
// BUILT-IN PRACTICAL LABS
// ============================================

const LABS = [
  {
    id: 'elec-01',
    category: 'Electronics Foundations',
    level: 'Beginner',
    title: 'Understand voltage, current and resistance',
    duration: '30–45 min',
    objective: 'Understand the relationship between voltage, current and resistance using a simple DC circuit.',
    materials: 'Breadboard, 3.3 V or 5 V DC supply, resistor, LED and multimeter.',
    steps: [
      'Identify the positive and negative terminals of your DC supply.',
      'Connect the resistor in series with the LED.',
      'Connect the circuit to a suitable low-voltage DC supply.',
      'Measure the voltage across the resistor and LED.',
      'Measure the current using the correct multimeter current connection.',
      'Calculate the expected current using Ohm’s law.'
    ],
    expected: 'The LED should glow. Observe the voltage drops across the resistor and LED.',
    safety: 'Use only low-voltage DC. Never connect this experiment to household mains electricity.'
  },
  {
    id: 'elec-02',
    category: 'Electronics Foundations',
    level: 'Beginner',
    title: 'Resistor measurement and colour codes',
    duration: '30 min',
    objective: 'Learn to identify resistor values and verify them using a multimeter.',
    materials: 'Resistors, resistor colour-code chart and digital multimeter.',
    steps: [
      'Select three resistors with different values.',
      'Read the colour bands and calculate nominal resistance.',
      'Set the multimeter to resistance mode.',
      'Measure each resistor separately.',
      'Compare measured values with nominal values and tolerance.'
    ],
    expected: 'Identify resistor values and understand tolerance.',
    safety: 'Measure resistors outside a powered circuit.'
  },
  {
    id: 'digital-01',
    category: 'Digital Electronics & RTL',
    level: 'Beginner',
    title: 'Verify basic logic gates',
    duration: '45–60 min',
    objective: 'Understand AND, OR and NOT gates through their truth tables.',
    materials: '74HC08, 74HC32, 74HC04 ICs, breadboard, regulated supply, LEDs and resistors.',
    steps: [
      'Identify the IC pin diagram using its datasheet.',
      'Place one IC on the breadboard.',
      'Connect VCC and GND correctly.',
      'Apply input combinations.',
      'Observe the output using an LED with a suitable series resistor.',
      'Record the output for every input combination.'
    ],
    expected: 'Measured outputs should match the logic gate truth tables.',
    safety: 'Check the IC datasheet and supply-voltage limits before powering the circuit.'
  },
  {
    id: 'digital-02',
    category: 'Digital Electronics & RTL',
    level: 'Beginner',
    title: 'Build a combinational logic circuit',
    duration: '60 min',
    objective: 'Implement a simple Boolean expression using logic gates.',
    materials: '74HC08, 74HC32, 74HC04, breadboard and LEDs.',
    steps: [
      'Choose a Boolean expression such as Y = (A AND B) OR C.',
      'Draw its logic-gate diagram.',
      'Identify the required ICs and pin connections.',
      'Build the circuit with power disconnected.',
      'Apply all possible input combinations.',
      'Compare outputs with your truth table.'
    ],
    expected: 'The circuit output should match the Boolean expression.',
    safety: 'Do not leave CMOS inputs floating. Use defined logic levels.'
  },
  {
    id: 'rtl-01',
    category: 'Digital Electronics & RTL',
    level: 'Beginner',
    title: 'Write your first Verilog module',
    duration: '45–60 min',
    objective: 'Understand how a hardware module is described using Verilog.',
    materials: 'Computer and a Verilog simulator.',
    steps: [
      'Create a module named and_gate.',
      'Declare inputs A and B and output Y.',
      'Write: assign Y = A & B;',
      'Create a testbench.',
      'Apply all four input combinations.',
      'Run the simulation and inspect the waveform.'
    ],
    expected: 'The output should be 1 only when both inputs are 1.',
    safety: 'This is a software simulation lab; no physical hardware connection is required.'
  },
  {
    id: 'vlsi-01',
    category: 'VLSI & Semiconductor',
    level: 'Beginner',
    title: 'Explore the MOSFET as a switch',
    duration: '45–60 min',
    objective: 'Understand the basic switching behaviour of an N-channel MOSFET.',
    materials: 'Logic-level N-channel MOSFET, resistor, LED, breadboard and low-voltage DC supply.',
    steps: [
      'Identify gate, drain and source using the datasheet.',
      'Build a low-voltage LED switching circuit.',
      'Keep the gate at its defined OFF state.',
      'Apply a suitable gate voltage.',
      'Observe the LED switching behaviour.',
      'Explain the role of gate voltage.'
    ],
    expected: 'The MOSFET should control load current within its specified operating conditions.',
    safety: 'Verify pinout and maximum ratings before connecting.'
  },
  {
    id: 'embedded-01',
    category: 'Embedded Systems',
    level: 'Beginner',
    title: 'Arduino digital input and output',
    duration: '45 min',
    objective: 'Learn how a microcontroller reads a digital input and controls an output.',
    materials: 'Arduino Uno, LED, resistor, push button and jumper wires.',
    steps: [
      'Connect an LED to a digital output through a resistor.',
      'Connect a push button to a digital input.',
      'Configure an appropriate pull-up or pull-down arrangement.',
      'Write a sketch to read the button state.',
      'Turn the LED on when the button is pressed.',
      'Upload the sketch and test the circuit.'
    ],
    expected: 'The LED should respond to the push button.',
    safety: 'Never short an output pin directly to ground or supply.'
  },
  {
    id: 'embedded-02',
    category: 'Embedded Systems',
    level: 'Beginner',
    title: 'ESP32 ADC voltage measurement',
    duration: '45–60 min',
    objective: 'Understand analog-to-digital conversion using an ESP32.',
    materials: 'ESP32 development board, potentiometer and jumper wires.',
    steps: [
      'Identify an ADC-capable GPIO from your board documentation.',
      'Connect the potentiometer ends to 3.3 V and GND.',
      'Connect the wiper to the selected ADC input.',
      'Write a program using analogRead().',
      'Print readings to the Serial Monitor.',
      'Rotate the potentiometer and observe the reading.'
    ],
    expected: 'The ADC reading should change as the potentiometer rotates.',
    safety: 'ESP32 GPIOs are not 5 V tolerant. Never apply 5 V to an ESP32 input.'
  },
  {
    id: 'embedded-03',
    category: 'Embedded Systems',
    level: 'Intermediate',
    title: 'Read an analog sensor using ADS1115',
    duration: '60 min',
    objective: 'Understand I2C communication and external ADC measurement.',
    materials: 'ESP32, ADS1115 module, potentiometer, breadboard and jumper wires.',
    steps: [
      'Connect ADS1115 VDD and GND correctly.',
      'Connect SDA and SCL to the ESP32 I2C pins.',
      'Connect the potentiometer wiper to ADS1115 input A0.',
      'Install a compatible ADS1115 library.',
      'Detect the ADC at I2C address 0x48.',
      'Read A0 and print the measured voltage.'
    ],
    expected: 'The measured voltage should change as the potentiometer rotates.',
    safety: 'Keep the ADS1115 input within its supply and configured input limits.'
  },
  {
    id: 'ai-01',
    category: 'AI Hardware & Edge AI',
    level: 'Beginner',
    title: 'Collect and inspect sensor data',
    duration: '60 min',
    objective: 'Understand how sensor readings become a machine-learning dataset.',
    materials: 'ESP32 or Arduino, a sensor, computer and serial monitor.',
    steps: [
      'Connect a sensor using its datasheet.',
      'Write a program to collect repeated readings.',
      'Print readings in CSV format.',
      'Collect readings under three different conditions.',
      'Save readings as a CSV file.',
      'Identify input features and possible labels.'
    ],
    expected: 'Create a small structured dataset and identify its features and labels.',
    safety: 'Use a sensor and supply voltage compatible with your board.'
  },
  {
    id: 'logicscan-01',
    category: 'LOGICSCAN AI Project',
    level: 'Intermediate',
    title: 'LOGICSCAN: resistor health test',
    duration: '60 min',
    objective: 'Understand how the component tester measures resistance.',
    materials: 'LOGICSCAN AI setup, ESP32, ADS1115, reference resistor and test resistors.',
    steps: [
      'Inspect the resistor measurement circuit.',
      'Record the reference resistor value.',
      'Test a known 1 kΩ resistor.',
      'Repeat with a 10 kΩ resistor.',
      'Test an open input condition.',
      'Compare measured values with expected values.'
    ],
    expected: 'Measured resistance should be close to the known resistor value.',
    safety: 'Test only unpowered, isolated components. Do not connect the tester to a powered PCB.'
  },
  {
    id: 'logicscan-02',
    category: 'LOGICSCAN AI Project',
    level: 'Intermediate',
    title: 'LOGICSCAN: digital IC truth-table test',
    duration: '60–90 min',
    objective: 'Understand how LOGICSCAN checks a digital IC against its expected truth table.',
    materials: 'LOGICSCAN AI setup, DIP-14 socket and supported 74HC IC.',
    steps: [
      'Identify the IC using its part number and datasheet.',
      'Check its orientation and pin-1 marking.',
      'Insert the IC with power off.',
      'Select the correct IC test from the menu.',
      'Observe the input combinations and outputs.',
      'Compare results with the IC truth table.'
    ],
    expected: 'A correctly functioning supported IC should match the expected truth table.',
    safety: 'Insert and remove ICs only with power off. Confirm pinout and supply voltage.'
  }
];

// ============================================

// ============================================
// CATEGORIES AND SETTINGS
// ============================================

const CATEGORIES = [
  'All Labs',
  'Electronics Foundations',
  'Digital Electronics & RTL',
  'VLSI & Semiconductor',
  'Embedded Systems',
  'AI Hardware & Edge AI',
  'LOGICSCAN AI Project'
];

const STATUS = ['Not Started', 'In Progress', 'Completed'];

const PROGRESS_KEY = 'mgo-practical-labs-v1';
const CUSTOM_KEY = 'mgo-custom-labs-v1';

// ============================================
// EMPTY LAB FORM
// ============================================

const EMPTY_LAB = {
  title: '',
  category: 'Electronics Foundations',
  level: 'Beginner',
  duration: '60 min',
  objective: '',
  materials: '',
  steps: '',
  expected: '',
  safety: ''
};

// ============================================
// MAIN COMPONENT
// ============================================

export default function PracticalLabs() {

  const [progress, setProgress] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {};
    } catch {
      return {};
    }
  });

  const [customLabs, setCustomLabs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CUSTOM_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [category, setCategory] = useState('All Labs');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [expandedLab, setExpandedLab] = useState(null);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingLabId, setEditingLabId] = useState(null);
  const [newLab, setNewLab] = useState(EMPTY_LAB);

  // ============================================
  // SAVE DATA
  // ============================================

  useEffect(() => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(customLabs));
  }, [customLabs]);

  // ============================================
  // COMBINE ALL LABS
  // ============================================

  const allLabs = useMemo(
    () => [...LABS, ...customLabs],
    [customLabs]
  );

  // ============================================
  // FILTER LABS
  // ============================================

  const filteredLabs = useMemo(() => {
    return allLabs.filter(lab => {

      const matchesCategory =
        category === 'All Labs' || lab.category === category;

      const matchesSearch =
        `${lab.title} ${lab.objective} ${lab.category}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === 'All' ||
        (progress[lab.id] || 'Not Started') === statusFilter;

      return matchesCategory && matchesSearch && matchesStatus;
    });
  }, [allLabs, category, search, statusFilter, progress]);

  // ============================================
  // STATISTICS
  // ============================================

  const completed = allLabs.filter(
    lab => progress[lab.id] === 'Completed'
  ).length;

  const inProgress = allLabs.filter(
    lab => progress[lab.id] === 'In Progress'
  ).length;

  const percentage = allLabs.length
    ? Math.round((completed / allLabs.length) * 100)
    : 0;

  // ============================================
  // UPDATE LAB STATUS
  // ============================================

  function updateStatus(id, value) {
    setProgress(previous => ({
      ...previous,
      [id]: value
    }));
  }

  // ============================================
  // HANDLE FORM INPUTS
  // ============================================

  function updateLabField(field, value) {
    setNewLab(previous => ({
      ...previous,
      [field]: value
    }));
  }

  // ============================================
  // OPEN ADD FORM
  // ============================================

  function openAddForm() {
    setNewLab(EMPTY_LAB);
    setEditingLabId(null);
    setShowAddForm(true);
  }

  // ============================================
  // EDIT CUSTOM LAB
  // ============================================

  function editLab(lab) {

    setNewLab({
      ...lab,
      steps: Array.isArray(lab.steps)
        ? lab.steps.join('\n')
        : lab.steps || ''
    });

    setEditingLabId(lab.id);
    setShowAddForm(true);

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  // ============================================
  // CLOSE FORM
  // ============================================

  function closeForm() {
    setShowAddForm(false);
    setEditingLabId(null);
    setNewLab(EMPTY_LAB);
  }

  // ============================================
  // SAVE NEW OR EDITED LAB
  // ============================================

  function handleSaveLab(event) {

    event.preventDefault();

    if (!newLab.title.trim() || !newLab.objective.trim()) {
      alert('Please enter the lab title and learning objective.');
      return;
    }

    const labData = {
      ...newLab,
      title: newLab.title.trim(),
      objective: newLab.objective.trim(),
      steps: newLab.steps
        .split('\n')
        .map(step => step.trim())
        .filter(Boolean)
    };

    if (editingLabId) {

      setCustomLabs(previous =>
        previous.map(lab =>
          lab.id === editingLabId
            ? { ...labData, id: editingLabId }
            : lab
        )
      );

      alert('Lab updated successfully!');

    } else {

      const newLabEntry = {
        ...labData,
        id: `custom-${Date.now()}`
      };

      setCustomLabs(previous => [
        ...previous,
        newLabEntry
      ]);

      alert('New lab added successfully!');
    }

    closeForm();
    setCategory('All Labs');
    setStatusFilter('All');
    setSearch('');
  }

  // ============================================
  // DELETE CUSTOM LAB
  // ============================================

  function deleteLab(id) {

    const confirmed = window.confirm(
      'Are you sure you want to delete this custom lab?'
    );

    if (!confirmed) return;

    setCustomLabs(previous =>
      previous.filter(lab => lab.id !== id)
    );

    setProgress(previous => {
      const updated = { ...previous };
      delete updated[id];
      return updated;
    });

    if (expandedLab === id) {
      setExpandedLab(null);
    }

    if (editingLabId === id) {
      closeForm();
    }
  }

  // ============================================
  // PAGE UI
  // ============================================

  return (
    <div className="labs-page">

      {/* HEADER */}

      <div className="labs-heading">
        <div>
          <div className="labs-eyebrow">
            <FlaskConical size={15} />
            ENGINEERING PRACTICE
          </div>

          <h1>Practical Labs</h1>

          <p>
            Build real engineering skills through experiments,
            simulations and projects.
          </p>
        </div>
      </div>

      {/* STATISTICS */}

      <div className="labs-stats">

        <div className="labs-stat">
          <span>Total labs</span>
          <strong>{allLabs.length}</strong>
          <small>Available experiments</small>
        </div>

        <div className="labs-stat">
          <span>Completed</span>
          <strong>{completed}</strong>
          <small>Successfully finished</small>
        </div>

        <div className="labs-stat">
          <span>In progress</span>
          <strong>{inProgress}</strong>
          <small>Currently working on</small>
        </div>

        <div className="labs-stat">
          <span>Overall progress</span>
          <strong>{percentage}%</strong>

          <div className="labs-progress-track">
            <div
              className="labs-progress-fill"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

      </div>

      {/* ADD LAB SECTION */}

      <div className="labs-add-area">

        <button
          className="labs-add-button"
          onClick={openAddForm}
          type="button"
        >
          <Plus size={16} />
          Add New Lab
        </button>

        {/* ADD / EDIT FORM */}

        {showAddForm && (

          <form
            className="labs-add-form"
            onSubmit={handleSaveLab}
          >

            <div className="labs-form-heading">
              <div>
                <h2>
                  {editingLabId
                    ? 'Edit Your Experiment'
                    : 'Create Your Own Experiment'}
                </h2>

                <p>
                  Add or update an experiment in your personal lab library.
                </p>
              </div>

              <button
                type="button"
                onClick={closeForm}
                className="labs-form-close"
              >
                <X size={17} />
                Close
              </button>
            </div>

            <label>Lab title *</label>

            <input
              required
              value={newLab.title}
              onChange={e => updateLabField('title', e.target.value)}
              placeholder="Example: Build a 4-bit binary counter"
            />

            <div className="labs-form-grid">

              <div>
                <label>Category</label>

                <select
                  value={newLab.category}
                  onChange={e => updateLabField('category', e.target.value)}
                >
                  {CATEGORIES.filter(c => c !== 'All Labs').map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label>Difficulty</label>

                <select
                  value={newLab.level}
                  onChange={e => updateLabField('level', e.target.value)}
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>

              <div>
                <label>Duration</label>

                <input
                  value={newLab.duration}
                  onChange={e => updateLabField('duration', e.target.value)}
                  placeholder="Example: 2 hours"
                />
              </div>

            </div>

            <label>Learning objective *</label>

            <textarea
              required
              value={newLab.objective}
              onChange={e => updateLabField('objective', e.target.value)}
              placeholder="What will you learn from this experiment?"
            />

            <label>Required components / software</label>

            <textarea
              value={newLab.materials}
              onChange={e => updateLabField('materials', e.target.value)}
              placeholder="List all required components and tools..."
            />

            <label>Experiment procedure (one step per line)</label>

            <textarea
              value={newLab.steps}
              onChange={e => updateLabField('steps', e.target.value)}
              placeholder={'Connect the circuit...\nUpload the code...\nObserve the output...'}
            />

            <label>Expected result</label>

            <textarea
              value={newLab.expected}
              onChange={e => updateLabField('expected', e.target.value)}
              placeholder="What should happen when the experiment works?"
            />

            <label>Safety notes</label>

            <textarea
              value={newLab.safety}
              onChange={e => updateLabField('safety', e.target.value)}
              placeholder="Mention important precautions..."
            />

            <div className="labs-form-actions">

              <button
                type="submit"
                className="lab-save-button"
              >
                <CheckCircle2 size={16} />
                {editingLabId ? 'Save Changes' : 'Save New Lab'}
              </button>

              <button
                type="button"
                className="labs-cancel-button"
                onClick={closeForm}
              >
                Cancel
              </button>

            </div>

          </form>
        )}

      </div>

      {/* SEARCH AND FILTER */}

      <div className="labs-toolbar">

        <div className="labs-search">
          <Search size={17} />

          <input
            value={search}
            onChange={event => setSearch(event.target.value)}
            placeholder="Search experiments..."
          />
        </div>

        <select
          value={statusFilter}
          onChange={event => setStatusFilter(event.target.value)}
        >
          <option value="All">All statuses</option>

          {STATUS.map(item => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

      </div>

      {/* CATEGORY FILTER */}

      <div className="labs-categories">

        {CATEGORIES.map(item => (
          <button
            key={item}
            className={category === item ? 'active' : ''}
            onClick={() => setCategory(item)}
            type="button"
          >
            {item}
          </button>
        ))}

      </div>

      {/* LAB LIST */}

      <div className="labs-results-heading">
        <h2>Experiments</h2>
        <span>{filteredLabs.length} labs found</span>
      </div>

      <div className="labs-list">

        {filteredLabs.map(lab => {

          const status = progress[lab.id] || 'Not Started';
          const isExpanded = expandedLab === lab.id;
          const isCustom = lab.id.startsWith('custom-');

          return (

            <article className="lab-card" key={lab.id}>

              <div className="lab-card-top">

                <div className="lab-icon">
                  <FlaskConical size={21} />
                </div>

                <div className="lab-main">

                  <div className="lab-meta">
                    <span>{lab.category}</span>
                    <span>{lab.level}</span>
                    <span>
                      <Clock3 size={13} />
                      {lab.duration}
                    </span>

                    {isCustom && <span>My Lab</span>}
                  </div>

                  <h3>{lab.title}</h3>
                  <p>{lab.objective}</p>

                </div>

                <button
                  className="lab-expand"
                  onClick={() =>
                    setExpandedLab(isExpanded ? null : lab.id)
                  }
                  aria-label={isExpanded ? 'Collapse lab' : 'Expand lab'}
                  type="button"
                >
                  {isExpanded ? <ChevronUp /> : <ChevronDown />}
                </button>

              </div>

              <div className="lab-card-bottom">

                <div
                  className={`lab-status status-${status.toLowerCase().replaceAll(' ', '-')}`}
                >
                  {status === 'Completed' ? (
                    <CheckCircle2 size={15} />
                  ) : status === 'In Progress' ? (
                    <PlayCircle size={15} />
                  ) : (
                    <Circle size={15} />
                  )}

                  {status}
                </div>

                <select
                  value={status}
                  onChange={event =>
                    updateStatus(lab.id, event.target.value)
                  }
                >
                  {STATUS.map(item => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                <button
                  className="lab-details-button"
                  onClick={() =>
                    setExpandedLab(isExpanded ? null : lab.id)
                  }
                  type="button"
                >
                  {isExpanded ? 'Hide details' : 'View lab details'}
                </button>

                {isCustom && (
                  <>
                    <button
                      className="lab-details-button"
                      onClick={() => editLab(lab)}
                      type="button"
                    >
                      Edit
                    </button>

                    <button
                      className="lab-details-button"
                      onClick={() => deleteLab(lab.id)}
                      type="button"
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>
                  </>
                )}

              </div>

              {/* LAB DETAILS */}

              {isExpanded && (

                <div className="lab-details">

                  <section>
                    <h4>
                      <BookOpen size={16} />
                      Required materials
                    </h4>
                    <p>{lab.materials || 'Not specified.'}</p>
                  </section>

                  <section>
                    <h4>
                      <Target size={16} />
                      Experiment procedure
                    </h4>

                    {lab.steps?.length > 0 ? (
                      <ol>
                        {lab.steps.map((step, index) => (
                          <li key={index}>{step}</li>
                        ))}
                      </ol>
                    ) : (
                      <p>No procedure added yet.</p>
                    )}
                  </section>

                  <section>
                    <h4>
                      <CheckCircle2 size={16} />
                      Expected result
                    </h4>
                    <p>{lab.expected || 'Not specified.'}</p>
                  </section>

                  <section className="lab-safety">
                    <h4>Safety note</h4>
                    <p>
                      {lab.safety ||
                        'Follow the relevant equipment datasheets and safety precautions.'}
                    </p>
                  </section>

                  <button
                    className="lab-complete-button"
                    onClick={() => updateStatus(lab.id, 'Completed')}
                    type="button"
                  >
                    <CheckCircle2 size={16} />
                    Mark lab as completed
                  </button>

                </div>
              )}

            </article>
          );
        })}

        {/* EMPTY STATE */}

        {filteredLabs.length === 0 && (

          <div className="labs-empty">
            <FlaskConical size={30} />
            <h3>No labs found</h3>
            <p>Try another search term or change your filters.</p>
          </div>

        )}

      </div>

    </div>
  );
}
