interface ProductData {
  readonly id: string;
  name: string;
  price: number;
}

interface OrderItemData {
  product: ProductData;
  quantity: number;
  note?: string;
}

interface OrderData {
  orderId: string;
  customerName: string;
  items: OrderItemData[];
  deliveryAddress: string;
  isPaid: boolean;
}

interface InvoiceData {
  invoiceId: string;
  orders: OrderData[];
  createdAt: Date;
}

function calculateInvoiceTotal(invoice: InvoiceData): number {
  let total = 0;
  for (let i = 0; i < invoice.orders.length; i++) {
    const order = invoice.orders[i];
    for (let j = 0; j < order.items.length; j++) {
      const item = order.items[j];
      total += item.product.price * item.quantity;
    }
  }
  return total;
}

function getUnpaidOrders(invoice: InvoiceData): OrderData[] {
  const result: OrderData[] = [];
  for (let i = 0; i < invoice.orders.length; i++) {
    if (!invoice.orders[i].isPaid) {
      result.push(invoice.orders[i]);
    }
  }
  return result;
}

function printInvoice(invoice: InvoiceData): void {
  console.log(`HÓA ĐƠN: #${invoice.invoiceId} - Ngày tạo: ${invoice.createdAt.toISOString().split('T')[0]}`);
  console.log('------------------------------');

  for (let i = 0; i < invoice.orders.length; i++) {
    const order = invoice.orders[i];
    console.log(`\nĐƠN HÀNG: #${order.orderId} - ${order.customerName}`);

    let orderTotal = 0;
    for (let j = 0; j < order.items.length; j++) {
      const item = order.items[j];
      const itemTotal = item.product.price * item.quantity;
      orderTotal += itemTotal;

      let line = `- ${item.product.name} × ${item.quantity} → ${itemTotal.toLocaleString()} VND`;
      if (item.note) {
        line += ` (note: ${item.note})`;
      }
      console.log(line);
    }

    console.log(`\nTổng đơn: ${orderTotal.toLocaleString()} VND`);
    console.log(`\nTrạng thái: ${order.isPaid ? 'ĐÃ THANH TOÁN' : 'CHƯA THANH TOÁN'}`);
  }

  const grandTotal = calculateInvoiceTotal(invoice);
  console.log(`\n>> Tổng cộng hóa đơn: ${grandTotal.toLocaleString()} VND`);
}

// Dữ liệu mẫu
const invoiceExample: InvoiceData = {
  invoiceId: "INV001",
  createdAt: new Date("2024-05-14"),
  orders: [
    {
      orderId: "ORD001",
      customerName: "Nguyễn Văn A",
      deliveryAddress: "Hà Nội",
      isPaid: true,
      items: [
        {
          product: { id: "P001", name: "Áo sơ mi", price: 250000 },
          quantity: 2
        },
        {
          product: { id: "P002", name: "Quần jean", price: 400000 },
          quantity: 1
        }
      ]
    },
    {
      orderId: "ORD002",
      customerName: "Trần Thị B",
      deliveryAddress: "TP.HCM",
      isPaid: false,
      items: [
        {
          product: { id: "P003", name: "Váy hoa", price: 700000 },
          quantity: 1,
          note: "size M"
        }
      ]
    }
  ]
};

printInvoice(invoiceExample);
