<template>
  	<div>
    	<!-- 返回开始页按钮 -->
    	<div class="back_to_start" @click="goToStartPage">返回首页</div>
    	<div class="your_scores_container">
            <header class="your_scores"><span class="score_num">{{score}}</span><span class="fenshu">分！</span></header>
            <div class="result_tip">{{scoreTips}}</div>
        </div>
        <!-- 查看错题按钮 -->
        <div class="error_button" @click="showErrorQuestions">查看错题</div>
        <div class="share_button" @click="showCover"></div>
        <div class="share_code">
            <header class="share_header">关注葡萄之家，获取答案。</header>
            <img src="../../images/4-4.png" height="212" width="212" class="code_img"> 
        </div>
        <div class="share_cover" v-show="showHide" @click="showCover">
            <img src="../../images/5-2.png" class="share_img">
        </div>
        
        <!-- 错题展示模态框 -->
        <div class="error_modal" v-show="showErrorModal">
            <div class="error_modal_content">
                <div class="error_modal_header">
                    <h3>错题本</h3>
                    <span class="close_button" @click="closeErrorModal">×</span>
                </div>
                <div class="error_modal_body">
                    <div class="error_count">共错了 {{errorQuestions.length}} 题</div>
                    <div class="error_list">
                        <div class="error_item" v-for="(question, index) in errorQuestions" :key="index">
                            <div class="question_title">问题 {{index + 1}}: {{question.topic_name}}</div>
                            <div class="answer_info">
                                <div class="user_answer">你的答案: {{question.userAnswer}}</div>
                                <div class="correct_answer">正确答案: {{question.correctAnswer}}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
  	</div>
</template>

<script>
import {mapState, mapActions} from 'vuex';
export default {
	name: 'score',
    data(){
        return {
            showHide: false, //是否显示分享提示
            showErrorModal: false, //是否显示错题模态框
            score: 0, //分数
            scoreTips:'', //分数提示
            rightAnswer: [2, 7, 12, 13, 18], //正确答案
            scoreTipsArr:['你说，是不是把知识都还给小学老师了？','还不错，但还需要继续加油哦！','不要嘚瑟还有进步的空间！','智商离爆表只差一步了！','你也太聪明啦，葡萄之家欢迎你！'],
            errorQuestions: [] //错题列表
        }
    },
  computed: mapState(['answerid', 'itemDetail', 'todayQuestions', 'todayAccuracy']),
  methods: {
    ...mapActions(['updateUserData']),
    // 返回开始页
    goToStartPage() {
        this.$router.push('/');
    },
    //计算分数
    computedScore(){
        this.answerid.forEach((item, index) => {
            if (item == this.rightAnswer[index]) {
                this.score += 20;
            }
        });
        
        // 更新用户学习数据
        const questions = this.todayQuestions + this.answerid.length;
        const accuracy = Math.round((this.score / 100) * 100); // 计算准确率
        const rank = Math.floor(Math.random() * 100) + 1; // 模拟排名
        
        this.updateUserData({
            questions: questions,
            accuracy: accuracy,
            rank: rank
        });
    },
    //是否显示分享提示
    showCover: function (){
        this.showHide = !this.showHide;
    },
    //根据分数显示提示
    getScoreTip: function (){
      let index = Math.ceil(this.score/20)-1;
      this.scoreTips = this.scoreTipsArr[index];
    },
    //显示错题
    showErrorQuestions: function(){
        this.errorQuestions = [];
        this.answerid.forEach((item, index) => {
            if (item != this.rightAnswer[index]) {
                //找到对应的题目
                const question = this.itemDetail[index];
                //找到用户选择的答案
                const userAnswerObj = question.topic_answer.find(function(answer) { return answer.topic_answer_id === item; });
                const userAnswer = userAnswerObj ? userAnswerObj.answer_name : '未作答';
                //找到正确答案
                const correctAnswerObj = question.topic_answer.find(function(answer) { return answer.topic_answer_id === this.rightAnswer[index]; }.bind(this));
                const correctAnswer = correctAnswerObj ? correctAnswerObj.answer_name : '未知';
                
                this.errorQuestions.push({
                    topic_name: question.topic_name,
                    userAnswer: userAnswer,
                    correctAnswer: correctAnswer
                });
            }
        });
        this.showErrorModal = true;
    },
    //关闭错题模态框
    closeErrorModal: function(){
        this.showErrorModal = false;
    }
  },
	created(){
        this.computedScore();
        this.getScoreTip();
        document.body.style.backgroundImage = 'url(./static/img/4-1.jpg)';
    },
}

