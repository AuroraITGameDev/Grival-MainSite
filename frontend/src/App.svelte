<script lang="ts">
  import Router from 'svelte-spa-router'
  import { routes } from './routes'
  import { link } from 'svelte-spa-router'
  import Header from "./lib/Header.svelte";
</script>


<Header/>
<main>
  <Router {routes} />
</main>



<style>
</style>
