using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BrainLevel
{
    internal class Badge
    {
        protected int _badgeID;
        protected string _title;

        public int BadgeID { get; set; }
        public string Title
        {
            get {  return _title; }

            set
            {
                if(value  == null)
                {
                    throw new Exception("Badge title can not be empty!");
                }
                else
                {
                    _title = value;
                }               
            }
        }
        public string Description { get; set; }
        public bool IsUnlocked { get; set; } = false;
        public string IconPath { get; set; }

        public virtual void DisplayInfo()
        {
            Console.WriteLine($"Badge: {Title} , Description: {Description}");
        }
    }
}
