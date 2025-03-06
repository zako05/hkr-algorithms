
# Vitest benchmark output explanation:
 
* name: The name of each benchmark test.
* hz:  Operations per second. Higher hz means the function is faster. In your case, anagram count has a higher hz, indicating it ran more times per second.
* min: The minimum time taken to run the function (in milliseconds).
* max: The maximum time taken to run the function (in milliseconds).
* mean: The average time taken to run the function (in milliseconds). This is a key metric to compare performance. anagram count has a lower mean time.
* p75, p99, p995, p999: These are percentiles. For example, p99 means that 99% of the function calls took less than that time to execute. These percentiles help you understand the distribution of execution times and identify any outliers.
* rme:  Relative margin of error. This indicates the accuracy of the benchmark results. A lower rme is better.
* samples: The number of times the function was run in the benchmark.
* fastest:  This label is given to the benchmark with the lowest mean execution time.

## Key Takeaways:

* hz and mean are the most important metrics to compare the overall performance of your functions.
* Percentiles help identify performance outliers. If you see high values in p99 or p999, it might indicate occasional slowdowns.
* rme gives you confidence in the results. A low rme means the results are more reliable.

