<script>
    import Icon1 from '../assets/deliveryoption_pickuppoint_icon.png'
    import Icon2 from '../assets/deliveryoption_freeshipping_icon.png'
    import Icon3 from '../assets/deliveryoption_onlineshopping_icon.png'
    import Icon4 from '../assets/deliveryoption_intransit_icon.png'

    import Breadcrumbs from "./Breadcrumbs.svelte";
</script>

<section class="grid grid-cols-[minmax(24px,1fr)_minmax(0,1000px)_minmax(24px,1fr)] max-md:grid-cols-[minmax(12px,1fr)_minmax(0,1000px)_minmax(12px,1fr)] max-md:pt-[60px] max-md:pb-[40px] bg-WHITE1 pt-[100px] pb-[80px]">
    <div class="col-2 text-BLUE4 flex flex-col gap-8 max-md:gap-4">
        <Breadcrumbs crumbs={[
            { label: 'Главная страница', href: '/' },
            { label: 'Доставка', href: '/delivery' },
        ]}/>
        <h2>Доставка</h2>
        <h3>Условия доставки</h3>
        <div class="flex flex-col gap-6">
            <div class="flex bg-WHITE2 p-6 gap-6 max-md:gap-3 rounded-xl">
                <img src={Icon1} alt="Pickup Point" class="self-start max-md:max-w-[32px]"/>
                <div class="flex flex-col gap-4">
                    <h4 class="font-medium!">Самовывоз</h4>
                    <p class="font-normal!">Обслуживаем вашу технику: большой ассортимент запчастей для холодильников, стиральных машин и другой бытовой техники. Оплаченные заказы ждут вас по адресу: г. Екатеренбург, ул. Родонитовая, 4А.</p>
                </div>
            </div>
            <div class="flex bg-WHITE2 p-6 gap-6 max-md:gap-3 rounded-xl">
                <img src={Icon2} alt="Free Shipping" class="self-start max-md:max-w-[32px]"/>
                <div class="flex flex-col gap-4">
                    <h4 class="font-medium!">Бесплатная доставка нашим транспортом</h4>
                    <p class="font-normal!">В компании <span class="text-purple-800 font-bold">GRIVAL</span> мы заботимся о вашем комфорте — поэтому при заказе на сумму от 10 000 ₽ доставка по городу Екатеринбург осуществляется бесплатно.</p>
                </div>
            </div>
            <div class="flex bg-WHITE2 p-6 gap-6 max-md:gap-3 rounded-xl">
                <img src={Icon3} alt="Online Shopping" class="self-start max-md:max-w-[32px]"/>
                <div class="flex flex-col gap-4">
                    <h4 class="font-medium!">Купите товары <span class="text-purple-800 font-bold">GRIVAL</span> на популярных маркетплейсах</h4>
                    <p class="font-normal!">Компания <span class="text-purple-800 font-bold">GRIVAL</span> официально представлена на маркетплейсах Wildberries и Ozon.<br>Вы можете оформить заказ напрямую через эти платформы — с гарантией подлинности, актуальных цен и оперативной доставкой по всей России.</p>
                </div>
            </div>
            <div class="flex bg-WHITE2 p-6 gap-6 max-md:gap-3 rounded-xl">
                <img src={Icon4} alt="In Transit" class="self-start max-md:max-w-[32px]"/>
                <div class="flex flex-col gap-4">
                    <h4 class="font-medium!">Доставка в другой город</h4>
                    <p class="font-normal!">Мы работаем со всеми ведущими транспортными компаниями. После оформления заказа наш менеджер свяжется с вами лично, чтобы уточнить всю необходимую информацию для доставки.<br><br>Вам не нужно присылать сканы, заполнять формы или искать реквизиты — всю необходимую информацию менеджер соберёт сам в коротком разговоре. Мы берём на себя все организационные моменты, чтобы вы могли сосредоточиться на своём деле.<br><br>Мы бесплатно доставляем ваш заказ до терминала транспортной компании в Екатеринбурге. Оплата требуется только за перевозку до вашего города.</p>
                </div>
            </div>
        </div>
    </div>
</section>