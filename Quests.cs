using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BrainLevel
{
    internal class Quests
    {
        private string title; 
        private int rewardXP;
        public int QuestID { get; set; }
        public string Description {  get; set; }
        public bool IsComplete { get; set; } = false;
        public string Title
        {
            get { return title; }

            set
            {
                if(value  == null)
                {
                    throw new Exception("Please, add the quest name");
                }
                title = value;
            }
        }

        public int RewardXP
        {
            get {return rewardXP; }
            set
            {
                if (value < 0)
                {
                    rewardXP = 0;
                }
                else
                {
                    rewardXP = value;
                }
            }
        }

        public void CompleteQuest()
        {
            if (!IsComplete)
            {
                IsComplete = true;
                Console.WriteLine($"quest has been complete:{Title}");  
            }
        }

    }
}
