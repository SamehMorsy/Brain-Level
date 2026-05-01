using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BrainLevel
{
    internal class SystemManager
    {
        public Users StartSystem()
        {
            Console.WriteLine("Brain Level System");

            Console.Write("Enter your name");
            string name = Console.ReadLine();
            Console.Write("Enter your Email");
            string email = Console.ReadLine();

            Users student = new Users(name, email);

            QuestManager qManager = new QuestManager();

            StudySession session = new StudySession { StartTime = DateTime.Now.AddHours(-45), EndTime = DateTime.Now };

            return new Users(name, email);     // return student?
        }

        public int ProcessSession (Users student, StudySession session, QuestManager manager)
        {
            int earned = session.CalculateEarnedXP();
            student.AddXP(earned);

            manager.UpdateProgress(student, session);
            return earned;
        }

        public void DisplayStudentInfo(Users student)
        {
            Console.WriteLine($"The student name {student.Username},\n The Total XP today is {student.TotalXP}   ");
        }

    }
}
