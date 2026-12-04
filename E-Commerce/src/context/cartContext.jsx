import { createContext } from "react";
import axios from "axios";

export let cartContext = createContext();

export default function CartContextProvider(props) {
  async function addProductToCart(productId) {
    console.log("Product ID:", productId);

    return axios
      .post(
        "https://ecommerce.routemisr.com/api/v1/cart",
        { productId: productId },
        {
          headers: {
            token: localStorage.getItem("userToken"),
          },
        },
      )
      .then((response) => {
        console.log(response);
        return response;
      })
      .catch((error) => {
        console.log(error.response);
        return error;
      });
  }

  // Get selected products from API

  async function getProductToCart() {
    return axios
      .get("https://ecommerce.routemisr.com/api/v1/cart", {
        headers: {
          token: localStorage.getItem("userToken"),
        },
      })
      .then((response) => {
        console.log(response);
        return response;
      })
      .catch((error) => {
        console.log(error.response);
        return error;
      });
  }

  // remove products from API
  async function deleteProductFromCart(productId) {
    return axios
      .delete(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, {
        headers: {
          token: localStorage.getItem("userToken"),
        },
      })
      .then((response) => response)
      .catch((error) => error);
  }
  // NEW: cash order
  async function createCashOrder(cartId, shippingAddress) {
    return axios
      .post(
        `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
        { shippingAddress },
        { headers: { token: localStorage.getItem("userToken") } },
      )
      .then((response) => response)
      .catch((error) => error);
  }

  // NEW: online payment (Stripe)
  async function createOnlineSession(cartId, shippingAddress) {
    return axios
      .post(
        `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${window.location.origin}`,
        { shippingAddress },
        { headers: { token: localStorage.getItem("userToken") } },
      )
      .then((response) => response)
      .catch((error) => error);
  }
  // Update product quantity
  async function updateProductQuantity(productId, count) {
    return axios
      .put(
        `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
        { count: count },
        {
          headers: {
            token: localStorage.getItem("userToken"),
          },
        },
      )
      .then((response) => response)
      .catch((error) => error);
  }

  async function addProductToWishlist(productId) {
    return axios
      .post(
        "https://ecommerce.routemisr.com/api/v1/wishlist",
        { productId },
        { headers: { token: localStorage.getItem("userToken") } },
      )
      .then((response) => response)
      .catch((error) => error.response);
  }

  async function getWishlist() {
    return axios
      .get("https://ecommerce.routemisr.com/api/v1/wishlist", {
        headers: { token: localStorage.getItem("userToken") },
      })
      .then((response) => response)
      .catch((error) => error.response);
  }

  async function removeProductFromWishlist(productId) {
    return axios
      .delete(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, {
        headers: { token: localStorage.getItem("userToken") },
      })
      .then((response) => response)
      .catch((error) => error.response);
  }

  return (
    <cartContext.Provider
      value={{
        addProductToCart,
        getProductToCart,
        deleteProductFromCart,
        createCashOrder,
        createOnlineSession,
        updateProductQuantity,
        addProductToWishlist,
        getWishlist,
        removeProductFromWishlist,
      }}
    >
      {props.children}
    </cartContext.Provider>
  );
}
