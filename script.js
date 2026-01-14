function showMessage(msg, type) {
    let message = document.getElementById("message");
    message.innerText = msg;
    message.className = type;
}
let arr = [];

function displayArray() {
    document.getElementById("arrayDisplay").innerText =
        "Array: [ " + arr.join(", ") + " ]";
}
function addElement() {
    let input = document.getElementById("element").value;

    if (input.trim() === "") {
        showMessage("Please enter numbers", "error");
        return;
    }

    let values = input.split(",");

    for (let i = 0; i < values.length; i++) {
        let num = values[i].trim();

        if (num === "" || isNaN(num)) {
            showMessage("Use only numbers separated by commas", "error");
            return;
        }

        arr.push(Number(num));
    }

    displayArray();
    showMessage("Elements added successfully", "success");
    document.getElementById("element").value = "";
}

function deleteElement() {
    let input = document.getElementById("element").value;

    if (input.trim() === "") {
        showMessage("Enter numbers to delete", "error");
        return;
    }

    let values = input.split(",");
    let deletedAny = false;

    for (let i = 0; i < values.length; i++) {
        let num = values[i].trim();

        if (isNaN(num)) {
            showMessage("Invalid input for deletion", "error");
            return;
        }

        let index = arr.indexOf(Number(num));
        if (index !== -1) {
            arr.splice(index, 1);
            deletedAny = true;
        }
    }

    if (deletedAny) {
        displayArray();
        showMessage("Elements deleted successfully", "success");
    } else {
        showMessage("No matching elements found", "error");
    }

    document.getElementById("element").value = "";
}
function searchElement() {
    let input = document.getElementById("element").value;

    if (input.trim() === "") {
        showMessage("Enter numbers to search", "error");
        return;
    }

    let values = input.split(",");
    let foundMsg = [];

    for (let i = 0; i < values.length; i++) {
        let num = values[i].trim();

        if (isNaN(num)) {
            showMessage("Invalid input for search", "error");
            return;
        }

        let index = arr.indexOf(Number(num));
        if (index !== -1) {
            foundMsg.push(num + " at index " + index);
        } else {
            foundMsg.push(num + " not found");
        }
    }

    showMessage(foundMsg.join(" | "), "success");
}

function sortArray() {
    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }

    displayArray();
    document.getElementById("message").innerText = "Array sorted";
}