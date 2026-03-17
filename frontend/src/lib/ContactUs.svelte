<script>
</script>

<section>
    <div class="grid grid-cols-[minmax(0,45fr)_55fr] max-md:grid-cols-1">
        <div class="col-1 bg-[url('./assets/contactus_bg.png')] bg-no-repeat bg-cover bg-center max-md:hidden"></div>
        <div class="col-2 bg-BLUE4 max-md:col-1 max-md:flex max-md:justify-center">
            <div class="py-[80px] pl-[80px] pr-[48px] max-w-[520px] max-md:px-3 max-md:py-8">
                <h2 class="text-nowrap">Связаться с нами</h2>
                <form class="flex flex-col pt-[40px] max-md:pt-[20px] gap-10 max-md:gap-6 max-w-[360px]">
                    <input type="text" placeholder="Ваше имя" class="border-b text-[12px] outline-none focus:ring-0"/>
                    <input type="text" placeholder="Ваш вопрос" class="border-b text-[12px] outline-none focus:ring-0"/>
                    <div class="flex gap-5">
                        <input type="email" placeholder="Email" class="border-b text-[12px] outline-none focus:ring-0"/>
                        <input type="tel" placeholder="Номер телефона" class="border-b text-[12px] outline-none focus:ring-0"/>
                    </div>
                    <button type="submit" class="self-center">Отправить</button>
                    <div class="flex gap-2">
                        <input type="checkbox" id="agree"/>
                        <label for="agree">Я согласен(на) на обработку персональных данных согласно <span class="text-BLUE3">Политике конфиденциальности</span></label>
                    </div>
                </form>
            </div>
        </div>
    </div>
</section>