using Amzon.Data;
using Amzon.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Amzon.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductController : ControllerBase
    {
        private readonly AppDbContext _context;
        public ProductController(AppDbContext context)
        {
             _context= context;
        }
        [HttpGet]
        [Authorize]
        public IActionResult test()
        {
            return Ok("JWT Token");
        }
        [HttpGet("productList")]

        public IActionResult GetProducts()  
        {
            return Ok(_context.products.ToList());
        }
        [Authorize(Roles ="Admin")]
        [HttpPost]
        public IActionResult PostProducts([FromBody] products product) 
        {
            _context.products.Add(product);
            _context.SaveChanges();
            return Ok(product);
        }
        [HttpGet("{id}")]
        public IActionResult getProductById(int id)
        {
            var prodcutId= _context.products.FirstOrDefault(p => p.Id == id);
            if(prodcutId == null)
            {
                return NotFound();
            }
            return Ok(prodcutId);
        }
    }

}
