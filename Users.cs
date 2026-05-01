using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BrainLevel
{
    internal class Users
    {
        protected string _username;
        protected string _email;
        protected int _totalXP;
        protected int _userID;

        public Users(string username, string email)
        {
            Username = username;
            Email = email;
            TotalXP = 0;
        }

        public int UserID
        {
            get { return _userID;}

            set
            {
                if (value <= 0)
                {
                    throw new Exception("Please,enter the ID");
                }
                else
                {
                    _userID = value;
                }
            }
        }

        public string Username
        {
            get { return _username; }

            set
            {
                if(value == null && value.Length < 5)
                {
                    throw new Exception("Username must be at least 5 characters");
                }
                else
                _username = value;
            }
        }
        public string Email
        {
            get { return _email; }

            set
            {
                if (value.Contains("@"))
                {
                    _email = value;
                }
                else throw new Exception("The email must include @ character");
            }
        }
        public int TotalXP
        {
            get { return _totalXP; }

            private set
            {
                _totalXP = value;
            }
        }
        public RankLevel CurrentRank { get; set; }

        public List<Badge> OwnedBadges { get; set; } = new List<Badge>();
        public DateTime RegistrationDate { get; set; }


        public void AddXP(int amount)
        {
            if(amount > 0)
            {
                TotalXP += amount;
                CheckFotRankUpdate();
            }           
        }
            
        private void CheckFotRankUpdate()
        {
           if(TotalXP>=5000)
           {
                CurrentRank = RankLevel.Gold;
           }
           else if(TotalXP>=2000)
           {
                CurrentRank = RankLevel.Silver;
           }
           else
           {
                CurrentRank = RankLevel.Bronze;
           }
        }
        
        public void EarnBadge(Badge newBadge)
        {
            if(!OwnedBadges.Exists(item => item.BadgeID == newBadge.BadgeID))
            {
                OwnedBadges.Add(newBadge);
                Console.WriteLine($"Congrats you earned the {newBadge.Title} badge");
            }
        }

    }
}
