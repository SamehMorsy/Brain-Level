using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BrainLevel
{
    internal class Rank
    {
        public string RankName {  get; set; }
        public RankLevel Level { get; set; }
        public int MinXpRequired { get; set; }
        public string RankImage { get; set; }

        public bool IsEligible(int UserXP)
        {
            if(UserXP < MinXpRequired)
            {
                return false;
            }
            else
                return true;             
        }

        public void ShowRankInfo()
        {
            Console.WriteLine($"Rank: {RankName} , Minimum Xp: {MinXpRequired}");

        }

    }
}
