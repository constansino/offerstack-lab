const elements = {
  offerType: document.querySelector("#offerType"),
  resultType: document.querySelector("#resultType"),
  baseRate: document.querySelector("#baseRate"),
  hours: document.querySelector("#hours"),
  urgency: document.querySelector("#urgency"),
  proof: document.querySelector("#proof"),
  proofValue: document.querySelector("#proofValue"),
  promise: document.querySelector("#promise"),
  deliverables: document.querySelector("#deliverables"),
  addOns: [...document.querySelectorAll('.stack input[type="checkbox"]')],
  starterPrice: document.querySelector("#starterPrice"),
  signaturePrice: document.querySelector("#signaturePrice"),
  authorityPrice: document.querySelector("#authorityPrice"),
  starterMeta: document.querySelector("#starterMeta"),
  signatureMeta: document.querySelector("#signatureMeta"),
  authorityMeta: document.querySelector("#authorityMeta"),
  guaranteeAngle: document.querySelector("#guaranteeAngle"),
  objectionShield: document.querySelector("#objectionShield"),
  upsellNote: document.querySelector("#upsellNote"),
  marginNote: document.querySelector("#marginNote"),
  clientPitch: document.querySelector("#clientPitch"),
  copyPitch: document.querySelector("#copyPitch"),
  walletAddress: document.querySelector("#walletAddress"),
  copyWallet: document.querySelector("#copyWallet")
};

const urgencyFactor = {
  standard: 1,
  tight: 1.16,
  rush: 1.32
};

const proofFactor = {
  1: 0.9,
  2: 0.96,
  3: 1,
  4: 1.07,
  5: 1.15
};

const offerMeta = {
  "funnel rebuild": "a sharper funnel path tied to one buying journey",
  "content sprint": "a fast production package with visible delivery momentum",
  "growth audit": "a diagnostic package with ranked action paths",
  "launch system": "a launch-focused build with positioning and execution",
  "automation setup": "a workflow package that removes repeat manual effort",
  "conversion cleanup": "a conversion-focused cleanup with fast wins first"
};

function formatMoney(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(Math.round(value));
}

function capitalizeWords(text) {
  return text
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function buildGuarantee(resultType, proof) {
  if (Number(proof) >= 4) {
    return `Use a stronger confidence guarantee: if the client does not leave with a clearer path to ${resultType}, extend the support window until the missing piece is delivered.`;
  }

  if (Number(proof) <= 2) {
    return `Keep the guarantee operational, not outcome-heavy. Promise clarity, speed, and delivery quality around ${resultType} instead of hard numerical lifts.`;
  }

  return `Offer a measured guarantee: clear delivery milestones, clean handoff, and a tighter path to ${resultType} without vague promises.`;
}

function buildObjection(urgency, proof) {
  if (urgency === "rush") {
    return "Price resistance will center on urgency. Keep the rush tier visible so fast turnaround is treated as premium capacity, not default service.";
  }

  if (Number(proof) <= 2) {
    return "The main objection is credibility. Lean harder on process, deliverables, and reduced risk instead of trying to overclaim results.";
  }

  return "The main objection is scope confusion. Package the middle tier as the cleanest path and make the cheaper tier obviously narrower.";
}

function calculate() {
  const offerType = elements.offerType.value;
  const resultType = elements.resultType.value;
  const baseRate = Number(elements.baseRate.value) || 0;
  const hours = Number(elements.hours.value) || 0;
  const urgency = elements.urgency.value;
  const proof = elements.proof.value;
  const promise = elements.promise.value.trim();
  const deliverables = elements.deliverables.value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  const addOns = elements.addOns.filter((item) => item.checked).map((item) => item.value);

  const baseValue = baseRate * hours * urgencyFactor[urgency] * proofFactor[proof];
  const addOnValue = addOns.length * Math.max(baseRate * 1.2, 180);
  const signature = baseValue + addOnValue;
  const starter = signature * 0.74;
  const authority = signature * 1.35 + baseRate * 3;

  elements.proofValue.textContent = `${proof} / 5`;
  elements.starterPrice.textContent = formatMoney(starter);
  elements.signaturePrice.textContent = formatMoney(signature);
  elements.authorityPrice.textContent = formatMoney(authority);

  elements.starterMeta.textContent = "Lower access, tighter scope, and fewer support layers.";
  elements.signatureMeta.textContent = `Best anchor for ${offerMeta[offerType]}.`;
  elements.authorityMeta.textContent = "Adds speed, support layers, and more premium positioning.";

  elements.guaranteeAngle.textContent = buildGuarantee(resultType, proof);
  elements.objectionShield.textContent = buildObjection(urgency, proof);
  elements.upsellNote.textContent = addOns.length
    ? `${addOns.map(capitalizeWords).join(", ")} can be used as visible margin layers and future upgrade triggers.`
    : "No support layers are selected yet, so the offer competes more directly on price. Add one or two operational layers to widen perceived value.";

  const effectiveRate = signature / Math.max(hours, 1);
  elements.marginNote.textContent = `Signature lands at ${formatMoney(signature)}, or about ${formatMoney(effectiveRate)} per planned hour. Keep Starter for budget pressure and Authority high enough that extra speed and access never feel cheap.`;

  elements.clientPitch.value = [
    `Recommended productized offer for ${offerType}:`,
    ``,
    `Main promise: ${promise || "Clarify the core promise before sending the offer."}`,
    `Target result: ${resultType}.`,
    `Core deliverables: ${deliverables.length ? deliverables.slice(0, 5).join(", ") : "To be defined"}.`,
    ``,
    `Offer ladder:`,
    `Starter ${formatMoney(starter)} for a narrower version of the work.`,
    `Signature ${formatMoney(signature)} as the recommended package.`,
    `Authority ${formatMoney(authority)} for faster support, more guidance, and stronger premium positioning.`,
    ``,
    `Guarantee angle: ${buildGuarantee(resultType, proof)}`,
    `Objection shield: ${buildObjection(urgency, proof)}`,
    `Included add-on layers: ${addOns.length ? addOns.map(capitalizeWords).join(", ") : "None selected yet"}.`,
    `Commercial framing: use Signature as the default recommendation, keep Starter visibly narrower, and let Authority make premium speed expensive on purpose.`
  ].join("\n");
}

async function copyText(text, button) {
  const original = button.textContent;

  try {
    await navigator.clipboard.writeText(text);
    button.textContent = "Copied";
  } catch (error) {
    button.textContent = "Copy failed";
  }

  window.setTimeout(() => {
    button.textContent = original;
  }, 1200);
}

[
  elements.offerType,
  elements.resultType,
  elements.baseRate,
  elements.hours,
  elements.urgency,
  elements.proof,
  elements.promise,
  elements.deliverables,
  ...elements.addOns
].forEach((element) => {
  element.addEventListener("input", calculate);
  element.addEventListener("change", calculate);
});

elements.copyPitch.addEventListener("click", () => {
  copyText(elements.clientPitch.value, elements.copyPitch);
});

elements.copyWallet.addEventListener("click", () => {
  copyText(elements.walletAddress.textContent.trim(), elements.copyWallet);
});

calculate();
