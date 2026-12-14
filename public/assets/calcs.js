console.log("hi there");

const lane = document.getElementById("lane");
const laps = document.getElementById("laps");
const result = document.getElementById("result");

function updateResult() {
  const laneValue = Number(lane.value);
  const lapsValue = laps.valueAsNumber;

  console.log("laneValue", laneValue);
  console.log("lapsValue", lapsValue);

  let totalMeters = laneValue * lapsValue;

  result.value = totalMeters * 0.0006213712;
}

const button = document.getElementById("calcMiles");
button.addEventListener("click", updateResult);
