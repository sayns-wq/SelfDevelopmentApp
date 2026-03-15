<script setup lang="ts">
import { leftSideMenu } from '@/configs/leftSideMenu';


</script>

<template>
  <nav class="navMenu">

    <div v-for="blok in leftSideMenu" :key="blok.title" class="navMenu_block">
      <span class="navMenu_block_title">{{ blok.title }}</span>
      <ul class="navMenu_block_list">
        <li v-for="item in blok.items" :key="item.text" class="navMenu_block_text">{{item.text}}</li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
.navMenu{
  padding: 20px;
}
.navMenu_block_title{
  color: #525252;
  cursor: default;
}
.navMenu_block_list{
  padding: 5px;
}
.navMenu_block_text{
  list-style: none;
  padding: 5px;
  cursor: pointer;
  border-radius: 15px;
}
.navMenu_block_text:hover{
  list-style: none;
  padding: 5px;
  background-color: #5e00ff;
  color: #fff;
  transition: all 0.4s;

}
</style>
