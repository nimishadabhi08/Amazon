create database miniAmazondb;
GO
use miniAmazondb

create table users(
Id int Identity primary key,
fullName nvarchar(100),
email nvarchar(100),
passwordHash nvarchar(255),
role nvarchar(20),
ceratedAt datetime default getdate()

);

create table products(
Id int Identity primary key,
name nvarchar(100),
price decimal(10,2),
description nvarchar(500),
imageUrl nvarchar(255),
createdAt datetime default getdate() 
);

create table cart(
Id int Identity(1,1) primary key,
userId int ,
productId int,
quantity int,
foreign key (userId) references users(Id),
foreign key (productId) references products(Id)
);
Go

drop table cart;
GO
CREATE PROCEDURE sp_getProduct
as 
begin
select * from products;
end;
Go

create procedure sp_getLogonUser
@email nvarchar(100)
as
begin
select * from users where email=@email
end
Go

--------------start getCartUser-------------------------------
create procedure sp_getCartUser
@userId int
AS
BEGIN
select c.Id,c.productId,p.name,p.price,p.imageUrl,c.quantity,
(p.price * c.quantity) AS total
from cart c Inner Join products p on
c.productId=p.Id
where c.userId=@userId
END
Go
--------------end getCartUser-------------------------------

--------------start addtocart-------------------------------
create procedure sp_addToCart
@userId int,
@productId int,
@quantity int
AS BEGIN

If Exists (SELECT 1 from cart where userId=@userId and productId=@productId) -----------1 ka meaning row exist hai ki nahi if row hase true ,means 1 return krse ae count ny just check kre che
BEGIN

Update cart
set quantity=quantity+@quantity
where userId=@userId and productId=@productId
END

Else

BEGIN
Insert Into cart(userId,productId,quantity)
values(@userId,@productId,@quantity)
END

END
Go
--------------end addtocart-------------------------------

--------------start updatecart-------------------------------
create procedure sp_updateCart
@cartId int,
@quantity int

AS BEGIN

update cart
Set quantity=@quantity
where  Id=@cartId

END
GO
--------------end updatecart-------------------------------

--------------start removecart-------------------------------
create procedure sp_removeCart
@cartId int
AS
BEGIN
delete from cart
where Id=@cartId
END
--------------end removecart-------------------------------



select * from users;
select * from products;
select * from cart;







delete from users;
DBCC CHECKIDENT('users',RESEED,0);