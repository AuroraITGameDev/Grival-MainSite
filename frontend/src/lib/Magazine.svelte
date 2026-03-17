<script lang="ts">
    import Breadcrumbs from "./Breadcrumbs.svelte";
    import ProductCard from "./ProductCard.svelte";

    let minPrice: number
    let maxPrice: number
    let inStock: boolean = false

    let selectedCategory: string[] = []
    let selectedCompatibleBrands: string[] = []
    let selectedCompatibleModels: string[] = []

    let products: any[] = []


    let total: number = 0
    let currentPage: number = 1
    let totalPages: number = 0

    $: pages = getPages(totalPages, currentPage)

    function getPages(totalPages: number, currentPage: number): (number | string)[] {
        if (totalPages <= 6) return Array.from({ length: totalPages }, (_, i) => i + 1)
        if (currentPage <= 3) return [1, 2, 3, 4, '...', totalPages]
        if (currentPage >= totalPages - 2) return [1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages]
        return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages]
    }

    async function loadProducts() {
        const params = new URLSearchParams({
            minPrice: String(minPrice),
            maxPrice: String(maxPrice),
            inStock: String(inStock),
            page: String(currentPage),
        })

        selectedCategory.forEach(category => params.append('category', category))
        selectedCompatibleBrands.forEach(brand => params.append('compatibleBrands', brand))
        selectedCompatibleModels.forEach(model => params.append('compatibleModels', model))

        const response = await fetch(`/api/products?${params}`)
        const data = await response.json()
        products = data.items
        total = data.total
        totalPages = Math.ceil(total / 15)
    }

    loadProducts()
</script>

