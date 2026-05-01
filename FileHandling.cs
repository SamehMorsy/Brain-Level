using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.IO;


namespace BrainLevel
{ 
    internal class FileHandling
    {

        private string fileName = "user_data.txt";

        public void SaveData(Users student)
        {
            string data = $"{student.Username},{student.Email},{student.TotalXP}";
            File.WriteAllText(fileName, data);
        }

        public Users LoadData()
        {
            if (!File.Exists(fileName)) return null;

            string data = File.ReadAllText(fileName);
            string[] parts = data.Split(','); 

            Users loadedUser = new Users(parts[0], parts[1]);
            loadedUser.AddXP (int.Parse(parts[2]));
            return loadedUser;
        }

    }
}
