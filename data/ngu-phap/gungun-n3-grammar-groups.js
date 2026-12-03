/* GUNGUN N3 – 157 mục ngữ pháp, phân nhóm theo cấu trúc và ý nghĩa.
 * UTF-8 | Dữ liệu để làm flashcard/trắc nghiệm (không chứa bộ câu hỏi).
 *
 * Node/CommonJS: const data = require('./gungun-n3-grammar-groups.js');
 * Browser: <script src="gungun-n3-grammar-groups.js"></script>, dùng GUNGUN_N3_GRAMMAR.
 * React Native/Metro: import data from './gungun-n3-grammar-groups';
 *
 * data.grammar: 157 mục, mỗi mục có ID duy nhất, nghĩa, cách nối thể và nhóm.
 * data.structureGroups: các họ cấu trúc, một mục có thể ở nhiều nhóm.
 * data.meaningGroups: các nhóm nghĩa chính, mỗi mục thuộc đúng một nhóm.
 * data.structureUngroupedIds: các mục không có họ hình thức rõ ràng.
 * variants: biến thể có phân biệt nghĩa/cách nối; KHÔNG tính thành mục mới.
 * chapter/lesson/order/lessonStartPage: theo mục lục PDF.
 * Gợi ý tạo trắc nghiệm: lấy grammarIds của nhóm để chọn đáp án gần nhau.
 * Không dùng 2 mục chỉ khác số nghĩa (1)/(2) làm 2 lựa chọn chữ giống hệt nhau;
 * lúc đó hãy kiểm tra nghĩa hoặc tạo câu theo ngữ cảnh.
 * Vる = thể từ điển, Vた = thể た, Vて = thể て, Vない = phủ định,
 * Vます bỏ ます = gốc masu, Aい = tính từ đuôi い, Aな = tính từ đuôi な,
 * N = danh từ; thể thường = 普通形.
 */
