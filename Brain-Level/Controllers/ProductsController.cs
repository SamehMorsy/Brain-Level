using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    // داتا وهمية بدل قاعدة البيانات عشان تخلص بسرعة
    private static List<string> Products = new List<string> { "Laptop", "Mouse", "Keyboard" };

    // 1. دالة لجلب البيانات (GET)
    [HttpGet]
    public IActionResult GetAll() => Ok(Products);

    // 2. دالة لإضافة بيانات (POST)
    [HttpPost]
    public IActionResult Add([FromBody] string name)
    {
        Products.Add(name);
        return Ok(new { message = "تمت الإضافة بنجاح!" });
    }
}