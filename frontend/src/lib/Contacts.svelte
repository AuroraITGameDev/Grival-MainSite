<script>
    import Telephone from '../assets/telephone_icon.svg'
</script>

<section>
    <div class="bg-[url('./assets/contacts_bg.png')] max-md:bg-none max-md:bg-WHITE1 bg-center bg-no-repeat bg-cover py-20 max-lg:py-8 max-md:py-4 grid grid-cols-[minmax(24px,1fr)_minmax(0,1000px)_minmax(24px,1fr)] max-md:grid-cols-[minmax(12px,1fr)_minmax(0,1000px)_minmax(12px,1fr)]">
        <div class="col-2 flex flex-col gap-8 max-md:gap-4 w-full">
            <h2 class="text-BLUE4">Контакты</h2>
            <iframe
                    title="Карта"
                    src="https://yandex.ru/map-widget/v1/?ll=60.619106,56.792168&z=15"
                    width="100%"
                    height="560"
                    style="border:0;"
                    allowfullscreen
                    class="max-md:max-h-[280px]"
            ></iframe>
            <div class="COL">
                <div class="COL1">
                    <div class="COL1Content">
                        <p class="text-BLUE4">Отдел запчастей</p>
                        <div class="flex gap-1">
                            <img src={Telephone} alt="Telephone"/>
                            <a>8-904-805-05-19</a>
                        </div>
                        <a>г.Екатеринбург</a>
                    </div>
                </div>
                <div class="COL2">
                    <div class="COL2Content">
                        <p class="text-BLUE4">Отдел сервисного центра</p>
                        <div class="flex gap-1">
                            <img src={Telephone} alt="Telephone"/>
                            <a>8-922-610-27-27</a>
                        </div>
                        <a>г. Екатеринбург</a>
                    </div>
                </div>
                <div class="COL3">
                    <div class="COL3Content">
                        <p class="text-BLUE4">Адреса</p>
                        <a>ул. Родонитовая, 4А</a>
                        <a>ул. Народной воли, 43А</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>


<style lang="sass">
    .COL
      display: grid
      grid-template-columns: 1fr 1fr 1fr
      @media (max-width: 768px)
        grid-template-columns: 1fr
        grid-template-rows: repeat(3, 1fr)


      .COL1, .COL2, .COL3
        display: flex
        @media (max-width: 768px)
          padding-block: 8px
      .COL1
        justify-content: flex-end
        padding-inline: 48px

        @media (max-width: 768px)
          padding-inline: 0
          justify-content: flex-start
      .COL2
        justify-content: center
        border-inline: 1px solid var(--color-BLUE4)

        @media (max-width: 768px)
          justify-content: flex-start
          border-inline: none
          border-block: 1px solid var(--color-BLUE4)
      .COL3
        justify-content: flex-start
        padding-inline: 48px

        @media (max-width: 768px)
          padding-inline: 0


      .COL1Content, .COL2Content, .COL3Content
        max-width: fit-content
        display: flex
        flex-direction: column
        gap: 12px
        a
          color: #005DC0

        @media (max-width: 768px)
          p, a
            font-size: 16px
            line-height: 20px

</style>