import React from 'react'
import OrderCard from '../card/OrderCard'
import toast from 'react-hot-toast'
import { useOrder } from '../../service/UseOrder';
import type { OrderParams } from '../../service/UseOrder';
import { useParamsHook } from '../../shared/hooks/UseSearchParams';
import { useConfirm } from '../../shared/confirmModal';

interface Order {
  id: string;
  clientName: string;
  clientPhone: string;
  clientAddress: string;
  productImg: string;
  size: string;
  depth: number;
  quantity: number;
  price: number;
  check: boolean;
  createdAt: string;
  updatedAt: string;
}

const OrderWrapper = () => {
  const { getParam } = useParamsHook()
  const search = getParam("search") || ""
  const queryParams: OrderParams = {
    search: search,
  }
  const { getOrders, deleteOrder, updateOrder } = useOrder()
  const { data: orderData } = getOrders(queryParams)
  const { mutate: deleteOrderMutation } = deleteOrder()
  const { mutate: toggleCheck } = updateOrder()
  const orders: Order[] = orderData || [];
  const { confirm, ConfirmModal } = useConfirm();

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    const time = date.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit'
    });
    const formattedDate = date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit'
    });
    return { time, date: formattedDate };
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ').format(price);
  }

  const handleToggleCheck = (order: Order) => {
    toggleCheck(
      { id: order.id, check: !order.check },
      {
        onSuccess: () => toast.success(`Order marked as ${!order.check ? 'completed' : 'not completed'}`),
        onError: () => toast.error('Failed to update order status'),
      }
    )
  }

  const handleDelete = (orderId: string, customerName: string) => {
    confirm({
      title: 'Delete order?',
      content: `Are you sure you want to delete order for ${customerName}?`,
      okText: 'Delete',
      onConfirm: () => {
        deleteOrderMutation(orderId, {
          onSuccess: () => {
            toast.success('Order deleted successfully!');
          },
          onError: (error) => {
            toast.error('Failed to delete order');
            console.error('Delete error:', error);
          }
        });
      },
    });
  }

  return (
    <div>
      {orders.map((order) => {
        const { time, date } = formatDateTime(order.createdAt);
        return (
          <OrderCard
            key={order.id}
            name={order.clientName}
            phone={order.clientPhone}
            // image={`http://localhost:3000/upload/${order.productImg}`}
            image={`https://intex-market-production.up.railway.app/api/upload/${order.productImg}`}
            size={order.size}
            price={formatPrice(order.price)}
            address={order.clientAddress}
            time={time}
            date={date}
            check={order.check}
            onDelete={() => handleDelete(order.id, order.clientName)}
            onToggleCheck={() => handleToggleCheck(order)}
          />
        );
      })}
      {ConfirmModal}
    </div>
  )
}
export default React.memo(OrderWrapper)