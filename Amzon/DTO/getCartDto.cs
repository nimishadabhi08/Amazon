namespace Amzon.DTO
{
    public class getCartDto
    {
        public int Id { get; set; }
        public int productId {  get; set; }
        public string name { get; set; }
        public decimal price { get; set; }
        public string imageUrl { get; set; }
        public int quantity {  get; set; }
        public decimal total { get; set; }
    }
}
