import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { api } from "../api"
import type { Product } from "../components/productWrapper/ProductWrapper"

export const useProduct = () => {
    const queryClient = useQueryClient()

    const getProducts = () =>
        useQuery({
            queryKey: ['products'],
            queryFn: () => api.get('products').then(res => res.data),
        })

    const postProduct = () =>
        useMutation({
            mutationFn: (body: Product) => api.post('products', body).then(res => res.data),
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['products']})
        })  


    const deleteProduct = () =>
        useMutation({
          mutationFn: (id: string) => api.delete(`products/${id}`).then(res => res.data),
          onSuccess: () => queryClient.invalidateQueries({ queryKey: ['products'] })
        })

    const updateProduct = (id: string) =>
        useMutation({
          mutationFn: (body: Product) => api.patch(`products/${id}`, body).then(res => res.data),
          onSuccess: () => queryClient.invalidateQueries({queryKey: ['products']})
        })

    return {
        getProducts,
        postProduct,
        deleteProduct,
        updateProduct
    }
}
