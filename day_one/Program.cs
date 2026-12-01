using System.IO;
using System.Collections.Generic;
using System.Linq;


namespace day_one
{
    internal class Program
    {
        static void Main(string[] args)
        {
            Task1(Read());
            Task2(Read());

            static List<int> Read()
            {
                List<int> inputs = new List<int>();
                using (StreamReader sr = new StreamReader("input.txt"))
                {
                    string? ln;
                    while ((ln = sr.ReadLine()) != null)
                    {
                        inputs.Add(int.Parse(ln));
                    }
                }
                return inputs;
            }
        }

        static void Task1(List<int> inputs)
        {
            Dictionary<int, int> often = new Dictionary<int, int>();
            foreach (int input in inputs)
            {
                if (often.ContainsKey(input)) often[input]++;
                else often.Add(input, 1);
            }

            var top3 = often
                .OrderByDescending(x => x.Value)
                .Take(3)
                .Aggregate(1L, (acc, x) => acc * x.Key);

            Console.WriteLine(top3);
        }

        static void Task2(List<int> inputs)
        {
            Dictionary<int, int> often = new Dictionary<int, int>();
            foreach (int input in inputs)
            {
                if (often.ContainsKey(input)) often[input]++;
                else often.Add(input, 1);
            }

            var top3 = often
                .OrderBy(x => x.Value)
                .Take(3)
                .Aggregate(1L, (acc, x) => acc * x.Key);

            Console.WriteLine(top3);
        }
    }
}