const GUNGUN_N3_GRAMMAR = {
  "schemaVersion": "1.0.0",
  "level": "JLPT N3",
  "source": "Gungun Joutatsu N3 – Ngữ pháp (Dung Mori), 208 trang",
  "total": 157,
  "chapterCount": 9,
  "lessonCount": 26,
  "countingRule": "157 mục đánh số; nhiều biến thể và nghĩa có thể cùng 1 mục. Nhóm nghĩa chính không lặp; nhóm cấu trúc có thể giao nhau.",
  "grammar": [
    {
      "id": "N3-C01-B01-01",
      "chapter": 1,
      "lesson": 1,
      "order": 1,
      "lessonStartPage": 1,
      "pattern": "～ば～ほど",
      "meaning": "Càng… càng…",
      "connection": "Vば + Vるほど; Aいければ + Aいほど; Aな/Nなら + Aな/Nほど",
      "meaningGroupId": "M15",
      "structureGroupIds": [
        "S10"
      ]
    },
    {
      "id": "N3-C01-B01-02",
      "chapter": 1,
      "lesson": 1,
      "order": 2,
      "lessonStartPage": 1,
      "pattern": "～ようなら／～ようであれば",
      "meaning": "Nếu như tình hình là…",
      "connection": "V/Aい thể thường + ようなら／ようであれば; Aな + なようなら; N + のようなら／であるようなら",
      "meaningGroupId": "M05",
      "structureGroupIds": [
        "S01"
      ]
    },
    {
      "id": "N3-C01-B01-03",
      "chapter": 1,
      "lesson": 1,
      "order": 3,
      "lessonStartPage": 1,
      "pattern": "～ように",
      "meaning": "Để đạt được kết quả mong muốn",
      "connection": "Vる／Vない + ように (thường là khả năng, trạng thái hoặc kết quả không do ý chí trực tiếp)",
      "meaningGroupId": "M01",
      "structureGroupIds": [
        "S01",
        "S37"
      ],
      "tip": "Mục đích/kết quả; không nhầm với thể ý chí + とする."
    },
    {
      "id": "N3-C01-B01-04",
      "chapter": 1,
      "lesson": 1,
      "order": 4,
      "lessonStartPage": 1,
      "pattern": "～ようにする",
      "meaning": "Cố gắng làm hoặc không làm",
      "connection": "Vる／Vない + ようにする",
      "meaningGroupId": "M02",
      "structureGroupIds": [
        "S01",
        "S37"
      ],
      "tip": "Cố gắng thực hiện; khác ことにする là tự quyết định."
    },
    {
      "id": "N3-C01-B01-05",
      "chapter": 1,
      "lesson": 1,
      "order": 5,
      "lessonStartPage": 1,
      "pattern": "～ようにしている",
      "meaning": "Duy trì việc cố gắng làm như thói quen",
      "connection": "Vる／Vない + ようにしている",
      "meaningGroupId": "M02",
      "structureGroupIds": [
        "S01",
        "S37"
      ],
      "relatedMeaningGroupIds": [
        "M24",
        "M29"
      ],
      "tip": "Duy trì thói quen, không chỉ bắt đầu cố gắng."
    },
    {
      "id": "N3-C01-B01-06",
      "chapter": 1,
      "lesson": 1,
      "order": 6,
      "lessonStartPage": 1,
      "pattern": "～ところだ",
      "meaning": "Sắp làm, đang làm hoặc vừa làm xong",
      "connection": "Vる／Vている／Vた + ところだ",
      "meaningGroupId": "M23",
      "structureGroupIds": [
        "S05",
        "S35"
      ],
      "relatedMeaningGroupIds": [
        "M26"
      ],
      "variants": [
        {
          "pattern": "Vるところだ",
          "meaning": "Sắp làm",
          "connection": "Vる + ところだ"
        },
        {
          "pattern": "Vているところだ",
          "meaning": "Đúng lúc đang làm",
          "connection": "Vている + ところだ"
        },
        {
          "pattern": "Vたところだ",
          "meaning": "Vừa làm xong",
          "connection": "Vた + ところだ"
        }
      ]
    },
    {
      "id": "N3-C01-B01-07",
      "chapter": 1,
      "lesson": 1,
      "order": 7,
      "lessonStartPage": 1,
      "pattern": "～たばかりだ",
      "meaning": "Vừa mới làm xong theo cảm nhận người nói",
      "connection": "Vた + ばかりだ",
      "meaningGroupId": "M23",
      "structureGroupIds": [
        "S09",
        "S35"
      ],
      "tip": "Vừa mới theo cảm nhận, không nhất thiết vừa xong ngay."
    },
    {
      "id": "N3-C01-B02-01",
      "chapter": 1,
      "lesson": 2,
      "order": 1,
      "lessonStartPage": 11,
      "pattern": "～って（1）",
      "meaning": "Nêu chủ đề, thay は (văn nói)",
      "connection": "N + って",
      "meaningGroupId": "M10",
      "structureGroupIds": [
        "S06"
      ]
    },
    {
      "id": "N3-C01-B02-02",
      "chapter": 1,
      "lesson": 2,
      "order": 2,
      "lessonStartPage": 11,
      "pattern": "～って（2）",
      "meaning": "Nghe nói là… (văn nói)",
      "connection": "Mệnh đề thể thường + って; N/Aな + だって",
      "meaningGroupId": "M18",
      "structureGroupIds": [
        "S06"
      ]
    },
    {
      "id": "N3-C01-B02-03",
      "chapter": 1,
      "lesson": 2,
      "order": 3,
      "lessonStartPage": 11,
      "pattern": "～って（3）",
      "meaning": "Thay と trong trích dẫn",
      "connection": "Mệnh đề thể thường + って + 言う／思う…",
      "meaningGroupId": "M18",
      "structureGroupIds": [
        "S06"
      ]
    },
    {
      "id": "N3-C01-B02-04",
      "chapter": 1,
      "lesson": 2,
      "order": 4,
      "lessonStartPage": 11,
      "pattern": "～って（4）／～という",
      "meaning": "Có tên gọi là…",
      "connection": "N1 + って／という + N2",
      "meaningGroupId": "M19",
      "structureGroupIds": [
        "S06",
        "S07"
      ]
    },
    {
      "id": "N3-C01-B02-05",
      "chapter": 1,
      "lesson": 2,
      "order": 5,
      "lessonStartPage": 11,
      "pattern": "～らしい",
      "meaning": "Ra dáng, đúng đặc trưng của…",
      "connection": "N + らしい",
      "meaningGroupId": "M30",
      "structureGroupIds": [],
      "tip": "Ở mục này là N + らしい, nghĩa đặc trưng; không phải nghĩa nghe nói."
    },
    {
      "id": "N3-C01-B02-06",
      "chapter": 1,
      "lesson": 2,
      "order": 6,
      "lessonStartPage": 11,
      "pattern": "～を中心に",
      "meaning": "Lấy… làm trọng tâm",
      "connection": "N + を中心に／を中心として",
      "meaningGroupId": "M38",
      "structureGroupIds": [
        "S32"
      ]
    },
    {
      "id": "N3-C01-B03-01",
      "chapter": 1,
      "lesson": 3,
      "order": 1,
      "lessonStartPage": 19,
      "pattern": "～について",
      "meaning": "Về chủ đề…",
      "connection": "N + について",
      "meaningGroupId": "M10",
      "structureGroupIds": [
        "S31"
      ]
    },
    {
      "id": "N3-C01-B03-02",
      "chapter": 1,
      "lesson": 3,
      "order": 2,
      "lessonStartPage": 19,
      "pattern": "～において／～における",
      "meaning": "Tại, trong một địa điểm hoặc phạm vi",
      "connection": "N + において; N + における + N",
      "meaningGroupId": "M28",
      "structureGroupIds": [
        "S31"
      ]
    },
    {
      "id": "N3-C01-B03-03",
      "chapter": 1,
      "lesson": 3,
      "order": 3,
      "lessonStartPage": 19,
      "pattern": "～にとって",
      "meaning": "Đối với, xét từ góc nhìn của ai",
      "connection": "N + にとって",
      "meaningGroupId": "M11",
      "structureGroupIds": [
        "S31"
      ],
      "tip": "Đánh giá từ góc nhìn của N, không phải thái độ hướng tới N."
    },
    {
      "id": "N3-C01-B03-04",
      "chapter": 1,
      "lesson": 3,
      "order": 4,
      "lessonStartPage": 19,
      "pattern": "～に対して（1）",
      "meaning": "Đối với đối tượng của hành động, thái độ",
      "connection": "N + に対して",
      "meaningGroupId": "M11",
      "structureGroupIds": [
        "S12",
        "S31"
      ],
      "tip": "Đối tượng nhận hành động/thái độ."
    },
    {
      "id": "N3-C01-B03-05",
      "chapter": 1,
      "lesson": 3,
      "order": 5,
      "lessonStartPage": 19,
      "pattern": "～に対して（2）",
      "meaning": "Trái với, đối lập với…",
      "connection": "N + に対して; V/Aい thể thường; Aな/N + な／である + のに対して",
      "meaningGroupId": "M12",
      "structureGroupIds": [
        "S12",
        "S31"
      ]
    },
    {
      "id": "N3-C01-B03-06",
      "chapter": 1,
      "lesson": 3,
      "order": 6,
      "lessonStartPage": 19,
      "pattern": "～に従って（1）",
      "meaning": "Tuân theo chỉ dẫn, quy định",
      "connection": "N + に従って",
      "meaningGroupId": "M09",
      "structureGroupIds": [
        "S13",
        "S31"
      ],
      "tip": "Tuân theo; khác nghĩa biến đổi ở mục kế tiếp."
    },
    {
      "id": "N3-C01-B03-07",
      "chapter": 1,
      "lesson": 3,
      "order": 7,
      "lessonStartPage": 19,
      "pattern": "～に従って（2）",
      "meaning": "A thay đổi thì B thay đổi theo",
      "connection": "Vる／N + に従って",
      "meaningGroupId": "M15",
      "structureGroupIds": [
        "S13",
        "S31"
      ],
      "tip": "Hai thay đổi tiến triển cùng nhau."
    },
    {
      "id": "N3-C02-B01-01",
      "chapter": 2,
      "lesson": 1,
      "order": 1,
      "lessonStartPage": 28,
      "pattern": "～によって（1）",
      "meaning": "Bằng phương pháp, thông qua…",
      "connection": "N／Vること + によって",
      "meaningGroupId": "M09",
      "structureGroupIds": [
        "S11",
        "S31"
      ]
    },
    {
      "id": "N3-C02-B01-02",
      "chapter": 2,
      "lesson": 1,
      "order": 2,
      "lessonStartPage": 28,
      "pattern": "～によって（2）",
      "meaning": "Do nguyên nhân…",
      "connection": "N／Vること + によって",
      "meaningGroupId": "M08",
      "structureGroupIds": [
        "S11",
        "S31"
      ]
    },
    {
      "id": "N3-C02-B01-03",
      "chapter": 2,
      "lesson": 1,
      "order": 3,
      "lessonStartPage": 28,
      "pattern": "～によって（3）",
      "meaning": "Tùy thuộc vào…",
      "connection": "N + によって",
      "meaningGroupId": "M05",
      "structureGroupIds": [
        "S11",
        "S31"
      ]
    },
    {
      "id": "N3-C02-B01-04",
      "chapter": 2,
      "lesson": 1,
      "order": 4,
      "lessonStartPage": 28,
      "pattern": "～ことで",
      "meaning": "Bằng việc thực hiện hành động",
      "connection": "Vる + ことで",
      "meaningGroupId": "M09",
      "structureGroupIds": [
        "S02"
      ]
    },
    {
      "id": "N3-C02-B01-05",
      "chapter": 2,
      "lesson": 1,
      "order": 5,
      "lessonStartPage": 28,
      "pattern": "～おかげで",
      "meaning": "Nhờ có… (thường kết quả tốt)",
      "connection": "V/Aい thể thường; Aな + な／である; N + の／である + おかげで",
      "meaningGroupId": "M08",
      "structureGroupIds": [],
      "tip": "Thường kết quả thuận lợi, hàm ý biết ơn."
    },
    {
      "id": "N3-C02-B01-06",
      "chapter": 2,
      "lesson": 1,
      "order": 6,
      "lessonStartPage": 28,
      "pattern": "～せいで",
      "meaning": "Tại vì… (thường kết quả xấu)",
      "connection": "V/Aい thể thường; Aな + な／である; N + の／である + せいで",
      "meaningGroupId": "M08",
      "structureGroupIds": [],
      "tip": "Thường dẫn đến kết quả không tốt."
    },
    {
      "id": "N3-C02-B01-07",
      "chapter": 2,
      "lesson": 1,
      "order": 7,
      "lessonStartPage": 28,
      "pattern": "～ことから",
      "meaning": "Xuất phát từ sự việc, căn cứ; vì lý do…",
      "connection": "V/Aい thể thường; Aな + な／である; N + である + ことから",
      "meaningGroupId": "M08",
      "structureGroupIds": [
        "S02"
      ],
      "relatedMeaningGroupIds": [
        "M16"
      ],
      "tip": "Nêu căn cứ suy luận hoặc nguồn gốc cách gọi."
    },
    {
      "id": "N3-C02-B02-01",
      "chapter": 2,
      "lesson": 2,
      "order": 1,
      "lessonStartPage": 37,
      "pattern": "～そうにない／～そうもない／～そうにもない",
      "meaning": "Có vẻ khó xảy ra, khó thực hiện",
      "connection": "Vます bỏ ます + そうにない／そうもない／そうにもない",
      "meaningGroupId": "M17",
      "structureGroupIds": [
        "S34",
        "S38"
      ],
      "tip": "Gốc ます + そうにない, không phải Vる."
    },
    {
      "id": "N3-C02-B02-02",
      "chapter": 2,
      "lesson": 2,
      "order": 2,
      "lessonStartPage": 37,
      "pattern": "～がる",
      "meaning": "Biểu hiện cảm xúc, mong muốn của người khác",
      "connection": "Aい bỏ い; Aな bỏ な; Vたい bỏ い + がる",
      "meaningGroupId": "M37",
      "structureGroupIds": []
    },
    {
      "id": "N3-C02-B02-03",
      "chapter": 2,
      "lesson": 2,
      "order": 3,
      "lessonStartPage": 37,
      "pattern": "～始める",
      "meaning": "Bắt đầu làm",
      "connection": "Vます bỏ ます + 始める",
      "meaningGroupId": "M23",
      "structureGroupIds": [
        "S34"
      ]
    },
    {
      "id": "N3-C02-B02-04",
      "chapter": 2,
      "lesson": 2,
      "order": 4,
      "lessonStartPage": 37,
      "pattern": "～終わる",
      "meaning": "Làm xong",
      "connection": "Vます bỏ ます + 終わる",
      "meaningGroupId": "M23",
      "structureGroupIds": [
        "S34"
      ]
    },
    {
      "id": "N3-C02-B02-05",
      "chapter": 2,
      "lesson": 2,
      "order": 5,
      "lessonStartPage": 37,
      "pattern": "～続ける",
      "meaning": "Tiếp tục làm",
      "connection": "Vます bỏ ます + 続ける",
      "meaningGroupId": "M24",
      "structureGroupIds": [
        "S34"
      ]
    },
    {
      "id": "N3-C02-B02-06",
      "chapter": 2,
      "lesson": 2,
      "order": 6,
      "lessonStartPage": 37,
      "pattern": "～直す",
      "meaning": "Làm lại",
      "connection": "Vます bỏ ます + 直す",
      "meaningGroupId": "M38",
      "structureGroupIds": [
        "S34"
      ]
    },
    {
      "id": "N3-C02-B02-07",
      "chapter": 2,
      "lesson": 2,
      "order": 7,
      "lessonStartPage": 37,
      "pattern": "～として",
      "meaning": "Với tư cách, vai trò là…",
      "connection": "N + として／としての + N",
      "meaningGroupId": "M38",
      "structureGroupIds": [
        "S08"
      ]
    },
    {
      "id": "N3-C02-B03-01",
      "chapter": 2,
      "lesson": 3,
      "order": 1,
      "lessonStartPage": 45,
      "pattern": "～てもおかしくない／～ても不思議じゃない",
      "meaning": "Nếu xảy ra cũng không có gì lạ",
      "connection": "Vても; Aいくても; Aな/Nでも + おかしくない／不思議じゃない",
      "meaningGroupId": "M17",
      "structureGroupIds": [
        "S38"
      ],
      "relatedMeaningGroupIds": [
        "M06",
        "M16"
      ]
    },
    {
      "id": "N3-C02-B03-02",
      "chapter": 2,
      "lesson": 3,
      "order": 2,
      "lessonStartPage": 45,
      "pattern": "～ことか",
      "meaning": "Vô cùng, biết bao…",
      "connection": "V/Aい thể thường; Aな + な + ことか (thường đi với どんなに／どれほど)",
      "meaningGroupId": "M32",
      "structureGroupIds": [
        "S02"
      ]
    },
    {
      "id": "N3-C02-B03-03",
      "chapter": 2,
      "lesson": 3,
      "order": 3,
      "lessonStartPage": 45,
      "pattern": "～だろう",
      "meaning": "Có lẽ, chắc là…",
      "connection": "V/Aい thể thường; Aな/N bỏ だ + だろう",
      "meaningGroupId": "M16",
      "structureGroupIds": [
        "S27"
      ]
    },
    {
      "id": "N3-C02-B03-04",
      "chapter": 2,
      "lesson": 3,
      "order": 4,
      "lessonStartPage": 45,
      "pattern": "～だろうか",
      "meaning": "Liệu có… không?",
      "connection": "V/Aい thể thường; Aな/N bỏ だ + だろうか",
      "meaningGroupId": "M20",
      "structureGroupIds": [
        "S27"
      ]
    },
    {
      "id": "N3-C02-B03-05",
      "chapter": 2,
      "lesson": 3,
      "order": 5,
      "lessonStartPage": 45,
      "pattern": "～には",
      "meaning": "Để làm… thì cần…",
      "connection": "Vる + には",
      "meaningGroupId": "M01",
      "structureGroupIds": [
        "S31"
      ]
    },
    {
      "id": "N3-C02-B03-06",
      "chapter": 2,
      "lesson": 3,
      "order": 6,
      "lessonStartPage": 45,
      "pattern": "～Vると／～Vてはいけないから・ので",
      "meaning": "Vì lo điều không tốt xảy ra nên…",
      "connection": "Vる + といけないから／ので; Vて + はいけないから／ので",
      "meaningGroupId": "M01",
      "structureGroupIds": [],
      "variants": [
        {
          "pattern": "～Vるといけないから／ので",
          "meaning": "Vì lo A xảy ra nên…",
          "connection": "Vる + といけないから／ので"
        },
        {
          "pattern": "～Vてはいけないから／ので",
          "meaning": "Vì không được để A xảy ra nên…",
          "connection": "Vて + はいけないから／ので"
        }
      ]
    },
    {
      "id": "N3-C03-B01-01",
      "chapter": 3,
      "lesson": 1,
      "order": 1,
      "lessonStartPage": 52,
      "pattern": "～など／～なんか／～なんて（1）",
      "meaning": "Chẳng hạn như…",
      "connection": "N + など／なんか／なんて",
      "meaningGroupId": "M33",
      "structureGroupIds": [
        "S15"
      ]
    },
    {
      "id": "N3-C03-B01-02",
      "chapter": 3,
      "lesson": 1,
      "order": 2,
      "lessonStartPage": 52,
      "pattern": "～など／～なんか／～なんて（2）",
      "meaning": "Xem nhẹ, coi thường hoặc khiêm tốn",
      "connection": "N + など／なんか／なんて",
      "meaningGroupId": "M34",
      "structureGroupIds": [
        "S15"
      ]
    },
    {
      "id": "N3-C03-B01-03",
      "chapter": 3,
      "lesson": 1,
      "order": 3,
      "lessonStartPage": 52,
      "pattern": "～なんて",
      "meaning": "Không ngờ rằng…, thật ngạc nhiên",
      "connection": "V/Aい thể thường; Aな/N + だ／だった + なんて",
      "meaningGroupId": "M21",
      "structureGroupIds": [
        "S15"
      ]
    },
    {
      "id": "N3-C03-B01-04",
      "chapter": 3,
      "lesson": 1,
      "order": 4,
      "lessonStartPage": 52,
      "pattern": "～たらどう",
      "meaning": "Sao không thử làm…?",
      "connection": "Vた + らどう",
      "meaningGroupId": "M03",
      "structureGroupIds": [
        "S25",
        "S35"
      ]
    },
    {
      "id": "N3-C03-B01-05",
      "chapter": 3,
      "lesson": 1,
      "order": 5,
      "lessonStartPage": 52,
      "pattern": "～ことだ",
      "meaning": "Nên làm hoặc không nên làm (lời khuyên)",
      "connection": "Vる／Vない + ことだ",
      "meaningGroupId": "M03",
      "structureGroupIds": [
        "S02",
        "S37"
      ],
      "tip": "Lời khuyên của người nói, không phải nội quy."
    },
    {
      "id": "N3-C03-B01-06",
      "chapter": 3,
      "lesson": 1,
      "order": 6,
      "lessonStartPage": 52,
      "pattern": "～ことにする／～ことにした／～ことにしている",
      "meaning": "Tự quyết định làm; duy trì quyết định đó",
      "connection": "Vる／Vない + ことにする／ことにした／ことにしている",
      "meaningGroupId": "M02",
      "structureGroupIds": [
        "S02",
        "S37"
      ],
      "sourceNote": "Mục lục trang 52 ghi ことにする／ことにしている; phần giảng trang 58 tập trung ことにする／ことにした; ことにしている được nhắc lại ở trang 173.",
      "variants": [
        {
          "pattern": "～ことにする",
          "meaning": "Tự quyết định ngay lúc nói",
          "connection": "Vる／Vない + ことにする"
        },
        {
          "pattern": "～ことにした",
          "meaning": "Đã tự quyết định",
          "connection": "Vる／Vない + ことにした"
        },
        {
          "pattern": "～ことにしている",
          "meaning": "Duy trì quyết định như một thói quen",
          "connection": "Vる／Vない + ことにしている"
        }
      ]
    },
    {
      "id": "N3-C03-B02-01",
      "chapter": 3,
      "lesson": 2,
      "order": 1,
      "lessonStartPage": 60,
      "pattern": "～ということだ",
      "meaning": "Có nghĩa là… (giải thích)",
      "connection": "Mệnh đề thể thường + ということだ",
      "meaningGroupId": "M19",
      "structureGroupIds": [
        "S02",
        "S07"
      ],
      "tip": "Định nghĩa hoặc giải thích; khác nghĩa truyền tin ở C5 B3."
    },
    {
      "id": "N3-C03-B02-02",
      "chapter": 3,
      "lesson": 2,
      "order": 2,
      "lessonStartPage": 60,
      "pattern": "～という点（で）",
      "meaning": "Xét về một khía cạnh, đặc điểm",
      "connection": "Mệnh đề thể thường／N + という点（で）",
      "meaningGroupId": "M11",
      "structureGroupIds": [
        "S07"
      ],
      "relatedMeaningGroupIds": [
        "M12"
      ]
    },
    {
      "id": "N3-C03-B02-03",
      "chapter": 3,
      "lesson": 2,
      "order": 3,
      "lessonStartPage": 60,
      "pattern": "～としたら",
      "meaning": "Giả sử nếu…",
      "connection": "Mệnh đề thể thường + としたら",
      "meaningGroupId": "M05",
      "structureGroupIds": [
        "S08"
      ]
    },
    {
      "id": "N3-C03-B02-04",
      "chapter": 3,
      "lesson": 2,
      "order": 4,
      "lessonStartPage": 60,
      "pattern": "～としても",
      "meaning": "Cho dù giả sử…",
      "connection": "Mệnh đề thể thường + としても",
      "meaningGroupId": "M06",
      "structureGroupIds": [
        "S08"
      ]
    },
    {
      "id": "N3-C03-B02-05",
      "chapter": 3,
      "lesson": 2,
      "order": 5,
      "lessonStartPage": 60,
      "pattern": "～ようとする",
      "meaning": "Định làm, cố thử làm; sắp xảy ra",
      "connection": "V thể ý chí + とする",
      "meaningGroupId": "M02",
      "structureGroupIds": [
        "S01",
        "S36"
      ],
      "relatedMeaningGroupIds": [
        "M23"
      ],
      "tip": "Chia động từ sang thể ý chí: 食べようとする.",
      "variants": [
        {
          "pattern": "～ようとする",
          "meaning": "Định làm, thử làm",
          "connection": "V thể ý chí + とする"
        },
        {
          "pattern": "～ようとしている",
          "meaning": "Sắp xảy ra",
          "connection": "V thể ý chí + としている"
        }
      ]
    },
    {
      "id": "N3-C03-B02-06",
      "chapter": 3,
      "lesson": 2,
      "order": 6,
      "lessonStartPage": 60,
      "pattern": "～ようとしない",
      "meaning": "Không chịu làm, không có ý định làm",
      "connection": "V thể ý chí + としない",
      "meaningGroupId": "M02",
      "structureGroupIds": [
        "S01",
        "S36",
        "S38"
      ],
      "tip": "Diễn tả người khác không chịu thực hiện."
    },
    {
      "id": "N3-C03-B03-01",
      "chapter": 3,
      "lesson": 3,
      "order": 1,
      "lessonStartPage": 68,
      "pattern": "～のほかに",
      "meaning": "Ngoài… ra còn…",
      "connection": "N + の; V/Aい thể thường; Aな + な + ほかに",
      "meaningGroupId": "M13",
      "structureGroupIds": []
    },
    {
      "id": "N3-C03-B03-02",
      "chapter": 3,
      "lesson": 3,
      "order": 2,
      "lessonStartPage": 68,
      "pattern": "～一方で",
      "meaning": "Một mặt… mặt khác…",
      "connection": "V/Aい thể thường; Aな + な／である; N + の／である + 一方で",
      "meaningGroupId": "M12",
      "structureGroupIds": []
    },
    {
      "id": "N3-C03-B03-03",
      "chapter": 3,
      "lesson": 3,
      "order": 3,
      "lessonStartPage": 68,
      "pattern": "～だけでなく",
      "meaning": "Không chỉ… mà còn…",
      "connection": "V/Aい thể thường; Aな + な; N (+ trợ từ) + だけでなく",
      "meaningGroupId": "M13",
      "structureGroupIds": [
        "S29"
      ]
    },
    {
      "id": "N3-C03-B03-04",
      "chapter": 3,
      "lesson": 3,
      "order": 4,
      "lessonStartPage": 68,
      "pattern": "～ばかりでなく",
      "meaning": "Không chỉ… mà còn…",
      "connection": "V/Aい thể thường; Aな + な／である; N／Nである + ばかりでなく",
      "meaningGroupId": "M13",
      "structureGroupIds": [
        "S09",
        "S29"
      ]
    },
    {
      "id": "N3-C03-B03-05",
      "chapter": 3,
      "lesson": 3,
      "order": 5,
      "lessonStartPage": 68,
      "pattern": "～はずだ",
      "meaning": "Theo căn cứ thì chắc là, lẽ ra…",
      "connection": "V/Aい thể thường; Aな + な／である; N + の／である + はずだ",
      "meaningGroupId": "M16",
      "structureGroupIds": [
        "S04"
      ],
      "tip": "Suy luận từ căn cứ hoặc kỳ vọng hợp lý."
    },
    {
      "id": "N3-C03-B03-06",
      "chapter": 3,
      "lesson": 3,
      "order": 6,
      "lessonStartPage": 68,
      "pattern": "～はずがない／～わけがない",
      "meaning": "Không thể nào, không có lý nào…",
      "connection": "V/Aい thể thường; Aな + な／である; N + の／である + はずがない／わけがない",
      "meaningGroupId": "M17",
      "structureGroupIds": [
        "S03",
        "S04",
        "S38"
      ],
      "tip": "Phủ định khả năng, không nhầm わけではない (phủ định kết luận)."
    },
    {
      "id": "N3-C04-B01-01",
      "chapter": 4,
      "lesson": 1,
      "order": 1,
      "lessonStartPage": 76,
      "pattern": "～に関して",
      "meaning": "Liên quan đến… (trang trọng)",
      "connection": "N + に関して",
      "meaningGroupId": "M10",
      "structureGroupIds": [
        "S31"
      ]
    },
    {
      "id": "N3-C04-B01-02",
      "chapter": 4,
      "lesson": 1,
      "order": 2,
      "lessonStartPage": 76,
      "pattern": "～にわたって",
      "meaning": "Trải rộng khắp, kéo dài suốt phạm vi",
      "connection": "N + にわたって",
      "meaningGroupId": "M28",
      "structureGroupIds": [
        "S31"
      ]
    },
    {
      "id": "N3-C04-B01-03",
      "chapter": 4,
      "lesson": 1,
      "order": 3,
      "lessonStartPage": 76,
      "pattern": "～を通じて／～を通して（1）",
      "meaning": "Thông qua phương tiện hoặc trung gian",
      "connection": "N + を通じて／を通して",
      "meaningGroupId": "M09",
      "structureGroupIds": [
        "S14",
        "S32"
      ]
    },
    {
      "id": "N3-C04-B01-04",
      "chapter": 4,
      "lesson": 1,
      "order": 4,
      "lessonStartPage": 76,
      "pattern": "～を通じて／～を通して（2）",
      "meaning": "Trong suốt khoảng thời gian",
      "connection": "N chỉ thời gian + を通じて／を通して",
      "meaningGroupId": "M28",
      "structureGroupIds": [
        "S14",
        "S32"
      ]
    },
    {
      "id": "N3-C04-B01-05",
      "chapter": 4,
      "lesson": 1,
      "order": 5,
      "lessonStartPage": 76,
      "pattern": "～を込めて",
      "meaning": "Gửi gắm tình cảm…",
      "connection": "N + を込めて",
      "meaningGroupId": "M38",
      "structureGroupIds": [
        "S32"
      ]
    },
    {
      "id": "N3-C04-B02-01",
      "chapter": 4,
      "lesson": 2,
      "order": 1,
      "lessonStartPage": 83,
      "pattern": "～こと",
      "meaning": "Hãy, phải làm (nội quy, mệnh lệnh)",
      "connection": "Vる／Vない + こと",
      "meaningGroupId": "M04",
      "structureGroupIds": [
        "S02",
        "S37"
      ],
      "tip": "Thường dùng trong quy định, bảng nội quy."
    },
    {
      "id": "N3-C04-B02-02",
      "chapter": 4,
      "lesson": 2,
      "order": 2,
      "lessonStartPage": 83,
      "pattern": "～ことはない",
      "meaning": "Không cần phải làm",
      "connection": "Vる + ことはない",
      "meaningGroupId": "M04",
      "structureGroupIds": [
        "S02",
        "S38"
      ],
      "tip": "Không cần làm; không phải cấm làm."
    },
    {
      "id": "N3-C04-B02-03",
      "chapter": 4,
      "lesson": 2,
      "order": 3,
      "lessonStartPage": 83,
      "pattern": "～ほかない",
      "meaning": "Không còn cách nào khác ngoài…",
      "connection": "Vる + ほかない",
      "meaningGroupId": "M04",
      "structureGroupIds": [
        "S38"
      ],
      "tip": "Không có lựa chọn nào khác."
    },
    {
      "id": "N3-C04-B02-04",
      "chapter": 4,
      "lesson": 2,
      "order": 4,
      "lessonStartPage": 83,
      "pattern": "～たほうがいい",
      "meaning": "Nên làm, không nên làm",
      "connection": "Vた + ほうがいい; Vない + ほうがいい",
      "meaningGroupId": "M03",
      "structureGroupIds": [
        "S25",
        "S35"
      ],
      "variants": [
        {
          "pattern": "～たほうがいい",
          "meaning": "Nên làm",
          "connection": "Vた + ほうがいい"
        },
        {
          "pattern": "～ないほうがいい",
          "meaning": "Không nên làm",
          "connection": "Vない + ほうがいい"
        }
      ]
    },
    {
      "id": "N3-C04-B02-05",
      "chapter": 4,
      "lesson": 2,
      "order": 5,
      "lessonStartPage": 83,
      "pattern": "～べきだ",
      "meaning": "Nên làm, có nghĩa vụ phải làm",
      "connection": "Vる + べきだ; する → するべき／すべき (phủ định: Vる + べきではない)",
      "meaningGroupId": "M03",
      "structureGroupIds": []
    },
    {
      "id": "N3-C04-B03-01",
      "chapter": 4,
      "lesson": 3,
      "order": 1,
      "lessonStartPage": 90,
      "pattern": "～かける／～かけの（1）",
      "meaning": "Đang làm dở",
      "connection": "Vます bỏ ます + かける／かけの",
      "meaningGroupId": "M23",
      "structureGroupIds": [
        "S16",
        "S34"
      ]
    },
    {
      "id": "N3-C04-B03-02",
      "chapter": 4,
      "lesson": 3,
      "order": 2,
      "lessonStartPage": 90,
      "pattern": "～かける／～かけの（2）",
      "meaning": "Suýt làm, sắp xảy ra",
      "connection": "Vます bỏ ます + かける／かけの",
      "meaningGroupId": "M23",
      "structureGroupIds": [
        "S16",
        "S34"
      ]
    },
    {
      "id": "N3-C04-B03-03",
      "chapter": 4,
      "lesson": 3,
      "order": 3,
      "lessonStartPage": 90,
      "pattern": "～きる（1）",
      "meaning": "Làm hết, hoàn thành hoàn toàn",
      "connection": "Vます bỏ ます + きる",
      "meaningGroupId": "M23",
      "structureGroupIds": [
        "S17",
        "S34"
      ],
      "tip": "Hoàn thành đến hết, khác きる nghĩa cực độ."
    },
    {
      "id": "N3-C04-B03-04",
      "chapter": 4,
      "lesson": 3,
      "order": 4,
      "lessonStartPage": 90,
      "pattern": "～きる（2）",
      "meaning": "Đạt đến trạng thái cực độ",
      "connection": "Vます bỏ ます + きる",
      "meaningGroupId": "M32",
      "structureGroupIds": [
        "S17",
        "S34"
      ]
    },
    {
      "id": "N3-C04-B03-05",
      "chapter": 4,
      "lesson": 3,
      "order": 5,
      "lessonStartPage": 90,
      "pattern": "～まま",
      "meaning": "Giữ nguyên trạng thái",
      "connection": "Vた／Vない; Aい; Aな + な; N + の + まま",
      "meaningGroupId": "M24",
      "structureGroupIds": [],
      "variants": [
        {
          "pattern": "～まま",
          "meaning": "Giữ nguyên trạng thái",
          "connection": "Vた／Vない／Aい／Aな＋な／N＋の + まま"
        }
      ]
    },
    {
      "id": "N3-C04-B03-06",
      "chapter": 4,
      "lesson": 3,
      "order": 6,
      "lessonStartPage": 90,
      "pattern": "～っぱなし",
      "meaning": "Để nguyên không xử lý hoặc làm liên tục",
      "connection": "Vます bỏ ます + っぱなし",
      "meaningGroupId": "M24",
      "structureGroupIds": [
        "S34"
      ],
      "tip": "Có thể mang hàm ý bỏ mặc trạng thái.",
      "variants": [
        {
          "pattern": "～っぱなし",
          "meaning": "Để nguyên không xử lý",
          "connection": "Vます bỏ ます + っぱなし"
        },
        {
          "pattern": "～っぱなし",
          "meaning": "Làm liên tục, suốt",
          "connection": "Vます bỏ ます + っぱなし"
        }
      ]
    },
    {
      "id": "N3-C05-B01-01",
      "chapter": 5,
      "lesson": 1,
      "order": 1,
      "lessonStartPage": 98,
      "pattern": "～てからでないと／～てからでなければ",
      "meaning": "Phải làm A thì mới có thể làm B",
      "connection": "Vて + からでないと／からでなければ",
      "meaningGroupId": "M27",
      "structureGroupIds": [
        "S33"
      ],
      "tip": "A là điều kiện cần trước khi B có thể xảy ra."
    },
    {
      "id": "N3-C05-B01-02",
      "chapter": 5,
      "lesson": 1,
      "order": 2,
      "lessonStartPage": 98,
      "pattern": "～てはじめて",
      "meaning": "Chỉ sau khi làm A thì mới…",
      "connection": "Vて + はじめて",
      "meaningGroupId": "M27",
      "structureGroupIds": [
        "S33"
      ],
      "tip": "Sau trải nghiệm A mới có B."
    },
    {
      "id": "N3-C05-B01-03",
      "chapter": 5,
      "lesson": 1,
      "order": 3,
      "lessonStartPage": 98,
      "pattern": "～てもらってもいいですか",
      "meaning": "Có thể làm giúp tôi được không?",
      "connection": "Vて + もらってもいいですか",
      "meaningGroupId": "M38",
      "structureGroupIds": [
        "S25",
        "S33"
      ]
    },
    {
      "id": "N3-C05-B01-04",
      "chapter": 5,
      "lesson": 1,
      "order": 4,
      "lessonStartPage": 98,
      "pattern": "～てよかった",
      "meaning": "May mà đã làm…",
      "connection": "Vて／Vなくて + よかった",
      "meaningGroupId": "M22",
      "structureGroupIds": [
        "S25",
        "S33"
      ]
    },
    {
      "id": "N3-C05-B01-05",
      "chapter": 5,
      "lesson": 1,
      "order": 5,
      "lessonStartPage": 98,
      "pattern": "～てしかたがない／～てしょうがない",
      "meaning": "Vô cùng…, không thể kìm nén",
      "connection": "Vて; Aいくて; Aなで + しかたがない／しょうがない",
      "meaningGroupId": "M32",
      "structureGroupIds": [
        "S33"
      ]
    },
    {
      "id": "N3-C05-B02-01",
      "chapter": 5,
      "lesson": 2,
      "order": 1,
      "lessonStartPage": 105,
      "pattern": "～こともある／～ことがある",
      "meaning": "Thỉnh thoảng cũng…",
      "connection": "Vる／Vない + こともある／ことがある",
      "meaningGroupId": "M29",
      "structureGroupIds": [
        "S02",
        "S37"
      ]
    },
    {
      "id": "N3-C05-B02-02",
      "chapter": 5,
      "lesson": 2,
      "order": 2,
      "lessonStartPage": 105,
      "pattern": "～ごとに",
      "meaning": "Cứ mỗi đơn vị hoặc mỗi lần",
      "connection": "N／Vる + ごとに",
      "meaningGroupId": "M29",
      "structureGroupIds": [],
      "sourceNote": "Thứ tự theo mục lục trang 105; phần giảng trang 107–108 trình bày たびに trước ごとに."
    },
    {
      "id": "N3-C05-B02-03",
      "chapter": 5,
      "lesson": 2,
      "order": 3,
      "lessonStartPage": 105,
      "pattern": "～たびに",
      "meaning": "Mỗi khi một sự việc xảy ra",
      "connection": "Vる／Nの + たびに",
      "meaningGroupId": "M29",
      "structureGroupIds": [],
      "sourceNote": "Thứ tự theo mục lục trang 105; phần giảng trang 107–108 trình bày たびに trước ごとに.",
      "tip": "Mỗi khi sự việc lặp lại, khác đơn vị ごとに."
    },
    {
      "id": "N3-C05-B02-04",
      "chapter": 5,
      "lesson": 2,
      "order": 4,
      "lessonStartPage": 105,
      "pattern": "～最中に",
      "meaning": "Đúng lúc đang làm thì…",
      "connection": "Vている／Nの + 最中に",
      "meaningGroupId": "M26",
      "structureGroupIds": []
    },
    {
      "id": "N3-C05-B02-05",
      "chapter": 5,
      "lesson": 2,
      "order": 5,
      "lessonStartPage": 105,
      "pattern": "～ところに／～ところへ／～ところを／～ところで",
      "meaning": "Vào đúng thời điểm, giai đoạn cụ thể",
      "connection": "Vる／Vている／Vた (tùy ngữ cảnh) + ところに／へ／を／で",
      "meaningGroupId": "M26",
      "structureGroupIds": [
        "S05"
      ],
      "variants": [
        {
          "pattern": "～ところに",
          "meaning": "Đúng thời điểm một hành động xảy ra",
          "connection": "Vる／Vている／Vた + ところに"
        },
        {
          "pattern": "～ところへ",
          "meaning": "Đúng lúc có sự di chuyển đến",
          "connection": "Vる／Vている／Vた + ところへ"
        },
        {
          "pattern": "～ところを",
          "meaning": "Ngay lúc đó có tác động vào hành động",
          "connection": "Vる／Vている／Vた + ところを"
        },
        {
          "pattern": "～ところで",
          "meaning": "Tại thời điểm đạt đến một mốc",
          "connection": "Vた + ところで"
        }
      ]
    },
    {
      "id": "N3-C05-B03-01",
      "chapter": 5,
      "lesson": 3,
      "order": 1,
      "lessonStartPage": 112,
      "pattern": "～というと／～といえば／～といったら",
      "meaning": "Nói đến… thì liên tưởng đến…",
      "connection": "N + というと／といえば／といったら",
      "meaningGroupId": "M10",
      "structureGroupIds": [
        "S07"
      ]
    },
    {
      "id": "N3-C05-B03-02",
      "chapter": 5,
      "lesson": 3,
      "order": 2,
      "lessonStartPage": 112,
      "pattern": "～というより（も）",
      "meaning": "Nói chính xác hơn là…",
      "connection": "V/Aい thể thường; Aな/N (だ) + というより（も）",
      "meaningGroupId": "M19",
      "structureGroupIds": [
        "S07"
      ]
    },
    {
      "id": "N3-C05-B03-03",
      "chapter": 5,
      "lesson": 3,
      "order": 3,
      "lessonStartPage": 112,
      "pattern": "～といっても",
      "meaning": "Tuy nói là… nhưng thực tế…",
      "connection": "V/Aい thể thường; Aな/N (だ) + といっても",
      "meaningGroupId": "M06",
      "structureGroupIds": [
        "S07"
      ],
      "relatedMeaningGroupIds": [
        "M19"
      ]
    },
    {
      "id": "N3-C05-B03-04",
      "chapter": 5,
      "lesson": 3,
      "order": 4,
      "lessonStartPage": 112,
      "pattern": "～と言われている",
      "meaning": "Người ta cho rằng…",
      "connection": "Mệnh đề thể thường + と言われている",
      "meaningGroupId": "M18",
      "structureGroupIds": [
        "S07"
      ]
    },
    {
      "id": "N3-C05-B03-05",
      "chapter": 5,
      "lesson": 3,
      "order": 5,
      "lessonStartPage": 112,
      "pattern": "～ということだ／～とのことだ",
      "meaning": "Nghe nói rằng…, theo thông tin nhận được",
      "connection": "Mệnh đề thể thường + ということだ／とのことだ",
      "meaningGroupId": "M18",
      "structureGroupIds": [
        "S02",
        "S07"
      ],
      "tip": "Truyền đạt thông tin, khác ということだ nghĩa giải thích."
    },
    {
      "id": "N3-C05-B03-06",
      "chapter": 5,
      "lesson": 3,
      "order": 6,
      "lessonStartPage": 112,
      "pattern": "～とは／～というのは",
      "meaning": "Định nghĩa, giải thích một khái niệm",
      "connection": "N + とは／というのは",
      "meaningGroupId": "M19",
      "structureGroupIds": [
        "S07"
      ]
    },
    {
      "id": "N3-C06-B01-01",
      "chapter": 6,
      "lesson": 1,
      "order": 1,
      "lessonStartPage": 120,
      "pattern": "～でしかない",
      "meaning": "Chỉ đơn thuần là…",
      "connection": "N + でしかない",
      "meaningGroupId": "M34",
      "structureGroupIds": [
        "S38"
      ]
    },
    {
      "id": "N3-C06-B01-02",
      "chapter": 6,
      "lesson": 1,
      "order": 2,
      "lessonStartPage": 120,
      "pattern": "～はもちろん～も",
      "meaning": "A là đương nhiên, ngoài ra còn B",
      "connection": "N1 + はもちろん + N2 + も",
      "meaningGroupId": "M13",
      "structureGroupIds": []
    },
    {
      "id": "N3-C06-B01-03",
      "chapter": 6,
      "lesson": 1,
      "order": 3,
      "lessonStartPage": 120,
      "pattern": "～くらい／ほど～はない",
      "meaning": "Không có gì… bằng…",
      "connection": "N／V thể thường + くらい／ほど + …はない",
      "meaningGroupId": "M12",
      "structureGroupIds": [
        "S10",
        "S38"
      ]
    },
    {
      "id": "N3-C06-B01-04",
      "chapter": 6,
      "lesson": 1,
      "order": 4,
      "lessonStartPage": 120,
      "pattern": "～ほど～ない",
      "meaning": "Không… bằng…",
      "connection": "N／V thể thường + ほど + thể phủ định",
      "meaningGroupId": "M12",
      "structureGroupIds": [
        "S10",
        "S38"
      ]
    },
    {
      "id": "N3-C06-B01-05",
      "chapter": 6,
      "lesson": 1,
      "order": 5,
      "lessonStartPage": 120,
      "pattern": "～代わりに（1）",
      "meaning": "Thay vì A thì làm B",
      "connection": "Vる／Nの + 代わりに",
      "meaningGroupId": "M36",
      "structureGroupIds": [
        "S24"
      ]
    },
    {
      "id": "N3-C06-B01-06",
      "chapter": 6,
      "lesson": 1,
      "order": 6,
      "lessonStartPage": 120,
      "pattern": "～代わりに（2）",
      "meaning": "Thay cho ai đó",
      "connection": "Nの + 代わりに",
      "meaningGroupId": "M36",
      "structureGroupIds": [
        "S24"
      ]
    },
    {
      "id": "N3-C06-B02-01",
      "chapter": 6,
      "lesson": 2,
      "order": 1,
      "lessonStartPage": 128,
      "pattern": "～わりに（は）",
      "meaning": "Mặc dù… nhưng khác kỳ vọng",
      "connection": "V/Aい thể thường; Aな + な; N + の + わりに（は）",
      "meaningGroupId": "M06",
      "structureGroupIds": [
        "S24"
      ]
    },
    {
      "id": "N3-C06-B02-02",
      "chapter": 6,
      "lesson": 2,
      "order": 2,
      "lessonStartPage": 128,
      "pattern": "～わけだ",
      "meaning": "Hóa ra là, thảo nào…",
      "connection": "V/Aい thể thường; Aな + な／である; N + の／な／である + わけだ",
      "meaningGroupId": "M16",
      "structureGroupIds": [
        "S03"
      ],
      "relatedMeaningGroupIds": [
        "M19"
      ]
    },
    {
      "id": "N3-C06-B02-03",
      "chapter": 6,
      "lesson": 2,
      "order": 3,
      "lessonStartPage": 128,
      "pattern": "～わけにはいかない",
      "meaning": "Không thể làm vì trách nhiệm hoặc hoàn cảnh",
      "connection": "Vる + わけにはいかない; Vない + わけにはいかない (buộc phải làm)",
      "meaningGroupId": "M04",
      "structureGroupIds": [
        "S03",
        "S38"
      ],
      "relatedMeaningGroupIds": [
        "M17"
      ],
      "variants": [
        {
          "pattern": "～わけにはいかない",
          "meaning": "Không thể làm vì hoàn cảnh",
          "connection": "Vる + わけにはいかない"
        },
        {
          "pattern": "～ないわけにはいかない",
          "meaning": "Buộc phải làm",
          "connection": "Vない + わけにはいかない"
        }
      ]
    },
    {
      "id": "N3-C06-B02-04",
      "chapter": 6,
      "lesson": 2,
      "order": 4,
      "lessonStartPage": 128,
      "pattern": "～わけではない",
      "meaning": "Không có nghĩa là…",
      "connection": "V/Aい thể thường; Aな + な／である; N + の／な／である + わけではない",
      "meaningGroupId": "M07",
      "structureGroupIds": [
        "S03",
        "S38"
      ]
    },
    {
      "id": "N3-C06-B02-05",
      "chapter": 6,
      "lesson": 2,
      "order": 5,
      "lessonStartPage": 128,
      "pattern": "～とは限らない",
      "meaning": "Không hẳn, chưa chắc…",
      "connection": "Mệnh đề thể thường + とは限らない",
      "meaningGroupId": "M07",
      "structureGroupIds": [
        "S23",
        "S38"
      ],
      "tip": "Không chắc A đúng; không khẳng định A sai."
    },
    {
      "id": "N3-C06-B02-06",
      "chapter": 6,
      "lesson": 2,
      "order": 6,
      "lessonStartPage": 128,
      "pattern": "～に比べて",
      "meaning": "So với…",
      "connection": "N + に比べて",
      "meaningGroupId": "M12",
      "structureGroupIds": [
        "S31"
      ]
    },
    {
      "id": "N3-C06-B03-01",
      "chapter": 6,
      "lesson": 3,
      "order": 1,
      "lessonStartPage": 136,
      "pattern": "～といい／～ばいい／～たらいい（のに）",
      "meaning": "Ước gì, mong rằng…",
      "connection": "Thể điều kiện と／ば／たら + いい（のに）",
      "meaningGroupId": "M22",
      "structureGroupIds": [
        "S25"
      ],
      "sourceNote": "Mục lục trang 136 ghi ばいいのに; phần giảng trang 137 trình bày といい／ばいい／たらいい và các đuôi như な, ね, のに.",
      "tip": "Mong điều chưa thành thực tế; khác tiếc việc đã qua.",
      "variants": [
        {
          "pattern": "～といい",
          "meaning": "Mong rằng…",
          "connection": "Thể điều kiện と + いい"
        },
        {
          "pattern": "～ばいい",
          "meaning": "Ước gì…",
          "connection": "Thể ば + いい"
        },
        {
          "pattern": "～たらいい",
          "meaning": "Mong rằng…",
          "connection": "Thể たら + いい"
        }
      ]
    },
    {
      "id": "N3-C06-B03-02",
      "chapter": 6,
      "lesson": 3,
      "order": 2,
      "lessonStartPage": 136,
      "pattern": "～ばよかった（のに）",
      "meaning": "Giá mà đã làm… (tiếc nuối)",
      "connection": "Thể điều kiện ば + よかった（のに）",
      "meaningGroupId": "M22",
      "structureGroupIds": [
        "S25"
      ],
      "tip": "Tiếc nuối về quá khứ, khác てよかった."
    },
    {
      "id": "N3-C06-B03-03",
      "chapter": 6,
      "lesson": 3,
      "order": 3,
      "lessonStartPage": 136,
      "pattern": "～（で）さえ",
      "meaning": "Ngay cả, đến cả…",
      "connection": "N (+ trợ từ) + さえ／でさえ",
      "meaningGroupId": "M32",
      "structureGroupIds": [
        "S26"
      ]
    },
    {
      "id": "N3-C06-B03-04",
      "chapter": 6,
      "lesson": 3,
      "order": 4,
      "lessonStartPage": 136,
      "pattern": "～さえ～ば",
      "meaning": "Chỉ cần… thì…",
      "connection": "N + さえ + Vば／Aいければ／Aな・Nなら; Vます bỏ ます + さえすれば／しなければ; Vて + さえいれば; Aいく／Aなで + さえあれば／なければ",
      "meaningGroupId": "M05",
      "structureGroupIds": [
        "S26"
      ]
    },
    {
      "id": "N3-C06-B03-05",
      "chapter": 6,
      "lesson": 3,
      "order": 5,
      "lessonStartPage": 136,
      "pattern": "～たって／～だって",
      "meaning": "Cho dù… (văn nói)",
      "connection": "Vた + って; Aい bỏ い + くたって; Aな/N + だって",
      "meaningGroupId": "M06",
      "structureGroupIds": [
        "S06"
      ]
    },
    {
      "id": "N3-C06-B03-06",
      "chapter": 6,
      "lesson": 3,
      "order": 6,
      "lessonStartPage": 136,
      "pattern": "～に決まっている",
      "meaning": "Chắc chắn là… (niềm tin chủ quan mạnh)",
      "connection": "V/Aい thể thường; Aな/N bỏ だ + に決まっている",
      "meaningGroupId": "M16",
      "structureGroupIds": [
        "S31"
      ]
    },
    {
      "id": "N3-C07-B01-01",
      "chapter": 7,
      "lesson": 1,
      "order": 1,
      "lessonStartPage": 144,
      "pattern": "～がち",
      "meaning": "Thường hay…, thiên về xu hướng xấu",
      "connection": "Vます bỏ ます／N + がち",
      "meaningGroupId": "M29",
      "structureGroupIds": [
        "S34"
      ],
      "tip": "Xu hướng thường xảy ra; không phải mọi lúc."
    },
    {
      "id": "N3-C07-B01-02",
      "chapter": 7,
      "lesson": 1,
      "order": 2,
      "lessonStartPage": 144,
      "pattern": "～っけ",
      "meaning": "…ấy nhỉ? (nhớ lại thông tin)",
      "connection": "Thể thường (thường gặp Vた／Aな・Nだった)／thể lịch sự + っけ",
      "meaningGroupId": "M20",
      "structureGroupIds": []
    },
    {
      "id": "N3-C07-B01-03",
      "chapter": 7,
      "lesson": 1,
      "order": 3,
      "lessonStartPage": 144,
      "pattern": "～かと思った",
      "meaning": "Cứ tưởng rằng…",
      "connection": "Mệnh đề thể thường + かと思った",
      "meaningGroupId": "M21",
      "structureGroupIds": []
    },
    {
      "id": "N3-C07-B01-04",
      "chapter": 7,
      "lesson": 1,
      "order": 4,
      "lessonStartPage": 144,
      "pattern": "～じゃない／～じゃん",
      "meaning": "Chẳng phải… hay sao? (đồng tình, cảm thán)",
      "connection": "V/Aい thể thường; Aな/N bỏ だ + じゃない／じゃん",
      "meaningGroupId": "M20",
      "structureGroupIds": [],
      "relatedMeaningGroupIds": [
        "M21"
      ]
    },
    {
      "id": "N3-C07-B01-05",
      "chapter": 7,
      "lesson": 1,
      "order": 5,
      "lessonStartPage": 144,
      "pattern": "～でしょうか",
      "meaning": "Hỏi một cách lịch sự",
      "connection": "V/Aい thể thường; Aな/N bỏ だ + でしょうか; dạng kính ngữ + でしょうか",
      "meaningGroupId": "M20",
      "structureGroupIds": [
        "S27"
      ]
    },
    {
      "id": "N3-C07-B01-06",
      "chapter": 7,
      "lesson": 1,
      "order": 6,
      "lessonStartPage": 144,
      "pattern": "～のでしょうか／～んでしょうか",
      "meaning": "Hỏi lý do hoặc xác nhận suy đoán",
      "connection": "V/Aい thể thường; Aな/N + な + のでしょうか／んでしょうか",
      "meaningGroupId": "M20",
      "structureGroupIds": [
        "S27"
      ]
    },
    {
      "id": "N3-C07-B02-01",
      "chapter": 7,
      "lesson": 2,
      "order": 1,
      "lessonStartPage": 152,
      "pattern": "～たとたん",
      "meaning": "Ngay khi vừa làm xong thì…",
      "connection": "Vた + とたん（に）",
      "meaningGroupId": "M26",
      "structureGroupIds": [
        "S35"
      ],
      "tip": "Vế sau thường là việc bất ngờ, không phải ý định."
    },
    {
      "id": "N3-C07-B02-02",
      "chapter": 7,
      "lesson": 2,
      "order": 2,
      "lessonStartPage": 152,
      "pattern": "～ついでに",
      "meaning": "Nhân tiện làm A thì làm luôn B",
      "connection": "Vる／Vた／Nの + ついでに",
      "meaningGroupId": "M26",
      "structureGroupIds": []
    },
    {
      "id": "N3-C07-B02-03",
      "chapter": 7,
      "lesson": 2,
      "order": 3,
      "lessonStartPage": 152,
      "pattern": "～途中で／～途中に",
      "meaning": "Trong quá trình, trên đường…",
      "connection": "V thể thường (thường Vる)／Nの + 途中で／途中に",
      "meaningGroupId": "M26",
      "structureGroupIds": []
    },
    {
      "id": "N3-C07-B02-04",
      "chapter": 7,
      "lesson": 2,
      "order": 4,
      "lessonStartPage": 152,
      "pattern": "～から～にかけて",
      "meaning": "Từ khoảng… đến khoảng…",
      "connection": "N1 chỉ thời gian/địa điểm + から + N2 + にかけて",
      "meaningGroupId": "M28",
      "structureGroupIds": [
        "S16"
      ]
    },
    {
      "id": "N3-C07-B02-05",
      "chapter": 7,
      "lesson": 2,
      "order": 5,
      "lessonStartPage": 152,
      "pattern": "ちっとも～ない",
      "meaning": "Hoàn toàn không, không một chút nào",
      "connection": "ちっとも + thể phủ định",
      "meaningGroupId": "M32",
      "structureGroupIds": [
        "S38"
      ]
    },
    {
      "id": "N3-C07-B02-06",
      "chapter": 7,
      "lesson": 2,
      "order": 6,
      "lessonStartPage": 152,
      "pattern": "～ずにいる",
      "meaning": "Vẫn chưa làm, tiếp tục không làm",
      "connection": "Vない bỏ ない + ずにいる; する → せずにいる",
      "meaningGroupId": "M24",
      "structureGroupIds": [],
      "tip": "Bỏ ない trước ず; する đặc biệt thành せず."
    },
    {
      "id": "N3-C07-B03-01",
      "chapter": 7,
      "lesson": 3,
      "order": 1,
      "lessonStartPage": 160,
      "pattern": "～だらけ",
      "meaning": "Đầy, toàn là thứ thường không mong muốn",
      "connection": "N + だらけ",
      "meaningGroupId": "M31",
      "structureGroupIds": []
    },
    {
      "id": "N3-C07-B03-02",
      "chapter": 7,
      "lesson": 3,
      "order": 2,
      "lessonStartPage": 160,
      "pattern": "～向き",
      "meaning": "Phù hợp với đối tượng nào đó",
      "connection": "N + 向き",
      "meaningGroupId": "M35",
      "structureGroupIds": [
        "S20"
      ],
      "tip": "Tính phù hợp vốn có, khác 向け chỉ đối tượng hướng đến."
    },
    {
      "id": "N3-C07-B03-03",
      "chapter": 7,
      "lesson": 3,
      "order": 3,
      "lessonStartPage": 160,
      "pattern": "～向け",
      "meaning": "Được thiết kế, hướng tới đối tượng",
      "connection": "N + 向け",
      "meaningGroupId": "M35",
      "structureGroupIds": [
        "S20"
      ],
      "tip": "Chủ đích hướng đến đối tượng khi thiết kế, sản xuất."
    },
    {
      "id": "N3-C07-B03-04",
      "chapter": 7,
      "lesson": 3,
      "order": 4,
      "lessonStartPage": 160,
      "pattern": "～をする／～をしている",
      "meaning": "Có ngoại hình, hình dáng, biểu cảm…",
      "connection": "N chỉ đặc điểm + をしている; N chỉ đặc điểm + をした／をしている + N chỉ đối tượng",
      "meaningGroupId": "M37",
      "structureGroupIds": [
        "S32"
      ]
    },
    {
      "id": "N3-C07-B03-05",
      "chapter": 7,
      "lesson": 3,
      "order": 5,
      "lessonStartPage": 160,
      "pattern": "～か何か",
      "meaning": "Hay cái gì đó",
      "connection": "Mệnh đề thể thường／N + か何か",
      "meaningGroupId": "M33",
      "structureGroupIds": [
        "S15"
      ]
    },
    {
      "id": "N3-C07-B03-06",
      "chapter": 7,
      "lesson": 3,
      "order": 6,
      "lessonStartPage": 160,
      "pattern": "～させておく",
      "meaning": "Cứ để cho người khác làm",
      "connection": "V thể sai khiến て + おく",
      "meaningGroupId": "M24",
      "structureGroupIds": [
        "S33"
      ]
    },
    {
      "id": "N3-C08-B01-01",
      "chapter": 8,
      "lesson": 1,
      "order": 1,
      "lessonStartPage": 167,
      "pattern": "～につき（1）",
      "meaning": "Tính trên mỗi đơn vị",
      "connection": "N chỉ đơn vị + につき",
      "meaningGroupId": "M29",
      "structureGroupIds": [
        "S22",
        "S31"
      ]
    },
    {
      "id": "N3-C08-B01-02",
      "chapter": 8,
      "lesson": 1,
      "order": 2,
      "lessonStartPage": 167,
      "pattern": "～につき（2）",
      "meaning": "Vì, do… (thông báo)",
      "connection": "N + につき",
      "meaningGroupId": "M08",
      "structureGroupIds": [
        "S22",
        "S31"
      ],
      "tip": "Cách viết nguyên nhân trên thông báo, bảng hiệu."
    },
    {
      "id": "N3-C08-B01-03",
      "chapter": 8,
      "lesson": 1,
      "order": 3,
      "lessonStartPage": 167,
      "pattern": "～もの／～もん",
      "meaning": "Bởi vì… mà (văn nói)",
      "connection": "V/Aい thể thường; Aな/N + だ + もの／もん",
      "meaningGroupId": "M08",
      "structureGroupIds": [
        "S19"
      ]
    },
    {
      "id": "N3-C08-B01-04",
      "chapter": 8,
      "lesson": 1,
      "order": 4,
      "lessonStartPage": 167,
      "pattern": "～ものだから／～もので",
      "meaning": "Vì lý do là…, giải thích hoàn cảnh",
      "connection": "V/Aい thể thường; Aな/N + な + ものだから／もので",
      "meaningGroupId": "M08",
      "structureGroupIds": [
        "S19"
      ]
    },
    {
      "id": "N3-C08-B01-05",
      "chapter": 8,
      "lesson": 1,
      "order": 5,
      "lessonStartPage": 167,
      "pattern": "～をきっかけに／～がきっかけで",
      "meaning": "Từ một cơ hội, sự kiện làm bước ngoặt",
      "connection": "N + をきっかけに／がきっかけで",
      "meaningGroupId": "M08",
      "structureGroupIds": [
        "S32"
      ]
    },
    {
      "id": "N3-C08-B01-06",
      "chapter": 8,
      "lesson": 1,
      "order": 6,
      "lessonStartPage": 167,
      "pattern": "～ことになっている",
      "meaning": "Đã được quy định hoặc sắp xếp",
      "connection": "Vる／Vない + ことになっている",
      "meaningGroupId": "M04",
      "structureGroupIds": [
        "S02",
        "S37"
      ],
      "relatedMeaningGroupIds": [
        "M02"
      ],
      "tip": "Quy định hoặc lịch trình có sẵn, không phải quyết định cá nhân."
    },
    {
      "id": "N3-C08-B02-01",
      "chapter": 8,
      "lesson": 2,
      "order": 1,
      "lessonStartPage": 175,
      "pattern": "～かねる／～かねない",
      "meaning": "Khó có thể làm / Có nguy cơ xảy ra điều xấu",
      "connection": "Vます bỏ ます + かねる／かねない",
      "meaningGroupId": "M17",
      "structureGroupIds": [
        "S30",
        "S34",
        "S38"
      ],
      "relatedMeaningGroupIds": [
        "M16"
      ],
      "tip": "Hai biến thể khác nghĩa; không được coi là đáp án đồng nghĩa.",
      "variants": [
        {
          "pattern": "～かねる",
          "meaning": "Khó có thể thực hiện; từ chối lịch sự",
          "connection": "Vます bỏ ます + かねる"
        },
        {
          "pattern": "～かねない",
          "meaning": "Có nguy cơ xảy ra điều không tốt",
          "connection": "Vます bỏ ます + かねない"
        }
      ]
    },
    {
      "id": "N3-C08-B02-02",
      "chapter": 8,
      "lesson": 2,
      "order": 2,
      "lessonStartPage": 175,
      "pattern": "～がたい",
      "meaning": "Khó chấp nhận, khó tin, khó diễn tả",
      "connection": "Vます bỏ ます + がたい",
      "meaningGroupId": "M17",
      "structureGroupIds": [
        "S34"
      ]
    },
    {
      "id": "N3-C08-B02-03",
      "chapter": 8,
      "lesson": 2,
      "order": 3,
      "lessonStartPage": 175,
      "pattern": "～っこない",
      "meaning": "Tuyệt đối không thể… (văn nói)",
      "connection": "Vます bỏ ます + っこない",
      "meaningGroupId": "M17",
      "structureGroupIds": [
        "S34",
        "S38"
      ]
    },
    {
      "id": "N3-C08-B02-04",
      "chapter": 8,
      "lesson": 2,
      "order": 4,
      "lessonStartPage": 175,
      "pattern": "～っぽい（1）",
      "meaning": "Trông có vẻ giống…",
      "connection": "N／Aい bỏ い (giới hạn từ) + っぽい",
      "meaningGroupId": "M30",
      "structureGroupIds": [
        "S21"
      ],
      "tip": "Gốc tính từ い (bỏ い) hoặc N; không dùng tự do với mọi tính từ."
    },
    {
      "id": "N3-C08-B02-05",
      "chapter": 8,
      "lesson": 2,
      "order": 5,
      "lessonStartPage": 175,
      "pattern": "～っぽい（2）",
      "meaning": "Chứa nhiều, thiên về một thành phần",
      "connection": "N + っぽい",
      "meaningGroupId": "M31",
      "structureGroupIds": [
        "S21"
      ],
      "tip": "Chỉ lượng/chất chứa trong vật, không phải tính cách."
    },
    {
      "id": "N3-C08-B02-06",
      "chapter": 8,
      "lesson": 2,
      "order": 6,
      "lessonStartPage": 175,
      "pattern": "～っぽい（3）",
      "meaning": "Có tính hay…, dễ…",
      "connection": "Vます bỏ ます + っぽい",
      "meaningGroupId": "M29",
      "structureGroupIds": [
        "S21",
        "S34"
      ],
      "tip": "Đặc điểm tính cách (thường không tích cực)."
    },
    {
      "id": "N3-C08-B03-01",
      "chapter": 8,
      "lesson": 3,
      "order": 1,
      "lessonStartPage": 183,
      "pattern": "～ていく",
      "meaning": "Từ hiện tại về tương lai; hướng ra xa",
      "connection": "Vて + いく",
      "meaningGroupId": "M25",
      "structureGroupIds": [
        "S33"
      ],
      "relatedMeaningGroupIds": [
        "M15",
        "M24"
      ],
      "variants": [
        {
          "pattern": "～ていく",
          "meaning": "Tiếp diễn về tương lai",
          "connection": "Vて + いく"
        },
        {
          "pattern": "～ていく",
          "meaning": "Đi xa khỏi người nói",
          "connection": "Vて + いく"
        }
      ]
    },
    {
      "id": "N3-C08-B03-02",
      "chapter": 8,
      "lesson": 3,
      "order": 2,
      "lessonStartPage": 183,
      "pattern": "～てくる",
      "meaning": "Từ quá khứ đến hiện tại; hướng về người nói",
      "connection": "Vて + くる",
      "meaningGroupId": "M25",
      "structureGroupIds": [
        "S33"
      ],
      "relatedMeaningGroupIds": [
        "M15",
        "M24"
      ],
      "variants": [
        {
          "pattern": "～てくる",
          "meaning": "Tiếp diễn từ quá khứ đến hiện tại",
          "connection": "Vて + くる"
        },
        {
          "pattern": "～てくる",
          "meaning": "Hướng về người nói hoặc đi làm rồi quay lại",
          "connection": "Vて + くる"
        }
      ]
    },
    {
      "id": "N3-C08-B03-03",
      "chapter": 8,
      "lesson": 3,
      "order": 3,
      "lessonStartPage": 183,
      "pattern": "～とともに（1）",
      "meaning": "Cùng với ai hoặc cái gì",
      "connection": "N + とともに",
      "meaningGroupId": "M14",
      "structureGroupIds": [
        "S28"
      ]
    },
    {
      "id": "N3-C08-B03-04",
      "chapter": 8,
      "lesson": 3,
      "order": 4,
      "lessonStartPage": 183,
      "pattern": "～とともに（2）",
      "meaning": "Đồng thời, vừa A vừa B",
      "connection": "Vる／Aい／Aなである／N／Nである + とともに",
      "meaningGroupId": "M14",
      "structureGroupIds": [
        "S28"
      ],
      "relatedMeaningGroupIds": [
        "M13"
      ],
      "sourceNote": "Nghĩa và số thứ tự theo trang 187; chú thích ở trang mục lục 183 bị đảo với mục (3)."
    },
    {
      "id": "N3-C08-B03-05",
      "chapter": 8,
      "lesson": 3,
      "order": 5,
      "lessonStartPage": 183,
      "pattern": "～とともに（3）",
      "meaning": "Cùng với sự thay đổi của A thì B thay đổi",
      "connection": "Vる／N + とともに",
      "meaningGroupId": "M15",
      "structureGroupIds": [
        "S28"
      ],
      "relatedMeaningGroupIds": [
        "M14"
      ],
      "sourceNote": "Nghĩa và số thứ tự theo trang 188; chú thích ở trang mục lục 183 bị đảo với mục (2)."
    },
    {
      "id": "N3-C08-B03-06",
      "chapter": 8,
      "lesson": 3,
      "order": 6,
      "lessonStartPage": 183,
      "pattern": "～につれて",
      "meaning": "A thay đổi dần thì B thay đổi dần",
      "connection": "Vる／N + につれて",
      "meaningGroupId": "M15",
      "structureGroupIds": [
        "S31"
      ]
    },
    {
      "id": "N3-C08-B03-07",
      "chapter": 8,
      "lesson": 3,
      "order": 7,
      "lessonStartPage": 183,
      "pattern": "～も～ば～も",
      "meaning": "Cả A lẫn B đều…",
      "connection": "N1も + Vば／Aいければ／Aな・Nなら + N2も",
      "meaningGroupId": "M13",
      "structureGroupIds": []
    },
    {
      "id": "N3-C09-B01-01",
      "chapter": 9,
      "lesson": 1,
      "order": 1,
      "lessonStartPage": 193,
      "pattern": "～た上で",
      "meaning": "Sau khi thực hiện A rồi mới làm B",
      "connection": "Vた／Nの + 上で",
      "meaningGroupId": "M27",
      "structureGroupIds": [
        "S18",
        "S35"
      ],
      "relatedMeaningGroupIds": [
        "M09"
      ],
      "tip": "A là bước chuẩn bị/chỗ dựa để làm B."
    },
    {
      "id": "N3-C09-B01-02",
      "chapter": 9,
      "lesson": 1,
      "order": 2,
      "lessonStartPage": 193,
      "pattern": "～上に",
      "meaning": "Đã A rồi, hơn nữa còn B",
      "connection": "V thể thường; Aい; Aな + な／である; N + の／である + 上に",
      "meaningGroupId": "M13",
      "structureGroupIds": [
        "S18"
      ]
    },
    {
      "id": "N3-C09-B01-03",
      "chapter": 9,
      "lesson": 1,
      "order": 3,
      "lessonStartPage": 193,
      "pattern": "～ないことは（も）ない",
      "meaning": "Không phải là không… (phủ định kép)",
      "connection": "Vない／Aいくない／Aな・Nではない + ことは（も）ない",
      "meaningGroupId": "M07",
      "structureGroupIds": [
        "S02",
        "S38"
      ],
      "relatedMeaningGroupIds": [
        "M17"
      ],
      "tip": "Phủ định hai lần để thừa nhận dè dặt."
    },
    {
      "id": "N3-C09-B01-04",
      "chapter": 9,
      "lesson": 1,
      "order": 4,
      "lessonStartPage": 193,
      "pattern": "～に違いない",
      "meaning": "Chắc hẳn là… (suy luận)",
      "connection": "V/Aい thể thường; Aな/N bỏ だ hoặc + である + に違いない",
      "meaningGroupId": "M16",
      "structureGroupIds": [
        "S31",
        "S38"
      ]
    },
    {
      "id": "N3-C09-B01-05",
      "chapter": 9,
      "lesson": 1,
      "order": 5,
      "lessonStartPage": 193,
      "pattern": "～に相違ない",
      "meaning": "Chắc chắn là… (trang trọng)",
      "connection": "V/Aい thể thường; Aな/N bỏ だ hoặc + である + に相違ない",
      "meaningGroupId": "M16",
      "structureGroupIds": [
        "S31",
        "S38"
      ]
    },
    {
      "id": "N3-C09-B01-06",
      "chapter": 9,
      "lesson": 1,
      "order": 6,
      "lessonStartPage": 193,
      "pattern": "～ぬきで",
      "meaning": "Bỏ đi thành phần vốn thường có",
      "connection": "N + ぬきで",
      "meaningGroupId": "M38",
      "structureGroupIds": []
    },
    {
      "id": "N3-C09-B02-01",
      "chapter": 9,
      "lesson": 2,
      "order": 1,
      "lessonStartPage": 201,
      "pattern": "～をもとに（して）",
      "meaning": "Dựa trên tài liệu, dữ liệu hoặc kinh nghiệm",
      "connection": "N + をもとに（して）",
      "meaningGroupId": "M09",
      "structureGroupIds": [
        "S32"
      ]
    },
    {
      "id": "N3-C09-B02-02",
      "chapter": 9,
      "lesson": 2,
      "order": 2,
      "lessonStartPage": 201,
      "pattern": "～からといって",
      "meaning": "Không thể chỉ vì A mà kết luận B",
      "connection": "Mệnh đề thể thường + からといって (thường đi với ～とは限らない／わけではない)",
      "meaningGroupId": "M07",
      "structureGroupIds": [
        "S07"
      ]
    },
    {
      "id": "N3-C09-B02-03",
      "chapter": 9,
      "lesson": 2,
      "order": 3,
      "lessonStartPage": 201,
      "pattern": "～以来",
      "meaning": "Kể từ khi… cho đến nay",
      "connection": "Vて／N + 以来",
      "meaningGroupId": "M28",
      "structureGroupIds": [
        "S33"
      ]
    },
    {
      "id": "N3-C09-B02-04",
      "chapter": 9,
      "lesson": 2,
      "order": 4,
      "lessonStartPage": 201,
      "pattern": "～に限る",
      "meaning": "…là tốt nhất",
      "connection": "Vる／Vない／N + に限る",
      "meaningGroupId": "M03",
      "structureGroupIds": [
        "S23",
        "S31"
      ],
      "tip": "Bày tỏ lựa chọn tốt nhất theo đánh giá người nói."
    },
    {
      "id": "N3-C09-B02-05",
      "chapter": 9,
      "lesson": 2,
      "order": 5,
      "lessonStartPage": 201,
      "pattern": "～かのようだ／～かのように／～かのような",
      "meaning": "Cứ như thể là… (ví von)",
      "connection": "V/Aい thể thường; Aな + である; N／Nである + かのようだ／かのように／かのような",
      "meaningGroupId": "M30",
      "structureGroupIds": [
        "S01"
      ]
    },
    {
      "id": "N3-C09-B02-06",
      "chapter": 9,
      "lesson": 2,
      "order": 6,
      "lessonStartPage": 201,
      "pattern": "～くせに",
      "meaning": "Mặc dù… vậy mà… (trách móc)",
      "connection": "V/Aい thể thường; Aな + な; N + の + くせに",
      "meaningGroupId": "M06",
      "structureGroupIds": []
    }
  ],
  "structureGroups": [
    {
      "id": "S01",
      "name": "Họ よう",
      "sharedForm": "よう",
      "grammarIds": [
        "N3-C01-B01-02",
        "N3-C01-B01-03",
        "N3-C01-B01-04",
        "N3-C01-B01-05",
        "N3-C03-B02-05",
        "N3-C03-B02-06",
        "N3-C09-B02-05"
      ],
      "count": 7
    },
    {
      "id": "S02",
      "name": "Họ こと",
      "sharedForm": "こと",
      "grammarIds": [
        "N3-C02-B01-04",
        "N3-C02-B01-07",
        "N3-C02-B03-02",
        "N3-C03-B01-05",
        "N3-C03-B01-06",
        "N3-C03-B02-01",
        "N3-C04-B02-01",
        "N3-C04-B02-02",
        "N3-C05-B02-01",
        "N3-C05-B03-05",
        "N3-C08-B01-06",
        "N3-C09-B01-03"
      ],
      "count": 12
    },
    {
      "id": "S03",
      "name": "Họ わけ",
      "sharedForm": "わけ",
      "grammarIds": [
        "N3-C03-B03-06",
        "N3-C06-B02-02",
        "N3-C06-B02-03",
        "N3-C06-B02-04"
      ],
      "count": 4
    },
    {
      "id": "S04",
      "name": "Họ はず",
      "sharedForm": "はず",
      "grammarIds": [
        "N3-C03-B03-05",
        "N3-C03-B03-06"
      ],
      "count": 2
    },
    {
      "id": "S05",
      "name": "Họ ところ",
      "sharedForm": "ところ",
      "grammarIds": [
        "N3-C01-B01-06",
        "N3-C05-B02-05"
      ],
      "count": 2
    },
    {
      "id": "S06",
      "name": "Họ って",
      "sharedForm": "って",
      "grammarIds": [
        "N3-C01-B02-01",
        "N3-C01-B02-02",
        "N3-C01-B02-03",
        "N3-C01-B02-04",
        "N3-C06-B03-05"
      ],
      "count": 5
    },
    {
      "id": "S07",
      "name": "Họ という／言う",
      "sharedForm": "という",
      "grammarIds": [
        "N3-C01-B02-04",
        "N3-C03-B02-01",
        "N3-C03-B02-02",
        "N3-C05-B03-01",
        "N3-C05-B03-02",
        "N3-C05-B03-03",
        "N3-C05-B03-04",
        "N3-C05-B03-05",
        "N3-C05-B03-06",
        "N3-C09-B02-02"
      ],
      "count": 10
    },
    {
      "id": "S08",
      "name": "Họ として／としたら",
      "sharedForm": "とし",
      "grammarIds": [
        "N3-C02-B02-07",
        "N3-C03-B02-03",
        "N3-C03-B02-04"
      ],
      "count": 3
    },
    {
      "id": "S09",
      "name": "Họ ばかり",
      "sharedForm": "ばかり",
      "grammarIds": [
        "N3-C01-B01-07",
        "N3-C03-B03-04"
      ],
      "count": 2
    },
    {
      "id": "S10",
      "name": "Họ ほど",
      "sharedForm": "ほど",
      "grammarIds": [
        "N3-C01-B01-01",
        "N3-C06-B01-03",
        "N3-C06-B01-04"
      ],
      "count": 3
    },
    {
      "id": "S11",
      "name": "Họ によって",
      "sharedForm": "によって",
      "grammarIds": [
        "N3-C02-B01-01",
        "N3-C02-B01-02",
        "N3-C02-B01-03"
      ],
      "count": 3
    },
    {
      "id": "S12",
      "name": "Họ に対して",
      "sharedForm": "に対して",
      "grammarIds": [
        "N3-C01-B03-04",
        "N3-C01-B03-05"
      ],
      "count": 2
    },
    {
      "id": "S13",
      "name": "Họ に従って",
      "sharedForm": "に従って",
      "grammarIds": [
        "N3-C01-B03-06",
        "N3-C01-B03-07"
      ],
      "count": 2
    },
    {
      "id": "S14",
      "name": "Họ を通じて／を通して",
      "sharedForm": "通",
      "grammarIds": [
        "N3-C04-B01-03",
        "N3-C04-B01-04"
      ],
      "count": 2
    },
    {
      "id": "S15",
      "name": "Họ など／なんか／なんて／か何か",
      "sharedForm": "なん",
      "grammarIds": [
        "N3-C03-B01-01",
        "N3-C03-B01-02",
        "N3-C03-B01-03",
        "N3-C07-B03-05"
      ],
      "count": 4
    },
    {
      "id": "S16",
      "name": "Họ かける／かけの／にかけて",
      "sharedForm": "かけ",
      "grammarIds": [
        "N3-C04-B03-01",
        "N3-C04-B03-02",
        "N3-C07-B02-04"
      ],
      "count": 3
    },
    {
      "id": "S17",
      "name": "Họ きる",
      "sharedForm": "きる",
      "grammarIds": [
        "N3-C04-B03-03",
        "N3-C04-B03-04"
      ],
      "count": 2
    },
    {
      "id": "S18",
      "name": "Họ 上",
      "sharedForm": "上",
      "grammarIds": [
        "N3-C09-B01-01",
        "N3-C09-B01-02"
      ],
      "count": 2
    },
    {
      "id": "S19",
      "name": "Họ もの／もん",
      "sharedForm": "もの",
      "grammarIds": [
        "N3-C08-B01-03",
        "N3-C08-B01-04"
      ],
      "count": 2
    },
    {
      "id": "S20",
      "name": "Họ 向き／向け",
      "sharedForm": "向",
      "grammarIds": [
        "N3-C07-B03-02",
        "N3-C07-B03-03"
      ],
      "count": 2
    },
    {
      "id": "S21",
      "name": "Họ っぽい",
      "sharedForm": "っぽい",
      "grammarIds": [
        "N3-C08-B02-04",
        "N3-C08-B02-05",
        "N3-C08-B02-06"
      ],
      "count": 3
    },
    {
      "id": "S22",
      "name": "Họ につき",
      "sharedForm": "につき",
      "grammarIds": [
        "N3-C08-B01-01",
        "N3-C08-B01-02"
      ],
      "count": 2
    },
    {
      "id": "S23",
      "name": "Họ 限る",
      "sharedForm": "限",
      "grammarIds": [
        "N3-C06-B02-05",
        "N3-C09-B02-04"
      ],
      "count": 2
    },
    {
      "id": "S24",
      "name": "Họ 代わり／わり",
      "sharedForm": "わり",
      "grammarIds": [
        "N3-C06-B01-05",
        "N3-C06-B01-06",
        "N3-C06-B02-01"
      ],
      "count": 3
    },
    {
      "id": "S25",
      "name": "Họ いい／よかった",
      "sharedForm": "いい",
      "grammarIds": [
        "N3-C03-B01-04",
        "N3-C04-B02-04",
        "N3-C05-B01-03",
        "N3-C05-B01-04",
        "N3-C06-B03-01",
        "N3-C06-B03-02"
      ],
      "count": 6
    },
    {
      "id": "S26",
      "name": "Họ さえ",
      "sharedForm": "さえ",
      "grammarIds": [
        "N3-C06-B03-03",
        "N3-C06-B03-04"
      ],
      "count": 2
    },
    {
      "id": "S27",
      "name": "Họ だろう／でしょう",
      "sharedForm": "だろう",
      "grammarIds": [
        "N3-C02-B03-03",
        "N3-C02-B03-04",
        "N3-C07-B01-05",
        "N3-C07-B01-06"
      ],
      "count": 4
    },
    {
      "id": "S28",
      "name": "Họ とともに",
      "sharedForm": "とともに",
      "grammarIds": [
        "N3-C08-B03-03",
        "N3-C08-B03-04",
        "N3-C08-B03-05"
      ],
      "count": 3
    },
    {
      "id": "S29",
      "name": "Họ でなく",
      "sharedForm": "でなく",
      "grammarIds": [
        "N3-C03-B03-03",
        "N3-C03-B03-04"
      ],
      "count": 2
    },
    {
      "id": "S30",
      "name": "Họ かねる／かねない (cùng một mục sách)",
      "sharedForm": "かね",
      "grammarIds": [
        "N3-C08-B02-01"
      ],
      "count": 1
    },
    {
      "id": "S31",
      "name": "Cụm có trợ từ に",
      "sharedForm": "に",
      "grammarIds": [
        "N3-C01-B03-01",
        "N3-C01-B03-02",
        "N3-C01-B03-03",
        "N3-C01-B03-04",
        "N3-C01-B03-05",
        "N3-C01-B03-06",
        "N3-C01-B03-07",
        "N3-C02-B01-01",
        "N3-C02-B01-02",
        "N3-C02-B01-03",
        "N3-C02-B03-05",
        "N3-C04-B01-01",
        "N3-C04-B01-02",
        "N3-C06-B02-06",
        "N3-C06-B03-06",
        "N3-C08-B01-01",
        "N3-C08-B01-02",
        "N3-C08-B03-06",
        "N3-C09-B01-04",
        "N3-C09-B01-05",
        "N3-C09-B02-04"
      ],
      "count": 21
    },
    {
      "id": "S32",
      "name": "Cụm có trợ từ を",
      "sharedForm": "を",
      "grammarIds": [
        "N3-C01-B02-06",
        "N3-C04-B01-03",
        "N3-C04-B01-04",
        "N3-C04-B01-05",
        "N3-C07-B03-04",
        "N3-C08-B01-05",
        "N3-C09-B02-01"
      ],
      "count": 7
    },
    {
      "id": "S33",
      "name": "Vて + thành phần theo sau",
      "sharedForm": "て",
      "grammarIds": [
        "N3-C05-B01-01",
        "N3-C05-B01-02",
        "N3-C05-B01-03",
        "N3-C05-B01-04",
        "N3-C05-B01-05",
        "N3-C07-B03-06",
        "N3-C08-B03-01",
        "N3-C08-B03-02",
        "N3-C09-B02-03"
      ],
      "count": 9
    },
    {
      "id": "S34",
      "name": "Vます bỏ ます + hậu tố/động từ ghép",
      "sharedForm": "Vます",
      "grammarIds": [
        "N3-C02-B02-01",
        "N3-C02-B02-03",
        "N3-C02-B02-04",
        "N3-C02-B02-05",
        "N3-C02-B02-06",
        "N3-C04-B03-01",
        "N3-C04-B03-02",
        "N3-C04-B03-03",
        "N3-C04-B03-04",
        "N3-C04-B03-06",
        "N3-C07-B01-01",
        "N3-C08-B02-01",
        "N3-C08-B02-02",
        "N3-C08-B02-03",
        "N3-C08-B02-06"
      ],
      "count": 15
    },
    {
      "id": "S35",
      "name": "Vた + thành phần theo sau",
      "sharedForm": "Vた",
      "grammarIds": [
        "N3-C01-B01-06",
        "N3-C01-B01-07",
        "N3-C03-B01-04",
        "N3-C04-B02-04",
        "N3-C07-B02-01",
        "N3-C09-B01-01"
      ],
      "count": 6
    },
    {
      "id": "S36",
      "name": "Thể ý chí + とする／としない",
      "sharedForm": "V意志",
      "grammarIds": [
        "N3-C03-B02-05",
        "N3-C03-B02-06"
      ],
      "count": 2
    },
    {
      "id": "S37",
      "name": "Vる／Vない + nhóm mẫu chỉ hành động",
      "sharedForm": "Vない",
      "grammarIds": [
        "N3-C01-B01-03",
        "N3-C01-B01-04",
        "N3-C01-B01-05",
        "N3-C03-B01-05",
        "N3-C03-B01-06",
        "N3-C04-B02-01",
        "N3-C05-B02-01",
        "N3-C08-B01-06"
      ],
      "count": 8
    },
    {
      "id": "S38",
      "name": "Dạng phủ định có ない",
      "sharedForm": "ない",
      "grammarIds": [
        "N3-C02-B02-01",
        "N3-C02-B03-01",
        "N3-C03-B02-06",
        "N3-C03-B03-06",
        "N3-C04-B02-02",
        "N3-C04-B02-03",
        "N3-C06-B01-01",
        "N3-C06-B01-03",
        "N3-C06-B01-04",
        "N3-C06-B02-03",
        "N3-C06-B02-04",
        "N3-C06-B02-05",
        "N3-C07-B02-05",
        "N3-C08-B02-01",
        "N3-C08-B02-03",
        "N3-C09-B01-03",
        "N3-C09-B01-04",
        "N3-C09-B01-05"
      ],
      "count": 18
    }
  ],
  "meaningGroups": [
    {
      "id": "M01",
      "name": "Mục đích, phòng tránh",
      "grammarIds": [
        "N3-C01-B01-03",
        "N3-C02-B03-05",
        "N3-C02-B03-06"
      ],
      "count": 3,
      "kind": "semantic"
    },
    {
      "id": "M02",
      "name": "Ý định, cố gắng, quyết định",
      "grammarIds": [
        "N3-C01-B01-04",
        "N3-C01-B01-05",
        "N3-C03-B01-06",
        "N3-C03-B02-05",
        "N3-C03-B02-06"
      ],
      "count": 5,
      "kind": "semantic"
    },
    {
      "id": "M03",
      "name": "Lời khuyên",
      "grammarIds": [
        "N3-C03-B01-04",
        "N3-C03-B01-05",
        "N3-C04-B02-04",
        "N3-C04-B02-05",
        "N3-C09-B02-04"
      ],
      "count": 5,
      "kind": "semantic"
    },
    {
      "id": "M04",
      "name": "Quy định, bắt buộc, không cần",
      "grammarIds": [
        "N3-C04-B02-01",
        "N3-C08-B01-06",
        "N3-C04-B02-02",
        "N3-C04-B02-03",
        "N3-C06-B02-03"
      ],
      "count": 5,
      "kind": "semantic"
    },
    {
      "id": "M05",
      "name": "Điều kiện, giả định",
      "grammarIds": [
        "N3-C01-B01-02",
        "N3-C03-B02-03",
        "N3-C06-B03-04",
        "N3-C02-B01-03"
      ],
      "count": 4,
      "kind": "semantic"
    },
    {
      "id": "M06",
      "name": "Nhượng bộ, trái kỳ vọng",
      "grammarIds": [
        "N3-C03-B02-04",
        "N3-C06-B03-05",
        "N3-C06-B02-01",
        "N3-C09-B02-06",
        "N3-C05-B03-03"
      ],
      "count": 5,
      "kind": "semantic"
    },
    {
      "id": "M07",
      "name": "Phủ định kết luận",
      "grammarIds": [
        "N3-C06-B02-04",
        "N3-C06-B02-05",
        "N3-C09-B01-03",
        "N3-C09-B02-02"
      ],
      "count": 4,
      "kind": "semantic"
    },
    {
      "id": "M08",
      "name": "Nguyên nhân, lý do",
      "grammarIds": [
        "N3-C02-B01-02",
        "N3-C02-B01-05",
        "N3-C02-B01-06",
        "N3-C02-B01-07",
        "N3-C08-B01-02",
        "N3-C08-B01-03",
        "N3-C08-B01-04",
        "N3-C08-B01-05"
      ],
      "count": 8,
      "kind": "semantic"
    },
    {
      "id": "M09",
      "name": "Phương tiện, cơ sở, theo hướng dẫn",
      "grammarIds": [
        "N3-C02-B01-01",
        "N3-C02-B01-04",
        "N3-C04-B01-03",
        "N3-C09-B02-01",
        "N3-C01-B03-06"
      ],
      "count": 5,
      "kind": "semantic"
    },
    {
      "id": "M10",
      "name": "Chủ đề",
      "grammarIds": [
        "N3-C01-B02-01",
        "N3-C01-B03-01",
        "N3-C04-B01-01",
        "N3-C05-B03-01"
      ],
      "count": 4,
      "kind": "semantic"
    },
    {
      "id": "M11",
      "name": "Góc nhìn, đối tượng",
      "grammarIds": [
        "N3-C01-B03-03",
        "N3-C01-B03-04",
        "N3-C03-B02-02"
      ],
      "count": 3,
      "kind": "semantic"
    },
    {
      "id": "M12",
      "name": "So sánh đối chiếu",
      "grammarIds": [
        "N3-C06-B02-06",
        "N3-C06-B01-04",
        "N3-C06-B01-03",
        "N3-C01-B03-05",
        "N3-C03-B03-02"
      ],
      "count": 5,
      "kind": "semantic"
    },
    {
      "id": "M13",
      "name": "Bổ sung",
      "grammarIds": [
        "N3-C03-B03-01",
        "N3-C03-B03-03",
        "N3-C03-B03-04",
        "N3-C06-B01-02",
        "N3-C08-B03-07",
        "N3-C09-B01-02"
      ],
      "count": 6,
      "kind": "semantic"
    },
    {
      "id": "M14",
      "name": "Cùng lúc, cùng với",
      "grammarIds": [
        "N3-C08-B03-03",
        "N3-C08-B03-04"
      ],
      "count": 2,
      "kind": "semantic"
    },
    {
      "id": "M15",
      "name": "Thay đổi đồng thời",
      "grammarIds": [
        "N3-C01-B01-01",
        "N3-C01-B03-07",
        "N3-C08-B03-05",
        "N3-C08-B03-06"
      ],
      "count": 4,
      "kind": "semantic"
    },
    {
      "id": "M16",
      "name": "Dự đoán, khẳng định, suy luận",
      "grammarIds": [
        "N3-C02-B03-03",
        "N3-C03-B03-05",
        "N3-C06-B03-06",
        "N3-C09-B01-04",
        "N3-C09-B01-05",
        "N3-C06-B02-02"
      ],
      "count": 6,
      "kind": "semantic"
    },
    {
      "id": "M17",
      "name": "Khả năng, khó, không thể",
      "grammarIds": [
        "N3-C02-B03-01",
        "N3-C02-B02-01",
        "N3-C08-B02-01",
        "N3-C08-B02-02",
        "N3-C08-B02-03",
        "N3-C03-B03-06"
      ],
      "count": 6,
      "kind": "semantic"
    },
    {
      "id": "M18",
      "name": "Truyền đạt, trích dẫn",
      "grammarIds": [
        "N3-C01-B02-02",
        "N3-C01-B02-03",
        "N3-C05-B03-04",
        "N3-C05-B03-05"
      ],
      "count": 4,
      "kind": "semantic"
    },
    {
      "id": "M19",
      "name": "Định nghĩa, diễn đạt lại",
      "grammarIds": [
        "N3-C01-B02-04",
        "N3-C03-B02-01",
        "N3-C05-B03-06",
        "N3-C05-B03-02"
      ],
      "count": 4,
      "kind": "semantic"
    },
    {
      "id": "M20",
      "name": "Thắc mắc, câu hỏi",
      "grammarIds": [
        "N3-C02-B03-04",
        "N3-C07-B01-02",
        "N3-C07-B01-04",
        "N3-C07-B01-05",
        "N3-C07-B01-06"
      ],
      "count": 5,
      "kind": "semantic"
    },
    {
      "id": "M21",
      "name": "Ngạc nhiên, dự đoán sai",
      "grammarIds": [
        "N3-C03-B01-03",
        "N3-C07-B01-03"
      ],
      "count": 2,
      "kind": "semantic"
    },
    {
      "id": "M22",
      "name": "Mong muốn, tiếc nuối",
      "grammarIds": [
        "N3-C06-B03-01",
        "N3-C06-B03-02",
        "N3-C05-B01-04"
      ],
      "count": 3,
      "kind": "semantic"
    },
    {
      "id": "M23",
      "name": "Bắt đầu, hoàn thành, vừa mới",
      "grammarIds": [
        "N3-C01-B01-06",
        "N3-C01-B01-07",
        "N3-C02-B02-03",
        "N3-C02-B02-04",
        "N3-C04-B03-01",
        "N3-C04-B03-02",
        "N3-C04-B03-03"
      ],
      "count": 7,
      "kind": "semantic"
    },
    {
      "id": "M24",
      "name": "Tiếp tục, duy trì",
      "grammarIds": [
        "N3-C02-B02-05",
        "N3-C04-B03-05",
        "N3-C04-B03-06",
        "N3-C07-B02-06",
        "N3-C07-B03-06"
      ],
      "count": 5,
      "kind": "semantic"
    },
    {
      "id": "M25",
      "name": "Hướng thời gian",
      "grammarIds": [
        "N3-C08-B03-01",
        "N3-C08-B03-02"
      ],
      "count": 2,
      "kind": "semantic"
    },
    {
      "id": "M26",
      "name": "Thời điểm, xen vào, nhân tiện",
      "grammarIds": [
        "N3-C05-B02-04",
        "N3-C05-B02-05",
        "N3-C07-B02-01",
        "N3-C07-B02-02",
        "N3-C07-B02-03"
      ],
      "count": 5,
      "kind": "semantic"
    },
    {
      "id": "M27",
      "name": "Điều kiện trước khi làm",
      "grammarIds": [
        "N3-C05-B01-01",
        "N3-C05-B01-02",
        "N3-C09-B01-01"
      ],
      "count": 3,
      "kind": "semantic"
    },
    {
      "id": "M28",
      "name": "Phạm vi, kéo dài",
      "grammarIds": [
        "N3-C01-B03-02",
        "N3-C04-B01-02",
        "N3-C04-B01-04",
        "N3-C07-B02-04",
        "N3-C09-B02-03"
      ],
      "count": 5,
      "kind": "semantic"
    },
    {
      "id": "M29",
      "name": "Tần suất, mỗi đơn vị",
      "grammarIds": [
        "N3-C05-B02-01",
        "N3-C05-B02-02",
        "N3-C05-B02-03",
        "N3-C08-B01-01",
        "N3-C07-B01-01",
        "N3-C08-B02-06"
      ],
      "count": 6,
      "kind": "semantic"
    },
    {
      "id": "M30",
      "name": "Giống, đặc trưng",
      "grammarIds": [
        "N3-C01-B02-05",
        "N3-C08-B02-04",
        "N3-C09-B02-05"
      ],
      "count": 3,
      "kind": "semantic"
    },
    {
      "id": "M31",
      "name": "Chứa nhiều",
      "grammarIds": [
        "N3-C08-B02-05",
        "N3-C07-B03-01"
      ],
      "count": 2,
      "kind": "semantic"
    },
    {
      "id": "M32",
      "name": "Nhấn mạnh mức độ",
      "grammarIds": [
        "N3-C02-B03-02",
        "N3-C04-B03-04",
        "N3-C05-B01-05",
        "N3-C06-B03-03",
        "N3-C07-B02-05"
      ],
      "count": 5,
      "kind": "semantic"
    },
    {
      "id": "M33",
      "name": "Ví dụ, không xác định",
      "grammarIds": [
        "N3-C03-B01-01",
        "N3-C07-B03-05"
      ],
      "count": 2,
      "kind": "semantic"
    },
    {
      "id": "M34",
      "name": "Xem nhẹ, giới hạn",
      "grammarIds": [
        "N3-C03-B01-02",
        "N3-C06-B01-01"
      ],
      "count": 2,
      "kind": "semantic"
    },
    {
      "id": "M35",
      "name": "Phù hợp, dành cho",
      "grammarIds": [
        "N3-C07-B03-02",
        "N3-C07-B03-03"
      ],
      "count": 2,
      "kind": "semantic"
    },
    {
      "id": "M36",
      "name": "Thay thế",
      "grammarIds": [
        "N3-C06-B01-05",
        "N3-C06-B01-06"
      ],
      "count": 2,
      "kind": "semantic"
    },
    {
      "id": "M37",
      "name": "Biểu hiện bên ngoài",
      "grammarIds": [
        "N3-C02-B02-02",
        "N3-C07-B03-04"
      ],
      "count": 2,
      "kind": "semantic"
    },
    {
      "id": "M38",
      "name": "Đơn lẻ",
      "grammarIds": [
        "N3-C01-B02-06",
        "N3-C04-B01-05",
        "N3-C05-B01-03",
        "N3-C02-B02-06",
        "N3-C09-B01-06",
        "N3-C02-B02-07"
      ],
      "count": 6,
      "kind": "individual"
    }
  ],
  "structureUngroupedIds": [
    "N3-C01-B02-05",
    "N3-C02-B01-05",
    "N3-C02-B01-06",
    "N3-C02-B02-02",
    "N3-C02-B03-06",
    "N3-C03-B03-01",
    "N3-C03-B03-02",
    "N3-C04-B02-05",
    "N3-C04-B03-05",
    "N3-C05-B02-02",
    "N3-C05-B02-03",
    "N3-C05-B02-04",
    "N3-C06-B01-02",
    "N3-C07-B01-02",
    "N3-C07-B01-03",
    "N3-C07-B01-04",
    "N3-C07-B02-02",
    "N3-C07-B02-03",
    "N3-C07-B02-06",
    "N3-C07-B03-01",
    "N3-C08-B03-07",
    "N3-C09-B01-06",
    "N3-C09-B02-06"
  ]
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = GUNGUN_N3_GRAMMAR;
}
if (typeof window !== "undefined") {
  window.GUNGUN_N3_GRAMMAR = GUNGUN_N3_GRAMMAR;
}
