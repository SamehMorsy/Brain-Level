using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BrainLevel
{
    internal class StudySession
    {
        public int SessionID { get; set; }
        public int UserID { get; set; }
        public string SubjectName { get; set; }
        public DateTime StartTime { get; set; }
        public DateTime EndTime { get; set; } = DateTime.MinValue;

        public int pointsEarned;
        public double DurationInMin
        {
            get
            {
                if (EndTime == DateTime.MinValue)
                {
                    return 0;
                }
                else
                {
                    TimeSpan span = EndTime - StartTime;
                    return span.TotalMinutes;
                }
            }
        }

        public bool Validation()
        {
            if (DurationInMin < 1)
            {
                return false;
            }
            else
            {
                return true;
            }
        }

        public int CalculateEarnedXP()
        {
            try
            {
                if (!Validation())
                {
                    return 0;
                }

                int pointsPerMin = 1;        // just a preliminary value
                int FinalResult = (int)Math.Round(DurationInMin * pointsPerMin);
                pointsEarned = FinalResult;
                return pointsEarned;
            }
            catch (Exception ex)
            {
                Console.WriteLine("This is an error in calculation: " + ex.Message);
                return 0;
            }
           
        }
    }
}
