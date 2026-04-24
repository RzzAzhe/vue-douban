<template>
    <div id="index">
        <div class="banner-container">
            <div class="banner-wrapper" :style="{transform: 'translateX(' + (-currentSlide * 100) + '%)'}">
                <div v-for="(slide, index) in bannerSlides" :key="index" class="banner-slide" @click="goToSlide(slide)">
                    <img :src="slide.image" :alt="slide.title">
                    <div class="banner-info">
                        <h3>{{slide.title}}</h3>
                        <p>{{slide.description}}</p>
                    </div>
                </div>
            </div>
            <div class="banner-dots">
                <span v-for="(slide, index) in bannerSlides" :key="index" 
                      :class="{active: currentSlide === index}"
                      @click="goToSlideIndex(index)"></span>
            </div>
            <div class="banner-prev" @click="prevSlide">‹</div>
            <div class="banner-next" @click="nextSlide">›</div>
        </div>
        <ul class="nav">
            <li><router-link :to="{name: 'movieMore', query: {type: 'more', tag: 'movHot'}}" class='item'>影院热映</router-link></li>
            <li><router-link to='/' class='item'>我的</router-link></li>
            <li><router-link to='/' class='item'>豆瓣时间</router-link></li>
            <li><router-link to='/' class='item'>使用豆瓣App</router-link></li>
        </ul>
        <ul class="news">
            <li v-for="news in newss" :key="news.id" @click="goToDetail(news)">
                <div class="article">
                    <div class="img" :style="{backgroundImage: 'url(' + news.image + ')'}"></div>
                    <div>
                        <h1>{{news.title}}</h1>
                        <p>{{news.content}}</p>
                    </div>
                </div>
               <div class="editInfo">
                   <span>by {{news.name}}</span>
                   <span>来自栏目 {{news.source}}</span>
               </div>
            </li>
        </ul>
    </div>
</template>

<script>
    export default {
        data() {
            return {
                currentSlide: 0,
                bannerTimer: null,
                bannerSlides: [
                    {
                        id: 0,
                        title: '豆瓣电影年度榜单',
                        description: '2024年度最佳电影推荐，不容错过的精彩佳作',
                        image: 'https://img3.doubanio.com/view/photo/s_ratio_poster/public/p2561716440.jpg',
                        route: '/movie'
                    },
                    {
                        id: 1,
                        title: '读书改变人生',
                        description: '精选十本必读书籍，开启你的阅读之旅',
                        image: 'https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1910907697.jpg',
                        route: '/book'
                    },
                    {
                        id: 2,
                        title: '音乐新发现',
                        description: '本周热门新歌推荐，发现更多好音乐',
                        image: 'https://img3.doubanio.com/view/photo/s_ratio_poster/public/p480747492.jpg',
                        route: '/music'
                    },
                    {
                        id: 3,
                        title: '周末去哪儿',
                        description: '同城热门活动推荐，让你的周末更精彩',
                        image: 'https://img1.doubanio.com/img/files/file-1521629708.jpg',
                        route: '/movie'
                    }
                ],
                newss: [
                    {
                        id: 0,
                        title: '火华社长懵圈儿回归，揭秘娱乐圈巨头悬案',
                        content: '不满毒评怒折手卡，惊天头围首度公开，带你走进不一样的娱乐圈',
                        name: '毛毛虫',
                        source: '逸闻趣事',
                        image: 'https://img1.doubanio.com/img/files/file-1521629708.jpg',
                        route: '/movie'
                    },
                    {
                        id: 1,
                        title: '年度最佳电影推荐：那些值得反复观看的经典',
                        content: '从肖申克的救赎到阿甘正传，盘点那些触动心灵的电影佳作',
                        name: '电影迷',
                        source: '电影推荐',
                        image: 'https://img3.doubanio.com/view/photo/s_ratio_poster/public/p480747492.jpg',
                        route: '/movie'
                    },
                    {
                        id: 2,
                        title: '读书改变人生：十本必看的文学经典',
                        content: '从百年孤独到活着，这些书籍为何能够影响一代又一代人',
                        name: '书虫',
                        source: '读书心得',
                        image: 'https://img3.doubanio.com/view/subject/s/public/s1079545.jpg',
                        route: '/book'
                    },
                    {
                        id: 3,
                        title: '音乐的力量：那些陪伴我们成长的歌曲',
                        content: '从周杰伦到陈奕迅，华语乐坛的黄金时代回忆录',
                        name: '音乐发烧友',
                        source: '音乐评论',
                        image: 'https://img3.doubanio.com/view/subject/s/public/s2949135.jpg',
                        route: '/music'
                    },
                    {
                        id: 4,
                        title: '周末去哪儿玩？同城热门活动推荐',
                        content: '精选本周末最值得参加的展览、演出和户外活动',
                        name: '城市探索者',
                        source: '同城活动',
                        image: 'https://img1.doubanio.com/view/photo/s_ratio_poster/public/p2561716440.jpg',
                        route: '/movie'
                    },
                    {
                        id: 5,
                        title: '豆瓣小组推荐：找到志同道合的朋友',
                        content: '从读书小组到电影讨论组，发现属于你的精神角落',
                        name: '小组达人',
                        source: '小组推荐',
                        image: 'https://img3.doubanio.com/view/photo/s_ratio_poster/public/p1910907697.jpg',
                        route: '/'
                    },
                ] 
            };
        },
        created() {
            this.toTop();
        },
        mounted() {
            this.startAutoPlay();
        },
        beforeDestroy() {
            this.stopAutoPlay();
        },
        methods: {
            toTop() {
                window.scrollTo(0, 0);
            },
            goToDetail(news) {
                if (news.route) {
                    this.$router.push(news.route);
                }
            },
            startAutoPlay() {
                this.bannerTimer = setInterval(() => {
                    this.nextSlide();
                }, 3000);
            },
            stopAutoPlay() {
                if (this.bannerTimer) {
                    clearInterval(this.bannerTimer);
                    this.bannerTimer = null;
                }
            },
            nextSlide() {
                this.currentSlide = (this.currentSlide + 1) % this.bannerSlides.length;
            },
            prevSlide() {
                this.currentSlide = (this.currentSlide - 1 + this.bannerSlides.length) % this.bannerSlides.length;
            },
            goToSlideIndex(index) {
                this.currentSlide = index;
            },
            goToSlide(slide) {
                if (slide.route) {
                    this.$router.push(slide.route);
                }
            }
        }
    }
