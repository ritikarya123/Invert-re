namespace InventoryApi.Models;

public enum StockStatus
{
    OutOfStock,
    LowStock,
    InStock
}

public class InventoryItem
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Name { get; set; } = string.Empty;
    public string SKU { get; set; } = string.Empty;
    public int Quantity { get; set; }

    public StockStatus StockStatus => Quantity switch
    {
        0 => StockStatus.OutOfStock,
        < 10 => StockStatus.LowStock,
        _ => StockStatus.InStock
    };
}

public class CreateItemRequest
{
    public string Name { get; set; } = string.Empty;
    public string SKU { get; set; } = string.Empty;
    public int Quantity { get; set; }
}
