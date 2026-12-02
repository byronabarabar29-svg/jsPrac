const pantry = [
  { sku: "A10", name: "Tomatoes", qty: 4, expires: "2027-01-01", zone: "fridge" },
  { sku: "D43", name: "Pineapples", qty: 2, expires: "2020-01-01", zone: "general" }
];

const rawData = [
  "A10|Tomatoes|5|2027-01-01",
  "B21|Bananas|10|2027-01-01",
  "C32|Eggs|3|2027-01-01|fridge",
  "C32|Eggs|3|2027-01-01",
  "D43|Pineapples|0|2027-01-01",
  "E54|Peppers|-1|2027-01-01|fridge"
];

function parseShipment(rawData) {
  let newData = [];

  for (let i = 0; i < rawData.length; i++) {
    let data = rawData[i].split("|");
    let nextData = (i < rawData.length - 1) ? rawData[i + 1].split("|")
      : null;

    if (nextData === null || data[0] !== nextData[0]) {
      newData.push({
        sku: data[0],
        name: data[1],
        qty: Number(data[2]),
        expires: data[3],
        zone: data[4] || "general",
      });
    }
  }

  return newData;
}

function planRestock(pantry, shipment) {
  const actions = [];

  for (let i = 0; i < shipment.length; i++) {
    let currentShipment = shipment[i];
    let itemExists = false;

    if (currentShipment.qty <= 0) {
      actions.push({
        type: "discard",
        item: currentShipment
      });
      continue;
    }

    for (let j = 0; j < pantry.length; j++) {
      if (currentShipment.sku === pantry[j].sku) {
        itemExists = true;
        break;
      }
    }

    if (itemExists) {
      actions.push({
        type: "restock",
        item: currentShipment
      });
    } else {
      actions.push({
        type: "donate",
        item: currentShipment
      });
    }
  }

  return actions;
}

function groupByZone(actions) {
  const groupedActions = {};

  for (let i = 0; i < actions.length; i++) {
    let currentAction = actions[i];
    let zone = currentAction.item.zone;

    if (zone in groupedActions) {
      groupedActions[zone].push(currentAction);
    } else {
      groupedActions[zone] = [currentAction];
    }
  }

  return groupedActions;
}

function clonePantry(pantry) {
  let clonedPantry = [];

  for (let i = 0; i < pantry.length; i++) {
    let item = pantry[i];

    let clonedItem = {
      sku: item.sku,
      name: item.name,
      qty: item.qty,
      expires: item.expires,
      zone: item.zone
    };

    clonedPantry.push(clonedItem);
  }

  return clonedPantry;
}

// 1. Convert raw shipment strings into objects
const parsedShipment = parseShipment(rawData);

// 2. Create a copy of the original pantry
const updatedPantry = clonePantry(pantry);

// 3. Determine what to do with each shipment item
const actions = planRestock(updatedPantry, parsedShipment);

// 4. Group actions according to storage zone
const groupedActions = groupByZone(actions);

console.log(groupedActions)