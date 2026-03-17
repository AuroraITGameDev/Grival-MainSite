<script>
    import CardImage from '../assets/product_img.png'
</script>

<section class="bg-WHITE1 w-full grid grid-cols-[minmax(0,1fr)_minmax(0,1048px)_minmax(0,1fr)]">
    <div class="col-2 max-w-[1048px] flex flex-col gap-8 max-md:gap-3 py-20 px-6 max-md:px-3 max-md:py-4">
        <div class="max-[992px]:items-center max-md:items-start">
            <h2 class="text-BLUE4">Популярные товары</h2>
        </div>
        <div class="flex gap-8 text-BLUE4 max-[992px]:gap-2 max-[992px]:flex-col max-[992px]:items-center">
            <div class="flex flex-col max-[992px]:flex-row border border-BLUE4 rounded-2xl shadow-[0_4px_4px_#161d2633]">
                <div class="flex justify-center items-center p-4">
                    <img src={CardImage} alt="CardImage" class="max-w-[240px] max-md:max-w-[136px]"/>
                </div>
                <div class="flex flex-col items-start p-5 gap-4 max-md:p-3 max-md:gap-2">
                    <h4>Амортизатор Bosch</h4>
                    <p class="flex-1">Изготовлена из прочных материалов</p>
                    <p>Цена от 799&#8381;</p>
                    <a class="bg-BLUE3 rounded-xl py-3 px-5 text-WHITE1 text-[20px] leading-6 font-normal whitespace-pre max-md:py-2 max-md:px-3 max-md:rounded-lg max-md:text-[12px] max-md:leading-4" href="/">Перейти к товару</a>
                </div>
            </div>
            <div class="flex flex-col max-[992px]:flex-row border border-BLUE4 rounded-2xl shadow-[0_4px_4px_#161d2633]">
                <div class="flex justify-center items-center p-4">
                    <img src={CardImage} alt="CardImage" class="max-w-[240px] max-md:max-w-[136px]"/>
                </div>
                <div class="flex flex-col items-start p-5 gap-4 max-md:p-3 max-md:gap-2">
                    <h4>Амортизатор Bosch</h4>
                    <p class="flex-1">Изготовлена из прочных материалов</p>
                    <p>Цена от 799&#8381;</p>
                    <a class="bg-BLUE3 rounded-xl py-3 px-5 text-WHITE1 text-[20px] leading-6 font-normal whitespace-pre max-md:py-2 max-md:px-3 max-md:rounded-lg max-md:text-[12px] max-md:leading-4" href="/">Перейти к товару</a>
                </div>
            </div>
            <div class="flex flex-col max-[992px]:flex-row border border-BLUE4 rounded-2xl shadow-[0_4px_4px_#161d2633]">
                <div class="flex justify-center items-center p-4">
                    <img src={CardImage} alt="CardImage" class="max-w-[240px] max-md:max-w-[136px]"/>
                </div>
                <div class="flex flex-col items-start p-5 gap-4 max-md:p-3 max-md:gap-2">
                    <h4>Амортизатор Bosch</h4>
                    <p class="flex-1">Изготовлена из прочных материалов</p>
                    <p>Цена от 799&#8381;</p>
                    <a class="bg-BLUE3 rounded-xl py-3 px-5 text-WHITE1 text-[20px] leading-6 font-normal whitespace-pre max-md:py-2 max-md:px-3 max-md:rounded-lg max-md:text-[12px] max-md:leading-4" href="/">Перейти к товару</a>
                </div>
            </div>
        </div>
        <div class="self-center max-md:self-end">
            <button>Посмотреть все товары &gt;</button>
        </div>
    </div>
</section>