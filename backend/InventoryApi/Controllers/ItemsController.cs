using InventoryApi.Models;
using InventoryApi.Services;
using Microsoft.AspNetCore.Mvc;

namespace InventoryApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ItemsController : ControllerBase
{
    private readonly IInventoryService _inventoryService;

    public ItemsController(IInventoryService inventoryService)
    {
        _inventoryService = inventoryService;
    }

    /// <summary>Fetch all inventory items.</summary>
    [HttpGet]
    [ProducesResponseType(typeof(IReadOnlyList<InventoryItem>), StatusCodes.Status200OK)]
    public IActionResult GetAll()
    {
        var items = _inventoryService.GetAll();
        return Ok(items);
    }

    /// <summary>Add a new inventory item.</summary>
    [HttpPost]
    [ProducesResponseType(typeof(InventoryItem), StatusCodes.Status201Created)]
    [ProducesResponseType(typeof(ValidationProblemDetails), StatusCodes.Status400BadRequest)]
    public IActionResult Create([FromBody] CreateItemRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Name))
            ModelState.AddModelError(nameof(request.Name), "Name is required.");

        if (string.IsNullOrWhiteSpace(request.SKU))
            ModelState.AddModelError(nameof(request.SKU), "SKU is required.");

        if (request.Quantity < 0)
            ModelState.AddModelError(nameof(request.Quantity), "Quantity must be 0 or greater.");

        if (!ModelState.IsValid)
            return ValidationProblem(ModelState);

        var created = _inventoryService.Add(request);
        return CreatedAtAction(nameof(GetAll), new { id = created.Id }, created);
    }
}
