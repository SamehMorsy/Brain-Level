using System;
using System.Collections.Generic;
using System.Data.SqlTypes;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using static System.Collections.Specialized.BitVector32;

namespace BrainLevel
{
    internal class Program
    {
        static void Main(string[] args)
        {

            try
            {
                FileHandling file = new FileHandling();
                SystemManager manager = new SystemManager();
                QuestManager questManager = new QuestManager();
                Users student = file.LoadData();

                if (student == null )
                {
                    student = manager.StartSystem();
                }
                else
                {
                    Console.WriteLine($" Heyy! {student.Username}");
                }


                StudySession currentSession = new StudySession
                {
                    StartTime = DateTime.Now.AddHours(-45),  // when it starts
                    EndTime = DateTime.Now
                };


                int earned = manager.ProcessSession(student, currentSession, questManager);
                manager.DisplayStudentInfo(student);

                file.SaveData(student);

            }
            catch (Exception ex)
            {
                Console.WriteLine("There is an error in the system " + ex.Message);
            }

        }
          
    }
}
