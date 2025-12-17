using BackendTest.DTO;
using BackendTest.Model;
using Microsoft.EntityFrameworkCore;
using BCrypt.Net;
using System;
using System.Collections.Generic;
using System.Text;
namespace BackendTest.Service
{
    public class UserService
    {
        readonly DbContexts _dbContexts;
        public UserService(DbContexts dbContexts) 
        {
            _dbContexts = dbContexts;
        }

        public async Task<UserDTO?> GetUserByUsername(string username)
        {
            try
            {
                var result = await _dbContexts.Users.FirstOrDefaultAsync(u => u.UserName == username);
                var resultDTO = new UserDTO()
                {
                    UserName = result.UserName,
                    Password = result.Password
                };
                return  resultDTO;
            }
            catch (Exception)
            {
                return null;
            }
        }

        public async Task<User?> Register(UserDTO UserDTO)
        {
            try
            {
                string hashedPassword = BCrypt.Net.BCrypt.HashPassword(UserDTO.Password);
                User user = new User()
                {
                    UserName = UserDTO.UserName,
                    Password = hashedPassword,
                };
               await _dbContexts.Users.AddAsync(user);
                await _dbContexts.SaveChangesAsync();
                return await _dbContexts.Users.FirstOrDefaultAsync(u => u.UserName == UserDTO.UserName);
            }
            catch (Exception)
            {
                return null;
            }
        }
        public async Task<string> Login(string username, string password)
        {
            try
            {
                var user = await GetUserByUsername(username);
                if (user == null)
                {
                    return "";
                }
                var checkVerifyPassword = BCrypt.Net.BCrypt.Verify(password, user.Password);
                if(!checkVerifyPassword)
                {
                    return "";
                }
                else
                {
                    return await GenerateToken(user) ?? string.Empty;
                }
            }
            catch (Exception)
            {
                return string.Empty;
            }
        }

        private async Task<string?> GenerateToken(UserDTO user)
        {
            try
            {
                Dictionary<string, string> payload = new Dictionary<string, string>()
                {
                    {"UserName", user.UserName}
                };
                string token = Jose.JWT.Encode(payload, System.Text.Encoding.UTF8.GetBytes("your-256-bit-secret"), Jose.JwsAlgorithm.HS256);
                return token;
            }
            catch (Exception)
            {
                return null;
            }
        }
        public async Task<Dictionary<string, string>?> DecodeToken(string token)
        {
            try
            {
                var payload = Jose.JWT.Decode<Dictionary<string, string>>(token, System.Text.Encoding.UTF8.GetBytes("your-256-bit-secret"));
                return payload;
            }
            catch
            {
                return null;
            }
        }
    }
}
