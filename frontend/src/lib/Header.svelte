<script lang="ts">
    import Grival from '../assets/grival_logo.svg'
    import Busket from '../assets/busket_icon.svg'
    import Menu from '../assets/menu_icon.svg'

    import { onMount, onDestroy } from "svelte"
    import { location, link } from "svelte-spa-router"


    let width = window.innerWidth
    let scrollY = window.scrollY

    let isMobile = width < 769
    let scrolled = scrollY >= 10
    let headerFilled: boolean = false


    let menuToggle: boolean = false
    function menuOpen() {
        menuToggle = !menuToggle
        overflowChecker()
    }

    $: if ($location !== "/") {
        headerFilled = true
    } else {
        headerFilled = scrollY >= 10
    }

    function overflowChecker() {
        if (menuToggle == true) {
            document.body.style.overflowY = "hidden"
        } else {
            document.body.style.overflowY = "auto"
        }
    }

    function update() {
        width = window.innerWidth
        scrollY = window.scrollY

        isMobile = width < 769
        scrolled = scrollY >= 10

        if (width > 769 && menuToggle == true) {
            menuToggle = false
        }
        overflowChecker()
    }

    onMount(() => {
        window.addEventListener("DOMContentLoaded", update)
        window.addEventListener("resize", update)
        window.addEventListener("scroll", update)
    })
    onDestroy(() => {
        window.removeEventListener("DOMContentLoaded", update)
        window.removeEventListener("resize", update)
        window.removeEventListener("scroll", update)
    })
</script>

<header class={`fixed left-0 right-0 top-0 py-3 text-black grid grid-cols-[1fr_auto_1fr] gap-3 ${isMobile ? 'px-3' : 'px-10'} ${headerFilled ? 'bg-white shadow-[0_3px_2px_#161D2633]' : 'bg-transparent'}`}>
    {#if isMobile}
        <a href="/" use:link class="col-1">
            <img src={Grival} alt="Grival" class="h-[20px]"/>
        </a>
        <img src={Menu} alt="Menu" on:click={menuOpen} class={`col-3 justify-self-end h-[20px] ${menuToggle ? 'hidden' : 'block'} ${headerFilled ? 'invert' : ''}`}/>
        {#if menuToggle}
            <div class="fixed bg-[rgba(22,29,38,0.4)] backdrop-blur-sm top-0 left-0 w-full h-full z-10" on:click={menuOpen}></div>
            <div class="fixed flex p-6 gap-4 flex-col items-end h-[100%] w-[50%] bg-white top-0 right-0 z-11 text-BLUE4">
                <img src={Grival} alt="Grival" class="h-[40px] border-b border-BLUE4 pb-4"/>
                <a href="/" use:link on:click={menuOpen}>Главная</a>
                <a href="/market" use:link on:click={menuOpen}>Товары</a>
                <a href="/delivery" use:link on:click={menuOpen}>Доставка</a>
                <a href="/contacts" use:link on:click={menuOpen}>Контакты</a>
            </div>
        {/if}
    {:else}
        <a href="/" use:link class="col-1">
            <img src={Grival} alt="Grival" class="h-[40px]"/>
        </a>
        <nav class={`col-2 flex gap-8 items-center ${headerFilled ? 'text-BLUE4' : 'text-WHITE1 text-shadow-[0_2px_3px_black]'}`}>
            <a href="/" use:link>Главная</a>
            <a href="/market" use:link>Товары</a>
            <a href="/delivery" use:link>Доставка</a>
            <a href="/contacts" use:link>Контакты</a>
        </nav>
        <img src={Busket} alt="Busket" class={`col-3 justify-self-end ${headerFilled ? 'invert' : ''}`}/>
    {/if}
</header>