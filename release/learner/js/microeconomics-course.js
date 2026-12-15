/**
 * Microeconomics – Kinh tế vi mô
 * Source: data/microeconomics.json (KTVM.docx multiple-choice only)
 * Official playable items are those with status === "verified".
 * Exposed as window.EGL_MICRO_COURSE for vocabulary.js
 */
window.EGL_MICRO_COURSE = {
  "id": "microeconomics",
  "name": "Microeconomics – Kinh tế vi mô",
  "description": "Multiple-choice practice from KTVM.docx, split into 8 chapters. Official quiz items use only source-verified answers.",
  "level": "Microeconomics",
  "source": "KTVM.docx",
  "kind": "quiz",
  "chapters": [
    {
      "id": "ktvm_ch1",
      "chapter": 1,
      "name": "Ten Principles of Economics",
      "nameVi": "Mười nguyên lý của Kinh tế học",
      "description": "Scarcity, tradeoffs, opportunity cost, incentives, trade, and how the economy as a whole works.",
      "descriptionVi": "Khan hiếm, đánh đổi, chi phí cơ hội, khích lệ, thương mại và cách nền kinh tế vận hành.",
      "questions": [
        {
          "originalId": "Q1001",
          "kind": "quiz",
          "questionEn": "The households and societies face many decisions because ……",
          "questionVi": "Các hộ gia đình và xã hội phải đối mặt với nhiều quyết định vì ……",
          "options": [
            {
              "key": "A",
              "text": "resources are scarce."
            },
            {
              "key": "B",
              "text": "goods and services are not scarce."
            },
            {
              "key": "C",
              "text": "incomes fluctuate with business cycles."
            },
            {
              "key": "D",
              "text": "people, by nature, tend to disagree."
            }
          ],
          "correct": "A",
          "status": "verified",
          "explanationEn": "Resources are limited, so households and societies must choose how to use them. Scarcity is the reason economic decisions exist.",
          "explanationVi": "Nguồn lực có hạn, nên hộ gia đình và xã hội phải lựa chọn cách sử dụng chúng. Khan hiếm chính là lý do tồn tại các quyết định kinh tế.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch1_q1001"
        },
        {
          "originalId": "Q1002",
          "kind": "quiz",
          "questionEn": "The study of how society manages its scarce resources is known as:",
          "questionVi": "Nghiên cứu về cách xã hội quản lý các nguồn lực khan hiếm được gọi là:",
          "options": [
            {
              "key": "A",
              "text": "production methods."
            },
            {
              "key": "B",
              "text": "Economics."
            },
            {
              "key": "C",
              "text": "how households decide who performs which tasks."
            },
            {
              "key": "D",
              "text": "the interaction of business and government."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Economics is defined as the study of how society manages its scarce resources.",
          "explanationVi": "Kinh tế học được định nghĩa là môn nghiên cứu cách xã hội quản lý các nguồn lực khan hiếm.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch1_q1002"
        },
        {
          "originalId": "Q1003",
          "kind": "quiz",
          "questionEn": "The word “equality” is used to describe a situation in which",
          "questionVi": "Từ “equality” (bình đẳng) được dùng để mô tả tình huống trong đó",
          "options": [
            {
              "key": "A",
              "text": "each member of society has the same income."
            },
            {
              "key": "B",
              "text": "each member of society has access to abundant quantities of goods and services, regardless of his or her income."
            },
            {
              "key": "C",
              "text": "society is getting the maximum benefits from its scarce resources."
            },
            {
              "key": "D",
              "text": "society's resources are used efficiently."
            }
          ],
          "correct": "A",
          "status": "verified",
          "explanationEn": "In this source, equality is marked as a situation in which each member of society has the same income. Options about getting the most from resources describe efficiency, not equality.",
          "explanationVi": "Trong tài liệu này, bình đẳng được đánh dấu là tình huống mỗi thành viên xã hội có cùng thu nhập. Các phương án nói về việc khai thác tối đa nguồn lực mô tả hiệu quả, không phải bình đẳng.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch1_q1003"
        },
        {
          "originalId": "Q1004",
          "kind": "quiz",
          "questionEn": "The property of society getting the most it can from its scarce resources is called",
          "questionVi": "Thuộc tính xã hội khai thác được nhiều nhất có thể từ nguồn lực khan hiếm được gọi là",
          "options": [
            {
              "key": "A",
              "text": "equity."
            },
            {
              "key": "B",
              "text": "efficiency."
            },
            {
              "key": "C",
              "text": "equality."
            },
            {
              "key": "D",
              "text": "efficacy."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Efficiency means getting the most from scarce resources. Equality is about how that prosperity is distributed.",
          "explanationVi": "Hiệu quả (efficiency) nghĩa là khai thác tối đa nguồn lực khan hiếm. Bình đẳng (equality) nói về cách phân phối thành quả đó.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch1_q1004"
        },
        {
          "originalId": "Q1005",
          "kind": "quiz",
          "questionEn": "People say that \"There is no such thing as a free lunch,\" means",
          "questionVi": "Câu nói \"There is no such thing as a free lunch\" có nghĩa là",
          "options": [
            {
              "key": "A",
              "text": "even people on welfare have to pay for food."
            },
            {
              "key": "B",
              "text": "the cost of living is always increasing."
            },
            {
              "key": "C",
              "text": "people face tradeoffs."
            },
            {
              "key": "D",
              "text": "all costs are included in the price of a product."
            }
          ],
          "correct": "C",
          "status": "verified",
          "explanationEn": "A free lunch is only free of money price; something else is given up. The saying means people face tradeoffs.",
          "explanationVi": "Bữa trưa miễn phí chỉ miễn về giá tiền; vẫn phải từ bỏ thứ khác. Câu nói này nghĩa là con người luôn đối mặt với sự đánh đổi.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch1_q1005"
        },
        {
          "originalId": "Q1006",
          "kind": "quiz",
          "questionEn": "The term opportunity cost is known as:",
          "questionVi": "Thuật ngữ chi phí cơ hội được hiểu là:",
          "options": [
            {
              "key": "A",
              "text": "the number of hours needed to earn money to buy the item."
            },
            {
              "key": "B",
              "text": "what you give up to get that item."
            },
            {
              "key": "C",
              "text": "usually less than the dollar value of the item."
            },
            {
              "key": "D",
              "text": "the dollar value of the item."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Opportunity cost is what you give up to get an item — the next-best alternative forgone.",
          "explanationVi": "Chi phí cơ hội là thứ bạn phải từ bỏ để có được một món hàng — phương án tốt thứ hai bị bỏ qua.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch1_q1006"
        },
        {
          "originalId": "Q1007",
          "kind": "quiz",
          "questionEn": "A rational decision maker takes an action only if the",
          "questionVi": "Người ra quyết định hợp lý chỉ hành động khi",
          "options": [
            {
              "key": "A",
              "text": "marginal benefit is less than the marginal cost."
            },
            {
              "key": "B",
              "text": "marginal benefit is greater than the marginal cost."
            },
            {
              "key": "C",
              "text": "average benefit is greater than the average cost."
            },
            {
              "key": "D",
              "text": "marginal benefit is greater than both the average cost and the marginal cost."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Rational people compare marginal benefit and marginal cost. They act only if extra benefit exceeds extra cost.",
          "explanationVi": "Người hợp lý so sánh lợi ích biên và chi phí biên. Họ chỉ hành động khi lợi ích thêm lớn hơn chi phí thêm.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch1_q1007"
        },
        {
          "originalId": "Q1008",
          "kind": "quiz",
          "questionEn": "“When the price of an apple rises, people decide to eat fewer apples” mean people respond to",
          "questionVi": "“Khi giá táo tăng, người ta quyết định ăn ít táo hơn” nghĩa là người ta phản ứng với",
          "options": [
            {
              "key": "A",
              "text": "laws."
            },
            {
              "key": "B",
              "text": "incentives."
            },
            {
              "key": "C",
              "text": "punishments more than rewards."
            },
            {
              "key": "D",
              "text": "rewards more than punishments."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "A higher price is an incentive to consume less. People respond to incentives.",
          "explanationVi": "Giá cao hơn là một động cơ để tiêu dùng ít lại. Con người phản ứng với các khích lệ (incentives).",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch1_q1008"
        },
        {
          "originalId": "Q1009",
          "kind": "quiz",
          "questionEn": "Which of the following statements about trade is true EXCEPT?",
          "questionVi": "Phát biểu nào sau đây về thương mại là đúng, NGOẠI TRỪ?",
          "options": [
            {
              "key": "A",
              "text": "Trade increases competition."
            },
            {
              "key": "B",
              "text": "With trade, one country wins and one country loses."
            },
            {
              "key": "C",
              "text": "Bulgaria can benefit, potentially, from trade with any other country."
            },
            {
              "key": "D",
              "text": "Trade allows people to buy a greater variety of goods and services at lower cost."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "The EXCEPT item is the false statement. Trade is not a zero-sum game in which one country must lose; both sides can gain.",
          "explanationVi": "Câu EXCEPT tìm phát biểu sai. Thương mại không phải trò chơi tổng bằng không, trong đó một nước thắng thì nước kia phải thua; cả hai bên đều có thể có lợi.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch1_q1009"
        },
        {
          "originalId": "Q1010",
          "kind": "quiz",
          "questionEn": "The invisible hand is found by",
          "questionVi": "Bàn tay vô hình được tìm ra bởi",
          "options": [
            {
              "key": "A",
              "text": "Isaac Newton."
            },
            {
              "key": "B",
              "text": "Adam Smith."
            },
            {
              "key": "C",
              "text": "Philip Kotler."
            },
            {
              "key": "D",
              "text": "Karl Marx."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Adam Smith described how the invisible hand of the market guides self-interest toward social good.",
          "explanationVi": "Adam Smith mô tả bàn tay vô hình của thị trường dẫn dắt lợi ích cá nhân hướng tới lợi ích xã hội.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch1_q1010"
        },
        {
          "originalId": "Q1011",
          "kind": "quiz",
          "questionEn": "Market failure causes",
          "questionVi": "Thất bại thị trường gây ra",
          "options": [
            {
              "key": "A",
              "text": "externalities and market power."
            },
            {
              "key": "B",
              "text": "market power and incorrect forecasts of consumer demand."
            },
            {
              "key": "C",
              "text": "externalities and foreign competition."
            },
            {
              "key": "D",
              "text": "incorrect forecasts of consumer demand and foreign competition."
            }
          ],
          "correct": "A",
          "status": "verified",
          "explanationEn": "The source marks externalities and market power as the answer linked to market failure.",
          "explanationVi": "Tài liệu đánh dấu ngoại ứng và sức mạnh thị trường là đáp án gắn với thất bại thị trường.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch1_q1011"
        },
        {
          "originalId": "Q1012",
          "kind": "quiz",
          "questionEn": "Increasing the amount of money in the economy results in:",
          "questionVi": "Tăng lượng tiền trong nền kinh tế dẫn đến:",
          "options": [
            {
              "key": "A",
              "text": "the income effect."
            },
            {
              "key": "B",
              "text": "inflation."
            },
            {
              "key": "C",
              "text": "deflation."
            },
            {
              "key": "D",
              "text": "the substitution effect."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "When the money supply rises too fast, the overall price level tends to rise. That is inflation.",
          "explanationVi": "Khi cung tiền tăng quá nhanh, mặt bằng giá có xu hướng tăng. Đó là lạm phát.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch1_q1012"
        },
        {
          "originalId": "Q1013",
          "kind": "quiz",
          "questionEn": "Which following factor explains differences in living standards across countries?",
          "questionVi": "Yếu tố nào giải thích sự khác biệt về mức sống giữa các quốc gia?",
          "options": [
            {
              "key": "A",
              "text": "the quantity of money"
            },
            {
              "key": "B",
              "text": "the level of unemployment"
            },
            {
              "key": "C",
              "text": "productivity"
            },
            {
              "key": "D",
              "text": "equality"
            }
          ],
          "correct": "C",
          "status": "verified",
          "explanationEn": "A country's standard of living depends mainly on its productivity — output per worker.",
          "explanationVi": "Mức sống của một quốc gia chủ yếu phụ thuộc vào năng suất — sản lượng trên mỗi lao động.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch1_q1013"
        },
        {
          "originalId": "Q1014",
          "kind": "quiz",
          "questionEn": "What is the most correct statement about the relationship between inflation and unemployment?",
          "questionVi": "Phát biểu đúng nhất về mối quan hệ giữa lạm phát và thất nghiệp là gì?",
          "options": [
            {
              "key": "A",
              "text": "In the short run, falling inflation is associated with falling unemployment."
            },
            {
              "key": "B",
              "text": "In the short run, falling inflation is associated with rising unemployment."
            },
            {
              "key": "C",
              "text": "In the long run, falling inflation is associated with falling unemployment."
            },
            {
              "key": "D",
              "text": "In the long run, falling inflation is associated with rising unemployment."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "In the short run there is a tradeoff: lower inflation tends to come with higher unemployment.",
          "explanationVi": "Trong ngắn hạn có sự đánh đổi: lạm phát giảm thường đi cùng thất nghiệp tăng.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch1_q1014"
        }
      ]
    },
    {
      "id": "ktvm_ch2",
      "chapter": 2,
      "name": "Chapter 2",
      "nameVi": "Chapter 2",
      "description": "Economic models, the circular-flow diagram, the PPF, micro versus macro, and positive versus normative statements.",
      "descriptionVi": "Mô hình kinh tế, sơ đồ vòng tuần hoàn, PPF, vi mô–vĩ mô, và phát biểu thực chứng–chuẩn tắc.",
      "questions": [
        {
          "originalId": "1015",
          "kind": "quiz",
          "questionEn": "Economists like mathematicians, physicists, and biologists because they",
          "questionVi": "Các nhà kinh tế giống nhà toán học, vật lý và sinh học vì họ",
          "options": [
            {
              "key": "A",
              "text": "make use of the scientific method."
            },
            {
              "key": "B",
              "text": "try to address their subject with a scientist’s objectivity."
            },
            {
              "key": "C",
              "text": "devise theories, collect data, and then analyze these data in an attempt to verify or refute their theories."
            },
            {
              "key": "D",
              "text": "All of the above are correct."
            }
          ],
          "correct": "D",
          "status": "verified",
          "explanationEn": "Economists use the scientific method: they form theories, collect data, and test those theories with objectivity. All listed statements are correct.",
          "explanationVi": "Nhà kinh tế dùng phương pháp khoa học: xây lý thuyết, thu thập dữ liệu và kiểm định một cách khách quan. Tất cả các phát biểu đều đúng.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch2_1015"
        },
        {
          "originalId": "1016",
          "kind": "quiz",
          "questionEn": "Economists make assumptions to",
          "questionVi": "Các nhà kinh tế đưa ra giả định để",
          "options": [
            {
              "key": "A",
              "text": "study the earth’s gravity."
            },
            {
              "key": "B",
              "text": "simplify a complex world easier to understand."
            },
            {
              "key": "C",
              "text": "make it easier to teach economic concepts and analysis."
            },
            {
              "key": "D",
              "text": "illustrate and evaluate economic theories."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Assumptions strip away extra detail so a complex world becomes easier to understand.",
          "explanationVi": "Giả định lược bỏ chi tiết thừa để thế giới phức tạp trở nên dễ hiểu hơn.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch2_1016"
        },
        {
          "originalId": "1017",
          "kind": "quiz",
          "questionEn": "Unlike plastic manikins, economic models",
          "questionVi": "Không giống manơcanh nhựa, mô hình kinh tế",
          "options": [
            {
              "key": "A",
              "text": "are not useful because they omit many real-world details."
            },
            {
              "key": "B",
              "text": "consists of diagrams and equations."
            },
            {
              "key": "C",
              "text": "are useful because they do not omit any real-world details."
            },
            {
              "key": "D",
              "text": "are plastic representations of the economy."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "The source marks that economic models consist of diagrams and equations. They omit details on purpose, unlike a claim that they include every real-world fact.",
          "explanationVi": "Tài liệu đánh dấu mô hình kinh tế gồm sơ đồ và phương trình. Chúng cố ý lược chi tiết, khác với khẳng định là không bỏ sót sự kiện thực tế nào.",
          "answerSource": "yellow_highlight",
          "ocrNotes": "Subject–verb: source writes “consists” with plural “models”.",
          "id": "ktvm_ch2_1017"
        },
        {
          "originalId": "1018",
          "kind": "quiz",
          "questionEn": "The circular-flow diagram",
          "questionVi": "Sơ đồ vòng tuần hoàn",
          "options": [
            {
              "key": "A",
              "text": "is a visual model."
            },
            {
              "key": "B",
              "text": "includes two types of decision makers: households and firms."
            },
            {
              "key": "C",
              "text": "shows the flows of inputs, outputs, and dollars."
            },
            {
              "key": "D",
              "text": "All of the above are correct."
            }
          ],
          "correct": "D",
          "status": "verified",
          "explanationEn": "The circular-flow diagram is a visual model of households and firms, showing flows of inputs, outputs, and dollars. All statements are correct.",
          "explanationVi": "Sơ đồ vòng tuần hoàn là mô hình trực quan về hộ gia đình và doanh nghiệp, thể hiện dòng chảy đầu vào, đầu ra và tiền. Tất cả phát biểu đều đúng.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch2_1018"
        },
        {
          "originalId": "1019",
          "kind": "quiz",
          "questionEn": "Which of the following is not correct statement about production possibilities frontiers?",
          "questionVi": "Phát biểu nào sau đây KHÔNG đúng về đường giới hạn khả năng sản xuất (PPF)?",
          "options": [
            {
              "key": "A",
              "text": "An economy can produce any point on the production possibilities frontier."
            },
            {
              "key": "B",
              "text": "An economy can produce at any point outside a production possibilities frontier."
            },
            {
              "key": "C",
              "text": "An economy can produce at any point inside the production possibilities frontier."
            },
            {
              "key": "D",
              "text": "An economy can not produce at any point outside the production possibilities frontier."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Points outside the PPF are unattainable with current resources and technology. So B is the statement that is not correct.",
          "explanationVi": "Các điểm nằm ngoài PPF không đạt được với nguồn lực và công nghệ hiện có. Vì vậy B là phát biểu không đúng.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch2_1019"
        },
        {
          "originalId": "1020",
          "kind": "quiz",
          "questionEn": "Which of the following statements is not correct about the roles of economists EXCEPT ?",
          "questionVi": "Phát biểu nào sau đây không đúng về vai trò của nhà kinh tế, NGOẠI TRỪ?",
          "options": [
            {
              "key": "A",
              "text": "Economists are best viewed as policy advisers."
            },
            {
              "key": "B",
              "text": "Economists are best viewed as scientists."
            },
            {
              "key": "C",
              "text": "In trying to explain the world, economists are policy advisers; in trying to improve the world, they are scientists."
            },
            {
              "key": "D",
              "text": "In trying to explain the world, economists are scientists; in trying to improve the world, they are policy advisers."
            }
          ],
          "correct": "D",
          "status": "verified",
          "explanationEn": "The marked answer is D: when explaining the world economists act as scientists; when trying to improve it they act as policy advisers.",
          "explanationVi": "Đáp án được đánh dấu là D: khi giải thích thế giới nhà kinh tế đóng vai nhà khoa học; khi muốn cải thiện thế giới họ đóng vai cố vấn chính sách.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch2_1020"
        },
        {
          "originalId": "1021",
          "kind": "quiz",
          "questionEn": "Microeconomics is the study of",
          "questionVi": "Kinh tế vi mô là môn nghiên cứu",
          "options": [
            {
              "key": "A",
              "text": "how money affects the economy."
            },
            {
              "key": "B",
              "text": "how households and firms make decisions."
            },
            {
              "key": "C",
              "text": "how households and firms interact in markets."
            },
            {
              "key": "D",
              "text": "b & c are correct."
            }
          ],
          "correct": "D",
          "status": "verified",
          "explanationEn": "Microeconomics studies how households and firms decide and how they interact in markets. Both B and C are therefore correct.",
          "explanationVi": "Kinh tế vi mô nghiên cứu cách hộ gia đình và doanh nghiệp ra quyết định và tương tác trên thị trường. Cả B và C đều đúng.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch2_1021"
        },
        {
          "originalId": "1022",
          "kind": "quiz",
          "questionEn": "Macroeconomics is the study of",
          "questionVi": "Kinh tế vĩ mô là môn nghiên cứu",
          "options": [
            {
              "key": "A",
              "text": "decisions of household."
            },
            {
              "key": "B",
              "text": "trade off."
            },
            {
              "key": "C",
              "text": "economy-wide phenomena."
            },
            {
              "key": "D",
              "text": "opportunity cost."
            }
          ],
          "correct": "C",
          "status": "verified",
          "explanationEn": "Macroeconomics looks at economy-wide phenomena such as inflation, unemployment, and growth.",
          "explanationVi": "Kinh tế vĩ mô xem xét các hiện tượng toàn nền kinh tế như lạm phát, thất nghiệp và tăng trưởng.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch2_1022"
        },
        {
          "originalId": "1023",
          "kind": "quiz",
          "questionEn": "Normative statements are",
          "questionVi": "Các phát biểu chuẩn tắc (normative) là",
          "options": [
            {
              "key": "A",
              "text": "prescriptive about how the world ought to be."
            },
            {
              "key": "B",
              "text": "made by scientists."
            },
            {
              "key": "C",
              "text": "backward-looking."
            },
            {
              "key": "D",
              "text": "forward-looking."
            }
          ],
          "correct": "A",
          "status": "verified",
          "explanationEn": "Normative statements prescribe how the world ought to be. They are value judgments, not descriptions of facts.",
          "explanationVi": "Phát biểu chuẩn tắc quy định thế giới nên như thế nào. Đó là phán đoán giá trị, không phải mô tả sự kiện.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch2_1023"
        },
        {
          "originalId": "1024",
          "kind": "quiz",
          "questionEn": "Positive statements are",
          "questionVi": "Các phát biểu thực chứng (positive) là",
          "options": [
            {
              "key": "A",
              "text": "prescriptive."
            },
            {
              "key": "B",
              "text": "descriptive."
            },
            {
              "key": "C",
              "text": "claims about how the world is."
            },
            {
              "key": "D",
              "text": "b & c are correct."
            }
          ],
          "correct": "D",
          "status": "verified",
          "explanationEn": "Positive statements are descriptive claims about how the world is. Both B and C are correct.",
          "explanationVi": "Phát biểu thực chứng là các khẳng định mô tả thế giới đang như thế nào. Cả B và C đều đúng.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch2_1024"
        },
        {
          "originalId": "1025",
          "kind": "quiz",
          "questionEn": "Economists sometimes give conflicting advice because",
          "questionVi": "Đôi khi các nhà kinh tế đưa ra lời khuyên mâu thuẫn vì",
          "options": [
            {
              "key": "A",
              "text": "they are encouraged to argue with each other."
            },
            {
              "key": "B",
              "text": "they have different scientific judgment and values."
            },
            {
              "key": "C",
              "text": "they act  as policy advisers."
            },
            {
              "key": "D",
              "text": "they have belief systems more than scientists."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Disagreement comes from different scientific judgments and different values, which lead to different policy advice.",
          "explanationVi": "Sự bất đồng đến từ khác biệt về phán đoán khoa học và khác biệt về giá trị, dẫn tới lời khuyên chính sách khác nhau.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch2_1025"
        }
      ]
    },
    {
      "id": "ktvm_ch3",
      "chapter": 3,
      "name": "Gains from Trade",
      "nameVi": "Lợi ích từ thương mại",
      "description": "Absolute advantage, comparative advantage, opportunity cost, specialization, and trade.",
      "descriptionVi": "Lợi thế tuyệt đối, lợi thế so sánh, chi phí cơ hội, chuyên môn hóa và thương mại.",
      "questions": [
        {
          "originalId": "1026",
          "kind": "quiz",
          "questionEn": "Which of the following is a reason people choose to depend on others for goods and services EXCEPT ?",
          "questionVi": "Lý do nào sau đây khiến người ta chọn phụ thuộc vào người khác về hàng hóa và dịch vụ, NGOẠI TRỪ?",
          "options": [
            {
              "key": "A",
              "text": "to improve their lives"
            },
            {
              "key": "B",
              "text": "to allow them to enjoy a greater variety of goods and services"
            },
            {
              "key": "C",
              "text": "to consume more of each good without working any more hours"
            },
            {
              "key": "D",
              "text": "to allow people to produce outside their production possibilities frontiers"
            }
          ],
          "correct": "D",
          "status": "verified",
          "explanationEn": "Trade cannot push production outside a PPF; it only lets people consume beyond what they could produce alone. D is the exception.",
          "explanationVi": "Thương mại không đẩy sản xuất ra ngoài PPF; nó chỉ giúp tiêu dùng vượt mức tự sản xuất được. D là ngoại lệ.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch3_1026"
        },
        {
          "originalId": "1027",
          "kind": "quiz",
          "questionEn": "Absolute advantage is found by comparing different producers’",
          "questionVi": "Lợi thế tuyệt đối được tìm ra bằng cách so sánh của các nhà sản xuất khác nhau về",
          "options": [
            {
              "key": "A",
              "text": "marginal cost."
            },
            {
              "key": "B",
              "text": "output requirements per unit of input."
            },
            {
              "key": "C",
              "text": "input requirements per unit of output."
            },
            {
              "key": "D",
              "text": "production outputs."
            }
          ],
          "correct": "D",
          "status": "verified",
          "explanationEn": "The source marks production outputs as the comparison used to find absolute advantage.",
          "explanationVi": "Tài liệu đánh dấu sản lượng sản xuất là cơ sở so sánh để xác định lợi thế tuyệt đối.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch3_1027"
        },
        {
          "originalId": "1028",
          "kind": "quiz",
          "questionEn": "Alex and Mark are two woodworkers who both make tables and chairs.  In one month, Alex can make 4 tables or 20 chairs, while Mark can make 6 tables or 18 chairs.  Given this, we know that",
          "questionVi": "Alex và Mark là hai thợ mộc, cả hai đều làm bàn và ghế. Trong một tháng, Alex làm được 4 cái bàn hoặc 20 cái ghế, còn Mark làm được 6 cái bàn hoặc 18 cái ghế. Từ đó ta biết",
          "options": [
            {
              "key": "A",
              "text": "Alex has an absolute advantage in chairs"
            },
            {
              "key": "B",
              "text": "Alex has a comparative advantage in tables"
            },
            {
              "key": "C",
              "text": "Mark has an absolute advantage in chairs"
            },
            {
              "key": "D",
              "text": "Mark has a comparative advantage in chairs"
            }
          ],
          "correct": "A",
          "status": "verified",
          "explanationEn": "Alex can make 20 chairs versus Mark’s 18, so Alex has an absolute advantage in chairs.",
          "explanationVi": "Alex làm được 20 ghế so với 18 ghế của Mark, nên Alex có lợi thế tuyệt đối về ghế.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch3_1028"
        },
        {
          "originalId": "1029",
          "kind": "quiz",
          "questionEn": "Specialization and trade related to",
          "questionVi": "Chuyên môn hóa và thương mại liên quan đến",
          "options": [
            {
              "key": "A",
              "text": "absolute advantage"
            },
            {
              "key": "B",
              "text": "comparative advantage"
            },
            {
              "key": "C",
              "text": "trade off"
            },
            {
              "key": "D",
              "text": "division of the economic pie"
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Gains from specialization and trade rest on comparative advantage, not absolute advantage.",
          "explanationVi": "Lợi ích từ chuyên môn hóa và thương mại dựa trên lợi thế so sánh, không phải lợi thế tuyệt đối.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch3_1029"
        },
        {
          "originalId": "1030",
          "kind": "quiz",
          "questionEn": "Which of the following factor is related to comparative advantage ?",
          "questionVi": "Yếu tố nào sau đây liên quan đến lợi thế so sánh?",
          "options": [
            {
              "key": "A",
              "text": "output per hour"
            },
            {
              "key": "B",
              "text": "opportunity cost"
            },
            {
              "key": "C",
              "text": "efficiency"
            },
            {
              "key": "D",
              "text": "bargaining strength in international trade"
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Comparative advantage is determined by opportunity cost — who gives up less to produce the good.",
          "explanationVi": "Lợi thế so sánh được xác định bởi chi phí cơ hội — ai từ bỏ ít hơn để sản xuất hàng đó.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch3_1030"
        },
        {
          "originalId": "1031",
          "kind": "quiz",
          "questionEn": "Assume that Linda and Tom can switch between producing wheat and producing beef at a constant rate. In 20 minutes, Linda can make 1 Bushel of Wheat and 1 Pound of Beef in 12 minutes. Tom can make 1 Bushel of Wheat  in 15 minutes and 1 Pound of Beef in 10 minutes. What is Linda’s opportunity cost of producing one pound of beef?",
          "questionVi": "Giả sử Linda và Tom chuyển đổi giữa sản xuất lúa mì và thịt bò với tỷ lệ không đổi. Linda làm 1 giạ lúa mì trong 20 phút và 1 pound thịt bò trong 12 phút. Tom làm 1 giạ lúa mì trong 15 phút và 1 pound thịt bò trong 10 phút. Chi phí cơ hội của Linda khi sản xuất một pound thịt bò là bao nhiêu?",
          "options": [
            {
              "key": "A",
              "text": "3/5 bushel of wheat"
            },
            {
              "key": "B",
              "text": "6/5 bushel of wheat"
            },
            {
              "key": "C",
              "text": "4/3 bushel of wheat"
            },
            {
              "key": "D",
              "text": "5/3 bushel of wheat"
            }
          ],
          "correct": "A",
          "status": "verified",
          "explanationEn": "Linda needs 12 minutes for 1 pound of beef and 20 minutes for 1 bushel of wheat. So 1 pound of beef costs 12/20 = 3/5 bushel of wheat.",
          "explanationVi": "Linda cần 12 phút cho 1 pound bò và 20 phút cho 1 giạ lúa mì. Vậy 1 pound bò có chi phí cơ hội 12/20 = 3/5 giạ lúa mì.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch3_1031"
        },
        {
          "originalId": "1032",
          "kind": "quiz",
          "questionEn": "Assume that Linda and Tom can switch between producing wheat and producing beef at a constant rate. In 20 minutes, Linda can make 1 Bushel of Wheat and 1 Pound of Beef in 12 minutes. Tom can make 1 Bushel of Wheat  in 15 minutes and 1 Pound of Beef in 10 minutes. What is Linda’s opportunity cost of producing one bushel of wheat?",
          "questionVi": "Giả sử Linda và Tom chuyển đổi giữa sản xuất lúa mì và thịt bò với tỷ lệ không đổi. Linda làm 1 giạ lúa mì trong 20 phút và 1 pound thịt bò trong 12 phút. Tom làm 1 giạ lúa mì trong 15 phút và 1 pound thịt bò trong 10 phút. Chi phí cơ hội của Linda khi sản xuất một giạ lúa mì là bao nhiêu?",
          "options": [
            {
              "key": "A",
              "text": "3/5 pound of beef"
            },
            {
              "key": "B",
              "text": "6/5 pound of beef"
            },
            {
              "key": "C",
              "text": "4/3 pound of beef"
            },
            {
              "key": "D",
              "text": "5/3 pound of beef"
            }
          ],
          "correct": "D",
          "status": "verified",
          "explanationEn": "One bushel of wheat takes Linda 20 minutes; one pound of beef takes 12 minutes. Opportunity cost = 20/12 = 5/3 pound of beef.",
          "explanationVi": "Một giạ lúa mì mất 20 phút; một pound bò mất 12 phút. Chi phí cơ hội = 20/12 = 5/3 pound thịt bò.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch3_1032"
        },
        {
          "originalId": "1033",
          "kind": "quiz",
          "questionEn": "Assume that Linda and Tom can switch between producing wheat and producing beef at a constant rate. In 20 minutes, Linda can make 1 Bushel of Wheat and 1 Pound of Beef in 12 minutes. Tom can make 1 Bushel of Wheat  in 15 minutes and 1 Pound of Beef in 10 minutes. What is Tom’s opportunity cost of producing one bushel of wheat?",
          "questionVi": "Giả sử Linda và Tom chuyển đổi giữa sản xuất lúa mì và thịt bò với tỷ lệ không đổi. Linda làm 1 giạ lúa mì trong 20 phút và 1 pound thịt bò trong 12 phút. Tom làm 1 giạ lúa mì trong 15 phút và 1 pound thịt bò trong 10 phút. Chi phí cơ hội của Tom khi sản xuất một giạ lúa mì là bao nhiêu?",
          "options": [
            {
              "key": "A",
              "text": "2/3 pound of beef"
            },
            {
              "key": "B",
              "text": "3/4 pound of beef"
            },
            {
              "key": "C",
              "text": "5/6 pound of beef"
            },
            {
              "key": "D",
              "text": "3/2 pound of beef"
            }
          ],
          "correct": "D",
          "status": "verified",
          "explanationEn": "Tom uses 15 minutes per bushel of wheat and 10 minutes per pound of beef. Opportunity cost of 1 wheat = 15/10 = 3/2 pound of beef.",
          "explanationVi": "Tom dùng 15 phút cho 1 giạ lúa mì và 10 phút cho 1 pound bò. Chi phí cơ hội của 1 lúa mì = 15/10 = 3/2 pound thịt bò.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch3_1033"
        },
        {
          "originalId": "1034",
          "kind": "quiz",
          "questionEn": "Assume that Linda and Tom can switch between producing wheat and producing beef at a constant rate. In 20 minutes, Linda can make 1 Bushel of Wheat and 1 Pound of Beef in 12 minutes. Tom can make 1 Bushel of Wheat  in 15 minutes and 1 Pound of Beef in 10 minutes. What is Tom’s opportunity cost of producing one pound of beef ?",
          "questionVi": "Giả sử Linda và Tom chuyển đổi giữa sản xuất lúa mì và thịt bò với tỷ lệ không đổi. Linda làm 1 giạ lúa mì trong 20 phút và 1 pound thịt bò trong 12 phút. Tom làm 1 giạ lúa mì trong 15 phút và 1 pound thịt bò trong 10 phút. Chi phí cơ hội của Tom khi sản xuất một pound thịt bò là bao nhiêu?",
          "options": [
            {
              "key": "A",
              "text": "2/3 bushel of wheat"
            },
            {
              "key": "B",
              "text": "3/4 bushel of wheat"
            },
            {
              "key": "C",
              "text": "5/6 bushel of wheat"
            },
            {
              "key": "D",
              "text": "3/2 bushel of wheat"
            }
          ],
          "correct": "A",
          "status": "verified",
          "explanationEn": "Tom uses 10 minutes per pound of beef and 15 minutes per bushel of wheat. Opportunity cost of 1 beef = 10/15 = 2/3 bushel of wheat.",
          "explanationVi": "Tom dùng 10 phút cho 1 pound bò và 15 phút cho 1 giạ lúa mì. Chi phí cơ hội của 1 bò = 10/15 = 2/3 giạ lúa mì.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch3_1034"
        },
        {
          "originalId": "1035",
          "kind": "quiz",
          "questionEn": "The opportunity cost of an item is",
          "questionVi": "Chi phí cơ hội của một món hàng là",
          "options": [
            {
              "key": "A",
              "text": "the number of hours that one must work in order to buy one unit of the item"
            },
            {
              "key": "B",
              "text": "what you give up to get that item"
            },
            {
              "key": "C",
              "text": "always less than the dollar value of the item"
            },
            {
              "key": "D",
              "text": "always greater than the cost of producing the item"
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Opportunity cost is what you give up to get the item.",
          "explanationVi": "Chi phí cơ hội là thứ bạn từ bỏ để có được món hàng đó.",
          "answerSource": "yellow_highlight",
          "ocrNotes": "Source options had no a/b/c/d letters; A–D assigned by order.",
          "id": "ktvm_ch3_1035"
        },
        {
          "originalId": "1036",
          "kind": "quiz",
          "questionEn": "Suppose a gardener produces both green beans and corn in her garden.  If she must give up 14 bushels of corn to get 5 bushels of green beans, then her opportunity cost of 1 bushel of green beans is",
          "questionVi": "Giả sử một người làm vườn trồng cả đậu xanh và ngô. Nếu phải từ bỏ 14 giạ ngô để được 5 giạ đậu xanh, thì chi phí cơ hội của 1 giạ đậu xanh là",
          "options": [
            {
              "key": "A",
              "text": "0.36 bushel of corn"
            },
            {
              "key": "B",
              "text": "2.8 bushels of corn"
            },
            {
              "key": "C",
              "text": "14 bushels of corn"
            },
            {
              "key": "D",
              "text": "70 bushels of corn"
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Opportunity cost of 1 bushel of beans = 14/5 = 2.8 bushels of corn.",
          "explanationVi": "Chi phí cơ hội của 1 giạ đậu = 14/5 = 2,8 giạ ngô.",
          "answerSource": "yellow_highlight",
          "ocrNotes": "Source options had no a/b/c/d letters; A–D assigned by order.",
          "id": "ktvm_ch3_1036"
        },
        {
          "originalId": "1037",
          "kind": "quiz",
          "questionEn": "Mike and Sandy are two woodworkers who both make tables and chairs.  In one month, Mike can make 4 tables or 20 chairs, while Sandy can make 6 tables or 18 chairs.  Given this, we know that",
          "questionVi": "Mike và Sandy là hai thợ mộc, cả hai đều làm bàn và ghế. Trong một tháng, Mike làm được 4 cái bàn hoặc 20 cái ghế, Sandy làm được 6 cái bàn hoặc 18 cái ghế. Từ đó ta biết",
          "options": [
            {
              "key": "A",
              "text": "Mike has an absolute advantage in chairs"
            },
            {
              "key": "B",
              "text": "Mike has a comparative advantage in tables"
            },
            {
              "key": "C",
              "text": "Sandy has an absolute advantage in chairs"
            },
            {
              "key": "D",
              "text": "Sandy has a comparative advantage in chairs"
            }
          ],
          "correct": "A",
          "status": "verified",
          "explanationEn": "Mike’s 20 chairs exceed Sandy’s 18, so Mike has an absolute advantage in chairs.",
          "explanationVi": "20 ghế của Mike nhiều hơn 18 ghế của Sandy, nên Mike có lợi thế tuyệt đối về ghế.",
          "answerSource": "yellow_highlight",
          "ocrNotes": "Source options had no a/b/c/d letters; A–D assigned by order.",
          "id": "ktvm_ch3_1037"
        },
        {
          "originalId": "1038",
          "kind": "quiz",
          "questionEn": "If Shawn can produce donuts at a lower opportunity cost than Sue, then",
          "questionVi": "Nếu Shawn sản xuất bánh donut với chi phí cơ hội thấp hơn Sue, thì",
          "options": [
            {
              "key": "A",
              "text": "Shawn has a comparative advantage in the production of donuts"
            },
            {
              "key": "B",
              "text": "Sue has a comparative advantage in the production of donuts"
            },
            {
              "key": "C",
              "text": "Shawn should not produce donuts"
            },
            {
              "key": "D",
              "text": "Shawn is capable of producing more donuts than Sue in a given amount of time"
            }
          ],
          "correct": "A",
          "status": "verified",
          "explanationEn": "Lower opportunity cost is the definition of comparative advantage.",
          "explanationVi": "Chi phí cơ hội thấp hơn chính là định nghĩa của lợi thế so sánh.",
          "answerSource": "yellow_highlight",
          "ocrNotes": "Source options had no a/b/c/d letters; A–D assigned by order.",
          "id": "ktvm_ch3_1038"
        },
        {
          "originalId": "1039",
          "kind": "quiz",
          "questionEn": "Comparative advantage is related most closely to which of the following?",
          "questionVi": "Lợi thế so sánh liên quan chặt nhất đến yếu tố nào sau đây?",
          "options": [
            {
              "key": "A",
              "text": "output per hour"
            },
            {
              "key": "B",
              "text": "opportunity cost"
            },
            {
              "key": "C",
              "text": "efficiency"
            },
            {
              "key": "D",
              "text": "bargaining strength in international trade"
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Comparative advantage is defined by opportunity cost.",
          "explanationVi": "Lợi thế so sánh được định nghĩa theo chi phí cơ hội.",
          "answerSource": "yellow_highlight",
          "ocrNotes": "Source options had no a/b/c/d letters; A–D assigned by order.",
          "id": "ktvm_ch3_1039"
        },
        {
          "originalId": "1040",
          "kind": "quiz",
          "questionEn": "Specialization and trade are closely linked to",
          "questionVi": "Chuyên môn hóa và thương mại gắn chặt với",
          "options": [
            {
              "key": "A",
              "text": "absolute advantage"
            },
            {
              "key": "B",
              "text": "comparative advantage"
            },
            {
              "key": "C",
              "text": "gains to some traders that exactly offset losses to other traders"
            },
            {
              "key": "D",
              "text": "shrinkage of the economic pie"
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Specialization and trade follow comparative advantage and expand the economic pie; they are not a zero-sum offset of gains and losses.",
          "explanationVi": "Chuyên môn hóa và thương mại đi theo lợi thế so sánh và làm bánh kinh tế to hơn; không phải trò chơi tổng bằng không.",
          "answerSource": "yellow_highlight",
          "ocrNotes": "Source options had no a/b/c/d letters; A–D assigned by order.",
          "id": "ktvm_ch3_1040"
        }
      ]
    },
    {
      "id": "ktvm_ch4",
      "chapter": 4,
      "name": "The Market Forces of Supply and Demand",
      "nameVi": "Lực lượng thị trường của cung và cầu",
      "description": "Demand, supply, equilibrium, shortages, and surpluses.",
      "descriptionVi": "Cầu, cung, cân bằng, thiếu hụt và thặng dư.",
      "questions": [
        {
          "originalId": "Q2001",
          "kind": "quiz",
          "questionEn": "The forces that make market economies work are",
          "questionVi": "Các lực lượng làm cho nền kinh tế thị trường vận hành là",
          "options": [
            {
              "key": "A",
              "text": "price and quality."
            },
            {
              "key": "B",
              "text": "price ceiling and floor."
            },
            {
              "key": "C",
              "text": "supply and demand."
            },
            {
              "key": "D",
              "text": "taxes and policies."
            }
          ],
          "correct": "C",
          "status": "verified",
          "explanationEn": "Supply and demand are the forces that make market economies work.",
          "explanationVi": "Cung và cầu là các lực lượng làm cho nền kinh tế thị trường vận hành.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch4_q2001"
        },
        {
          "originalId": "Q2002",
          "kind": "quiz",
          "questionEn": "The quantity demanded of a good is the amount of good that buyers are",
          "questionVi": "Lượng cầu của một hàng hóa là lượng hàng mà người mua",
          "options": [
            {
              "key": "A",
              "text": "able to purchase."
            },
            {
              "key": "B",
              "text": "willing, able, and need to purchase."
            },
            {
              "key": "C",
              "text": "willing and able to purchase."
            },
            {
              "key": "D",
              "text": "willing to purchase."
            }
          ],
          "correct": "C",
          "status": "verified",
          "explanationEn": "Quantity demanded is the amount buyers are willing and able to purchase at a given price.",
          "explanationVi": "Lượng cầu là lượng người mua sẵn sàng và có khả năng mua ở một mức giá cho trước.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch4_q2002"
        },
        {
          "originalId": "Q2003",
          "kind": "quiz",
          "questionEn": "Other things equal, the law of demand states that a fail in",
          "questionVi": "Với các yếu tố khác không đổi, luật cầu phát biểu rằng một sự giảm của",
          "options": [
            {
              "key": "A",
              "text": "price causes quantity demanded to increase."
            },
            {
              "key": "B",
              "text": "price causes quantity demanded to decrease"
            },
            {
              "key": "C",
              "text": "quantity demanded causes price to increase"
            },
            {
              "key": "D",
              "text": "quantity demanded causes price to decrease"
            }
          ],
          "correct": "A",
          "status": "verified",
          "explanationEn": "The law of demand: a fall in price, other things equal, raises quantity demanded.",
          "explanationVi": "Luật cầu: giá giảm, các yếu tố khác không đổi, làm lượng cầu tăng.",
          "answerSource": "yellow_highlight",
          "ocrNotes": "Stem writes “a fail in”; option A is written “a.price” without a space.",
          "id": "ktvm_ch4_q2003"
        },
        {
          "originalId": "Q2004",
          "kind": "quiz",
          "questionEn": "A table shows the relationship between………is known as a demand schedule",
          "questionVi": "Bảng thể hiện mối quan hệ giữa………được gọi là biểu cầu",
          "options": [
            {
              "key": "A",
              "text": "quantity demanded and quantity supplied."
            },
            {
              "key": "B",
              "text": "income and quantity demanded."
            },
            {
              "key": "C",
              "text": "price and quantity demanded."
            },
            {
              "key": "D",
              "text": "price and income."
            }
          ],
          "correct": "C",
          "status": "verified",
          "explanationEn": "A demand schedule is a table of price and quantity demanded.",
          "explanationVi": "Biểu cầu là bảng thể hiện mối quan hệ giữa giá và lượng cầu.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch4_q2004"
        },
        {
          "originalId": "Q2005",
          "kind": "quiz",
          "questionEn": "The demand curve for a good is a line that shows relationship between",
          "questionVi": "Đường cầu của một hàng hóa là đường thể hiện mối quan hệ giữa",
          "options": [
            {
              "key": "A",
              "text": "price and quantity demanded."
            },
            {
              "key": "B",
              "text": "income and quantity demanded."
            },
            {
              "key": "C",
              "text": "quantity demanded and quantity supplied."
            },
            {
              "key": "D",
              "text": "price and income."
            }
          ],
          "correct": "A",
          "status": "verified",
          "explanationEn": "The demand curve graphs the relationship between price and quantity demanded.",
          "explanationVi": "Đường cầu biểu diễn mối quan hệ giữa giá và lượng cầu.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch4_q2005"
        },
        {
          "originalId": "Q2006",
          "kind": "quiz",
          "questionEn": "Which the following changes would shift the demand curve for a good or service EXCEPT ?",
          "questionVi": "Thay đổi nào sau đây sẽ dịch chuyển đường cầu của hàng hóa hoặc dịch vụ, NGOẠI TRỪ?",
          "options": [
            {
              "key": "A",
              "text": "a change in income"
            },
            {
              "key": "B",
              "text": "a change in the price of the good or service"
            },
            {
              "key": "C",
              "text": "a change in expectations about the future price of the good or service"
            },
            {
              "key": "D",
              "text": "a change in the price of a related good or service"
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "A change in the good’s own price moves along the demand curve; it does not shift the curve. That is the exception.",
          "explanationVi": "Thay đổi giá của chính hàng hóa đó chỉ di chuyển dọc đường cầu, không dịch chuyển đường cầu. Đó là ngoại lệ.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch4_q2006"
        },
        {
          "originalId": "Q2007",
          "kind": "quiz",
          "questionEn": "The law of supply states an increase in the price of a good will",
          "questionVi": "Luật cung phát biểu rằng khi giá hàng hóa tăng sẽ",
          "options": [
            {
              "key": "A",
              "text": "increase supply"
            },
            {
              "key": "B",
              "text": "decrease supply"
            },
            {
              "key": "C",
              "text": "increase quantity supplied"
            },
            {
              "key": "D",
              "text": "decrease quantity supplied"
            }
          ],
          "correct": "C",
          "status": "verified",
          "explanationEn": "A higher price raises quantity supplied (a movement along the supply curve), not supply itself.",
          "explanationVi": "Giá tăng làm lượng cung tăng (di chuyển dọc đường cung), không phải bản thân cung tăng.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch4_q2007"
        },
        {
          "originalId": "Q2008",
          "kind": "quiz",
          "questionEn": "Sum the individual supply curves horizontally to obtain",
          "questionVi": "Cộng ngang các đường cung cá nhân để có",
          "options": [
            {
              "key": "A",
              "text": "total supply"
            },
            {
              "key": "B",
              "text": "market supply"
            },
            {
              "key": "C",
              "text": "aggregate supply"
            },
            {
              "key": "D",
              "text": "total output"
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Market supply is the horizontal sum of individual supply curves.",
          "explanationVi": "Cung thị trường là tổng theo chiều ngang của các đường cung cá nhân.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch4_q2008"
        },
        {
          "originalId": "Q2009",
          "kind": "quiz",
          "questionEn": "The supply and demand curves intersect at point which is called",
          "questionVi": "Đường cung và đường cầu cắt nhau tại điểm được gọi là",
          "options": [
            {
              "key": "A",
              "text": "market harmony"
            },
            {
              "key": "B",
              "text": "coincidence"
            },
            {
              "key": "C",
              "text": "equivalence"
            },
            {
              "key": "D",
              "text": "equilibrium"
            }
          ],
          "correct": "D",
          "status": "verified",
          "explanationEn": "The intersection of supply and demand is market equilibrium.",
          "explanationVi": "Giao điểm của cung và cầu là cân bằng thị trường.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch4_q2009"
        },
        {
          "originalId": "Q2010",
          "kind": "quiz",
          "questionEn": "Suppose eggs are currently selling for $50 per dozen, but the equilibrium price of eggs is $40 per dozen.  We would expect a",
          "questionVi": "Giả sử trứng đang bán $50 một tá, nhưng giá cân bằng là $40 một tá. Ta kỳ vọng",
          "options": [
            {
              "key": "A",
              "text": "shortage to exist and the market price of eggs to increase"
            },
            {
              "key": "B",
              "text": "shortage to exist and the market price of eggs to decrease"
            },
            {
              "key": "C",
              "text": "surplus to exist and the market price of eggs to increase"
            },
            {
              "key": "D",
              "text": "surplus to exist and the market price of eggs to decrease"
            }
          ],
          "correct": "D",
          "status": "verified",
          "explanationEn": "Price above equilibrium means quantity supplied exceeds quantity demanded: a surplus. The surplus pushes the price down.",
          "explanationVi": "Giá cao hơn cân bằng làm lượng cung vượt lượng cầu: thặng dư. Thặng dư đẩy giá xuống.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch4_q2010"
        },
        {
          "originalId": "Q2011",
          "kind": "quiz",
          "questionEn": "Suppose eggs are currently selling for $30 per dozen, but the equilibrium price of eggs is $40 per dozen.  We would expect a",
          "questionVi": "Giả sử trứng đang bán $30 một tá, nhưng giá cân bằng là $40 một tá. Ta kỳ vọng",
          "options": [
            {
              "key": "A",
              "text": "shortage to exist and the market price of eggs to increase"
            },
            {
              "key": "B",
              "text": "shortage to exist and the market price of eggs to decrease"
            },
            {
              "key": "C",
              "text": "surplus to exist and the market price of eggs to increase"
            },
            {
              "key": "D",
              "text": "surplus to exist and the market price of eggs to decrease"
            }
          ],
          "correct": "A",
          "status": "verified",
          "explanationEn": "Price below equilibrium means quantity demanded exceeds quantity supplied: a shortage. The shortage pushes the price up.",
          "explanationVi": "Giá thấp hơn cân bằng làm lượng cầu vượt lượng cung: thiếu hụt. Thiếu hụt đẩy giá lên.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch4_q2011"
        }
      ]
    },
    {
      "id": "ktvm_ch5",
      "chapter": 5,
      "name": "Elasticity and its Application",
      "nameVi": "Độ co giãn và ứng dụng",
      "description": "Price elasticity of demand and supply, total revenue, income elasticity, and cross-price elasticity.",
      "descriptionVi": "Độ co giãn của cầu và cung theo giá, tổng doanh thu, độ co giãn theo thu nhập và độ co giãn chéo.",
      "questions": [
        {
          "originalId": "Q2013",
          "kind": "quiz",
          "questionEn": "Which of the following is determinant of the price elasticity of demand for a good EXCEPT?",
          "questionVi": "Yếu tố nào sau đây là nhân tố quyết định độ co giãn của cầu theo giá, NGOẠI TRỪ?",
          "options": [
            {
              "key": "A",
              "text": "the time horizon"
            },
            {
              "key": "B",
              "text": "the steepness or flatness of the supply curve for the good"
            },
            {
              "key": "C",
              "text": "the definition of the market for the good"
            },
            {
              "key": "D",
              "text": "the availability of substitutes for the good"
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Demand elasticity depends on substitutes, market definition, and time — not on how steep the supply curve is. B is the exception.",
          "explanationVi": "Độ co giãn của cầu phụ thuộc vào hàng thay thế, cách định nghĩa thị trường và thời gian — không phụ thuộc độ dốc đường cung. B là ngoại lệ.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch5_q2013"
        },
        {
          "originalId": "Q2014",
          "kind": "quiz",
          "questionEn": "The price elasticity of demand is computed",
          "questionVi": "Độ co giãn của cầu theo giá được tính",
          "options": [
            {
              "key": "A",
              "text": "percentage change in price divided by the percentage change in quantity demanded."
            },
            {
              "key": "B",
              "text": "change in quantity demanded divided by the change in the price."
            },
            {
              "key": "C",
              "text": "percentage change in quantity demanded divided by the percentage change in price."
            },
            {
              "key": "D",
              "text": "percentage change in quantity demanded divided by the percentage change in income."
            }
          ],
          "correct": "C",
          "status": "verified",
          "explanationEn": "Price elasticity of demand = % change in quantity demanded / % change in price.",
          "explanationVi": "Độ co giãn của cầu theo giá = % thay đổi lượng cầu / % thay đổi giá.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch5_q2014"
        },
        {
          "originalId": "Q2015",
          "kind": "quiz",
          "questionEn": "If the price elasticity of demand for a good is 20.0, then a 3 percent increase in price results in",
          "questionVi": "Nếu độ co giãn của cầu theo giá của một hàng hóa là 20,0 thì giá tăng 3 phần trăm sẽ làm",
          "options": [
            {
              "key": "A",
              "text": "0.2 percent decrease in the quantity demanded."
            },
            {
              "key": "B",
              "text": "3.5 percent decrease in the quantity demanded."
            },
            {
              "key": "C",
              "text": "9 percent decrease in the quantity demanded."
            },
            {
              "key": "D",
              "text": "60 percent decrease in the quantity demanded."
            }
          ],
          "correct": "D",
          "status": "verified",
          "explanationEn": "%ΔQd = elasticity × %ΔP = 20.0 × 3% = 60%. Quantity demanded falls 60 percent.",
          "explanationVi": "%ΔQd = độ co giãn × %ΔP = 20,0 × 3% = 60%. Lượng cầu giảm 60 phần trăm.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch5_q2015"
        },
        {
          "originalId": "Q2016",
          "kind": "quiz",
          "questionEn": "When quantity demanded responds slightly to changes in price, demand is said to be",
          "questionVi": "Khi lượng cầu phản ứng rất ít với thay đổi giá, cầu được gọi là",
          "options": [
            {
              "key": "A",
              "text": "elastic."
            },
            {
              "key": "B",
              "text": "inelastic."
            },
            {
              "key": "C",
              "text": "dynamic."
            },
            {
              "key": "D",
              "text": "variable."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "A small quantity response to a price change means demand is inelastic.",
          "explanationVi": "Lượng cầu phản ứng ít với giá nghĩa là cầu không co giãn.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch5_q2016"
        },
        {
          "originalId": "Q2017",
          "kind": "quiz",
          "questionEn": "If the quantity demanded of a certain good responds strongly to a change in the price of the good, then the",
          "questionVi": "Nếu lượng cầu của một hàng hóa phản ứng mạnh với thay đổi giá, thì",
          "options": [
            {
              "key": "A",
              "text": "demand for the good is said to be elastic."
            },
            {
              "key": "B",
              "text": "demand for the good is said to be inelastic."
            },
            {
              "key": "C",
              "text": "law of demand does not apply to the good."
            },
            {
              "key": "D",
              "text": "law of demand can apply to the good."
            }
          ],
          "correct": "A",
          "status": "verified",
          "explanationEn": "A strong quantity response to price means demand is elastic.",
          "explanationVi": "Lượng cầu phản ứng mạnh với giá nghĩa là cầu co giãn.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch5_q2017"
        },
        {
          "originalId": "Q2018",
          "kind": "quiz",
          "questionEn": "When the price of a good is $4, the quantity demanded is 100 units; when the price is $6, the quantity demanded is 60 units. Using the midpoint method, the price elasticity of demand is",
          "questionVi": "Khi giá là $4, lượng cầu là 100 đơn vị; khi giá là $6, lượng cầu là 60 đơn vị. Dùng phương pháp trung điểm, độ co giãn của cầu theo giá là",
          "options": [
            {
              "key": "A",
              "text": "0.25."
            },
            {
              "key": "B",
              "text": "1.25."
            },
            {
              "key": "C",
              "text": "1.66."
            },
            {
              "key": "D",
              "text": "1.9."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Midpoint: %ΔQ = (60−100)/((100+60)/2) = −40/80 = −0.5. %ΔP = (6−4)/((4+6)/2) = 2/5 = 0.4. Elasticity = 0.5/0.4 = 1.25.",
          "explanationVi": "Trung điểm: %ΔQ = (60−100)/((100+60)/2) = −40/80 = −0,5. %ΔP = (6−4)/((4+6)/2) = 2/5 = 0,4. Độ co giãn = 0,5/0,4 = 1,25.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch5_q2018"
        },
        {
          "originalId": "Q2019",
          "kind": "quiz",
          "questionEn": "A decrease in price will cause………….. when demand is elastic.",
          "questionVi": "Khi cầu co giãn, giảm giá sẽ làm…………..",
          "options": [
            {
              "key": "A",
              "text": "an increase in total revenue."
            },
            {
              "key": "B",
              "text": "a decrease in total revenue."
            },
            {
              "key": "C",
              "text": "no change in total revenue but an increase in quantity demanded."
            },
            {
              "key": "D",
              "text": "no change in total revenue but a decrease in quantity demanded."
            }
          ],
          "correct": "A",
          "status": "verified",
          "explanationEn": "If demand is elastic, a lower price raises total revenue because quantity rises by a larger percentage than the price fall.",
          "explanationVi": "Nếu cầu co giãn, giảm giá làm tổng doanh thu tăng vì lượng tăng theo tỷ lệ lớn hơn mức giảm giá.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch5_q2019"
        },
        {
          "originalId": "Q2020",
          "kind": "quiz",
          "questionEn": "Income elasticity of demand measures how",
          "questionVi": "Độ co giãn của cầu theo thu nhập đo lường",
          "options": [
            {
              "key": "A",
              "text": "the quantity supplied changes as consumer income changes."
            },
            {
              "key": "B",
              "text": "the quantity demanded changes as consumer income changes."
            },
            {
              "key": "C",
              "text": "the price of a good is affected as consumer income changes."
            },
            {
              "key": "D",
              "text": "consumer can sell good as consumer income changes ."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Income elasticity of demand measures how quantity demanded responds to consumer income.",
          "explanationVi": "Độ co giãn của cầu theo thu nhập đo cách lượng cầu phản ứng khi thu nhập người tiêu dùng thay đổi.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch5_q2020"
        },
        {
          "originalId": "2021",
          "kind": "quiz",
          "questionEn": "Which of the following could be the cross-price elasticity of demand for two goods that are complements?",
          "questionVi": "Giá trị nào sau đây có thể là độ co giãn chéo của cầu đối với hai hàng hóa bổ sung?",
          "options": [
            {
              "key": "A",
              "text": "-1.6"
            },
            {
              "key": "B",
              "text": "0.2"
            },
            {
              "key": "C",
              "text": "0.5"
            },
            {
              "key": "D",
              "text": "1.2"
            }
          ],
          "correct": "A",
          "status": "verified",
          "explanationEn": "Complements have negative cross-price elasticity: a rise in one good’s price cuts demand for the other. Only −1.6 is negative.",
          "explanationVi": "Hàng bổ sung có độ co giãn chéo âm: giá hàng này tăng làm cầu hàng kia giảm. Chỉ −1,6 là số âm.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch5_2021"
        },
        {
          "originalId": "Q2022",
          "kind": "quiz",
          "questionEn": "If a 20% change in price results in a 60% change in quantity supplied, then the price elasticity of supply is about",
          "questionVi": "Nếu giá thay đổi 20% làm lượng cung thay đổi 60%, thì độ co giãn của cung theo giá khoảng",
          "options": [
            {
              "key": "A",
              "text": "3.0, and supply is elastic."
            },
            {
              "key": "B",
              "text": "1.03, and supply is inelastic."
            },
            {
              "key": "C",
              "text": "0.25, and supply is elastic."
            },
            {
              "key": "D",
              "text": "1.75, and supply is inelastic."
            }
          ],
          "correct": "A",
          "status": "verified",
          "explanationEn": "Elasticity of supply = 60%/20% = 3.0 > 1, so supply is elastic.",
          "explanationVi": "Độ co giãn của cung = 60%/20% = 3,0 > 1, nên cung co giãn.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch5_q2022"
        }
      ]
    },
    {
      "id": "ktvm_ch6",
      "chapter": 6,
      "name": "Supply, Demand and Government Policies",
      "nameVi": "Cung, cầu và chính sách của chính phủ",
      "description": "Price ceilings, price floors, and taxes. Official playable items require a source-verified answer.",
      "descriptionVi": "Giá trần, giá sàn và thuế. Câu chơi chính thức chỉ gồm đáp án đã xác minh từ tài liệu.",
      "questions": [
        {
          "originalId": "1035",
          "kind": "quiz",
          "questionEn": "Price controls are usually enacted",
          "questionVi": "Kiểm soát giá thường được ban hành",
          "options": [
            {
              "key": "A",
              "text": "when policymakers believe that the market price of a good or service is fair to buyers or sellers.."
            },
            {
              "key": "B",
              "text": "when policymakers believe that the market price of a good or service is unfair to buyers or sellers."
            },
            {
              "key": "C",
              "text": "when policymakers detect inefficiencies in a market."
            },
            {
              "key": "D",
              "text": "when policymakers detect market failures."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Price controls are used when policymakers judge the market price unfair to buyers or sellers. The highlighted option is that belief about unfairness, not fairness or a detected inefficiency.",
          "explanationVi": "Kiểm soát giá được dùng khi nhà hoạch định chính sách cho rằng giá thị trường không công bằng với người mua hoặc người bán. Phương án được đánh dấu là niềm tin về sự không công bằng, không phải giá công bằng hay phát hiện mất hiệu quả.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch6_1035"
        },
        {
          "originalId": "1036",
          "kind": "quiz",
          "questionEn": "The price that is not allowed to rise above this level, the legal maximum is called price",
          "questionVi": "Mức giá không được phép vượt quá, tức mức tối đa theo luật, được gọi là giá",
          "options": [
            {
              "key": "A",
              "text": "floor."
            },
            {
              "key": "B",
              "text": "subsidy."
            },
            {
              "key": "C",
              "text": "support."
            },
            {
              "key": "D",
              "text": "ceiling."
            }
          ],
          "correct": "D",
          "status": "verified",
          "explanationEn": "A legal maximum price is a price ceiling: sellers may not charge above that cap. A floor is a legal minimum, not a maximum.",
          "explanationVi": "Mức giá tối đa theo luật là giá trần: người bán không được bán cao hơn mức đó. Giá sàn là mức tối thiểu theo luật, không phải mức tối đa.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch6_1036"
        },
        {
          "originalId": "1037",
          "kind": "quiz",
          "questionEn": "The price that is not allowed to fall below this level, the legal minimum is called price",
          "questionVi": "Mức giá không được phép giảm xuống dưới, tức mức tối thiểu theo luật, được gọi là giá",
          "options": [
            {
              "key": "A",
              "text": "subsidy."
            },
            {
              "key": "B",
              "text": "floor."
            },
            {
              "key": "C",
              "text": "support."
            },
            {
              "key": "D",
              "text": "ceiling."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "A legal minimum price is a price floor: the price is not allowed to fall below that level. A ceiling is a legal maximum.",
          "explanationVi": "Mức giá tối thiểu theo luật là giá sàn: giá không được giảm xuống dưới mức đó. Giá trần là mức tối đa theo luật.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch6_1037"
        },
        {
          "originalId": "1038",
          "kind": "quiz",
          "questionEn": "A price ceiling is not binding when it is set",
          "questionVi": "Giá trần không ràng buộc khi được đặt",
          "options": [
            {
              "key": "A",
              "text": "above the equilibrium price and it has no effect."
            },
            {
              "key": "B",
              "text": "above the equilibrium price and causing a surplus."
            },
            {
              "key": "C",
              "text": "below the equilibrium price and causing a shortage."
            },
            {
              "key": "D",
              "text": "below the equilibrium price and causing a surplus."
            }
          ],
          "correct": "A",
          "status": "verified",
          "explanationEn": "A ceiling set above equilibrium does not constrain the market price, so it is not binding and has no effect. A ceiling is binding only when set below equilibrium, which causes a shortage rather than a surplus.",
          "explanationVi": "Giá trần đặt trên giá cân bằng không ràng buộc giá thị trường, nên không có hiệu lực. Giá trần chỉ ràng buộc khi đặt dưới cân bằng, khi đó gây thiếu hụt chứ không phải dư thừa.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch6_1038"
        },
        {
          "originalId": "1039",
          "kind": "quiz",
          "questionEn": "When the government imposes a binding price floor , it is",
          "questionVi": "Khi chính phủ áp giá sàn ràng buộc, mức đó",
          "options": [
            {
              "key": "A",
              "text": "above the equilibrium price, causing a shortage."
            },
            {
              "key": "B",
              "text": "above the equilibrium price, causing a surplus."
            },
            {
              "key": "C",
              "text": "below the equilibrium price, causing a shortage."
            },
            {
              "key": "D",
              "text": "below the equilibrium price, causing a surplus."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "A binding price floor sits above equilibrium. At that high legal minimum, quantity supplied exceeds quantity demanded, so a surplus appears.",
          "explanationVi": "Giá sàn ràng buộc nằm trên giá cân bằng. Ở mức tối thiểu cao đó, lượng cung lớn hơn lượng cầu nên xuất hiện dư thừa.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch6_1039"
        },
        {
          "originalId": "1040",
          "kind": "quiz",
          "questionEn": "A $3.00 tax levied on the sellers of ice cream will shift the supply curve",
          "questionVi": "Thuế $3,00 đánh vào người bán kem sẽ dịch chuyển đường cung",
          "options": [
            {
              "key": "A",
              "text": "upward by exactly $3.00."
            },
            {
              "key": "B",
              "text": "upward by less than $3.00."
            },
            {
              "key": "C",
              "text": "downward by exactly $3.00."
            },
            {
              "key": "D",
              "text": "downward by less than $3.00."
            }
          ],
          "correct": "A",
          "status": "verified",
          "explanationEn": "A per-unit tax on sellers raises the cost of supplying each unit by the tax amount, so the supply curve shifts upward by exactly $3.00.",
          "explanationVi": "Thuế theo đơn vị đánh vào người bán làm tăng chi phí cung mỗi đơn vị đúng bằng số thuế, nên đường cung dịch lên đúng $3,00.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch6_1040"
        },
        {
          "originalId": "1041",
          "kind": "quiz",
          "questionEn": "A tax on the buyers of cell phone",
          "questionVi": "Thuế đánh vào người mua điện thoại di động",
          "options": [
            {
              "key": "A",
              "text": "increases the size of the cell phone market."
            },
            {
              "key": "B",
              "text": "decreases the size of the cell phone market."
            },
            {
              "key": "C",
              "text": "has no effect on the size of the cell phone market."
            },
            {
              "key": "D",
              "text": "may increase, decrease, or have no effect on the size of the cell phone market."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "A tax on buyers raises the total price buyers pay and lowers the net price sellers receive, so equilibrium quantity falls and the market shrinks.",
          "explanationVi": "Thuế đánh vào người mua làm tăng giá người mua phải trả và giảm giá ròng người bán nhận được, nên lượng cân bằng giảm và thị trường thu hẹp.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch6_1041"
        },
        {
          "originalId": "1042",
          "kind": "quiz",
          "questionEn": "When government levies a tax on the buyers, they will pay",
          "questionVi": "Khi chính phủ đánh thuế người mua, họ sẽ trả",
          "options": [
            {
              "key": "A",
              "text": "more and sellers receive more than they did before the tax."
            },
            {
              "key": "B",
              "text": "more and sellers receive less than they did before the tax."
            },
            {
              "key": "C",
              "text": "less and sellers receive more than they did before the tax."
            },
            {
              "key": "D",
              "text": "less and sellers receive less than they did before the tax."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "A tax drives a wedge between the buyer price and the seller price: buyers pay more than before, and sellers receive less than before.",
          "explanationVi": "Thuế tạo khoảng cách giữa giá người mua trả và giá người bán nhận: người mua trả nhiều hơn trước, người bán nhận ít hơn trước.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch6_1042"
        },
        {
          "originalId": "1043",
          "kind": "quiz",
          "questionEn": "If the government……………………, received price by seller will decrease.",
          "questionVi": "Nếu chính phủ……………………, giá người bán nhận được sẽ giảm.",
          "options": [
            {
              "key": "A",
              "text": "imposes a binding price floor in that market."
            },
            {
              "key": "B",
              "text": "decreases a binding price ceiling in that market."
            },
            {
              "key": "C",
              "text": "decreases a tax on the good sold in that market."
            },
            {
              "key": "D",
              "text": "increases a binding price floor in that market."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Lowering a binding ceiling forces the legal maximum down, so the price sellers receive falls further. A binding floor or a tax cut would not produce that decrease in the seller price in the same way.",
          "explanationVi": "Giảm giá trần đang ràng buộc kéo mức tối đa pháp lý xuống, nên giá người bán nhận được giảm thêm. Giá sàn ràng buộc hoặc cắt thuế không làm giảm giá người bán theo cách đó.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch6_1043"
        },
        {
          "originalId": "1044",
          "kind": "quiz",
          "questionEn": "If the government decreases a …………………………., the quantity sold in a market will decrease.",
          "questionVi": "Nếu chính phủ giảm …………………………., lượng bán trên thị trường sẽ giảm.",
          "options": [
            {
              "key": "A",
              "text": "binding price floor in that market."
            },
            {
              "key": "B",
              "text": "binding price ceiling in that market."
            },
            {
              "key": "C",
              "text": "tax on the good sold in that market."
            },
            {
              "key": "D",
              "text": "All of the above are correct."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "A binding ceiling already limits quantity below equilibrium. Decreasing that ceiling tightens the shortage, so the quantity sold falls. Cutting a tax would tend to raise quantity, not reduce it.",
          "explanationVi": "Giá trần ràng buộc đã giới hạn lượng dưới mức cân bằng. Giảm trần đó làm thiếu hụt nặng hơn, nên lượng bán giảm. Cắt thuế thường làm tăng lượng, không giảm lượng.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch6_1044"
        }
      ]
    },
    {
      "id": "ktvm_ch7",
      "chapter": 7,
      "name": "Chapter 7",
      "nameVi": "Chapter 7",
      "description": "Firms, production, and costs. Official playable items require a source-verified answer.",
      "descriptionVi": "Doanh nghiệp, sản xuất và chi phí. Câu chơi chính thức chỉ gồm đáp án đã xác minh từ tài liệu.",
      "questions": [
        {
          "originalId": "Q3001",
          "kind": "quiz",
          "questionEn": "Firms in competitive market set a goal to",
          "questionVi": "Doanh nghiệp trên thị trường cạnh tranh đặt mục tiêu",
          "options": [
            {
              "key": "A",
              "text": "maximize its total revenue."
            },
            {
              "key": "B",
              "text": "maximize its profit."
            },
            {
              "key": "C",
              "text": "minimize its explicit costs."
            },
            {
              "key": "D",
              "text": "minimize its total cost."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "In a competitive market a firm’s objective is profit, not revenue or cost minimization by itself. Profit is total revenue minus total cost.",
          "explanationVi": "Trên thị trường cạnh tranh, mục tiêu của hãng là lợi nhuận, không phải tự thân tối đa hóa doanh thu hay tối thiểu hóa chi phí. Lợi nhuận bằng tổng doanh thu trừ tổng chi phí.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch7_q3001"
        },
        {
          "originalId": "Q3002",
          "kind": "quiz",
          "questionEn": "Thu Dung Company produced and sold 500 tires. The average cost of production per tire was $50. Each tire sold for a price of $65. Thu Dung Company’s total profits are",
          "questionVi": "Công ty Thu Dung sản xuất và bán 500 lốp xe. Chi phí trung bình mỗi lốp là $50. Mỗi lốp bán giá $65. Tổng lợi nhuận của công ty là",
          "options": [
            {
              "key": "A",
              "text": "$7,500."
            },
            {
              "key": "B",
              "text": "$25,000."
            },
            {
              "key": "C",
              "text": "$32,500."
            },
            {
              "key": "D",
              "text": "$67,500."
            }
          ],
          "correct": "A",
          "status": "verified",
          "explanationEn": "Profit = (P − ATC) × Q = (65 − 50) × 500 = $7,500.",
          "explanationVi": "Lợi nhuận = (P − ATC) × Q = (65 − 50) × 500 = $7.500.",
          "answerSource": "answer_key_A3002",
          "id": "ktvm_ch7_q3002"
        },
        {
          "originalId": "Q3003",
          "kind": "quiz",
          "questionEn": "A production function shows realtionship between",
          "questionVi": "Hàm sản xuất thể hiện mối quan hệ giữa",
          "options": [
            {
              "key": "A",
              "text": "cost and profit."
            },
            {
              "key": "B",
              "text": "inputs and output."
            },
            {
              "key": "C",
              "text": "ouput and cost."
            },
            {
              "key": "D",
              "text": "output and profit."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "A production function maps how inputs are turned into output. It is not a relationship between cost and profit.",
          "explanationVi": "Hàm sản xuất mô tả cách đầu vào được chuyển thành sản lượng. Đó không phải quan hệ giữa chi phí và lợi nhuận.",
          "answerSource": "yellow_highlight",
          "ocrNotes": "Source spelling: “realtionship”, “ouput”.",
          "id": "ktvm_ch7_q3003"
        },
        {
          "originalId": "Q3004",
          "kind": "quiz",
          "questionEn": "The marginal product of labor can be caculated",
          "questionVi": "Sản phẩm biên của lao động có thể được tính",
          "options": [
            {
              "key": "A",
              "text": "profit divided by the change in labor."
            },
            {
              "key": "B",
              "text": "output divided by the change in labor."
            },
            {
              "key": "C",
              "text": "labor divided by the change in output."
            },
            {
              "key": "D",
              "text": "labor divided by the change in total cost."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Marginal product of labor is the extra output from one more unit of labor, so it is the change in output divided by the change in labor.",
          "explanationVi": "Sản phẩm biên của lao động là sản lượng thêm từ một đơn vị lao động thêm, nên bằng thay đổi sản lượng chia cho thay đổi lao động.",
          "answerSource": "yellow_highlight",
          "ocrNotes": "Source spelling: “caculated”.",
          "id": "ktvm_ch7_q3004"
        },
        {
          "originalId": "Q3005",
          "kind": "quiz",
          "questionEn": "Costs that do not change with the quantity of output produced are known as:",
          "questionVi": "Các chi phí không đổi khi sản lượng thay đổi được gọi là:",
          "options": [
            {
              "key": "A",
              "text": "marginal costs."
            },
            {
              "key": "B",
              "text": "average costs."
            },
            {
              "key": "C",
              "text": "fixed costs."
            },
            {
              "key": "D",
              "text": "explicit costs."
            }
          ],
          "correct": "C",
          "status": "verified",
          "explanationEn": "Fixed costs do not vary with output. Marginal and average costs change with quantity; explicit costs can be fixed or variable.",
          "explanationVi": "Chi phí cố định không đổi khi sản lượng thay đổi. Chi phí biên và trung bình thay đổi theo sản lượng; chi phí tường minh có thể cố định hoặc biến đổi.",
          "answerSource": "yellow_highlight",
          "ocrNotes": "Source merged “c. fixed costs.d. explicit costs.” into one run; split into C and D by order.",
          "id": "ktvm_ch7_q3005"
        },
        {
          "originalId": "3006",
          "kind": "quiz",
          "questionEn": "With firms that produces and sells cars, which the following costs would be a variable cost?",
          "questionVi": "Với doanh nghiệp sản xuất và bán ô tô, chi phí nào sau đây là chi phí biến đổi?",
          "options": [
            {
              "key": "A",
              "text": "The firm pays the $30 million each year for accounting services"
            },
            {
              "key": "B",
              "text": "The cost of the steel that is used in producing cars"
            },
            {
              "key": "C",
              "text": "The firm pays rent for office space in Chicago"
            },
            {
              "key": "D",
              "text": "All of the above are correct."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Steel used in each car varies with how many cars are made, so it is a variable cost. A yearly accounting contract and office rent do not vary with output in the same way.",
          "explanationVi": "Thép dùng cho mỗi xe thay đổi theo số xe sản xuất, nên là chi phí biến đổi. Hợp đồng kế toán hàng năm và tiền thuê văn phòng không biến đổi theo sản lượng như vậy.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch7_3006"
        },
        {
          "originalId": "Q3007",
          "kind": "quiz",
          "questionEn": "Katy’s Cookie has average variable costs of $2 and average fixed costs of $3 when it produces 100 units of output (cookies). The firm's total cost is",
          "questionVi": "Katy’s Cookie có chi phí biến đổi trung bình $2 và chi phí cố định trung bình $3 khi sản xuất 100 đơn vị (bánh). Tổng chi phí của hãng là",
          "options": [
            {
              "key": "A",
              "text": "$100."
            },
            {
              "key": "B",
              "text": "$200."
            },
            {
              "key": "C",
              "text": "$300."
            },
            {
              "key": "D",
              "text": "$500."
            }
          ],
          "correct": "D",
          "status": "verified",
          "explanationEn": "Total cost = (AVC + AFC) × Q = (2 + 3) × 100 = $500.",
          "explanationVi": "Tổng chi phí = (AVC + AFC) × Q = (2 + 3) × 100 = $500.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch7_q3007"
        },
        {
          "originalId": "Q3008",
          "kind": "quiz",
          "questionEn": "Refer to Table 13-8.  What is the average fixed cost of producing 5 units of output?",
          "questionVi": "Dựa vào Bảng 13-8. Chi phí cố định trung bình khi sản xuất 5 đơn vị sản lượng là bao nhiêu?",
          "options": [
            {
              "key": "A",
              "text": "$6"
            },
            {
              "key": "B",
              "text": "$4"
            },
            {
              "key": "C",
              "text": "$30"
            },
            {
              "key": "D",
              "text": "$54"
            }
          ],
          "correct": "A",
          "status": "verified",
          "explanationEn": "From Table 13-8, fixed cost is $30 at every output. Average fixed cost at 5 units is 30 / 5 = $6.",
          "explanationVi": "Theo Bảng 13-8, chi phí cố định là $30 ở mọi mức sản lượng. Chi phí cố định trung bình khi Q = 5 là 30 / 5 = $6.",
          "answerSource": "yellow_highlight",
          "table": {
            "caption": "Table 13-8",
            "headers": [
              "Quantity of Output",
              "Fixed Cost",
              "Variable Cost"
            ],
            "rows": [
              [
                "0",
                "$30",
                "$0"
              ],
              [
                "1",
                "$30",
                "$10"
              ],
              [
                "2",
                "$30",
                "$40"
              ],
              [
                "3",
                "$30",
                "$80"
              ],
              [
                "4",
                "$30",
                "$130"
              ],
              [
                "5",
                "$30",
                "$190"
              ],
              [
                "6",
                "$30",
                "$250"
              ]
            ]
          },
          "id": "ktvm_ch7_q3008"
        },
        {
          "originalId": "Q3009",
          "kind": "quiz",
          "questionEn": "Refer to Table 13-8.  What is the average variable cost of producing 5 units of output?",
          "questionVi": "Dựa vào Bảng 13-8. Chi phí biến đổi trung bình khi sản xuất 5 đơn vị sản lượng là bao nhiêu?",
          "options": [
            {
              "key": "A",
              "text": "$14"
            },
            {
              "key": "B",
              "text": "$15"
            },
            {
              "key": "C",
              "text": "$38"
            },
            {
              "key": "D",
              "text": "$34"
            }
          ],
          "correct": "C",
          "status": "verified",
          "explanationEn": "From Table 13-8, variable cost at 5 units is $190. Average variable cost is 190 / 5 = $38.",
          "explanationVi": "Theo Bảng 13-8, chi phí biến đổi khi Q = 5 là $190. Chi phí biến đổi trung bình là 190 / 5 = $38.",
          "answerSource": "yellow_highlight",
          "table": {
            "caption": "Table 13-8",
            "headers": [
              "Quantity of Output",
              "Fixed Cost",
              "Variable Cost"
            ],
            "rows": [
              [
                "0",
                "$30",
                "$0"
              ],
              [
                "1",
                "$30",
                "$10"
              ],
              [
                "2",
                "$30",
                "$40"
              ],
              [
                "3",
                "$30",
                "$80"
              ],
              [
                "4",
                "$30",
                "$130"
              ],
              [
                "5",
                "$30",
                "$190"
              ],
              [
                "6",
                "$30",
                "$250"
              ]
            ]
          },
          "id": "ktvm_ch7_q3009"
        },
        {
          "originalId": "3010",
          "kind": "quiz",
          "questionEn": "Refer to Table 13-8.  What is the marginal cost of producing the fifth unit of output?",
          "questionVi": "Dựa vào Bảng 13-8. Chi phí biên của đơn vị sản lượng thứ năm là bao nhiêu?",
          "options": [
            {
              "key": "A",
              "text": "$30"
            },
            {
              "key": "B",
              "text": "$40"
            },
            {
              "key": "C",
              "text": "$50"
            },
            {
              "key": "D",
              "text": "$60"
            }
          ],
          "correct": "D",
          "status": "verified",
          "explanationEn": "Marginal cost of the fifth unit is the rise in variable (or total) cost from 4 to 5 units: 190 − 130 = $60.",
          "explanationVi": "Chi phí biên của đơn vị thứ năm là mức tăng chi phí biến đổi (hoặc tổng chi phí) khi Q tăng từ 4 lên 5: 190 − 130 = $60.",
          "answerSource": "yellow_highlight",
          "table": {
            "caption": "Table 13-8",
            "headers": [
              "Quantity of Output",
              "Fixed Cost",
              "Variable Cost"
            ],
            "rows": [
              [
                "0",
                "$30",
                "$0"
              ],
              [
                "1",
                "$30",
                "$10"
              ],
              [
                "2",
                "$30",
                "$40"
              ],
              [
                "3",
                "$30",
                "$80"
              ],
              [
                "4",
                "$30",
                "$130"
              ],
              [
                "5",
                "$30",
                "$190"
              ],
              [
                "6",
                "$30",
                "$250"
              ]
            ]
          },
          "id": "ktvm_ch7_3010"
        }
      ]
    },
    {
      "id": "ktvm_ch8",
      "chapter": 8,
      "name": "Firms in Competitive Market",
      "nameVi": "Doanh nghiệp trên thị trường cạnh tranh",
      "description": "Revenue, profit maximization, shutdown, exit, and long-run entry. Official playable items require a source-verified answer.",
      "descriptionVi": "Doanh thu, tối đa hóa lợi nhuận, đóng cửa, rời ngành và vào ngành dài hạn. Câu chơi chính thức chỉ gồm đáp án đã xác minh từ tài liệu.",
      "questions": [
        {
          "originalId": "Q3011",
          "kind": "quiz",
          "questionEn": "The table represents a demand curve faced by a firm in a competitive market. For a firm operating in a competitive market, the average revenue from selling 3 units is",
          "questionVi": "Bảng thể hiện đường cầu mà một doanh nghiệp trên thị trường cạnh tranh đối mặt. Với doanh nghiệp hoạt động trên thị trường cạnh tranh, doanh thu trung bình khi bán 3 đơn vị là",
          "options": [
            {
              "key": "A",
              "text": "$15."
            },
            {
              "key": "B",
              "text": "$5."
            },
            {
              "key": "C",
              "text": "$3."
            },
            {
              "key": "D",
              "text": "$1."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Average revenue is total revenue divided by quantity. With a competitive price of $5 at every quantity, AR from selling 3 units is (5 × 3) / 3 = $5, not total revenue of $15.",
          "explanationVi": "Doanh thu trung bình là tổng doanh thu chia sản lượng. Giá cạnh tranh $5 ở mọi mức lượng, nên AR khi bán 3 đơn vị là (5 × 3) / 3 = $5, không phải tổng doanh thu $15.",
          "answerSource": "yellow_highlight",
          "table": {
            "caption": "Demand curve faced by a competitive firm",
            "headers": [
              "Price",
              "Quantity"
            ],
            "rows": [
              [
                "$5",
                "0"
              ],
              [
                "$5",
                "1"
              ],
              [
                "$5",
                "2"
              ],
              [
                "$5",
                "3"
              ],
              [
                "$5",
                "4"
              ],
              [
                "$5",
                "5"
              ]
            ]
          },
          "id": "ktvm_ch8_q3011"
        },
        {
          "originalId": "Q3012",
          "kind": "quiz",
          "questionEn": "For a firm operating in a competitive market, the marginal revenue is",
          "questionVi": "Với doanh nghiệp hoạt động trên thị trường cạnh tranh, doanh thu biên là",
          "options": [
            {
              "key": "A",
              "text": "$5."
            },
            {
              "key": "B",
              "text": "$6."
            },
            {
              "key": "C",
              "text": "$14."
            },
            {
              "key": "D",
              "text": "$11."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Marginal revenue is the change in total revenue from one more unit. In the table, TR rises by $6 with each extra unit (0→6→12→18→24), so MR = $6.",
          "explanationVi": "Doanh thu biên là thay đổi tổng doanh thu khi bán thêm một đơn vị. Trong bảng, TR tăng $6 mỗi đơn vị (0→6→12→18→24), nên MR = $6.",
          "answerSource": "yellow_highlight",
          "table": {
            "caption": "Total revenue of a competitive firm",
            "headers": [
              "Quantity",
              "Total Revenue"
            ],
            "rows": [
              [
                "0",
                "$0"
              ],
              [
                "1",
                "$6"
              ],
              [
                "2",
                "$12"
              ],
              [
                "3",
                "$18"
              ],
              [
                "4",
                "$24"
              ]
            ]
          },
          "id": "ktvm_ch8_q3012"
        },
        {
          "originalId": "Q3013",
          "kind": "quiz",
          "questionEn": "To maximize profit, firms operating in competitive markets produce output levels where marginal revenue equals",
          "questionVi": "Để tối đa hóa lợi nhuận, doanh nghiệp trên thị trường cạnh tranh sản xuất ở mức sản lượng mà doanh thu biên bằng",
          "options": [
            {
              "key": "A",
              "text": "price."
            },
            {
              "key": "B",
              "text": "average revenue."
            },
            {
              "key": "C",
              "text": "total revenue divided by output."
            },
            {
              "key": "D",
              "text": "All of the above are correct."
            }
          ],
          "correct": "D",
          "status": "verified",
          "explanationEn": "For a competitive firm, MR equals price, and price equals average revenue (TR / Q). Profit-max output is where MR equals that common value, so all three statements hold.",
          "explanationVi": "Với hãng cạnh tranh, MR bằng giá, và giá bằng doanh thu trung bình (TR / Q). Mức sản lượng tối đa hóa lợi nhuận thỏa MR bằng cùng giá trị đó, nên cả ba phát biểu đều đúng.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch8_q3013"
        },
        {
          "originalId": "Q3014",
          "kind": "quiz",
          "questionEn": "Firm will maximize profit if it produce at level output that",
          "questionVi": "Doanh nghiệp tối đa hóa lợi nhuận nếu sản xuất ở mức sản lượng mà",
          "options": [
            {
              "key": "A",
              "text": "marginal revenue equals average total cost."
            },
            {
              "key": "B",
              "text": "marginal revenue equals average variable cost."
            },
            {
              "key": "C",
              "text": "marginal revenue equals marginal cost."
            },
            {
              "key": "D",
              "text": "average revenue equals average total cost."
            }
          ],
          "correct": "C",
          "status": "verified",
          "explanationEn": "Profit is maximized where marginal revenue equals marginal cost. Equality of MR with ATC or AVC is not the profit-max rule.",
          "explanationVi": "Lợi nhuận tối đa khi doanh thu biên bằng chi phí biên. MR bằng ATC hoặc AVC không phải điều kiện tối đa hóa lợi nhuận.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch8_q3014"
        },
        {
          "originalId": "Q3015",
          "kind": "quiz",
          "questionEn": "In competitive marrket, firm will shut down if price is",
          "questionVi": "Trên thị trường cạnh tranh, doanh nghiệp sẽ đóng cửa tạm thời nếu giá",
          "options": [
            {
              "key": "A",
              "text": "less than average total cost."
            },
            {
              "key": "B",
              "text": "less than average variable cost."
            },
            {
              "key": "C",
              "text": "greater than average variable cost but less than average total cost."
            },
            {
              "key": "D",
              "text": "greater than marginal cost."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "In the short run a competitive firm shuts down if price is below average variable cost, because then it cannot cover even its variable costs. Price below ATC but above AVC means it still operates at a loss.",
          "explanationVi": "Ngắn hạn, hãng cạnh tranh đóng cửa tạm thời nếu giá thấp hơn chi phí biến đổi trung bình, vì khi đó không bù nổi chi phí biến đổi. Giá dưới ATC nhưng trên AVC thì vẫn sản xuất dù lỗ.",
          "answerSource": "yellow_highlight",
          "ocrNotes": "Source spelling: “marrket”.",
          "id": "ktvm_ch8_q3015"
        },
        {
          "originalId": "Q3016",
          "kind": "quiz",
          "questionEn": "Which of the following curves is part of competitive firm's short-run supply curve ?",
          "questionVi": "Đường nào sau đây là một phần của đường cung ngắn hạn của doanh nghiệp cạnh tranh?",
          "options": [
            {
              "key": "A",
              "text": "marginal revenue"
            },
            {
              "key": "B",
              "text": "average variable cost"
            },
            {
              "key": "C",
              "text": "average total cost"
            },
            {
              "key": "D",
              "text": "marginal cost"
            }
          ],
          "correct": "D",
          "status": "verified",
          "explanationEn": "The competitive firm’s short-run supply is its marginal-cost curve (above AVC). MR, AVC, and ATC are not that supply curve by themselves.",
          "explanationVi": "Đường cung ngắn hạn của hãng cạnh tranh là đường chi phí biên (phần trên AVC). MR, AVC và ATC tự thân không phải đường cung đó.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch8_q3016"
        },
        {
          "originalId": "Q3017",
          "kind": "quiz",
          "questionEn": "Which of these curves is the competitive firm's short-run supply curve?",
          "questionVi": "Đường nào sau đây là đường cung ngắn hạn của doanh nghiệp cạnh tranh?",
          "options": [
            {
              "key": "A",
              "text": "the average variable cost curve above marginal cost"
            },
            {
              "key": "B",
              "text": "the average total cost curve above marginal cost"
            },
            {
              "key": "C",
              "text": "the marginal cost curve above average variable cost"
            },
            {
              "key": "D",
              "text": "the average fixed cost curve"
            }
          ],
          "correct": "C",
          "status": "verified",
          "explanationEn": "Short-run supply is the marginal-cost curve above average variable cost: the firm produces where P = MC only if P ≥ AVC; otherwise it shuts down.",
          "explanationVi": "Đường cung ngắn hạn là đường chi phí biên nằm trên chi phí biến đổi trung bình: hãng sản xuất tại P = MC chỉ khi P ≥ AVC; nếu không thì đóng cửa tạm thời.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch8_q3017"
        },
        {
          "originalId": "Q3018",
          "kind": "quiz",
          "questionEn": "In a competitive marrket, firm will exit if",
          "questionVi": "Trên thị trường cạnh tranh, doanh nghiệp sẽ rời ngành nếu",
          "options": [
            {
              "key": "A",
              "text": "total revenue exceeds total cost."
            },
            {
              "key": "B",
              "text": "the price exceeds average total cost."
            },
            {
              "key": "C",
              "text": "average total cost exceeds the price."
            },
            {
              "key": "D",
              "text": "Both a and b are correct."
            }
          ],
          "correct": "C",
          "status": "verified",
          "explanationEn": "A competitive firm exits in the long run when it cannot cover total cost, i.e. when ATC exceeds price. Entry occurs when price exceeds ATC, not exit.",
          "explanationVi": "Hãng cạnh tranh rời ngành trong dài hạn khi không bù nổi tổng chi phí, tức ATC lớn hơn giá. Khi giá vượt ATC thì vào ngành, không phải rời ngành.",
          "answerSource": "yellow_highlight",
          "ocrNotes": "Source spelling: “marrket”.",
          "id": "ktvm_ch8_q3018"
        },
        {
          "originalId": "Q3019",
          "kind": "quiz",
          "questionEn": "Nikita owns a running dress store that operates in a perfectly competitive market. If running dress sell for $130 per piece and the average total cost per piece is $135 at the profit maximizing output level, then in the long run",
          "questionVi": "Nikita sở hữu cửa hàng váy chạy bộ trên thị trường cạnh tranh hoàn hảo. Nếu váy bán $130 một chiếc và chi phí toàn bộ trung bình là $135 tại mức sản lượng tối đa hóa lợi nhuận, thì trong dài hạn",
          "options": [
            {
              "key": "A",
              "text": "more firms will enter the market."
            },
            {
              "key": "B",
              "text": "some firms will exit from the market."
            },
            {
              "key": "C",
              "text": "the equilibrium price per pair of shoes will fall."
            },
            {
              "key": "D",
              "text": "average total costs will fall."
            }
          ],
          "correct": "B",
          "status": "verified",
          "explanationEn": "Price $130 is below ATC $135, so firms earn negative economic profit. In the long run some firms exit. Entry or a falling price would not follow from current losses.",
          "explanationVi": "Giá $130 thấp hơn ATC $135, nên các hãng bị lỗ kinh tế. Dài hạn một số hãng rời ngành. Lỗ hiện tại không dẫn tới vào thêm ngành hay giá giảm.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch8_q3019"
        },
        {
          "originalId": "Q3020",
          "kind": "quiz",
          "questionEn": "The process of entry and exit with firms in competitive market will end when",
          "questionVi": "Quá trình vào ngành và rời ngành của các doanh nghiệp trên thị trường cạnh tranh sẽ kết thúc khi",
          "options": [
            {
              "key": "A",
              "text": "price equals minimum marginal cost."
            },
            {
              "key": "B",
              "text": "marginal revenue equals marginal cost."
            },
            {
              "key": "C",
              "text": "economic profits are zero."
            },
            {
              "key": "D",
              "text": "accounting profits are zero."
            }
          ],
          "correct": "C",
          "status": "verified",
          "explanationEn": "Entry and exit stop when economic profit is zero (P = minimum ATC). Accounting profit can still be positive because it omits opportunity cost. MR = MC is the output rule, not the long-run industry equilibrium condition.",
          "explanationVi": "Vào ngành và rời ngành dừng khi lợi nhuận kinh tế bằng không (P = ATC tối thiểu). Lợi nhuận kế toán vẫn có thể dương vì không tính chi phí cơ hội. MR = MC là quy tắc sản lượng, không phải điều kiện cân bằng dài hạn của ngành.",
          "answerSource": "yellow_highlight",
          "id": "ktvm_ch8_q3020"
        }
      ]
    }
  ]
};