</script>

<style lang="less">
    .back_to_start{
        position: absolute;
        top: 1rem;
        left: 1rem;
        padding: 0.3rem 0.8rem;
        background-color: rgba(165, 29, 49, 0.8);
        color: white;
        border-radius: 1rem;
        font-size: 0.6rem;
        cursor: pointer;
        z-index: 20;
    }
    
    body{
        background-image: url(../../images/4-1.jpg);
        padding-top: 1.2rem;
    }
    .your_scores_container{
        width: 9.7rem;
        height: 9.1rem;
        background: url(../../images/4-2.png) no-repeat;
        background-size: 100% 100%;
        margin: 0 auto 0;
        position: relative;
        .your_scores{
            position: absolute;
            width: 100%;
            text-indent: 3.3rem;
            top: 4.7rem;
            font-size: 1.4rem;
            font-weight: 900;
            -webkit-text-stroke: 0.05rem #412318;
            font-family: 'Microsoft YaHei';
            .score_num{
                font-family: Tahoma,Helvetica,Arial;
                color: #a51d31;
            }
            .fenshu{
                color: #a51d31;
            }
        }
        .result_tip{
            position: absolute;
            top: 7rem;
            width: 9rem;
            left: 0.6rem;
            color: #3e2415;
            font-size: 0.65rem;
            text-align: center;
        }
    }
    .error_button{
        width: 6.025rem;
        height: 2.4rem;
        margin: 0.8rem auto 0;
        background-color: #a51d31;
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.8rem;
        border-radius: 1.2rem;
        box-shadow: 0 0.2rem 0.4rem rgba(0,0,0,0.3);
        cursor: pointer;
    }
    
    .share_button{
        width: 6.025rem;
        height: 2.4rem;
        margin: 0.8rem auto 0;
        background: url(../../images/4-3.png) no-repeat 0.4rem 0;
        background-size: 5.825rem 100%;
    }
    .share_code{
        width: 5.3rem;
        margin: 1.5rem auto 0;
        .share_header{
            color: #664718;
            font-size: 0.475rem;
            font-family: 'Microsoft YaHei';
            width: 7rem;
            font-weight: 500;
        }
        .code_img{
            height: 5.3rem;
            width: 5.3rem;
            margin-top: 0.5rem;
        }
    }
    .share_cover{
        position: fixed;
        bottom: 0;
        right: 0;
        top: 0;
        left: 0;
        background: url(../../images/5-1.png) no-repeat;
        background-size: 100% 100%;
        opacity: 0.92;
    }
    .share_img{
        height: 10.975rem;
        width: 11.95rem;
        position: fixed;
        top: 0.5rem;
        left: 50%;
        margin-left: -5.975rem;
    }
    
    /* 错题模态框样式 */
    .error_modal{
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    }
    
    .error_modal_content{
        width: 90%;
        max-height: 80%;
        background-color: white;
        border-radius: 0.5rem;
        overflow: hidden;
        box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.3);
    }
    
    .error_modal_header{
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.8rem 1rem;
        background-color: #a51d31;
        color: white;
    }
    
    .error_modal_header h3{
        margin: 0;
        font-size: 1rem;
    }
    
    .close_button{
        font-size: 1.5rem;
        cursor: pointer;
        color: white;
    }
    
    .error_modal_body{
        padding: 1rem;
        max-height: 70vh;
        overflow-y: auto;
    }
    
    .error_count{
        text-align: center;
        margin-bottom: 1rem;
        font-size: 0.9rem;
        color: #666;
    }
    
    .error_item{
        background-color: #f9f9f9;
        border: 1px solid #e0e0e0;
        border-radius: 0.3rem;
        padding: 0.8rem;
        margin-bottom: 0.8rem;
    }
    
    .question_title{
        font-weight: bold;
        margin-bottom: 0.5rem;
        color: #333;
    }
    
    .answer_info{
        font-size: 0.85rem;
    }
    
    .user_answer{
        color: #ff6b6b;
        margin-bottom: 0.3rem;
    }
    
    .correct_answer{
        color: #4caf50;
    }
</style>
