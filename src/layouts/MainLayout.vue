<script setup lang="ts">
import HabbitTraker from '@/components/HabbitTraker.vue';
import LeftsideMenu from '@/components/LeftSideMenu.vue';

</script>

<template>
  <div class="wrapper">
    <header class="header"></header>
    <div class="leftSide">
      <LeftsideMenu/>
    </div>
        <div class="rightSide">
          <HabbitTraker/>
    </div>
  </div>

</template>

<style scoped>
.wrapper{
  display: grid;
  position: relative;
  height: 100vh;
  width: 100vw;
  grid-template-areas: 
  "nav header"
  "nav mainContent";
  grid-template-columns: 1fr 4fr;
  grid-template-rows: 1fr 11fr;
}
.leftSide{
  grid-area: nav;
  padding: 20px;
  position: relative;
}
.rightSide{
  grid-area: mainContent;
  padding: 20px;
  position: relative;
  background-color: rgb(255, 0, 0);

}

.header{
  grid-area: header;
  padding-top: 20px;
  background-color: rgb(43, 0, 255);

}
</style>
