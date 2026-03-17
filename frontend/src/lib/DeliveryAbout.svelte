<script>
    import Grival from '../assets/grival_logo_m90deg.svg'
    import OkShield from '../assets/okshield_icon.svg'
    import PlusPaper from '../assets/pluspaper_icon.svg'
    import UpCoins from '../assets/upcoins_icon.svg'
    import ExpStore from '../assets/expstore_icon.svg'
    import Ozon from '../assets/ozon_icon.svg'
    import Wb from '../assets/wb_icon.svg'
</script>

<section class="w-full">
    <div>
        <div class="w-full grid grid-cols-[minmax(24px,1fr)_1000px_minmax(24px,1fr)] max-[1048px]:grid-cols-1">
            <div class="col-1 flex bg-BLUE1 max-[1048px]:hidden">
                <div class="flex flex-col bg-PURPLE1 py-[120px] px-[70px] max-[1800px]:hidden">
                    <img src={Grival} alt="Grival" class="h-full"/>
                </div>
            </div>

            <div class="col-2 grid grid-cols-[420px_580px] w-full max-[1048px]:grid-cols-1">

                <div class="col-1 max-[1048px]:col-1 flex justify-end bg-BLUE1 py-[80px] pr-16 max-[1048px]:px-6 max-md:py-4 max-md:px-3">
                    <div class="flex flex-col gap-12 max-md:gap-3">

                        <h2 class="text-BLUE4">Почему выбирают нас?</h2>
                        <p class="text-BLUE4 font-normal! md:text-[20px]! md:leading-6!">Мы делаем доставку простой и предсказуемой - без скрытых платежей и задержек.</p>

                        <div class="inrow">
                            <img src={OkShield} alt="OkShield"/>
                            <p class="text-BLUE4 font-normal! md:text-[20px]! md:leading-6!">Работаем с проверенными ТК по всей России</p>
                        </div>
                        <div class="inrow">
                            <img src={PlusPaper} alt="PlusPaper"/>
                            <p class="text-BLUE4 font-normal! md:text-[20px]! md:leading-6!">Точный расчёт доставки - индивидуально под ваш заказ</p>
                        </div>
                        <div class="inrow">
                            <img src={UpCoins} alt="UpCoins"/>
                            <p class="text-BLUE4 font-normal! md:text-[20px]! md:leading-6!">Оплата доставки - только при получении </p>
                        </div>
                        <div class="inrow">
                            <img src={ExpStore} alt="ExpStore"/>
                            <p class="text-BLUE4 font-normal! md:text-[20px]! md:leading-6!">Быстрая передача товаров в логистику - в течении 24 часов</p>
                        </div>
                        <div class="inrow">
                            <div class="flex flex-col gap-6 max-md:gap-3">
                                <img src={Ozon} alt="Ozon"/>
                                <img src={Wb} alt="Wb"/>
                            </div>
                            <p class="text-BLUE4 font-normal! md:text-[20px]! md:leading-6!">Оформите заказ прямо сейчас на официальных страницах нашего магазина в популярных маркетплейсах - быстро, удобно и с гарантией качества!</p>
                        </div>

                    </div>
                </div>
                <div class="col-2 max-[1048px]:col-1 flex justify-start bg-WHITE2 py-[80px] pl-16 max-[1048px]:px-6 max-md:py-4 max-md:px-3">
                    <div class="flex flex-col justify-between gap-5 max-md:gap-3">

                        <div class="flex gap-4 max-md:gap-2 max-[400px]:flex-col">
                            <div class="number">
                                <h2>1</h2>
                            </div>
                            <div class="flex flex-col gap-3 max-md:gap-2 text-BLUE4">
                                <h4>Оформление заказа</h4>
                                <p class="font-normal!">Сделайте заказ на сайте или через менеджера - укажите товары, адрес и предпочтительную транспортную компанию</p>
                            </div>
                        </div>
                        <div class="flex gap-4 max-md:gap-2 max-[400px]:flex-col">
                            <div class="number">
                                <h2>2</h2>
                            </div>
                            <div class="flex flex-col gap-3 max-md:gap-2 text-BLUE4">
                                <h4>Расчёт стоимости доставки</h4>
                                <p class="font-normal!">Наш менеджер рассчитает точную стоимость доставки по всей России - индивидуально под ваш регион и объём груза</p>
                            </div>
                        </div>
                        <div class="flex gap-4 max-md:gap-2 max-[400px]:flex-col">
                            <div class="number">
                                <h2>3</h2>
                            </div>
                            <div class="flex flex-col gap-3 max-md:gap-2 text-BLUE4">
                                <h4>Оплата заказа</h4>
                                <p class="font-normal!">После согласования деталей - оплатите заказ полностью. Только после этого мы передадим товар в доставку</p>
                            </div>
                        </div>
                        <div class="flex gap-4 max-md:gap-2 max-[400px]:flex-col">
                            <div class="number">
                                <h2>4</h2>
                            </div>
                            <div class="flex flex-col gap-3 max-md:gap-2 text-BLUE4">
                                <h4>Передача в транспортную компанию</h4>
                                <p class="font-normal!">Товар отправляется выбранной вами ТК - мы сотрудничаем с надёжными перевозчиками по всей стране</p>
                            </div>
                        </div>
                        <div class="flex gap-4 max-md:gap-2 max-[400px]:flex-col">
                            <div class="number">
                                <h2>5</h2>
                            </div>
                            <div class="flex flex-col gap-3 max-md:gap-2 text-BLUE4">
                                <h4>Оплата доставки при получении</h4>
                                <p class="font-normal!">Оплатите стоимость доставки непосредственно в офисе ТК - никаких предоплат за транспортировку с вашей стороны</p>
                            </div>
                        </div>
                        <div class="flex gap-4 max-md:gap-2 max-[400px]:flex-col">
                            <div class="number">
                                <h2>6</h2>
                            </div>
                            <div class="flex flex-col gap-3 max-md:gap-2 text-BLUE4">
                                <h4>Получение и проверка товара</h4>
                                <p class="font-normal!">Заберите заказ в удобном для вас пункте выдачи - проверьте целостность и соответствие заявленному</p>
                            </div>
                        </div>

                    </div>
                </div>

            </div>

            <div class="col-3 bg-WHITE2 max-[1048px]:hidden"></div>
        </div>
    </div>
</section>



<style lang="sass">
    .number
        background-color: var(--color-BLUE2)
        min-width: 64px
        min-height: 64px
        max-width: 64px
        max-height: 64px
        border-radius: 50px
        display: flex
        justify-content: center
        align-items: center
        @media (max-width: 768px)
          min-width: 48px
          min-height: 48px
          max-width: 48px
          max-height: 48px

    .inrow
        display: flex
        align-items: center
        gap: 12px


        img
          min-width: 64px
          height: 64px
          @media (max-width: 768px)
            min-width: 48px
            min-height: 48px
            height: 48px
</style>