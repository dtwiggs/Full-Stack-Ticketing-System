import requests
import time
import statistics
import pandas as pd
import matplotlib.pyplot as plt

from pathlib import Path

BASE_URL = "http://127.0.0.1:8000"
EVENT_ID = 1
NUM_REQUESTS = 10

OUTPUT_DIR = Path(__file__).resolve().parent

database_times = []
redis_times = []

def measure_request(use_cache, expected_status):

    start_time = time.perf_counter()

    response = requests.get(
        f"{BASE_URL}/events/{EVENT_ID}",
        params={"use_cache": use_cache},
        timeout=15
    )

    end_time = time.perf_counter()

    response.raise_for_status()

    data = response.json()

    if data["cache_status"] != expected_status:
        raise RuntimeError(
            f"Expected {expected_status}, "
            f"received {data['cache_status']}"
        )

    elapsed_ms = (end_time - start_time) * 1000

    return elapsed_ms


print("\nExperiment A: Without Redis Caching")
print("-" * 50)

# Warm up the application before measuring
for _ in range(3):
    measure_request(False, "BYPASS")

for i in range(NUM_REQUESTS):

    elapsed = measure_request(False, "BYPASS")

    database_times.append(elapsed)

    print(f"Request {i + 1}: {elapsed:.3f} ms")
    
    
print("\nExperiment B: With Redis Caching")
print("-" * 50)

# Populate the cache before measuring
response = requests.get(
    f"{BASE_URL}/events/{EVENT_ID}",
    params={"use_cache": True},
    timeout=15
)

response.raise_for_status()

# Warm up cached requests
for _ in range(3):
    measure_request(True, "HIT")

for i in range(NUM_REQUESTS):

    elapsed = measure_request(True, "HIT")

    redis_times.append(elapsed)

    print(f"Request {i + 1}: {elapsed:.3f} ms") 
    
    
results = pd.DataFrame({
    "Metric": [
        "Minimum",
        "Maximum",
        "Average",
        "Median"
    ],

    "Database (ms)": [
        min(database_times),
        max(database_times),
        statistics.mean(database_times),
        statistics.median(database_times)
    ],

    "Redis (ms)": [
        min(redis_times),
        max(redis_times),
        statistics.mean(redis_times),
        statistics.median(redis_times)
    ]
})

print("\nPerformance Experiment Results")
print("=" * 50)

print(results.round(3).to_string(index=False))


database_average = statistics.mean(database_times)
redis_average = statistics.mean(redis_times)

speedup = database_average / redis_average

percentage_reduction = (
    (database_average - redis_average)
    / database_average
) * 100

print(f"\nDatabase Average: {database_average:.3f} ms")
print(f"Redis Average: {redis_average:.3f} ms")

print(f"Speedup: {speedup:.2f}x")

print(
    f"Response Time Reduction: "
    f"{percentage_reduction:.2f}%"
)


results.to_csv(
    OUTPUT_DIR / "performance_summary.csv",
    index=False
)

raw_results = pd.DataFrame({
    "Request": range(1, NUM_REQUESTS + 1),
    "Database (ms)": database_times,
    "Redis (ms)": redis_times
})

raw_results.to_csv(
    OUTPUT_DIR / "raw_results.csv",
    index=False
)

print("\nPerformance results saved successfully.")



ax = results.plot(
    x="Metric",
    y=["Database (ms)", "Redis (ms)"],
    kind="bar",
    figsize=(10, 6),
    color=["steelblue", "indianred"],
    rot=0
)

plt.title("Database vs Redis Performance")
plt.xlabel("Performance Metric")
plt.ylabel("Response Time (ms)")
plt.legend(["Without Caching", "With Redis Caching"])
plt.grid(axis="y", alpha=0.3)

for container in ax.containers:
    ax.bar_label(container, fmt="%.2f", padding=3)

plt.tight_layout()

plt.savefig(
    OUTPUT_DIR / "performance_comparison.png",
    dpi=300
)

plt.close()


