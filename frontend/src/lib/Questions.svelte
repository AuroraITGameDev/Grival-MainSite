

<script>
    let active = 0

    const faqs = [
        { question: 'Как подобрать нужную запчасть, если не знаю точной модели техники?', answer: 'Не переживайте! Укажите хотя бы марку и примерный год выпуска техники, а также опишите проблему.' },
        { question: 'Есть ли гарантия на запчасти?', answer: '??answ2' },
        { question: 'Сколько времени занимает доставка?', answer: '??answ3' },
        { question: 'Что делать, если запчасть не подошла?', answer: '??answ4' },
        { question: 'Как узнать, оригинальная запчасть или аналог?', answer: '??answ5' },
    ]
</script>

<section class="grid grid-cols-[minmax(24px,1fr)_minmax(0,1000px)_minmax(24px,1fr)] max-md:grid-cols-[minmax(12px,1fr)_minmax(0,1000px)_minmax(12px,1fr)] py-20 max-lg:py-4 bg-WHITE1">
    <div class="col-2 grid grid-rows-[auto_1fr] gap-9 max-lg:gap-6 max-md:gap-4 max-lg:flex max-lg:flex-col">
        <h2 class="row-1 text-BLUE4">Часто задаваемые вопросы</h2>
        <div class="row-2 flex justify-between max-lg:gap-10 max-md:gap-6 max-[992px]:flex-col">
            <div class="max-w-[480px] flex flex-col items-start gap-6 max-lg:gap-4 max-md:gap-3">
                {#each faqs as faq, i}
                    <button
                            class="bg-transparent! p-0! text-start"
                            class:font-semibold!={active === i}
                            class:text-BLUE3!={active === i}
                            class:text-BLUE4!={active !== i}
                            onclick={() => active = i}
                    >
                        {faq.question}
                    </button>
                {/each}
            </div>
            <div class="w-[380px] h-[260px] max-md:w-[300px] max-md:h-[200px] max-lg:self-end flex flex-col shadow-[4px_4px_3px_#161D2633] bg-[#f6f6f6] rounded-xl py-5 px-6">
                <p class="text-BLUE4 flex-1">
                    {faqs[active].answer}
                </p>
                <button class="self-end py-2!">Задать вопрос</button>
            </div>
        </div>
    </div>
</section>