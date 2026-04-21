using InventoryApi.Models;

namespace InventoryApi.Services;

public interface IInventoryService
{
    IReadOnlyList<InventoryItem> GetAll();
    InventoryItem Add(CreateItemRequest request);
}

public class InventoryService : IInventoryService
{
    private readonly List<InventoryItem> _items = new()
    {
        new InventoryItem { Name = "Wireless Mouse", SKU = "WM-001", Quantity = 45 },
        new InventoryItem { Name = "USB-C Hub",      SKU = "UC-002", Quantity = 7  },
        new InventoryItem { Name = "Mechanical Keyboard", SKU = "MK-003", Quantity = 0  },
        new InventoryItem { Name = "Monitor Stand",  SKU = "MS-004", Quantity = 12 },
        new InventoryItem { Name = "Webcam HD",      SKU = "WC-005", Quantity = 3  },
    };

    public IReadOnlyList<InventoryItem> GetAll() => _items.AsReadOnly();

    public InventoryItem Add(CreateItemRequest request)
    {
        var item = new InventoryItem
        {
            Name     = request.Name.Trim(),
            SKU      = request.SKU.Trim().ToUpper(),
            Quantity = request.Quantity
        };
        _items.Add(item);
        return item;
    }
}
