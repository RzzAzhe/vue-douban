<template>
    <div id="app">
        <header id="top-bar" v-show="!show">
            <router-link to='/' class="home-btn">
                <span class="home-icon"></span>
                <span class="home-text">首页</span>
            </router-link>
              <div>
                  <router-link to='/movie' class='item'>电影</router-link>
                  <router-link to='/book' class='item'>图书</router-link>
                  <router-link to='/music' class='item'>音乐</router-link>
                  <router-link to='/' class='item'>小组</router-link>
                  <span class='item' @click='disSearch'></span>
              </div>
        </header>
        <main-search v-show="show" @hide='hide'/>
        <router-view class="view" v-show="!show" />
        <div class="back-to-top" v-show="showBackToTop" @click="backToTop">
            <span>↑</span>
        </div>
    </div>
</template>

<script>
import MainSearch from './MainSearch';

export default {
    data() {
        return {
          show: false,
          showBackToTop: false
        }
    }, 
    mounted() {
        window.addEventListener('scroll', this.handleScroll);
        this.applyDesktopMode();
    },
    beforeDestroy() {
        window.removeEventListener('scroll', this.handleScroll);
    },
    methods: {
        disSearch() {
          this.show = true;
        },
        hide() {
          this.show = false;
        },
        handleScroll() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop;
            this.showBackToTop = scrollTop > 300;
        },
        backToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        },
        applyDesktopMode() {
            const isDesktopMode = localStorage.getItem('isDesktopMode') === 'true';
            const appElement = document.getElementById('app');
            const topBarElement = document.getElementById('top-bar');
            if (appElement) {
                if (isDesktopMode) {
                    appElement.style.maxWidth = 'none';
                    appElement.style.width = '100%';
                    document.documentElement.style.fontSize = '16px';
                    if (topBarElement) {
                        topBarElement.style.maxWidth = 'none';
                    }
                } else {
                    appElement.style.maxWidth = '540px';
                    appElement.style.width = '';
                    document.documentElement.style.fontSize = '10px';
                    if (topBarElement) {
                        topBarElement.style.maxWidth = '540px';
                    }
                }
            }
        }
    },
    components: {
        MainSearch
    }
}
</script>

<style lang='less'>
#app {
    padding-top: 47px;
    #top-bar {
        width: 100%;
        max-width: 540px;
        margin: 0 auto;
        height: 47px; 
        padding: 12px 18px; 
        background-color: #fff;
        box-sizing: border-box;
        display: flex;
        justify-content: space-between;
        border-bottom: 1px solid #f3f3f3;
        position: fixed;
        top: 0;
        z-index: 2;
        .home-btn {
            display: flex;
            align-items: center;
            text-decoration: none;
            color: #42bd56;
            font-weight: 500;
            
            .home-icon {
                width: 24px;
                height: 24px;
                background: url(/static/img/index.png) no-repeat center center;
                background-size: contain;
                margin-right: 5px;
            }
            
            .home-text {
                font-size: 16px;
            }
            
            &:hover {
                opacity: 0.8;
            }
        }
        .item {
            font-size: 15px;
            margin-left: 15px;
            text-decoration: none;
            vertical-align: middle;
        } 
    }
    .item:nth-child(1) {
        color: #2384e8;
    }
    .item:nth-child(2) {
        color: #9f7860;
    }
    .item:nth-child(3) {
        color: #E4A813;
    }
    .item:nth-child(4) {
        color: #2AB8CC;
    }
    .item:nth-child(5) {
        width: 2.1rem;
        height: 2rem;
        background: url(/static/img/search.png) 0 4px no-repeat;
        background-size: contain;
        display: inline-block;
    }   
    .view {
        overflow: hidden;
    }
    .back-to-top {
        position: fixed;
        right: 20px;
        bottom: 20px;
        width: 40px;
        height: 40px;
        background-color: #42bd56;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        z-index: 100;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
        
        span {
            color: #fff;
            font-size: 20px;
            font-weight: bold;
        }
        
        &:hover {
            background-color: #3aa94c;
            transform: translateY(-2px);
        }
    }
}
</style>
