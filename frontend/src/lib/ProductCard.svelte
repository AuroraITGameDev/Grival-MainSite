<script lang="ts">
    import { link } from "svelte-spa-router";

    import CardImage from "../assets/product_img.png";

    export let label: string = "#label";
    export let description: string = "#description";
    export let price: string = "#0";
</script>

<div class="grid grid-rows-[180px_232px] w-[312px] min-h-[414px] max-h-[414px]
    max-md:min-h-[180px] max-md:max-h-[180px] max-md:min-w-[376px] max-md:max-w-[376px] max-md:grid-rows-1 max-md:grid-cols-[180px_194px]
    border text-BLUE4 border-BLUE4 rounded-2xl shadow-[0_4px_4px_#161d2633]">
    <div class="overflow-hidden w-full flex py-3 px-6
        max-md:flex-col max-md:py-6 max-md:px-3 max-md:justify-center">
        <img src={CardImage} alt="CardImage" class="w-full object-cover"/>
    </div>
    <div class="flex flex-col gap-4 max-md:gap-2 py-5 px-6 max-md:p-3">
        <h4 class="line-clamp-2">{label}</h4>
        <p class="flex-grow">{description}</p>
        <h5>Цена: от {price}&#8381;</h5>
        <a href="/" use:link class="w-fit"><button>В корзину</button></a>
    </div>
</div>