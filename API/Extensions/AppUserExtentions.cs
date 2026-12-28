using API.DTOs;
using API.Entities;
using API.Interfaces;

namespace API.Extensions
{
    public static class AppUserExtentions
    {
        public static UserDto ToDto(this AppUser user, ITokenService tokenService)
        {
            var userDto = new UserDto
            {
                DisplayName = user.DisplayName,
                Email = user.Email,
                Id = user.Id,
                Token = tokenService.CreateToken(user),
            };

            return userDto;
        }
    }
}
