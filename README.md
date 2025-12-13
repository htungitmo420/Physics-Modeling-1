# Physics Modeling - Galperin's Billiard Ball Simulation

Galperin's elastic collision simulation to calculate Pi through counting collisions.

🔗 **Live Demo**: [https://htungitmo420.github.io/Physics-Modeling-1/](https://htungitmo420.github.io/Physics-Modeling-1/)

## Introduction

This is a visual physics simulation of **Galperin's Billiard Ball Problem** - a unique method to calculate Pi by counting elastic collisions between two objects with different masses.

### How It Works

When the mass of object 2 equals $100^n$ times the mass of object 1, the number of collisions will start with the digits of Pi:

- $m_2 = 100 \times m_1$ → 31 collisions (3.1...)
- $m_2 = 10000 \times m_1$ → 314 collisions (3.14...)
- $m_2 = 1000000 \times m_1$ → 3141 collisions (3.141...)

![alt text](Presentation/images/image.png/)

- n = 2 | m2/m1 = 100.0 | N_collisions = 31

![alt text](Presentation/images/image2.png)

## Features

- Accurate elastic collision simulation
- Real-time collision count display
- Adjust mass and initial velocity (Maximum mass is 1M)
- Elastic and inelastic collision modes

## Usage Guide

1. **Initialize values**:

   - Enter mass for object 1 and object 2
   - Set initial velocity (object 1 usually = 0, object 2 < 0)
   - Choose color for each object

2. **Run simulation**:

   - Press **Start** button to begin
   - Press **Stop** to pause
   - Press **Reset** to restart

- [UPD 13/12/2025] > Currently there are some errors if velocity is too fast (set object 2 velocity to -2 for the most **accurate** simulation)

## References

- [3Blue1Brown - Pi hiding in prime regularities](https://www.youtube.com/watch?v=HEfHFsfGXjs)
- [Galperin, G. (2003) - Playing pool with π](https://www.maths.tcd.ie/~lebed/Galperin.%20Playing%20pool%20with%20pi.pdf)
