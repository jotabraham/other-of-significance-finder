
using Microsoft.EntityFrameworkCore;

namespace API.Data
{
    public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
    {
        // DbSet properties for your entities
        // For example, if you have an entity called "AppUser", you can define a DbSet for it like this:
        // Users is the name of the table in the database that will store AppUser entities
        public DbSet<Entities.AppUser> Users { get; set; }
    }
}