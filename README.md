# Interactive Algorithm Visualizer

An interactive **sorting algorithm visualizer** built with **React**, **Tailwind CSS**, and optional **Framer Motion** animations.  
Visualize **Bubble Sort** and **Merge Sort** step-by-step with **speed and array size control**.  

This project is perfect for learning **React state management**, **async JavaScript**, and **algorithm visualization**, and is a strong addition to a developer CV.

---

## 🔥 Features

- **Bubble Sort Visualization** – See each swap step in action.  
- **Merge Sort Visualization** – Recursive algorithm visualization.  
- **Color-coded Bars**  
  - Blue → Normal  
  - Red → Currently comparing  
  - Green → Sorted  
- **Speed Slider** – Control animation speed.  
- **Array Size Slider** – Generate arrays from 10 to 100 elements.  
- **New Array Button** – Generate a new random array.  
- **Disabled Controls While Sorting** – Prevents breaking the animation.  
- **Smooth Animations** (optional) with Framer Motion.  

---

## 🛠️ Tech Stack

- **React** – Frontend framework  
- **Tailwind CSS** – Utility-first styling  
- **Framer Motion** (optional) – Smooth bar animations  
- **JavaScript** – Algorithm logic and async operations  

---

## 💡 How It Works

1. User generates an array or changes the array size.  
2. User selects **Bubble Sort** or **Merge Sort**.  
3. Algorithm runs **step-by-step**, updating React state:  
   - `activeBars` → bars currently being compared (red)  
   - `sortedBars` → bars that are already sorted (green)  
4. `await sleep(speed)` pauses execution to animate the bars.  
5. The array updates on the UI after every comparison or swap.

---

## 🎨 Demo Screenshots

**Initial Array**  

![Initial Array](screenshots/initial-array.png)  

**Bubble Sort Running**  

![Bubble Sort](screenshots/bubble-sort.png)  

**Merge Sort Running**  

![Merge Sort](screenshots/merge-sort.png)  

**Sorted Array**  

![Sorted Array](screenshots/sorted-array.png)  

> *Tip: Create a `screenshots/` folder and add your screenshots before pushing to GitHub.*

---

## 🚀 Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/react-algorithm-visualizer.git
cd react-algorithm-visualizer