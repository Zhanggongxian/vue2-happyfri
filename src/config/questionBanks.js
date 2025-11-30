// 题库数据文件
export const questionBanks = {
  // 高等数学题库
  math: {
    id: 'math',
    name: '高等数学',
    questions: [
      {
        id: 1,
        question: '下列哪个是导数的基本公式？',
        options: [
          { id: 1, text: 'd/dx (x^n) = n*x^(n-1)' },
          { id: 2, text: 'd/dx (x^n) = x^(n+1)/(n+1)' },
          { id: 3, text: 'd/dx (x^n) = n*x^n' },
          { id: 4, text: 'd/dx (x^n) = (n-1)*x^(n-2)' }
        ],
        correctAnswer: 1,
        explanation: '导数的基本公式：d/dx (x^n) = n*x^(n-1)，这是幂函数求导的基本法则。'
      },
      {
        id: 2,
        question: '下列哪个是定积分的性质？',
        options: [
          { id: 1, text: '∫[a,b] f(x)dx = ∫[b,a] f(x)dx' },
          { id: 2, text: '∫[a,b] f(x)dx = -∫[b,a] f(x)dx' },
          { id: 3, text: '∫[a,b] f(x)dx = ∫[a,c] f(x)dx - ∫[c,b] f(x)dx' },
          { id: 4, text: '∫[a,b] f(x)dx = 0 对所有函数成立' }
        ],
        correctAnswer: 2,
        explanation: '定积分的性质之一是交换上下限会改变积分符号：∫[a,b] f(x)dx = -∫[b,a] f(x)dx。'
      },
      {
        id: 3,
        question: '下列级数中哪一个是收敛的？',
        options: [
          { id: 1, text: '∑(n=1到∞) 1/n' },
          { id: 2, text: '∑(n=1到∞) (-1)^n' },
          { id: 3, text: '∑(n=1到∞) 1/n^2' },
          { id: 4, text: '∑(n=1到∞) n' }
        ],
        correctAnswer: 3,
        explanation: '∑(n=1到∞) 1/n^2 是p级数，当p>1时收敛，这里p=2>1，所以收敛。而∑1/n是调和级数发散。'
      }
    ]
  },
  
  // 线性代数题库
  linear: {
    id: 'linear',
    name: '线性代数',
    questions: [
      {
        id: 1,
        question: 'n阶矩阵A可逆的充要条件是？',
        options: [
          { id: 1, text: 'det(A) = 0' },
          { id: 2, text: 'det(A) ≠ 0' },
          { id: 3, text: 'A的秩小于n' },
          { id: 4, text: 'A的所有元素都是正数' }
        ],
        correctAnswer: 2,
        explanation: 'n阶矩阵A可逆的充分必要条件是其行列式不等于零，即det(A) ≠ 0。'
      },
      {
        id: 2,
        question: '向量组线性相关的充要条件是？',
        options: [
          { id: 1, text: '其中至少有一个向量可以由其余向量线性表示' },
          { id: 2, text: '其中任意一个向量都不能由其余向量线性表示' },
          { id: 3, text: '向量组中向量的个数小于向量的维数' },
          { id: 4, text: '向量组中向量的个数大于向量的维数' }
        ],
        correctAnswer: 1,
        explanation: '向量组线性相关的充分必要条件是其中至少有一个向量可以由其余向量线性表示。'
      },
      {
        id: 3,
        question: '下列哪个是矩阵的特征值的性质？',
        options: [
          { id: 1, text: '矩阵的特征值之和等于矩阵主对角线元素之和' },
          { id: 2, text: '矩阵的特征值之积等于矩阵行列式的相反数' },
          { id: 3, text: '矩阵的特征值一定都是正数' },
          { id: 4, text: '矩阵的特征值一定都是实数' }
        ],
        correctAnswer: 1,
        explanation: '矩阵的迹（主对角线元素之和）等于其所有特征值之和，这是特征值的基本性质之一。'
      }
    ]
  },
  
  // 概率论题库
  probability: {
    id: 'probability',
    name: '概率论',
    questions: [
      {
        id: 1,
        question: '设事件A和B相互独立，则下列等式成立的是？',
        options: [
          { id: 1, text: 'P(A∩B) = P(A) + P(B)' },
          { id: 2, text: 'P(A∩B) = P(A) × P(B)' },
          { id: 3, text: 'P(A∪B) = P(A) × P(B)' },
          { id: 4, text: 'P(A∪B) = P(A) - P(B)' }
        ],
        correctAnswer: 2,
        explanation: '当事件A和B相互独立时，它们同时发生的概率等于各自概率的乘积，即P(A∩B) = P(A) × P(B)。'
      },
      {
        id: 2,
        question: '正态分布的概率密度函数曲线的形状由什么决定？',
        options: [
          { id: 1, text: '仅由均值μ决定' },
          { id: 2, text: '仅由方差σ²决定' },
          { id: 3, text: '由均值μ和方差σ²共同决定' },
          { id: 4, text: '与均值和方差都无关' }
        ],
        correctAnswer: 3,
        explanation: '正态分布的概率密度函数由均值μ（决定位置）和方差σ²（决定形状，即曲线的宽窄）共同决定。'
      },
      {
        id: 3,
        question: '对于任意两个事件A和B，下列哪个是全概率公式？',
        options: [
          { id: 1, text: 'P(B) = P(A)P(B|A) + P(¬A)P(B|¬A)' },
          { id: 2, text: 'P(A|B) = P(B|A)P(A)/P(B)' },
          { id: 3, text: 'P(A∪B) = P(A) + P(B) - P(A∩B)' },
          { id: 4, text: 'P(A∩B) = P(A) + P(B) - P(A∪B)' }
        ],
        correctAnswer: 1,
        explanation: '全概率公式：设A和¬A是样本空间的一个划分，则对任意事件B，有P(B) = P(A)P(B|A) + P(¬A)P(B|¬A)。'
      }
    ]
  }
};

// 获取所有题库列表
export const getAllBanks = () => {
  return Object.values(questionBanks);
};

// 根据ID获取题库
export const getBankById = (bankId) => {
  return questionBanks[bankId];
};
