namespace Amzon.Models
{
        public class cart
        {
            public int Id { get; set; }
            public int userId { get; set; }
            public int productId { get; set; }
            public int quantity { get; set; }
            public users? user { get; set; }
            public products? product { get; set; }


        }
}
