<script>
    import Grival from '../assets/grival_logo.svg'
    import Ozon from '../assets/ozon_icon.svg'
    import Wb from '../assets/wb_icon.svg'
    import Telephone from '../assets/telephone_icon.svg'

    import { link } from "svelte-spa-router";
</script>

<footer class="grid grid-cols-[minmax(24px,1fr)_minmax(0,1000px)_minmax(24px,1fr)] max-md:grid-cols-[minmax(12px,1fr)_minmax(0,1000px)_minmax(12px,1fr)] bg-[linear-gradient(to_right,#4C6794_58%,#798FA6_58%)]">
    <div class="col-2 py-5">
        <div class="flex justify-between py-8 max-md:py-2 max-md:pb-8">
            <div class="flex flex-col gap-4">
                <a href="/" use:link class="pb-2">
                    <img src={Grival} alt="Grival"/>
                </a>
                <div class="max-h-6 flex gap-4">
                    <img src={Ozon} alt="Ozon"/>
                    <img src={Wb} alt="Wb"/>
                </div>
                <p>Отдел запчастей:</p>
                <div class="flex gap-1">
                    <img src={Telephone} alt="Telephone" class="brightness-0 invert"/>
                    <p>8-904-805-05-19</p>
                </div>
                <p>Отдел сервисного центра:</p>
                <div class="flex gap-1">
                    <img src={Telephone} alt="Telephone" class="brightness-0 invert"/>
                    <p>8-922-610-27-27</p>
                </div>
            </div>
            <div class="flex flex-col text-end gap-6">
                <a href="/" use:link>Главная</a>
                <a href="/market" use:link>Товары</a>
                <a href="/delivery" use:link>Доставка</a>
                <a href="/contacts" use:link>Контакты</a>
            </div>
        </div>
        <div class="flex justify-center gap-2">
            <p>©2025&nbsp;<span class="font-bold">GRIVAL</span></p>
            <p>|</p>
            <p>Политика конфиденциальности</p>
            <p>|</p>
            <p>Sitemap</p>
        </div>
    </div>
</footer>