using Amzon.Data;
using Amzon.DTO;
using Amzon.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace Amzon.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IConfiguration _config;

        public AuthController(AppDbContext context,IConfiguration config)
        {
            _context=context;
            _config = config;
        }

        [HttpPost("register")]
        public IActionResult Register(registrationDto regdto)
        {
            if (regdto == null || string.IsNullOrWhiteSpace(regdto.password))
            {
                return BadRequest(new { message = "Password is Required" });
            }
            if(_context.users.Any(u=>u.email==regdto.email))
                {
                return BadRequest(new { message = "Email already exist" });
            }
            var user = new users { 
            fullName=regdto.fullName,
            email=regdto.email,
            passwordHash=BCrypt.Net.BCrypt.HashPassword(regdto.password),
            role=string.IsNullOrEmpty(regdto.role)?"User":regdto.role
            };
            _context.users.Add(user);
            _context.SaveChanges();
            return Ok(new { message = " Succesfully Registartion" });
            // user.passwordHash = BCrypt.Net.BCrypt.HashPassword(user.passwordHash);
            // var allowedRole = new[] { "User", "Admin" };
            // user.role = allowedRole.Contains(user.role) ? user.role : "User";
            // _context.users.Add(user);
            // _context.SaveChanges();
            // return Ok(
            //     new { message = "Succesfull Register" }
            //);
        }
        [HttpPost("login")]
  
        public IActionResult login(loginDto logindto)
        {

            if(logindto==null||string.IsNullOrWhiteSpace(logindto.password))
            {
                return BadRequest("Password is Required");
            }
            var user= _context.users.FirstOrDefault(x=>x.email== logindto.email);
            if (user == null)
            {
                return Unauthorized("User not found");
            }
            bool isPasswordValid = BCrypt.Net.BCrypt.Verify(logindto.password , user.passwordHash);
            if (!isPasswordValid)
            {
                return Unauthorized("Password not found");
            }
            var token = GenerateToken(user);
            return Ok(new{ token });
        }
        
        private string GenerateToken(users user)
        {
            var claims = new[] {
                new Claim(ClaimTypes.NameIdentifier,user.Id.ToString()),
                new Claim(ClaimTypes.Name,user.fullName),
                new Claim(ClaimTypes.Role,user.role)
            };
            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(_config["JWT:Key"]));
            var cred = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
            var token = new JwtSecurityToken(
                issuer: _config["JWT:Issuer"],
                audience: _config["JWT:Audience"],
                claims:claims,
                expires:DateTime.UtcNow.AddHours(10),
                signingCredentials: cred
                );
            return new JwtSecurityTokenHandler().WriteToken(token);
          
    }
}
   
}
