using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BrainLevel
{
    internal class HiddenBadge:Badge
    {

        public string SecretRequirement {  get; set; } 
        public string Hint {  get; set; }

        public override void DisplayInfo()
        {
            Console.WriteLine($"[Hidden Badge] Hint: {Hint}");
        }

        public void CheckTheUnLocked(int userXP)
        {
            if(userXP > 10000)
            {
                IsUnlocked = true; 
                Console.WriteLine($"The Hidden Badge {Title} has been Unlocked");
            }
        }

    }
}
