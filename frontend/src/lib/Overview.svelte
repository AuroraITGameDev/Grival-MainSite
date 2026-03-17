<script>
    import Overview from "../assets/overview_bg.png"
    import Logo from "../assets/grival_logo_white.svg"
</script>

<section class="w-full">
    <div class="h-full flex justify-center">

        <div class="bg-[url('./assets/overview_bg.png')] bg-no-repeat bg-center bg-cover h-[1000px] w-full hidden items-center justify-center md:flex">
            <div class="flex flex-col items-center gap-6 p-6 text-center max-w-[1400px]">
                <img src={Logo} alt="Logo" class="h-[50px]"/>
                <h1 class="text-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">ЗАПЧАСТИ ДЛЯ БЫТОВОЙ ТЕХНИКИ</h1>
                <h3 class="text-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">Широкий ассортимент для различных марок и моделей бытовой техники с доставкой по всей России</h3>
            </div>
        </div>

        <div class="h-[300px] w-full block md:hidden">
            <div class="h-full w-full flex flex-col items-end justify-end">
                <div class="bg-[url('./assets/overview_bg.png')] bg-no-repeat bg-center bg-cover w-full flex flex-1 items-end">
                    <h1 class="p-3 text-shadow-[0_3px_3px_rgba(0,0,0,0.8)]">ЗАПЧАСТИ ДЛЯ БЫТОВОЙ ТЕХНИКИ</h1>
                </div>
                <div class="w-full text-end bg-WHITE3 text-BLUE4">
                    <h3 class="p-3">Широкий ассортимент для различных марок и моделей бытовой техники с доставкой по всей России</h3>
                </div>
            </div>
        </div>

    </div>
</section>