using BackendTest.DTO;
using BackendTest.Model;
using BackendTest.Service;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace BackendTest.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {
        readonly UserService userService;
        public UserController(UserService user)
        {
            userService = user;
        }

        [HttpPost("Login")]
        public async Task<IActionResult> Login([FromBody] UserDTO user)
        {
            var token = await userService.Login(user.UserName, user.Password);
            if (string.IsNullOrEmpty(token))
            {
                return Unauthorized();
            }
            return Ok(new { token });
        }

        [HttpPost("Register")]
        public async Task<IActionResult> Register([FromBody] UserDTO user)
        {
            var created = await userService.Register(user);
            if (created == null)
            {
                return BadRequest();
            }
            return Ok(new { userName = created.UserName });
        }

        [HttpGet("Profile")]
        public async Task<IActionResult> profile([FromQuery] string token)
        {
            var checkToken = await userService.DecodeToken(token);
            if (checkToken != null && checkToken.TryGetValue("UserName", out var userName) && !string.IsNullOrEmpty(userName))
            {
                UserDTO? users = await userService.GetUserByUsername(userName);
                if (users == null)
                {
                    return NotFound();
                }
                return Ok(users);
            }
            return Unauthorized();
        }
    }
}
