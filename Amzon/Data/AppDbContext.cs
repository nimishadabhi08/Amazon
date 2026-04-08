using Amzon.DTO;
using Amzon.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Internal;

namespace Amzon.Data
{
    public class AppDbContext:DbContext
    {
       public AppDbContext(DbContextOptions options ):base(options) { }
        public DbSet<users>users { get; set; }
        public DbSet<products> products {  get; set; }
        public DbSet<cart> cart {  get; set; }
        public DbSet<getCartDto> getCartDtos { get; set; }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<getCartDto>().HasNoKey();
        }
    }
}


