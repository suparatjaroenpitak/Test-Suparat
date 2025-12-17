using Microsoft.EntityFrameworkCore;

namespace BackendTest.Model
{
    public class DbContexts : DbContext
    {
        public DbContexts() { }

        public DbContexts(DbContextOptions<DbContexts> options) : base(options)
        {
        }

        public DbSet<User> Users { get; set; }

    }
}