<section class="bg-WHITE1 grid grid-cols-[minmax(24px,1fr)_minmax(0,1200px)_minmax(24px,1fr)] py-[100px]">
    <div class="col-2 flex flex-col gap-8">

        <Breadcrumbs crumbs={[
            { label: 'Главная страница', href: '/' },
            { label: 'Магазин', href: '/market' },
        ]}/>

        <h2 class="text-BLUE4">Магазин</h2>

        <div class="grid grid-cols-[184px_968px] gap-[48px]">

            <div class="text-BLUE4 flex flex-col gap-9 max-md:gap-6">
                <h5 class="font-bold!">Фильтр</h5>
                <div class="flex flex-col gap-5 max-md:gap-4">

                    <div class="flex flex-col gap-3">
                        <p class="font-medium! max-md:font-semibold!">Цена</p>

                        <div class="flex flex-col gap-5">
                            <div class="flex gap-2 items-center">
                                <input type="number" bind:value={minPrice} on:change={loadProducts} placeholder="200" class="border text-[12px] leading-4 font-normal py-[6px] px-4 focus:outline-0 rounded-sm max-w-[56px]"/>
                                <p>—</p>
                                <input type="number" bind:value={maxPrice} on:change={loadProducts} placeholder="500" class="border text-[12px] leading-4 font-normal py-[6px] px-4 focus:outline-0 rounded-sm max-w-[56px]"/>
                            </div>
                            <div class="flex gap-2">
                                <input type="checkbox" bind:checked={inStock} on:change={loadProducts} id="inStock_checkbox"/>
                                <label for="inStock_checkbox">В наличии</label>
                            </div>
                        </div>
                    </div>

                    <div class="flex flex-col gap-5 max-md:gap-2">
                        <p class="font-medium! max-md:font-semibold!">Категории товаров</p>

                        <div class="flex flex-col gap-4">
                            <div class="flex gap-2">
                                <input type="checkbox" value="Стиральные" bind:group={selectedCategory} on:change={loadProducts} id="forWashingMachines_checkbox"/>
                                <label for="forWashingMachines_checkbox">Для стиральных машин</label>
                            </div>
                            <div class="flex gap-2">
                                <input type="checkbox" value="Сушильные" bind:group={selectedCategory} on:change={loadProducts} id="forDryingMachines_checkbox"/>
                                <label for="forDryingMachines_checkbox">Для сушильных машин</label>
                            </div>
                            <div class="flex gap-2">
                                <input type="checkbox" value="Холодильные" bind:group={selectedCategory} on:change={loadProducts} id="forRefrigerators_checkbox"/>
                                <label for="forRefrigerators_checkbox">Для холодильников</label>
                            </div>
                        </div>
                    </div>

                    <div class="flex flex-col gap-5 max-md:gap-2">
                        <p class="font-medium! max-md:font-semibold!">Совместимые марки</p>

                        <div class="flex flex-col gap-2">
                            <div class="flex gap-2">
                                <input type="checkbox" value="AEG" bind:group={selectedCompatibleBrands} on:change={loadProducts} id="AEG_checkbox"/>
                                <label for="AEG_checkbox">AEG</label>
                            </div>
                            <div class="flex gap-2">
                                <input type="checkbox" value="Ariston" bind:group={selectedCompatibleBrands} on:change={loadProducts} id="Ariston_checkbox"/>
                                <label for="Ariston_checkbox">Ariston</label>
                            </div>
                            <div class="flex gap-2">
                                <input type="checkbox" value="Indesit" bind:group={selectedCompatibleBrands} on:change={loadProducts} id="Indesit_checkbox"/>
                                <label for="Indesit_checkbox">Indesit</label>
                            </div>
                            <div class="flex gap-2">
                                <input type="checkbox" value="Bosch" bind:group={selectedCompatibleBrands} on:change={loadProducts} id="Bosch_checkbox"/>
                                <label for="Bosch_checkbox">Bosch</label>
                            </div>
                            <div class="flex gap-2">
                                <input type="checkbox" value="Daewoo" bind:group={selectedCompatibleBrands} on:change={loadProducts} id="Daewoo_checkbox"/>
                                <label for="Daewoo_checkbox">Daewoo</label>
                            </div>
                            <div class="flex gap-2">
                                <input type="checkbox" value="Elitech" bind:group={selectedCompatibleBrands} on:change={loadProducts} id="Elitech_checkbox"/>
                                <label for="Elitech_checkbox">Elitech</label>
                            </div>
                        </div>
                    </div>

                    <div class="flex flex-col gap-5 max-md:gap-2">
                        <p class="font-medium! max-md:font-semibold!">Совместимые модели</p>

                        <div class="flex flex-col gap-2">
                            <div class="flex gap-2">
                                <input type="checkbox" value="Атлант" bind:group={selectedCompatibleModels} on:change={loadProducts} id="AtlantModel_checkbox"/>
                                <label for="AtlantModel_checkbox">Атлант</label>
                            </div>
                            <div class="flex gap-2">
                                <input type="checkbox" value="Universal" bind:group={selectedCompatibleModels} on:change={loadProducts} id="UniversalModel_checkbox"/>
                                <label for="UniversalModel_checkbox">Универсальный</label>
                            </div>
                            <div class="flex gap-2">
                                <input type="checkbox" value="Bosch" bind:group={selectedCompatibleModels} on:change={loadProducts} id="BoschModel_checkbox"/>
                                <label for="BoschModel_checkbox">Bosch</label>
                            </div>
                            <div class="flex gap-2">
                                <input type="checkbox" value="Siemens" bind:group={selectedCompatibleModels} on:change={loadProducts} id="SiemensModel_checkbox"/>
                                <label for="SiemensModel_checkbox">Siemens</label>
                            </div>
                            <div class="flex gap-2">
                                <input type="checkbox" value="Stinol" bind:group={selectedCompatibleModels} on:change={loadProducts} id="StinolModel_checkbox"/>
                                <label for="StinolModel_checkbox">Stinol</label>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <div class="grid grid-cols-3 grid-rows-5 gap-y-4 gap-x-4 max-md:grid-cols-1 max-md:grid-rows-15">
                {#each products as product}
                    <ProductCard label={product.name} description={product.description} price={product.price} />
                {/each}
            </div>

        </div>
        <div class="self-end flex gap-2">
            {#each pages as page}
                {#if page === '...'}
                    <span class="text-BLUE4 opacity-65">...</span>
                {:else}
                    <h5
                            class="{currentPage === page ? 'underline' : 'opacity-65'} text-BLUE4"
                            on:click={() => { currentPage = Number(page); loadProducts() }}
                    >
                        {page}
                    </h5>
                {/if}
            {/each}
        </div>

    </div>
</section>

<style>
    input[type=number]::-webkit-inner-spin-button,
    input[type=number]::-webkit-outer-spin-button {
        -webkit-appearance: none;
        margin: 0;
    }

    input[type=number] {
        -moz-appearance: textfield;
    }
</style>