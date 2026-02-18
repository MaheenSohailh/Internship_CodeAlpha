const display = document.getElementById("display");
const result = document.getElementById("result");
const operators = "+-*/.%";

document.addEventListener("keydown", ({ key }) =>
    !isNaN(key) || operators.includes(key) ? append(key) :
        key === "Enter" ? calculate() :
            key === "Backspace" ? deleteLast() :
                key === "Escape" ? clearDisplay() : null
);

function append(value) {
    const last = display.value.slice(-1);

    if (display.value === "0") {
        if (value === "+" || value === "-") return display.value += value;
        if (!operators.includes(value)) return display.value = value, showResult();
    }

    if (operators.includes(value) && operators.includes(last))
        return display.value = display.value.slice(0, -1) + value;

    display.value += value;
    showResult();
}

function clearDisplay() {
    display.value = "0";
    result.innerHTML = "";
}

function deleteLast() {
    if (!display.value) return;
    display.value = display.value.slice(0, -1) || "0";
    display.value === "0" ? result.innerHTML = "" : showResult();
}

function calculate() {
    let expr = display.value.trim();
    if (!expr) return;

    const last = expr.slice(-1);

    try {
        if (operators.includes(last)) {
            const base = expr.slice(0, -1);
            if (!base) return display.value = "0", result.innerHTML = "";

            const val = eval(base);
            display.value =
                last === "+" ? val + val :
                    last === "-" ? val - val :
                        last === "*" ? val * val :
                            last === "/" ? val / val :
                                val % val;
        } else {
            const val = eval(expr);
            if (isFinite(val)) display.value = val;
        }

        result.innerHTML = "";
    } catch {
        display.value = "0";
        result.innerHTML = "";
    }
}

function showResult() {
    try { result.innerHTML = "= " + eval(display.value); }
    catch { result.innerHTML = ""; }
}