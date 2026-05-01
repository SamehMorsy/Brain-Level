using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BrainLevel
{
    internal class BadgeSystem
    {
        public List<Badge>AllAvailableBadges {  get; set; } = new List<Badge>();

        public BadgeSystem()
        {
            AllAvailableBadges.Add(new Badge{ BadgeID = 0, Title = "", Description = "" });   // we need to add some characteristics 

            AllAvailableBadges.Add(new HiddenBadge { BadgeID = 0 , Title ="" , SecretRequirement = "10000 XP reached" , Hint = "Reach a "} );  // complete this 
        }

    }
}
