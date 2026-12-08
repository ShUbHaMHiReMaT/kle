/* ============================================================================
 *  Rubrics.gs — REVIEW EVALUATION RUBRICS (AY 2026–27), one sheet per theme.
 *  Generated from "EEE_Mini_Project_Review_Rubrics_All_Themes_26-27.docx".
 *  Each theme: 5 reviews scored per parameter (with PIs and expected evidence),
 *  plus an individual viva and the final working artefact.
 *  Evaluated for 100 marks and reduced to 50. To change a rubric, edit the text
 *  or marks below, save and redeploy (marks of each theme must add up to 100).
 * ========================================================================== */
var RUBRIC_TOTAL = 100;      // marks the sheet is evaluated for
var RUBRIC_REDUCED = 50;     // marks it is reduced to
var RUBRIC_BANDS_NOTE = 'Performance bands (per parameter): Exemplary 91–100% · Competent 71–90% · Developing 41–70% · Inadequate <40% of the parameter\'s marks.';
var RUBRIC_GATE_NOTE = 'Gate: no back-filled worksheets; S5-PRE must be signed before first power-on (Review 3 hard gate).';
var RUBRIC_CALIBRATION = 'Calibration: a team whose members cannot answer the five reviewer lenses should not exceed 50/100 regardless of artefact quality.';
var REVIEW_RUBRICS = {
  T1: {
    name: "Switch-Mode Power Supply",
    focus: "Switching topology design · duty-cycle derivation · magnetics sizing · compensation design · ripple & efficiency · thermal management",
    courses: "Power Electronics, Analog Circuit Design, EDC, BEE, Signals & Systems, Microcontrollers (digital variant)",
    reviews: {
      R1: { title: "S1 & S2 / Theme approval & functional requirements", evidence: "Problem statement; S1 FR table (dated); SFD with governing equations; course-integration map.", params: [
        { id: "R1P1", marks: 3, pis: "3.1.1, 3.1.2", text: "Artefact stated with the theme's academic subtitle. Need defined as what the converter must do (V_in range, V_out, load range), not as a topology. Clear engineering problem statement." },
        { id: "R1P2", marks: 4, pis: "2.1.2, 3.1.3", text: "At least 5 FRs, each with value, unit, measurement method and source: V_out regulation band, output ripple (mVpp), load and line regulation, efficiency at 50% and 100% load, transient overshoot and settling, component temperature." },
        { id: "R1P3", marks: 5, pis: "1.3.3, 1.4.1", text: "SFD with ≥3 functional blocks (power stage, error amplifier, compensation network, gate drive, sensing divider). Each block has input/output signals, governing equation (volt-second balance, error-amp gain, compensator zero/pole) and the FR it satisfies." },
        { id: "R1P4", marks: 3, pis: "1.3.1, 1.3.2", text: "Each block cited to a foundational course and a specific equation (Power Electronics, Analog Circuit Design, EDC, BEE). FR table dated before any topology or component selection." }
      ] },
      R2: { title: "S3 & S4 / Plant model & power stage", evidence: "S3 measurement sheet (LCR at f_sw, ESR, D-to-V_out); nominal vs measured table; S4 calculation sheet; datasheets; device stress-check table; loss budget.", params: [
        { id: "R2P1", marks: 4, pis: "4.1.2, 4.2.1", text: "L and C measured at f_sw with an LCR meter; capacitor ESR measured; open-loop D-to-V_out gain measured at ≥3 duty values. Instrument, range, setting and test conditions recorded for every measurement." },
        { id: "R2P2", marks: 3, pis: "4.3.2", text: "Measured vs nominal discrepancies (L at f_sw, ESR, C) explained, with their effect on ripple and f_LC stated." },
        { id: "R2P3", marks: 5, pis: "2.2.2", text: "Duty cycle at V_in(nom/min/max); CCM/DCM boundary; L sized from the ΔI_L FR using measured L; C sized from the ΔV_out FR using measured ESR; inductor I_sat checked. Flyback/forward: turns ratio, magnetising inductance, clamp. All traceable to S3 values and S1 FRs." },
        { id: "R2P4", marks: 3, pis: "1.4.1, 3.1.2", text: "MOSFET and diode V and I stresses checked against datasheet ratings (V ≥ 1.25×, I ≥ 1.5× calculated stress). Loss budget and thermal estimate prepared." }
      ] },
      R3: { title: "S5 / Sensing & open-loop testing (hard gate)", evidence: "Divider/reference/resolution calculations; signed S5-PRE sheet; open-loop V_sw, I_L, V_out captures; prediction-vs-measurement comparison; debugging log.", params: [
        { id: "R3P1", marks: 4, pis: "4.1.2", text: "Feedback divider, reference and error amplifier (or ADC) resolution justified against the regulation and ripple FRs." },
        { id: "R3P2", marks: 3, pis: "2.3.1, 4.1.1", text: "S5-PRE worksheet signed and dated before first power-on, with predicted V_out regulation, ripple and efficiency at 10%, 50% and 100% load." },
        { id: "R3P3", marks: 5, pis: "4.2.1", text: "Power stage, gate drive and sensing chain built and tested separately. Open-loop V_sw, I_L and V_out waveforms captured." },
        { id: "R3P4", marks: 4, pis: "4.3.1, 4.3.2", text: "Open-loop ripple, I_L and V_out compared with S3/S4 predictions. Gap explained in terms of an S3 parameter (e.g. ESR, L at f_sw)." },
        { id: "R3P5", marks: 4, pis: "2.3.2, 4.3.1", text: "Debugging log opened with ≥1 complete cycle: exact symptom with measured value, suspected SFD block, test, root cause, correction, learning." }
      ] },
      R4: { title: "S6 / Control design & integration", evidence: "T(s) derivation; Bode plot with crossover and PM; compensation component calculations; predicted step response; closed-loop step-load capture; debugging log.", params: [
        { id: "R4P1", marks: 5, pis: "1.1.3, 1.4.1", text: "Open-loop T(s) = G(s)·H(s) derived from the measured plant. Compensation type (Type II/III) chosen with rationale from plant poles (f_LC, ESR zero). Crossover frequency and phase-margin target stated before component values. Bode plot with PM annotated. Digital variant: PWM/ADC loop update rate justified against crossover; modular, commented code." },
        { id: "R4P2", marks: 5, pis: "1.1.3, 2.3.1", text: "Predicted step-load response of V_out (overshoot, settling time) and regulation stated against S1 FRs before first closed-loop power-on." },
        { id: "R4P3", marks: 5, pis: "4.2.1, 4.3.2", text: "Closed loop tested: step-load transient captured on oscilloscope; regulation at three loads; measured vs predicted recorded." },
        { id: "R4P4", marks: 5, pis: "2.3.2, 4.3.1", text: "≥2 debugging cycles, including at least one compensation-related instability (oscillation, low PM) traced to an S3/S4 parameter." }
      ] },
      FINAL: { title: "S7 / Final validation & improvement", evidence: "FR verification matrix; efficiency-vs-load plot; ripple and transient captures; thermal readings; before/after improvement data; complete debugging log and documentation.", params: [
        { id: "FINALP1", marks: 5, pis: "4.2.1, 4.3.1", text: "Every S1 FR measured: load and line regulation, ripple (AC-coupled, 20 MHz BW limit), efficiency by power analyser at three loads, step-load transient, component temperature at sustained full load." },
        { id: "FINALP2", marks: 5, pis: "2.3.2, 4.3.2", text: "FR verification table with predicted value, measured value, deviation and pass/fail. Gaps traced to an S3 parameter." },
        { id: "FINALP3", marks: 5, pis: "3.2.3, 4.3.3", text: "At least one improvement driven by test evidence (e.g. low-ESR capacitor, compensation re-design, snubber, heatsink). FR improved, root cause, change and before/after measurements stated." },
        { id: "FINALP4", marks: 5, pis: "2.3.1, 9.1.2", text: "Debugging log with ≥3 completed cycles (one compensation instability, one prediction-vs-measurement gap). Full documentation: SFD, S3 record, S4 calculations, Bode plot, S5-PRE, FR table, schematic/BOM, code; reuse declared." }
      ] }
    },
    viva: { marks: 5, pis: "9.1.3, 11.1.2", text: "Each member independently explains their S2 block and governing equation, the S3 measured value that drove the S4 calculation, and the largest predicted-vs-measured gap (five reviewer lenses).", evidence: "Individual responses to the five reviewer lenses, each member questioned separately; S7-VIVA reflection authored individually; clear ownership of the S2 block." },
    artefact: { marks: 5, pis: "1.4.2, 3.2.2", text: "Stable regulated output within FR targets across the specified load and input-voltage range, with measured efficiency, characterised ripple and safe component temperatures.", evidence: "Live demonstration of the completed artefact against the specified operating range and S1 FRs." }
  },
  T2: {
    name: "DC Motor Speed Controller",
    focus: "PWM generation · H-bridge design · back-EMF model · encoder feedback · PID control · open- vs closed-loop comparison",
    courses: "Electrical Machines, Power Electronics, Microcontrollers & Embedded Systems, Control Systems, Analog Circuit Design, BEE",
    reviews: {
      R1: { title: "S1 & S2 / Theme approval & functional requirements", evidence: "Problem statement; S1 FR table (dated); SFD with motor, H-bridge and PID equations; course-integration map.", params: [
        { id: "R1P1", marks: 3, pis: "3.1.1, 3.1.2", text: "Artefact stated with the theme's academic subtitle. Need defined as the required speed behaviour (speed range, load, direction/braking), not as a driver module. Clear engineering problem statement." },
        { id: "R1P2", marks: 4, pis: "2.1.2, 3.1.3", text: "At least 5 FRs, each with value, unit, measurement method and source: speed accuracy at set-point (±%), step settling time and overshoot, load-disturbance recovery, speed range, open- vs closed-loop speed-holding error, current limit (e.g. 'measured by encoder at 1 kHz')." },
        { id: "R1P3", marks: 5, pis: "1.3.3, 1.4.1", text: "SFD with ≥3 functional blocks (PWM generator, H-bridge, motor with back-EMF, encoder, PID controller, anti-windup). Each block has I/O signals, governing equation (G(s) = K/(τ_m s + 1), H-bridge switch states, discrete PID) and the FR it satisfies." },
        { id: "R1P4", marks: 3, pis: "1.3.1, 1.3.2", text: "Each block cited to a foundational course and equation (Electrical Machines, Control Systems, Power Electronics, Microcontrollers). FR table dated before any driver/motor/component selection." }
      ] },
      R2: { title: "S3 & S4 / Plant model & power stage", evidence: "Step-response record (τ_m, K); R_a at stall; PWM-to-speed table and plot (no load / loaded); nominal vs measured table; dead-time and MOSFET sizing calculations; datasheets; gate waveform; stress-check table.", params: [
        { id: "R2P1", marks: 4, pis: "4.1.2, 4.2.1", text: "Motor step response recorded by encoder at ≥1 kHz; τ_m and K identified with shown derivation; R_a measured at stall; PWM-to-speed curve at ≥8 duty values at no load and rated load. Instruments and test conditions recorded." },
        { id: "R2P2", marks: 3, pis: "4.3.2", text: "Measured vs nameplate/datasheet τ_m, R_a and K_e compared and differences explained (including load inertia). PWM-to-speed non-linearity identified and K_plant = Δω/ΔD extracted." },
        { id: "R2P3", marks: 5, pis: "2.2.2", text: "H-bridge switch states documented for all operating modes (all four quadrants for the bidirectional artefact). Dead time calculated from MOSFET t_off; gate drive designed; MOSFET sized from measured I_stall. Traceable to S3 values and S1 FRs." },
        { id: "R2P4", marks: 3, pis: "1.4.1, 3.1.2", text: "MOSFET V_DS and I_D stresses (stall current, braking/regeneration) checked against datasheet with margin. Any module used (e.g. L298N) checked for voltage drop and current rating. Gate waveform confirms no shoot-through." }
      ] },
      R3: { title: "S5 / Sensing & open-loop testing (hard gate)", evidence: "Encoder resolution and filter calculations; signed S5-PRE sheet; subsystem test results; open-loop speed-vs-duty comparison; debugging log.", params: [
        { id: "R3P1", marks: 4, pis: "4.1.2", text: "Encoder resolution verified: minimum detectable speed = 60·f_sample/PPR ≤ speed-accuracy FR. Filter cutoff justified against control bandwidth." },
        { id: "R3P2", marks: 3, pis: "2.3.1, 4.1.1", text: "S5-PRE signed and dated before first closed-loop power-on, with predicted settling time, overshoot and steady-state speed error." },
        { id: "R3P3", marks: 5, pis: "4.2.1", text: "PWM timer, H-bridge (gate waveform), encoder ISR and current sensing built and tested separately; encoder reading cross-checked against a tachometer." },
        { id: "R3P4", marks: 4, pis: "4.3.1, 4.3.2", text: "Open-loop speed-vs-duty and current compared with S3/S4 predictions. Differences explained in terms of τ_m, K or R_a." },
        { id: "R3P5", marks: 4, pis: "2.3.2, 4.3.1", text: "Debugging log opened with ≥1 complete cycle: exact symptom with measured value, suspected SFD block, test, root cause, correction, learning." }
      ] },
      R4: { title: "S6 / Control design & integration", evidence: "T(s) and Bode plot with PM; PID gain derivation; predicted step response; code listing (modular functions); closed-loop step and load-step captures; debugging log.", params: [
        { id: "R4P1", marks: 5, pis: "1.1.3, 1.4.1", text: "T(s) built from measured τ_m and K, H-bridge gain and encoder/filter. PID gains derived (model-based or Ziegler–Nichols from step data); Bode plot with PM annotated. Firmware: T_s justified against τ_m; anti-windup; named constants (K_p, K_i, K_d, T_s); timer PWM, encoder ISR, PID and telemetry in separate modular functions." },
        { id: "R4P2", marks: 5, pis: "1.1.3, 2.3.1", text: "Predicted rise time, overshoot and settling time for a set-point step, and recovery after a load step, stated against S1 FRs before closed-loop power-on." },
        { id: "R4P3", marks: 5, pis: "4.2.1, 4.3.2", text: "Closed loop tested: speed-vs-time step response captured for ≥2 gain sets; load-step disturbance captured; measured vs predicted recorded." },
        { id: "R4P4", marks: 5, pis: "2.3.2, 4.3.1", text: "≥2 debugging cycles, including at least one PID instability or encoder-feedback failure traced to S3 τ_m/K." }
      ] },
      FINAL: { title: "S7 / Final validation & improvement", evidence: "FR verification matrix; open- vs closed-loop comparison table; before/after improvement data; complete debugging log and documentation.", params: [
        { id: "FINALP1", marks: 5, pis: "4.2.1, 4.3.1", text: "Every S1 FR measured: speed-holding error at ≥3 set-points (no load and rated load), step-load disturbance response, open- vs closed-loop speed-holding error, steady-state error. Bidirectional artefact: direction-change sequence and braking verified." },
        { id: "FINALP2", marks: 5, pis: "2.3.2, 4.3.2", text: "FR verification table with predicted value, measured value, deviation and pass/fail. Gaps traced to S3 τ_m (e.g. load inertia not identified)." },
        { id: "FINALP3", marks: 5, pis: "3.2.3, 4.3.3", text: "At least one improvement driven by test evidence (e.g. plant re-identified with load, anti-windup, filter retune, PID re-design for target PM). Before/after step-response data provided." },
        { id: "FINALP4", marks: 5, pis: "2.3.1, 9.1.2", text: "Debugging log with ≥3 completed cycles (≥1 PID instability or encoder failure). Full documentation: SFD, S3 record, S4/S6 calculations, Bode plot, S5-PRE, FR table, schematic, commented code; reuse declared." }
      ] }
    },
    viva: { marks: 5, pis: "9.1.3, 11.1.2", text: "Each member independently explains their S2 block, the motor model, the S3 τ_m/K/R_a values, the PID derivation, and the root cause of one closed-loop failure.", evidence: "Individual responses to the five reviewer lenses, each member questioned separately; S7-VIVA reflection authored individually; clear ownership of the S2 block." },
    artefact: { marks: 5, pis: "1.4.2, 3.2.2", text: "Motor holds commanded speed within FR accuracy under a step load, with settling time and overshoot within S1 limits, shown on oscilloscope.", evidence: "Live demonstration of the completed artefact against the specified operating range and S1 FRs." }
  },
  T3: {
    name: "Single-Phase Induction Motor Speed Control",
    focus: "Phase-angle voltage control · torque-slip characteristic · zero-crossing detection · firing-angle derivation · closed-loop speed regulation",
    courses: "Electrical Machines, Power Electronics, Analog Circuit Design & EDC, Microcontrollers & Embedded Systems, Signals & Systems",
    reviews: {
      R1: { title: "S1 & S2 / Theme approval & functional requirements", evidence: "Problem statement; S1 FR table (dated); SFD with V_rms(α) and torque-slip equations; course-integration map; safety plan.", params: [
        { id: "R1P1", marks: 3, pis: "3.1.1, 3.1.2", text: "Artefact stated with the theme's academic subtitle. Need defined as the required speed control of a single-phase induction-motor load (e.g. fan) from mains, not as a dimmer circuit. Mains safety and isolation approach stated." },
        { id: "R1P2", marks: 4, pis: "2.1.2, 3.1.3", text: "At least 5 FRs, each with value, unit, measurement method and source: speed range (rpm), closed-loop speed band under load (±rpm), ZCD jitter (ms / °α), V_rms(α) accuracy, THD at ≥3 firing angles, recovery after load step (true-RMS meter, isolated oscilloscope)." },
        { id: "R1P3", marks: 5, pis: "1.3.3, 1.4.1", text: "SFD with ≥3 functional blocks (ZCD comparator, firing-delay timer, TRIAC/SCR gate drive, induction motor, tachometer/encoder, PI controller). Each block has I/O signals, governing equation (V_rms(α), α = ω·t_delay, torque-slip) and the FR it satisfies." },
        { id: "R1P4", marks: 3, pis: "1.3.1, 1.3.2", text: "Each block cited to a foundational course and equation (Power Electronics, Electrical Machines, Analog & EDC, Microcontrollers, Signals & Systems). FR table dated before any TRIAC/SCR or circuit selection." }
      ] },
      R2: { title: "S3 & S4 / Plant model & power stage", evidence: "V_rms-vs-α table and analytical overlay; speed-vs-α (loaded); torque-slip data; ZCD jitter record; K_plant; ZCD, gate-drive and snubber calculations; datasheets; stress-check table.", params: [
        { id: "R2P1", marks: 4, pis: "4.1.2, 4.2.1", text: "V_rms measured at ≥8 firing angles with a true-RMS instrument; speed vs α under fan/friction load at ≥3 angles; torque-slip at full and reduced voltage; ZCD jitter over 20 cycles. Isolated probing used; instruments recorded." },
        { id: "R2P2", marks: 3, pis: "4.3.2", text: "Measured V_rms(α) compared with the analytical curve and the discrepancy explained. K_plant = Δω/Δα extracted at the operating point; speed-range limit explained from the torque-slip characteristic." },
        { id: "R2P3", marks: 5, pis: "2.2.2", text: "ZCD threshold and hysteresis designed from measured mains noise; firing-delay timing vs α; opto-isolated gate pulse with gate current verified against I_GT; RC snubber R and C designed. SCR artefact: half-wave V_rms(α) derivation. Traceable to S3 and S1." },
        { id: "R2P4", marks: 3, pis: "1.4.1, 3.1.2", text: "TRIAC/SCR V_DRM, I_T(RMS), dV/dt and di/dt checked against datasheet with margin; opto-coupler and gate-resistor ratings checked; fusing and mains isolation verified." }
      ] },
      R3: { title: "S5 / Sensing & open-loop testing (hard gate)", evidence: "ZCD jitter and sensor-resolution checks; signed S5-PRE sheet; subsystem test results (lamp load, then motor); open-loop comparison; debugging log.", params: [
        { id: "R3P1", marks: 4, pis: "4.1.2", text: "ZCD jitter and timing offset verified against FR; speed sensor (tacho/encoder) resolution verified against the speed-band FR; isolated probing method documented." },
        { id: "R3P2", marks: 3, pis: "2.3.1, 4.1.1", text: "S5-PRE signed and dated before first mains power-on, with predicted speed range, V_rms at selected α and closed-loop speed band." },
        { id: "R3P3", marks: 5, pis: "4.2.1", text: "ZCD, firing timer and gate drive tested separately (first on a resistive/lamp load), then the motor in open loop." },
        { id: "R3P4", marks: 4, pis: "4.3.1, 4.3.2", text: "Open-loop speed-vs-α and V_rms-vs-α compared with S3/S4 predictions. Differences explained in terms of an S3 parameter." },
        { id: "R3P5", marks: 4, pis: "2.3.2, 4.3.1", text: "Debugging log opened with ≥1 complete cycle (e.g. ZCD timing or firing fault): symptom with measured value, suspected block, test, root cause, correction, learning." }
      ] },
      R4: { title: "S6 / Control design & integration", evidence: "Loop model and PI derivation; interrupt-latency analysis; predicted band; code listing; closed-loop band and load-step captures; debugging log.", params: [
        { id: "R4P1", marks: 5, pis: "1.1.3, 1.4.1", text: "Speed loop modelled from measured K_plant and sensor gain; PI gains derived. Firmware: mains-synchronous update (per half-cycle) and interrupt latency analysed; ZCD ISR, firing-delay timer and PI controller modular and commented." },
        { id: "R4P2", marks: 5, pis: "1.1.3, 2.3.1", text: "Predicted closed-loop speed band and settling after a load step stated against S1 FRs before closed-loop power-on." },
        { id: "R4P3", marks: 5, pis: "4.2.1, 4.3.2", text: "Closed loop tested: speed band measured under steady load and after a defined load step; measured vs predicted recorded." },
        { id: "R4P4", marks: 5, pis: "2.3.2, 4.3.1", text: "≥2 debugging cycles, including at least one ZCD timing failure or closed-loop instability traced to K_plant or ZCD jitter." }
      ] },
      FINAL: { title: "S7 / Final validation & improvement", evidence: "FR verification matrix; current waveforms and THD at ≥3 angles; before/after improvement data; complete debugging log and documentation.", params: [
        { id: "FINALP1", marks: 5, pis: "4.2.1, 4.3.1", text: "Every S1 FR measured: speed range, closed-loop band under load, THD at ≥3 firing angles (FFT) discussed against IEC 61000-3-2, ZCD jitter." },
        { id: "FINALP2", marks: 5, pis: "2.3.2, 4.3.2", text: "FR verification table with predicted value, measured value, deviation and pass/fail. Gaps traced to K_plant or the V_rms(α) model." },
        { id: "FINALP3", marks: 5, pis: "3.2.3, 4.3.3", text: "At least one improvement driven by test evidence (e.g. ZCD hysteresis increase, snubber change, PI retune). Before/after band or jitter data provided." },
        { id: "FINALP4", marks: 5, pis: "2.3.1, 9.1.2", text: "Debugging log with ≥3 completed cycles (≥1 ZCD/firing failure, ≥1 closed-loop instability). Full documentation: SFD, S3 record, S4 calculations, S5-PRE, FR table, schematic, code, safety notes; reuse declared." }
      ] }
    },
    viva: { marks: 5, pis: "9.1.3, 11.1.2", text: "Each member independently derives V_rms(α), explains ZCD jitter, names the S3 K_plant, and describes the root cause of one closed-loop or ZCD failure.", evidence: "Individual responses to the five reviewer lenses, each member questioned separately; S7-VIVA reflection authored individually; clear ownership of the S2 block." },
    artefact: { marks: 5, pis: "1.4.2, 3.2.2", text: "Speed controllable across the FR range, with closed-loop band-holding under load demonstrated and ZCD jitter within FR.", evidence: "Live demonstration of the completed artefact against the specified operating range and S1 FRs." }
  },
  T4: {
    name: "PFC Rectifier for EV Charging",
    focus: "PFC boost conversion · THD reduction · power-factor measurement · two-loop control architecture · baseline-to-corrected comparison",
    courses: "Power Electronics, Analog Circuit Design & Signals & Systems, EDC, BEE",
    reviews: {
      R1: { title: "S1 & S2 / Theme approval & functional requirements", evidence: "Problem statement; S1 FR table (dated); SFD with PF/THD and loop-bandwidth equations; course-integration map.", params: [
        { id: "R1P1", marks: 3, pis: "3.1.1, 3.1.2", text: "Artefact stated with the theme's academic subtitle. Need defined as an EV-charger front end that must draw near-sinusoidal, in-phase input current, expressed as PF/THD/regulation targets, not as a topology." },
        { id: "R1P2", marks: 4, pis: "2.1.2, 3.1.3", text: "At least 5 FRs, each with value, unit, measurement method and source: THD (%) at ≥2 loads, PF at ≥2 loads, DC-bus regulation and ripple, IEC 61000-3-2 harmonic compliance, efficiency (power analyser / FFT)." },
        { id: "R1P3", marks: 5, pis: "1.3.3, 1.4.1", text: "SFD with ≥3 functional blocks (diode bridge, boost stage, inner current loop, outer voltage loop, sine reference). Each block has I/O signals, governing equation (PF = displacement × distortion factor, boost relation, loop bandwidths) and the FR it satisfies." },
        { id: "R1P4", marks: 3, pis: "1.3.1, 1.3.2", text: "Each block cited to a foundational course and equation (Power Electronics, Analog & Signals & Systems, EDC, BEE); displacement vs distortion PF distinguished. FR table dated before any topology or IC selection." }
      ] },
      R2: { title: "S3 & S4 / Plant model & power stage", evidence: "Baseline THD/PF record (dated before PFC build); L_pfc at f_sw; open-loop current capture; nominal vs measured table; L_pfc, device and bulk-cap calculations; datasheets; stress-check table.", params: [
        { id: "R2P1", marks: 4, pis: "4.1.2, 4.2.1", text: "Uncorrected diode-bridge THD and PF measured first, before the PFC stage is connected, at the same loads planned for corrected tests. L_pfc measured at f_sw; open-loop input-current waveform captured. Instruments recorded." },
        { id: "R2P2", marks: 3, pis: "4.3.2", text: "Measured L_pfc vs nominal, and baseline THD/PF vs theory, compared and differences explained." },
        { id: "R2P3", marks: 5, pis: "2.2.2", text: "L_pfc sized for CCM at minimum load using measured inductance; saturation checked; MOSFET and fast/SiC diode selected; bulk capacitor sized from ripple/hold-up; gate drive defined. ACM artefact: UC3854 (or similar) component calculations. Traceable to S3 and S1." },
        { id: "R2P4", marks: 3, pis: "1.4.1, 3.1.2", text: "Device stresses at peak line (V_bus, peak inductor current) checked against datasheet with margin; mains-side isolation and measurement safety verified." }
      ] },
      R3: { title: "S5 / Sensing & open-loop testing (hard gate)", evidence: "Shunt and conditioning calculations; signed S5-PRE sheet; subsystem test results; open-loop comparison; debugging log.", params: [
        { id: "R3P1", marks: 4, pis: "4.1.2", text: "Current-shunt and conditioning accuracy justified against inner-loop bandwidth; minimum detectable current checked against peak inductor ripple; bus-voltage sensing verified." },
        { id: "R3P2", marks: 3, pis: "2.3.1, 4.1.1", text: "S5-PRE signed and dated before the PFC stage is first powered, with predicted THD, PF and bus regulation at two loads." },
        { id: "R3P3", marks: 5, pis: "4.2.1", text: "Bridge, boost stage (open loop, reduced input via variac), current sensing and sine-reference generator built and tested separately." },
        { id: "R3P4", marks: 4, pis: "4.3.1, 4.3.2", text: "Open-loop input current and bus voltage compared with S3/S4 predictions. Differences explained in terms of measured L_pfc or another S3 parameter." },
        { id: "R3P5", marks: 4, pis: "2.3.2, 4.3.1", text: "Debugging log opened with ≥1 complete cycle: symptom with measured value (e.g. THD, oscillation frequency), suspected block, test, root cause, correction, learning." }
      ] },
      R4: { title: "S6 / Control design & integration", evidence: "Bandwidth-separation statement; inner and outer loop Bode plots; predicted THD/PF; code or IC design sheet; closed-loop V–I captures; debugging log.", params: [
        { id: "R4P1", marks: 5, pis: "1.1.3, 1.4.1", text: "Two-loop bandwidth separation stated before component values: inner current loop f_ci ≈ f_sw/10, outer voltage loop f_cv < 2·f_line (100 Hz). Bode plots for both loops with PM. Digital variant: sampling rate vs f_ci justified; inner-current ISR, outer loop and sine reference modular." },
        { id: "R4P2", marks: 5, pis: "1.1.3, 2.3.1", text: "Predicted THD, PF and DC-bus overshoot on a load step stated against S1 FRs before closed-loop power-on." },
        { id: "R4P3", marks: 5, pis: "4.2.1, 4.3.2", text: "Closed loop tested: input current in phase with supply voltage captured; THD and PF at two loads; load-step bus response recorded vs prediction." },
        { id: "R4P4", marks: 5, pis: "2.3.2, 4.3.1", text: "≥2 debugging cycles, including at least one inner- or outer-loop instability traced to measured L_pfc." }
      ] },
      FINAL: { title: "S7 / Final validation & improvement", evidence: "FR verification matrix; before/after THD and PF table; harmonic spectrum vs IEC 61000-3-2; before/after improvement data; complete debugging log and documentation.", params: [
        { id: "FINALP1", marks: 5, pis: "4.2.1, 4.3.1", text: "Every S1 FR measured: THD and PF before and after PFC at ≥2 loads, displacement vs distortion PF, DC-bus regulation and ripple, IEC 61000-3-2 harmonics." },
        { id: "FINALP2", marks: 5, pis: "2.3.2, 4.3.2", text: "FR verification table with predicted value, measured value, deviation and pass/fail. Gaps traced to measured L_pfc or loop bandwidths." },
        { id: "FINALP3", marks: 5, pis: "3.2.3, 4.3.3", text: "At least one improvement driven by test evidence (e.g. inner-loop gain raised for current tracking at line peaks, f_cv reduced, layout/sensing change). Before/after THD/PF data provided." },
        { id: "FINALP4", marks: 5, pis: "2.3.1, 9.1.2", text: "Debugging log with ≥3 completed cycles (≥1 loop instability). Full documentation: baseline record, SFD, S3/S4 calculations, Bode plots, S5-PRE, FR table, schematic; reuse declared." }
      ] }
    },
    viva: { marks: 5, pis: "9.1.3, 11.1.2", text: "Each member independently explains the two-loop hierarchy, names the measured L_pfc, explains why f_cv < 100 Hz, and describes the root cause of one loop instability.", evidence: "Individual responses to the five reviewer lenses, each member questioned separately; S7-VIVA reflection authored individually; clear ownership of the S2 block." },
    artefact: { marks: 5, pis: "1.4.2, 3.2.2", text: "Measurable THD reduction and PF improvement vs the documented baseline, with input current in phase with supply voltage on oscilloscope.", evidence: "Live demonstration of the completed artefact against the specified operating range and S1 FRs." }
  },
  T5: {
    name: "Battery Protection System",
    focus: "Threshold detection · hysteresis comparator design · MOSFET disconnect · response-time characterisation · false-trip immunity",
    courses: "Analog Circuit Design & EDC, Power Electronics, BEE & Electrical Measurements, Signals & Systems",
    reviews: {
      R1: { title: "S1 & S2 / Theme approval & functional requirements", evidence: "Problem statement; S1 FR table (dated, with IEC 62133 source); SFD with threshold and hysteresis equations; course-integration map.", params: [
        { id: "R1P1", marks: 3, pis: "3.1.1, 3.1.2", text: "Artefact stated with the theme's academic subtitle. Need defined as protection of the stated cell(s) and chemistry against UV/OV/OC, expressed as protection behaviour, not as a protection IC." },
        { id: "R1P2", marks: 4, pis: "2.1.2, 3.1.3", text: "At least 6 FRs, each with value, unit, measurement method and source: UV and OV thresholds with accuracy (±mV), hysteresis band, OC threshold, response time per fault (ms, single-shot capture), false-trip immunity under a defined inrush, R_DS(on) drop/loss. Source: cell datasheet, IEC 62133 / UL 2054." },
        { id: "R1P3", marks: 5, pis: "1.3.3, 1.4.1", text: "SFD with ≥3 functional blocks (divider and reference, UV/OV/OC comparators, hysteresis, delay filter, fault logic/latch, MOSFET disconnect). Each block has I/O signals, governing equation (divider threshold, hysteresis, error budget, RC delay) and the FR it satisfies." },
        { id: "R1P4", marks: 3, pis: "1.3.1, 1.3.2", text: "Each block cited to a foundational course and equation (Analog & EDC, Power Electronics, BEE & Measurements, Signals & Systems). FR table dated before any comparator, IC or MOSFET selection." }
      ] },
      R2: { title: "S3 & S4 / Plant model & power stage", evidence: "R_int and OCV record; bench V_os and propagation delay; measured resistor and reference values; error-budget sheet; threshold, hysteresis and delay calculations; datasheets; MOSFET stress and R_DS(on) check.", params: [
        { id: "R2P1", marks: 4, pis: "4.1.2, 4.2.1", text: "Cell internal resistance R_int and OCV measured; comparator V_os and propagation delay measured on the bench (and compared with datasheet); reference voltage and actual resistor values measured. Instruments recorded." },
        { id: "R2P2", marks: 3, pis: "4.3.2", text: "Measured vs nominal discrepancies (resistor tolerance, V_os, reference, R_int) explained, with their effect on threshold accuracy stated." },
        { id: "R2P3", marks: 5, pis: "2.2.2", text: "Threshold resistors derived from divider equations; worst-case error budget (reference + divider + V_os) compared with the accuracy FR; hysteresis V_hyst ≥ I_max·R_int; delay filter sized from inrush duration. Multi-cell artefact: per-cell thresholds and OC shunt design. Traceable to S3 and S1." },
        { id: "R2P4", marks: 3, pis: "1.4.1, 3.1.2", text: "Back-to-back MOSFET V_DS and I_D checked against datasheet with margin; gate drive vs V_GS(th) with margin; R_DS(on) loss at I_max and its effect on threshold accuracy quantified." }
      ] },
      R3: { title: "S5 / Sensing & open-loop testing (hard gate)", evidence: "Sweep procedure; signed S5-PRE sheet; subsystem test results; trip/reset statistics over 10 sweeps vs budget; debugging log.", params: [
        { id: "R3P1", marks: 4, pis: "4.1.2", text: "PSU voltage-sweep method defined for trip and reset; OC shunt sensing resolution verified against the OC FR; single-shot oscilloscope trigger set-up documented." },
        { id: "R3P2", marks: 3, pis: "2.3.1, 4.1.1", text: "S5-PRE signed and dated before first power-on, with predicted trip/reset voltages, response time per fault type and false-trip margin." },
        { id: "R3P3", marks: 5, pis: "4.2.1", text: "Reference/comparator stage, hysteresis, delay filter and MOSFET switch built and tested separately." },
        { id: "R3P4", marks: 4, pis: "4.3.1, 4.3.2", text: "Trip and reset voltages measured over 10 sweeps (mean and standard deviation) and compared with the error budget. Gap explained in terms of a specific error-budget parameter." },
        { id: "R3P5", marks: 4, pis: "2.3.2, 4.3.1", text: "Debugging log opened with ≥1 complete cycle: symptom with measured value (e.g. trip voltage), suspected block, test, root cause, correction, learning." }
      ] },
      R4: { title: "S6 / Control design & integration", evidence: "Response-time decomposition; fault-logic/state-machine description; single-shot captures for each fault; inrush test capture; debugging log.", params: [
        { id: "R4P1", marks: 5, pis: "1.1.3, 1.4.1", text: "Full protection chain integrated: fault logic/latch and delay/blanking. Response-time budget decomposed (detection delay + filter delay + MOSFET turn-off). If an MCU is used: fault state machine, with hardware fast path and firmware path documented separately." },
        { id: "R4P2", marks: 5, pis: "1.1.3, 2.3.1", text: "Predicted response time for each fault type and false-trip margin against the defined inrush stated against S1 FRs before integrated testing." },
        { id: "R4P3", marks: 5, pis: "4.2.1, 4.3.2", text: "Integrated chain tested: UV, OV and OC individually injected; single-shot capture from V_cell crossing to I_load = 0; inrush transient applied; measured vs predicted recorded." },
        { id: "R4P4", marks: 5, pis: "2.3.2, 4.3.1", text: "≥2 debugging cycles, including at least one threshold-accuracy or response-time failure traced to an error-budget parameter." }
      ] },
      FINAL: { title: "S7 / Final validation & improvement", evidence: "FR verification matrix; IEC 62133 compliance table; before/after improvement data; complete debugging log and documentation.", params: [
        { id: "FINALP1", marks: 5, pis: "4.2.1, 4.3.1", text: "Every S1 FR measured: UV/OV/OC thresholds and hysteresis, response time per fault, false-trip immunity under inrush, R_DS(on) loss, IEC 62133 threshold compliance." },
        { id: "FINALP2", marks: 5, pis: "2.3.2, 4.3.2", text: "FR verification table with predicted value, measured value, deviation and pass/fail. Gaps traced to specific error-budget parameters." },
        { id: "FINALP3", marks: 5, pis: "3.2.3, 4.3.3", text: "At least one improvement driven by test evidence (e.g. resistor re-selection to E96, hysteresis change, blanking-time adjustment). Before/after trip-voltage or response-time data provided." },
        { id: "FINALP4", marks: 5, pis: "2.3.1, 9.1.2", text: "Debugging log with ≥3 completed cycles (≥1 threshold failure and ≥1 response-time failure). Full documentation: SFD, S3 record, error budget, S4 calculations, S5-PRE, FR table, schematic; reuse declared." }
      ] }
    },
    viva: { marks: 5, pis: "9.1.3, 11.1.2", text: "Each member independently derives the UV threshold, explains hysteresis from R_int, names the measured propagation delay, and describes the root cause of one threshold failure.", evidence: "Individual responses to the five reviewer lenses, each member questioned separately; S7-VIVA reflection authored individually; clear ownership of the S2 block." },
    artefact: { marks: 5, pis: "1.4.2, 3.2.2", text: "Load disconnected within the FR response time for each fault type individually, and stays connected under the defined inrush transient.", evidence: "Live demonstration of the completed artefact against the specified operating range and S1 FRs." }
  },
  T6: {
    name: "Battery Management Controller",
    focus: "Multi-cell sensing · SoC estimation · passive balancing · layered protection & telemetry",
    courses: "Analog Circuit Design & Electrical Measurements, Microcontrollers & Embedded Systems, Power Electronics & EDC, Signals & Systems",
    reviews: {
      R1: { title: "S1 & S2 / Theme approval & functional requirements", evidence: "Problem statement; S1 FR table (dated); SFD with SoC, error-budget and balancing equations; course-integration map.", params: [
        { id: "R1P1", marks: 3, pis: "3.1.1, 3.1.2", text: "Artefact stated with the theme's academic subtitle. Need defined as monitoring and management of the stated N-cell pack (chemistry, configuration), not as a dashboard or BMS IC." },
        { id: "R1P2", marks: 4, pis: "2.1.2, 3.1.3", text: "At least 6 FRs, each with value, unit, measurement method and source: per-cell sensing accuracy (mV), pack-current accuracy, SoC error (±%) over a full cycle at C/2, balancing convergence (mV within time), response time per fault (UV/OV/OC/OT), telemetry update rate." },
        { id: "R1P3", marks: 5, pis: "1.3.3, 1.4.1", text: "SFD with ≥3 functional blocks (multi-cell ADC/AFE, Coulomb counter, OCV corrector, balancing switch, protection FSM, telemetry). Each block has I/O signals, governing equation (SoC = SoC₀ − ∫I dt / Q, sensing error budget, I_bal = V_cell/R_bal) and the FR it satisfies." },
        { id: "R1P4", marks: 3, pis: "1.3.1, 1.3.2", text: "Each block cited to a foundational course and equation (Analog & Measurements, Microcontrollers, Power Electronics & EDC, Signals & Systems). FR table dated before any AFE, MCU or component selection." }
      ] },
      R2: { title: "S3 & S4 / Plant model & power stage", evidence: "Measured OCV-SoC table for these cells; capacity and R_int; imbalance record; current-sense calibration; error-budget sheet; R_bal and threshold calculations; datasheets; MOSFET checks.", params: [
        { id: "R2P1", marks: 4, pis: "4.1.2, 4.2.1", text: "OCV-SoC curve measured for these specific cells (step discharge in 10% SoC steps, 30-min rest per step); cell capacity and R_int measured; initial cell imbalance recorded; current-sense calibrated. Instruments recorded." },
        { id: "R2P2", marks: 3, pis: "4.3.2", text: "Measured OCV-SoC curve and capacity compared with the chemistry datasheet and rated values, and differences explained." },
        { id: "R2P3", marks: 5, pis: "2.2.2", text: "Per-cell sensing error budget (divider + mux leakage + ADC LSB + reference) vs FR; R_bal sized from imbalance and convergence target; OCV-correction schedule; protection thresholds per IEC 62133. Traceable to S3 and S1." },
        { id: "R2P4", marks: 3, pis: "1.4.1, 3.1.2", text: "Balancing and disconnect MOSFETs checked: V_GS(th), R_DS(on), V and I ratings with margin; power dissipation in R_bal and switches verified." }
      ] },
      R3: { title: "S5 / Sensing & open-loop testing (hard gate)", evidence: "Reference-injection results per channel; signed S5-PRE sheet; subsystem test results; error vs budget comparison; debugging log.", params: [
        { id: "R3P1", marks: 4, pis: "4.1.2", text: "Each sensing channel checked by reference injection from a calibrated source against the error budget; current-sense resolution vs Coulomb-counting drift FR; anti-alias filter vs sample rate justified." },
        { id: "R3P2", marks: 3, pis: "2.3.1, 4.1.1", text: "S5-PRE signed and dated before first power-on, with predicted SoC drift, balancing convergence time and fault response times." },
        { id: "R3P3", marks: 5, pis: "4.2.1", text: "AFE/ADC channels, current sensing, balancing switches, hardware protection and telemetry built and tested separately." },
        { id: "R3P4", marks: 4, pis: "4.3.1, 4.3.2", text: "Measured per-channel and current-sense errors compared with the error budget. Gaps explained in terms of a specific budget component." },
        { id: "R3P5", marks: 4, pis: "2.3.2, 4.3.1", text: "Debugging log opened with ≥1 complete cycle: symptom with measured value, suspected block, test, root cause, correction, learning." }
      ] },
      R4: { title: "S6 / Control design & integration", evidence: "Firmware architecture and telemetry frame; Git log; predicted drift/convergence/response times; full-cycle log; balancing log; fault-injection captures; debugging log.", params: [
        { id: "R4P1", marks: 5, pis: "1.1.3, 1.4.1", text: "Firmware integrated: Coulomb-counting ISR, OCV correction, balancing FSM, protection FSM and telemetry encoder in modular functions; sample rate justified; hardware fast path and firmware supervision separated; telemetry frame defined (fields, units, rate); Git history maintained." },
        { id: "R4P2", marks: 5, pis: "1.1.3, 2.3.1", text: "Predicted SoC drift over a full cycle, balancing convergence time, and hardware and firmware response times per fault, stated against S1 FRs before integrated testing." },
        { id: "R4P3", marks: 5, pis: "4.2.1, 4.3.2", text: "Integrated system tested: full charge–discharge cycle logged; balancing from a deliberate imbalance; faults individually injected; measured vs predicted recorded." },
        { id: "R4P4", marks: 5, pis: "2.3.2, 4.3.1", text: "≥2 debugging cycles, including at least one sensing-accuracy or SoC-drift failure traced to the OCV curve or the error budget." }
      ] },
      FINAL: { title: "S7 / Final validation & improvement", evidence: "FR verification matrix; logged telemetry dataset; before/after improvement data; complete debugging log and documentation; Git repository.", params: [
        { id: "FINALP1", marks: 5, pis: "4.2.1, 4.3.1", text: "Every S1 FR measured: SoC accuracy over a full cycle vs reference Ah (before/after OCV correction), balancing convergence, UV/OV/OC/OT hardware and firmware response times, telemetry rate. Logged dataset used as primary evidence." },
        { id: "FINALP2", marks: 5, pis: "2.3.2, 4.3.2", text: "FR verification table with predicted value, measured value, deviation and pass/fail. Gaps traced to the OCV curve, current-sense error or the error budget." },
        { id: "FINALP3", marks: 5, pis: "3.2.3, 4.3.3", text: "At least one improvement driven by test evidence (e.g. batch-specific OCV table, current-offset calibration, R_bal change). Before/after SoC or convergence data provided." },
        { id: "FINALP4", marks: 5, pis: "2.3.1, 9.1.2", text: "Debugging log with ≥3 completed cycles (≥1 sensing failure, ≥1 SoC-drift failure). Full documentation: SFD, S3 record, error budget, S4 calculations, S5-PRE, FR table, schematic, telemetry dataset, Git repository; reuse declared." }
      ] }
    },
    viva: { marks: 5, pis: "9.1.3, 11.1.2", text: "Each member independently derives the sensing error budget, explains Coulomb-counting drift and OCV correction, names R_bal, and describes the root cause of one SoC failure.", evidence: "Individual responses to the five reviewer lenses, each member questioned separately; S7-VIVA reflection authored individually; clear ownership of the S2 block." },
    artefact: { marks: 5, pis: "1.4.2, 3.2.2", text: "SoC within FR accuracy over a full cycle, balancing convergence from a deliberate imbalance, and all four fault types individually verified.", evidence: "Live demonstration of the completed artefact against the specified operating range and S1 FRs." }
  }
};
