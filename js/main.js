// main.js - Orchestrates the UI and Visualization

// Global State
let globalArray = [];
let currentAlgorithm = null;
let isSorting = false;
let delayTimer = 50; // default delay in ms

// DOM Elements
const container = document.getElementById('visualization-container');
const generateBtn = document.getElementById('generate-btn');
const sortBtn = document.getElementById('sort-btn');
const sizeSlider = document.getElementById('size-slider');
const speedSlider = document.getElementById('speed-slider');
const algoButtons = document.querySelectorAll('.algo-btn');
const themeToggle = document.getElementById('theme-toggle');

// --- Initialization ---

// Create the initial random array on load
document.addEventListener('DOMContentLoaded', () => {
    updateDelay();
    generateNewArray();
    setupEventListeners();
});

// --- Core Functions ---

/**
 * Generates a new random array and renders it to the screen.
 * I mean, why sort an already sorted array? That's just boring.
 */
function generateNewArray() {
    if (isSorting) return; // Don't interrupt the maestro

    const size = parseInt(sizeSlider.value);
    globalArray = [];
    container.innerHTML = ''; // Clear out the old bars

    for (let i = 0; i < size; i++) {
        // Values between 5 and 100 (represents percentage height)
        const value = Math.floor(Math.random() * 96) + 5; 
        globalArray.push(value);
        
        const bar = document.createElement('div');
        bar.classList.add('array-bar');
        bar.style.height = `${value}%`;
        bar.dataset.index = i;
        bar.dataset.val = value;
        container.appendChild(bar);
    }
}

/**
 * Updates the delay timer based on the speed slider.
 */
function updateDelay() {
    // Inverse relationship: higher slider value = lower delay
    const speedValue = parseInt(speedSlider.value); // 1 to 100
    delayTimer = 500 - ((speedValue - 1) * 5);
    if (delayTimer < 5) delayTimer = 5; // Minimum 5ms
}

/**
 * Zzzzz...
 * @param {number} ms 
 */
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// --- Event Listeners ---

function setupEventListeners() {
    generateBtn.addEventListener('click', generateNewArray);
    sizeSlider.addEventListener('input', generateNewArray);
    speedSlider.addEventListener('input', updateDelay);
    
    algoButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (isSorting) return;
            
            algoButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentAlgorithm = e.target.dataset.algo;
        });
    });

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        // Because a fun UI needs appropriately fun emojis!
        if (document.body.classList.contains('dark-mode')) {
            themeToggle.textContent = '☀️ Light Mode';
        } else {
            themeToggle.textContent = '🌙 Dark Mode';
        }
    });

    sortBtn.addEventListener('click', async () => {
        if (isSorting) return;
        if (!currentAlgorithm) {
            alert("Hold your horses, Salma! Select an algorithm first.");
            return;
        }

        isSorting = true;
        disableControls(true);

        try {
            switch(currentAlgorithm) {
                case 'bubble':
                    await bubbleSort(globalArray);
                    break;
                case 'selection':
                    await selectionSort(globalArray);
                    break;
                case 'insertion':
                    await insertionSort(globalArray);
                    break;
                case 'merge':
                    await mergeSort(globalArray, 0, globalArray.length - 1);
                    break;
                case 'quick':
                    await quickSort(globalArray, 0, globalArray.length - 1);
                    break;
            }
            markAllSorted();
        } catch (err) {
            console.error("Sorting interrupted or errored out:", err);
        } finally {
            isSorting = false;
            disableControls(false);
        }
    });
}

/**
 * Toggles disabled state of UI controls.
 * @param {boolean} disabled 
 */
function disableControls(disabled) {
    generateBtn.disabled = disabled;
    sizeSlider.disabled = disabled;
    sortBtn.disabled = disabled;
    algoButtons.forEach(btn => btn.disabled = disabled);
}

// --- DOM Manipulation Helpers for Algorithms ---

/**
 * Returns the DOM element for a specific bar index.
 * @param {number} index 
 */
function getBar(index) {
    return container.children[index];
}

/**
 * Swaps two bars visually and in the data array.
 * @param {number} idx1 
 * @param {number} idx2 
 */
async function swapBars(arr, idx1, idx2) {
    let temp = arr[idx1];
    arr[idx1] = arr[idx2];
    arr[idx2] = temp;

    const bar1 = getBar(idx1);
    const bar2 = getBar(idx2);

    const height1 = bar1.style.height;
    bar1.style.height = bar2.style.height;
    bar2.style.height = height1;
}

/**
 * Changes a bar's height. Useful for Merge Sort which overwrites.
 */
async function overwriteBar(index, newHeightPercentage) {
    const bar = getBar(index);
    bar.style.height = `${newHeightPercentage}%`;
}

function setBarColor(index, colorCssVar) {
    const bar = getBar(index);
    if(bar) {
        bar.style.backgroundColor = `var(${colorCssVar})`;
    }
}

function resetBarColor(index) {
    const bar = getBar(index);
    if(bar) {
        bar.style.backgroundColor = 'var(--bar-default)';
    }
}

/**
 * Marks all bars as sorted (green). Because everyone loves a happy ending.
 */
function markAllSorted() {
    for (let i = 0; i < globalArray.length; i++) {
        setBarColor(i, '--bar-sorted');
    }
}
