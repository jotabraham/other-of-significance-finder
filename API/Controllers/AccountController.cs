using System.Security.Cryptography;
using System.Text;
using API.Data;
using API.DTOs;
using API.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace API.Controllers
{
    public class AccountController(AppDbContext context) : BaseApiController
    {
        [HttpPost("register")] // api/account/register
        public async Task<ActionResult<AppUser>> Register(RegisterDto registerDto)
        {
            if (await EmailExists(registerDto.Email)) return BadRequest("Email already exists");

            // "using" will be disposed when out of scope
            using var hmac = new HMACSHA512();

            var user = new AppUser
            {
                DisplayName = registerDto.DisplayName,
                Email = registerDto.Email,
                PasswordHash = hmac.ComputeHash(Encoding.UTF8.GetBytes(registerDto.Password)),
                PasswordSalt = hmac.Key
            };

            // don't need to use 'async' version of 'add' bc we aren't making a call to the DB
            context.Users.Add(user);
            await context.SaveChangesAsync();

            return user;
        }

        private async Task<bool> EmailExists(string email)
        {
            return await context.Users.AnyAsync(user => user.Email.ToLower() == email.ToLower());
        }
    }
}