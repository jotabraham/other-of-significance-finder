using API.Entities;

// Creating interfaces makes sure your code is more testible
namespace API.Interfaces
{
    public interface ITokenService
    {
        string CreateToken(AppUser user);
    }
}