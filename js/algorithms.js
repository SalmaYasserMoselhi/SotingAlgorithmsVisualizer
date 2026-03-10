// algorithms.js - The brains behind the operation

/**
 * Bubble Sort: The gentle giant of sorting algorithms. 
 * Slow, steady, and makes a lot of unnecessary comparisons.
 */
async function bubbleSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            setBarColor(j, '--bar-compare');
            setBarColor(j + 1, '--bar-compare');
            await sleep(delayTimer);

            if (arr[j] > arr[j + 1]) {
                setBarColor(j, '--bar-swap');
                setBarColor(j + 1, '--bar-swap');
                await swapBars(arr, j, j + 1);
                await sleep(delayTimer);
            }

            resetBarColor(j);
            resetBarColor(j + 1);
        }
        setBarColor(n - i - 1, '--bar-sorted');
    }
    setBarColor(0, '--bar-sorted');
}

/**
 * Selection Sort: The picky shopper.
 * Looks through the whole list to find the absolute smallest item before making a move.
 */
async function selectionSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        setBarColor(minIdx, '--bar-swap');

        for (let j = i + 1; j < n; j++) {
            setBarColor(j, '--bar-compare');
            await sleep(delayTimer);

            if (arr[j] < arr[minIdx]) {
                if (minIdx !== i) {
                    resetBarColor(minIdx); 
                }
                minIdx = j;
                setBarColor(minIdx, '--bar-swap'); 
            } else {
                resetBarColor(j); 
            }
        }

        if (minIdx !== i) {
            await swapBars(arr, minIdx, i);
            await sleep(delayTimer);
        }
        
        resetBarColor(minIdx);
        setBarColor(i, '--bar-sorted'); 
    }
    setBarColor(n - 1, '--bar-sorted');
}

/**
 * Insertion Sort: How most people sort their hand of cards.
 */
async function insertionSort(arr) {
    const n = arr.length;
    setBarColor(0, '--bar-sorted'); 

    for (let i = 1; i < n; i++) {
        let key = arr[i];
        let j = i - 1;

        setBarColor(i, '--bar-swap');
        await sleep(delayTimer);

        while (j >= 0 && arr[j] > key) {
            setBarColor(j, '--bar-compare');
            await sleep(delayTimer);

            await overwriteBar(j + 1, arr[j]);
            arr[j + 1] = arr[j];
            
            resetBarColor(j);
            setBarColor(j + 1, '--bar-sorted'); 
            
            j = j - 1;
        }
        arr[j + 1] = key;
        await overwriteBar(j + 1, key);
        setBarColor(j + 1, '--bar-sorted');
        
        await sleep(delayTimer);
    }
}

/**
 * Merge Sort: Divide and Conquer!
 */
async function mergeSort(arr, l, r) {
    if (l >= r) return;

    const m = Math.floor((l + r) / 2);

    await mergeSort(arr, l, m);
    await mergeSort(arr, m + 1, r);
    
    await merge(arr, l, m, r);
}

// Helper for mergeSort
async function merge(arr, l, m, r) {
    const n1 = m - l + 1;
    const n2 = r - m;

    let L = new Array(n1);
    let R = new Array(n2);

    for (let i = 0; i < n1; i++) L[i] = arr[l + i];
    for (let j = 0; j < n2; j++) R[j] = arr[m + 1 + j];

    let i = 0, j = 0, k = l;

    while (i < n1 && j < n2) {
        setBarColor(k, '--bar-compare');
        await sleep(delayTimer);

        if (L[i] <= R[j]) {
            setBarColor(k, '--bar-swap');
            arr[k] = L[i];
            await overwriteBar(k, L[i]);
            i++;
        } else {
            setBarColor(k, '--bar-swap');
            arr[k] = R[j];
            await overwriteBar(k, R[j]);
            j++;
        }
        await sleep(delayTimer);
        resetBarColor(k);
        k++;
    }

    while (i < n1) {
        setBarColor(k, '--bar-swap');
        arr[k] = L[i];
        await overwriteBar(k, L[i]);
        await sleep(delayTimer);
        resetBarColor(k);
        i++; k++;
    }

    while (j < n2) {
        setBarColor(k, '--bar-swap');
        arr[k] = R[j];
        await overwriteBar(k, R[j]);
        await sleep(delayTimer);
        resetBarColor(k);
        j++; k++;
    }
}

/**
 * Quick Sort: The cool kid on the block.
 */
async function quickSort(arr, low, high) {
    if (low < high) {
        const pi = await partition(arr, low, high);

        await quickSort(arr, low, pi - 1);
        await quickSort(arr, pi + 1, high);
    } else if (low >= 0 && high >= 0 && low < arr.length && high < arr.length) {
        setBarColor(low, '--bar-sorted');
    }
}

// Helper for quickSort
async function partition(arr, low, high) {
    let pivot = arr[high];
    setBarColor(high, '--bar-swap'); 
    
    let i = (low - 1);

    for (let j = low; j <= high - 1; j++) {
        setBarColor(j, '--bar-compare');
        await sleep(delayTimer);

        if (arr[j] < pivot) {
            i++;
            await swapBars(arr, i, j);
        }
        resetBarColor(j);
    }
    
    await swapBars(arr, i + 1, high);
    resetBarColor(high);
    
    setBarColor(i + 1, '--bar-sorted');
    await sleep(delayTimer);

    return (i + 1);
}
