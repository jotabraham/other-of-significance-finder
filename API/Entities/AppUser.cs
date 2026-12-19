namespace API.Entities
{
    public class AppUser
    {
        // Each property in the AppUser class represents a column in the corresponding database table.
        // The Id property is marked as required and will be used as the primary key for the AppUser entity.
        // The DisplayName and Email properties are also marked as required, indicating that they cannot be null in the database.
        public string Id { get; set; } = Guid.NewGuid().ToString();

        public required string DisplayName { get; set; }

        public required string Email { get; set; }

        public required byte[] PasswordHash { get; set; }

        public required byte[] PasswordSalt { get; set; }
    }
}