</script>

<style lang="less">
#index {
    background-color: #fff;
    .banner-container {
        position: relative;
        width: 100%;
        height: 200px;
        overflow: hidden;
        
        .banner-wrapper {
            display: flex;
            height: 100%;
            transition: transform 0.5s ease-in-out;
            
            .banner-slide {
                min-width: 100%;
                height: 100%;
                position: relative;
                cursor: pointer;
                
                img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
                
                .banner-info {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
                    padding: 20px 18px 15px;
                    color: #fff;
                    
                    h3 {
                        font-size: 18px;
                        font-weight: 500;
                        margin-bottom: 5px;
                    }
                    
                    p {
                        font-size: 13px;
                        opacity: 0.9;
                        margin: 0;
                    }
                }
            }
        }
        
        .banner-dots {
            position: absolute;
            bottom: 10px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            gap: 8px;
            
            span {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background-color: rgba(255, 255, 255, 0.5);
                cursor: pointer;
                transition: all 0.3s;
                
                &.active {
                    background-color: #fff;
                    width: 20px;
                    border-radius: 4px;
                }
            }
        }
        
        .banner-prev, .banner-next {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 36px;
            height: 36px;
            background-color: rgba(0, 0, 0, 0.3);
            color: #fff;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            cursor: pointer;
            border-radius: 50%;
            transition: background-color 0.3s;
            
            &:hover {
                background-color: rgba(0, 0, 0, 0.5);
            }
        }
        
        .banner-prev {
            left: 10px;
        }
        
        .banner-next {
            right: 10px;
        }
    }
    padding: 0 18px;
    padding-top: 0;
    .nav {
        background-color: #fff;
        display: flex;
        flex-wrap: wrap;
        justify-content: space-around;
        li {
            display: inline-block;
            width: 49%;
            height: 44px;
            font-size: 15px;
            text-align: center;
            line-height: 20px;
            padding: 12px 0;
            margin-bottom: 5px;
            background: #f6f6f6;
            box-sizing: border-box;
            .item {
                display: inline-block;
                color: #494949;
                max-width: 100%;
                text-overflow: ellipsis;
                white-space: nowrap;
                word-wrap: normal;
                overflow: hidden;
            }
        }
    }
    .news {
        li {
            width: 100%;
            max-height: 180px;
            padding: 25px 0;
            font-size: 12px;
            box-sizing: border-box;
            border-bottom: 1px solid #f3f3f3;
            .article {
                width: 100%;
                max-height: 104px;
                box-sizing: border-box;
                margin-bottom: 10px;
                float: left;
                div {
                    h1 {
                        font-weight: 500;
                        font-size: 17px;
                        color: #494949;
                        margin-bottom: 6px;
                    }
                    p {
                        max-height: 52px;
                        overflow: hidden;
                        color: #aaa;
                        text-align: justify;
                    }
                }
                .img {
                    width: 25.6%;
                    height: 87px;
                    margin-left: 25px;
                    float: right;
                    background: url(https://img1.doubanio.com/img/files/file-1521629708.jpg) center center / cover no-repeat rgb(250, 250, 250);
                }
            }
            .editInfo {
                display: flex;
                width: 100%;
                color: #ccc;
                justify-content: space-between;
            }
        }
    }
}
</style>
