<script>
    import Star from '../assets/star_icon.svg'
    import Avatar from '../assets/avatar_placement.svg'
</script>




<section class="">
    <div class="grid grid-cols-[1fr_calc(50%+80px)] max-[1048px]:grid-cols-1">
        <div class="col-1 bg-[url('./assets/reviews_bg.png')] bg-no-repeat bg-cover max-[1048px]:hidden"></div>
        <div class="col-2 bg-BLUE1 py-[80px] pl-[64px] max-[1048px]:col-1 max-[1048px]:px-6 max-md:px-3 max-md:py-7">
            <div class="max-w-[516px] flex flex-col gap-8 max-[1048px]:max-w-full max-[1048px]:items-center">
                <h2 class="text-BLUE4 self-start">Отзывы</h2>
                <div class="grid gap-9 grid-cols-2 grid-rows-2
                            max-[1048px]:max-w-full
                            max-[536px]:flex max-[536px]:flex-col max-[536px]:max-w-full max-[536px]:w-full max-[536px]:gap-4">
                    <div class="REVIEW">
                        <div class="TOP">
                            <img src={Avatar} alt="Avatar"/>
                            <p>Светлана</p>
                            <div class="STARS">
                                <img src={Star} alt="Star"/>
                                <img src={Star} alt="Star"/>
                                <img src={Star} alt="Star"/>
                                <img src={Star} alt="Star"/>
                                <img src={Star} alt="Star"/>
                            </div>
                        </div>
                        <div class="BOTTOM">
                            <p>
                                Заказал ремень для стиральной машинки Indesit - пришел уже на следующий день! Упакован аккуратно с гарантией и...
                            </p>
                        </div>
                    </div>
                    <div class="REVIEW max-md:self-end">
                        <div class="TOP">
                            <img src={Avatar} alt="Avatar"/>
                            <p>Игорь</p>
                            <div class="STARS">
                                <img src={Star} alt="Star"/>
                                <img src={Star} alt="Star"/>
                                <img src={Star} alt="Star"/>
                                <img src={Star} alt="Star"/>
                                <img src={Star} alt="Star"/>
                            </div>
                        </div>
                        <div class="BOTTOM">
                            <p>
                                Долго искал термостат для старой «Ардо» — везде либо нет в наличии, либо сомнительного качества. Здесь нашел...
                            </p>
                        </div>
                    </div>
                    <div class="REVIEW">
                        <div class="TOP">
                            <img src={Avatar} alt="Avatar"/>
                            <p>Виталик</p>
                            <div class="STARS">
                                <img src={Star} alt="Star"/>
                                <img src={Star} alt="Star"/>
                                <img src={Star} alt="Star"/>
                                <img src={Star} alt="Star"/>
                                <img src={Star} alt="Star"/>
                            </div>
                        </div>
                        <div class="BOTTOM">
                            <p>
                                Понадобилась ручка для духовки — редкая модель, думал, придется менять всю панель. Но здесь нашел нужную...
                            </p>
                        </div>
                    </div>
                    <div class="REVIEW max-md:self-end">
                        <div class="TOP">
                            <img src={Avatar} alt="Avatar"/>
                            <p>Саша</p>
                            <div class="STARS">
                                <img src={Star} alt="Star"/>
                                <img src={Star} alt="Star"/>
                                <img src={Star} alt="Star"/>
                                <img src={Star} alt="Star"/>
                                <img src={Star} alt="Star"/>
                            </div>
                        </div>
                        <div class="BOTTOM">
                            <p>
                                Отличный сайт! Купил сливной насос для посудомойки Bosch — оригинал, не подделка. Цена адекватная, консультант помог...
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>



<style lang="sass">
    .REVIEW
      max-width: 240px
      padding: 12px 20px
      border-radius: 12px

      display: flex
      flex-direction: column
      gap: 16px


      background-color: var(--color-WHITE1)
      color: var(--color-BLUE4)

    .TOP
      display: flex
      gap: 8px
      align-items: center
      p
        flex: 1

    .BOTTOM
      p
        font-size: 12px
        line-height: 16px
        //overflow: hidden
        //white-space: nowrap
        //text-overflow: ellipsis

    .STARS
      display: flex
      img
        max-height: 10px
</style>