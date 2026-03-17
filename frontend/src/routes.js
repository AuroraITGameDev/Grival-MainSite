import Home from "./pages/Home.svelte";
import Contacts from "./pages/Contacts.svelte";
import Market from "./pages/Market.svelte";
import Delivery from "./pages/Delivery.svelte";

export const routes = {
    '/': Home,
    '/contacts': Contacts,
    '/market': Market,
    '/delivery': Delivery,
};