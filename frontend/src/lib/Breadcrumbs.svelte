<script lang="ts">
    import { link } from "svelte-spa-router";

    export let crumbs: { label: string, href: string | null }[] = []
</script>

<nav class="flex items-center gap-2">
    {#each crumbs as crumb, i}
        {#if crumb.href}
            <a href={crumb.href} use:link class="text-gray-400 hover:text-black">
                {crumb.label}
            </a>
        {:else}
            <span class="text-black">{crumb.label}</span>
        {/if}
        {#if i < crumbs.length - 1}
            <span class="text-gray-400">/</span>
        {/if}
    {/each}
</nav>