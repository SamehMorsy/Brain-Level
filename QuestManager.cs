using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BrainLevel
{
    internal class QuestManager
    {
        public List<Quests> AllQuests { get; set; } = new List<Quests>();
        public QuestManager()
        {
            AllQuests.Add(new Quests
            {
                QuestID = 1,
                Title = "",  // set a name 
                Description = "", 
                RewardXP = 0,
            });

            AllQuests.Add(new Quests
            {
                QuestID = 1,
                Title = "",  // set a name 
                Description = "",
                RewardXP = 0,
            });

            AllQuests.Add(new Quests
            {
                QuestID = 1,
                Title = "",  // set a name 
                Description = "",
                RewardXP = 0,
            });
        }

        public void UpdateProgress(Users user , StudySession session)
        {
            try
            {
                if (user  == null || session == null)
                {
                    throw new Exception("The data of the user or session is incomplete");
                }

                foreach (var quest in AllQuests)
                {
                    if (!quest.IsComplete)
                    {

                        if (quest.QuestID == 1 && session.DurationInMin >= 00)           // The condition of if statement changes according to the description of each task 
                        {
                            quest.CompleteQuest();
                            user.AddXP(quest.RewardXP);
                        }

                        if (quest.QuestID == 1 && session.DurationInMin >= 00)        // The condition of if statement changes according to the description of each task 
                        {
                            quest.CompleteQuest();
                            user.AddXP(quest.RewardXP);
                        }

                        if (quest.QuestID == 1 && session.DurationInMin >= 00)        // The condition of if statement changes according to the description of each task 
                        {
                            quest.CompleteQuest();
                            user.AddXP(quest.RewardXP);
                        }
                    }

                }
            }
            catch(NullReferenceException)
            {
                Console.WriteLine("Error: We tried to access data that does not exist");
            }

            catch (Exception ex)
            {
                Console.WriteLine("General error in data update: " + ex.Message);
            }
                
        }

    }
}
