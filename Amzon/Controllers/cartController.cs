using Amzon.Data;
using Amzon.DTO;
using Amzon.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace Amzon.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class cartController : ControllerBase
    {
        private readonly AppDbContext _context;

        public cartController(AppDbContext context)
        {
            _context = context;
        }
        private int GetUserId()
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier);
            if (userIdClaim == null)
                throw new Exception("UserId Claim not found in token ");
            return int.Parse(userIdClaim.Value);
        }
        [HttpPost("add")]
        public IActionResult addTocart([FromBody] AddToCartDto cartDto)
        {
            int userId = GetUserId();
            if (cartDto.productId <= 0)
            {
                return BadRequest("Invalid ProductId");
            }
            if (cartDto.Quantity <= 0)
            {
                return BadRequest("Invalid Quantity");
            }
          
            _context.Database.ExecuteSqlRaw("EXEC sp_addToCart @userId={0},@productId={1},@quantity={2}", userId, cartDto.productId,cartDto.Quantity);
            return Ok(new
            {
                message = "Product Added To Cart"
            });
        }
        [HttpGet("getcart")]
        public IActionResult getCart()
        {
            int userId = GetUserId();
            var cartItem = _context.Set<getCartDto>().FromSqlRaw("EXEC sp_getCartUser @userId={0}", userId).ToList();
            return Ok(cartItem);
        }
        [HttpPut("update")]
        public IActionResult updateCart([FromBody] UpdateDto updateDtos)
        {
            int userId = GetUserId();
            var exist = _context.cart.Any(c => c.Id == updateDtos.CartId && c.userId == userId);
            if (!exist)
                return NotFound(new { message = "User Not found " });

            _context.Database.ExecuteSqlRaw("EXEC sp_updateCart @cartId ={0},@quantity={1}", updateDtos.CartId, updateDtos.Quantity);
            return Ok(new
            {
                message = "Cart Updated Successfuly "
            });

        }
        [HttpDelete("removeCart")]
        public IActionResult removeCart([FromBody]removeDto removeDtos)
        {
            var userId = GetUserId();
            var exist = _context.cart.Any(c => c.Id == removeDtos.cartId && c.userId == userId);
            if (!exist)
                return Ok(new { messgae = "Item Not Found" });
            _context.Database.ExecuteSqlRaw("EXEC sp_removeCart @cartId={0}", removeDtos.cartId);
            return Ok(new { message = " Item removed Successfuly" });
        }
        //private int GetUserId()
        //{
        //    var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier);
        //    if (userIdClaim == null)
        //        throw new Exception("UserId Claim not found in token ");
        //    return int.Parse(userIdClaim.Value);
        //}
        //[HttpPost("add")]
        //public IActionResult AddToCart(int productId, int quantity)
        //{
        //    int userId = GetUserId();
        //    var cartItem=_context.cart.FirstOrDefault(c=>c.userId== userId && c.productId==productId);
        //    if (cartItem != null)
        //    {
        //        cartItem.quantity += quantity;
        //    }
        //    else
        //    {
        //        cartItem = new cart {
        //        userId=userId,
        //        productId=productId,
        //        quantity=quantity
        //        };
        //        _context.cart.Add(cartItem);
        //    }
        //    _context.SaveChanges();
        //    return Ok(new { message = "Product Added to Cart" });
             

        //}
        //[HttpGet("getcart")]
        //public IActionResult getCart()
        //{
        //    int userId = GetUserId();
        //    var cart = _context.cart.Where(c => c.userId == userId).
        //        Select(c => new
        //        {
        //            c.Id,
        //            c.productId,
        //            c.product.name,
        //            c.product.price,
        //            c.product.description,
        //            total = c.product.price * c.quantity
        //        }).ToList();
        //    return Ok(cart);
        //}
        //[HttpPut("update")]
        //public IActionResult updateCart([FromBody]UpdateDto updateDto)
        //{
        //    int userId = GetUserId();
        //    var cartItem = _context.cart.FirstOrDefault(c => c.Id == updateDto.CartId && c.userId== userId);
        //    if (cartItem==null)
        //    {
        //        return NotFound();
        //    }
        //    cartItem.quantity = updateDto.Quantity; 
        //    _context.SaveChanges();
        //    return Ok(new {Message="Cart Updated"});
        //}

        //[HttpDelete("removeFromCart")]
        //public IActionResult removeCart([FromBody] removeDto removeDto)
        //{
        //    int userId = GetUserId();
        //    var cartItem = _context.cart.FirstOrDefault(c => c.userId == userId && c.Id == removeDto.cartId);
        //    if (cartItem == null) 
        //    {
        //        return NotFound(new { message = "Item Not Found" });
        //    }
        //    _context.Remove(cartItem);
        //    _context.SaveChanges();
        //    return Ok(new { Message = "Item Removed" });
        //}
    }
}
