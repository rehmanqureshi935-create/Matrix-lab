"""Verify the MATRIXLAB transformations with NumPy and plot them with Matplotlib."""
import numpy as np
import matplotlib.pyplot as plt

TRIANGLE = np.array([[1, 4, 2], [1, 1, 3], [1, 1, 1]], dtype=float)  # columns A, B, C

def translation(tx, ty): return np.array([[1, 0, tx], [0, 1, ty], [0, 0, 1]], float)
def rotation(deg):
    t = np.radians(deg); c, s = np.cos(t), np.sin(t)
    return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])
def scaling(sx, sy): return np.diag([sx, sy, 1.0])

if __name__ == "__main__":
    for name, M in {"translation": translation(3, 2), "rotation": rotation(90), "scaling": scaling(2, 2)}.items():
        out = M @ TRIANGLE
        print(f"{name}\n{np.round(M, 3)}\ndet = {np.linalg.det(M[:2, :2]):.3f}\n{np.round(out[:2], 3)}\n")
        plt.fill(*TRIANGLE[:2], alpha=.2, label="original"); plt.fill(*out[:2], alpha=.4, label=name)
        plt.axis("equal"); plt.grid(True); plt.legend(); plt.title(name); plt.show()
