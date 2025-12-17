using System.Text.Json.Serialization;

namespace BackendTest.DTO
{

    public class UserDTO
    {
        [JsonPropertyName("userName")]
        public string UserName { get; set; }

        [JsonPropertyName("password")]
        public string Password { get; set; }
    }

}
