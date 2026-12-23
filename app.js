(()=>{function df(n,e){let t=new Image;t.onload=()=>{let A=document.createElement("canvas");A.width=350,A.height=660;let i=A.getContext("2d");i.drawImage(t,0,0);let r=i.getImageData(0,0,350,660);for(let s=0;s<r.data.length;s+=4){let a=s/4%350<99,o=a?(r.data[s]-r.data[s+1]-20)*2.03:(158-r.data[s])*2.28;r.data[s]=a?139:27,r.data[s+1]=a?46:29,r.data[s+2]=a?33:20,r.data[s+3]=o}i.putImageData(r,0,0),n.style.setProperty("--ink-image",'url("'+A.toDataURL()+'")')},t.src=e}var IA=[{name:"\u4E34\u6CA7",short:"\u4E34\u6CA7",label:"\u9AD8\u5C71\u8336\u6797",intro:"\u4ECE\u540C\u4E00\u7247\u8336\u533A\uFF0C\u5C1D\u51FA\u7126\u7CD6\u7684\u9187\u539A\u3001\u91CE\u871C\u7684\u6E05\u51C9\u548C\u767D\u8336\u7684\u6BEB\u9999\u3002",ids:[0,1,2]},{name:"\u6613\u6B66",short:"\u6613\u6B66",label:"\u897F\u53CC\u7248\u7EB3 \xB7 \u52D0\u814A",intro:"\u5C71\u9AD8\u96FE\u91CD\uFF0C\u6797\u4E0B\u6E29\u70ED\u591A\u96E8\u3002\u8FD9\u6B3E\u8336\u5C06\u6613\u6B66\u51E0\u4E2A\u5C0F\u4EA7\u533A\u7684\u53E4\u8336\u62FC\u5728\u4E00\u8D77\u3002",ids:[5]},{name:"\u6CB3\u8C37\u8336\u820D",short:"\u8DE8\u533A\u7CFB\u5217",label:"\u4E34\u6CA7 \xB7 \u897F\u53CC\u7248\u7EB3 \xB7 \u666E\u6D31",intro:"\u5728\u8336\u820D\u8BA4\u8BC6\u4E24\u6B3E\u8DE8\u533A\u7CFB\u5217\u8336\u3002\u7CFB\u5217\u8986\u76D6\u4E09\u5730\uFF0C\u6BCF\u6B3E\u8336\u7684\u539F\u6599\u6765\u6E90\u53E6\u6709\u8BF4\u660E\u3002",ids:[3,4]}],Ge=[{name:"\u6C49\u98CE",year:2019,area:0,grams:357,where:"\u4E34\u6CA7\u9AD8\u5C71",alt:"\u6D77\u62D4 1,900 \u7C73",land:"\u4E34\u6CA7\u9AD8\u5C71\uFF0C\u7802\u5CA9\u571F\u58E4\uFF0C\u6797\u6728\u73AF\u7ED5\u3002\u8336\u53F6\u7ECF\u4F20\u7EDF\u5DE5\u827A\u84B8\u538B\u6210\u4E03\u5B50\u997C\uFF0C\u4E00\u7B52\u4E03\u997C\u3002",notes:["\u7126\u7CD6","\u6DE1\u70DF","\u6728\u9999"],nose:"\u7126\u7CD6\u9999\u6C89\u5728\u5E95\u4E0B\uFF0C\u70DF\u9999\u65F6\u9690\u65F6\u73B0\u3002\u518D\u7EC6\u95FB\uFF0C\u6709\u82B1\u679C\u3001\u8702\u871C\u548C\u6728\u5934\u7684\u6C14\u606F\u3002",taste:"\u8336\u6C64\u9187\u539A\uFF0C\u5E26\u7740\u5CA9\u97F5\uFF0C\u751C\u6DA6\u4E2D\u6709\u9C9C\u6D3B\u611F\u3002",finish:"\u7126\u7CD6\u4E0E\u6728\u9999\u505C\u7559\u5F97\u4E45\uFF0C\u54BD\u4E0B\u540E\u4ECD\u6709\u7518\u6DA6\u611F\u3002",tip:"\u5148\u627E\u7126\u7CD6\u7684\u6696\u751C\uFF0C\u518D\u8FA8\u90A3\u4E00\u7F15\u82E5\u9690\u82E5\u73B0\u7684\u70DF\u9999\u3002",key:"\u7126\u7CD6\u548C\u8F7B\u70DF\uFF0C\u539A\u800C\u7518\u6DA6",tint:14853177},{name:"\u68EE\u6797\u6DF1\u5904",year:2023,area:0,grams:200,where:"\u4E34\u6CA7\u8336\u6797",alt:"\u6797\u4E0B\u53E4\u8336",land:"\u4E34\u6CA7\u8336\u533A\u7684\u53E4\u6811\u751F\u8336\u3002\u770B\u5E72\u8336\uFF0C\u58A8\u7EFF\u548C\u9752\u8910\u4EA4\u9519\uFF0C\u82BD\u53F6\u7C97\u58EE\u3002\u7528\u540C\u4E00\u53EA\u676F\u5B50\u8FDE\u559D\u51E0\u6CE1\uFF0C\u9999\u6C14\u4F1A\u6362\u597D\u51E0\u6B21\u3002",notes:["\u91CE\u871C","\u51B7\u6749","\u5170\u9999"],nose:"\u62C6\u5F00\u68C9\u7EB8\u5148\u95FB\u5230\u91CE\u871C\u548C\u51B7\u6749\u3002\u5170\u9999\u91CC\u5E26\u82D4\u85D3\u7684\u6E7F\u6DA6\u611F\uFF0C\u968F\u540E\u6D6E\u51FA\u91CE\u6A1F\u4E0E\u9752\u6885\u3002",taste:"\u5FAE\u6DA9\u5F88\u5FEB\u8F6C\u7518\u3002\u4E2D\u6BB5\u6709\u9752\u6885\u7684\u9178\u548C\u8584\u8377\u822C\u7684\u6E05\u51C9\u3002",finish:"\u5934\u51E0\u6CE1\u8FC7\u540E\u5589\u95F4\u6E05\u51C9\u3002\u6CE1\u5230\u540E\u6BB5\uFF0C\u5589\u95F4\u53C8\u7559\u4E0B\u51B0\u7CD6\u751C\u3002",tip:"\u4ECE\u91CE\u871C\u548C\u51B7\u6749\u5165\u676F\uFF0C\u51E0\u6CE1\u540E\u63A2\u4E00\u63A2\u9752\u6885\u7684\u9178\u610F\u3002",key:"\u91CE\u871C\u3001\u51B7\u6749\u548C\u6E05\u51C9\u7684\u6885\u9178",tint:14723653,stages:[["\u7B2C 1\u20133 \u6CE1","\u6D45\u91D1\u8272\uFF0C\u8F7B\u6DA9\u8F6C\u7518\uFF0C\u676F\u5E95\u662F\u5E26\u82D4\u85D3\u6C14\u606F\u7684\u5170\u9999\u3002"],["\u7B2C 4\u20138 \u6CE1","\u6C64\u8272\u8F6C\u7425\u73C0\uFF0C\u91CE\u6A1F\u548C\u9752\u6885\u4EA4\u7EC7\uFF0C\u820C\u9762\u6CDB\u51C9\u3002"],["\u7B2C 9\u201315 \u6CE1","\u871C\u7CD6\u91D1\uFF0C\u6728\u8D28\u751C\u9999\u5360\u4E86\u4E0A\u98CE\uFF0C\u51B0\u7CD6\u751C\u7559\u5728\u5589\u95F4\u3002"]]},{name:"\u6708\u5149\u4ED9\u5B50\u7EFF\u5370",short:"\u6708\u5149\u4ED9\u5B50",year:2021,area:0,grams:266,white:!0,where:"\u4E34\u6CA7\u8336\u6797",alt:"\u53E4\u6811\u767D\u8336",land:"\u516D\u6B3E\u4E2D\u552F\u4E00\u7684\u767D\u8336\u3002\u770B\u4E00\u7247\u5E72\u8336\uFF0C\u4E00\u9762\u767D\u3001\u4E00\u9762\u6DF1\uFF0C\u50CF\u6708\u5149\u843D\u5728\u53F6\u9762\u4E0A\uFF0C\u56E0\u6B64\u4E5F\u6709\u201C\u6708\u5149\u767D\u201D\u7684\u53EB\u6CD5\u3002",notes:["\u6BEB\u9999","\u82B1\u9999","\u679C\u9999"],nose:"\u5E72\u8336\u5C31\u6709\u6E05\u6670\u7684\u9999\u6C14\u3002\u6CE1\u5F00\u4EE5\u540E\uFF0C\u82B1\u679C\u9999\u66F4\u6D53\uFF0C\u5AE9\u82BD\u7684\u6BEB\u9999\u4E5F\u7559\u5F97\u4E45\u3002",taste:"\u6C64\u8D28\u7A20\u6ED1\uFF0C\u50CF\u4E00\u53E3\u7C73\u6C64\u3002\u6ECB\u5473\u9971\u6EE1\uFF0C\u5165\u53E3\u5374\u5F88\u6E05\u723D\uFF0C\u82E6\u6DA9\u611F\u8F7B\u3002",finish:"\u5589\u95F4\u987A\u6ED1\uFF0C\u6E05\u751C\u4E00\u70B9\u70B9\u6CDB\u4E0A\u6765\u3002",tip:"\u53F6\u7247\u4E00\u9762\u767D\uFF0C\u4E00\u9762\u6DF1\u3002\u82B1\u679C\u9999\u91CC\u900F\u7740\u5AE9\u82BD\u7684\u6BEB\u9999\u3002",key:"\u82B1\u679C\u6BEB\u9999\u548C\u7C73\u6C64\u822C\u7684\u7A20\u6ED1",tint:13467696},{name:"\u5C71\u6CB3\u5706\u878D",year:2021,area:2,grams:357,where:"\u8DE8\u533A\u7CFB\u5217",alt:"\u5C71\u5934\u672A\u8BE6",land:"\u8FD9\u4E00\u7CFB\u5217\u6D89\u53CA\u4E34\u6CA7\u3001\u897F\u53CC\u7248\u7EB3\u548C\u666E\u6D31\u3002\u5C71\u6CB3\u5706\u878D\u7684\u4ECB\u7ECD\u63D0\u5230\u53CC\u96EA\u5C71\u8109\u4E0E\u6C5F\u5DDD\uFF0C\u672A\u5217\u51FA\u8FD9\u6B3E\u8336\u7684\u5177\u4F53\u5C71\u5934\u548C\u5404\u5730\u7528\u6599\u6BD4\u4F8B\u3002",notes:["\u677E\u6797","\u82B1\u871C","\u8349\u6728"],nose:"\u5148\u662F\u6E05\u51BD\u7684\u677E\u6797\u6C14\u606F\uFF0C\u518D\u662F\u53E4\u6811\u82B1\u871C\u7684\u751C\uFF0C\u6DF1\u95FB\u6709\u8349\u6728\u9999\u3002",taste:"\u6C64\u8272\u91D1\u9EC4\u6CB9\u4EAE\uFF0C\u5165\u53E3\u9971\u6EE1\u3002\u5148\u662F\u82E6\uFF0C\u968F\u540E\u8FC5\u901F\u5316\u6210\u6E05\u751C\u3002",finish:"\u5589\u97F5\u6DF1\u957F\uFF0C\u5341\u4F59\u6CE1\u540E\u4ECD\u80FD\u611F\u5230\u5C71\u91CE\u7684\u6C14\u606F\u3002",tip:"\u677E\u6797\u548C\u82B1\u871C\u4EA4\u7EC7\uFF0C\u7559\u610F\u7B2C\u4E00\u53E3\u7684\u82E6\u600E\u6837\u8F6C\u6210\u751C\u3002",key:"\u677E\u6797\u82B1\u871C\uFF0C\u82E6\u610F\u8F6C\u751C\u5F88\u5FEB",tint:14458924},{name:"\u6CA7\u6C5F\u5370\u8C61",year:2020,area:2,grams:357,where:"\u4E34\u6CA7 \xB7 \u6F9C\u6CA7\u6C5F\u6D41\u57DF",alt:"\u8DE8\u533A\u7CFB\u5217",land:"\u6240\u5C5E\u7CFB\u5217\u6D89\u53CA\u4E34\u6CA7\u3001\u897F\u53CC\u7248\u7EB3\u548C\u666E\u6D31\u3002\u8FD9\u6B3E\u8336\u7684\u4EA7\u54C1\u4ECB\u7ECD\u5C06\u539F\u6599\u5177\u4F53\u5199\u5230\u4E34\u6CA7\u6F9C\u6CA7\u6C5F\u6D41\u57DF\u7684\u9AD8\u6D77\u62D4\u53E4\u8336\u6797\u3002",notes:["\u5C71\u91CE\u82B1\u9999","\u871C\u7CD6","\u5170\u9999"],nose:"\u5148\u95FB\u5230\u5C71\u91CE\u82B1\u9999\uFF0C\u7EC6\u8FA8\u6709\u871C\u7CD6\u9999\u548C\u5170\u82B1\u9999\u4EA4\u7EC7\u3002",taste:"\u6C64\u8272\u6A59\u7EA2\u660E\u4EAE\uFF0C\u5165\u53E3\u7A20\u6ED1\u9971\u6EE1\uFF0C\u56DE\u7518\u6765\u5F97\u5FEB\uFF0C\u751F\u6D25\u6301\u7EED\u3002",finish:"\u653E\u51C9\u7A7A\u676F\u518D\u95FB\uFF0C\u6E05\u751C\u871C\u9999\u6BD4\u70ED\u65F6\u66F4\u6E05\u695A\u3002",tip:"\u5148\u95FB\u5C71\u91CE\u82B1\u9999\uFF0C\u7B49\u7A7A\u676F\u51C9\u4E0B\u6765\uFF0C\u518D\u627E\u6E05\u751C\u7684\u871C\u97F5\u3002",key:"\u91CE\u82B1\u8D77\u9999\uFF0C\u51B7\u676F\u871C\u751C\u66F4\u660E\u663E",tint:12149024},{name:"\u6613\u6B66",year:2020,area:1,grams:357,where:"\u897F\u53CC\u7248\u7EB3 \xB7 \u6613\u6B66",alt:"\u5E73\u5747\u6D77\u62D4\u7EA6 1,400 \u7C73",land:"\u6613\u6B66\u5730\u5904\u4E91\u5357\u897F\u53CC\u7248\u7EB3\u52D0\u814A\u53BF\u3002\u5C71\u9AD8\u96FE\u91CD\uFF0C\u690D\u88AB\u7E41\u5BC6\u3002\u8336\u997C\u7531\u6613\u6B66\u51E0\u4E2A\u5C0F\u4EA7\u533A\u7684\u53E4\u8336\u62FC\u914D\u800C\u6210\u3002",notes:["\u871C\u9999","\u5E7D\u5170"],nose:"\u871C\u9999\u662F\u4E3B\u8C03\uFF0C\u5170\u82B1\u7684\u6E05\u5E7D\u85CF\u5728\u871C\u751C\u540E\u9762\u3002",taste:"\u6C64\u8272\u91D1\u9EC4\u660E\u4EAE\uFF0C\u5165\u53E3\u9971\u6EE1\uFF0C\u8336\u6C64\u5728\u820C\u9762\u7684\u611F\u89C9\u7EC6\u817B\u3002",finish:"\u54BD\u4E0B\u53BB\u540E\uFF0C\u5589\u95F4\u7684\u97F5\u5473\u6DF1\u800C\u7EF5\u957F\u3002",tip:"\u871C\u9999\u91CC\u900F\u7740\u5E7D\u5170\u3002\u54BD\u4E0B\u8336\u6C64\uFF0C\u7559\u610F\u7EF5\u957F\u7684\u5589\u97F5\u3002",key:"\u871C\u9999\u5E26\u5E7D\u5170\uFF0C\u6C64\u7EC6\u5589\u97F5\u957F",tint:14389547}].map((n,e)=>({...n,id:e,slug:["hanfeng","forest","moon","shanhe","cangjiang","yiwu"][e],short:n.short||n.name,type:n.white?"\u53E4\u6811\u767D\u8336":"\u666E\u6D31\u751F\u8336",group:IA[n.area].short})),hf=[[252,226,86.3,85.7,540,391],[232,330,138,134,540,634],[274,231,106.8,101,540,412],[268,220,69,65,540,405],[257,268,106.4,105,540,426],[416,466,189,204,690,920]],pf=[[180,149,68,68,360,270],[175,221,99,98,360,434],[169,133,61,56,360,282],[172,145,53,53,360,270],[176,164,69,70,360,282],[189,272,110,127,360,457]],uh={"01":["\u6C49\u98CE\u7684\u751C\u50CF\u7126\u7CD6\uFF0C\u5E26\u4E00\u70B9\u70DF\u3002","\u68EE\u6797\u6DF1\u5904\u66F4\u50CF\u91CE\u871C\uFF0C\u559D\u5230\u4E2D\u6BB5\u8FD8\u6709\u9752\u6885\u7684\u9178\u548C\u8584\u8377\u7684\u51C9\u3002"],"02":["\u6C49\u98CE\u9999\u6C14\u504F\u6696\uFF0C\u7126\u7CD6\u91CC\u6709\u6DE1\u70DF\u3002","\u6708\u5149\u4ED9\u5B50\u7EFF\u5370\u4EE5\u82B1\u679C\u548C\u6BEB\u9999\u4E3A\u4E3B\uFF0C\u8336\u6C64\u50CF\u7C73\u6C64\u4E00\u6837\u7A20\u6ED1\u3002"],"03":["\u6C49\u98CE\u9760\u7126\u7CD6\u548C\u6DE1\u70DF\u7559\u9999\u3002","\u5C71\u6CB3\u5706\u878D\u7684\u677E\u6797\u6C14\u606F\u66F4\u6E05\u51BD\uFF0C\u5165\u53E3\u5148\u82E6\u540E\u751C\u3002","\u4E24\u6B3E\u90FD\u9187\u539A\u3002"],"04":["\u6C49\u98CE\u5148\u95FB\u5230\u7126\u7CD6\u548C\u6728\u9999\u3002","\u6CA7\u6C5F\u5370\u8C61\u5148\u95FB\u5230\u91CE\u82B1\uFF0C\u676F\u5B50\u51B7\u4E86\u871C\u9999\u66F4\u6E05\u695A\u3002","\u4E24\u6B3E\u90FD\u6709\u871C\u9999\u3002"],"05":["\u6C49\u98CE\u662F\u7126\u7CD6\u7684\u751C\uFF0C\u4F34\u7740\u6781\u8F7B\u7684\u70DF\u3002","\u6613\u6B66\u7684\u871C\u751C\u91CC\u900F\u7740\u4E00\u7F15\u5E7D\u5170\u3002"],12:["\u68EE\u6797\u6DF1\u5904\u6709\u51B7\u6749\u548C\u9752\u6885\u7684\u6E05\u51C9\u3002","\u6708\u5149\u4ED9\u5B50\u7EFF\u5370\u8FD9\u6B3E\u767D\u8336\u80FD\u95FB\u5230\u82B1\u679C\u9999\u548C\u6BEB\u9999\u3002","\u540C\u5728\u4E34\u6CA7\uFF0C"],13:["\u68EE\u6797\u6DF1\u5904\u7684\u5170\u9999\u6E10\u6E10\u8F6C\u4E3A\u6728\u751C\u3002","\u5C71\u6CB3\u5706\u878D\u628A\u677E\u6797\u548C\u82B1\u871C\u7559\u5728\u4E00\u8D77\uFF0C\u82E6\u8F6C\u7518\u66F4\u9C9C\u660E\u3002"],14:["\u68EE\u6797\u6DF1\u5904\u7684\u91CE\u871C\u5939\u7740\u51B7\u6749\u4E0E\u9752\u6885\u3002","\u6CA7\u6C5F\u5370\u8C61\u7684\u871C\u751C\u4F34\u7740\u5C71\u91CE\u82B1\u9999\uFF0C\u51B7\u676F\u65F6\u5C24\u5176\u6E05\u695A\u3002"],15:["\u68EE\u6797\u6DF1\u5904\u968F\u540E\u6709\u6A1F\u9999\u3001\u6885\u9178\u4E0E\u51C9\u610F\u3002","\u6613\u6B66\u628A\u871C\u751C\u548C\u7EC6\u817B\u7559\u5728\u5589\u95F4\u3002","\u4E24\u6B3E\u90FD\u80FD\u95FB\u5230\u871C\u548C\u5170\u3002"],23:["\u6708\u5149\u4ED9\u5B50\u7EFF\u5370\u7684\u82B1\u679C\u6BEB\u9999\u6E05\u723D\uFF0C\u5165\u53E3\u7A20\u6ED1\u3002","\u5C71\u6CB3\u5706\u878D\u5E26\u677E\u6797\u6C14\u606F\uFF0C\u82E6\u8F6C\u7518\u66F4\u9C9C\u660E\u3002"],24:["\u6708\u5149\u4ED9\u5B50\u7EFF\u5370\u6709\u5AE9\u82BD\u7684\u6BEB\u9999\uFF0C\u751C\u610F\u6162\u6162\u6CDB\u8D77\u3002","\u6CA7\u6C5F\u5370\u8C61\u4EE5\u91CE\u82B1\u548C\u871C\u97F5\u89C1\u957F\uFF0C\u5165\u53E3\u5F88\u5FEB\u56DE\u7518\u3002"],25:["\u6708\u5149\u4ED9\u5B50\u7EFF\u5370\u6709\u82B1\u679C\u548C\u6BEB\u9999\uFF0C\u5165\u53E3\u7A20\u6ED1\u3002","\u6613\u6B66\u871C\u9999\u4E2D\u900F\u5E7D\u5170\uFF0C\u5589\u97F5\u7EF5\u957F\u3002"],34:["\u5C71\u6CB3\u5706\u878D\u7684\u82B1\u871C\u5E26\u677E\u6797\u6C14\u606F\uFF0C\u5165\u53E3\u82E6\u8F6C\u7518\u3002","\u6CA7\u6C5F\u5370\u8C61\u7684\u871C\u9999\u4F34\u7740\u5170\u82B1\uFF0C\u51B7\u676F\u66F4\u751C\u3002"],35:["\u5C71\u6CB3\u5706\u878D\u4EE5\u677E\u6797\u886C\u51FA\u82B1\u871C\uFF0C\u5148\u82E6\u540E\u751C\u3002","\u6613\u6B66\u4EE5\u871C\u9999\u6258\u7740\u5E7D\u5170\uFF0C\u8336\u6C64\u66F4\u663E\u7EC6\u817B\u3002"],45:["\u6CA7\u6C5F\u5370\u8C61\u5148\u95FB\u91CE\u82B1\uFF0C\u51B7\u676F\u663E\u871C\u751C\u3002","\u6613\u6B66\u7684\u871C\u9999\u91CC\u900F\u7740\u5E7D\u5170\u3002","\u540C\u662F 2020 \u5E74\u751F\u666E\uFF0C\u4E5F\u90FD\u6709\u871C\u4E0E\u5170\u3002"]};function mf(n,e){let[t,A,i=""]=uh[""+Math.min(n,e)+Math.max(n,e)];return i+(n<e?t+A:A+t)}var $A=n=>globalThis.TEA_FILES?.[n]||"assets/"+n,Tn=(n,e=0)=>$A("tea/"+n+"-"+e+".webp"),Jr=n=>String(n+1).padStart(2,"0");var gf={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var xf=([n,e,t])=>{let A=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(e).forEach(i=>{A.setAttribute(i,String(e[i]))}),t?.length&&t.forEach(i=>{let r=xf(i);A.appendChild(r)}),A},vo=(n,e={})=>{let A={...gf,...e};return xf(["svg",A,n])};var yo=[["path",{d:"M8 3 4 7l4 4"}],["path",{d:"M4 7h16"}],["path",{d:"m16 21 4-4-4-4"}],["path",{d:"M20 17H4"}]];var _o=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];var Mo=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];var So=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];var Eo=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];var bo=[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]];var To=[["circle",{cx:"9",cy:"9",r:"7"}],["circle",{cx:"15",cy:"15",r:"7"}]];var wo=[["path",{d:"M12 7v14"}],["path",{d:"M16 12h2"}],["path",{d:"M16 8h2"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}],["path",{d:"M6 12h2"}],["path",{d:"M6 8h2"}]];var Ro=[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]];var Co=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];var Po=[["path",{d:"M18 6 7 17l-5-5"}],["path",{d:"m22 10-7.5 7.5L13 16"}]];var Fo=[["path",{d:"M20 6 9 17l-5-5"}]];var Do=[["path",{d:"m6 9 6 6 6-6"}]];var Io=[["path",{d:"m15 18-6-6 6-6"}]];var Uo=[["path",{d:"m9 18 6-6-6-6"}]];var Bo=[["path",{d:"m7 15 5 5 5-5"}],["path",{d:"m7 9 5-5 5 5"}]];var Yi=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]];var Lo=[["path",{d:"M10 2v2"}],["path",{d:"M14 2v2"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"}],["path",{d:"M6 2v2"}]];var No=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]];var Oo=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];var ko=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var Ho=[["path",{d:"M2 3v18"}],["rect",{width:"12",height:"18",x:"6",y:"3",rx:"2"}],["path",{d:"M22 3v18"}]];var zo=[["circle",{cx:"12",cy:"5",r:"1"}],["circle",{cx:"19",cy:"5",r:"1"}],["circle",{cx:"5",cy:"5",r:"1"}],["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"19",cy:"12",r:"1"}],["circle",{cx:"5",cy:"12",r:"1"}],["circle",{cx:"12",cy:"19",r:"1"}],["circle",{cx:"19",cy:"19",r:"1"}],["circle",{cx:"5",cy:"19",r:"1"}]];var Go=[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]];var jr=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];var Vo=[["path",{d:"m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"}],["path",{d:"M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"}],["circle",{cx:"13",cy:"7",r:"1",fill:"currentColor"}],["rect",{x:"8",y:"2",width:"14",height:"14",rx:"2"}]];var Xo=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];var Wo=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];var Yo=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];var Qo=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];var Zo=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];var qo=[["path",{d:"M5 12h14"}]];var Jo=[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z"}],["path",{d:"M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19"}]];var jo=[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z"}]];var Ko=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];var $o=[["path",{d:"m18 8 4 4-4 4"}],["path",{d:"M2 12h20"}],["path",{d:"m6 8-4 4 4 4"}]];var el=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var tl=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var Al=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var nl=[["path",{d:"M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"}],["path",{d:"M16 16h5v5"}]];var Kr=[["path",{d:"M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2"}],["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4"}]];var il=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var rl=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];var sl=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]];var al=[["path",{d:"m15 11-1 9"}],["path",{d:"m19 11-4-7"}],["path",{d:"M2 11h20"}],["path",{d:"m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4"}],["path",{d:"M4.5 15.5h15"}],["path",{d:"m5 11 4-7"}],["path",{d:"m9 11 1 9"}]];var ol=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];var ll=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];var cl=[["path",{d:"M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3"}],["path",{d:"M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4"}],["path",{d:"M5 21h14"}]];var fl=[["path",{d:"M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"}],["path",{d:"M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5"}],["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"m18 22-3-3 3-3"}],["path",{d:"m6 2 3 3-3 3"}]];var ul=[["path",{d:"M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2"}],["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"}]];var dl=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];var hl=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];var pl=[["circle",{cx:"12",cy:"4.5",r:"2.5"}],["path",{d:"m10.2 6.3-3.9 3.9"}],["circle",{cx:"4.5",cy:"12",r:"2.5"}],["path",{d:"M7 12h10"}],["circle",{cx:"19.5",cy:"12",r:"2.5"}],["path",{d:"m13.8 17.7 3.9-3.9"}],["circle",{cx:"12",cy:"19.5",r:"2.5"}]];var ml=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var gl=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];var dh={Sprout:cl,ArrowUpRight:So,ArrowRight:Mo,ArrowLeft:_o,ArrowUp:Eo,ChevronDown:Do,ChevronRight:Uo,ChevronLeft:Io,ShoppingBasket:al,Volume2:dl,VolumeX:hl,Plus:Al,Minus:qo,View:ul,Compass:No,Mouse:Ko,Hand:Go,Rotate3d:Kr,RotateCcw:il,Map:Zo,Mountain:jo,MountainSnow:Jo,MapPin:Qo,BookOpen:Ro,ArrowLeftRight:yo,Check:Fo,CheckCheck:Po,Leaf:Wo,AudioLines:bo,Info:Xo,Images:Vo,X:ml,ZoomIn:gl,SlidersHorizontal:ll,RefreshCcw:nl,Grip:zo,Box:Co,CircleHelp:Yi,Waypoints:pl,Share2:sl,Search:rl,BookOpenText:wo,LocateFixed:Yo,Flower2:Oo,Focus:ko,MoveHorizontal:$o,GalleryHorizontal:Ho,ChevronsUpDown:Bo,Blend:To,House:jr,SwitchCamera:fl,Shuffle:ol,Coffee:Lo,Play:tl,Pause:el},De=(n,e=20,t=1.65)=>vo(dh[n],{width:e,height:e,"stroke-width":t,"aria-hidden":!0,focusable:!1}).outerHTML,Be=(n,e,t="",A="",i="")=>`<button type="button" data-action="${n}" class="${t}" ${A?'aria-label="'+A+'" title="'+A+'"':""} ${i}>${e}</button>`,Wt=(n,e,t="",A="",i="")=>`<a data-action="go:${n}" href="#${n}" class="${t}" ${A?'aria-label="'+A+'" title="'+A+'"':""} ${i}>${e}</a>`,bt=(n,e="tea")=>e+"/"+Ge[n].slug,qi=(n,e="")=>`<img src="${Tn(n)}" width="540" height="405" alt="${e}" decoding="sync">`,hh=()=>'<span aria-hidden="true" class="brand"><i></i><i></i><i></i><i></i></span>',Zi='<svg width="24" height="14" viewBox="0 0 25 14" aria-hidden="true" fill="none"><path d="M1 7h22l-6-5m6 5-6 5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.18"/></svg>',Qi=n=>n?'aria-current="page"':"",en='<span aria-hidden="true" class="book-seal" data-text="\u5343\u74EF\u96EA"></span>',$r=(n,e,t)=>`<img class="${t}" src="${$A("ink/"+n+"-"+e+".webp")}" width="${e?240:1120}" height="${e?216:404}" decoding="async" alt="" aria-hidden="true">`,Rn=(n="",e=0)=>$r(e,0,"paper-range "+n),es=(n,e=0)=>$r(n,e+1,"study");function yf(n){let{view:e,sound:t,bag:A}=n;return`<div class="brandwrap">${Wt("map",hh(),"wordmark","\u5343\u74EF\u96EA\uFF0C\u8FD4\u56DE\u8336\u5C71\u5168\u666F")}</div>
 <nav aria-label="\u4E3B\u5BFC\u822A">
 ${Wt("map","\u8336\u5C71\u6F2B\u6E38","navlink","",Qi(["map","island","pick"].includes(e)))}
 ${Wt("catalog","\u516D\u6B3E\u8336\u8C31","navlink","",Qi(["catalog","tea"].includes(e)))}
 ${Be("compare","\u8336\u9999\u5BF9\u6BD4","navlink","",Qi(e==="compare"))}
 </nav>
 <div class="tools">
 ${Be("audio",De(t?"AudioLines":"VolumeX",21),"sound",t?"\u5173\u95ED\u5C71\u95F4\u73AF\u5883\u97F3":"\u5F00\u542F\u5C71\u95F4\u73AF\u5883\u97F3",'aria-pressed="'+t+'"')}
 <span class="vr"></span>
 ${Wt("basket",De("ShoppingBasket",24,1.48)+"<span>\u8336\u7BD3</span><b>"+A.length+"</b>","basket-link","\u8336\u7BD3\uFF0C\u5DF2\u91C7 "+A.length+" \u6B3E",Qi(e==="basket"))}
 </div>`}function xl(n){let e=n.view==="island",t=IA.map((A,i)=>{let r=A.ids.filter(a=>n.bag.includes(a)).length,s=r===A.ids.length?"\u5DF2\u91C7\u9F50":r?"\u5DF2\u91C7 "+r+" / "+A.ids.length:["\u4E09\u6B3E","\u4E00\u6B3E","\u8DE8\u533A\u4E24\u6B3E"][i];return Be("area:"+i,`<span class="sign"><b>${i===2?"\u8336\u820D":A.short}</b><small>${s}</small></span><span class="stem" aria-hidden="true"></span><i class="point"></i>`,"pin pin"+i,"\u8FDB\u5165"+A.name+"\uFF0C"+A.ids.length+" \u6B3E\u8336\uFF0C\u5DF2\u91C7 "+r+" \u6B3E",'data-pin="'+i+'"')}).join("");return`<section class="atlas ${e?"maquette":"panorama"}" aria-label="${e?"3D \u8336\u5C71\u6C99\u76D8":"\u8336\u5C71\u5168\u666F"}">
 <div class="intro enter">
 <h1 class="inscription">${e?"<span>\u8336\u5C71</span><span>\u5C0F\u5883</span>":"\u5C71\u91CE\u5BFB\u8336"}${en}</h1>
 <p>${e?"\u8F6C\u4E00\u8F6C\uFF0C\u9009\u4E00\u5EA7\u8336\u5C71":"<span>\u4E91\u5357\u53E4\u6811\u8336</span><span>\u4E94\u6B3E\u751F\u666E\uFF0C\u4E00\u6B3E\u767D\u8336</span>"}</p>
 ${Be("start","<span>"+(n.bag.length===6?"\u54C1\u9274\u516D\u6B3E":n.bag.length?"\u7EE7\u7EED\u91C7\u8336":"\u5165\u5C71\u91C7\u8336")+"</span><i>"+Zi+"</i>","cta primary start")}
 </div>
 <div class="points">${t}</div>
 <div class="map-foot">
 <div class="map-actions">
 ${Wt(e?"map":"island",De(e?"Mountain":"Box",18)+"<span>"+(e?"\u8FD4\u56DE\u5168\u666F":"3D \u6C99\u76D8")+"</span>","map-switch webgl")}
 <div class="map-help webgl">${De(e?"Hand":"Mouse",20)}<span class="wide">${e?"\u62D6\u52A8\u65CB\u8F6C":"\u62D6\u52A8\u6E38\u5C71"}\u3000\xB7\u3000\u6EDA\u8F6E\u7F29\u653E</span><span class="narrow">${e?"\u62D6\u52A8\u65CB\u8F6C":"\u62D6\u52A8\u6E38\u5C71"} \xB7 \u53CC\u6307\u7F29\u653E</span></div>
 <span class="flatonly">\u8F7B\u89E6\u5730\u6807\u63A2\u7D22</span></div>
 <div class="map-controls">
 ${Be("guide",De("Info",19),"guide-button","\u6F2B\u6E38\u6307\u5357\u4E0E\u8336\u533A\u8BF4\u660E")}
 ${Be("reset",De("Compass",22,1.45),"compass webgl","\u56DE\u5230\u521D\u59CB\u89C6\u89D2")}
 <div class="zoom webgl">${Be("in",De("Plus",18),"","\u653E\u5927")+Be("out",De("Minus",18),"","\u7F29\u5C0F")}</div>
 </div></div></section>`}var _f=(n,e)=>Wt(n,De("ArrowLeft",17)+e,"back");function Mf(n){let e=Ge[n.id],t=IA[e.area],A=n.bag.includes(e.id);return`<section class="garden">
 ${_f(n.from,n.from==="catalog"?"\u8FD4\u56DE\u8336\u8C31":n.from==="basket"?"\u8FD4\u56DE\u8336\u7BD3":n.from.startsWith("compare")?"\u8FD4\u56DE\u5BF9\u6BD4":n.from==="island"?"\u8FD4\u56DE\u6C99\u76D8":"\u8FD4\u56DE\u5168\u666F")}
 <div class="next-area">${Be("area:"+(e.area+1)%3,"\u4E0B\u4E00\u5904 \xB7 "+IA[(e.area+1)%3].name+De("ArrowRight",16))}</div>
 ${Be("pluck",`<span class="point"></span><span class="budhint">${A?"\u518D\u6B21\u91C7\u6458":"\u8F7B\u70B9\u6216\u4E0A\u63D0"}</span>`,"bud webgl",A?"\u518D\u6B21\u91C7\u6458"+e.name:"\u70B9\u5AE9\u82BD\u91C7\u4E0B"+e.name,"data-bud")}
 <div class="still-shoot flatonly">${qi(e.id,e.name+"\u8336\u997C\u5B9E\u62CD")}</div><div class="garden-content enter">
 <div class="eyebrow">${De(e.area===2?"House":"MapPin",16)}<span>${t.name}</span><span>${t.label}</span></div>
 <h1 class="len${e.name.length}">${e.name}${en}</h1>
 <div class="taste-notes">${e.notes.map(i=>"<span>"+i+"</span>").join("")}</div>
 <p>${['\u4E34\u6CA7\u5C71\u6797\uFF0C<span class="keepline">\u6D77\u62D4\u4E00\u5343\u4E5D\u767E\u7C73\u3002</span><span class="breakpoint"></span>\u8336\u6811\u624E\u6839\u5728\u7802\u5CA9\u571F\u4E2D\u3002',"\u4E34\u6CA7\u6797\u95F4\u7684\u53E4\u6811\u8336\uFF0C\u7C97\u58EE\u7684\u82BD\u53F6\u538B\u6210\u4E00\u997C\uFF0C\u58A8\u7EFF\u4E0E\u9752\u8910\u76F8\u95F4\u3002",'\u628A\u4E34\u6CA7\u7684\u767D\u8336\u7FFB\u8FC7\u6765\u3002<span class="breakpoint"></span>\u4E00\u9762\u767D\uFF0C\u4E00\u9762\u6DF1\uFF0C\u50CF\u6708\u5149\u843D\u5728\u53F6\u4E0A\u3002','\u8336\u820D\u91CC\u6536\u7740\u4E24\u6B3E\u8DE8\u533A\u7CFB\u5217\u8336\u3002<span class="breakpoint"></span>\u5C71\u6CB3\u5706\u878D\u7684\u54C1\u9274\u7B14\u8BB0\u4ECE\u677E\u6797\u5199\u8D77\u3002',"\u540C\u5C5E\u8DE8\u533A\u7CFB\u5217\uFF0C\u8FD9\u6B3E\u8336\u7684\u539F\u6599\u6765\u81EA\u4E34\u6CA7\u6F9C\u6CA7\u6C5F\u6D41\u57DF\u7684\u9AD8\u5C71\u8336\u6797\u3002",'\u6613\u6B66\u5C71\u9AD8\u96FE\u91CD\u3002\u8FD9\u997C\u8336\uFF0C<span class="breakpoint"></span>\u628A\u51E0\u4E2A\u5C0F\u4EA7\u533A\u7684\u53E4\u6811\u8336\u62FC\u5728\u4E86\u4E00\u8D77\u3002'][e.id]}</p>
 ${t.ids.length>1?`<div class="branch-options" aria-label="\u9009\u62E9\u8336\u54C1">${t.ids.map(i=>Be("switch:"+i,(n.bag.includes(i)?De("Check",13):"")+Ge[i].short,i===n.id?"selected":"","",'aria-pressed="'+(i===n.id)+'"')).join("")}</div>`:""}
 <div class="cta-row">${Be("pluck",De("Sprout",18)+(A?"\u518D\u91C7\u4E00\u6B21":"\u91C7\u5165\u8336\u7BD3"),"cta light")+Wt(bt(e.id),"\u5148\u770B\u8336\u54C1"+Zi,"under")}</div>
 </div></section>`}function ph(n){let e=["\u6696\u751C\uFF0C","\u5165\u676F\uFF0C","\u4E00\u9762\u6DF1\u3002","\u4EA4\u7EC7\uFF0C","\u51C9\u4E0B\u6765\uFF0C","\u5E7D\u5170\u3002"][n.id];return n.tip.replace(e,e+'<span class="breakpoint"></span>')}function Sf(n){let e=Ge[n.id],t=n.bag.includes(e.id),A=t&&n.bag.length>1,i=t?A?Be("pair:"+e.id,De("ArrowLeftRight")+"\u5BF9\u6BD4\u8336\u9999","cta light"):Be("start",De("Sprout")+"\u518D\u91C7\u4E00\u6B3E","cta light"):Wt(bt(n.id,"pick"),De("Sprout")+"\u5165\u5C71\u91C7\u8336","cta light");return`<section class="studio">
 ${_f(n.from,n.from==="catalog"?"\u8FD4\u56DE\u8336\u8C31":n.from==="basket"?"\u8FD4\u56DE\u8336\u7BD3":n.from.startsWith("compare")?"\u8FD4\u56DE\u5BF9\u6BD4":n.from==="island"?"\u8FD4\u56DE\u6C99\u76D8":"\u8FD4\u56DE\u5168\u666F")}
 <div class="product" data-space>
 <div class="flatonly">${qi(e.id,e.name+"\u5B9E\u62CD")}</div>
 ${Be("flip",De("Rotate3d",16)+"<span>\u8F6C\u770B\u8336\u997C</span><small>\u7FFB\u9762</small>","turn webgl","\u7FFB\u8F6C\u8336\u997C\uFF0C\u4E5F\u53EF\u4EE5\u76F4\u63A5\u62D6\u52A8")}
 </div>
 <div class="studio-info enter">
 <div class="eyebrow"><span>${e.year} \u5E74</span><span>${e.group}</span><span>${e.type}</span>${t?'<span class="taken">'+De("Check",14)+"\u5DF2\u91C7</span>":""}</div>
 <h1 class="len${e.name.length}">${e.name}${en}</h1>
 <div class="taste-notes">${e.notes.map(r=>"<span>"+r+"</span>").join("")}</div>
 <p>${ph(e)}</p>
 <div class="cta-row">${i}${Be("details","\u54C1\u9274\u4E0E\u5B9E\u62CD"+Zi,"under")}</div>
 </div>
 <nav class="rail" aria-label="\u5207\u6362\u8336\u997C">
 ${Be("prev",De("ArrowLeft",20),"circle","\u4E0A\u4E00\u6B3E\u8336")}
 <div>${Ge.map((r,s)=>Be("slide:"+s,"<em>"+Jr(s)+"</em>"+r.short,"rail-tab","",Qi(s===n.id))).join("")}</div>
 <div class="narrow rail-name" aria-label="\u7B2C${n.id+1}\u6B3E\uFF0C\u5171\u516D\u6B3E"><span>${Jr(n.id)}</span><i style="--progress:${(n.id+1)*100/6}%"></i><span>06</span></div>
 ${Be("next",De("ArrowRight",20),"circle","\u4E0B\u4E00\u6B3E\u8336")}
 </nav></section>`}var vf=["\u5168\u90E8","\u4E34\u6CA7","\u6613\u6B66","\u8DE8\u533A\u7CFB\u5217","\u53E4\u6811\u767D\u8336"];function vl(n){return`<section class="paper catalog"><div class="inner">
 <div class="titleblock">${Rn()}<div><h1>\u516D\u6B3E\u8336\u8C31${en}</h1><p>\u4E94\u6B3E\u666E\u6D31\u751F\u8336\uFF0C\u4E00\u6B3E\u53E4\u6811\u767D\u8336</p></div>
 ${Be("guide",De("Map",17)+"\u8BFB\u61C2\u8336\u533A","explainer")}</div>
 <div class="filters" role="group" aria-label="\u6309\u4EA7\u533A\u6216\u8336\u7C7B\u7B5B\u9009">${vf.map((e,t)=>Be("filter:"+t,e,t===n.filter?"selected":"","",'aria-pressed="'+(n.filter===t)+'"')).join("")}</div>
 <div class="grid">${Ge.filter(e=>!n.filter||[e.group,e.type].includes(vf[n.filter])).map(e=>Wt(bt(e.id),`<div class="cover">${qi(e.id)}${n.bag.includes(e.id)?"<span>"+De("Check",14)+"\u5DF2\u91C7</span>":""}</div>
 <div class="rowtext">${es(e.id)}<h2>${e.name}${De("ArrowUpRight",21)}</h2><small>${e.year} <span><span class="longtype">${e.type}</span><span class="shorttype">${e.white?"\u767D\u8336":"\u751F\u666E"}</span></span> / <span class="keepline">${e.group}</span></small>
 <p>${e.notes.map(t=>"<span>"+t+"</span>").join("<i>\xB7</i>")}</p></div>`,"tea-card")).join("")}</div>
 </div></section>`}function Ef(n){let e=n.bag,t=e.length>0;return`<section class="paper basket"><div class="inner">
 <div class="titleblock">${Rn("",2)}<div><h1>\u6211\u7684\u8336\u7BD3${en}<em>${e.length} / 6</em></h1><p>${e.length===6?"\u516D\u6B3E\u96C6\u9F50\u4E86\uFF0C\u6311\u4E24\u6B3E\u6765\u54C1\u4E00\u54C1\u3002":t?"\u91C7\u4E0B\u7684\u8336\uFF0C\u7559\u5728\u8FD9\u53F0\u8BBE\u5907\u4E0A\u3002":"\u8FD8\u6CA1\u91C7\u5230\u8336\uFF0C\u53BB\u4E34\u6CA7\u6458\u4E0B\u7B2C\u4E00\u679A\u5AE9\u82BD\u5427\u3002"}</p></div>
 ${t?Be("start",e.length<6?"\u7EE7\u7EED\u91C7\u8336":"\u6D4F\u89C8\u8336\u8C31","under"):""}</div>
 ${t?`<div class="bag-list">${[...e].reverse().map(A=>{let i=Ge[A];return`<div class="bag-row">${Wt(bt(A),qi(A)+`<div><h2>${i.name}</h2><p>${i.year} <span>${i.type}</span> / ${i.group}</p><p class="narrow bag-aroma">${i.notes.slice(0,2).join(" \xB7 ")}</p></div><span>${es(i.id)}${i.notes.join("\u3000\xB7\u3000")}</span>${De("ChevronRight",21)}`,"bag-item")+Be("remove:"+A,De("X",18),"remove","\u79FB\u51FA\u8336\u7BD3\uFF0C"+i.name)}</div>`}).join("")}</div><div class="cta-row">${Be("bagcompare",De("ArrowLeftRight")+(e.length>1?"\u5BF9\u6BD4\u6700\u8FD1\u4E24\u6B3E":"\u9009\u53E6\u4E00\u6B3E\u5BF9\u6BD4"),"cta primary")+Wt("map","\u8FD4\u56DE\u8336\u5C71"+De("ArrowRight",16),"under")}</div>`:`<div class="empty">${es(5)}<h2>\u4ECE\u4E00\u82BD\u4E24\u53F6\u5F00\u59CB</h2>${Be("start",De("Sprout")+"\u5F00\u59CB\u91C7\u8336","cta primary")+Wt("catalog","\u5148\u7FFB\u8336\u8C31"+De("ChevronRight",15),"under")}</div>`}
 </div></section>`}var Cn=["\u95FB\u9999","\u5165\u53E3","\u4F59\u97F5"],yl=[["\u7126\u7CD6 \xB7 \u6DE1\u70DF","\u9187\u539A \xB7 \u7518\u6DA6","\u7126\u7CD6\u7559\u9999"],["\u91CE\u871C \xB7 \u51B7\u6749","\u5FAE\u6DA9 \xB7 \u8F6C\u7518","\u5589\u95F4\u6E05\u51C9"],["\u6BEB\u9999 \xB7 \u82B1\u679C\u9999","\u7A20\u6ED1 \xB7 \u6E05\u723D","\u6E05\u751C\u6E10\u8D77"],["\u677E\u6797 \xB7 \u82B1\u871C","\u5148\u82E6 \xB7 \u540E\u751C","\u5C71\u91CE\u6C14\u60A0\u957F"],["\u91CE\u82B1 \xB7 \u871C\u7CD6","\u7A20\u6ED1 \xB7 \u56DE\u7518\u5FEB","\u51B7\u676F\u7559\u871C\u9999"],["\u871C\u9999 \xB7 \u5E7D\u5170","\u9971\u6EE1 \xB7 \u7EC6\u817B","\u5589\u97F5\u7EF5\u957F"]],_l=n=>["\u4E34\u6CA7","\u6613\u6B66","\u8DE8\u533A"][Ge[n].area],Ml=(n,e)=>Rf[n][e][1];function Sl(n,e){return yl[n][e].split(" \xB7 ").map(t=>`<span>${t}</span>`).join('<i aria-hidden="true"></i><span class="sr">\uFF0C</span>')}function bf(n){return Cn[n.phase]+"\u3002"+n.pair.map(e=>Ge[e].name+"\uFF0C"+yl[e][n.phase].replaceAll(" \xB7 ","\uFF0C")).join("\u3002")}function Tf(n){let e=n.pair.map(t=>Ge[t]);return`<section class="paper compare" aria-labelledby="comparison">
 <h1 id="comparison" class="sr">\u8336\u9999\u5BF9\u6BD4</h1>
 <div class="tea-table" data-moment="${n.phase}">
 <div class="table-light" aria-hidden="true">${Rn("west")}${Rn("east",1)}</div>
 <div class="ritual" role="group" aria-label="\u54C1\u9274\u9636\u6BB5" data-phase="${n.phase}">
 ${Cn.map((t,A)=>Be("phase:"+A,es([0,5,0][A],A)+t,"step","",'aria-pressed="'+(n.phase===A)+'"')).join("")}
 <div class="phase-line" aria-hidden="true"><i class="phase-knob"></i></div></div>
 <div class="couple">
 ${e.map((t,A)=>`<div class="serving" data-side="${A}" data-tea="${t.id}">
 <button type="button" data-action="choose:${A}" class="chooser" aria-haspopup="dialog" aria-label="\u66F4\u6362${A?"\u53F3":"\u5DE6"}\u4FA7\u8336\u54C1\uFF0C\u5F53\u524D\u4E3A${t.name}">
 <span class="tea-name-row"><span class="tea-label">${t.name}${De("ChevronDown",21,1.47)}</span><span class="area-mark" aria-hidden="true">${_l(t.id)}</span></span>
 <span class="porcelain" aria-hidden="true"><span class="cup-art">
 <canvas class="botanical" width="1050" height="810"></canvas>
 <span class="cast"></span>
 <canvas class="vessel" width="600" height="600"></canvas>
 <span class="vapor"><i></i><i></i><i></i></span><span class="cup-hover">\u6362\u8336</span></span></span>
 </button>
 <button type="button" class="flavour-toggle" data-action="read-pair" aria-expanded="false" aria-label="\u5C55\u5F00\u4E24\u676F\u54C1\u996E\u77ED\u53E5"><span class="flavours" role="group" aria-label="${t.name}\u7684${Cn[n.phase]}">${Sl(t.id,n.phase)}</span>${De("ChevronDown",15)}</button>
 <p class="sip-line" hidden>${Ml(t.id,n.phase)}</p>
 </div>`).join("")}
 ${Be("swap",De("ArrowLeftRight",24,1.45),"exchange","\u4EA4\u6362\u5DE6\u53F3\u4E24\u676F\u8336")}
 </div>
 <div class="table-foot">
 ${Be("play-round",De("Play",17)+"<span>\u54C1\u4E00\u8F6E</span>"+De("Pause",17),"play-round","",'aria-pressed="false" aria-label="\u81EA\u52A8\u54C1\u4E00\u8F6E\uFF0C\u4ECE\u95FB\u9999\u5230\u4F59\u97F5"')}
 <span class="divider" aria-hidden="true"></span>
 ${Be("another",De("Shuffle",19)+"\u6362\u4E00\u7EC4","another")}
 <span class="divider" aria-hidden="true"></span>
 ${Be("journal",De("BookOpen",20,1.5)+"\u54C1\u9274\u624B\u8BB0","journal","",'aria-haspopup="dialog"')}
 </div>
 <div class="sr" role="status" aria-live="polite" aria-atomic="true" id="sensory-status"></div>
 </div></section>`}function wf(n){let e=["nose","taste","finish"][n.phase];return`${Rn()}<h2 id="dialogtitle">\u54C1\u9274\u624B\u8BB0${en}</h2>
 <p class="insight">${mf(...n.pair)}</p>
 <div class="tasting-pages">${n.pair.map(t=>{let A=Ge[t];return`<article>
   ${Wt(bt(t),`<img src="${Tn(t,1)}" width="300" height="185" alt="${A.name}\u8336\u6C64\u5B9E\u62CD"><h3>${A.name}${De("ArrowUpRight",17)}</h3>`,"journal-link","\u54C1\u9274"+A.name)}
   <div class="provenance">${A.year}\u3000${A.type}<br>${A.where}</div>
   <p><b>${Cn[n.phase]}</b>${A[e]}</p>
   </article>`}).join("")}</div>`}function El(n,e,t=!1){return`${Rn()}<h2 id="dialogtitle">${t?"\u9009\u53E6\u4E00\u6B3E\u8336":"\u66F4\u6362"+(e?"\u53F3":"\u5DE6")+"\u4FA7\u8336\u54C1"}${en}</h2>
 <div class="pick-list">${Ge.map(A=>{let i=A.id===n.pair[e],r=A.id===n.pair[1-e],s=r?t?"\u5DF2\u9009":(e?"\u5DE6":"\u53F3")+"\u676F":i?"\u5F53\u524D":n.bag.includes(A.id)?"\u5DF2\u91C7":"";return Be("chooseitem:"+A.id,`<span class="sample">${qi(A.id)}${s?"<small>"+s+"</small>":""}</span><span class="sample-title">${A.name}</span><span class="sample-notes">${yl[A.id][t?0:n.phase]}</span>`,"choose-row","",r?"disabled":i?'aria-current="true"':"")}).join("")}</div>`}var wn=["\u5305\u88C5","\u8336\u6C64","\u5E72\u8336","\u8336\u56ED"],ts=["wrap","liquor","leaves","garden"],Rf=[[["\u7126\u7CD6\u91CC\u900F\u6DE1\u70DF","\u7EC6\u95FB\u8FD8\u6709\u82B1\u679C\u3001\u8702\u871C\u548C\u6728\u9999\u3002"],["\u9187\u539A\u4E2D\u6709\u9C9C\u751C","\u8336\u6C64\u751C\u6DA6\uFF0C\u5E26\u7740\u4E00\u80A1\u5CA9\u97F5\u3002"],["\u7126\u7CD6\u9999\u7559\u5F97\u4E45","\u54BD\u4E0B\u540E\u6728\u9999\u8FD8\u5728\uFF0C\u5589\u95F4\u4ECD\u7518\u6DA6\u3002"]],[["\u91CE\u871C\u4E0E\u51B7\u6749","\u62C6\u5F00\u68C9\u7EB8\u6709\u871C\u9999\uFF0C\u6CE1\u5F00\u900F\u51FA\u5E7D\u5170\u3002"],["\u5FAE\u6DA9\uFF0C\u5F88\u5FEB\u8F6C\u7518","\u4E2D\u6BB5\u6709\u9752\u6885\u7684\u9178\u3001\u8584\u8377\u7684\u51C9\u3002"],["\u4ECE\u6E05\u51C9\u5230\u51B0\u7CD6\u751C","\u524D\u51E0\u6CE1\u5589\u95F4\u6E05\u51C9\uFF0C\u540E\u6BB5\u6728\u9999\u6E10\u751C\u3002"]],[["\u82B1\u679C\u95F4\u7684\u6BEB\u9999","\u8336\u53F6\u6CE1\u5F00\uFF0C\u82B1\u679C\u6E10\u6D53\uFF0C\u6BEB\u9999\u4E0D\u6563\u3002"],["\u7A20\u6ED1\u5982\u7C73\u6C64","\u8336\u6C64\u9971\u6EE1\uFF0C\u5165\u53E3\u6E05\u723D\uFF0C\u82E6\u6DA9\u8F7B\u3002"],["\u6E05\u751C\u6162\u6162\u6765","\u8336\u6C64\u5165\u5589\uFF0C\u751C\u610F\u624D\u4E00\u70B9\u70B9\u6CDB\u8D77\u3002"]],[["\u677E\u6797\u91CC\u6709\u82B1\u871C","\u677E\u6797\u6C14\u606F\u6E05\u51BD\uFF0C\u7EC6\u95FB\u8FD8\u6709\u8349\u6728\u9999\u3002"],["\u5148\u82E6\uFF0C\u8F6C\u77AC\u56DE\u7518","\u8336\u6C64\u91D1\u9EC4\u6CB9\u4EAE\uFF0C\u5165\u53E3\u9971\u6EE1\u3002"],["\u5C71\u91CE\u6C14\u606F\u60A0\u957F","\u5341\u4F59\u6CE1\u540E\uFF0C\u5589\u95F4\u4ECD\u6709\u5C71\u6797\u7684\u6C14\u606F\u3002"]],[["\u5148\u95FB\u5C71\u91CE\u82B1\u9999","\u518D\u7EC6\u8FA8\uFF0C\u871C\u7CD6\u9999\u4E0E\u5170\u9999\u4EA4\u7EC7\u3002"],["\u7A20\u6ED1\uFF0C\u56DE\u7518\u5FEB","\u6C64\u8272\u6A59\u7EA2\uFF0C\u5165\u53E3\u9971\u6EE1\uFF0C\u751F\u6D25\u6301\u4E45\u3002"],["\u7B49\u7A7A\u676F\u51C9\u4E0B\u6765","\u518D\u95FB\u676F\u5E95\uFF0C\u871C\u9999\u6BD4\u70ED\u65F6\u66F4\u6E05\u695A\u3002"]],[["\u871C\u9999\u91CC\u900F\u5E7D\u5170","\u871C\u9999\u6700\u6D53\uFF0C\u5170\u9999\u82E5\u9690\u82E5\u73B0\u3002"],["\u9971\u6EE1\u800C\u7EC6\u817B","\u6C64\u8272\u91D1\u9EC4\uFF0C\u8F7B\u62BF\u4E00\u53E3\uFF0C\u8336\u6C64\u7EC6\u67D4\u3002"],["\u5589\u97F5\u7EF5\u957F","\u8336\u6C64\u54BD\u4E0B\u8BB8\u4E45\uFF0C\u5589\u95F4\u4ECD\u6709\u4F59\u97F5\u3002"]]],mh=["\u8336\u6811\u957F\u5728\u4E34\u6CA7\u9AD8\u5C71\u7684\u7802\u5CA9\u571F\u58E4\u91CC\uFF0C\u5468\u56F4\u6797\u6728\u73AF\u7ED5\u3002\u8336\u53F6\u4EE5\u4F20\u7EDF\u5DE5\u827A\u84B8\u538B\u6210\u4E03\u5B50\u997C\uFF0C\u4E00\u7B52\u4E03\u997C\u3002","\u4E34\u6CA7\u8336\u6797\u91CC\u7684\u53E4\u6811\u751F\u8336\u3002\u5E72\u8336\u58A8\u7EFF\u4E0E\u9752\u8910\u76F8\u95F4\uFF0C\u82BD\u53F6\u7C97\u58EE\u3002\u7528\u540C\u4E00\u53EA\u676F\u5B50\u8FDE\u559D\u51E0\u6CE1\uFF0C\u9999\u6C14\u4F1A\u6362\u597D\u51E0\u6B21\u3002","\u8FD9\u6B3E\u53E4\u6811\u767D\u8336\u4E5F\u53EB\u6708\u5149\u767D\u3002\u5E72\u8336\u4E00\u9762\u767D\u3001\u4E00\u9762\u6DF1\uFF0C\u50CF\u6708\u5149\u843D\u5728\u53F6\u7247\u4E0A\u3002\u516D\u6B3E\u8336\u4E2D\uFF0C\u53EA\u6709\u5B83\u662F\u767D\u8336\u3002","\u5C71\u6CB3\u5706\u878D\u7684\u4ECB\u7ECD\u63D0\u5230\u53CC\u96EA\u5C71\u8109\u4E0E\u6C5F\u5DDD\u3002\u7CFB\u5217\u8986\u76D6\u4E34\u6CA7\u3001\u897F\u53CC\u7248\u7EB3\u548C\u666E\u6D31\uFF0C\u8FD9\u6B3E\u8336\u7684\u5177\u4F53\u5C71\u5934\u4E0E\u7528\u6599\u6BD4\u4F8B\u672A\u5217\u660E\u3002","\u6CA7\u6C5F\u5370\u8C61\u5C5E\u4E8E\u8DE8\u533A\u7CFB\u5217\u3002\u8FD9\u4E00\u6B3E\u7684\u539F\u6599\u6765\u81EA\u4E34\u6CA7\u6F9C\u6CA7\u6C5F\u6D41\u57DF\u7684\u9AD8\u6D77\u62D4\u53E4\u8336\u6797\u3002\u7CFB\u5217\u8FD8\u6D89\u53CA\u897F\u53CC\u7248\u7EB3\u548C\u666E\u6D31\u3002","\u6613\u6B66\u5728\u4E91\u5357\u897F\u53CC\u7248\u7EB3\u52D0\u814A\u53BF\u3002\u5C71\u9AD8\u96FE\u91CD\uFF0C\u6797\u4E0B\u6E29\u70ED\u591A\u96E8\u3002\u8FD9\u997C\u8336\u7531\u6613\u6B66\u51E0\u4E2A\u5C0F\u4EA7\u533A\u7684\u53E4\u8336\u62FC\u914D\u800C\u6210\u3002"];function bl(n,e){let t=Ge[n];return[n===0||n===3?"\u540C\u6B3E\u5305\u88C5\u53C2\u8003\uFF0C\u62CD\u6444\u6279\u6B21\u53EF\u80FD\u4E0D\u540C":"\u8336\u997C\u5305\u88C5","\u8336\u6C64\u5B9E\u62CD","\u5E72\u8336\u5B9E\u62CD",t.area===2?"\u8336\u56ED\u98CE\u8C8C":IA[t.area].short+"\u8336\u56ED\u98CE\u8C8C"][e]}function Cf(n){let e=Ge[n.id],t=e.name.length>4;return`<div class="folio" tabindex="-1" data-variety="${e.slug}">
 <div class="detail-media" role="group" aria-label="${e.name}\u5B9E\u62CD">
 <div class="plate">
 ${Be("enlarge",wn.map((A,i)=>`<img class="proof" width="620" height="580" src="${Tn(e.id,i)}" alt="${e.name+A}\u5B9E\u62CD" data-shot="${i}" aria-hidden="${n.shot!==i}" fetchpriority="${n.shot===i?"high":"auto"}">`).join("")+`<span class="magnify">${De("ZoomIn",22,1.6)}</span>`,"hero-shot","\u653E\u5927"+wn[n.shot]+"\u5B9E\u62CD")}
 <div class="plate-count" aria-live="polite" aria-atomic="true"><span class="plate-no">${Jr(n.shot)}</span><i></i>04</div>
 <div class="turn-photo">${Be("plate-prev",De("ChevronLeft",23),"","\u4E0A\u4E00\u5F20\u5B9E\u62CD")+Be("plate-next",De("ChevronRight",23),"","\u4E0B\u4E00\u5F20\u5B9E\u62CD")}</div>
 <p class="plate-description" aria-live="polite">${bl(e.id,n.shot)}</p>
 </div>
 <div class="shots" role="group" aria-label="\u9009\u62E9\u5B9E\u62CD">
 ${wn.map((A,i)=>Be("shot:"+i,`<img width="98" height="54" alt="" src="${Tn(e.id,i)}"><span>${A}</span>`,"","",'aria-pressed="'+(n.shot===i)+'"')).join("")}
 </div>
 </div>
 <div class="detail-copy">
 <header class="book-heading ${t?"long-title":""}">
 ${$r(e.id,0,"folio-range")}
 <div class="signature"><h2 id="dialogtitle">${e.name}</h2><span class="book-seal" aria-hidden="true">\u5343\u74EF\u96EA</span></div>
 <div class="imprint"><span><em>${e.year}</em> \u5E74</span><i></i><span>${e.type}</span><i></i><span><em>${e.grams}</em> \u514B / \u997C</span></div>
 </header>
 <div class="reading">
 <div class="observations">
 ${Rf[e.id].map(([A,i],r)=>`<section class="sense">
 ${$r(e.id,r+1,"small-painting")}
 <div class="annotation"><h3><span>${Cn[r]}</span><i></i>${A}</h3><p>${i}</p></div>
 </section>`).join("")}
 </div>
 <details class="hometown" ${n.landOpen?"open":""}>
 <summary>${De("MountainSnow",22,1.45)}
 <span class="origin-label">${e.where}</span>
 <span class="origin-extra">${e.alt}</span>
 <span class="reveal"><span class="more-origin">${e.stages?"\u98CE\u571F\u4E0E\u8336\u5E8F":"\u770B\u98CE\u571F"}</span><span class="less-origin">\u6536\u8D77</span>${De("ChevronDown",18)}</span></summary>
 <div class="origin-story">
 ${Be("visit-garden",`<img width="126" height="96" alt="" src="${Tn(e.id,3)}">${De("ZoomIn",16)}`,"garden-link","\u653E\u5927\u8336\u56ED\u5B9E\u62CD")}
 <p>${mh[e.id]}</p>
 ${e.stages?"<dl>"+e.stages.map(([A,i])=>"<div><dt>"+A+"</dt><dd>"+i+"</dd></div>").join("")+"</dl>":""}
 </div></details>
 </div>
 </div>
 <footer class="folio-actions">${Be("pair:"+n.id,De("ArrowLeftRight",18)+"\u5BF9\u6BD4\u8336\u9999","cta primary")+(n.bag.includes(e.id)?Be("start",(n.bag.length===6?"\u516D\u6B3E\u8336\u8C31":"\u7EE7\u7EED\u91C7\u8336")+Zi,"under"):Wt(bt(e.id,"pick"),"\u5165\u5C71\u91C7\u8336"+Zi,"under"))}</footer>
 </div>`}function Tl(n){return`<h2 id="dialogtitle" class="sr">${Ge[n.id].name}\u5B9E\u62CD</h2><img width="1200" height="1000" src="${Tn(n.id,n.shot)}" alt="${Ge[n.id].name+wn[n.shot]}">
 <div>${Be("bigprev",De("ArrowLeft"),"circle","\u4E0A\u4E00\u5F20\u5B9E\u62CD")}<span>${wn[n.shot]}\u3000${n.shot+1} / 4</span>${Be("bignext",De("ArrowRight"),"circle","\u4E0B\u4E00\u5F20\u5B9E\u62CD")}</div>`}function Pf(n){return`${Rn()}<h2 id="dialogtitle">\u6F2B\u6E38\u6307\u5357${en}</h2><p>\u70B9\u5C71\u5934\u6216\u8336\u820D\uFF0C\u9009\u4E00\u6B3E\u8336\u3002\u8F7B\u70B9\u5AE9\u82BD\u6216\u5411\u4E0A\u63D0\uFF0C\u8336\u5C31\u4F1A\u843D\u5165\u8336\u7BD3\u3002\u5BF9\u6BD4\u65F6\uFF0C\u8F7B\u6ED1\u8336\u676F\u6362\u8336\uFF0C\u62D6\u52A8\u4E0A\u65B9\u5706\u70B9\u5207\u6362\u9636\u6BB5\u3002\u70B9\u300C\u54C1\u4E00\u8F6E\u300D\u8BA9\u4E24\u676F\u4ECE\u95FB\u9999\u4E00\u8DEF\u8D70\u5230\u4F59\u97F5\uFF0C\u70B9\u98CE\u5473\u8BCD\u53EF\u5C55\u5F00\u77ED\u53E5\u3002\u676F\u91CC\u7684\u6C64\u8272\u548C\u82B1\u679D\u662F\u793A\u610F\u56FE\uFF0C\u624B\u8BB0\u91CC\u53EF\u4EE5\u770B\u8336\u6C64\u5B9E\u62CD\u3002</p>
 <p class="webgl">\u62D6\u52A8\u5168\u666F\u6216\u53CC\u6307\u7F29\u653E\u3002\u8FDB\u5165 3D \u6C99\u76D8\u53EF\u4ECE\u5404\u9762\u770B\u8336\u5C71\u3002\u54C1\u9274\u9875\u80FD\u62D6\u52A8\u8336\u997C\uFF0C\u67E5\u770B\u5305\u88C5\u4E24\u9762\u3002</p>
 <p class="flatonly">\u5F53\u524D\u6D4F\u89C8\u5668\u4F7F\u7528\u9759\u6001\u5730\u56FE\uFF0C\u70B9\u5730\u6807\u6216\u91C7\u8336\u6309\u94AE\u4ECD\u53EF\u6536\u96C6\u516D\u6B3E\u8336\u3002</p>
 <h3>\u8336\u533A\u3001\u5C71\u5934\u548C\u8336\u540D\u600E\u4E48\u8BFB\uFF1F</h3>
 <p>\u201C\u4E34\u6CA7\u751C\u3001\u6613\u6B66\u67D4\u3001\u52D0\u6D77\u70C8\u201D\uFF0C\u4E0D\u59A8\u628A\u8FD9\u53E5\u8BDD\u5F53\u4F5C\u5C1D\u8336\u7684\u8D77\u70B9\u3002\u540C\u4E00\u7247\u8336\u533A\u91CC\uFF0C\u6BCF\u6B3E\u8336\u4E5F\u5404\u6709\u81EA\u5DF1\u7684\u5473\u9053\u3002\u6BD4\u5982\u540C\u5728\u4E34\u6CA7\uFF0C\u6C49\u98CE\u7684\u7126\u7CD6\u9999\u4E0E\u68EE\u6797\u6DF1\u5904\u7684\u6E05\u51C9\u611F\u5C31\u5F88\u4E0D\u540C\u3002</p><p>\u4E34\u6CA7\u662F\u4E00\u4E2A\u5927\u8336\u533A\u3002\u6613\u6B66\u548C\u52D0\u6D77\u90FD\u5728\u897F\u53CC\u7248\u7EB3\uFF0C\u6613\u6B66\u4E5F\u6070\u597D\u662F\u8FD9\u6B21\u4E00\u6B3E\u8336\u7684\u540D\u5B57\u3002\u52D0\u6D77\u662F\u8BA4\u8BC6\u8336\u533A\u7684\u53C2\u7167\uFF0C\u672C\u6B21\u516D\u6B3E\u6CA1\u6709\u5355\u5217\u52D0\u6D77\u8336\u3002</p>
 <p>\u4E34\u6CA7\u6536\u5F55\u6C49\u98CE\u3001\u68EE\u6797\u6DF1\u5904\u548C\u6708\u5149\u4ED9\u5B50\u7EFF\u5370\u3002\u6613\u6B66\u8FD9\u6B3E\u8336\u53D6\u81EA\u6613\u6B66\u591A\u4E2A\u5C0F\u4EA7\u533A\u3002\u6CB3\u8C37\u8336\u820D\u6536\u5F55\u5C71\u6CB3\u5706\u878D\u548C\u6CA7\u6C5F\u5370\u8C61\uFF0C\u4E24\u6B3E\u6240\u5C5E\u7CFB\u5217\u6D89\u53CA\u4E34\u6CA7\u3001\u897F\u53CC\u7248\u7EB3\u3001\u666E\u6D31\u3002\u7CFB\u5217\u8303\u56F4\u4E0D\u80FD\u76F4\u63A5\u63A8\u65AD\u51FA\u6BCF\u997C\u8336\u7684\u7528\u6599\u6BD4\u4F8B\u3002</p>
 <h3>\u5173\u4E8E\u8FD9\u5F20\u56FE</h3>
 <p>\u5C71\u666F\u662F\u4E91\u5357\u98CE\u571F\u7684\u827A\u672F\u793A\u610F\uFF0C\u5730\u6807\u7528\u4E8E\u9009\u8336\uFF0C\u4E0D\u4EE3\u8868\u771F\u5B9E\u5750\u6807\u3002\u91C7\u6458\u662F\u865A\u62DF\u4F53\u9A8C\u3002\u5E74\u4EFD\u3001\u89C4\u683C\u548C\u54C1\u9274\u63CF\u8FF0\u53D6\u81EA\u5343\u74EF\u96EA\u5404\u6B3E\u4EA7\u54C1\u4ECB\u7ECD\uFF0C\u8336\u9999\u611F\u53D7\u56E0\u4EBA\u800C\u5F02\u3002\u8336\u997C\u6A21\u578B\u53C2\u7167\u5B9E\u62CD\uFF0C\u90E8\u5206\u5305\u88C5\u4E3A\u540C\u6B3E\u4E0D\u540C\u6279\u6B21\uFF0C\u6613\u6B66\u8FB9\u7F18\u505A\u4E86\u8865\u7ED8\u3002</p>
 <p class="credits">\u5730\u7406\u53C2\u8003\u3000<a href="https://www.xsbn.gov.cn/lfw/fdzdgknr/xwfb/12945839.html" target="_blank" rel="noopener noreferrer">\u897F\u53CC\u7248\u7EB3\u5DDE\u6587\u5316\u548C\u65C5\u6E38\u5C40</a>\u3000<a href="https://www.ynrd.gov.cn/html/2026/gedirenda_1215/4048357.html?show=2025new" target="_blank" rel="noopener noreferrer">\u4E91\u5357\u4EBA\u5927\u7F51</a></p>
 <p class="dim">\u952E\u76D8\u53EF\u7528 Tab \u9009\u4E2D\u64CD\u4F5C\uFF0C\u65B9\u5411\u952E\u63A7\u5236\u89C6\u89D2\u6216\u6362\u8336\uFF0C+ / \u2212 \u7F29\u653E\uFF0CEsc \u8FD4\u56DE\u3002\u8336\u7BD3\u53EA\u5B58\u4E8E\u672C\u673A\u6D4F\u89C8\u5668\u3002</p>
 <div class="cta-row">${Be("close","\u77E5\u9053\u4E86"+De("ArrowRight",17),"cta primary")+Be("still",n?"\u6682\u505C\u753B\u9762\u52A8\u6001":"\u6062\u590D\u753B\u9762\u52A8\u6001","webgl under")}</div>`}var tu=0,lc=1,Au=2;var Pr=1,nu=2,RA=3,HA=0,Gt=1,yt=2,XA=0,Bn=1,cc=2,fc=3,uc=4,iu=5,cn=100,ru=101,su=102,au=103,ou=104,lu=200,cu=201,fu=202,uu=203,Ts=204,ws=205,du=206,hu=207,pu=208,mu=209,gu=210,xu=211,vu=212,yu=213,_u=214,na=0,ia=1,ra=2,Ln=3,sa=4,aa=5,oa=6,la=7,Fr=0,Mu=1,Su=2,WA=0,Eu=1,bu=2,Tu=3,wu=4,Ru=5,Cu=6,Pu=7;var dc=300,Xn=301,Wn=302,ca=303,fa=304,Dr=306,Rs=1e3,ln=1001,Cs=1002,Zt=1003,Fu=1004;var Ir=1005;var pA=1006,ua=1007;var gn=1008;var vA=1009,hc=1010,pc=1011,Pi=1012,da=1013,xn=1014,yA=1015,Fi=1016,ha=1017,pa=1018,Di=1020,mc=35902,gc=35899,xc=1021,vc=1022,aA=1023,yi=1026,Ii=1027,ma=1028,ga=1029,yc=1030,xa=1031;var va=1033,Ur=33776,Br=33777,Lr=33778,Nr=33779,ya=35840,_a=35841,Ma=35842,Sa=35843,Ea=36196,ba=37492,Ta=37496,wa=37808,Ra=37809,Ca=37810,Pa=37811,Fa=37812,Da=37813,Ia=37814,Ua=37815,Ba=37816,La=37817,Na=37818,Oa=37819,ka=37820,Ha=37821,za=36492,Ga=36494,Va=36495,Xa=36283,Wa=36284,Ya=36285,Qa=36286;var rr=2300,Ps=2301,Es=2302,ec=2400,tc=2401,Ac=2402;var Du=3200,Iu=3201;var Or=0,Uu=1,YA="",Bt="srgb",Nn="srgb-linear",sr="linear",At="srgb";var Un=7680;var nc=519,Bu=512,Lu=513,Nu=514,_c=515,Ou=516,ku=517,Hu=518,zu=519,ic=35044;var Mc="300 es",hA=2e3,ar=2001;var zA=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let A=this._listeners;A[e]===void 0&&(A[e]=[]),A[e].indexOf(t)===-1&&A[e].push(t)}hasEventListener(e,t){let A=this._listeners;return A===void 0?!1:A[e]!==void 0&&A[e].indexOf(t)!==-1}removeEventListener(e,t){let A=this._listeners;if(A===void 0)return;let i=A[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let A=t[e.type];if(A!==void 0){e.target=this;let i=A.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wl=Math.PI/180,Fs=180/Math.PI;function kr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,A=Math.random()*4294967295|0;return(It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[A&255]+It[A>>8&255]+It[A>>16&255]+It[A>>24&255]).toLowerCase()}function We(n,e,t){return Math.max(e,Math.min(t,n))}function xh(n,e){return(n%e+e)%e}function Rl(n,e,t){return(1-t)*n+t*e}function Ji(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var de=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,A=this.y,i=e.elements;return this.x=i[0]*t+i[3]*A+i[6],this.y=i[1]*t+i[4]*A+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(We(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let A=this.dot(e)/t;return Math.acos(We(A,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,A=this.y-e.y;return t*t+A*A}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let A=Math.cos(t),i=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*A-s*i+e.x,this.y=r*i+s*A+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rA=class{constructor(e=0,t=0,A=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=A,this._w=i}static slerpFlat(e,t,A,i,r,s,a){let o=A[i+0],l=A[i+1],c=A[i+2],u=A[i+3],d=r[s+0],h=r[s+1],m=r[s+2],g=r[s+3];if(a===0){e[t+0]=o,e[t+1]=l,e[t+2]=c,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=h,e[t+2]=m,e[t+3]=g;return}if(u!==g||o!==d||l!==h||c!==m){let p=1-a,f=o*d+l*h+c*m+u*g,S=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let b=Math.sqrt(y),R=Math.atan2(b,f*S);p=Math.sin(p*R)/b,a=Math.sin(a*R)/b}let x=a*S;if(o=o*p+d*x,l=l*p+h*x,c=c*p+m*x,u=u*p+g*x,p===1-a){let b=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=b,l*=b,c*=b,u*=b}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,A,i,r,s){let a=A[i],o=A[i+1],l=A[i+2],c=A[i+3],u=r[s],d=r[s+1],h=r[s+2],m=r[s+3];return e[t]=a*m+c*u+o*h-l*d,e[t+1]=o*m+c*d+l*u-a*h,e[t+2]=l*m+c*h+a*d-o*u,e[t+3]=c*m-a*u-o*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,A,i){return this._x=e,this._y=t,this._z=A,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let A=e._x,i=e._y,r=e._z,s=e._order,a=Math.cos,o=Math.sin,l=a(A/2),c=a(i/2),u=a(r/2),d=o(A/2),h=o(i/2),m=o(r/2);switch(s){case"XYZ":this._x=d*c*u+l*h*m,this._y=l*h*u-d*c*m,this._z=l*c*m+d*h*u,this._w=l*c*u-d*h*m;break;case"YXZ":this._x=d*c*u+l*h*m,this._y=l*h*u-d*c*m,this._z=l*c*m-d*h*u,this._w=l*c*u+d*h*m;break;case"ZXY":this._x=d*c*u-l*h*m,this._y=l*h*u+d*c*m,this._z=l*c*m+d*h*u,this._w=l*c*u-d*h*m;break;case"ZYX":this._x=d*c*u-l*h*m,this._y=l*h*u+d*c*m,this._z=l*c*m-d*h*u,this._w=l*c*u+d*h*m;break;case"YZX":this._x=d*c*u+l*h*m,this._y=l*h*u+d*c*m,this._z=l*c*m-d*h*u,this._w=l*c*u-d*h*m;break;case"XZY":this._x=d*c*u-l*h*m,this._y=l*h*u-d*c*m,this._z=l*c*m+d*h*u,this._w=l*c*u+d*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let A=t/2,i=Math.sin(A);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(A),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,A=t[0],i=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10],d=A+a+u;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(c-o)*h,this._y=(r-l)*h,this._z=(s-i)*h}else if(A>a&&A>u){let h=2*Math.sqrt(1+A-a-u);this._w=(c-o)/h,this._x=.25*h,this._y=(i+s)/h,this._z=(r+l)/h}else if(a>u){let h=2*Math.sqrt(1+a-A-u);this._w=(r-l)/h,this._x=(i+s)/h,this._y=.25*h,this._z=(o+c)/h}else{let h=2*Math.sqrt(1+u-A-a);this._w=(s-i)/h,this._x=(r+l)/h,this._y=(o+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let A=e.dot(t)+1;return A<1e-8?(A=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=A):(this._x=0,this._y=-e.z,this._z=e.y,this._w=A)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=A),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let A=this.angleTo(e);if(A===0)return this;let i=Math.min(1,t/A);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let A=e._x,i=e._y,r=e._z,s=e._w,a=t._x,o=t._y,l=t._z,c=t._w;return this._x=A*c+s*a+i*l-r*o,this._y=i*c+s*o+r*a-A*l,this._z=r*c+s*l+A*o-i*a,this._w=s*c-A*a-i*o-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let A=this._x,i=this._y,r=this._z,s=this._w,a=s*e._w+A*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=A,this._y=i,this._z=r,this;let o=1-a*a;if(o<=Number.EPSILON){let h=1-t;return this._w=h*s+t*this._w,this._x=h*A+t*this._x,this._y=h*i+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,a),u=Math.sin((1-t)*c)/l,d=Math.sin(t*c)/l;return this._w=s*u+this._w*d,this._x=A*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,A){return this.copy(e).slerp(t,A)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),A=Math.random(),i=Math.sqrt(1-A),r=Math.sqrt(A);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,t=0,A=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=A}set(e,t,A){return A===void 0&&(A=this.z),this.x=e,this.y=t,this.z=A,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ff.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,A=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*A+r[6]*i,this.y=r[1]*t+r[4]*A+r[7]*i,this.z=r[2]*t+r[5]*A+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,A=this.y,i=this.z,r=e.elements,s=1/(r[3]*t+r[7]*A+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*A+r[8]*i+r[12])*s,this.y=(r[1]*t+r[5]*A+r[9]*i+r[13])*s,this.z=(r[2]*t+r[6]*A+r[10]*i+r[14])*s,this}applyQuaternion(e){let t=this.x,A=this.y,i=this.z,r=e.x,s=e.y,a=e.z,o=e.w,l=2*(s*i-a*A),c=2*(a*t-r*i),u=2*(r*A-s*t);return this.x=t+o*l+s*u-a*c,this.y=A+o*c+a*l-r*u,this.z=i+o*u+r*c-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,A=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*A+r[8]*i,this.y=r[1]*t+r[5]*A+r[9]*i,this.z=r[2]*t+r[6]*A+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(We(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this.z=e.z+(t.z-e.z)*A,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let A=e.x,i=e.y,r=e.z,s=t.x,a=t.y,o=t.z;return this.x=i*o-r*a,this.y=r*s-A*o,this.z=A*a-i*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let A=e.dot(this)/t;return this.copy(e).multiplyScalar(A)}projectOnPlane(e){return Cl.copy(this).projectOnVector(e),this.sub(Cl)}reflect(e){return this.sub(Cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let A=this.dot(e)/t;return Math.acos(We(A,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,A=this.y-e.y,i=this.z-e.z;return t*t+A*A+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,A){let i=Math.sin(t)*e;return this.x=i*Math.sin(A),this.y=Math.cos(t)*e,this.z=i*Math.cos(A),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,A){return this.x=e*Math.sin(t),this.y=A,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),A=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=A,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,A=Math.sqrt(1-t*t);return this.x=A*Math.cos(e),this.y=t,this.z=A*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cl=new U,Ff=new rA,ze=class n{constructor(e,t,A,i,r,s,a,o,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,A,i,r,s,a,o,l)}set(e,t,A,i,r,s,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=r,c[5]=o,c[6]=A,c[7]=s,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,A=e.elements;return t[0]=A[0],t[1]=A[1],t[2]=A[2],t[3]=A[3],t[4]=A[4],t[5]=A[5],t[6]=A[6],t[7]=A[7],t[8]=A[8],this}extractBasis(e,t,A){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),A.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let A=e.elements,i=t.elements,r=this.elements,s=A[0],a=A[3],o=A[6],l=A[1],c=A[4],u=A[7],d=A[2],h=A[5],m=A[8],g=i[0],p=i[3],f=i[6],S=i[1],y=i[4],x=i[7],b=i[2],R=i[5],C=i[8];return r[0]=s*g+a*S+o*b,r[3]=s*p+a*y+o*R,r[6]=s*f+a*x+o*C,r[1]=l*g+c*S+u*b,r[4]=l*p+c*y+u*R,r[7]=l*f+c*x+u*C,r[2]=d*g+h*S+m*b,r[5]=d*p+h*y+m*R,r[8]=d*f+h*x+m*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],A=e[1],i=e[2],r=e[3],s=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*s*c-t*a*l-A*r*c+A*a*o+i*r*l-i*s*o}invert(){let e=this.elements,t=e[0],A=e[1],i=e[2],r=e[3],s=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=c*s-a*l,d=a*o-c*r,h=l*r-s*o,m=t*u+A*d+i*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(i*l-c*A)*g,e[2]=(a*A-i*s)*g,e[3]=d*g,e[4]=(c*t-i*o)*g,e[5]=(i*r-a*t)*g,e[6]=h*g,e[7]=(A*o-l*t)*g,e[8]=(s*t-A*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,A,i,r,s,a){let o=Math.cos(r),l=Math.sin(r);return this.set(A*o,A*l,-A*(o*s+l*a)+s+e,-i*l,i*o,-i*(-l*s+o*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,-A,0,A,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,A=e.elements;for(let i=0;i<9;i++)if(t[i]!==A[i])return!1;return!0}fromArray(e,t=0){for(let A=0;A<9;A++)this.elements[A]=e[A+t];return this}toArray(e=[],t=0){let A=this.elements;return e[t]=A[0],e[t+1]=A[1],e[t+2]=A[2],e[t+3]=A[3],e[t+4]=A[4],e[t+5]=A[5],e[t+6]=A[6],e[t+7]=A[7],e[t+8]=A[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new ze;function Sc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _i(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gu(){let n=_i("canvas");return n.style.display="block",n}var Df={};function Mi(n){n in Df||(Df[n]=!0,console.warn(n))}function Vu(n,e,t){return new Promise(function(A,i){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:A()}}setTimeout(r,t)})}var If=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uf=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vh(){let n={enabled:!0,workingColorSpace:Nn,spaces:{},convert:function(i,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===At&&(i.r=kA(i.r),i.g=kA(i.g),i.b=kA(i.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===At&&(i.r=vi(i.r),i.g=vi(i.g),i.b=vi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===YA?sr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,s){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Mi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Mi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],A=[.3127,.329];return n.define({[Nn]:{primaries:e,whitePoint:A,transfer:sr,toXYZ:If,fromXYZ:Uf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:A,transfer:At,toXYZ:If,fromXYZ:Uf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),n}var Ke=vh();function kA(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ri,Ds=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let A;if(e instanceof HTMLCanvasElement)A=e;else{ri===void 0&&(ri=_i("canvas")),ri.width=e.width,ri.height=e.height;let i=ri.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),A=ri}return A.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_i("canvas");t.width=e.width,t.height=e.height;let A=t.getContext("2d");A.drawImage(e,0,0,e.width,e.height);let i=A.getImageData(0,0,e.width,e.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=kA(r[s]/255)*255;return A.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let A=0;A<t.length;A++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[A]=Math.floor(kA(t[A]/255)*255):t[A]=kA(t[A]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yh=0,Si=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=kr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let A={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,a=i.length;s<a;s++)i[s].isDataTexture?r.push(Fl(i[s].image)):r.push(Fl(i[s]))}else r=Fl(i);A.url=r}return t||(e.images[this.uuid]=A),A}};function Fl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ds.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _h=0,Dl=new U,Ht=class n extends zA{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,A=ln,i=ln,r=pA,s=gn,a=aA,o=vA,l=n.DEFAULT_ANISOTROPY,c=YA){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=kr(),this.name="",this.source=new Si(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=A,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Dl).x}get height(){return this.source.getSize(Dl).y}get depth(){return this.source.getSize(Dl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let A=e[t];if(A===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&A&&i.isVector2&&A.isVector2||i&&A&&i.isVector3&&A.isVector3||i&&A&&i.isMatrix3&&A.isMatrix3?i.copy(A):this[t]=A}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let A={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(A.userData=this.userData),t||(e.textures[this.uuid]=A),A}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rs:e.x=e.x-Math.floor(e.x);break;case ln:e.x=e.x<0?0:1;break;case Cs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rs:e.y=e.y-Math.floor(e.y);break;case ln:e.y=e.y<0?0:1;break;case Cs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=dc;Ht.DEFAULT_ANISOTROPY=1;var dt=class n{constructor(e=0,t=0,A=0,i=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=A,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,A,i){return this.x=e,this.y=t,this.z=A,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,A=this.y,i=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*A+s[8]*i+s[12]*r,this.y=s[1]*t+s[5]*A+s[9]*i+s[13]*r,this.z=s[2]*t+s[6]*A+s[10]*i+s[14]*r,this.w=s[3]*t+s[7]*A+s[11]*i+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,A,i,r,o=e.elements,l=o[0],c=o[4],u=o[8],d=o[1],h=o[5],m=o[9],g=o[2],p=o[6],f=o[10];if(Math.abs(c-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+p)<.1&&Math.abs(l+h+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(h+1)/2,b=(f+1)/2,R=(c+d)/4,C=(u+g)/4,F=(m+p)/4;return y>x&&y>b?y<.01?(A=0,i=.707106781,r=.707106781):(A=Math.sqrt(y),i=R/A,r=C/A):x>b?x<.01?(A=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),A=R/i,r=F/i):b<.01?(A=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),A=C/r,i=F/r),this.set(A,i,r,t),this}let S=Math.sqrt((p-m)*(p-m)+(u-g)*(u-g)+(d-c)*(d-c));return Math.abs(S)<.001&&(S=1),this.x=(p-m)/S,this.y=(u-g)/S,this.z=(d-c)/S,this.w=Math.acos((l+h+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let A=this.length();return this.divideScalar(A||1).multiplyScalar(We(A,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,A){return this.x=e.x+(t.x-e.x)*A,this.y=e.y+(t.y-e.y)*A,this.z=e.z+(t.z-e.z)*A,this.w=e.w+(t.w-e.w)*A,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Is=class extends zA{constructor(e=1,t=1,A={}){super(),A=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pA,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},A),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=A.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let i={width:e,height:t,depth:A.depth},r=new Ht(i);this.textures=[];let s=A.count;for(let a=0;a<s;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(A),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=A.depthTexture,this.samples=A.samples,this.multiview=A.multiview}_setTextureOptions(e={}){let t={minFilter:pA,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let A=0;A<this.textures.length;A++)this.textures[A].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,A=1){if(this.width!==e||this.height!==t||this.depth!==A){this.width=e,this.height=t,this.depth=A;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=A,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,A=e.textures.length;t<A;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Si(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bA=class extends Is{constructor(e=1,t=1,A={}){super(e,t,A),this.isWebGLRenderTarget=!0}},or=class extends Ht{constructor(e=null,t=1,A=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:A,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Us=class extends Ht{constructor(e=null,t=1,A=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:A,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var TA=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,A=e.length;t<A;t+=3)this.expandByPoint(fA.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,A=e.count;t<A;t++)this.expandByPoint(fA.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,A=e.length;t<A;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let A=fA.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(A),this.max.copy(e).add(A),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let A=e.geometry;if(A!==void 0){let r=A.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=r.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,fA):fA.fromBufferAttribute(r,s),fA.applyMatrix4(e.matrixWorld),this.expandByPoint(fA);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),As.copy(e.boundingBox)):(A.boundingBox===null&&A.computeBoundingBox(),As.copy(A.boundingBox)),As.applyMatrix4(e.matrixWorld),this.union(As)}let i=e.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fA),fA.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,A;return e.normal.x>0?(t=e.normal.x*this.min.x,A=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,A=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,A+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,A+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,A+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,A+=e.normal.z*this.min.z),t<=-e.constant&&A>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ji),ns.subVectors(this.max,ji),si.subVectors(e.a,ji),ai.subVectors(e.b,ji),oi.subVectors(e.c,ji),tn.subVectors(ai,si),An.subVectors(oi,ai),Pn.subVectors(si,oi);let t=[0,-tn.z,tn.y,0,-An.z,An.y,0,-Pn.z,Pn.y,tn.z,0,-tn.x,An.z,0,-An.x,Pn.z,0,-Pn.x,-tn.y,tn.x,0,-An.y,An.x,0,-Pn.y,Pn.x,0];return!Il(t,si,ai,oi,ns)||(t=[1,0,0,0,1,0,0,0,1],!Il(t,si,ai,oi,ns))?!1:(is.crossVectors(tn,An),t=[is.x,is.y,is.z],Il(t,si,ai,oi,ns))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fA).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fA).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(UA[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),UA[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),UA[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),UA[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),UA[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),UA[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),UA[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),UA[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(UA),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},UA=[new U,new U,new U,new U,new U,new U,new U,new U],fA=new U,As=new TA,si=new U,ai=new U,oi=new U,tn=new U,An=new U,Pn=new U,ji=new U,ns=new U,is=new U,Fn=new U;function Il(n,e,t,A,i){for(let r=0,s=n.length-3;r<=s;r+=3){Fn.fromArray(n,r);let a=i.x*Math.abs(Fn.x)+i.y*Math.abs(Fn.y)+i.z*Math.abs(Fn.z),o=e.dot(Fn),l=t.dot(Fn),c=A.dot(Fn);if(Math.max(-Math.max(o,l,c),Math.min(o,l,c))>a)return!1}return!0}var Mh=new TA,Ki=new U,Ul=new U,GA=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let A=this.center;t!==void 0?A.copy(t):Mh.setFromPoints(e).getCenter(A);let i=0;for(let r=0,s=e.length;r<s;r++)i=Math.max(i,A.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let A=this.center.distanceToSquared(e);return t.copy(e),A>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ki.subVectors(e,this.center);let t=Ki.lengthSq();if(t>this.radius*this.radius){let A=Math.sqrt(t),i=(A-this.radius)*.5;this.center.addScaledVector(Ki,i/A),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ki.copy(e.center).add(Ul)),this.expandByPoint(Ki.copy(e.center).sub(Ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},BA=new U,Bl=new U,rs=new U,nn=new U,Ll=new U,ss=new U,Nl=new U,lr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,BA)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let A=t.dot(this.direction);return A<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,A)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=BA.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(BA.copy(this.origin).addScaledVector(this.direction,t),BA.distanceToSquared(e))}distanceSqToSegment(e,t,A,i){Bl.copy(e).add(t).multiplyScalar(.5),rs.copy(t).sub(e).normalize(),nn.copy(this.origin).sub(Bl);let r=e.distanceTo(t)*.5,s=-this.direction.dot(rs),a=nn.dot(this.direction),o=-nn.dot(rs),l=nn.lengthSq(),c=Math.abs(1-s*s),u,d,h,m;if(c>0)if(u=s*o-a,d=s*a-o,m=r*c,u>=0)if(d>=-m)if(d<=m){let g=1/c;u*=g,d*=g,h=u*(u+s*d+2*a)+d*(s*u+d+2*o)+l}else d=r,u=Math.max(0,-(s*d+a)),h=-u*u+d*(d+2*o)+l;else d=-r,u=Math.max(0,-(s*d+a)),h=-u*u+d*(d+2*o)+l;else d<=-m?(u=Math.max(0,-(-s*r+a)),d=u>0?-r:Math.min(Math.max(-r,-o),r),h=-u*u+d*(d+2*o)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-o),r),h=d*(d+2*o)+l):(u=Math.max(0,-(s*r+a)),d=u>0?r:Math.min(Math.max(-r,-o),r),h=-u*u+d*(d+2*o)+l);else d=s>0?-r:r,u=Math.max(0,-(s*d+a)),h=-u*u+d*(d+2*o)+l;return A&&A.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Bl).addScaledVector(rs,d),h}intersectSphere(e,t){BA.subVectors(e.center,this.origin);let A=BA.dot(this.direction),i=BA.dot(BA)-A*A,r=e.radius*e.radius;if(i>r)return null;let s=Math.sqrt(r-i),a=A-s,o=A+s;return o<0?null:a<0?this.at(o,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let A=-(this.origin.dot(e.normal)+e.constant)/t;return A>=0?A:null}intersectPlane(e,t){let A=this.distanceToPlane(e);return A===null?null:this.at(A,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let A,i,r,s,a,o,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(A=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(A=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),c>=0?(r=(e.min.y-d.y)*c,s=(e.max.y-d.y)*c):(r=(e.max.y-d.y)*c,s=(e.min.y-d.y)*c),A>s||r>i||((r>A||isNaN(A))&&(A=r),(s<i||isNaN(i))&&(i=s),u>=0?(a=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u),A>o||a>i)||((a>A||A!==A)&&(A=a),(o<i||i!==i)&&(i=o),i<0)?null:this.at(A>=0?A:i,t)}intersectsBox(e){return this.intersectBox(e,BA)!==null}intersectTriangle(e,t,A,i,r){Ll.subVectors(t,e),ss.subVectors(A,e),Nl.crossVectors(Ll,ss);let s=this.direction.dot(Nl),a;if(s>0){if(i)return null;a=1}else if(s<0)a=-1,s=-s;else return null;nn.subVectors(this.origin,e);let o=a*this.direction.dot(ss.crossVectors(nn,ss));if(o<0)return null;let l=a*this.direction.dot(Ll.cross(nn));if(l<0||o+l>s)return null;let c=-a*nn.dot(Nl);return c<0?null:this.at(c/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class n{constructor(e,t,A,i,r,s,a,o,l,c,u,d,h,m,g,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,A,i,r,s,a,o,l,c,u,d,h,m,g,p)}set(e,t,A,i,r,s,a,o,l,c,u,d,h,m,g,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=A,f[12]=i,f[1]=r,f[5]=s,f[9]=a,f[13]=o,f[2]=l,f[6]=c,f[10]=u,f[14]=d,f[3]=h,f[7]=m,f[11]=g,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,A=e.elements;return t[0]=A[0],t[1]=A[1],t[2]=A[2],t[3]=A[3],t[4]=A[4],t[5]=A[5],t[6]=A[6],t[7]=A[7],t[8]=A[8],t[9]=A[9],t[10]=A[10],t[11]=A[11],t[12]=A[12],t[13]=A[13],t[14]=A[14],t[15]=A[15],this}copyPosition(e){let t=this.elements,A=e.elements;return t[12]=A[12],t[13]=A[13],t[14]=A[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,A){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),A.setFromMatrixColumn(this,2),this}makeBasis(e,t,A){return this.set(e.x,t.x,A.x,0,e.y,t.y,A.y,0,e.z,t.z,A.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,A=e.elements,i=1/li.setFromMatrixColumn(e,0).length(),r=1/li.setFromMatrixColumn(e,1).length(),s=1/li.setFromMatrixColumn(e,2).length();return t[0]=A[0]*i,t[1]=A[1]*i,t[2]=A[2]*i,t[3]=0,t[4]=A[4]*r,t[5]=A[5]*r,t[6]=A[6]*r,t[7]=0,t[8]=A[8]*s,t[9]=A[9]*s,t[10]=A[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,A=e.x,i=e.y,r=e.z,s=Math.cos(A),a=Math.sin(A),o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=s*c,h=s*u,m=a*c,g=a*u;t[0]=o*c,t[4]=-o*u,t[8]=l,t[1]=h+m*l,t[5]=d-g*l,t[9]=-a*o,t[2]=g-d*l,t[6]=m+h*l,t[10]=s*o}else if(e.order==="YXZ"){let d=o*c,h=o*u,m=l*c,g=l*u;t[0]=d+g*a,t[4]=m*a-h,t[8]=s*l,t[1]=s*u,t[5]=s*c,t[9]=-a,t[2]=h*a-m,t[6]=g+d*a,t[10]=s*o}else if(e.order==="ZXY"){let d=o*c,h=o*u,m=l*c,g=l*u;t[0]=d-g*a,t[4]=-s*u,t[8]=m+h*a,t[1]=h+m*a,t[5]=s*c,t[9]=g-d*a,t[2]=-s*l,t[6]=a,t[10]=s*o}else if(e.order==="ZYX"){let d=s*c,h=s*u,m=a*c,g=a*u;t[0]=o*c,t[4]=m*l-h,t[8]=d*l+g,t[1]=o*u,t[5]=g*l+d,t[9]=h*l-m,t[2]=-l,t[6]=a*o,t[10]=s*o}else if(e.order==="YZX"){let d=s*o,h=s*l,m=a*o,g=a*l;t[0]=o*c,t[4]=g-d*u,t[8]=m*u+h,t[1]=u,t[5]=s*c,t[9]=-a*c,t[2]=-l*c,t[6]=h*u+m,t[10]=d-g*u}else if(e.order==="XZY"){let d=s*o,h=s*l,m=a*o,g=a*l;t[0]=o*c,t[4]=-u,t[8]=l*c,t[1]=d*u+g,t[5]=s*c,t[9]=h*u-m,t[2]=m*u-h,t[6]=a*c,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sh,e,Eh)}lookAt(e,t,A){let i=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),rn.crossVectors(A,$t),rn.lengthSq()===0&&(Math.abs(A.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),rn.crossVectors(A,$t)),rn.normalize(),as.crossVectors($t,rn),i[0]=rn.x,i[4]=as.x,i[8]=$t.x,i[1]=rn.y,i[5]=as.y,i[9]=$t.y,i[2]=rn.z,i[6]=as.z,i[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let A=e.elements,i=t.elements,r=this.elements,s=A[0],a=A[4],o=A[8],l=A[12],c=A[1],u=A[5],d=A[9],h=A[13],m=A[2],g=A[6],p=A[10],f=A[14],S=A[3],y=A[7],x=A[11],b=A[15],R=i[0],C=i[4],F=i[8],_=i[12],M=i[1],T=i[5],P=i[9],I=i[13],B=i[2],k=i[6],L=i[10],Z=i[14],G=i[3],$=i[7],re=i[11],xe=i[15];return r[0]=s*R+a*M+o*B+l*G,r[4]=s*C+a*T+o*k+l*$,r[8]=s*F+a*P+o*L+l*re,r[12]=s*_+a*I+o*Z+l*xe,r[1]=c*R+u*M+d*B+h*G,r[5]=c*C+u*T+d*k+h*$,r[9]=c*F+u*P+d*L+h*re,r[13]=c*_+u*I+d*Z+h*xe,r[2]=m*R+g*M+p*B+f*G,r[6]=m*C+g*T+p*k+f*$,r[10]=m*F+g*P+p*L+f*re,r[14]=m*_+g*I+p*Z+f*xe,r[3]=S*R+y*M+x*B+b*G,r[7]=S*C+y*T+x*k+b*$,r[11]=S*F+y*P+x*L+b*re,r[15]=S*_+y*I+x*Z+b*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],A=e[4],i=e[8],r=e[12],s=e[1],a=e[5],o=e[9],l=e[13],c=e[2],u=e[6],d=e[10],h=e[14],m=e[3],g=e[7],p=e[11],f=e[15];return m*(+r*o*u-i*l*u-r*a*d+A*l*d+i*a*h-A*o*h)+g*(+t*o*h-t*l*d+r*s*d-i*s*h+i*l*c-r*o*c)+p*(+t*l*u-t*a*h-r*s*u+A*s*h+r*a*c-A*l*c)+f*(-i*a*c-t*o*u+t*a*d+i*s*u-A*s*d+A*o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,A){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=A),this}invert(){let e=this.elements,t=e[0],A=e[1],i=e[2],r=e[3],s=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=e[9],d=e[10],h=e[11],m=e[12],g=e[13],p=e[14],f=e[15],S=u*p*l-g*d*l+g*o*h-a*p*h-u*o*f+a*d*f,y=m*d*l-c*p*l-m*o*h+s*p*h+c*o*f-s*d*f,x=c*g*l-m*u*l+m*a*h-s*g*h-c*a*f+s*u*f,b=m*u*o-c*g*o-m*a*d+s*g*d+c*a*p-s*u*p,R=t*S+A*y+i*x+r*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return e[0]=S*C,e[1]=(g*d*r-u*p*r-g*i*h+A*p*h+u*i*f-A*d*f)*C,e[2]=(a*p*r-g*o*r+g*i*l-A*p*l-a*i*f+A*o*f)*C,e[3]=(u*o*r-a*d*r-u*i*l+A*d*l+a*i*h-A*o*h)*C,e[4]=y*C,e[5]=(c*p*r-m*d*r+m*i*h-t*p*h-c*i*f+t*d*f)*C,e[6]=(m*o*r-s*p*r-m*i*l+t*p*l+s*i*f-t*o*f)*C,e[7]=(s*d*r-c*o*r+c*i*l-t*d*l-s*i*h+t*o*h)*C,e[8]=x*C,e[9]=(m*u*r-c*g*r-m*A*h+t*g*h+c*A*f-t*u*f)*C,e[10]=(s*g*r-m*a*r+m*A*l-t*g*l-s*A*f+t*a*f)*C,e[11]=(c*a*r-s*u*r-c*A*l+t*u*l+s*A*h-t*a*h)*C,e[12]=b*C,e[13]=(c*g*i-m*u*i+m*A*d-t*g*d-c*A*p+t*u*p)*C,e[14]=(m*a*i-s*g*i-m*A*o+t*g*o+s*A*p-t*a*p)*C,e[15]=(s*u*i-c*a*i+c*A*o-t*u*o-s*A*d+t*a*d)*C,this}scale(e){let t=this.elements,A=e.x,i=e.y,r=e.z;return t[0]*=A,t[4]*=i,t[8]*=r,t[1]*=A,t[5]*=i,t[9]*=r,t[2]*=A,t[6]*=i,t[10]*=r,t[3]*=A,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],A=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,A,i))}makeTranslation(e,t,A){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,A,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),A=Math.sin(e);return this.set(1,0,0,0,0,t,-A,0,0,A,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,0,A,0,0,1,0,0,-A,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),A=Math.sin(e);return this.set(t,-A,0,0,A,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let A=Math.cos(t),i=Math.sin(t),r=1-A,s=e.x,a=e.y,o=e.z,l=r*s,c=r*a;return this.set(l*s+A,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+A,c*o-i*s,0,l*o-i*a,c*o+i*s,r*o*o+A,0,0,0,0,1),this}makeScale(e,t,A){return this.set(e,0,0,0,0,t,0,0,0,0,A,0,0,0,0,1),this}makeShear(e,t,A,i,r,s){return this.set(1,A,r,0,e,1,s,0,t,i,1,0,0,0,0,1),this}compose(e,t,A){let i=this.elements,r=t._x,s=t._y,a=t._z,o=t._w,l=r+r,c=s+s,u=a+a,d=r*l,h=r*c,m=r*u,g=s*c,p=s*u,f=a*u,S=o*l,y=o*c,x=o*u,b=A.x,R=A.y,C=A.z;return i[0]=(1-(g+f))*b,i[1]=(h+x)*b,i[2]=(m-y)*b,i[3]=0,i[4]=(h-x)*R,i[5]=(1-(d+f))*R,i[6]=(p+S)*R,i[7]=0,i[8]=(m+y)*C,i[9]=(p-S)*C,i[10]=(1-(d+g))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,A){let i=this.elements,r=li.set(i[0],i[1],i[2]).length(),s=li.set(i[4],i[5],i[6]).length(),a=li.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],uA.copy(this);let l=1/r,c=1/s,u=1/a;return uA.elements[0]*=l,uA.elements[1]*=l,uA.elements[2]*=l,uA.elements[4]*=c,uA.elements[5]*=c,uA.elements[6]*=c,uA.elements[8]*=u,uA.elements[9]*=u,uA.elements[10]*=u,t.setFromRotationMatrix(uA),A.x=r,A.y=s,A.z=a,this}makePerspective(e,t,A,i,r,s,a=hA,o=!1){let l=this.elements,c=2*r/(t-e),u=2*r/(A-i),d=(t+e)/(t-e),h=(A+i)/(A-i),m,g;if(o)m=r/(s-r),g=s*r/(s-r);else if(a===hA)m=-(s+r)/(s-r),g=-2*s*r/(s-r);else if(a===ar)m=-s/(s-r),g=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,A,i,r,s,a=hA,o=!1){let l=this.elements,c=2/(t-e),u=2/(A-i),d=-(t+e)/(t-e),h=-(A+i)/(A-i),m,g;if(o)m=1/(s-r),g=s/(s-r);else if(a===hA)m=-2/(s-r),g=-(s+r)/(s-r);else if(a===ar)m=-1/(s-r),g=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,A=e.elements;for(let i=0;i<16;i++)if(t[i]!==A[i])return!1;return!0}fromArray(e,t=0){for(let A=0;A<16;A++)this.elements[A]=e[A+t];return this}toArray(e=[],t=0){let A=this.elements;return e[t]=A[0],e[t+1]=A[1],e[t+2]=A[2],e[t+3]=A[3],e[t+4]=A[4],e[t+5]=A[5],e[t+6]=A[6],e[t+7]=A[7],e[t+8]=A[8],e[t+9]=A[9],e[t+10]=A[10],e[t+11]=A[11],e[t+12]=A[12],e[t+13]=A[13],e[t+14]=A[14],e[t+15]=A[15],e}},li=new U,uA=new nt,Sh=new U(0,0,0),Eh=new U(1,1,1),rn=new U,as=new U,$t=new U,Bf=new nt,Lf=new rA,zt=class n{constructor(e=0,t=0,A=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=A,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,A,i=this._order){return this._x=e,this._y=t,this._z=A,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,A=!0){let i=e.elements,r=i[0],s=i[4],a=i[8],o=i[1],l=i[5],c=i[9],u=i[2],d=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-We(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,A===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,A){return Bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bf,t,A)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lf.setFromEuler(this),this.setFromQuaternion(Lf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zt.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bh=0,Nf=new U,ci=new rA,LA=new nt,os=new U,$i=new U,Th=new U,wh=new rA,Of=new U(1,0,0),kf=new U(0,1,0),Hf=new U(0,0,1),zf={type:"added"},Rh={type:"removed"},fi={type:"childadded",child:null},Ol={type:"childremoved",child:null},Dt=class n extends zA{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new zt,A=new rA,i=new U(1,1,1);function r(){A.setFromEuler(t,!1)}function s(){t.setFromQuaternion(A,void 0,!1)}t._onChange(r),A._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:A},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new nt},normalMatrix:{value:new ze}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ci.setFromAxisAngle(e,t),this.quaternion.multiply(ci),this}rotateOnWorldAxis(e,t){return ci.setFromAxisAngle(e,t),this.quaternion.premultiply(ci),this}rotateX(e){return this.rotateOnAxis(Of,e)}rotateY(e){return this.rotateOnAxis(kf,e)}rotateZ(e){return this.rotateOnAxis(Hf,e)}translateOnAxis(e,t){return Nf.copy(e).applyQuaternion(this.quaternion),this.position.add(Nf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Of,e)}translateY(e){return this.translateOnAxis(kf,e)}translateZ(e){return this.translateOnAxis(Hf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(LA.copy(this.matrixWorld).invert())}lookAt(e,t,A){e.isVector3?os.copy(e):os.set(e,t,A);let i=this.parent;this.updateWorldMatrix(!0,!1),$i.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?LA.lookAt($i,os,this.up):LA.lookAt(os,$i,this.up),this.quaternion.setFromRotationMatrix(LA),i&&(LA.extractRotation(i.matrixWorld),ci.setFromRotationMatrix(LA),this.quaternion.premultiply(ci.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zf),fi.child=e,this.dispatchEvent(fi),fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let A=0;A<arguments.length;A++)this.remove(arguments[A]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rh),Ol.child=e,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),LA.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),LA.multiply(e.parent.matrixWorld)),e.applyMatrix4(LA),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zf),fi.child=e,this.dispatchEvent(fi),fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let A=0,i=this.children.length;A<i;A++){let s=this.children[A].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,A=[]){this[e]===t&&A.push(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(e,t,A);return A}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,e,Th),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,wh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let A=0,i=t.length;A<i;A++)t[A].updateMatrixWorld(e)}updateWorldMatrix(e,t){let A=this.parent;if(e===!0&&A!==null&&A.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",A={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},A.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,o){return a[o.uuid]===void 0&&(a[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let u=o[l];r(e.shapes,u)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(r(e.materials,this.material[o]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(r(e.animations,o))}}if(t){let a=s(e.geometries),o=s(e.materials),l=s(e.textures),c=s(e.images),u=s(e.shapes),d=s(e.skeletons),h=s(e.animations),m=s(e.nodes);a.length>0&&(A.geometries=a),o.length>0&&(A.materials=o),l.length>0&&(A.textures=l),c.length>0&&(A.images=c),u.length>0&&(A.shapes=u),d.length>0&&(A.skeletons=d),h.length>0&&(A.animations=h),m.length>0&&(A.nodes=m)}return A.object=i,A;function s(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let A=0;A<e.children.length;A++){let i=e.children[A];this.add(i.clone())}return this}};Dt.DEFAULT_UP=new U(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dA=new U,NA=new U,kl=new U,OA=new U,ui=new U,di=new U,Gf=new U,Hl=new U,zl=new U,Gl=new U,Vl=new dt,Xl=new dt,Wl=new dt,on=class n{constructor(e=new U,t=new U,A=new U){this.a=e,this.b=t,this.c=A}static getNormal(e,t,A,i){i.subVectors(A,t),dA.subVectors(e,t),i.cross(dA);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,A,i,r){dA.subVectors(i,t),NA.subVectors(A,t),kl.subVectors(e,t);let s=dA.dot(dA),a=dA.dot(NA),o=dA.dot(kl),l=NA.dot(NA),c=NA.dot(kl),u=s*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,h=(l*o-a*c)*d,m=(s*c-a*o)*d;return r.set(1-h-m,m,h)}static containsPoint(e,t,A,i){return this.getBarycoord(e,t,A,i,OA)===null?!1:OA.x>=0&&OA.y>=0&&OA.x+OA.y<=1}static getInterpolation(e,t,A,i,r,s,a,o){return this.getBarycoord(e,t,A,i,OA)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,OA.x),o.addScaledVector(s,OA.y),o.addScaledVector(a,OA.z),o)}static getInterpolatedAttribute(e,t,A,i,r,s){return Vl.setScalar(0),Xl.setScalar(0),Wl.setScalar(0),Vl.fromBufferAttribute(e,t),Xl.fromBufferAttribute(e,A),Wl.fromBufferAttribute(e,i),s.setScalar(0),s.addScaledVector(Vl,r.x),s.addScaledVector(Xl,r.y),s.addScaledVector(Wl,r.z),s}static isFrontFacing(e,t,A,i){return dA.subVectors(A,t),NA.subVectors(e,t),dA.cross(NA).dot(i)<0}set(e,t,A){return this.a.copy(e),this.b.copy(t),this.c.copy(A),this}setFromPointsAndIndices(e,t,A,i){return this.a.copy(e[t]),this.b.copy(e[A]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,A,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,A),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dA.subVectors(this.c,this.b),NA.subVectors(this.a,this.b),dA.cross(NA).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,A,i,r){return n.getInterpolation(e,this.a,this.b,this.c,t,A,i,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let A=this.a,i=this.b,r=this.c,s,a;ui.subVectors(i,A),di.subVectors(r,A),Hl.subVectors(e,A);let o=ui.dot(Hl),l=di.dot(Hl);if(o<=0&&l<=0)return t.copy(A);zl.subVectors(e,i);let c=ui.dot(zl),u=di.dot(zl);if(c>=0&&u<=c)return t.copy(i);let d=o*u-c*l;if(d<=0&&o>=0&&c<=0)return s=o/(o-c),t.copy(A).addScaledVector(ui,s);Gl.subVectors(e,r);let h=ui.dot(Gl),m=di.dot(Gl);if(m>=0&&h<=m)return t.copy(r);let g=h*l-o*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(A).addScaledVector(di,a);let p=c*m-h*u;if(p<=0&&u-c>=0&&h-m>=0)return Gf.subVectors(r,i),a=(u-c)/(u-c+(h-m)),t.copy(i).addScaledVector(Gf,a);let f=1/(p+g+d);return s=g*f,a=d*f,t.copy(A).addScaledVector(ui,s).addScaledVector(di,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sn={h:0,s:0,l:0},ls={h:0,s:0,l:0};function Yl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ce=class{constructor(e,t,A){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,A)}set(e,t,A){if(t===void 0&&A===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,A);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,A,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=A,Ke.colorSpaceToWorking(this,i),this}setHSL(e,t,A,i=Ke.workingColorSpace){if(e=xh(e,1),t=We(t,0,1),A=We(A,0,1),t===0)this.r=this.g=this.b=A;else{let r=A<=.5?A*(1+t):A+t-A*t,s=2*A-r;this.r=Yl(s,r,e+1/3),this.g=Yl(s,r,e),this.b=Yl(s,r,e-1/3)}return Ke.colorSpaceToWorking(this,i),this}setStyle(e,t=Bt){function A(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=i[1],a=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return A(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return A(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return A(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let A=Xu[e.toLowerCase()];return A!==void 0?this.setHex(A,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kA(e.r),this.g=kA(e.g),this.b=kA(e.b),this}copyLinearToSRGB(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return Ke.workingToColorSpace(Ut.copy(this),e),Math.round(We(Ut.r*255,0,255))*65536+Math.round(We(Ut.g*255,0,255))*256+Math.round(We(Ut.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Ut.copy(this),t);let A=Ut.r,i=Ut.g,r=Ut.b,s=Math.max(A,i,r),a=Math.min(A,i,r),o,l,c=(a+s)/2;if(a===s)o=0,l=0;else{let u=s-a;switch(l=c<=.5?u/(s+a):u/(2-s-a),s){case A:o=(i-r)/u+(i<r?6:0);break;case i:o=(r-A)/u+2;break;case r:o=(A-i)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Bt){Ke.workingToColorSpace(Ut.copy(this),e);let t=Ut.r,A=Ut.g,i=Ut.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${A.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(A*255)},${Math.round(i*255)})`}offsetHSL(e,t,A){return this.getHSL(sn),this.setHSL(sn.h+e,sn.s+t,sn.l+A)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,A){return this.r=e.r+(t.r-e.r)*A,this.g=e.g+(t.g-e.g)*A,this.b=e.b+(t.b-e.b)*A,this}lerpHSL(e,t){this.getHSL(sn),e.getHSL(ls);let A=Rl(sn.h,ls.h,t),i=Rl(sn.s,ls.s,t),r=Rl(sn.l,ls.l,t);return this.setHSL(A,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,A=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*A+r[6]*i,this.g=r[1]*t+r[4]*A+r[7]*i,this.b=r[2]*t+r[5]*A+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new Ce;Ce.NAMES=Xu;var Ch=0,mA=class extends zA{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=kr(),this.name="",this.type="Material",this.blending=Bn,this.side=HA,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ts,this.blendDst=ws,this.blendEquation=cn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Ln,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Un,this.stencilZFail=Un,this.stencilZPass=Un,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let A=e[t];if(A===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(A):i&&i.isVector3&&A&&A.isVector3?i.copy(A):this[t]=A}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let A={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),this.color&&this.color.isColor&&(A.color=this.color.getHex()),this.roughness!==void 0&&(A.roughness=this.roughness),this.metalness!==void 0&&(A.metalness=this.metalness),this.sheen!==void 0&&(A.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(A.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(A.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(A.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(A.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(A.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(A.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(A.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(A.shininess=this.shininess),this.clearcoat!==void 0&&(A.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(A.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(A.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(A.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(A.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,A.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(A.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(A.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(A.dispersion=this.dispersion),this.iridescence!==void 0&&(A.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(A.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(A.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(A.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(A.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(A.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(A.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(A.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(A.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(A.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(A.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(A.lightMap=this.lightMap.toJSON(e).uuid,A.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(A.aoMap=this.aoMap.toJSON(e).uuid,A.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(A.bumpMap=this.bumpMap.toJSON(e).uuid,A.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(A.normalMap=this.normalMap.toJSON(e).uuid,A.normalMapType=this.normalMapType,A.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(A.displacementMap=this.displacementMap.toJSON(e).uuid,A.displacementScale=this.displacementScale,A.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(A.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(A.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(A.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(A.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(A.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(A.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(A.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(A.combine=this.combine)),this.envMapRotation!==void 0&&(A.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(A.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(A.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(A.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(A.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(A.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(A.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(A.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(A.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(A.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(A.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(A.size=this.size),this.shadowSide!==null&&(A.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(A.sizeAttenuation=this.sizeAttenuation),this.blending!==Bn&&(A.blending=this.blending),this.side!==HA&&(A.side=this.side),this.vertexColors===!0&&(A.vertexColors=!0),this.opacity<1&&(A.opacity=this.opacity),this.transparent===!0&&(A.transparent=!0),this.blendSrc!==Ts&&(A.blendSrc=this.blendSrc),this.blendDst!==ws&&(A.blendDst=this.blendDst),this.blendEquation!==cn&&(A.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(A.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(A.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(A.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(A.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(A.blendAlpha=this.blendAlpha),this.depthFunc!==Ln&&(A.depthFunc=this.depthFunc),this.depthTest===!1&&(A.depthTest=this.depthTest),this.depthWrite===!1&&(A.depthWrite=this.depthWrite),this.colorWrite===!1&&(A.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(A.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nc&&(A.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(A.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(A.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Un&&(A.stencilFail=this.stencilFail),this.stencilZFail!==Un&&(A.stencilZFail=this.stencilZFail),this.stencilZPass!==Un&&(A.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(A.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(A.rotation=this.rotation),this.polygonOffset===!0&&(A.polygonOffset=!0),this.polygonOffsetFactor!==0&&(A.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(A.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(A.linewidth=this.linewidth),this.dashSize!==void 0&&(A.dashSize=this.dashSize),this.gapSize!==void 0&&(A.gapSize=this.gapSize),this.scale!==void 0&&(A.scale=this.scale),this.dithering===!0&&(A.dithering=!0),this.alphaTest>0&&(A.alphaTest=this.alphaTest),this.alphaHash===!0&&(A.alphaHash=!0),this.alphaToCoverage===!0&&(A.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(A.premultipliedAlpha=!0),this.forceSinglePass===!0&&(A.forceSinglePass=!0),this.wireframe===!0&&(A.wireframe=!0),this.wireframeLinewidth>1&&(A.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(A.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(A.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(A.flatShading=!0),this.visible===!1&&(A.visible=!1),this.toneMapped===!1&&(A.toneMapped=!1),this.fog===!1&&(A.fog=!1),Object.keys(this.userData).length>0&&(A.userData=this.userData);function i(r){let s=[];for(let a in r){let o=r[a];delete o.metadata,s.push(o)}return s}if(t){let r=i(e.textures),s=i(e.images);r.length>0&&(A.textures=r),s.length>0&&(A.images=s)}return A}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,A=null;if(t!==null){let i=t.length;A=new Array(i);for(let r=0;r!==i;++r)A[r]=t[r].clone()}return this.clippingPlanes=A,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},VA=class extends mA{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zt,this.combine=Fr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var St=new U,cs=new de,Ph=0,Qt=class{constructor(e,t,A=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ph++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=A,this.usage=ic,this.updateRanges=[],this.gpuType=yA,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,A){e*=this.itemSize,A*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[A+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,A=this.count;t<A;t++)cs.fromBufferAttribute(this,t),cs.applyMatrix3(e),this.setXY(t,cs.x,cs.y);else if(this.itemSize===3)for(let t=0,A=this.count;t<A;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,A=this.count;t<A;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,A=this.count;t<A;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,A=this.count;t<A;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let A=this.array[e*this.itemSize+t];return this.normalized&&(A=Ji(A,this.array)),A}setComponent(e,t,A){return this.normalized&&(A=Yt(A,this.array)),this.array[e*this.itemSize+t]=A,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ji(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ji(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ji(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ji(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,A){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),A=Yt(A,this.array)),this.array[e+0]=t,this.array[e+1]=A,this}setXYZ(e,t,A,i){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),A=Yt(A,this.array),i=Yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=A,this.array[e+2]=i,this}setXYZW(e,t,A,i,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),A=Yt(A,this.array),i=Yt(i,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=A,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ic&&(e.usage=this.usage),e}};var fr=class extends Qt{constructor(e,t,A){super(new Uint16Array(e),t,A)}};var ur=class extends Qt{constructor(e,t,A){super(new Uint32Array(e),t,A)}};var ke=class extends Qt{constructor(e,t,A){super(new Float32Array(e),t,A)}},Fh=0,iA=new nt,Ql=new Dt,hi=new U,eA=new TA,er=new TA,Ct=new U,mt=class n extends zA{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sc(e)?ur:fr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,A=0){this.groups.push({start:e,count:t,materialIndex:A})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let A=this.attributes.normal;if(A!==void 0){let r=new ze().getNormalMatrix(e);A.applyNormalMatrix(r),A.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return iA.makeRotationFromQuaternion(e),this.applyMatrix4(iA),this}rotateX(e){return iA.makeRotationX(e),this.applyMatrix4(iA),this}rotateY(e){return iA.makeRotationY(e),this.applyMatrix4(iA),this}rotateZ(e){return iA.makeRotationZ(e),this.applyMatrix4(iA),this}translate(e,t,A){return iA.makeTranslation(e,t,A),this.applyMatrix4(iA),this}scale(e,t,A){return iA.makeScale(e,t,A),this.applyMatrix4(iA),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hi).negate(),this.translate(hi.x,hi.y,hi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let A=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];A.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ke(A,3))}else{let A=Math.min(e.length,t.count);for(let i=0;i<A;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new TA);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let A=0,i=t.length;A<i;A++){let r=t[A];eA.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,eA.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,eA.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(eA.min),this.boundingBox.expandByPoint(eA.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new GA);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let A=this.boundingSphere.center;if(eA.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let a=t[r];er.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors(eA.min,er.min),eA.expandByPoint(Ct),Ct.addVectors(eA.max,er.max),eA.expandByPoint(Ct)):(eA.expandByPoint(er.min),eA.expandByPoint(er.max))}eA.getCenter(A);let i=0;for(let r=0,s=e.count;r<s;r++)Ct.fromBufferAttribute(e,r),i=Math.max(i,A.distanceToSquared(Ct));if(t)for(let r=0,s=t.length;r<s;r++){let a=t[r],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)Ct.fromBufferAttribute(a,l),o&&(hi.fromBufferAttribute(e,l),Ct.add(hi)),i=Math.max(i,A.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let A=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*A.count),4));let s=this.getAttribute("tangent"),a=[],o=[];for(let F=0;F<A.count;F++)a[F]=new U,o[F]=new U;let l=new U,c=new U,u=new U,d=new de,h=new de,m=new de,g=new U,p=new U;function f(F,_,M){l.fromBufferAttribute(A,F),c.fromBufferAttribute(A,_),u.fromBufferAttribute(A,M),d.fromBufferAttribute(r,F),h.fromBufferAttribute(r,_),m.fromBufferAttribute(r,M),c.sub(l),u.sub(l),h.sub(d),m.sub(d);let T=1/(h.x*m.y-m.x*h.y);isFinite(T)&&(g.copy(c).multiplyScalar(m.y).addScaledVector(u,-h.y).multiplyScalar(T),p.copy(u).multiplyScalar(h.x).addScaledVector(c,-m.x).multiplyScalar(T),a[F].add(g),a[_].add(g),a[M].add(g),o[F].add(p),o[_].add(p),o[M].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let F=0,_=S.length;F<_;++F){let M=S[F],T=M.start,P=M.count;for(let I=T,B=T+P;I<B;I+=3)f(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new U,x=new U,b=new U,R=new U;function C(F){b.fromBufferAttribute(i,F),R.copy(b);let _=a[F];y.copy(_),y.sub(b.multiplyScalar(b.dot(_))).normalize(),x.crossVectors(R,_);let T=x.dot(o[F])<0?-1:1;s.setXYZW(F,y.x,y.y,y.z,T)}for(let F=0,_=S.length;F<_;++F){let M=S[F],T=M.start,P=M.count;for(let I=T,B=T+P;I<B;I+=3)C(e.getX(I+0)),C(e.getX(I+1)),C(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let A=this.getAttribute("normal");if(A===void 0)A=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",A);else for(let d=0,h=A.count;d<h;d++)A.setXYZ(d,0,0,0);let i=new U,r=new U,s=new U,a=new U,o=new U,l=new U,c=new U,u=new U;if(e)for(let d=0,h=e.count;d<h;d+=3){let m=e.getX(d+0),g=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,p),c.subVectors(s,r),u.subVectors(i,r),c.cross(u),a.fromBufferAttribute(A,m),o.fromBufferAttribute(A,g),l.fromBufferAttribute(A,p),a.add(c),o.add(c),l.add(c),A.setXYZ(m,a.x,a.y,a.z),A.setXYZ(g,o.x,o.y,o.z),A.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),c.subVectors(s,r),u.subVectors(i,r),c.cross(u),A.setXYZ(d+0,c.x,c.y,c.z),A.setXYZ(d+1,c.x,c.y,c.z),A.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),A.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,A=e.count;t<A;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(a,o){let l=a.array,c=a.itemSize,u=a.normalized,d=new l.constructor(o.length*c),h=0,m=0;for(let g=0,p=o.length;g<p;g++){a.isInterleavedBufferAttribute?h=o[g]*a.data.stride+a.offset:h=o[g]*c;for(let f=0;f<c;f++)d[m++]=l[h++]}return new Qt(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,A=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,A);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let o=[],l=r[a];for(let c=0,u=l.length;c<u;c++){let d=l[c],h=e(d,A);o.push(h)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,o=s.length;a<o;a++){let l=s[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(e[l]=o[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let A=this.attributes;for(let o in A){let l=A[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},r=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let u=0,d=l.length;u<d;u++){let h=l[u];c.push(h.toJSON(e.data))}c.length>0&&(i[o]=c,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let A=e.index;A!==null&&this.setIndex(A.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],u=r[l];for(let d=0,h=u.length;d<h;d++)c.push(u[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,c=s.length;l<c;l++){let u=s[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vf=new nt,Dn=new lr,fs=new GA,Xf=new U,us=new U,ds=new U,hs=new U,Zl=new U,ps=new U,Wf=new U,ms=new U,it=class extends Dt{constructor(e=new mt,t=new VA){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,A=Object.keys(t);if(A.length>0){let i=t[A[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let A=this.geometry,i=A.attributes.position,r=A.morphAttributes.position,s=A.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){ps.set(0,0,0);for(let o=0,l=r.length;o<l;o++){let c=a[o],u=r[o];c!==0&&(Zl.fromBufferAttribute(u,e),s?ps.addScaledVector(Zl,c):ps.addScaledVector(Zl.sub(t),c))}t.add(ps)}return t}raycast(e,t){let A=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(A.boundingSphere===null&&A.computeBoundingSphere(),fs.copy(A.boundingSphere),fs.applyMatrix4(r),Dn.copy(e.ray).recast(e.near),!(fs.containsPoint(Dn.origin)===!1&&(Dn.intersectSphere(fs,Xf)===null||Dn.origin.distanceToSquared(Xf)>(e.far-e.near)**2))&&(Vf.copy(r).invert(),Dn.copy(e.ray).applyMatrix4(Vf),!(A.boundingBox!==null&&Dn.intersectsBox(A.boundingBox)===!1)&&this._computeIntersections(e,t,Dn)))}_computeIntersections(e,t,A){let i,r=this.geometry,s=this.material,a=r.index,o=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(s))for(let m=0,g=d.length;m<g;m++){let p=d[m],f=s[p.materialIndex],S=Math.max(p.start,h.start),y=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let x=S,b=y;x<b;x+=3){let R=a.getX(x),C=a.getX(x+1),F=a.getX(x+2);i=gs(this,f,e,A,l,c,u,R,C,F),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let p=m,f=g;p<f;p+=3){let S=a.getX(p),y=a.getX(p+1),x=a.getX(p+2);i=gs(this,s,e,A,l,c,u,S,y,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(s))for(let m=0,g=d.length;m<g;m++){let p=d[m],f=s[p.materialIndex],S=Math.max(p.start,h.start),y=Math.min(o.count,Math.min(p.start+p.count,h.start+h.count));for(let x=S,b=y;x<b;x+=3){let R=x,C=x+1,F=x+2;i=gs(this,f,e,A,l,c,u,R,C,F),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,h.start),g=Math.min(o.count,h.start+h.count);for(let p=m,f=g;p<f;p+=3){let S=p,y=p+1,x=p+2;i=gs(this,s,e,A,l,c,u,S,y,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function Dh(n,e,t,A,i,r,s,a){let o;if(e.side===Gt?o=A.intersectTriangle(s,r,i,!0,a):o=A.intersectTriangle(i,r,s,e.side===HA,a),o===null)return null;ms.copy(a),ms.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ms);return l<t.near||l>t.far?null:{distance:l,point:ms.clone(),object:n}}function gs(n,e,t,A,i,r,s,a,o,l){n.getVertexPosition(a,us),n.getVertexPosition(o,ds),n.getVertexPosition(l,hs);let c=Dh(n,e,t,A,us,ds,hs,Wf);if(c){let u=new U;on.getBarycoord(Wf,us,ds,hs,u),i&&(c.uv=on.getInterpolatedAttribute(i,a,o,l,u,new de)),r&&(c.uv1=on.getInterpolatedAttribute(r,a,o,l,u,new de)),s&&(c.normal=on.getInterpolatedAttribute(s,a,o,l,u,new U),c.normal.dot(A.direction)>0&&c.normal.multiplyScalar(-1));let d={a,b:o,c:l,normal:new U,materialIndex:0};on.getNormal(us,ds,hs,d.normal),c.face=d,c.barycoord=u}return c}var fn=class n extends mt{constructor(e=1,t=1,A=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:A,widthSegments:i,heightSegments:r,depthSegments:s};let a=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);let o=[],l=[],c=[],u=[],d=0,h=0;m("z","y","x",-1,-1,A,t,e,s,r,0),m("z","y","x",1,-1,A,t,-e,s,r,1),m("x","z","y",1,1,e,A,t,i,s,2),m("x","z","y",1,-1,e,A,-t,i,s,3),m("x","y","z",1,-1,e,t,A,i,r,4),m("x","y","z",-1,-1,e,t,-A,i,r,5),this.setIndex(o),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(u,2));function m(g,p,f,S,y,x,b,R,C,F,_){let M=x/C,T=b/F,P=x/2,I=b/2,B=R/2,k=C+1,L=F+1,Z=0,G=0,$=new U;for(let re=0;re<L;re++){let xe=re*T-I;for(let Pe=0;Pe<k;Pe++){let Ye=Pe*M-P;$[g]=Ye*S,$[p]=xe*y,$[f]=B,l.push($.x,$.y,$.z),$[g]=0,$[p]=0,$[f]=R>0?1:-1,c.push($.x,$.y,$.z),u.push(Pe/C),u.push(1-re/F),Z+=1}}for(let re=0;re<F;re++)for(let xe=0;xe<C;xe++){let Pe=d+xe+k*re,Ye=d+xe+k*(re+1),tt=d+(xe+1)+k*(re+1),Xe=d+(xe+1)+k*re;o.push(Pe,Ye,Xe),o.push(Ye,tt,Xe),G+=6}a.addGroup(h,G,_),h+=G,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Yn(n){let e={};for(let t in n){e[t]={};for(let A in n[t]){let i=n[t][A];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][A]=null):e[t][A]=i.clone():Array.isArray(i)?e[t][A]=i.slice():e[t][A]=i}}return e}function Nt(n){let e={};for(let t=0;t<n.length;t++){let A=Yn(n[t]);for(let i in A)e[i]=A[i]}return e}function Ih(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ec(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Wu={clone:Yn,merge:Nt},Uh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends mA{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uh,this.fragmentShader=Bh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yn(e.uniforms),this.uniformsGroups=Ih(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let A={};for(let i in this.extensions)this.extensions[i]===!0&&(A[i]=!0);return Object.keys(A).length>0&&(t.extensions=A),t}},dr=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=hA,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},an=new U,Yf=new de,Qf=new de,Lt=class extends dr{constructor(e=50,t=1,A=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=A,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,A){an.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(an.x,an.y).multiplyScalar(-e/an.z),an.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),A.set(an.x,an.y).multiplyScalar(-e/an.z)}getViewSize(e,t){return this.getViewBounds(e,Yf,Qf),t.subVectors(Qf,Yf)}setViewOffset(e,t,A,i,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=A,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wl*.5*this.fov)/this.zoom,A=2*t,i=this.aspect*A,r=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let o=s.fullWidth,l=s.fullHeight;r+=s.offsetX*i/o,t-=s.offsetY*A/l,i*=s.width/o,A*=s.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-A,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pi=-90,mi=1,Bs=class extends Dt{constructor(e,t,A){super(),this.type="CubeCamera",this.renderTarget=A,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Lt(pi,mi,e,t);i.layers=this.layers,this.add(i);let r=new Lt(pi,mi,e,t);r.layers=this.layers,this.add(r);let s=new Lt(pi,mi,e,t);s.layers=this.layers,this.add(s);let a=new Lt(pi,mi,e,t);a.layers=this.layers,this.add(a);let o=new Lt(pi,mi,e,t);o.layers=this.layers,this.add(o);let l=new Lt(pi,mi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[A,i,r,s,a,o]=t;for(let l of t)this.remove(l);if(e===hA)A.up.set(0,1,0),A.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===ar)A.up.set(0,-1,0),A.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:A,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,a,o,l,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=A.texture.generateMipmaps;A.texture.generateMipmaps=!1,e.setRenderTarget(A,0,i),e.render(t,r),e.setRenderTarget(A,1,i),e.render(t,s),e.setRenderTarget(A,2,i),e.render(t,a),e.setRenderTarget(A,3,i),e.render(t,o),e.setRenderTarget(A,4,i),e.render(t,l),A.texture.generateMipmaps=g,e.setRenderTarget(A,5,i),e.render(t,c),e.setRenderTarget(u,d,h),e.xr.enabled=m,A.texture.needsPMREMUpdate=!0}},hr=class extends Ht{constructor(e=[],t=Xn,A,i,r,s,a,o,l,c){super(e,t,A,i,r,s,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ls=class extends bA{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let A={width:e,height:e,depth:1},i=[A,A,A,A,A,A];this.texture=new hr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let A={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new fn(5,5,5),r=new Mt({name:"CubemapFromEquirect",uniforms:Yn(A.uniforms),vertexShader:A.vertexShader,fragmentShader:A.fragmentShader,side:Gt,blending:XA});r.uniforms.tEquirect.value=t;let s=new it(i,r),a=t.minFilter;return t.minFilter===gn&&(t.minFilter=pA),new Bs(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,A=!0,i=!0){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,A,i);e.setRenderTarget(r)}},Tt=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lh={type:"move"},Ei=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let A of e.hand.values())this._getHandJoint(t,A)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,A){let i=null,r=null,s=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,A),f=this._getHandJoint(l,g);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position),h=.02,m=.005;l.inputState.pinching&&d>h+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,A),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,A),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lh)))}return a!==null&&(a.visible=i!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let A=new Tt;A.matrixAutoUpdate=!1,A.visible=!1,e.joints[t.jointName]=A,e.add(A)}return e.joints[t.jointName]}};var gA=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zt,this.environmentIntensity=1,this.environmentRotation=new zt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ns=class extends Ht{constructor(e=null,t=1,A=1,i,r,s,a,o,l=Zt,c=Zt,u,d){super(null,s,a,o,l,c,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:A},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pr=class extends Qt{constructor(e,t,A,i=1){super(e,t,A),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gi=new nt,Zf=new nt,xs=[],qf=new TA,Nh=new nt,tr=new it,Ar=new GA,mr=class extends it{constructor(e,t,A){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pr(new Float32Array(A*16),16),this.instanceColor=null,this.morphTexture=null,this.count=A,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<A;i++)this.setMatrixAt(i,Nh)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new TA),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let A=0;A<t;A++)this.getMatrixAt(A,gi),qf.copy(e.boundingBox).applyMatrix4(gi),this.boundingBox.union(qf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new GA),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let A=0;A<t;A++)this.getMatrixAt(A,gi),Ar.copy(e.boundingSphere).applyMatrix4(gi),this.boundingSphere.union(Ar)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let A=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=A.length+1,s=e*r+1;for(let a=0;a<A.length;a++)A[a]=i[s+a]}raycast(e,t){let A=this.matrixWorld,i=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ar.copy(this.boundingSphere),Ar.applyMatrix4(A),e.ray.intersectsSphere(Ar)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,gi),Zf.multiplyMatrices(A,gi),tr.matrixWorld=Zf,tr.raycast(e,xs);for(let s=0,a=xs.length;s<a;s++){let o=xs[s];o.instanceId=r,o.object=this,t.push(o)}xs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let A=t.morphTargetInfluences,i=A.length+1;this.morphTexture===null&&(this.morphTexture=new Ns(new Float32Array(i*this.count),i,this.count,ma,yA));let r=this.morphTexture.source.data.data,s=0;for(let l=0;l<A.length;l++)s+=A[l];let a=this.geometry.morphTargetsRelative?1:1-s,o=i*e;r[o]=a,r.set(A,o+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ql=new U,Oh=new U,kh=new ze,EA=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,A,i){return this.normal.set(e,t,A),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,A){let i=ql.subVectors(A,t).cross(Oh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let A=e.delta(ql),i=this.normal.dot(A);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(A,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),A=this.distanceToPoint(e.end);return t<0&&A>0||A<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let A=t||kh.getNormalMatrix(e),i=this.coplanarPoint(ql).applyMatrix4(e),r=this.normal.applyMatrix3(A).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},In=new GA,Hh=new de(.5,.5),vs=new U,bi=class{constructor(e=new EA,t=new EA,A=new EA,i=new EA,r=new EA,s=new EA){this.planes=[e,t,A,i,r,s]}set(e,t,A,i,r,s){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(A),a[3].copy(i),a[4].copy(r),a[5].copy(s),this}copy(e){let t=this.planes;for(let A=0;A<6;A++)t[A].copy(e.planes[A]);return this}setFromProjectionMatrix(e,t=hA,A=!1){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],d=r[6],h=r[7],m=r[8],g=r[9],p=r[10],f=r[11],S=r[12],y=r[13],x=r[14],b=r[15];if(i[0].setComponents(l-s,h-c,f-m,b-S).normalize(),i[1].setComponents(l+s,h+c,f+m,b+S).normalize(),i[2].setComponents(l+a,h+u,f+g,b+y).normalize(),i[3].setComponents(l-a,h-u,f-g,b-y).normalize(),A)i[4].setComponents(o,d,p,x).normalize(),i[5].setComponents(l-o,h-d,f-p,b-x).normalize();else if(i[4].setComponents(l-o,h-d,f-p,b-x).normalize(),t===hA)i[5].setComponents(l+o,h+d,f+p,b+x).normalize();else if(t===ar)i[5].setComponents(o,d,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),In.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),In.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(In)}intersectsSprite(e){In.center.set(0,0,0);let t=Hh.distanceTo(e.center);return In.radius=.7071067811865476+t,In.applyMatrix4(e.matrixWorld),this.intersectsSphere(In)}intersectsSphere(e){let t=this.planes,A=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(A)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let A=0;A<6;A++){let i=t[A];if(vs.x=i.normal.x>0?e.max.x:e.min.x,vs.y=i.normal.y>0?e.max.y:e.min.y,vs.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(vs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let A=0;A<6;A++)if(t[A].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ti=class extends mA{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jf=new nt,rc=new lr,ys=new GA,_s=new U,gr=class extends Dt{constructor(e=new mt,t=new Ti){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let A=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,s=A.drawRange;if(A.boundingSphere===null&&A.computeBoundingSphere(),ys.copy(A.boundingSphere),ys.applyMatrix4(i),ys.radius+=r,e.ray.intersectsSphere(ys)===!1)return;Jf.copy(i).invert(),rc.copy(e.ray).applyMatrix4(Jf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=A.index,u=A.attributes.position;if(l!==null){let d=Math.max(0,s.start),h=Math.min(l.count,s.start+s.count);for(let m=d,g=h;m<g;m++){let p=l.getX(m);_s.fromBufferAttribute(u,p),jf(_s,p,o,i,e,t,this)}}else{let d=Math.max(0,s.start),h=Math.min(u.count,s.start+s.count);for(let m=d,g=h;m<g;m++)_s.fromBufferAttribute(u,m),jf(_s,m,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,A=Object.keys(t);if(A.length>0){let i=t[A[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jf(n,e,t,A,i,r,s){let a=rc.distanceSqToPoint(n);if(a<t){let o=new U;rc.closestPointToPoint(n,o),o.applyMatrix4(A);let l=i.ray.origin.distanceTo(o);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var xr=class extends Ht{constructor(e,t,A=xn,i,r,s,a=Zt,o=Zt,l,c=yi,u=1){if(c!==yi&&c!==Ii)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,s,a,o,c,A,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Si(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},vr=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var On=class n extends mt{constructor(e=1,t=32,A=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:A,thetaLength:i},t=Math.max(3,t);let r=[],s=[],a=[],o=[],l=new U,c=new de;s.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let h=A+u/t*i;l.x=e*Math.cos(h),l.y=e*Math.sin(h),s.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(s[d]/e+1)/2,c.y=(s[d+1]/e+1)/2,o.push(c.x,c.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(a,3)),this.setAttribute("uv",new ke(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},un=class n extends mt{constructor(e=1,t=1,A=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:A,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),r=Math.floor(r);let c=[],u=[],d=[],h=[],m=0,g=[],p=A/2,f=0;S(),s===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(h,2));function S(){let x=new U,b=new U,R=0,C=(t-e)/A;for(let F=0;F<=r;F++){let _=[],M=F/r,T=M*(t-e)+e;for(let P=0;P<=i;P++){let I=P/i,B=I*o+a,k=Math.sin(B),L=Math.cos(B);b.x=T*k,b.y=-M*A+p,b.z=T*L,u.push(b.x,b.y,b.z),x.set(k,C,L).normalize(),d.push(x.x,x.y,x.z),h.push(I,1-M),_.push(m++)}g.push(_)}for(let F=0;F<i;F++)for(let _=0;_<r;_++){let M=g[_][F],T=g[_+1][F],P=g[_+1][F+1],I=g[_][F+1];(e>0||_!==0)&&(c.push(M,T,I),R+=3),(t>0||_!==r-1)&&(c.push(T,P,I),R+=3)}l.addGroup(f,R,0),f+=R}function y(x){let b=m,R=new de,C=new U,F=0,_=x===!0?e:t,M=x===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,p*M,0),d.push(0,M,0),h.push(.5,.5),m++;let T=m;for(let P=0;P<=i;P++){let B=P/i*o+a,k=Math.cos(B),L=Math.sin(B);C.x=_*L,C.y=p*M,C.z=_*k,u.push(C.x,C.y,C.z),d.push(0,M,0),R.x=k*.5+.5,R.y=L*.5*M+.5,h.push(R.x,R.y),m++}for(let P=0;P<i;P++){let I=b+P,B=T+P;x===!0?c.push(B,B+1,I):c.push(B+1,B,I),F+=3}l.addGroup(f,F,x===!0?1:2),f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yr=class n extends mt{constructor(e=[],t=[],A=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:A,detail:i};let r=[],s=[];a(i),l(A),c(),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(r.slice(),3)),this.setAttribute("uv",new ke(s,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let y=new U,x=new U,b=new U;for(let R=0;R<t.length;R+=3)h(t[R+0],y),h(t[R+1],x),h(t[R+2],b),o(y,x,b,S)}function o(S,y,x,b){let R=b+1,C=[];for(let F=0;F<=R;F++){C[F]=[];let _=S.clone().lerp(x,F/R),M=y.clone().lerp(x,F/R),T=R-F;for(let P=0;P<=T;P++)P===0&&F===R?C[F][P]=_:C[F][P]=_.clone().lerp(M,P/T)}for(let F=0;F<R;F++)for(let _=0;_<2*(R-F)-1;_++){let M=Math.floor(_/2);_%2===0?(d(C[F][M+1]),d(C[F+1][M]),d(C[F][M])):(d(C[F][M+1]),d(C[F+1][M+1]),d(C[F+1][M]))}}function l(S){let y=new U;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(S),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function c(){let S=new U;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];let x=p(S)/2/Math.PI+.5,b=f(S)/Math.PI+.5;s.push(x,1-b)}m(),u()}function u(){for(let S=0;S<s.length;S+=6){let y=s[S+0],x=s[S+2],b=s[S+4],R=Math.max(y,x,b),C=Math.min(y,x,b);R>.9&&C<.1&&(y<.2&&(s[S+0]+=1),x<.2&&(s[S+2]+=1),b<.2&&(s[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function h(S,y){let x=S*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function m(){let S=new U,y=new U,x=new U,b=new U,R=new de,C=new de,F=new de;for(let _=0,M=0;_<r.length;_+=9,M+=6){S.set(r[_+0],r[_+1],r[_+2]),y.set(r[_+3],r[_+4],r[_+5]),x.set(r[_+6],r[_+7],r[_+8]),R.set(s[M+0],s[M+1]),C.set(s[M+2],s[M+3]),F.set(s[M+4],s[M+5]),b.copy(S).add(y).add(x).divideScalar(3);let T=p(b);g(R,M+0,S,T),g(C,M+2,y,T),g(F,M+4,x,T)}}function g(S,y,x,b){b<0&&S.x===1&&(s[y]=S.x-1),x.x===0&&x.z===0&&(s[y]=b/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function f(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},_r=class n extends yr{constructor(e=1,t=0){let A=(1+Math.sqrt(5))/2,i=1/A,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-A,0,-i,A,0,i,-A,0,i,A,-i,-A,0,-i,A,0,i,-A,0,i,A,0,-A,0,-i,A,0,-i,-A,0,i,A,0,i],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,s,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var sA=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let A=this.getUtoTmapping(e);return this.getPoint(A,t)}getPoints(e=5){let t=[];for(let A=0;A<=e;A++)t.push(this.getPoint(A/e));return t}getSpacedPoints(e=5){let t=[];for(let A=0;A<=e;A++)t.push(this.getPointAt(A/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],A,i=this.getPoint(0),r=0;t.push(0);for(let s=1;s<=e;s++)A=this.getPoint(s/e),r+=A.distanceTo(i),t.push(r),i=A;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let A=this.getLengths(),i=0,r=A.length,s;t?s=t:s=e*A[r-1];let a=0,o=r-1,l;for(;a<=o;)if(i=Math.floor(a+(o-a)/2),l=A[i]-s,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,A[i]===s)return i/(r-1);let c=A[i],d=A[i+1]-c,h=(s-c)/d;return(i+h)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let s=this.getPoint(i),a=this.getPoint(r),o=t||(s.isVector2?new de:new U);return o.copy(a).sub(s).normalize(),o}getTangentAt(e,t){let A=this.getUtoTmapping(e);return this.getTangent(A,t)}computeFrenetFrames(e,t=!1){let A=new U,i=[],r=[],s=[],a=new U,o=new nt;for(let h=0;h<=e;h++){let m=h/e;i[h]=this.getTangentAt(m,new U)}r[0]=new U,s[0]=new U;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);c<=l&&(l=c,A.set(1,0,0)),u<=l&&(l=u,A.set(0,1,0)),d<=l&&A.set(0,0,1),a.crossVectors(i[0],A).normalize(),r[0].crossVectors(i[0],a),s[0].crossVectors(i[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),s[h]=s[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(We(i[h-1].dot(i[h]),-1,1));r[h].applyMatrix4(o.makeRotationAxis(a,m))}s[h].crossVectors(i[h],r[h])}if(t===!0){let h=Math.acos(We(r[0].dot(r[e]),-1,1));h/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let m=1;m<=e;m++)r[m].applyMatrix4(o.makeRotationAxis(i[m],h*m)),s[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Mr=class extends sA{constructor(e=0,t=0,A=1,i=1,r=0,s=Math.PI*2,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=A,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new de){let A=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(s?r=0:r=i),this.aClockwise===!0&&!s&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=o-this.aX,h=l-this.aY;o=d*c-h*u+this.aX,l=d*u+h*c+this.aY}return A.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Os=class extends Mr{constructor(e,t,A,i,r,s){super(e,t,A,A,i,r,s),this.isArcCurve=!0,this.type="ArcCurve"}};function bc(){let n=0,e=0,t=0,A=0;function i(r,s,a,o){n=r,e=a,t=-3*r+3*s-2*a-o,A=2*r-2*s+a+o}return{initCatmullRom:function(r,s,a,o,l){i(s,a,l*(a-r),l*(o-s))},initNonuniformCatmullRom:function(r,s,a,o,l,c,u){let d=(s-r)/l-(a-r)/(l+c)+(a-s)/c,h=(a-s)/c-(o-s)/(c+u)+(o-a)/u;d*=c,h*=c,i(s,a,d,h)},calc:function(r){let s=r*r,a=s*r;return n+e*r+t*s+A*a}}}var Ms=new U,Jl=new bc,jl=new bc,Kl=new bc,wi=class extends sA{constructor(e=[],t=!1,A="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=A,this.tension=i}getPoint(e,t=new U){let A=t,i=this.points,r=i.length,s=(r-(this.closed?0:1))*e,a=Math.floor(s),o=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1);let l,c;this.closed||a>0?l=i[(a-1)%r]:(Ms.subVectors(i[0],i[1]).add(i[0]),l=Ms);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?c=i[(a+2)%r]:(Ms.subVectors(i[r-1],i[r-2]).add(i[r-1]),c=Ms),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),h),g=Math.pow(u.distanceToSquared(d),h),p=Math.pow(d.distanceToSquared(c),h);g<1e-4&&(g=1),m<1e-4&&(m=g),p<1e-4&&(p=g),Jl.initNonuniformCatmullRom(l.x,u.x,d.x,c.x,m,g,p),jl.initNonuniformCatmullRom(l.y,u.y,d.y,c.y,m,g,p),Kl.initNonuniformCatmullRom(l.z,u.z,d.z,c.z,m,g,p)}else this.curveType==="catmullrom"&&(Jl.initCatmullRom(l.x,u.x,d.x,c.x,this.tension),jl.initCatmullRom(l.y,u.y,d.y,c.y,this.tension),Kl.initCatmullRom(l.z,u.z,d.z,c.z,this.tension));return A.set(Jl.calc(o),jl.calc(o),Kl.calc(o)),A}copy(e){super.copy(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,A=this.points.length;t<A;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Kf(n,e,t,A,i){let r=(A-e)*.5,s=(i-t)*.5,a=n*n,o=n*a;return(2*t-2*A+r+s)*o+(-3*t+3*A-2*r-s)*a+r*n+t}function zh(n,e){let t=1-n;return t*t*e}function Gh(n,e){return 2*(1-n)*n*e}function Vh(n,e){return n*n*e}function nr(n,e,t,A){return zh(n,e)+Gh(n,t)+Vh(n,A)}function Xh(n,e){let t=1-n;return t*t*t*e}function Wh(n,e){let t=1-n;return 3*t*t*n*e}function Yh(n,e){return 3*(1-n)*n*n*e}function Qh(n,e){return n*n*n*e}function ir(n,e,t,A,i){return Xh(n,e)+Wh(n,t)+Yh(n,A)+Qh(n,i)}var ks=class extends sA{constructor(e=new de,t=new de,A=new de,i=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=A,this.v3=i}getPoint(e,t=new de){let A=t,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return A.set(ir(e,i.x,r.x,s.x,a.x),ir(e,i.y,r.y,s.y,a.y)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hs=class extends sA{constructor(e=new U,t=new U,A=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=A,this.v3=i}getPoint(e,t=new U){let A=t,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return A.set(ir(e,i.x,r.x,s.x,a.x),ir(e,i.y,r.y,s.y,a.y),ir(e,i.z,r.z,s.z,a.z)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zs=class extends sA{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let A=t;return e===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(e).add(this.v1)),A}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gs=class extends sA{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let A=t;return e===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(e).add(this.v1)),A}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vs=class extends sA{constructor(e=new de,t=new de,A=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=A}getPoint(e,t=new de){let A=t,i=this.v0,r=this.v1,s=this.v2;return A.set(nr(e,i.x,r.x,s.x),nr(e,i.y,r.y,s.y)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sr=class extends sA{constructor(e=new U,t=new U,A=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=A}getPoint(e,t=new U){let A=t,i=this.v0,r=this.v1,s=this.v2;return A.set(nr(e,i.x,r.x,s.x),nr(e,i.y,r.y,s.y),nr(e,i.z,r.z,s.z)),A}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xs=class extends sA{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let A=t,i=this.points,r=(i.length-1)*e,s=Math.floor(r),a=r-s,o=i[s===0?s:s-1],l=i[s],c=i[s>i.length-2?i.length-1:s+1],u=i[s>i.length-3?i.length-1:s+2];return A.set(Kf(a,o.x,l.x,c.x,u.x),Kf(a,o.y,l.y,c.y,u.y)),A}copy(e){super.copy(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,A=this.points.length;t<A;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,A=e.points.length;t<A;t++){let i=e.points[t];this.points.push(new de().fromArray(i))}return this}},Zh=Object.freeze({__proto__:null,ArcCurve:Os,CatmullRomCurve3:wi,CubicBezierCurve:ks,CubicBezierCurve3:Hs,EllipseCurve:Mr,LineCurve:zs,LineCurve3:Gs,QuadraticBezierCurve:Vs,QuadraticBezierCurve3:Sr,SplineCurve:Xs});var Ri=class n extends yr{constructor(e=1,t=0){let A=(1+Math.sqrt(5))/2,i=[-1,A,0,1,A,0,-1,-A,0,1,-A,0,0,-1,A,0,1,A,0,-1,-A,0,1,-A,A,0,-1,A,0,1,-A,0,-1,-A,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},kn=class n extends mt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,A=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:A,phiLength:i},t=Math.floor(t),i=We(i,0,Math.PI*2);let r=[],s=[],a=[],o=[],l=[],c=1/t,u=new U,d=new de,h=new U,m=new U,g=new U,p=0,f=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:p=e[S+1].x-e[S].x,f=e[S+1].y-e[S].y,h.x=f*1,h.y=-p,h.z=f*0,g.copy(h),h.normalize(),o.push(h.x,h.y,h.z);break;case e.length-1:o.push(g.x,g.y,g.z);break;default:p=e[S+1].x-e[S].x,f=e[S+1].y-e[S].y,h.x=f*1,h.y=-p,h.z=f*0,m.copy(h),h.x+=g.x,h.y+=g.y,h.z+=g.z,h.normalize(),o.push(h.x,h.y,h.z),g.copy(m)}for(let S=0;S<=t;S++){let y=A+S*c*i,x=Math.sin(y),b=Math.cos(y);for(let R=0;R<=e.length-1;R++){u.x=e[R].x*x,u.y=e[R].y,u.z=e[R].x*b,s.push(u.x,u.y,u.z),d.x=S/t,d.y=R/(e.length-1),a.push(d.x,d.y);let C=o[3*R+0]*x,F=o[3*R+1],_=o[3*R+0]*b;l.push(C,F,_)}}for(let S=0;S<t;S++)for(let y=0;y<e.length-1;y++){let x=y+S*e.length,b=x,R=x+e.length,C=x+e.length+1,F=x+1;r.push(b,R,F),r.push(C,F,R)}this.setIndex(r),this.setAttribute("position",new ke(s,3)),this.setAttribute("uv",new ke(a,2)),this.setAttribute("normal",new ke(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var qt=class n extends mt{constructor(e=1,t=1,A=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:A,heightSegments:i};let r=e/2,s=t/2,a=Math.floor(A),o=Math.floor(i),l=a+1,c=o+1,u=e/a,d=t/o,h=[],m=[],g=[],p=[];for(let f=0;f<c;f++){let S=f*d-s;for(let y=0;y<l;y++){let x=y*u-r;m.push(x,-S,0),g.push(0,0,1),p.push(y/a),p.push(1-f/o)}}for(let f=0;f<o;f++)for(let S=0;S<a;S++){let y=S+l*f,x=S+l*(f+1),b=S+1+l*(f+1),R=S+1+l*f;h.push(y,x,R),h.push(x,b,R)}this.setIndex(h),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(g,3)),this.setAttribute("uv",new ke(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Hn=class n extends mt{constructor(e=1,t=32,A=16,i=0,r=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:A,phiStart:i,phiLength:r,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),A=Math.max(2,Math.floor(A));let o=Math.min(s+a,Math.PI),l=0,c=[],u=new U,d=new U,h=[],m=[],g=[],p=[];for(let f=0;f<=A;f++){let S=[],y=f/A,x=0;f===0&&s===0?x=.5/t:f===A&&o===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let R=b/t;u.x=-e*Math.cos(i+R*r)*Math.sin(s+y*a),u.y=e*Math.cos(s+y*a),u.z=e*Math.sin(i+R*r)*Math.sin(s+y*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),p.push(R+x,1-y),S.push(l++)}c.push(S)}for(let f=0;f<A;f++)for(let S=0;S<t;S++){let y=c[f][S+1],x=c[f][S],b=c[f+1][S],R=c[f+1][S+1];(f!==0||s>0)&&h.push(y,x,R),(f!==A-1||o<Math.PI)&&h.push(x,b,R)}this.setIndex(h),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(g,3)),this.setAttribute("uv",new ke(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zn=class n extends mt{constructor(e=1,t=.4,A=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:A,tubularSegments:i,arc:r},A=Math.floor(A),i=Math.floor(i);let s=[],a=[],o=[],l=[],c=new U,u=new U,d=new U;for(let h=0;h<=A;h++)for(let m=0;m<=i;m++){let g=m/i*r,p=h/A*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(g),u.y=(e+t*Math.cos(p))*Math.sin(g),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),c.x=e*Math.cos(g),c.y=e*Math.sin(g),d.subVectors(u,c).normalize(),o.push(d.x,d.y,d.z),l.push(m/i),l.push(h/A)}for(let h=1;h<=A;h++)for(let m=1;m<=i;m++){let g=(i+1)*h+m-1,p=(i+1)*(h-1)+m-1,f=(i+1)*(h-1)+m,S=(i+1)*h+m;s.push(g,p,S),s.push(p,f,S)}this.setIndex(s),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(o,3)),this.setAttribute("uv",new ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Er=class n extends mt{constructor(e=new Sr(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,A=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:A,radialSegments:i,closed:r};let s=e.computeFrenetFrames(t,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let a=new U,o=new U,l=new de,c=new U,u=[],d=[],h=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(h,2));function g(){for(let y=0;y<t;y++)p(y);p(r===!1?t:0),S(),f()}function p(y){c=e.getPointAt(y/t,c);let x=s.normals[y],b=s.binormals[y];for(let R=0;R<=i;R++){let C=R/i*Math.PI*2,F=Math.sin(C),_=-Math.cos(C);o.x=_*x.x+F*b.x,o.y=_*x.y+F*b.y,o.z=_*x.z+F*b.z,o.normalize(),d.push(o.x,o.y,o.z),a.x=c.x+A*o.x,a.y=c.y+A*o.y,a.z=c.z+A*o.z,u.push(a.x,a.y,a.z)}}function f(){for(let y=1;y<=t;y++)for(let x=1;x<=i;x++){let b=(i+1)*(y-1)+(x-1),R=(i+1)*y+(x-1),C=(i+1)*y+x,F=(i+1)*(y-1)+x;m.push(b,R,F),m.push(R,C,F)}}function S(){for(let y=0;y<=t;y++)for(let x=0;x<=i;x++)l.x=y/t,l.y=x/i,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Zh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var wA=class extends mA{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Or,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},br=class extends wA{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},dn=class extends mA{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ce(16777215),this.specular=new Ce(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Or,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zt,this.combine=Fr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Tr=class extends mA{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Or,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zt,this.combine=Fr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ws=class extends mA{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ys=class extends mA{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ss(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function qh(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Gn=class{constructor(e,t,A,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(A),this.sampleValues=t,this.valueSize=A,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,A=this._cachedIndex,i=t[A],r=t[A-1];A:{e:{let s;t:{n:if(!(e<i)){for(let a=A+2;;){if(i===void 0){if(e<r)break n;return A=t.length,this._cachedIndex=A,this.copySampleValue_(A-1)}if(A===a)break;if(r=i,i=t[++A],e<i)break e}s=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(A=2,r=a);for(let o=A-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(A===o)break;if(i=r,r=t[--A-1],e>=r)break e}s=A,A=0;break t}break A}for(;A<s;){let a=A+s>>>1;e<t[a]?s=a:A=a+1}if(i=t[A],r=t[A-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return A=t.length,this._cachedIndex=A,this.copySampleValue_(A-1)}this._cachedIndex=A,this.intervalChanged_(A,r,i)}return this.interpolate_(A,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,A=this.sampleValues,i=this.valueSize,r=e*i;for(let s=0;s!==i;++s)t[s]=A[r+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qs=class extends Gn{constructor(e,t,A,i){super(e,t,A,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ec,endingEnd:ec}}intervalChanged_(e,t,A){let i=this.parameterPositions,r=e-2,s=e+1,a=i[r],o=i[s];if(a===void 0)switch(this.getSettings_().endingStart){case tc:r=e,a=2*t-A;break;case Ac:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=A}if(o===void 0)switch(this.getSettings_().endingEnd){case tc:s=e,o=2*A-t;break;case Ac:s=1,o=A+i[1]-i[0];break;default:s=e-1,o=t}let l=(A-t)*.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-A),this._offsetPrev=r*c,this._offsetNext=s*c}interpolate_(e,t,A,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,h=this._weightNext,m=(A-t)/(i-t),g=m*m,p=g*m,f=-d*p+2*d*g-d*m,S=(1+d)*p+(-1.5-2*d)*g+(-.5+d)*m+1,y=(-1-h)*p+(1.5+h)*g+.5*m,x=h*p-h*g;for(let b=0;b!==a;++b)r[b]=f*s[c+b]+S*s[l+b]+y*s[o+b]+x*s[u+b];return r}},Zs=class extends Gn{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e,t,A,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(A-t)/(i-t),u=1-c;for(let d=0;d!==a;++d)r[d]=s[l+d]*u+s[o+d]*c;return r}},qs=class extends Gn{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e){return this.copySampleValue_(e-1)}},tA=class{constructor(e,t,A,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ss(t,this.TimeBufferType),this.values=Ss(A,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,A;if(t.toJSON!==this.toJSON)A=t.toJSON(e);else{A={name:e.name,times:Ss(e.times,Array),values:Ss(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(A.interpolation=i)}return A.type=e.ValueTypeName,A}InterpolantFactoryMethodDiscrete(e){return new qs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qs(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case rr:t=this.InterpolantFactoryMethodDiscrete;break;case Ps:t=this.InterpolantFactoryMethodLinear;break;case Es:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let A="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(A);return console.warn("THREE.KeyframeTrack:",A),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return Ps;case this.InterpolantFactoryMethodSmooth:return Es}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let A=0,i=t.length;A!==i;++A)t[A]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let A=0,i=t.length;A!==i;++A)t[A]*=e}return this}trim(e,t){let A=this.times,i=A.length,r=0,s=i-1;for(;r!==i&&A[r]<e;)++r;for(;s!==-1&&A[s]>t;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);let a=this.getValueSize();this.times=A.slice(r,s),this.values=this.values.slice(r*a,s*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let A=this.times,i=this.values,r=A.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let a=0;a!==r;a++){let o=A[a];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(s!==null&&s>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,s),e=!1;break}s=o}if(i!==void 0&&qh(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),A=this.getValueSize(),i=this.getInterpolation()===Es,r=e.length-1,s=1;for(let a=1;a<r;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(i)o=!0;else{let u=a*A,d=u-A,h=u+A;for(let m=0;m!==A;++m){let g=t[u+m];if(g!==t[d+m]||g!==t[h+m]){o=!0;break}}}if(o){if(a!==s){e[s]=e[a];let u=a*A,d=s*A;for(let h=0;h!==A;++h)t[d+h]=t[u+h]}++s}}if(r>0){e[s]=e[r];for(let a=r*A,o=s*A,l=0;l!==A;++l)t[o+l]=t[a+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*A)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),A=this.constructor,i=new A(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};tA.prototype.ValueTypeName="";tA.prototype.TimeBufferType=Float32Array;tA.prototype.ValueBufferType=Float32Array;tA.prototype.DefaultInterpolation=Ps;var hn=class extends tA{constructor(e,t,A){super(e,t,A)}};hn.prototype.ValueTypeName="bool";hn.prototype.ValueBufferType=Array;hn.prototype.DefaultInterpolation=rr;hn.prototype.InterpolantFactoryMethodLinear=void 0;hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends tA{constructor(e,t,A,i){super(e,t,A,i)}};Js.prototype.ValueTypeName="color";var js=class extends tA{constructor(e,t,A,i){super(e,t,A,i)}};js.prototype.ValueTypeName="number";var Ks=class extends Gn{constructor(e,t,A,i){super(e,t,A,i)}interpolate_(e,t,A,i){let r=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=(A-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)rA.slerpFlat(r,0,s,l-a,s,l,o);return r}},wr=class extends tA{constructor(e,t,A,i){super(e,t,A,i)}InterpolantFactoryMethodLinear(e){return new Ks(this.times,this.values,this.getValueSize(),e)}};wr.prototype.ValueTypeName="quaternion";wr.prototype.InterpolantFactoryMethodSmooth=void 0;var pn=class extends tA{constructor(e,t,A){super(e,t,A)}};pn.prototype.ValueTypeName="string";pn.prototype.ValueBufferType=Array;pn.prototype.DefaultInterpolation=rr;pn.prototype.InterpolantFactoryMethodLinear=void 0;pn.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends tA{constructor(e,t,A,i){super(e,t,A,i)}};$s.prototype.ValueTypeName="vector";var bs={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},ea=class{constructor(e,t,A){let i=this,r=!1,s=0,a=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=A,this.abortController=new AbortController,this.itemStart=function(c){a++,r===!1&&i.onStart!==void 0&&i.onStart(c,s,a),r=!0},this.itemEnd=function(c){s++,i.onProgress!==void 0&&i.onProgress(c,s,a),s===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){let h=l[u],m=l[u+1];if(h.global&&(h.lastIndex=0),h.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Yu=new ea,Ci=class{constructor(e){this.manager=e!==void 0?e:Yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let A=this;return new Promise(function(i,r){A.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var xi=new WeakMap,ta=class extends Ci{constructor(e){super(e)}load(e,t,A,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,s=bs.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(s),r.manager.itemEnd(e)},0);else{let u=xi.get(s);u===void 0&&(u=[],xi.set(s,u)),u.push({onLoad:t,onError:i})}return s}let a=_i("img");function o(){c(),t&&t(this);let u=xi.get(this)||[];for(let d=0;d<u.length;d++){let h=u[d];h.onLoad&&h.onLoad(this)}xi.delete(this),r.manager.itemEnd(e)}function l(u){c(),i&&i(u),bs.remove(`image:${e}`);let d=xi.get(this)||[];for(let h=0;h<d.length;h++){let m=d[h];m.onError&&m.onError(u)}xi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),bs.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Rr=class extends Ci{constructor(e){super(e)}load(e,t,A,i){let r=new Ht,s=new ta(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},A,i),r}},Cr=class extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vn=class extends Cr{constructor(e,t,A){super(e,A),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},$l=new nt,$f=new U,eu=new U,sc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=vA,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,A=this.matrix;$f.setFromMatrixPosition(e.matrixWorld),t.position.copy($f),eu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eu),t.updateMatrixWorld(),$l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($l,t.coordinateSystem,t.reversedDepth),t.reversedDepth?A.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):A.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),A.multiply($l)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var xA=class extends dr{constructor(e=-1,t=1,A=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=A,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,A,i,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=A,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),A=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=A-e,s=A+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,s,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ac=class extends sc{constructor(){super(new xA(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mn=class extends Cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new ac}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Aa=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Tc="\\[\\]\\.:\\/",Jh=new RegExp("["+Tc+"]","g"),wc="[^"+Tc+"]",jh="[^"+Tc.replace("\\.","")+"]",Kh=/((?:WC+[\/:])*)/.source.replace("WC",wc),$h=/(WCOD+)?/.source.replace("WCOD",jh),ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wc),tp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wc),Ap=new RegExp("^"+Kh+$h+ep+tp+"$"),np=["material","materials","bones","map"],oc=class{constructor(e,t,A){let i=A||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let A=this._targetGroup.nCachedObjects_,i=this._bindings[A];i!==void 0&&i.getValue(e,t)}setValue(e,t){let A=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=A.length;i!==r;++i)A[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,A=e.length;t!==A;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,A=e.length;t!==A;++t)e[t].unbind()}},ut=class n{constructor(e,t,A){this.path=t,this.parsedPath=A||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,A){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,A):new n(e,t,A)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jh,"")}static parseTrackName(e){let t=Ap.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let A={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=A.nodeName&&A.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=A.nodeName.substring(i+1);np.indexOf(r)!==-1&&(A.nodeName=A.nodeName.substring(0,i),A.objectName=r)}if(A.propertyName===null||A.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return A}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let A=e.skeleton.getBoneByName(t);if(A!==void 0)return A}if(e.children){let A=function(r){for(let s=0;s<r.length;s++){let a=r[s];if(a.name===t||a.uuid===t)return a;let o=A(a.children);if(o)return o}return null},i=A(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let A=this.resolvedProperty;for(let i=0,r=A.length;i!==r;++i)e[t++]=A[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let A=this.resolvedProperty;for(let i=0,r=A.length;i!==r;++i)A[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let A=this.resolvedProperty;for(let i=0,r=A.length;i!==r;++i)A[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let A=this.resolvedProperty;for(let i=0,r=A.length;i!==r;++i)A[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,A=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(A){let l=t.objectIndex;switch(A){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[A]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[A]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[i];if(s===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=oc;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h_=new Float32Array(1);function Rc(n,e,t,A){let i=ip(A);switch(t){case xc:return n*e;case ma:return n*e/i.components*i.byteLength;case ga:return n*e/i.components*i.byteLength;case yc:return n*e*2/i.components*i.byteLength;case xa:return n*e*2/i.components*i.byteLength;case vc:return n*e*3/i.components*i.byteLength;case aA:return n*e*4/i.components*i.byteLength;case va:return n*e*4/i.components*i.byteLength;case Ur:case Br:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lr:case Nr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _a:case Sa:return Math.max(n,16)*Math.max(e,8)/4;case ya:case Ma:return Math.max(n,8)*Math.max(e,8)/2;case Ea:case ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ra:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ca:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Da:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ua:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ba:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case La:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Na:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Oa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ka:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ha:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case za:case Ga:case Va:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Xa:case Wa:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ya:case Qa:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ip(n){switch(n){case vA:case hc:return{byteLength:1,components:1};case Pi:case pc:case Fi:return{byteLength:2,components:1};case ha:case pa:return{byteLength:2,components:4};case xn:case da:case yA:return{byteLength:4,components:1};case mc:case gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function md(){let n=null,e=!1,t=null,A=null;function i(r,s){t(r,s),A=n.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(A=n.requestAnimationFrame(i),e=!0)},stop:function(){n.cancelAnimationFrame(A),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function sp(n){let e=new WeakMap;function t(a,o){let l=a.array,c=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(o,d),n.bufferData(o,l,c),a.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function A(a,o,l){let c=o.array,u=o.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,c);else{u.sort((h,m)=>h.start-m.start);let d=0;for(let h=1;h<u.length;h++){let m=u[d],g=u[h];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++d,u[d]=g)}u.length=d+1;for(let h=0,m=u.length;h<m;h++){let g=u[h];n.bufferSubData(l,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}o.clearUpdateRanges()}o.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let o=e.get(a);o&&(n.deleteBuffer(o.buffer),e.delete(a))}function s(a,o){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,o));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");A(l.buffer,a,o),l.version=a.version}}return{get:i,remove:r,update:s}}var ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,op=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,yp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_p=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Pp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Fp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Dp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,$p=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,im=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,rm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,sm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,am=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,mm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ym=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Wm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$m=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,eg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,tg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ag=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,dg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,hg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,pg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,_g=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,bg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,wg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Fg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ig=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ug=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Bg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ng=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Og=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ve={alphahash_fragment:ap,alphahash_pars_fragment:op,alphamap_fragment:lp,alphamap_pars_fragment:cp,alphatest_fragment:fp,alphatest_pars_fragment:up,aomap_fragment:dp,aomap_pars_fragment:hp,batching_pars_vertex:pp,batching_vertex:mp,begin_vertex:gp,beginnormal_vertex:xp,bsdfs:vp,iridescence_fragment:yp,bumpmap_pars_fragment:_p,clipping_planes_fragment:Mp,clipping_planes_pars_fragment:Sp,clipping_planes_pars_vertex:Ep,clipping_planes_vertex:bp,color_fragment:Tp,color_pars_fragment:wp,color_pars_vertex:Rp,color_vertex:Cp,common:Pp,cube_uv_reflection_fragment:Fp,defaultnormal_vertex:Dp,displacementmap_pars_vertex:Ip,displacementmap_vertex:Up,emissivemap_fragment:Bp,emissivemap_pars_fragment:Lp,colorspace_fragment:Np,colorspace_pars_fragment:Op,envmap_fragment:kp,envmap_common_pars_fragment:Hp,envmap_pars_fragment:zp,envmap_pars_vertex:Gp,envmap_physical_pars_fragment:$p,envmap_vertex:Vp,fog_vertex:Xp,fog_pars_vertex:Wp,fog_fragment:Yp,fog_pars_fragment:Qp,gradientmap_pars_fragment:Zp,lightmap_pars_fragment:qp,lights_lambert_fragment:Jp,lights_lambert_pars_fragment:jp,lights_pars_begin:Kp,lights_toon_fragment:em,lights_toon_pars_fragment:tm,lights_phong_fragment:Am,lights_phong_pars_fragment:nm,lights_physical_fragment:im,lights_physical_pars_fragment:rm,lights_fragment_begin:sm,lights_fragment_maps:am,lights_fragment_end:om,logdepthbuf_fragment:lm,logdepthbuf_pars_fragment:cm,logdepthbuf_pars_vertex:fm,logdepthbuf_vertex:um,map_fragment:dm,map_pars_fragment:hm,map_particle_fragment:pm,map_particle_pars_fragment:mm,metalnessmap_fragment:gm,metalnessmap_pars_fragment:xm,morphinstance_vertex:vm,morphcolor_vertex:ym,morphnormal_vertex:_m,morphtarget_pars_vertex:Mm,morphtarget_vertex:Sm,normal_fragment_begin:Em,normal_fragment_maps:bm,normal_pars_fragment:Tm,normal_pars_vertex:wm,normal_vertex:Rm,normalmap_pars_fragment:Cm,clearcoat_normal_fragment_begin:Pm,clearcoat_normal_fragment_maps:Fm,clearcoat_pars_fragment:Dm,iridescence_pars_fragment:Im,opaque_fragment:Um,packing:Bm,premultiplied_alpha_fragment:Lm,project_vertex:Nm,dithering_fragment:Om,dithering_pars_fragment:km,roughnessmap_fragment:Hm,roughnessmap_pars_fragment:zm,shadowmap_pars_fragment:Gm,shadowmap_pars_vertex:Vm,shadowmap_vertex:Xm,shadowmask_pars_fragment:Wm,skinbase_vertex:Ym,skinning_pars_vertex:Qm,skinning_vertex:Zm,skinnormal_vertex:qm,specularmap_fragment:Jm,specularmap_pars_fragment:jm,tonemapping_fragment:Km,tonemapping_pars_fragment:$m,transmission_fragment:eg,transmission_pars_fragment:tg,uv_pars_fragment:Ag,uv_pars_vertex:ng,uv_vertex:ig,worldpos_vertex:rg,background_vert:sg,background_frag:ag,backgroundCube_vert:og,backgroundCube_frag:lg,cube_vert:cg,cube_frag:fg,depth_vert:ug,depth_frag:dg,distanceRGBA_vert:hg,distanceRGBA_frag:pg,equirect_vert:mg,equirect_frag:gg,linedashed_vert:xg,linedashed_frag:vg,meshbasic_vert:yg,meshbasic_frag:_g,meshlambert_vert:Mg,meshlambert_frag:Sg,meshmatcap_vert:Eg,meshmatcap_frag:bg,meshnormal_vert:Tg,meshnormal_frag:wg,meshphong_vert:Rg,meshphong_frag:Cg,meshphysical_vert:Pg,meshphysical_frag:Fg,meshtoon_vert:Dg,meshtoon_frag:Ig,points_vert:Ug,points_frag:Bg,shadow_vert:Lg,shadow_frag:Ng,sprite_vert:Og,sprite_frag:kg},le={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},CA={basic:{uniforms:Nt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Nt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Nt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Nt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Nt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Nt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Nt([le.points,le.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Nt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Nt([le.common,le.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Nt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Nt([le.sprite,le.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Nt([le.common,le.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Nt([le.lights,le.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};CA.physical={uniforms:Nt([CA.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Za={r:0,b:0,g:0},Qn=new zt,Hg=new nt;function zg(n,e,t,A,i,r,s){let a=new Ce(0),o=r===!0?0:1,l,c,u=null,d=0,h=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function g(y){let x=!1,b=m(y);b===null?f(a,o):b&&b.isColor&&(f(b,1),x=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?A.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&A.buffers.color.setClear(0,0,0,0,s),(n.autoClear||x)&&(A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,x){let b=m(x);b&&(b.isCubeTexture||b.mapping===Dr)?(c===void 0&&(c=new it(new fn(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:Yn(CA.backgroundCube.uniforms),vertexShader:CA.backgroundCube.vertexShader,fragmentShader:CA.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,C,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Qn.copy(x.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(Qn)),c.material.toneMapped=Ke.getTransfer(b.colorSpace)!==At,(u!==b||d!==b.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,h=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new it(new qt(2,2),new Mt({name:"BackgroundMaterial",uniforms:Yn(CA.background.uniforms),vertexShader:CA.background.vertexShader,fragmentShader:CA.background.fragmentShader,side:HA,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(b.colorSpace)!==At,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,x){y.getRGB(Za,Ec(n)),A.buffers.color.setClear(Za.r,Za.g,Za.b,x,s)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),o=x,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,f(a,o)},render:g,addToRenderList:p,dispose:S}}function Gg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),A={},i=d(null),r=i,s=!1;function a(M,T,P,I,B){let k=!1,L=u(I,P,T);r!==L&&(r=L,l(r.object)),k=h(M,I,P,B),k&&m(M,I,P,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(k||s)&&(s=!1,x(M,T,P,I),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function o(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function c(M){return n.deleteVertexArray(M)}function u(M,T,P){let I=P.wireframe===!0,B=A[M.id];B===void 0&&(B={},A[M.id]=B);let k=B[T.id];k===void 0&&(k={},B[T.id]=k);let L=k[I];return L===void 0&&(L=d(o()),k[I]=L),L}function d(M){let T=[],P=[],I=[];for(let B=0;B<t;B++)T[B]=0,P[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:P,attributeDivisors:I,object:M,attributes:{},index:null}}function h(M,T,P,I){let B=r.attributes,k=T.attributes,L=0,Z=P.getAttributes();for(let G in Z)if(Z[G].location>=0){let re=B[G],xe=k[G];if(xe===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(xe=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(xe=M.instanceColor)),re===void 0||re.attribute!==xe||xe&&re.data!==xe.data)return!0;L++}return r.attributesNum!==L||r.index!==I}function m(M,T,P,I){let B={},k=T.attributes,L=0,Z=P.getAttributes();for(let G in Z)if(Z[G].location>=0){let re=k[G];re===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(re=M.instanceColor));let xe={};xe.attribute=re,re&&re.data&&(xe.data=re.data),B[G]=xe,L++}r.attributes=B,r.attributesNum=L,r.index=I}function g(){let M=r.newAttributes;for(let T=0,P=M.length;T<P;T++)M[T]=0}function p(M){f(M,0)}function f(M,T){let P=r.newAttributes,I=r.enabledAttributes,B=r.attributeDivisors;P[M]=1,I[M]===0&&(n.enableVertexAttribArray(M),I[M]=1),B[M]!==T&&(n.vertexAttribDivisor(M,T),B[M]=T)}function S(){let M=r.newAttributes,T=r.enabledAttributes;for(let P=0,I=T.length;P<I;P++)T[P]!==M[P]&&(n.disableVertexAttribArray(P),T[P]=0)}function y(M,T,P,I,B,k,L){L===!0?n.vertexAttribIPointer(M,T,P,B,k):n.vertexAttribPointer(M,T,P,I,B,k)}function x(M,T,P,I){g();let B=I.attributes,k=P.getAttributes(),L=T.defaultAttributeValues;for(let Z in k){let G=k[Z];if(G.location>=0){let $=B[Z];if($===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),$!==void 0){let re=$.normalized,xe=$.itemSize,Pe=e.get($);if(Pe===void 0)continue;let Ye=Pe.buffer,tt=Pe.type,Xe=Pe.bytesPerElement,J=tt===n.INT||tt===n.UNSIGNED_INT||$.gpuType===da;if($.isInterleavedBufferAttribute){let ee=$.data,me=ee.stride,Ie=$.offset;if(ee.isInstancedInterleavedBuffer){for(let Ee=0;Ee<G.locationSize;Ee++)f(G.location+Ee,ee.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ee=0;Ee<G.locationSize;Ee++)p(G.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let Ee=0;Ee<G.locationSize;Ee++)y(G.location+Ee,xe/G.locationSize,tt,re,me*Xe,(Ie+xe/G.locationSize*Ee)*Xe,J)}else{if($.isInstancedBufferAttribute){for(let ee=0;ee<G.locationSize;ee++)f(G.location+ee,$.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ee=0;ee<G.locationSize;ee++)p(G.location+ee);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let ee=0;ee<G.locationSize;ee++)y(G.location+ee,xe/G.locationSize,tt,re,xe*Xe,xe/G.locationSize*ee*Xe,J)}}else if(L!==void 0){let re=L[Z];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(G.location,re);break;case 3:n.vertexAttrib3fv(G.location,re);break;case 4:n.vertexAttrib4fv(G.location,re);break;default:n.vertexAttrib1fv(G.location,re)}}}}S()}function b(){F();for(let M in A){let T=A[M];for(let P in T){let I=T[P];for(let B in I)c(I[B].object),delete I[B];delete T[P]}delete A[M]}}function R(M){if(A[M.id]===void 0)return;let T=A[M.id];for(let P in T){let I=T[P];for(let B in I)c(I[B].object),delete I[B];delete T[P]}delete A[M.id]}function C(M){for(let T in A){let P=A[T];if(P[M.id]===void 0)continue;let I=P[M.id];for(let B in I)c(I[B].object),delete I[B];delete P[M.id]}}function F(){_(),s=!0,r!==i&&(r=i,l(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:F,resetDefaultState:_,dispose:b,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:p,disableUnusedAttributes:S}}function Vg(n,e,t){let A;function i(l){A=l}function r(l,c){n.drawArrays(A,l,c),t.update(c,A,1)}function s(l,c,u){u!==0&&(n.drawArraysInstanced(A,l,c,u),t.update(c,A,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(A,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];t.update(h,A,1)}function o(l,c,u,d){if(u===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<l.length;m++)s(l[m],c[m],d[m]);else{h.multiDrawArraysInstancedWEBGL(A,l,0,c,0,d,0,u);let m=0;for(let g=0;g<u;g++)m+=c[g]*d[g];t.update(m,A,1)}}this.setMode=i,this.render=r,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=o}function Xg(n,e,t,A){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(C){return!(C!==aA&&A.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let F=C===Fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==vA&&A.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==yA&&!F)}function o(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=o(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:s,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:b,maxSamples:R}}function Wg(n){let e=this,t=null,A=0,i=!1,r=!1,s=new EA,a=new ze,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let h=u.length!==0||d||A!==0||i;return i=d,A=u.length,h},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=c(u,d,0)},this.setState=function(u,d,h){let m=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,f=n.get(u);if(!i||m===null||m.length===0||r&&!p)r?c(null):l();else{let S=r?0:A,y=S*4,x=f.clippingState||null;o.value=x,x=c(m,d,y,h);for(let b=0;b!==y;++b)x[b]=t[b];f.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function l(){o.value!==t&&(o.value=t,o.needsUpdate=A>0),e.numPlanes=A,e.numIntersection=0}function c(u,d,h,m){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=o.value,m!==!0||p===null){let f=h+g*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<f)&&(p=new Float32Array(f));for(let y=0,x=h;y!==g;++y,x+=4)s.copy(u[y]).applyMatrix4(S,a),s.normal.toArray(p,x),p[x+3]=s.constant}o.value=p,o.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function Yg(n){let e=new WeakMap;function t(s,a){return a===ca?s.mapping=Xn:a===fa&&(s.mapping=Wn),s}function A(s){if(s&&s.isTexture){let a=s.mapping;if(a===ca||a===fa)if(e.has(s)){let o=e.get(s).texture;return t(o,s.mapping)}else{let o=s.image;if(o&&o.height>0){let l=new Ls(o.height);return l.fromEquirectangularTexture(n,s),e.set(s,l),s.addEventListener("dispose",i),t(l.texture,s.mapping)}else return null}}return s}function i(s){let a=s.target;a.removeEventListener("dispose",i);let o=e.get(a);o!==void 0&&(e.delete(a),o.dispose())}function r(){e=new WeakMap}return{get:A,dispose:r}}var Bi=4,Qu=[.125,.215,.35,.446,.526,.582],Jn=20,Cc=new xA,Zu=new Ce,Pc=null,Fc=0,Dc=0,Ic=!1,qn=(1+Math.sqrt(5))/2,Ui=1/qn,qu=[new U(-qn,Ui,0),new U(qn,Ui,0),new U(-Ui,0,qn),new U(Ui,0,qn),new U(0,qn,-Ui),new U(0,qn,Ui),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Qg=new U,ja=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,A=.1,i=100,r={}){let{size:s=256,position:a=Qg}=r;Pc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,A,i,o,a),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pc,Fc,Dc),this._renderer.xr.enabled=Ic,e.scissorTest=!1,qa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xn||e.mapping===Wn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let A=t||this._allocateTargets();return this._textureToCubeUV(e,A),this._applyPMREM(A),this._cleanup(A),A}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,A={magFilter:pA,minFilter:pA,generateMipmaps:!1,type:Fi,format:aA,colorSpace:Nn,depthBuffer:!1},i=Ju(e,t,A);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ju(e,t,A);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zg(r)),this._blurMaterial=qg(r,e,t)}return i}_compileMaterial(e){let t=new it(this._lodPlanes[0],e);this._renderer.compile(t,Cc)}_sceneToCubeUV(e,t,A,i,r){let o=new Lt(90,1,t,A),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Zu),u.toneMapping=WA,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let g=new VA({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),p=new it(new fn,g),f=!1,S=e.background;S?S.isColor&&(g.color.copy(S),e.background=null,f=!0):(g.color.copy(Zu),f=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(o.up.set(0,l[y],0),o.position.set(r.x,r.y,r.z),o.lookAt(r.x+c[y],r.y,r.z)):x===1?(o.up.set(0,0,l[y]),o.position.set(r.x,r.y,r.z),o.lookAt(r.x,r.y+c[y],r.z)):(o.up.set(0,l[y],0),o.position.set(r.x,r.y,r.z),o.lookAt(r.x,r.y,r.z+c[y]));let b=this._cubeSize;qa(i,x*b,y>2?b:0,b,b),u.setRenderTarget(i),f&&u.render(p,o),u.render(e,o)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=S}_textureToCubeUV(e,t){let A=this._renderer,i=e.mapping===Xn||e.mapping===Wn;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ju());let r=i?this._cubemapMaterial:this._equirectMaterial,s=new it(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let o=this._cubeSize;qa(t,0,0,3*o,2*o),A.setRenderTarget(t),A.render(s,Cc)}_applyPMREM(e){let t=this._renderer,A=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=qu[(i-r-1)%qu.length];this._blur(e,r-1,r,s,a)}t.autoClear=A}_blur(e,t,A,i,r){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,A,i,"latitudinal",r),this._halfBlur(s,e,A,A,i,"longitudinal",r)}_halfBlur(e,t,A,i,r,s,a){let o=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new it(this._lodPlanes[i],l),d=l.uniforms,h=this._sizeLods[A]-1,m=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Jn-1),g=r/m,p=isFinite(r)?1+Math.floor(c*g):Jn;p>Jn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Jn}`);let f=[],S=0;for(let C=0;C<Jn;++C){let F=C/g,_=Math.exp(-F*F/2);f.push(_),C===0?S+=_:C<p&&(S+=2*_)}for(let C=0;C<f.length;C++)f[C]=f[C]/S;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=s==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-A;let x=this._sizeLods[i],b=3*x*(i>y-Bi?i-y+Bi:0),R=4*(this._cubeSize-x);qa(t,b,R,3*x,2*x),o.setRenderTarget(t),o.render(u,Cc)}};function Zg(n){let e=[],t=[],A=[],i=n,r=n-Bi+1+Qu.length;for(let s=0;s<r;s++){let a=Math.pow(2,i);t.push(a);let o=1/a;s>n-Bi?o=Qu[s-n+Bi-1]:s===0&&(o=0),A.push(o);let l=1/(a-2),c=-l,u=1+l,d=[c,c,u,c,u,u,c,c,u,u,c,u],h=6,m=6,g=3,p=2,f=1,S=new Float32Array(g*m*h),y=new Float32Array(p*m*h),x=new Float32Array(f*m*h);for(let R=0;R<h;R++){let C=R%3*2/3-1,F=R>2?0:-1,_=[C,F,0,C+2/3,F,0,C+2/3,F+1,0,C,F,0,C+2/3,F+1,0,C,F+1,0];S.set(_,g*m*R),y.set(d,p*m*R);let M=[R,R,R,R,R,R];x.set(M,f*m*R)}let b=new mt;b.setAttribute("position",new Qt(S,g)),b.setAttribute("uv",new Qt(y,p)),b.setAttribute("faceIndex",new Qt(x,f)),e.push(b),i>Bi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:A}}function Ju(n,e,t){let A=new bA(n,e,t);return A.texture.mapping=Dr,A.texture.name="PMREM.cubeUv",A.scissorTest=!0,A}function qa(n,e,t,A,i){n.viewport.set(e,t,A,i),n.scissor.set(e,t,A,i)}function qg(n,e,t){let A=new Float32Array(Jn),i=new U(0,1,0);return new Mt({name:"SphericalGaussianBlur",defines:{n:Jn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:A},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:XA,depthTest:!1,depthWrite:!1})}function ju(){return new Mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:XA,depthTest:!1,depthWrite:!1})}function Ku(){return new Mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:XA,depthTest:!1,depthWrite:!1})}function Vc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Jg(n){let e=new WeakMap,t=null;function A(a){if(a&&a.isTexture){let o=a.mapping,l=o===ca||o===fa,c=o===Xn||o===Wn;if(l||c){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ja(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let h=a.image;return l&&h&&h.height>0||c&&h&&i(h)?(t===null&&(t=new ja(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let o=0,l=6;for(let c=0;c<l;c++)a[c]!==void 0&&o++;return o===l}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:A,dispose:s}}function jg(n){let e={};function t(A){if(e[A]!==void 0)return e[A];let i;switch(A){case"WEBGL_depth_texture":i=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=n.getExtension(A)}return e[A]=i,i}return{has:function(A){return t(A)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(A){let i=t(A);return i===null&&Mi("THREE.WebGLRenderer: "+A+" extension not supported."),i}}}function Kg(n,e,t,A){let i={},r=new WeakMap;function s(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",s),delete i[d.id];let h=r.get(d);h&&(e.remove(h),r.delete(d)),A.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",s),i[d.id]=!0,t.memory.geometries++),d}function o(u){let d=u.attributes;for(let h in d)e.update(d[h],n.ARRAY_BUFFER)}function l(u){let d=[],h=u.index,m=u.attributes.position,g=0;if(h!==null){let S=h.array;g=h.version;for(let y=0,x=S.length;y<x;y+=3){let b=S[y+0],R=S[y+1],C=S[y+2];d.push(b,R,R,C,C,b)}}else if(m!==void 0){let S=m.array;g=m.version;for(let y=0,x=S.length/3-1;y<x;y+=3){let b=y+0,R=y+1,C=y+2;d.push(b,R,R,C,C,b)}}else return;let p=new(Sc(d)?ur:fr)(d,1);p.version=g;let f=r.get(u);f&&e.remove(f),r.set(u,p)}function c(u){let d=r.get(u);if(d){let h=u.index;h!==null&&d.version<h.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:o,getWireframeAttribute:c}}function $g(n,e,t){let A;function i(d){A=d}let r,s;function a(d){r=d.type,s=d.bytesPerElement}function o(d,h){n.drawElements(A,h,r,d*s),t.update(h,A,1)}function l(d,h,m){m!==0&&(n.drawElementsInstanced(A,h,r,d*s,m),t.update(h,A,m))}function c(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(A,h,0,r,d,0,m);let p=0;for(let f=0;f<m;f++)p+=h[f];t.update(p,A,1)}function u(d,h,m,g){if(m===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)l(d[f]/s,h[f],g[f]);else{p.multiDrawElementsInstancedWEBGL(A,h,0,r,d,0,g,0,m);let f=0;for(let S=0;S<m;S++)f+=h[S]*g[S];t.update(f,A,1)}}this.setMode=i,this.setIndex=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function ex(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function A(r,s,a){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:A}}function tx(n,e,t){let A=new WeakMap,i=new dt;function r(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,d=A.get(a);if(d===void 0||d.count!==u){let _=function(){C.dispose(),A.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],y=0;h===!0&&(y=1),m===!0&&(y=2),g===!0&&(y=3);let x=a.attributes.position.count*y,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let R=new Float32Array(x*b*4*u),C=new or(R,x,b,u);C.type=yA,C.needsUpdate=!0;let F=y*4;for(let M=0;M<u;M++){let T=p[M],P=f[M],I=S[M],B=x*b*4*M;for(let k=0;k<T.count;k++){let L=k*F;h===!0&&(i.fromBufferAttribute(T,k),R[B+L+0]=i.x,R[B+L+1]=i.y,R[B+L+2]=i.z,R[B+L+3]=0),m===!0&&(i.fromBufferAttribute(P,k),R[B+L+4]=i.x,R[B+L+5]=i.y,R[B+L+6]=i.z,R[B+L+7]=0),g===!0&&(i.fromBufferAttribute(I,k),R[B+L+8]=i.x,R[B+L+9]=i.y,R[B+L+10]=i.z,R[B+L+11]=I.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new de(x,b)},A.set(a,d),a.addEventListener("dispose",_)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let h=0;for(let g=0;g<l.length;g++)h+=l[g];let m=a.morphTargetsRelative?1:1-h;o.getUniforms().setValue(n,"morphTargetBaseInfluence",m),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Ax(n,e,t,A){let i=new WeakMap;function r(o){let l=A.render.frame,c=o.geometry,u=e.get(o,c);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),i.get(o)!==l&&(t.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,n.ARRAY_BUFFER),i.set(o,l))),o.isSkinnedMesh){let d=o.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function s(){i=new WeakMap}function a(o){let l=o.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:s}}var gd=new Ht,$u=new xr(1,1),xd=new or,vd=new Us,yd=new hr,ed=[],td=[],Ad=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function Oi(n,e,t){let A=n[0];if(A<=0||A>0)return n;let i=e*t,r=ed[i];if(r===void 0&&(r=new Float32Array(i),ed[i]=r),e!==0){A.toArray(r,0);for(let s=1,a=0;s!==e;++s)a+=t,n[s].toArray(r,a)}return r}function wt(n,e){if(n.length!==e.length)return!1;for(let t=0,A=n.length;t<A;t++)if(n[t]!==e[t])return!1;return!0}function Rt(n,e){for(let t=0,A=e.length;t<A;t++)n[t]=e[t]}function Ka(n,e){let t=td[e];t===void 0&&(t=new Int32Array(e),td[e]=t);for(let A=0;A!==e;++A)t[A]=n.allocateTextureUnit();return t}function nx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ix(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2fv(this.addr,e),Rt(t,e)}}function rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;n.uniform3fv(this.addr,e),Rt(t,e)}}function sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4fv(this.addr,e),Rt(t,e)}}function ax(n,e){let t=this.cache,A=e.elements;if(A===void 0){if(wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(wt(t,A))return;id.set(A),n.uniformMatrix2fv(this.addr,!1,id),Rt(t,A)}}function ox(n,e){let t=this.cache,A=e.elements;if(A===void 0){if(wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(wt(t,A))return;nd.set(A),n.uniformMatrix3fv(this.addr,!1,nd),Rt(t,A)}}function lx(n,e){let t=this.cache,A=e.elements;if(A===void 0){if(wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(wt(t,A))return;Ad.set(A),n.uniformMatrix4fv(this.addr,!1,Ad),Rt(t,A)}}function cx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2iv(this.addr,e),Rt(t,e)}}function ux(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3iv(this.addr,e),Rt(t,e)}}function dx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4iv(this.addr,e),Rt(t,e)}}function hx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2uiv(this.addr,e),Rt(t,e)}}function mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3uiv(this.addr,e),Rt(t,e)}}function gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4uiv(this.addr,e),Rt(t,e)}}function xx(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i);let r;this.type===n.SAMPLER_2D_SHADOW?($u.compareFunction=_c,r=$u):r=gd,t.setTexture2D(e||r,i)}function vx(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTexture3D(e||vd,i)}function yx(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTextureCube(e||yd,i)}function _x(n,e,t){let A=this.cache,i=t.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),t.setTexture2DArray(e||xd,i)}function Mx(n){switch(n){case 5126:return nx;case 35664:return ix;case 35665:return rx;case 35666:return sx;case 35674:return ax;case 35675:return ox;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return fx;case 35668:case 35672:return ux;case 35669:case 35673:return dx;case 5125:return hx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return yx;case 36289:case 36303:case 36311:case 36292:return _x}}function Sx(n,e){n.uniform1fv(this.addr,e)}function Ex(n,e){let t=Oi(e,this.size,2);n.uniform2fv(this.addr,t)}function bx(n,e){let t=Oi(e,this.size,3);n.uniform3fv(this.addr,t)}function Tx(n,e){let t=Oi(e,this.size,4);n.uniform4fv(this.addr,t)}function wx(n,e){let t=Oi(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Rx(n,e){let t=Oi(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Cx(n,e){let t=Oi(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Px(n,e){n.uniform1iv(this.addr,e)}function Fx(n,e){n.uniform2iv(this.addr,e)}function Dx(n,e){n.uniform3iv(this.addr,e)}function Ix(n,e){n.uniform4iv(this.addr,e)}function Ux(n,e){n.uniform1uiv(this.addr,e)}function Bx(n,e){n.uniform2uiv(this.addr,e)}function Lx(n,e){n.uniform3uiv(this.addr,e)}function Nx(n,e){n.uniform4uiv(this.addr,e)}function Ox(n,e,t){let A=this.cache,i=e.length,r=Ka(t,i);wt(A,r)||(n.uniform1iv(this.addr,r),Rt(A,r));for(let s=0;s!==i;++s)t.setTexture2D(e[s]||gd,r[s])}function kx(n,e,t){let A=this.cache,i=e.length,r=Ka(t,i);wt(A,r)||(n.uniform1iv(this.addr,r),Rt(A,r));for(let s=0;s!==i;++s)t.setTexture3D(e[s]||vd,r[s])}function Hx(n,e,t){let A=this.cache,i=e.length,r=Ka(t,i);wt(A,r)||(n.uniform1iv(this.addr,r),Rt(A,r));for(let s=0;s!==i;++s)t.setTextureCube(e[s]||yd,r[s])}function zx(n,e,t){let A=this.cache,i=e.length,r=Ka(t,i);wt(A,r)||(n.uniform1iv(this.addr,r),Rt(A,r));for(let s=0;s!==i;++s)t.setTexture2DArray(e[s]||xd,r[s])}function Gx(n){switch(n){case 5126:return Sx;case 35664:return Ex;case 35665:return bx;case 35666:return Tx;case 35674:return wx;case 35675:return Rx;case 35676:return Cx;case 5124:case 35670:return Px;case 35667:case 35671:return Fx;case 35668:case 35672:return Dx;case 35669:case 35673:return Ix;case 5125:return Ux;case 36294:return Bx;case 36295:return Lx;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return zx}}var Bc=class{constructor(e,t,A){this.id=e,this.addr=A,this.cache=[],this.type=t.type,this.setValue=Mx(t.type)}},Lc=class{constructor(e,t,A){this.id=e,this.addr=A,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gx(t.type)}},Nc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,A){let i=this.seq;for(let r=0,s=i.length;r!==s;++r){let a=i[r];a.setValue(e,t[a.id],A)}}},Uc=/(\w+)(\])?(\[|\.)?/g;function rd(n,e){n.seq.push(e),n.map[e.id]=e}function Vx(n,e,t){let A=n.name,i=A.length;for(Uc.lastIndex=0;;){let r=Uc.exec(A),s=Uc.lastIndex,a=r[1],o=r[2]==="]",l=r[3];if(o&&(a=a|0),l===void 0||l==="["&&s+2===i){rd(t,l===void 0?new Bc(a,n,e):new Lc(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Nc(a),rd(t,u)),t=u}}}var Li=class{constructor(e,t){this.seq=[],this.map={};let A=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<A;++i){let r=e.getActiveUniform(t,i),s=e.getUniformLocation(t,r.name);Vx(r,s,this)}}setValue(e,t,A,i){let r=this.map[t];r!==void 0&&r.setValue(e,A,i)}setOptional(e,t,A){let i=t[A];i!==void 0&&this.setValue(e,A,i)}static upload(e,t,A,i){for(let r=0,s=t.length;r!==s;++r){let a=t[r],o=A[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,i)}}static seqWithValue(e,t){let A=[];for(let i=0,r=e.length;i!==r;++i){let s=e[i];s.id in t&&A.push(s)}return A}};function sd(n,e,t){let A=n.createShader(e);return n.shaderSource(A,t),n.compileShader(A),A}var Xx=37297,Wx=0;function Yx(n,e){let t=n.split(`
`),A=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=i;s<r;s++){let a=s+1;A.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return A.join(`
`)}var ad=new ze;function Qx(n){Ke._getMatrix(ad,Ke.workingColorSpace,n);let e=`mat3( ${ad.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(n)){case sr:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function od(n,e,t){let A=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(A&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Yx(n.getShaderSource(e),a)}else return r}function Zx(n,e){let t=Qx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function qx(n,e){let t;switch(e){case Eu:t="Linear";break;case bu:t="Reinhard";break;case Tu:t="Cineon";break;case wu:t="ACESFilmic";break;case Cu:t="AgX";break;case Pu:t="Neutral";break;case Ru:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ja=new U;function Jx(){Ke.getLuminanceCoefficients(Ja);let n=Ja.x.toFixed(4),e=Ja.y.toFixed(4),t=Ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function Kx(n){let e=[];for(let t in n){let A=n[t];A!==!1&&e.push("#define "+t+" "+A)}return e.join(`
`)}function $x(n,e){let t={},A=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let i=0;i<A;i++){let r=n.getActiveAttrib(e,i),s=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[s]={type:r.type,location:n.getAttribLocation(e,s),locationSize:a}}return t}function Hr(n){return n!==""}function ld(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function cd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var e0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oc(n){return n.replace(e0,A0)}var t0=new Map;function A0(n,e){let t=Ve[e];if(t===void 0){let A=t0.get(e);if(A!==void 0)t=Ve[A],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,A);else throw new Error("Can not resolve #include <"+e+">")}return Oc(t)}var n0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(n){return n.replace(n0,i0)}function i0(n,e,t,A){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=A.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ud(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function r0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Pr?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===nu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===RA&&(e="SHADOWMAP_TYPE_VSM"),e}function s0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Xn:case Wn:e="ENVMAP_TYPE_CUBE";break;case Dr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function a0(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Wn:e="ENVMAP_MODE_REFRACTION";break}return e}function o0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Fr:e="ENVMAP_BLENDING_MULTIPLY";break;case Mu:e="ENVMAP_BLENDING_MIX";break;case Su:e="ENVMAP_BLENDING_ADD";break}return e}function l0(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,A=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:A,maxMip:t}}function c0(n,e,t,A){let i=n.getContext(),r=t.defines,s=t.vertexShader,a=t.fragmentShader,o=r0(t),l=s0(t),c=a0(t),u=o0(t),d=l0(t),h=jx(t),m=Kx(r),g=i.createProgram(),p,f,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hr).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hr).join(`
`),f.length>0&&(f+=`
`)):(p=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),f=[ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==WA?"#define TONE_MAPPING":"",t.toneMapping!==WA?Ve.tonemapping_pars_fragment:"",t.toneMapping!==WA?qx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,Zx("linearToOutputTexel",t.outputColorSpace),Jx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hr).join(`
`)),s=Oc(s),s=ld(s,t),s=cd(s,t),a=Oc(a),a=ld(a,t),a=cd(a,t),s=fd(s),a=fd(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===Mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=S+p+s,x=S+f+a,b=sd(i,i.VERTEX_SHADER,y),R=sd(i,i.FRAGMENT_SHADER,x);i.attachShader(g,b),i.attachShader(g,R),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function C(T){if(n.debug.checkShaderErrors){let P=i.getProgramInfoLog(g)||"",I=i.getShaderInfoLog(b)||"",B=i.getShaderInfoLog(R)||"",k=P.trim(),L=I.trim(),Z=B.trim(),G=!0,$=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,g,b,R);else{let re=od(i,b,"vertex"),xe=od(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+k+`
`+re+`
`+xe)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(L===""||Z==="")&&($=!1);$&&(T.diagnostics={runnable:G,programLog:k,vertexShader:{log:L,prefix:p},fragmentShader:{log:Z,prefix:f}})}i.deleteShader(b),i.deleteShader(R),F=new Li(i,g),_=$x(i,g)}let F;this.getUniforms=function(){return F===void 0&&C(this),F};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(g,Xx)),M},this.destroy=function(){A.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=R,this}var f0=0,kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,A=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(A),s=this._getShaderCacheForMaterial(e);return s.has(i)===!1&&(s.add(i),i.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let A of t)A.usedTimes--,A.usedTimes===0&&this.shaderCache.delete(A.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,A=t.get(e);return A===void 0&&(A=new Set,t.set(e,A)),A}_getShaderStage(e){let t=this.shaderCache,A=t.get(e);return A===void 0&&(A=new Hc(e),t.set(e,A)),A}},Hc=class{constructor(e){this.id=f0++,this.code=e,this.usedTimes=0}};function u0(n,e,t,A,i,r,s){let a=new cr,o=new kc,l=new Set,c=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,h=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,M,T,P,I){let B=P.fog,k=I.geometry,L=_.isMeshStandardMaterial?P.environment:null,Z=(_.isMeshStandardMaterial?t:e).get(_.envMap||L),G=Z&&Z.mapping===Dr?Z.image.height:null,$=m[_.type];_.precision!==null&&(h=i.getMaxPrecision(_.precision),h!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));let re=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,xe=re!==void 0?re.length:0,Pe=0;k.morphAttributes.position!==void 0&&(Pe=1),k.morphAttributes.normal!==void 0&&(Pe=2),k.morphAttributes.color!==void 0&&(Pe=3);let Ye,tt,Xe,J;if($){let et=CA[$];Ye=et.vertexShader,tt=et.fragmentShader}else Ye=_.vertexShader,tt=_.fragmentShader,o.update(_),Xe=o.getVertexShaderID(_),J=o.getFragmentShaderID(_);let ee=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Ie=I.isInstancedMesh===!0,Ee=I.isBatchedMesh===!0,Qe=!!_.map,ht=!!_.matcap,D=!!Z,st=!!_.aoMap,Ne=!!_.lightMap,we=!!_.bumpMap,ve=!!_.normalMap,je=!!_.displacementMap,pe=!!_.emissiveMap,Oe=!!_.metalnessMap,_t=!!_.roughnessMap,pt=_.anisotropy>0,E=_.clearcoat>0,v=_.dispersion>0,O=_.iridescence>0,X=_.sheen>0,q=_.transmission>0,Q=pt&&!!_.anisotropyMap,fe=E&&!!_.clearcoatMap,ie=E&&!!_.clearcoatNormalMap,ye=E&&!!_.clearcoatRoughnessMap,_e=O&&!!_.iridescenceMap,Ae=O&&!!_.iridescenceThicknessMap,oe=X&&!!_.sheenColorMap,Te=X&&!!_.sheenRoughnessMap,Me=!!_.specularMap,ae=!!_.specularColorMap,Le=!!_.specularIntensityMap,N=q&&!!_.transmissionMap,K=q&&!!_.thicknessMap,se=!!_.gradientMap,ue=!!_.alphaMap,te=_.alphaTest>0,j=!!_.alphaHash,ge=!!_.extensions,He=WA;_.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(He=n.toneMapping);let ct={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:Ye,fragmentShader:tt,defines:_.defines,customVertexShaderID:Xe,customFragmentShaderID:J,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:Ee,batchingColor:Ee&&I._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&I.instanceColor!==null,instancingMorph:Ie&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Nn,alphaToCoverage:!!_.alphaToCoverage,map:Qe,matcap:ht,envMap:D,envMapMode:D&&Z.mapping,envMapCubeUVHeight:G,aoMap:st,lightMap:Ne,bumpMap:we,normalMap:ve,displacementMap:d&&je,emissiveMap:pe,normalMapObjectSpace:ve&&_.normalMapType===Uu,normalMapTangentSpace:ve&&_.normalMapType===Or,metalnessMap:Oe,roughnessMap:_t,anisotropy:pt,anisotropyMap:Q,clearcoat:E,clearcoatMap:fe,clearcoatNormalMap:ie,clearcoatRoughnessMap:ye,dispersion:v,iridescence:O,iridescenceMap:_e,iridescenceThicknessMap:Ae,sheen:X,sheenColorMap:oe,sheenRoughnessMap:Te,specularMap:Me,specularColorMap:ae,specularIntensityMap:Le,transmission:q,transmissionMap:N,thicknessMap:K,gradientMap:se,opaque:_.transparent===!1&&_.blending===Bn&&_.alphaToCoverage===!1,alphaMap:ue,alphaTest:te,alphaHash:j,combine:_.combine,mapUv:Qe&&g(_.map.channel),aoMapUv:st&&g(_.aoMap.channel),lightMapUv:Ne&&g(_.lightMap.channel),bumpMapUv:we&&g(_.bumpMap.channel),normalMapUv:ve&&g(_.normalMap.channel),displacementMapUv:je&&g(_.displacementMap.channel),emissiveMapUv:pe&&g(_.emissiveMap.channel),metalnessMapUv:Oe&&g(_.metalnessMap.channel),roughnessMapUv:_t&&g(_.roughnessMap.channel),anisotropyMapUv:Q&&g(_.anisotropyMap.channel),clearcoatMapUv:fe&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:ie&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Te&&g(_.sheenRoughnessMap.channel),specularMapUv:Me&&g(_.specularMap.channel),specularColorMapUv:ae&&g(_.specularColorMap.channel),specularIntensityMapUv:Le&&g(_.specularIntensityMap.channel),transmissionMapUv:N&&g(_.transmissionMap.channel),thicknessMapUv:K&&g(_.thicknessMap.channel),alphaMapUv:ue&&g(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ve||pt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(Qe||ue),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:I.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Pe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:He,decodeVideoTexture:Qe&&_.map.isVideoTexture===!0&&Ke.getTransfer(_.map.colorSpace)===At,decodeVideoTextureEmissive:pe&&_.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(_.emissiveMap.colorSpace)===At,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===yt,flipSided:_.side===Gt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ge&&_.extensions.clipCullDistance===!0&&A.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&_.extensions.multiDraw===!0||Ee)&&A.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:A.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function f(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)M.push(T),M.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(S(M,_),y(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function S(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function y(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),_.push(a.mask)}function x(_){let M=m[_.type],T;if(M){let P=CA[M];T=Wu.clone(P.uniforms)}else T=_.uniforms;return T}function b(_,M){let T;for(let P=0,I=c.length;P<I;P++){let B=c[P];if(B.cacheKey===M){T=B,++T.usedTimes;break}}return T===void 0&&(T=new c0(n,M,_,r),c.push(T)),T}function R(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),_.destroy()}}function C(_){o.remove(_)}function F(){o.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:x,acquireProgram:b,releaseProgram:R,releaseShaderCache:C,programs:c,dispose:F}}function d0(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function A(s){n.delete(s)}function i(s,a,o){n.get(s)[a]=o}function r(){n=new WeakMap}return{has:e,get:t,remove:A,update:i,dispose:r}}function h0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function dd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function hd(){let n=[],e=0,t=[],A=[],i=[];function r(){e=0,t.length=0,A.length=0,i.length=0}function s(u,d,h,m,g,p){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:h,groupOrder:m,renderOrder:u.renderOrder,z:g,group:p},n[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=h,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=g,f.group=p),e++,f}function a(u,d,h,m,g,p){let f=s(u,d,h,m,g,p);h.transmission>0?A.push(f):h.transparent===!0?i.push(f):t.push(f)}function o(u,d,h,m,g,p){let f=s(u,d,h,m,g,p);h.transmission>0?A.unshift(f):h.transparent===!0?i.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||h0),A.length>1&&A.sort(d||dd),i.length>1&&i.sort(d||dd)}function c(){for(let u=e,d=n.length;u<d;u++){let h=n[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:A,transparent:i,init:r,push:a,unshift:o,finish:c,sort:l}}function p0(){let n=new WeakMap;function e(A,i){let r=n.get(A),s;return r===void 0?(s=new hd,n.set(A,[s])):i>=r.length?(s=new hd,r.push(s)):s=r[i],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function m0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ce};break;case"SpotLight":t={position:new U,direction:new U,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function g0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var x0=0;function v0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function y0(n){let e=new m0,t=g0(),A={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)A.probe.push(new U);let i=new U,r=new nt,s=new nt;function a(l){let c=0,u=0,d=0;for(let _=0;_<9;_++)A.probe[_].set(0,0,0);let h=0,m=0,g=0,p=0,f=0,S=0,y=0,x=0,b=0,R=0,C=0;l.sort(v0);for(let _=0,M=l.length;_<M;_++){let T=l[_],P=T.color,I=T.intensity,B=T.distance,k=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)c+=P.r*I,u+=P.g*I,d+=P.b*I;else if(T.isLightProbe){for(let L=0;L<9;L++)A.probe[L].addScaledVector(T.sh.coefficients[L],I);C++}else if(T.isDirectionalLight){let L=e.get(T);if(L.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Z=T.shadow,G=t.get(T);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,A.directionalShadow[h]=G,A.directionalShadowMap[h]=k,A.directionalShadowMatrix[h]=T.shadow.matrix,S++}A.directional[h]=L,h++}else if(T.isSpotLight){let L=e.get(T);L.position.setFromMatrixPosition(T.matrixWorld),L.color.copy(P).multiplyScalar(I),L.distance=B,L.coneCos=Math.cos(T.angle),L.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),L.decay=T.decay,A.spot[g]=L;let Z=T.shadow;if(T.map&&(A.spotLightMap[b]=T.map,b++,Z.updateMatrices(T),T.castShadow&&R++),A.spotLightMatrix[g]=Z.matrix,T.castShadow){let G=t.get(T);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,A.spotShadow[g]=G,A.spotShadowMap[g]=k,x++}g++}else if(T.isRectAreaLight){let L=e.get(T);L.color.copy(P).multiplyScalar(I),L.halfWidth.set(T.width*.5,0,0),L.halfHeight.set(0,T.height*.5,0),A.rectArea[p]=L,p++}else if(T.isPointLight){let L=e.get(T);if(L.color.copy(T.color).multiplyScalar(T.intensity),L.distance=T.distance,L.decay=T.decay,T.castShadow){let Z=T.shadow,G=t.get(T);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,G.shadowCameraNear=Z.camera.near,G.shadowCameraFar=Z.camera.far,A.pointShadow[m]=G,A.pointShadowMap[m]=k,A.pointShadowMatrix[m]=T.shadow.matrix,y++}A.point[m]=L,m++}else if(T.isHemisphereLight){let L=e.get(T);L.skyColor.copy(T.color).multiplyScalar(I),L.groundColor.copy(T.groundColor).multiplyScalar(I),A.hemi[f]=L,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(A.rectAreaLTC1=le.LTC_FLOAT_1,A.rectAreaLTC2=le.LTC_FLOAT_2):(A.rectAreaLTC1=le.LTC_HALF_1,A.rectAreaLTC2=le.LTC_HALF_2)),A.ambient[0]=c,A.ambient[1]=u,A.ambient[2]=d;let F=A.hash;(F.directionalLength!==h||F.pointLength!==m||F.spotLength!==g||F.rectAreaLength!==p||F.hemiLength!==f||F.numDirectionalShadows!==S||F.numPointShadows!==y||F.numSpotShadows!==x||F.numSpotMaps!==b||F.numLightProbes!==C)&&(A.directional.length=h,A.spot.length=g,A.rectArea.length=p,A.point.length=m,A.hemi.length=f,A.directionalShadow.length=S,A.directionalShadowMap.length=S,A.pointShadow.length=y,A.pointShadowMap.length=y,A.spotShadow.length=x,A.spotShadowMap.length=x,A.directionalShadowMatrix.length=S,A.pointShadowMatrix.length=y,A.spotLightMatrix.length=x+b-R,A.spotLightMap.length=b,A.numSpotLightShadowsWithMaps=R,A.numLightProbes=C,F.directionalLength=h,F.pointLength=m,F.spotLength=g,F.rectAreaLength=p,F.hemiLength=f,F.numDirectionalShadows=S,F.numPointShadows=y,F.numSpotShadows=x,F.numSpotMaps=b,F.numLightProbes=C,A.version=x0++)}function o(l,c){let u=0,d=0,h=0,m=0,g=0,p=c.matrixWorldInverse;for(let f=0,S=l.length;f<S;f++){let y=l[f];if(y.isDirectionalLight){let x=A.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),u++}else if(y.isSpotLight){let x=A.spot[h];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),h++}else if(y.isRectAreaLight){let x=A.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),s.identity(),r.copy(y.matrixWorld),r.premultiply(p),s.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(s),x.halfHeight.applyMatrix4(s),m++}else if(y.isPointLight){let x=A.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let x=A.hemi[g];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),g++}}}return{setup:a,setupView:o,state:A}}function pd(n){let e=new y0(n),t=[],A=[];function i(c){l.camera=c,t.length=0,A.length=0}function r(c){t.push(c)}function s(c){A.push(c)}function a(){e.setup(t)}function o(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:A,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:o,pushLight:r,pushShadow:s}}function _0(n){let e=new WeakMap;function t(i,r=0){let s=e.get(i),a;return s===void 0?(a=new pd(n),e.set(i,[a])):r>=s.length?(a=new pd(n),s.push(a)):a=s[r],a}function A(){e=new WeakMap}return{get:t,dispose:A}}var M0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function E0(n,e,t){let A=new bi,i=new de,r=new de,s=new dt,a=new Ws({depthPacking:Iu}),o=new Ys,l={},c=t.maxTextureSize,u={[HA]:Gt,[Gt]:HA,[yt]:yt},d=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:M0,fragmentShader:S0}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let m=new mt;m.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new it(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let f=this.type;this.render=function(R,C,F){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let _=n.getRenderTarget(),M=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),P=n.state;P.setBlending(XA),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=f!==RA&&this.type===RA,B=f===RA&&this.type!==RA;for(let k=0,L=R.length;k<L;k++){let Z=R[k],G=Z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let $=G.getFrameExtents();if(i.multiply($),r.copy(G.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/$.x),i.x=r.x*$.x,G.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/$.y),i.y=r.y*$.y,G.mapSize.y=r.y)),G.map===null||I===!0||B===!0){let xe=this.type!==RA?{minFilter:Zt,magFilter:Zt}:{};G.map!==null&&G.map.dispose(),G.map=new bA(i.x,i.y,xe),G.map.texture.name=Z.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let re=G.getViewportCount();for(let xe=0;xe<re;xe++){let Pe=G.getViewport(xe);s.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),P.viewport(s),G.updateMatrices(Z,xe),A=G.getFrustum(),x(C,F,G.camera,Z,this.type)}G.isPointLightShadow!==!0&&this.type===RA&&S(G,F),G.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(_,M,T)};function S(R,C){let F=e.update(g);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,h.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new bA(i.x,i.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(C,null,F,d,g,null),h.uniforms.shadow_pass.value=R.mapPass.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(C,null,F,h,g,null)}function y(R,C,F,_){let M=null,T=F.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(T!==void 0)M=T;else if(M=F.isPointLight===!0?o:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let P=M.uuid,I=C.uuid,B=l[P];B===void 0&&(B={},l[P]=B);let k=B[I];k===void 0&&(k=M.clone(),B[I]=k,C.addEventListener("dispose",b)),M=k}if(M.visible=C.visible,M.wireframe=C.wireframe,_===RA?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,F.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=n.properties.get(M);P.light=F}return M}function x(R,C,F,_,M){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===RA)&&(!R.frustumCulled||A.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,R.matrixWorld);let I=e.update(R),B=R.material;if(Array.isArray(B)){let k=I.groups;for(let L=0,Z=k.length;L<Z;L++){let G=k[L],$=B[G.materialIndex];if($&&$.visible){let re=y(R,$,_,M);R.onBeforeShadow(n,R,C,F,I,re,G),n.renderBufferDirect(F,null,I,re,R,G),R.onAfterShadow(n,R,C,F,I,re,G)}}}else if(B.visible){let k=y(R,B,_,M);R.onBeforeShadow(n,R,C,F,I,k,null),n.renderBufferDirect(F,null,I,k,R,null),R.onAfterShadow(n,R,C,F,I,k,null)}}let P=R.children;for(let I=0,B=P.length;I<B;I++)x(P[I],C,F,_,M)}function b(R){R.target.removeEventListener("dispose",b);for(let F in l){let _=l[F],M=R.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}var b0={[na]:ia,[ra]:oa,[sa]:la,[Ln]:aa,[ia]:na,[oa]:ra,[la]:sa,[aa]:Ln};function T0(n,e){function t(){let N=!1,K=new dt,se=null,ue=new dt(0,0,0,0);return{setMask:function(te){se!==te&&!N&&(n.colorMask(te,te,te,te),se=te)},setLocked:function(te){N=te},setClear:function(te,j,ge,He,ct){ct===!0&&(te*=He,j*=He,ge*=He),K.set(te,j,ge,He),ue.equals(K)===!1&&(n.clearColor(te,j,ge,He),ue.copy(K))},reset:function(){N=!1,se=null,ue.set(-1,0,0,0)}}}function A(){let N=!1,K=!1,se=null,ue=null,te=null;return{setReversed:function(j){if(K!==j){let ge=e.get("EXT_clip_control");j?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),K=j;let He=te;te=null,this.setClear(He)}},getReversed:function(){return K},setTest:function(j){j?ee(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(j){se!==j&&!N&&(n.depthMask(j),se=j)},setFunc:function(j){if(K&&(j=b0[j]),ue!==j){switch(j){case na:n.depthFunc(n.NEVER);break;case ia:n.depthFunc(n.ALWAYS);break;case ra:n.depthFunc(n.LESS);break;case Ln:n.depthFunc(n.LEQUAL);break;case sa:n.depthFunc(n.EQUAL);break;case aa:n.depthFunc(n.GEQUAL);break;case oa:n.depthFunc(n.GREATER);break;case la:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=j}},setLocked:function(j){N=j},setClear:function(j){te!==j&&(K&&(j=1-j),n.clearDepth(j),te=j)},reset:function(){N=!1,se=null,ue=null,te=null,K=!1}}}function i(){let N=!1,K=null,se=null,ue=null,te=null,j=null,ge=null,He=null,ct=null;return{setTest:function(et){N||(et?ee(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(et){K!==et&&!N&&(n.stencilMask(et),K=et)},setFunc:function(et,DA,SA){(se!==et||ue!==DA||te!==SA)&&(n.stencilFunc(et,DA,SA),se=et,ue=DA,te=SA)},setOp:function(et,DA,SA){(j!==et||ge!==DA||He!==SA)&&(n.stencilOp(et,DA,SA),j=et,ge=DA,He=SA)},setLocked:function(et){N=et},setClear:function(et){ct!==et&&(n.clearStencil(et),ct=et)},reset:function(){N=!1,K=null,se=null,ue=null,te=null,j=null,ge=null,He=null,ct=null}}}let r=new t,s=new A,a=new i,o=new WeakMap,l=new WeakMap,c={},u={},d=new WeakMap,h=[],m=null,g=!1,p=null,f=null,S=null,y=null,x=null,b=null,R=null,C=new Ce(0,0,0),F=0,_=!1,M=null,T=null,P=null,I=null,B=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,Z=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),L=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),L=Z>=2);let $=null,re={},xe=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),Ye=new dt().fromArray(xe),tt=new dt().fromArray(Pe);function Xe(N,K,se,ue){let te=new Uint8Array(4),j=n.createTexture();n.bindTexture(N,j),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ge=0;ge<se;ge++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,te):n.texImage2D(K+ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,te);return j}let J={};J[n.TEXTURE_2D]=Xe(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=Xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=Xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=Xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),ee(n.DEPTH_TEST),s.setFunc(Ln),we(!1),ve(lc),ee(n.CULL_FACE),st(XA);function ee(N){c[N]!==!0&&(n.enable(N),c[N]=!0)}function me(N){c[N]!==!1&&(n.disable(N),c[N]=!1)}function Ie(N,K){return u[N]!==K?(n.bindFramebuffer(N,K),u[N]=K,N===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=K),N===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=K),!0):!1}function Ee(N,K){let se=h,ue=!1;if(N){se=d.get(K),se===void 0&&(se=[],d.set(K,se));let te=N.textures;if(se.length!==te.length||se[0]!==n.COLOR_ATTACHMENT0){for(let j=0,ge=te.length;j<ge;j++)se[j]=n.COLOR_ATTACHMENT0+j;se.length=te.length,ue=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,ue=!0);ue&&n.drawBuffers(se)}function Qe(N){return m!==N?(n.useProgram(N),m=N,!0):!1}let ht={[cn]:n.FUNC_ADD,[ru]:n.FUNC_SUBTRACT,[su]:n.FUNC_REVERSE_SUBTRACT};ht[au]=n.MIN,ht[ou]=n.MAX;let D={[lu]:n.ZERO,[cu]:n.ONE,[fu]:n.SRC_COLOR,[Ts]:n.SRC_ALPHA,[gu]:n.SRC_ALPHA_SATURATE,[pu]:n.DST_COLOR,[du]:n.DST_ALPHA,[uu]:n.ONE_MINUS_SRC_COLOR,[ws]:n.ONE_MINUS_SRC_ALPHA,[mu]:n.ONE_MINUS_DST_COLOR,[hu]:n.ONE_MINUS_DST_ALPHA,[xu]:n.CONSTANT_COLOR,[vu]:n.ONE_MINUS_CONSTANT_COLOR,[yu]:n.CONSTANT_ALPHA,[_u]:n.ONE_MINUS_CONSTANT_ALPHA};function st(N,K,se,ue,te,j,ge,He,ct,et){if(N===XA){g===!0&&(me(n.BLEND),g=!1);return}if(g===!1&&(ee(n.BLEND),g=!0),N!==iu){if(N!==p||et!==_){if((f!==cn||x!==cn)&&(n.blendEquation(n.FUNC_ADD),f=cn,x=cn),et)switch(N){case Bn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cc:n.blendFunc(n.ONE,n.ONE);break;case fc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Bn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,y=null,b=null,R=null,C.set(0,0,0),F=0,p=N,_=et}return}te=te||K,j=j||se,ge=ge||ue,(K!==f||te!==x)&&(n.blendEquationSeparate(ht[K],ht[te]),f=K,x=te),(se!==S||ue!==y||j!==b||ge!==R)&&(n.blendFuncSeparate(D[se],D[ue],D[j],D[ge]),S=se,y=ue,b=j,R=ge),(He.equals(C)===!1||ct!==F)&&(n.blendColor(He.r,He.g,He.b,ct),C.copy(He),F=ct),p=N,_=!1}function Ne(N,K){N.side===yt?me(n.CULL_FACE):ee(n.CULL_FACE);let se=N.side===Gt;K&&(se=!se),we(se),N.blending===Bn&&N.transparent===!1?st(XA):st(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),s.setFunc(N.depthFunc),s.setTest(N.depthTest),s.setMask(N.depthWrite),r.setMask(N.colorWrite);let ue=N.stencilWrite;a.setTest(ue),ue&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),pe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function we(N){M!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),M=N)}function ve(N){N!==tu?(ee(n.CULL_FACE),N!==T&&(N===lc?n.cullFace(n.BACK):N===Au?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),T=N}function je(N){N!==P&&(L&&n.lineWidth(N),P=N)}function pe(N,K,se){N?(ee(n.POLYGON_OFFSET_FILL),(I!==K||B!==se)&&(n.polygonOffset(K,se),I=K,B=se)):me(n.POLYGON_OFFSET_FILL)}function Oe(N){N?ee(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function _t(N){N===void 0&&(N=n.TEXTURE0+k-1),$!==N&&(n.activeTexture(N),$=N)}function pt(N,K,se){se===void 0&&($===null?se=n.TEXTURE0+k-1:se=$);let ue=re[se];ue===void 0&&(ue={type:void 0,texture:void 0},re[se]=ue),(ue.type!==N||ue.texture!==K)&&($!==se&&(n.activeTexture(se),$=se),n.bindTexture(N,K||J[N]),ue.type=N,ue.texture=K)}function E(){let N=re[$];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function fe(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ye(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(N){Ye.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Ye.copy(N))}function Te(N){tt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),tt.copy(N))}function Me(N,K){let se=l.get(K);se===void 0&&(se=new WeakMap,l.set(K,se));let ue=se.get(N);ue===void 0&&(ue=n.getUniformBlockIndex(K,N.name),se.set(N,ue))}function ae(N,K){let ue=l.get(K).get(N);o.get(K)!==ue&&(n.uniformBlockBinding(K,ue,N.__bindingPointIndex),o.set(K,ue))}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},$=null,re={},u={},d=new WeakMap,h=[],m=null,g=!1,p=null,f=null,S=null,y=null,x=null,b=null,R=null,C=new Ce(0,0,0),F=0,_=!1,M=null,T=null,P=null,I=null,B=null,Ye.set(0,0,n.canvas.width,n.canvas.height),tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:ee,disable:me,bindFramebuffer:Ie,drawBuffers:Ee,useProgram:Qe,setBlending:st,setMaterial:Ne,setFlipSided:we,setCullFace:ve,setLineWidth:je,setPolygonOffset:pe,setScissorTest:Oe,activeTexture:_t,bindTexture:pt,unbindTexture:E,compressedTexImage2D:v,compressedTexImage3D:O,texImage2D:_e,texImage3D:Ae,updateUBOMapping:Me,uniformBlockBinding:ae,texStorage2D:ie,texStorage3D:ye,texSubImage2D:X,texSubImage3D:q,compressedTexSubImage2D:Q,compressedTexSubImage3D:fe,scissor:oe,viewport:Te,reset:Le}}function w0(n,e,t,A,i,r,s){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,c=new WeakMap,u,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,v){return h?new OffscreenCanvas(E,v):_i("canvas")}function g(E,v,O){let X=1,q=pt(E);if((q.width>O||q.height>O)&&(X=O/Math.max(q.width,q.height)),X<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Q=Math.floor(X*q.width),fe=Math.floor(X*q.height);u===void 0&&(u=m(Q,fe));let ie=v?m(Q,fe):u;return ie.width=Q,ie.height=fe,ie.getContext("2d").drawImage(E,0,0,Q,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+Q+"x"+fe+")."),ie}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),E;return E}function p(E){return E.generateMipmaps}function f(E){n.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(E,v,O,X,q=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Q=v;if(v===n.RED&&(O===n.FLOAT&&(Q=n.R32F),O===n.HALF_FLOAT&&(Q=n.R16F),O===n.UNSIGNED_BYTE&&(Q=n.R8)),v===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(Q=n.R8UI),O===n.UNSIGNED_SHORT&&(Q=n.R16UI),O===n.UNSIGNED_INT&&(Q=n.R32UI),O===n.BYTE&&(Q=n.R8I),O===n.SHORT&&(Q=n.R16I),O===n.INT&&(Q=n.R32I)),v===n.RG&&(O===n.FLOAT&&(Q=n.RG32F),O===n.HALF_FLOAT&&(Q=n.RG16F),O===n.UNSIGNED_BYTE&&(Q=n.RG8)),v===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(Q=n.RG8UI),O===n.UNSIGNED_SHORT&&(Q=n.RG16UI),O===n.UNSIGNED_INT&&(Q=n.RG32UI),O===n.BYTE&&(Q=n.RG8I),O===n.SHORT&&(Q=n.RG16I),O===n.INT&&(Q=n.RG32I)),v===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),O===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),O===n.UNSIGNED_INT&&(Q=n.RGB32UI),O===n.BYTE&&(Q=n.RGB8I),O===n.SHORT&&(Q=n.RGB16I),O===n.INT&&(Q=n.RGB32I)),v===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),O===n.UNSIGNED_INT&&(Q=n.RGBA32UI),O===n.BYTE&&(Q=n.RGBA8I),O===n.SHORT&&(Q=n.RGBA16I),O===n.INT&&(Q=n.RGBA32I)),v===n.RGB&&(O===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),v===n.RGBA){let fe=q?sr:Ke.getTransfer(X);O===n.FLOAT&&(Q=n.RGBA32F),O===n.HALF_FLOAT&&(Q=n.RGBA16F),O===n.UNSIGNED_BYTE&&(Q=fe===At?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(E,v){let O;return E?v===null||v===xn||v===Di?O=n.DEPTH24_STENCIL8:v===yA?O=n.DEPTH32F_STENCIL8:v===Pi&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===xn||v===Di?O=n.DEPTH_COMPONENT24:v===yA?O=n.DEPTH_COMPONENT32F:v===Pi&&(O=n.DEPTH_COMPONENT16),O}function b(E,v){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==Zt&&E.minFilter!==pA?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function R(E){let v=E.target;v.removeEventListener("dispose",R),F(v),v.isVideoTexture&&c.delete(v)}function C(E){let v=E.target;v.removeEventListener("dispose",C),M(v)}function F(E){let v=A.get(E);if(v.__webglInit===void 0)return;let O=E.source,X=d.get(O);if(X){let q=X[v.__cacheKey];q.usedTimes--,q.usedTimes===0&&_(E),Object.keys(X).length===0&&d.delete(O)}A.remove(E)}function _(E){let v=A.get(E);n.deleteTexture(v.__webglTexture);let O=E.source,X=d.get(O);delete X[v.__cacheKey],s.memory.textures--}function M(E){let v=A.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),A.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(v.__webglFramebuffer[X]))for(let q=0;q<v.__webglFramebuffer[X].length;q++)n.deleteFramebuffer(v.__webglFramebuffer[X][q]);else n.deleteFramebuffer(v.__webglFramebuffer[X]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[X])}else{if(Array.isArray(v.__webglFramebuffer))for(let X=0;X<v.__webglFramebuffer.length;X++)n.deleteFramebuffer(v.__webglFramebuffer[X]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let X=0;X<v.__webglColorRenderbuffer.length;X++)v.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[X]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let O=E.textures;for(let X=0,q=O.length;X<q;X++){let Q=A.get(O[X]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),s.memory.textures--),A.remove(O[X])}A.remove(E)}let T=0;function P(){T=0}function I(){let E=T;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),T+=1,E}function B(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function k(E,v){let O=A.get(E);if(E.isVideoTexture&&Oe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){let X=E.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(O,E,v);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+v)}function L(E,v){let O=A.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){J(O,E,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+v)}function Z(E,v){let O=A.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){J(O,E,v);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+v)}function G(E,v){let O=A.get(E);if(E.version>0&&O.__version!==E.version){ee(O,E,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+v)}let $={[Rs]:n.REPEAT,[ln]:n.CLAMP_TO_EDGE,[Cs]:n.MIRRORED_REPEAT},re={[Zt]:n.NEAREST,[Fu]:n.NEAREST_MIPMAP_NEAREST,[Ir]:n.NEAREST_MIPMAP_LINEAR,[pA]:n.LINEAR,[ua]:n.LINEAR_MIPMAP_NEAREST,[gn]:n.LINEAR_MIPMAP_LINEAR},xe={[Bu]:n.NEVER,[zu]:n.ALWAYS,[Lu]:n.LESS,[_c]:n.LEQUAL,[Nu]:n.EQUAL,[Hu]:n.GEQUAL,[Ou]:n.GREATER,[ku]:n.NOTEQUAL};function Pe(E,v){if(v.type===yA&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===pA||v.magFilter===ua||v.magFilter===Ir||v.magFilter===gn||v.minFilter===pA||v.minFilter===ua||v.minFilter===Ir||v.minFilter===gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,$[v.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,$[v.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,$[v.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,re[v.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,re[v.minFilter]),v.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,xe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Zt||v.minFilter!==Ir&&v.minFilter!==gn||v.type===yA&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||A.get(v).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),A.get(v).__currentAnisotropy=v.anisotropy}}}function Ye(E,v){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",R));let X=v.source,q=d.get(X);q===void 0&&(q={},d.set(X,q));let Q=B(v);if(Q!==E.__cacheKey){q[Q]===void 0&&(q[Q]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,O=!0),q[Q].usedTimes++;let fe=q[E.__cacheKey];fe!==void 0&&(q[E.__cacheKey].usedTimes--,fe.usedTimes===0&&_(v)),E.__cacheKey=Q,E.__webglTexture=q[Q].texture}return O}function tt(E,v,O){return Math.floor(Math.floor(E/O)/v)}function Xe(E,v,O,X){let Q=E.updateRanges;if(Q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,O,X,v.data);else{Q.sort((Ae,oe)=>Ae.start-oe.start);let fe=0;for(let Ae=1;Ae<Q.length;Ae++){let oe=Q[fe],Te=Q[Ae],Me=oe.start+oe.count,ae=tt(Te.start,v.width,4),Le=tt(oe.start,v.width,4);Te.start<=Me+1&&ae===Le&&tt(Te.start+Te.count-1,v.width,4)===ae?oe.count=Math.max(oe.count,Te.start+Te.count-oe.start):(++fe,Q[fe]=Te)}Q.length=fe+1;let ie=n.getParameter(n.UNPACK_ROW_LENGTH),ye=n.getParameter(n.UNPACK_SKIP_PIXELS),_e=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let Ae=0,oe=Q.length;Ae<oe;Ae++){let Te=Q[Ae],Me=Math.floor(Te.start/4),ae=Math.ceil(Te.count/4),Le=Me%v.width,N=Math.floor(Me/v.width),K=ae,se=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,Le,N,K,se,O,X,v.data)}E.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ie),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,_e)}}function J(E,v,O){let X=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(X=n.TEXTURE_3D);let q=Ye(E,v),Q=v.source;t.bindTexture(X,E.__webglTexture,n.TEXTURE0+O);let fe=A.get(Q);if(Q.version!==fe.__version||q===!0){t.activeTexture(n.TEXTURE0+O);let ie=Ke.getPrimaries(Ke.workingColorSpace),ye=v.colorSpace===YA?null:Ke.getPrimaries(v.colorSpace),_e=v.colorSpace===YA||ie===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Ae=g(v.image,!1,i.maxTextureSize);Ae=_t(v,Ae);let oe=r.convert(v.format,v.colorSpace),Te=r.convert(v.type),Me=y(v.internalFormat,oe,Te,v.colorSpace,v.isVideoTexture);Pe(X,v);let ae,Le=v.mipmaps,N=v.isVideoTexture!==!0,K=fe.__version===void 0||q===!0,se=Q.dataReady,ue=b(v,Ae);if(v.isDepthTexture)Me=x(v.format===Ii,v.type),K&&(N?t.texStorage2D(n.TEXTURE_2D,1,Me,Ae.width,Ae.height):t.texImage2D(n.TEXTURE_2D,0,Me,Ae.width,Ae.height,0,oe,Te,null));else if(v.isDataTexture)if(Le.length>0){N&&K&&t.texStorage2D(n.TEXTURE_2D,ue,Me,Le[0].width,Le[0].height);for(let te=0,j=Le.length;te<j;te++)ae=Le[te],N?se&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ae.width,ae.height,oe,Te,ae.data):t.texImage2D(n.TEXTURE_2D,te,Me,ae.width,ae.height,0,oe,Te,ae.data);v.generateMipmaps=!1}else N?(K&&t.texStorage2D(n.TEXTURE_2D,ue,Me,Ae.width,Ae.height),se&&Xe(v,Ae,oe,Te)):t.texImage2D(n.TEXTURE_2D,0,Me,Ae.width,Ae.height,0,oe,Te,Ae.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){N&&K&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,Me,Le[0].width,Le[0].height,Ae.depth);for(let te=0,j=Le.length;te<j;te++)if(ae=Le[te],v.format!==aA)if(oe!==null)if(N){if(se)if(v.layerUpdates.size>0){let ge=Rc(ae.width,ae.height,v.format,v.type);for(let He of v.layerUpdates){let ct=ae.data.subarray(He*ge/ae.data.BYTES_PER_ELEMENT,(He+1)*ge/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,He,ae.width,ae.height,1,oe,ct)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,ae.width,ae.height,Ae.depth,oe,ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,Me,ae.width,ae.height,Ae.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,ae.width,ae.height,Ae.depth,oe,Te,ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,Me,ae.width,ae.height,Ae.depth,0,oe,Te,ae.data)}else{N&&K&&t.texStorage2D(n.TEXTURE_2D,ue,Me,Le[0].width,Le[0].height);for(let te=0,j=Le.length;te<j;te++)ae=Le[te],v.format!==aA?oe!==null?N?se&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,ae.width,ae.height,oe,ae.data):t.compressedTexImage2D(n.TEXTURE_2D,te,Me,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?se&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ae.width,ae.height,oe,Te,ae.data):t.texImage2D(n.TEXTURE_2D,te,Me,ae.width,ae.height,0,oe,Te,ae.data)}else if(v.isDataArrayTexture)if(N){if(K&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,Me,Ae.width,Ae.height,Ae.depth),se)if(v.layerUpdates.size>0){let te=Rc(Ae.width,Ae.height,v.format,v.type);for(let j of v.layerUpdates){let ge=Ae.data.subarray(j*te/Ae.data.BYTES_PER_ELEMENT,(j+1)*te/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,Ae.width,Ae.height,1,oe,Te,ge)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,oe,Te,Ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Me,Ae.width,Ae.height,Ae.depth,0,oe,Te,Ae.data);else if(v.isData3DTexture)N?(K&&t.texStorage3D(n.TEXTURE_3D,ue,Me,Ae.width,Ae.height,Ae.depth),se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,oe,Te,Ae.data)):t.texImage3D(n.TEXTURE_3D,0,Me,Ae.width,Ae.height,Ae.depth,0,oe,Te,Ae.data);else if(v.isFramebufferTexture){if(K)if(N)t.texStorage2D(n.TEXTURE_2D,ue,Me,Ae.width,Ae.height);else{let te=Ae.width,j=Ae.height;for(let ge=0;ge<ue;ge++)t.texImage2D(n.TEXTURE_2D,ge,Me,te,j,0,oe,Te,null),te>>=1,j>>=1}}else if(Le.length>0){if(N&&K){let te=pt(Le[0]);t.texStorage2D(n.TEXTURE_2D,ue,Me,te.width,te.height)}for(let te=0,j=Le.length;te<j;te++)ae=Le[te],N?se&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,oe,Te,ae):t.texImage2D(n.TEXTURE_2D,te,Me,oe,Te,ae);v.generateMipmaps=!1}else if(N){if(K){let te=pt(Ae);t.texStorage2D(n.TEXTURE_2D,ue,Me,te.width,te.height)}se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe,Te,Ae)}else t.texImage2D(n.TEXTURE_2D,0,Me,oe,Te,Ae);p(v)&&f(X),fe.__version=Q.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function ee(E,v,O){if(v.image.length!==6)return;let X=Ye(E,v),q=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+O);let Q=A.get(q);if(q.version!==Q.__version||X===!0){t.activeTexture(n.TEXTURE0+O);let fe=Ke.getPrimaries(Ke.workingColorSpace),ie=v.colorSpace===YA?null:Ke.getPrimaries(v.colorSpace),ye=v.colorSpace===YA||fe===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let _e=v.isCompressedTexture||v.image[0].isCompressedTexture,Ae=v.image[0]&&v.image[0].isDataTexture,oe=[];for(let j=0;j<6;j++)!_e&&!Ae?oe[j]=g(v.image[j],!0,i.maxCubemapSize):oe[j]=Ae?v.image[j].image:v.image[j],oe[j]=_t(v,oe[j]);let Te=oe[0],Me=r.convert(v.format,v.colorSpace),ae=r.convert(v.type),Le=y(v.internalFormat,Me,ae,v.colorSpace),N=v.isVideoTexture!==!0,K=Q.__version===void 0||X===!0,se=q.dataReady,ue=b(v,Te);Pe(n.TEXTURE_CUBE_MAP,v);let te;if(_e){N&&K&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,Le,Te.width,Te.height);for(let j=0;j<6;j++){te=oe[j].mipmaps;for(let ge=0;ge<te.length;ge++){let He=te[ge];v.format!==aA?Me!==null?N?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge,0,0,He.width,He.height,Me,He.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge,Le,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge,0,0,He.width,He.height,Me,ae,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge,Le,He.width,He.height,0,Me,ae,He.data)}}}else{if(te=v.mipmaps,N&&K){te.length>0&&ue++;let j=pt(oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,Le,j.width,j.height)}for(let j=0;j<6;j++)if(Ae){N?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,oe[j].width,oe[j].height,Me,ae,oe[j].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Le,oe[j].width,oe[j].height,0,Me,ae,oe[j].data);for(let ge=0;ge<te.length;ge++){let ct=te[ge].image[j].image;N?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge+1,0,0,ct.width,ct.height,Me,ae,ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge+1,Le,ct.width,ct.height,0,Me,ae,ct.data)}}else{N?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Me,ae,oe[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Le,Me,ae,oe[j]);for(let ge=0;ge<te.length;ge++){let He=te[ge];N?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge+1,0,0,Me,ae,He.image[j]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge+1,Le,Me,ae,He.image[j])}}}p(v)&&f(n.TEXTURE_CUBE_MAP),Q.__version=q.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function me(E,v,O,X,q,Q){let fe=r.convert(O.format,O.colorSpace),ie=r.convert(O.type),ye=y(O.internalFormat,fe,ie,O.colorSpace),_e=A.get(v),Ae=A.get(O);if(Ae.__renderTarget=v,!_e.__hasExternalTextures){let oe=Math.max(1,v.width>>Q),Te=Math.max(1,v.height>>Q);q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?t.texImage3D(q,Q,ye,oe,Te,v.depth,0,fe,ie,null):t.texImage2D(q,Q,ye,oe,Te,0,fe,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),pe(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,q,Ae.__webglTexture,0,je(v)):(q===n.TEXTURE_2D||q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,q,Ae.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(E,v,O){if(n.bindRenderbuffer(n.RENDERBUFFER,E),v.depthBuffer){let X=v.depthTexture,q=X&&X.isDepthTexture?X.type:null,Q=x(v.stencilBuffer,q),fe=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=je(v);pe(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,Q,v.width,v.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,Q,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Q,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,E)}else{let X=v.textures;for(let q=0;q<X.length;q++){let Q=X[q],fe=r.convert(Q.format,Q.colorSpace),ie=r.convert(Q.type),ye=y(Q.internalFormat,fe,ie,Q.colorSpace),_e=je(v);O&&pe(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,ye,v.width,v.height):pe(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e,ye,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ye,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ee(E,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=A.get(v.depthTexture);X.__renderTarget=v,(!X.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),k(v.depthTexture,0);let q=X.__webglTexture,Q=je(v);if(v.depthTexture.format===yi)pe(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,q,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,q,0);else if(v.depthTexture.format===Ii)pe(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,q,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function Qe(E){let v=A.get(E),O=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let X=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),X){let q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,X.removeEventListener("dispose",q)};X.addEventListener("dispose",q),v.__depthDisposeCallback=q}v.__boundDepthTexture=X}if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let X=E.texture.mipmaps;X&&X.length>0?Ee(v.__webglFramebuffer[0],E):Ee(v.__webglFramebuffer,E)}else if(O){v.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[X]),v.__webglDepthbuffer[X]===void 0)v.__webglDepthbuffer[X]=n.createRenderbuffer(),Ie(v.__webglDepthbuffer[X],E,!1);else{let q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,Q)}}else{let X=E.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Ie(v.__webglDepthbuffer,E,!1);else{let q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,Q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(E,v,O){let X=A.get(E);v!==void 0&&me(X.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Qe(E)}function D(E){let v=E.texture,O=A.get(E),X=A.get(v);E.addEventListener("dispose",C);let q=E.textures,Q=E.isWebGLCubeRenderTarget===!0,fe=q.length>1;if(fe||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=v.version,s.memory.textures++),Q){O.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[ie]=[];for(let ye=0;ye<v.mipmaps.length;ye++)O.__webglFramebuffer[ie][ye]=n.createFramebuffer()}else O.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let ie=0;ie<v.mipmaps.length;ie++)O.__webglFramebuffer[ie]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(fe)for(let ie=0,ye=q.length;ie<ye;ie++){let _e=A.get(q[ie]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),s.memory.textures++)}if(E.samples>0&&pe(E)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ie=0;ie<q.length;ie++){let ye=q[ie];O.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ie]);let _e=r.convert(ye.format,ye.colorSpace),Ae=r.convert(ye.type),oe=y(ye.internalFormat,_e,Ae,ye.colorSpace,E.isXRRenderTarget===!0),Te=je(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,oe,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,O.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Ie(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),Pe(n.TEXTURE_CUBE_MAP,v);for(let ie=0;ie<6;ie++)if(v.mipmaps&&v.mipmaps.length>0)for(let ye=0;ye<v.mipmaps.length;ye++)me(O.__webglFramebuffer[ie][ye],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye);else me(O.__webglFramebuffer[ie],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);p(v)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(fe){for(let ie=0,ye=q.length;ie<ye;ie++){let _e=q[ie],Ae=A.get(_e),oe=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(oe=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,Ae.__webglTexture),Pe(oe,_e),me(O.__webglFramebuffer,E,_e,n.COLOR_ATTACHMENT0+ie,oe,0),p(_e)&&f(oe)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ie=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,X.__webglTexture),Pe(ie,v),v.mipmaps&&v.mipmaps.length>0)for(let ye=0;ye<v.mipmaps.length;ye++)me(O.__webglFramebuffer[ye],E,v,n.COLOR_ATTACHMENT0,ie,ye);else me(O.__webglFramebuffer,E,v,n.COLOR_ATTACHMENT0,ie,0);p(v)&&f(ie),t.unbindTexture()}E.depthBuffer&&Qe(E)}function st(E){let v=E.textures;for(let O=0,X=v.length;O<X;O++){let q=v[O];if(p(q)){let Q=S(E),fe=A.get(q).__webglTexture;t.bindTexture(Q,fe),f(Q),t.unbindTexture()}}}let Ne=[],we=[];function ve(E){if(E.samples>0){if(pe(E)===!1){let v=E.textures,O=E.width,X=E.height,q=n.COLOR_BUFFER_BIT,Q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=A.get(E),ie=v.length>1;if(ie)for(let _e=0;_e<v.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer);let ye=E.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let _e=0;_e<v.length;_e++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(q|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(q|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[_e]);let Ae=A.get(v[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ae,0)}n.blitFramebuffer(0,0,O,X,0,0,O,X,q,n.NEAREST),o===!0&&(Ne.length=0,we.length=0,Ne.push(n.COLOR_ATTACHMENT0+_e),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Ne.push(Q),we.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,we)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let _e=0;_e<v.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,fe.__webglColorRenderbuffer[_e]);let Ae=A.get(v[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,Ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&o){let v=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function je(E){return Math.min(i.maxSamples,E.samples)}function pe(E){let v=A.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Oe(E){let v=s.render.frame;c.get(E)!==v&&(c.set(E,v),E.update())}function _t(E,v){let O=E.colorSpace,X=E.format,q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==Nn&&O!==YA&&(Ke.getTransfer(O)===At?(X!==aA||q!==vA)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),v}function pt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=P,this.setTexture2D=k,this.setTexture2DArray=L,this.setTexture3D=Z,this.setTextureCube=G,this.rebindTextures=ht,this.setupRenderTarget=D,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=me,this.useMultisampledRTT=pe}function R0(n,e){function t(A,i=YA){let r,s=Ke.getTransfer(i);if(A===vA)return n.UNSIGNED_BYTE;if(A===ha)return n.UNSIGNED_SHORT_4_4_4_4;if(A===pa)return n.UNSIGNED_SHORT_5_5_5_1;if(A===mc)return n.UNSIGNED_INT_5_9_9_9_REV;if(A===gc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(A===hc)return n.BYTE;if(A===pc)return n.SHORT;if(A===Pi)return n.UNSIGNED_SHORT;if(A===da)return n.INT;if(A===xn)return n.UNSIGNED_INT;if(A===yA)return n.FLOAT;if(A===Fi)return n.HALF_FLOAT;if(A===xc)return n.ALPHA;if(A===vc)return n.RGB;if(A===aA)return n.RGBA;if(A===yi)return n.DEPTH_COMPONENT;if(A===Ii)return n.DEPTH_STENCIL;if(A===ma)return n.RED;if(A===ga)return n.RED_INTEGER;if(A===yc)return n.RG;if(A===xa)return n.RG_INTEGER;if(A===va)return n.RGBA_INTEGER;if(A===Ur||A===Br||A===Lr||A===Nr)if(s===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(A===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(A===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(A===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(A===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(A===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(A===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(A===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(A===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(A===ya||A===_a||A===Ma||A===Sa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(A===ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(A===_a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(A===Ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(A===Sa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(A===Ea||A===ba||A===Ta)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(A===Ea||A===ba)return s===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(A===Ta)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(A===wa||A===Ra||A===Ca||A===Pa||A===Fa||A===Da||A===Ia||A===Ua||A===Ba||A===La||A===Na||A===Oa||A===ka||A===Ha)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(A===wa)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(A===Ra)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(A===Ca)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(A===Pa)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(A===Fa)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(A===Da)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(A===Ia)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(A===Ua)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(A===Ba)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(A===La)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(A===Na)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(A===Oa)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(A===ka)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(A===Ha)return s===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(A===za||A===Ga||A===Va)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(A===za)return s===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(A===Ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(A===Va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(A===Xa||A===Wa||A===Ya||A===Qa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(A===Xa)return r.COMPRESSED_RED_RGTC1_EXT;if(A===Wa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(A===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(A===Qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return A===Di?n.UNSIGNED_INT_24_8:n[A]!==void 0?n[A]:null}return{convert:t}}var C0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let A=new vr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=A}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,A=new Mt({vertexShader:C0,fragmentShader:P0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new qt(20,20),A)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gc=class extends zA{constructor(e,t){super();let A=this,i=null,r=1,s=null,a="local-floor",o=1,l=null,c=null,u=null,d=null,h=null,m=null,g=typeof XRWebGLBinding<"u",p=new zc,f={},S=t.getContextAttributes(),y=null,x=null,b=[],R=[],C=new de,F=null,_=new Lt;_.viewport=new dt;let M=new Lt;M.viewport=new dt;let T=[_,M],P=new Aa,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ee=b[J];return ee===void 0&&(ee=new Ei,b[J]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(J){let ee=b[J];return ee===void 0&&(ee=new Ei,b[J]=ee),ee.getGripSpace()},this.getHand=function(J){let ee=b[J];return ee===void 0&&(ee=new Ei,b[J]=ee),ee.getHandSpace()};function k(J){let ee=R.indexOf(J.inputSource);if(ee===-1)return;let me=b[ee];me!==void 0&&(me.update(J.inputSource,J.frame,l||s),me.dispatchEvent({type:J.type,data:J.inputSource}))}function L(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",Z);for(let J=0;J<b.length;J++){let ee=R[J];ee!==null&&(R[J]=null,b[J].disconnect(ee))}I=null,B=null,p.reset();for(let J in f)delete f[J];e.setRenderTarget(y),h=null,d=null,u=null,i=null,x=null,Xe.stop(),A.isPresenting=!1,e.setPixelRatio(F),e.setSize(C.width,C.height,!1),A.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",L),i.addEventListener("inputsourceschange",Z),S.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(C),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ie=null,Ee=null;S.depth&&(Ee=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=S.stencil?Ii:yi,Ie=S.stencil?Di:xn);let Qe={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Qe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new bA(d.textureWidth,d.textureHeight,{format:aA,type:vA,depthTexture:new xr(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new bA(h.framebufferWidth,h.framebufferHeight,{format:aA,type:vA,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),l=null,s=await i.requestReferenceSpace(a),Xe.setContext(i),Xe.start(),A.isPresenting=!0,A.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(J){for(let ee=0;ee<J.removed.length;ee++){let me=J.removed[ee],Ie=R.indexOf(me);Ie>=0&&(R[Ie]=null,b[Ie].disconnect(me))}for(let ee=0;ee<J.added.length;ee++){let me=J.added[ee],Ie=R.indexOf(me);if(Ie===-1){for(let Qe=0;Qe<b.length;Qe++)if(Qe>=R.length){R.push(me),Ie=Qe;break}else if(R[Qe]===null){R[Qe]=me,Ie=Qe;break}if(Ie===-1)break}let Ee=b[Ie];Ee&&Ee.connect(me)}}let G=new U,$=new U;function re(J,ee,me){G.setFromMatrixPosition(ee.matrixWorld),$.setFromMatrixPosition(me.matrixWorld);let Ie=G.distanceTo($),Ee=ee.projectionMatrix.elements,Qe=me.projectionMatrix.elements,ht=Ee[14]/(Ee[10]-1),D=Ee[14]/(Ee[10]+1),st=(Ee[9]+1)/Ee[5],Ne=(Ee[9]-1)/Ee[5],we=(Ee[8]-1)/Ee[0],ve=(Qe[8]+1)/Qe[0],je=ht*we,pe=ht*ve,Oe=Ie/(-we+ve),_t=Oe*-we;if(ee.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(_t),J.translateZ(Oe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ee[10]===-1)J.projectionMatrix.copy(ee.projectionMatrix),J.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let pt=ht+Oe,E=D+Oe,v=je-_t,O=pe+(Ie-_t),X=st*D/E*pt,q=Ne*D/E*pt;J.projectionMatrix.makePerspective(v,O,X,q,pt,E),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function xe(J,ee){ee===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ee.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let ee=J.near,me=J.far;p.texture!==null&&(p.depthNear>0&&(ee=p.depthNear),p.depthFar>0&&(me=p.depthFar)),P.near=M.near=_.near=ee,P.far=M.far=_.far=me,(I!==P.near||B!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),I=P.near,B=P.far),P.layers.mask=J.layers.mask|6,_.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;let Ie=J.parent,Ee=P.cameras;xe(P,Ie);for(let Qe=0;Qe<Ee.length;Qe++)xe(Ee[Qe],Ie);Ee.length===2?re(P,_,M):P.projectionMatrix.copy(_.projectionMatrix),Pe(J,P,Ie)};function Pe(J,ee,me){me===null?J.matrix.copy(ee.matrixWorld):(J.matrix.copy(me.matrixWorld),J.matrix.invert(),J.matrix.multiply(ee.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ee.projectionMatrix),J.projectionMatrixInverse.copy(ee.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Fs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&h===null))return o},this.setFoveation=function(J){o=J,d!==null&&(d.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(J){return f[J]};let Ye=null;function tt(J,ee){if(c=ee.getViewerPose(l||s),m=ee,c!==null){let me=c.views;h!==null&&(e.setRenderTargetFramebuffer(x,h.framebuffer),e.setRenderTarget(x));let Ie=!1;me.length!==P.cameras.length&&(P.cameras.length=0,Ie=!0);for(let D=0;D<me.length;D++){let st=me[D],Ne=null;if(h!==null)Ne=h.getViewport(st);else{let ve=u.getViewSubImage(d,st);Ne=ve.viewport,D===0&&(e.setRenderTargetTextures(x,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(x))}let we=T[D];we===void 0&&(we=new Lt,we.layers.enable(D),we.viewport=new dt,T[D]=we),we.matrix.fromArray(st.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(st.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),D===0&&(P.matrix.copy(we.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ie===!0&&P.cameras.push(we)}let Ee=i.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=A.getBinding();let D=u.getDepthInformation(me[0]);D&&D.isValid&&D.texture&&p.init(D,i.renderState)}if(Ee&&Ee.includes("camera-access")&&g){e.state.unbindTexture(),u=A.getBinding();for(let D=0;D<me.length;D++){let st=me[D].camera;if(st){let Ne=f[st];Ne||(Ne=new vr,f[st]=Ne);let we=u.getCameraImage(st);Ne.sourceTexture=we}}}}for(let me=0;me<b.length;me++){let Ie=R[me],Ee=b[me];Ie!==null&&Ee!==void 0&&Ee.update(Ie,ee,l||s)}Ye&&Ye(J,ee),ee.detectedPlanes&&A.dispatchEvent({type:"planesdetected",data:ee}),m=null}let Xe=new md;Xe.setAnimationLoop(tt),this.setAnimationLoop=function(J){Ye=J},this.dispose=function(){}}},Zn=new zt,F0=new nt;function D0(n,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function A(p,f){f.color.getRGB(p.fogColor.value,Ec(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function i(p,f,S,y,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),c(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&h(p,f,x)):f.isMeshMatcapMaterial?(r(p,f),m(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),g(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(s(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?o(p,f,S,y):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Gt&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Gt&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let S=e.get(f),y=S.envMap,x=S.envMapRotation;y&&(p.envMap.value=y,Zn.copy(x),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),p.envMapRotation.value.setFromMatrix4(F0.makeRotationFromEuler(Zn)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function s(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function o(p,f,S,y){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*S,p.scale.value=y*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function h(p,f,S){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Gt&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,f){f.matcap&&(p.matcap.value=f.matcap)}function g(p,f){let S=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:A,refreshMaterialUniforms:i}}function I0(n,e,t,A){let i={},r={},s=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function o(S,y){let x=y.program;A.uniformBlockBinding(S,x)}function l(S,y){let x=i[S.id];x===void 0&&(m(S),x=c(S),i[S.id]=x,S.addEventListener("dispose",p));let b=y.program;A.updateUBOMapping(S,b);let R=e.render.frame;r[S.id]!==R&&(d(S),r[S.id]=R)}function c(S){let y=u();S.__bindingPointIndex=y;let x=n.createBuffer(),b=S.__size,R=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,b,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function u(){for(let S=0;S<a;S++)if(s.indexOf(S)===-1)return s.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let y=i[S.id],x=S.uniforms,b=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let R=0,C=x.length;R<C;R++){let F=Array.isArray(x[R])?x[R]:[x[R]];for(let _=0,M=F.length;_<M;_++){let T=F[_];if(h(T,R,_,b)===!0){let P=T.__offset,I=Array.isArray(T.value)?T.value:[T.value],B=0;for(let k=0;k<I.length;k++){let L=I[k],Z=g(L);typeof L=="number"||typeof L=="boolean"?(T.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,P+B,T.__data)):L.isMatrix3?(T.__data[0]=L.elements[0],T.__data[1]=L.elements[1],T.__data[2]=L.elements[2],T.__data[3]=0,T.__data[4]=L.elements[3],T.__data[5]=L.elements[4],T.__data[6]=L.elements[5],T.__data[7]=0,T.__data[8]=L.elements[6],T.__data[9]=L.elements[7],T.__data[10]=L.elements[8],T.__data[11]=0):(L.toArray(T.__data,B),B+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,y,x,b){let R=S.value,C=y+"_"+x;if(b[C]===void 0)return typeof R=="number"||typeof R=="boolean"?b[C]=R:b[C]=R.clone(),!0;{let F=b[C];if(typeof R=="number"||typeof R=="boolean"){if(F!==R)return b[C]=R,!0}else if(F.equals(R)===!1)return F.copy(R),!0}return!1}function m(S){let y=S.uniforms,x=0,b=16;for(let C=0,F=y.length;C<F;C++){let _=Array.isArray(y[C])?y[C]:[y[C]];for(let M=0,T=_.length;M<T;M++){let P=_[M],I=Array.isArray(P.value)?P.value:[P.value];for(let B=0,k=I.length;B<k;B++){let L=I[B],Z=g(L),G=x%b,$=G%Z.boundary,re=G+$;x+=$,re!==0&&b-re<Z.storage&&(x+=b-re),P.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=Z.storage}}}let R=x%b;return R>0&&(x+=b-R),S.__size=x,S.__cache={},this}function g(S){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function p(S){let y=S.target;y.removeEventListener("dispose",p);let x=s.indexOf(y.__bindingPointIndex);s.splice(x,1),n.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function f(){for(let S in i)n.deleteBuffer(i[S]);s=[],i={},r={}}return{bind:o,update:l,dispose:f}}var Ni=class{constructor(e={}){let{canvas:t=Gu(),context:A=null,depth:i=!0,stencil:r=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(A!==null){if(typeof WebGLRenderingContext<"u"&&A instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=A.getContextAttributes().alpha}else h=s;let m=new Uint32Array(4),g=new Int32Array(4),p=null,f=null,S=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=WA,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,b=!1;this._outputColorSpace=Bt;let R=0,C=0,F=null,_=-1,M=null,T=new dt,P=new dt,I=null,B=new Ce(0),k=0,L=t.width,Z=t.height,G=1,$=null,re=null,xe=new dt(0,0,L,Z),Pe=new dt(0,0,L,Z),Ye=!1,tt=new bi,Xe=!1,J=!1,ee=new nt,me=new U,Ie=new dt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function ht(){return F===null?G:1}let D=A;function st(w,H){return t.getContext(w,H)}try{let w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",te,!1),D===null){let H="webgl2";if(D=st(H,w),D===null)throw st(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ne,we,ve,je,pe,Oe,_t,pt,E,v,O,X,q,Q,fe,ie,ye,_e,Ae,oe,Te,Me,ae,Le;function N(){Ne=new jg(D),Ne.init(),Me=new R0(D,Ne),we=new Xg(D,Ne,e,Me),ve=new T0(D,Ne),we.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),je=new ex(D),pe=new d0,Oe=new w0(D,Ne,ve,pe,we,Me,je),_t=new Yg(x),pt=new Jg(x),E=new sp(D),ae=new Gg(D,E),v=new Kg(D,E,je,ae),O=new Ax(D,v,E,je),Ae=new tx(D,we,Oe),ie=new Wg(pe),X=new u0(x,_t,pt,Ne,we,ae,ie),q=new D0(x,pe),Q=new p0,fe=new _0(Ne),_e=new zg(x,_t,pt,ve,O,h,o),ye=new E0(x,O,we),Le=new I0(D,je,we,ve),oe=new Vg(D,Ne,je),Te=new $g(D,Ne,je),je.programs=X.programs,x.capabilities=we,x.extensions=Ne,x.properties=pe,x.renderLists=Q,x.shadowMap=ye,x.state=ve,x.info=je}N();let K=new Gc(x,D);this.xr=K,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=Ne.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ne.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(L,Z,!1))},this.getSize=function(w){return w.set(L,Z)},this.setSize=function(w,H,W=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=w,Z=H,t.width=Math.floor(w*G),t.height=Math.floor(H*G),W===!0&&(t.style.width=w+"px",t.style.height=H+"px"),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(L*G,Z*G).floor()},this.setDrawingBufferSize=function(w,H,W){L=w,Z=H,G=W,t.width=Math.floor(w*W),t.height=Math.floor(H*W),this.setViewport(0,0,w,H)},this.getCurrentViewport=function(w){return w.copy(T)},this.getViewport=function(w){return w.copy(xe)},this.setViewport=function(w,H,W,Y){w.isVector4?xe.set(w.x,w.y,w.z,w.w):xe.set(w,H,W,Y),ve.viewport(T.copy(xe).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(Pe)},this.setScissor=function(w,H,W,Y){w.isVector4?Pe.set(w.x,w.y,w.z,w.w):Pe.set(w,H,W,Y),ve.scissor(P.copy(Pe).multiplyScalar(G).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(w){ve.setScissorTest(Ye=w)},this.setOpaqueSort=function(w){$=w},this.setTransparentSort=function(w){re=w},this.getClearColor=function(w){return w.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,W=!0){let Y=0;if(w){let z=!1;if(F!==null){let ne=F.texture.format;z=ne===va||ne===xa||ne===ga}if(z){let ne=F.texture.type,ce=ne===vA||ne===xn||ne===Pi||ne===Di||ne===ha||ne===pa,Se=_e.getClearColor(),he=_e.getClearAlpha(),Fe=Se.r,Ue=Se.g,be=Se.b;ce?(m[0]=Fe,m[1]=Ue,m[2]=be,m[3]=he,D.clearBufferuiv(D.COLOR,0,m)):(g[0]=Fe,g[1]=Ue,g[2]=be,g[3]=he,D.clearBufferiv(D.COLOR,0,g))}else Y|=D.COLOR_BUFFER_BIT}H&&(Y|=D.DEPTH_BUFFER_BIT),W&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",te,!1),_e.dispose(),Q.dispose(),fe.dispose(),pe.dispose(),_t.dispose(),pt.dispose(),O.dispose(),ae.dispose(),Le.dispose(),X.dispose(),K.dispose(),K.removeEventListener("sessionstart",SA),K.removeEventListener("sessionend",af),En.stop()};function se(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let w=je.autoReset,H=ye.enabled,W=ye.autoUpdate,Y=ye.needsUpdate,z=ye.type;N(),je.autoReset=w,ye.enabled=H,ye.autoUpdate=W,ye.needsUpdate=Y,ye.type=z}function te(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function j(w){let H=w.target;H.removeEventListener("dispose",j),ge(H)}function ge(w){He(w),pe.remove(w)}function He(w){let H=pe.get(w).programs;H!==void 0&&(H.forEach(function(W){X.releaseProgram(W)}),w.isShaderMaterial&&X.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,W,Y,z,ne){H===null&&(H=Ee);let ce=z.isMesh&&z.matrixWorld.determinant()<0,Se=sh(w,H,W,Y,z);ve.setMaterial(Y,ce);let he=W.index,Fe=1;if(Y.wireframe===!0){if(he=v.getWireframeAttribute(W),he===void 0)return;Fe=2}let Ue=W.drawRange,be=W.attributes.position,Ze=Ue.start*Fe,at=(Ue.start+Ue.count)*Fe;ne!==null&&(Ze=Math.max(Ze,ne.start*Fe),at=Math.min(at,(ne.start+ne.count)*Fe)),he!==null?(Ze=Math.max(Ze,0),at=Math.min(at,he.count)):be!=null&&(Ze=Math.max(Ze,0),at=Math.min(at,be.count));let vt=at-Ze;if(vt<0||vt===1/0)return;ae.setup(z,Y,Se,W,he);let ft,lt=oe;if(he!==null&&(ft=E.get(he),lt=Te,lt.setIndex(ft)),z.isMesh)Y.wireframe===!0?(ve.setLineWidth(Y.wireframeLinewidth*ht()),lt.setMode(D.LINES)):lt.setMode(D.TRIANGLES);else if(z.isLine){let Re=Y.linewidth;Re===void 0&&(Re=1),ve.setLineWidth(Re*ht()),z.isLineSegments?lt.setMode(D.LINES):z.isLineLoop?lt.setMode(D.LINE_LOOP):lt.setMode(D.LINE_STRIP)}else z.isPoints?lt.setMode(D.POINTS):z.isSprite&&lt.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Mi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),lt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))lt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Re=z._multiDrawStarts,gt=z._multiDrawCounts,$e=z._multiDrawCount,jt=he?E.get(he).bytesPerElement:1,ii=pe.get(Y).currentProgram.getUniforms();for(let Kt=0;Kt<$e;Kt++)ii.setValue(D,"_gl_DrawID",Kt),lt.render(Re[Kt]/jt,gt[Kt])}else if(z.isInstancedMesh)lt.renderInstances(Ze,vt,z.count);else if(W.isInstancedBufferGeometry){let Re=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,gt=Math.min(W.instanceCount,Re);lt.renderInstances(Ze,vt,gt)}else lt.render(Ze,vt)};function ct(w,H,W){w.transparent===!0&&w.side===yt&&w.forceSinglePass===!1?(w.side=Gt,w.needsUpdate=!0,qr(w,H,W),w.side=HA,w.needsUpdate=!0,qr(w,H,W),w.side=yt):qr(w,H,W)}this.compile=function(w,H,W=null){W===null&&(W=w),f=fe.get(W),f.init(H),y.push(f),W.traverseVisible(function(z){z.isLight&&z.layers.test(H.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),w!==W&&w.traverseVisible(function(z){z.isLight&&z.layers.test(H.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();let Y=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ne=z.material;if(ne)if(Array.isArray(ne))for(let ce=0;ce<ne.length;ce++){let Se=ne[ce];ct(Se,W,z),Y.add(Se)}else ct(ne,W,z),Y.add(ne)}),f=y.pop(),Y},this.compileAsync=function(w,H,W=null){let Y=this.compile(w,H,W);return new Promise(z=>{function ne(){if(Y.forEach(function(ce){pe.get(ce).currentProgram.isReady()&&Y.delete(ce)}),Y.size===0){z(w);return}setTimeout(ne,10)}Ne.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let et=null;function DA(w){et&&et(w)}function SA(){En.stop()}function af(){En.start()}let En=new md;En.setAnimationLoop(DA),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(w){et=w,K.setAnimationLoop(w),w===null?En.stop():En.start()},K.addEventListener("sessionstart",SA),K.addEventListener("sessionend",af),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(H),H=K.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,H,F),f=fe.get(w,y.length),f.init(H),y.push(f),ee.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),tt.setFromProjectionMatrix(ee,hA,H.reversedDepth),J=this.localClippingEnabled,Xe=ie.init(this.clippingPlanes,J),p=Q.get(w,S.length),p.init(),S.push(p),K.enabled===!0&&K.isPresenting===!0){let ne=x.xr.getDepthSensingMesh();ne!==null&&go(ne,H,-1/0,x.sortObjects)}go(w,H,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort($,re),Qe=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Qe&&_e.addToRenderList(p,w),this.info.render.frame++,Xe===!0&&ie.beginShadows();let W=f.state.shadowsArray;ye.render(W,w,H),Xe===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=p.opaque,z=p.transmissive;if(f.setupLights(),H.isArrayCamera){let ne=H.cameras;if(z.length>0)for(let ce=0,Se=ne.length;ce<Se;ce++){let he=ne[ce];lf(Y,z,w,he)}Qe&&_e.render(w);for(let ce=0,Se=ne.length;ce<Se;ce++){let he=ne[ce];of(p,w,he,he.viewport)}}else z.length>0&&lf(Y,z,w,H),Qe&&_e.render(w),of(p,w,H);F!==null&&C===0&&(Oe.updateMultisampleRenderTarget(F),Oe.updateRenderTargetMipmap(F)),w.isScene===!0&&w.onAfterRender(x,w,H),ae.resetDefaultState(),_=-1,M=null,y.pop(),y.length>0?(f=y[y.length-1],Xe===!0&&ie.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,S.pop(),S.length>0?p=S[S.length-1]:p=null};function go(w,H,W,Y){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||tt.intersectsSprite(w)){Y&&Ie.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ee);let ce=O.update(w),Se=w.material;Se.visible&&p.push(w,ce,Se,W,Ie.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||tt.intersectsObject(w))){let ce=O.update(w),Se=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ie.copy(w.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Ie.copy(ce.boundingSphere.center)),Ie.applyMatrix4(w.matrixWorld).applyMatrix4(ee)),Array.isArray(Se)){let he=ce.groups;for(let Fe=0,Ue=he.length;Fe<Ue;Fe++){let be=he[Fe],Ze=Se[be.materialIndex];Ze&&Ze.visible&&p.push(w,ce,Ze,W,Ie.z,be)}}else Se.visible&&p.push(w,ce,Se,W,Ie.z,null)}}let ne=w.children;for(let ce=0,Se=ne.length;ce<Se;ce++)go(ne[ce],H,W,Y)}function of(w,H,W,Y){let z=w.opaque,ne=w.transmissive,ce=w.transparent;f.setupLightsView(W),Xe===!0&&ie.setGlobalState(x.clippingPlanes,W),Y&&ve.viewport(T.copy(Y)),z.length>0&&Zr(z,H,W),ne.length>0&&Zr(ne,H,W),ce.length>0&&Zr(ce,H,W),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function lf(w,H,W,Y){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new bA(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?Fi:vA,minFilter:gn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let ne=f.state.transmissionRenderTarget[Y.id],ce=Y.viewport||T;ne.setSize(ce.z*x.transmissionResolutionScale,ce.w*x.transmissionResolutionScale);let Se=x.getRenderTarget(),he=x.getActiveCubeFace(),Fe=x.getActiveMipmapLevel();x.setRenderTarget(ne),x.getClearColor(B),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),Qe&&_e.render(W);let Ue=x.toneMapping;x.toneMapping=WA;let be=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),Xe===!0&&ie.setGlobalState(x.clippingPlanes,Y),Zr(w,W,Y),Oe.updateMultisampleRenderTarget(ne),Oe.updateRenderTargetMipmap(ne),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let at=0,vt=H.length;at<vt;at++){let ft=H[at],lt=ft.object,Re=ft.geometry,gt=ft.material,$e=ft.group;if(gt.side===yt&&lt.layers.test(Y.layers)){let jt=gt.side;gt.side=Gt,gt.needsUpdate=!0,cf(lt,W,Y,Re,gt,$e),gt.side=jt,gt.needsUpdate=!0,Ze=!0}}Ze===!0&&(Oe.updateMultisampleRenderTarget(ne),Oe.updateRenderTargetMipmap(ne))}x.setRenderTarget(Se,he,Fe),x.setClearColor(B,k),be!==void 0&&(Y.viewport=be),x.toneMapping=Ue}function Zr(w,H,W){let Y=H.isScene===!0?H.overrideMaterial:null;for(let z=0,ne=w.length;z<ne;z++){let ce=w[z],Se=ce.object,he=ce.geometry,Fe=ce.group,Ue=ce.material;Ue.allowOverride===!0&&Y!==null&&(Ue=Y),Se.layers.test(W.layers)&&cf(Se,H,W,he,Ue,Fe)}}function cf(w,H,W,Y,z,ne){w.onBeforeRender(x,H,W,Y,z,ne),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(x,H,W,Y,w,ne),z.transparent===!0&&z.side===yt&&z.forceSinglePass===!1?(z.side=Gt,z.needsUpdate=!0,x.renderBufferDirect(W,H,Y,z,w,ne),z.side=HA,z.needsUpdate=!0,x.renderBufferDirect(W,H,Y,z,w,ne),z.side=yt):x.renderBufferDirect(W,H,Y,z,w,ne),w.onAfterRender(x,H,W,Y,z,ne)}function qr(w,H,W){H.isScene!==!0&&(H=Ee);let Y=pe.get(w),z=f.state.lights,ne=f.state.shadowsArray,ce=z.state.version,Se=X.getParameters(w,z.state,ne,H,W),he=X.getProgramCacheKey(Se),Fe=Y.programs;Y.environment=w.isMeshStandardMaterial?H.environment:null,Y.fog=H.fog,Y.envMap=(w.isMeshStandardMaterial?pt:_t).get(w.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,Fe===void 0&&(w.addEventListener("dispose",j),Fe=new Map,Y.programs=Fe);let Ue=Fe.get(he);if(Ue!==void 0){if(Y.currentProgram===Ue&&Y.lightsStateVersion===ce)return uf(w,Se),Ue}else Se.uniforms=X.getUniforms(w),w.onBeforeCompile(Se,x),Ue=X.acquireProgram(Se,he),Fe.set(he,Ue),Y.uniforms=Se.uniforms;let be=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(be.clippingPlanes=ie.uniform),uf(w,Se),Y.needsLights=oh(w),Y.lightsStateVersion=ce,Y.needsLights&&(be.ambientLightColor.value=z.state.ambient,be.lightProbe.value=z.state.probe,be.directionalLights.value=z.state.directional,be.directionalLightShadows.value=z.state.directionalShadow,be.spotLights.value=z.state.spot,be.spotLightShadows.value=z.state.spotShadow,be.rectAreaLights.value=z.state.rectArea,be.ltc_1.value=z.state.rectAreaLTC1,be.ltc_2.value=z.state.rectAreaLTC2,be.pointLights.value=z.state.point,be.pointLightShadows.value=z.state.pointShadow,be.hemisphereLights.value=z.state.hemi,be.directionalShadowMap.value=z.state.directionalShadowMap,be.directionalShadowMatrix.value=z.state.directionalShadowMatrix,be.spotShadowMap.value=z.state.spotShadowMap,be.spotLightMatrix.value=z.state.spotLightMatrix,be.spotLightMap.value=z.state.spotLightMap,be.pointShadowMap.value=z.state.pointShadowMap,be.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=Ue,Y.uniformsList=null,Ue}function ff(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=Li.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function uf(w,H){let W=pe.get(w);W.outputColorSpace=H.outputColorSpace,W.batching=H.batching,W.batchingColor=H.batchingColor,W.instancing=H.instancing,W.instancingColor=H.instancingColor,W.instancingMorph=H.instancingMorph,W.skinning=H.skinning,W.morphTargets=H.morphTargets,W.morphNormals=H.morphNormals,W.morphColors=H.morphColors,W.morphTargetsCount=H.morphTargetsCount,W.numClippingPlanes=H.numClippingPlanes,W.numIntersection=H.numClipIntersection,W.vertexAlphas=H.vertexAlphas,W.vertexTangents=H.vertexTangents,W.toneMapping=H.toneMapping}function sh(w,H,W,Y,z){H.isScene!==!0&&(H=Ee),Oe.resetTextureUnits();let ne=H.fog,ce=Y.isMeshStandardMaterial?H.environment:null,Se=F===null?x.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Nn,he=(Y.isMeshStandardMaterial?pt:_t).get(Y.envMap||ce),Fe=Y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ue=!!W.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),be=!!W.morphAttributes.position,Ze=!!W.morphAttributes.normal,at=!!W.morphAttributes.color,vt=WA;Y.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(vt=x.toneMapping);let ft=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,lt=ft!==void 0?ft.length:0,Re=pe.get(Y),gt=f.state.lights;if(Xe===!0&&(J===!0||w!==M)){let kt=w===M&&Y.id===_;ie.setState(Y,w,kt)}let $e=!1;Y.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==gt.state.version||Re.outputColorSpace!==Se||z.isBatchedMesh&&Re.batching===!1||!z.isBatchedMesh&&Re.batching===!0||z.isBatchedMesh&&Re.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Re.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Re.instancing===!1||!z.isInstancedMesh&&Re.instancing===!0||z.isSkinnedMesh&&Re.skinning===!1||!z.isSkinnedMesh&&Re.skinning===!0||z.isInstancedMesh&&Re.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Re.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Re.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Re.instancingMorph===!1&&z.morphTexture!==null||Re.envMap!==he||Y.fog===!0&&Re.fog!==ne||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ie.numPlanes||Re.numIntersection!==ie.numIntersection)||Re.vertexAlphas!==Fe||Re.vertexTangents!==Ue||Re.morphTargets!==be||Re.morphNormals!==Ze||Re.morphColors!==at||Re.toneMapping!==vt||Re.morphTargetsCount!==lt)&&($e=!0):($e=!0,Re.__version=Y.version);let jt=Re.currentProgram;$e===!0&&(jt=qr(Y,H,z));let ii=!1,Kt=!1,Wi=!1,xt=jt.getUniforms(),AA=Re.uniforms;if(ve.useProgram(jt.program)&&(ii=!0,Kt=!0,Wi=!0),Y.id!==_&&(_=Y.id,Kt=!0),ii||M!==w){ve.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),xt.setValue(D,"projectionMatrix",w.projectionMatrix),xt.setValue(D,"viewMatrix",w.matrixWorldInverse);let Xt=xt.map.cameraPosition;Xt!==void 0&&Xt.setValue(D,me.setFromMatrixPosition(w.matrixWorld)),we.logarithmicDepthBuffer&&xt.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&xt.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Kt=!0,Wi=!0)}if(z.isSkinnedMesh){xt.setOptional(D,z,"bindMatrix"),xt.setOptional(D,z,"bindMatrixInverse");let kt=z.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),xt.setValue(D,"boneTexture",kt.boneTexture,Oe))}z.isBatchedMesh&&(xt.setOptional(D,z,"batchingTexture"),xt.setValue(D,"batchingTexture",z._matricesTexture,Oe),xt.setOptional(D,z,"batchingIdTexture"),xt.setValue(D,"batchingIdTexture",z._indirectTexture,Oe),xt.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&xt.setValue(D,"batchingColorTexture",z._colorsTexture,Oe));let nA=W.morphAttributes;if((nA.position!==void 0||nA.normal!==void 0||nA.color!==void 0)&&Ae.update(z,W,jt),(Kt||Re.receiveShadow!==z.receiveShadow)&&(Re.receiveShadow=z.receiveShadow,xt.setValue(D,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(AA.envMap.value=he,AA.flipEnvMap.value=he.isCubeTexture&&he.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&H.environment!==null&&(AA.envMapIntensity.value=H.environmentIntensity),Kt&&(xt.setValue(D,"toneMappingExposure",x.toneMappingExposure),Re.needsLights&&ah(AA,Wi),ne&&Y.fog===!0&&q.refreshFogUniforms(AA,ne),q.refreshMaterialUniforms(AA,Y,G,Z,f.state.transmissionRenderTarget[w.id]),Li.upload(D,ff(Re),AA,Oe)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Li.upload(D,ff(Re),AA,Oe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&xt.setValue(D,"center",z.center),xt.setValue(D,"modelViewMatrix",z.modelViewMatrix),xt.setValue(D,"normalMatrix",z.normalMatrix),xt.setValue(D,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let kt=Y.uniformsGroups;for(let Xt=0,xo=kt.length;Xt<xo;Xt++){let bn=kt[Xt];Le.update(bn,jt),Le.bind(bn,jt)}}return jt}function ah(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function oh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(w,H,W){let Y=pe.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),pe.get(w.texture).__webglTexture=H,pe.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:W,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){let W=pe.get(w);W.__webglFramebuffer=H,W.__useDefaultFramebuffer=H===void 0};let lh=D.createFramebuffer();this.setRenderTarget=function(w,H=0,W=0){F=w,R=H,C=W;let Y=!0,z=null,ne=!1,ce=!1;if(w){let he=pe.get(w);if(he.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(he.__webglFramebuffer===void 0)Oe.setupRenderTarget(w);else if(he.__hasExternalTextures)Oe.rebindTextures(w,pe.get(w.texture).__webglTexture,pe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let be=w.depthTexture;if(he.__boundDepthTexture!==be){if(be!==null&&pe.has(be)&&(w.width!==be.image.width||w.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(w)}}let Fe=w.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(ce=!0);let Ue=pe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ue[H])?z=Ue[H][W]:z=Ue[H],ne=!0):w.samples>0&&Oe.useMultisampledRTT(w)===!1?z=pe.get(w).__webglMultisampledFramebuffer:Array.isArray(Ue)?z=Ue[W]:z=Ue,T.copy(w.viewport),P.copy(w.scissor),I=w.scissorTest}else T.copy(xe).multiplyScalar(G).floor(),P.copy(Pe).multiplyScalar(G).floor(),I=Ye;if(W!==0&&(z=lh),ve.bindFramebuffer(D.FRAMEBUFFER,z)&&Y&&ve.drawBuffers(w,z),ve.viewport(T),ve.scissor(P),ve.setScissorTest(I),ne){let he=pe.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,he.__webglTexture,W)}else if(ce){let he=H;for(let Fe=0;Fe<w.textures.length;Fe++){let Ue=pe.get(w.textures[Fe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Fe,Ue.__webglTexture,W,he)}}else if(w!==null&&W!==0){let he=pe.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,he.__webglTexture,W)}_=-1},this.readRenderTargetPixels=function(w,H,W,Y,z,ne,ce,Se=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ce!==void 0&&(he=he[ce]),he){ve.bindFramebuffer(D.FRAMEBUFFER,he);try{let Fe=w.textures[Se],Ue=Fe.format,be=Fe.type;if(!we.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-Y&&W>=0&&W<=w.height-z&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se),D.readPixels(H,W,Y,z,Me.convert(Ue),Me.convert(be),ne))}finally{let Fe=F!==null?pe.get(F).__webglFramebuffer:null;ve.bindFramebuffer(D.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(w,H,W,Y,z,ne,ce,Se=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ce!==void 0&&(he=he[ce]),he)if(H>=0&&H<=w.width-Y&&W>=0&&W<=w.height-z){ve.bindFramebuffer(D.FRAMEBUFFER,he);let Fe=w.textures[Se],Ue=Fe.format,be=Fe.type;if(!we.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ze),D.bufferData(D.PIXEL_PACK_BUFFER,ne.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se),D.readPixels(H,W,Y,z,Me.convert(Ue),Me.convert(be),0);let at=F!==null?pe.get(F).__webglFramebuffer:null;ve.bindFramebuffer(D.FRAMEBUFFER,at);let vt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Vu(D,vt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ze),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ne),D.deleteBuffer(Ze),D.deleteSync(vt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,H=null,W=0){let Y=Math.pow(2,-W),z=Math.floor(w.image.width*Y),ne=Math.floor(w.image.height*Y),ce=H!==null?H.x:0,Se=H!==null?H.y:0;Oe.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,ce,Se,z,ne),ve.unbindTexture()};let ch=D.createFramebuffer(),fh=D.createFramebuffer();this.copyTextureToTexture=function(w,H,W=null,Y=null,z=0,ne=null){ne===null&&(z!==0?(Mi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=z,z=0):ne=0);let ce,Se,he,Fe,Ue,be,Ze,at,vt,ft=w.isCompressedTexture?w.mipmaps[ne]:w.image;if(W!==null)ce=W.max.x-W.min.x,Se=W.max.y-W.min.y,he=W.isBox3?W.max.z-W.min.z:1,Fe=W.min.x,Ue=W.min.y,be=W.isBox3?W.min.z:0;else{let nA=Math.pow(2,-z);ce=Math.floor(ft.width*nA),Se=Math.floor(ft.height*nA),w.isDataArrayTexture?he=ft.depth:w.isData3DTexture?he=Math.floor(ft.depth*nA):he=1,Fe=0,Ue=0,be=0}Y!==null?(Ze=Y.x,at=Y.y,vt=Y.z):(Ze=0,at=0,vt=0);let lt=Me.convert(H.format),Re=Me.convert(H.type),gt;H.isData3DTexture?(Oe.setTexture3D(H,0),gt=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Oe.setTexture2DArray(H,0),gt=D.TEXTURE_2D_ARRAY):(Oe.setTexture2D(H,0),gt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);let $e=D.getParameter(D.UNPACK_ROW_LENGTH),jt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ii=D.getParameter(D.UNPACK_SKIP_PIXELS),Kt=D.getParameter(D.UNPACK_SKIP_ROWS),Wi=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ft.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ft.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Fe),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ue),D.pixelStorei(D.UNPACK_SKIP_IMAGES,be);let xt=w.isDataArrayTexture||w.isData3DTexture,AA=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){let nA=pe.get(w),kt=pe.get(H),Xt=pe.get(nA.__renderTarget),xo=pe.get(kt.__renderTarget);ve.bindFramebuffer(D.READ_FRAMEBUFFER,Xt.__webglFramebuffer),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,xo.__webglFramebuffer);for(let bn=0;bn<he;bn++)xt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pe.get(w).__webglTexture,z,be+bn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pe.get(H).__webglTexture,ne,vt+bn)),D.blitFramebuffer(Fe,Ue,ce,Se,Ze,at,ce,Se,D.DEPTH_BUFFER_BIT,D.NEAREST);ve.bindFramebuffer(D.READ_FRAMEBUFFER,null),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||pe.has(w)){let nA=pe.get(w),kt=pe.get(H);ve.bindFramebuffer(D.READ_FRAMEBUFFER,ch),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,fh);for(let Xt=0;Xt<he;Xt++)xt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,nA.__webglTexture,z,be+Xt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,nA.__webglTexture,z),AA?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,kt.__webglTexture,ne,vt+Xt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,kt.__webglTexture,ne),z!==0?D.blitFramebuffer(Fe,Ue,ce,Se,Ze,at,ce,Se,D.COLOR_BUFFER_BIT,D.NEAREST):AA?D.copyTexSubImage3D(gt,ne,Ze,at,vt+Xt,Fe,Ue,ce,Se):D.copyTexSubImage2D(gt,ne,Ze,at,Fe,Ue,ce,Se);ve.bindFramebuffer(D.READ_FRAMEBUFFER,null),ve.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else AA?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(gt,ne,Ze,at,vt,ce,Se,he,lt,Re,ft.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(gt,ne,Ze,at,vt,ce,Se,he,lt,ft.data):D.texSubImage3D(gt,ne,Ze,at,vt,ce,Se,he,lt,Re,ft):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ne,Ze,at,ce,Se,lt,Re,ft.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ne,Ze,at,ft.width,ft.height,lt,ft.data):D.texSubImage2D(D.TEXTURE_2D,ne,Ze,at,ce,Se,lt,Re,ft);D.pixelStorei(D.UNPACK_ROW_LENGTH,$e),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,jt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ii),D.pixelStorei(D.UNPACK_SKIP_ROWS,Kt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Wi),ne===0&&H.generateMipmaps&&D.generateMipmap(gt),ve.unbindTexture()},this.initRenderTarget=function(w){pe.get(w).__webglFramebuffer===void 0&&Oe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Oe.setTextureCube(w,0):w.isData3DTexture?Oe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Oe.setTexture2DArray(w,0):Oe.setTexture2D(w,0),ve.unbindTexture()},this.resetState=function(){R=0,C=0,F=null,ve.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hA}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var _d={vista:[239,151,"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEEBwcDAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFDBQZGx0eIB8dGxgTDQQAAAEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACCRMbIigsLjAxMzIwLisnJBwUCwUDAgEBAQEAAAAAAwgMDxIVFBMTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADCBAXHycuMzU2NjY2NjY2NjY2NTAqJB4aFREQEBARFBgdICMlJykrKyopAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACCBEZHyUrMTQ2Njc3NzY3Nzc3ODc3Nzg4NjIvLCkpKSoqLC8zNjk6Ozs6Ojk5AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUMEhMTFBQUExANDAsJCA0UHSUsMTQ2Nzc3Nzc3Nzc3ODk5OTk5OTk6Ojs8PDw8PT4+PT0+Pj4+PT09PTw8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQwSFRUUFBQTExMWGBgYHCEmKywsLS0tLCspKCcmJikuMjQ1Njc4ODg4Nzg5OTk5Ojs7Ozs7Ozw9PT0+Pj8/QEBAQEBAQEBAQD8/Pz8/AgEAAAAAAAAAAAAAAAAAAAABBQkLCAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQMEAwEAAAAAAAAAAAAAAAAAAAAAAQoYIiktMDAwMDAvLzAyNDQ0Nzk5ODc1NDQ0MzM0NDQ0NDU1NjY3Nzg4ODg5OTo7Ozs7PDw9PT09PT4/P0BAQEBBQUJCQkJCQkJCQUFBQUFBBwUEBAcKDRASEhMTExQVFhocHyEiHx0bGBQOBwEAAAAAAAAAAAAAAAAAAAAAAAYLDxARERAPDgoEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBAoNEBITEQ8NDQsIBQEAAAAAAAAABAwWHiYxOT9CQ0NEREVFRUZGR0dHRkVDQkE/Pjw7ODc2NjY2NjY3Nzc3ODk5OTo7Ozs8PD09PT4/Pz8/QEFBQkJCQkNDREREREREREREQ0NDQ0NDFBQWGB0gIyUnJygpKSkpKy4vMTIzMS8tKygjGxIIAwAAAAAAAAAAAAAAAQgSHCMmKSkqKikoKCUhHBYMAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAAAAAAAAAQEBAQECBgsQFBkcHiAgHhsaGRcTDgcEAgIAAAIOHCgwNjxBQkNDRERFRUVFRUZGR0dISElJSUhIRkVEQkFAPz49PDo5OTk5Ojs6Ozs8PD09Pj4+P0BBQUJDQ0RERERFRUVGRkZGRkZGRkZGRkVFRUVEJicpLDAyNDU2NjY3NjY2NjY2NTU0NDQ0MzMyLScgGhYTEREQEA8ODQ0SGSMsMzg7PT09PT09PDk2Mi0mGQ4FAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgIDBAQEAwIBBAUFBggJDA4SFxsfIiUlJiYlJCMjIiAdGRQSEhMTFRwqNT1CQkNDRERERUVGRkZGRkdHSEhJSUlJSUlJSUlKSklISEdFRENBQD8/Pz49PT09PT4/P0BBQkNERERFRUZGRkdHR0dHSEdHSEhIR0dISEhISEdHMzQ1Njc3Nzc3Nzc3Nzc3Nzc3NjY2NTU0NDQ1NTUzMC0rKioqKiopKCgrMTk9Pj4+Pj4+Pj09PT09PTw5MCggGRILBwMBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECAgMEBQcICQoKDA0NDAwNEBITFBUXGh0gJCcoKCcnJycnJycpKy4vLi4tLS4vMTY/Q0NERERFRUVFRkZGRkdHR0hISElJSUlKSkpJSkpLS0tLS0tKSkpJSEdHRkRDQ0NCQkJDQ0RFRkZHR0dHSEhISElJSUlKSkpKSkpKSkpKS0pKSkpJNjc4ODg5OTk5OTk4ODg4Nzc3Nzc3Nzc2Nzc4ODk6Ozw9Pj4+Pj4+Pj4/P0A/Pz8/Pj4+Pj4+Pj4+PT09PTo1MColIiAeHh4bFxUSDgoGAwEBAQEBAgICAgMEBAUFCAsPEhMTEQ4MCggICQkLDg4PEBESFBQUFhcXGBgaHiAgICEjJScnKCkpKSgoKCgpLDE0Nzs+QEJCQ0REREVFRUVFRkZGRkZGR0dISEhISElJSkpKSktLS0tLS0xMTExMTExMTExLS0xMS0pKSUlISEhISEhJSUlJSUlKSkpLS0tMTExNTU1NTU1NTU1NTU1NTUxLOTk6Ojo6Ojs7Ozs6Ojo6OTk5Ojs7PDw8PT4+Pj9AQEBAQEBBQUFBQUBBQUFBQD8/Pz4+Pj8/Pj4+Pj4+Pj09PTw7Ozk5OTg2MzEvLCkmIhwXExAODQ0PEBEUGBwgIiUoKSsrKicmJSQjIiAgIR8eHR0dHh4eHh8gIiMlJicnKCgpKSoqKisrKywsLTE1OT5BQUJCQ0RFRUVFRUZGRkZGRkZHR0dISElJSUlJSktLTExMTE1NTExMTExMTU1OTk5OTk1NTU1NTUxMTExMTExMTEtLTExLS0xMTU1OTk5OT09PT1BQUFBQUFBQUFBQT05OOzs7Ozs7PDw8PDw8PDw7PD09Pj8/QEBBQUFBQUFBQUFCQkJCQkJCQkJCQkJCQUBAPz8/Pz8/Pz8/Pz8/Pj4+Pj08PDs7Ozs6Ojk5ODc2NC8rKCYkIiIiIyQmKCsuMDExMTEyMTExMTEwLy4sKyooJiUkJCQjIyQkJSYnKSkpKissLCwsLCwuLzI1Nzs+QEJCQkJDREVGRkVGRkZGRkZHR0dISEhJSUlJSkpLTExNTU1NTU1NTU1NTU1NTk5PT09PT09PTk5OTk1NTk5OTk5OTU1NTk5NTk5OT09PT1BQUVFRUVFSUlJSUlJSUlJSUVFQPT09PT09PT4+Pj4+Pz8/QEFBQUFBQkJCQkJDQ0NCQ0NCQkJCQ0JCQkJCQkJDQkFBQEBAQEBBQEA/Pz8/Pz8/Pz4+PTw8PDw7Ozo6Ojk4Nzc2NjU0MjEwMDAxMTIyMjMzMzMyMjIyMjMzMzIyMjEwLi0sLSwrKioqKyssLS0tLS4uLi8uLzAzNjo9P0BBQkNDRERERUZGRkZGRkZGRkdHR0dJSUlJSkpKS0xNTU1NTU5OTk5OTk5OT09PT1BQUFBQUE9PT09PT09PT09PT09PT09PT09PT1BQUFFRUVJSUlJTU1NTVFRUVFRUVFRUU1JSPz8/Pz9AQEBAQEFBQUJCQkNDQ0NDQ0RDQ0NEREREREREQ0NERERDQ0NDQ0NDQ0JCQkJBQUJCQUFBQEBAQEA/Pz8/Pj4+PT08PDs7Ozo6OTg4ODc3NjU1NDQ0NDQ0NTU0NDQ0NDQ0NDQ0MzMzMzMyMjIzMzIyMjExMTEyMjIyMjIyMjM0NTg6PT9AQUJCQ0NERUVFRkZGRkZGR0dHR0hISEhJSkpKS0tMTE1NTU5OTk9PT09PUFBQUFBQUFBRUVFRUVFRUVFRUFBQUVFRUVFRUVFRUVFRUVFRUlJTU1NUVFRUVFVVVVVWVlZWVldWVVRUQkJCQkJCQkJCQ0NDQ0RERERERERERUVFRUVFRkVFRUVFRUVFRUVFRUVFRERERENDQ0NDQkJDQkJCQkFBQUFBQEBAPz8/Pj49PT08PDs7Ojo6OTk4ODc3Nzc2NjY2NjY2NjY2NjY1NTQ1NDQ0NDU1NTU1NjU1NjY2NjY2Nzc3Nzc4OTo6PD4/QEFBQkJDQ0RFRkZGRkdHR0dHR0hISElJSUpKSktLTExNTk5OTk9PT1BQUE9QUVFRUVFSUlJSU1NTU1NTU1JSUlJSUlNSUlJSUlJSUlJTU1NTU1RUVFVVVVZWVldYWFhYWFhYWFlZWFZVSEdHRkZFRUVFRUVGRkZFRUZGRkZGR0dGRkZGRkZGRkZGRkdHR0dHR0dGRkZFRUVFRUVEREREQ0NDQ0NCQkJCQkJBQUFAQEA/Pz4+Pj09PTw8PDs6OTk5OTk4ODg4ODg4ODg4ODc3Nzc3NjY2Nzc3Nzc3ODg4ODk5OTo6Ojo7Ozw8PT8/P0BBQUFCQ0NERUZGRkdHR0hISElJSUlJSUlKS0tLTExMTE1OT09PUFBQUFFRUVFRUlNTU1NTU1NTVFRUVFRUVFRUVFRUVFRVVFRUVFRUVFRUVFRVVVVWVldXWFhZWVpaWlpaWlpaWltbW1lYTU1NTEtKSkpJSUlISEhIR0hIR0dHSEhISEhISEhIR0hISElISEhJSEhISEdHR0dGRkZGRkVFREREREREQ0NDQ0NDQ0JCQkFBQUBAPz8/Pj4+PT08PDs7Ozs7Ojo6OTk5OTk5OTk5OTk5ODg4OTk5OTk5Ojo6Ozs8PDw8PT0+Pj9AQUFCQ0NERENERUZGR0hISElJSUlJSUpKSktKSkpLTExMTU1NTk5QUFBQUVFRUVJTUlNTVFRUVFRUVFRVVVVVVVVVVVVVVVVWVVVWVlZWVlZWVlZXV1dXV1dXWFlZWltbXFxdXV1dXVxcXFxcXFxbUlJTU1JRUFBPT01NTEtLS0tLSkpKSkpKSkpKSktKSkpKSkpKS0pKSkpKSklJSUhISEhHR0dHR0ZGRkZGRkZGRkVFRURERERDQ0NCQkJBQUFBQEBAPz8/Pj4+Pj09PTw8PT09PDw8PDw8Ozs7Ozs7Ozw8PD09PT4+Pz9AQEFCQ0VHSUtNT09QUE9QUVFRUE9PTk5NTExMTU1NTU1NTU1NTU5OTk5PUFBRUVJSUlNTVFRUVFRVVVVVVVZWVlZWVlZXV1dXV1dXV1dYWFhYWFhYWFhYWFlZWlpZWlpbW1xdXV5eXl9fX2BjaW9ubnNtYmBfVVVVVVRUVFNTUlFQT09OTk1NTUxMTExMTExMTExMTExMTExMTExMTExLS0tLS0pKSklJSUlJSEhISEhISEhIR0dHR0dGRkZGRUVERERDQ0NDQkJBQUFBQEBAQEA/QEBAQEBAQEA/Pz8+Pj4+Pj49PT4+Pz9AQEBBQkRGSElLTE1PUVNUVVZWV1dYWVlZWFdWVlZWVFNTUlFRUE9PUE9PT09QUFBRUVJSU1NUVFRVVVZVVVVWVlZWVlZXV1dYWFhYWFlZWFhYWVlZWlpaWlpaWlpaWltbXFxcXF1eXl9fX19lbGxnY2h4h42MjJKOgnx6V1dYWFhYWFhYWFdWVlZVVFNSUlFQT09OTk5OTk5OTk5OTk5OTk5OTk5OTU1NTUxMS0tLS0tLS0pKSkpKSkpJSUlJSUlISEhIR0dHR0ZGRUVERENDQ0NDQ0NCQkJCQ0NDQ0NCQkJCQkJBQUFBQUFAQEBBQkJDREZHSUtNT1BRU1NUVVZWVldXWFlZWVpbW1tcXF1cW1taWlhYV1VUVFNSUlJSUlNTVFRUVFVVVlZWVldXV1dXWFhYWFhYWFlZWVlaWlpaWlpaW1tbW1tbXFxcXF1dXV1eXl5eX2BhYWFiYmV3hYZ/e4OVoKSlpqioop2cWlpbXF1dXV1dXV1dXV1cXFtaWVhYVlVTUlFRUFBQUFBQUFBQUFBQUE9PT09PT05OTk5OTU1NTU1NTExMS0tLS0tLS0tLSkpKSklJSUhIR0dHR0ZFRUVFRUVFRUVFRUVFSExQUlRVVFFPTkpGRERDQ0RFRkdISkxNT1BSU1NUVFVVVldXWFhYWVpaWlpbXFxcXV1eXl5fX15eXVxbW1paWVhXV1dXV1dXV1dXV1hYWFhYWFhZWVlZWlpaW1tbW1tbW1xcXFxcXV1dXV5eXl5eX19fX2BhYWFhYmJkY2lzdniPnZ6bmqCmqKqrrK2vr6+vXV5fYGBhYWFhYWBgYGBgYGBfX19eXVtZV1VUVFNTU1NSUlJSUlJSUlJSUlFRUVFRUFBQT09PT09OTk5OTk5NTU1NTU1NTU1NTEtLS0pKSklJSUhISEhISEhHR0dISUxTWF1hY2VmZWJhX1xWT0lHR0hJSktNT1BRUVJTVFRVVVZWV1hYWVlZWltbW1tcXV1dXV5fX19fX19fYGBhYWBgX15eXV1cW1tZWVlaWlpaWlpaW1tbW1tbXFxcXF1dXV1dXV5eXl5eX19fYGBhYWFgYWFhYmNjY2NjZWlsbXuMkZKfpaepq6ytra6vr7CwsbGxYGFhYmJiYmJiYmJiYmJiYmFhYWBgYF9eXFtaWVhXVlZVVFRUVFRUVFRTU1NTU1NSUlJSUVFRUVFRUVBQUFBPT09PT09PT09OTk5OTUxNTExMS0tLS0pKS0pKTVBTV11jaGpra2tra2tsbGtnYFtZWFhZWVhXVlRTVFRVVVZWVldXWFlZWlpaW1xcXF1dXV5eX19gYGBgYGBgYGFiYmJiYmJiYmFhYF9eXl1dXV1cXFxcXV1dXV1dXl5eXl5fX19fYGBgYWFhYmFiYmJjZGNiY2NlZmZmZ210eYOGiJOdoqSnqaqsra6vsLCwsbGysrOzYmNjY2RjY2NjY2RkY2NjY2JiYmJhYWFgYF9fXl1cXFtZWFdXVlZWVlVVVVVVVVVUVFRTU1NTUlJSUlJSUlFRUVFRUVFRUVFRUFBQUE9PT05OTU1NTU1MTVFWW19iZmpsbGxsbGxsbGxsbGxsbGppaGhoZ2ZlY2FeW1pZWFhZWVlZWlpaW1tbXF1dXV5eX19fYGBhYWFhYWJiYmJjY2NjY2NiYmJjYmJiYmFhYWBgYGBgYGBgYGBgYGBgYGBhYWFiYmNjY2RkZGNkZGRlZWVlZWlzenZ0eoWNk5ueoKOlpqipq6ytrq+wsbGysrOztLS0ZGRlZWZmZmZlZWVmZWVlZWRkZGNjY2NiYmJiYWFhYGBfXl1cW1pZWVlYWFhYWFdXVlZVVVVVVVVVVVVUVFRUVFRUU1NUVFRUVFRTVFZaXF5fYF9eXl5fYGNoa2xsbG1tbW1tbm1tbW1tbW5ubm5ubm5ubm9vb25samloZmNiYmFgXV1dXV1eXl9fX2BgYWFhYWJiYmNjY2NjZGRkZGNjZGRkZGRkZGRkZGRkZGRkY2NjY2NjY2NjY2NjZGRkZGVlZWZmZmZmZm95e3NpZ2t4gYSOl5aVmZ6goaKkpaanqaqsra6vsLCxsrOztLW1tra2ZmZmZ2dnZ2dnZmdnZ2ZmZmVlZWRkZGRjY2NjY2JiYmFhYGBfXl1dXFxbW1paWllZWFhYWFhYV1dXVlZWVlZWVlVVVVVVVVVWVlhaXmJmZ2pra2tqamtsbW1tbW5ubm5ubm5ub29vb29vb29vb29vb29vb29vb29wcHBwb21sbGtqZmVjYWBgYGFhYmJiYmNjY2RkZGRkZGRkZWVlZWVlZWVlZWVlZmZlZmVlZWVlZWVlZmVlZWVlZWVmZmdnZ2dnZ2hoaGtsa4CRkod8fYiXoaCipaWko6Kio6Smp6ipqqutrq+wsbKzs7S1tba2t7e3aGhoaGhoaGhoaGhoaGdnZ2dnZmZmZWVlZWRkZGRjY2JiYmJhYWBfX15dXV1cXFtbWlpaWlpaWVlZWFhYWFhYV1hXWFhYWVxeYGNlaWttbW1tbW1tbW5ubm9vb29vb29vb29vcHBwcHBwcHBwcHBwcHBwb29wcHFxcXFxcnJyc3Nyb25ta2loZ2ZmZWVlZGRlZWVlZWZmZmZmZmZmZmdnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnaGhoaGhoaGlpaWlqamtxfYyRkaCrrKikpq60uLi4trKvrKmmpaanqaqrrK2vsLGysrO1tbW2t7e4uLm5aWlpaWpqaWlpaWlpaWlpaWloZ2dnZ2dnZmZmZWVlZGRkZGRjYmJhYWBgYF9fXl1dXFxcXFtbW1tbW1paWltaWlpbXmFiZGZoam1tbW5ubm5vbm5vb29vb29wcHBwcHBwcHBwcHBwcXFxcXFxcXBxcXFxcHFxcXJycnJycnNzc3NzdHR0c3Fwb25ubWtqaWdnZ2doaGhoaGhoaGhoaGhpaWlpaGhpaGhpaWlpaWlpaWlqamprampra2tqampqbnd8e4WSoLC2trq+v8HExcbGxsbFxMG/vbm0sK2sq6ytrq+xsrKztLW2t7e4uLm5urq6ampqa2trampra2trampqamppaWloaGhoaGhnZ2ZmZmVlZWVkZGNjYmJiYmFhYWBgX2BgYF9fYGFhYmFiYmJhYmNlZ2psbW5ub29vb29vcHBwcHBwcHBwcHFxcXFxcHFxcXFxcXFxcnJycnJycnFxcnJycnJycnNzc3NzdHR0dHR0dXV1dXV0dHV0c3Jxb25ubm5ubWxra2pqampqampqampqampqampra2tra2tsa2xsbW1tbW1tb3JzdXR3hJacn6m1vMHDxMbGx8jIycnKysrLy8vLysnFwr+8urm3trW0tLW1tre4uLm5urq7u7u7bGxsbGxsbGxsbGxsbGtra2trampqamlpaWlpaGhoZ2dnZmZmZWVkZGRkZGRlZWZmZ2dnZ2doaGlqampqampqa2xub29wcHBwcHBwcHBwcXFxcXFxcXFxcnJycnJycnJycnJzc3Jzc3Nzc3Nzc3Jyc3Nzc3Nzc3R0dHR0dXV1dXV1dXV1dXV1dXZ2dnZ2dnR0dHNzc3JxcG9ubm5tbW1tbWxsbGxsbW1tbm5ubm5ubm5vb29xe4GCg4aIi4ySpLS6vsLDxcXGx8jIycrLy8zMzM3Nzc7Oz8/Pz8/Ny8nHxcPBv727urq6uru7vLy9vb29bW1tbm5ubm5ubm5ubW1tbWxsbGtra2tqampqampqaWloaGhnZmZmZmZmZ2lqa2xtbW1ubm5vcHBwcHBwcHBwcHFxcXFxcXFxcXFxcXJycnJycnJycnJzc3Nzc3Nzc3NzdHR0dHR0dHR0dHR0dHR0dHR0dXV0dHV1dXV2dnZ2dnZ2d3d3d3d3d3d3d3d3d3d3d3d3dnZ2dHNzc3JxcHBvb25ub29vb3BwcHBwcXBwcHBxdHmAj5aXl5mdpKiwu8HExcbHyMjJysvLzM3Nzs/Pz9DQ0NDR0dHS0tLS0tLS0tHPzMrHxcPCwsLDw8PCwcHBb29wcHBwcHBwcHBwcG9vb29ubm5ubW1sbGtra2tra2tqampqamprbG1ub3BwcHBwcHFxcXFxcnJycnJycnJycnJycnJzc3NycnNzc3Nzc3N0dHR0dHR0dHR0dHV1dXV1dnV1dXV1dnZ2dnZ2dnZ2dnZ2dnd3d3d3d3d3eHh4eHh4eHh5eXl5eXl5eXl5eXl5eXl5eHh4d3d2dnZ1dXR0c3JycnNyc3Nzc3N2fH55dnd8iZacoKSoqqyzu7/Ex8fIycrKy8zMzc7Oz9DR0dLS0tPT09TU1NTU1dXV1dXV1dXV1dXU09LR0dHR0dDOzc3NcXFxcnFxcXFxcXFxcXFxcXBwb29vb25ubW1tbW1tbWxtbW5vcHBxcXJzc3Nzc3NycnJzc3Jzc3Nzc3Nzc3Nzc3R0dHR0dHR0dHR0dHR0dHV1dnZ2dnZ2dnZ2dnZ2dnZ3d3d3d3d3d3d3d3d3d3d3d3d3eHh4eHh4eHh4eXl5eXl5eXp6enp6enp6enp6e3t7e3t6enl5eXh4eHh3d3d2dnZ2dXV1dXZ2eoGKkZKMi4yRnquwsLO4vL/Dx8jJycrLy8zNzc7Oz9DQ0dLS09PU1NXV1dXW1tbW1tfX19fX19fX19fX19bW1tbW1tXU1NTTcnNzc3Nzc3Nzc3Nzc3Nzc3JycXFxcXFwcHBwcHBwcHBxcXJ0dHR0dHR1dHR0dHV0dHR0dHR0dHV1dXV1dXV1dXV1dXZ2dnZ2dnZ2dnZ2d3d3d3d4eHd3eHh4eHh4eHh4eHh4eHh5eXl5eXh4eHl5eXl5eXl5eXl5eXp6enp7e3t7e3t8fHx7e3x8fHx8fHx8fHx8e3t7e3p6eXl5eXl4eHh4eHh4eHh7iJeipqOhpamqsbq/wMLFx8jJysrLy8zNzs7Pz9DQ0dLT09TU1NXW1tfX19fY2NjY2NjY2dnZ2dnZ2dnY2NjY2NjX19fW1tXVdHR1dXV1dXV1dXV0dHV1dXR0c3Nzc3Nzc3Nzc3N0dHR0dXV2dnZ2dnZ2dnV2dnZ2dnZ3dnZ2dnZ2dnZ3d3d3d3d3d3d3d3d4eHh4eHh4eHh5eXl5eXl5eXl5eXl5eXl6eXl5enp6enp6enp6enp6enp6ent7e3t7e3x8fHx8fHx8fHx9fX18fX19fX5+fn5+fn19fX18fHx8fHt7e3t7e3p7e3t7gYiNm62ztLKzuby9wcTGyMjJysrLzM3Nzs7P0NDR0tLT09TV1dbW19fY2NjZ2dna2tra2tra2tva2trb29va2trZ2dnZ2dnY2NfXdnZ2dnd3d3d3d3Z2dnZ2dnZ1dXV1dXV1dXV1dXV2dnZ2dnd3d3d3d3d3d3d3d3d3d3h4eHd4d3d3eHh4eHh4eHh4eXl5eXl5enp6enp6enp6enp6enp6enp6enp7e3t7e3t7e3t7e3t7e3t7e3x8fHx8fHx8fHx8fX19fX19fX1+fn5+fn5+f39/f39/f39/f39/f35+fn5+fn5+fn5+fX1+gICEkZ6lrrm9wMHDxsfIycnJysvMzM3Ozs/Q0NHR0tPT1NTV1dbX19jZ2dna2trb29vb3Nzc3Nzc3Nzc3Nzc3Nzc3Nvb29vb29ra2tnZeHh4eHh4eHh4eHh4eHh4eHd3d3d3d3d3dnd3d3d3d3d4eHh4eXl4eXl5eXl5eXl5eXl5eXl5eXl5eXl5enl5eXp6enp6ent7e3t7fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fH18fXx8fHx9fX19fX19fX19fn5+fn5+f39/f39/gICAgICAgIGBgYGBgYGBgYGBgYGBgYGAgICAgICAf4GLkZGXpK+3vcHCxMbIycnKy8vMzM3Ozs/Q0dHS09PU1NXV1tbX19jZ2drb29vb3Nzc3N3d3d3d3t7e3t7e3t7e3t7d3d3d3d3d3Nzc3NvbeXl6enl6enp6enp6enp5eXl5eXh4eHh4eHh4eXl5eXl5eXl6enp6enp6enp6e3t7e3t7e3t7e3t7e3t7e3t7e3t8fHx8fHx8fX19fX19fX5+fn59fX19fn59fX19fn5+fn5+fn5+fn5+fn5+fn5+fn5+f39/f4CAgICBgYGBgYGBgYGCgoKCgoKDg4KCg4OCg4SDg4OEg4ODhYeFhoiJjJOgpKattbrAw8TFx8jKy8vMzc3Oz8/Q0NHS09PU1dXW1tfX2NjZ2dra29zc3N3d3d7e3t7e3t7f39/f39/f39/f39/f39/e3t7e3t3d3d3ce3x8fHx8fX19fHx8fHx8fHx8e3t7e3t7e3t7e3x8fHx8fHx8fHx8fHx8fHx9fX19fn5+fn5/f39/f4CAgICAgICAgYGBgYCAgICAf39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/gICAgIGBgYGBgYKCgoKDg4ODhISEhISEhYWEhYWFhoWGhoaFhoeGiI2Lh4ePmJ2dn6KkqbK5ur3CxMbIyMnJysvNzc7Pz9DR0dLS09PU1dXW19fY2dna2trb29zd3d3e3t7f39/f4ODg4ODg4OHh4OHh4eHh4eHh4eDg4ODg4ODf39/efX5+fn5+fn5+fn5+fn5+fn5+fX19fX19fX19fX19fX19fX5+fn19fn5+fn5/f39/gICAgICAgYGCgoKCg4ODg4SEhISEhISDg4KCgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGCgoODg4ODg4SEhISFhYWGhoaGh4aGhoaHh4eHiIiIiIiIiIqQmJ6enJ2kqq2vs7e5vL/ExsjJysrLy8zMzc7Pz9DQ0dLT09PU1dXW1tfY2NnZ2tvb29zc3d7e3t/f3+Dg4ODg4eHh4eHh4eHi4uLi4uLi4uLi4uLh4eHh4eHg4ODgf4CAgICAgICAgICAgICAgICAf39/f39/f39/f39/f39/f3+Af39/f4CAgICAgICAgYGBgYKCgoODg4ODhISEhYWFhYWFhYWFhYSEhIODg4ODg4ODg4KCgoODgoKCgoKCgoKCgoKCgoKCgoKCg4OEhISFhYWGhoaGhoeHhoeHiIiIiIiIiIiJiYmJioqKioqKipGeqq+xsbO2uLm8v8LFx8jJysrLzMzNzc7Pz9DQ0dHS09PU1dXW1tfX2NnZ2trb3Nzd3d3e3t/f3+Dg4OHh4eHh4uLi4uLi4uLj4+Pj4+Pj4+Pj4+Pj4+Li4uLi4uHhgYGBgYGBgoKCgoKCgoKCgoKCgoGBgYKBgYGBgYGBgYGBgYGBgYGBgYGCgoKCgoKCgoODg4OEhISFhYWFhYWGhoaGhoaGhoaGhoWFhYWFhYWFhYSEhISDhISEhISEhISEhISEhISEhISEhISEhIWFhoaGhoaHh4mNj5GTkpKUkYuKjJKVlJKSkpOWmZubm5ydn6ext7i5vL2/wsTHycrKy8vLzM3Nzs/P0NDQ0dLS09PU1NXV1tfX2NjZ2trb29zc3d7e3t/f3+Dg4eHh4uLi4uLi4+Pj4+Pj4+Pk5OTk5OTk5OTk5OTk5OTk5OPj4+Lig4ODg4OEhISEhISEhISEhISEhISEhISEg4ODg4ODg4ODg4ODg4ODg4OEhISEhISEhISEhYWFhYaGh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4aGh4aGhoWFhoaGhoWFhYWFhoaFhYWFhYWFhoaGhoeHiIiIiIqPmJ+lqKmrq6utqqSipKquraurrK2vsrS1tbW2uLy/wcHBwsTGyMrLzMzMzc3Ozs/Q0NHR0tLS09PU1NXW1tbX2NnZ2dra29vc3d3e3t/f4ODg4eHi4uLi4+Pj4+Pj5OTk5OTk5OXl5eXl5eXl5ubl5eXl5eXl5OTk5OTjhYWFhYaGhoaGhoaGhoaGhoaGhoWGhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWGhoaGhoaGh4eHh4iIiIiIiIiIiYmJiYmJiYmIiIiJiIiIiIiIiIiIh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eIiIiJiYqMkpynsLa8v7/AwcLCv7y7vL/BwsPExcXFxMTFxsbGxsbHx8jIycrLzMzNzs7Pz8/Q0NHS0tPT09TU1dXW1tfX2NjZ2dra29vc3N3d3t/f3+Dg4eHi4uLj4+Pj5OTk5OTk5OXl5eXl5eXl5ubm5ubm5+fm5ubm5ubm5uXl5eTkh4eHiIiIiIiIiIiIiIiIiIiIh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eIiIiIiIiIiYmKiYqKioqKioqKioqKioqKioqKioqKioqKiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJioqLjI6Zp7O7v8DBwcLDxMXFxsbGxsfHx8jHx8fHx8jIyMnJysrKy8vMzM3Ozs/P0NDR0dHS0tPU1NTV1dbW19fX2NjZ2dna29vc3Nzd3d7e3+Dg4OHi4uLj4+Tk5OTl5eXl5eXl5ebm5ubm5ubm5+fn5+fo6Ojn5+fn5+fn5+bm5uXliYmKioqKioqKioqKioqKioqKioqJioqKiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYqKioqKi4uLi4uMjIyMjIyMjIyMjIyMjIyMjIyMjIyMi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4yMjI6Tn6m1vsDBwsPExcXGx8fIyMjIycnJysrKysrLy8vMzMzNzc7Ozs/P0NDQ0dHS0tLT09TU1dbW1tfX2NjY2dnZ2trb29vc3N3d3d7e3+Dg4OHh4uLj4+Tk5OXl5ebm5ubm5ubm5ufn5+fn5+jo6Ojo6enp6eno6Ojp6Ojo6Ojn5+fmi4uLjIyNjYyMjIyMjIyMjIyMjIuLi4uLi4uLi4qKiouKioqKioqKioqKioqKi4uLi4uMjIyMjIyMjI2NjY2Njo6Ojo6Ojo6Ojo6Ojo6NjY2NjY2NjIyNjIyMjIyMjI2NjIyMjI2NjY2NjY6OkpyotbzAwcPExcXGx8jIycrKysrLy8vLzMzMzM3Nzc7Oz8/Pz9DQ0NHR0tLT09PU1NTV1dbW19fX2NjZ2dna2tvb29zc3N3d3t7e39/g4OHh4eLj4+Pk5OXl5ebm5ufn5+fn5+fn6Ojo6Ojo6Ojp6enp6erq6urq6urp6enp6eno6OjnjI2NjY6Ojo6Ojo6Ojo6Ojo2NjY2NjY2NjY2MjIyMjIyMjIyMjIyMjIyMjIyMjIyMjI2NjY6Ojo6Ojo6Pj4+Pj4+QkJCQkJCQkJCQkJCQj4+Pj46Ojo6Ojo6Ojo6Oj4+Pj4+Oj4+Pj4+PkJOZpLG8wMHDxMXGx8jJycrLzMzMzc3Nzc3Ozs7Oz8/Pz9DQ0NHR0dLS0tPT1NTV1dXV1tbX19jY2NnZ2dra29vb3Nzd3d3d3t7f3+Dg4OHh4eLi4uPj5OXl5ebm5ufn5+jo6Ojo6Ojo6enp6enp6erq6urq6+vr6+vr6+vr6urq6urp6ejojo6Pj4+Pj5CPj4+Pj4+Pj4+Pj4+Pj4+Ojo6OjY2Ojo6OjY2NjY2NjY2NjY2Njo6Ojo6Oj4+Pj4+QkJCRkZGRkZGRkpGRkZGRkZGRkZGRkZGRkJCQkI+QkJCQkJCQkJCRkJCQkJGRkZKYoKivuL/Cw8TGx8fIycrLy8zNzc7Ozs/Pz8/Q0NDQ0dHR0dHS0tLT09TU1NXV1tbX19fX2NjZ2dnZ2trb29vc3Nzd3d3e3t7f39/g4OHh4eLi4+Pj4+Tk5ebm5ufn5+jo6Ojp6enp6enp6enq6urq6uvr6+vr6+vs7Ozs6+vr6+vr6+rq6unpkJCQkJGRkZGRkZGRkZCQkJGQkJCQkJCQj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+Pj4+PkJCQkZGRkZGSkpKSkpOTk5OTlJOTk5OTk5OTk5OTk5OSkpKSkpGRkpKSkpKVlpWVmJmZm56foaattr3Cw8TFxsfIycrKy8zNzc7Oz9DQ0NDR0dHS0tLS0tPT09PT1NTV1dXW1tfX19jY2NnZ2dra2tvb29zc3d3d3d7e3t/f3+Dg4ODh4eLi4uPj4+Tk5OXl5ubm5+fo6Onp6enp6unq6urq6urr6+vr6+vs7Ozs7Ozs7e3t7Ozs7Ozs7Ovr6urqkpKSkpKSkpKSkpKSkpKSkpKSkZGRkZGRkZGQkJCQkJCQkJCQkJCQkJCQkJCRkZGRkZKSk5OTk5OUlJSVlpWVlZWVlZWVlZWVlZWVlZaWlZSUk5OTlJWUlZeboKKlpaSmqqurr7KztrvBw8TExcbHyMnKy8zNzc7Oz8/Q0dHS0tLS09PU1NTU1NXV1dXV1dbW19fX19jY2dnZ2trb29vb3Nzd3d3e3t7e39/f4ODg4OHh4eLi4uPj4+Tk5OXl5ebm5ufn5+jp6erq6urq6+vr6+vr6+vr7Ozs7Ozt7e3t7e3t7u7t7e3t7e3s7Ozs6+vrlJSUlJSUlJWUlJSUlJSUlJSUk5OTk5OTkpKSkpKSkpKSkpKSkpKSkpKSkpKSk5OTlJSVlZWWmZ6jp6enqamoqKeloqOkpaanpaCfoqShnZ6ipKWnqqysrK6yt7m6uru8vb7AwcLDw8TFxsfHyMnKy8zNzs/P0NDR0dLS09TU1NTV1dbW1tbW1tfX19fX2NjY2NnZ2dna2tvb29zd3d3e3t7e39/f3+Dg4OHh4eHi4uLi4+Pj4+Tk5OXl5ubm5+fn6Ojo6enq6uvr6+vr7Ozs7Ozs7Ozs7e3t7e3u7u7u7u7u7+/u7u7u7u7u7u3t7ezslZWVlZaWlpaWlpaWlZWWlZWVlZWVlZWUlJSUlJOTk5OTk5OUlJSUlJSUlJSUlJSVlZaWmJuiqK2ytra2uLm5uLe1s7S2t7e4trGxtLSxr7C0t7i6vL6+vr29vr6/wMHCwsPExcXGxsfIycrKy8zNzs7P0NDR0tLT09TU1dXV1tbW19fX19fY2NjY2NnZ2dna2tra29vb3Nzd3d3e3t/f39/g4ODg4eHh4eLi4uLj4+Pk5OTk5OTl5ebm5ufn5+jo6enq6urr6+vs7Ozs7e3t7e3t7e3t7e7u7u7u7+/v7+/v8PDv7+/v7+/v7+7u7e3slpeXl5eXl5eXl5eXl5eXl5aWlpaWlpaWlZWVlZWVlZWUlZSVlZWVlZaWlpaWlpaXl5iboqqxt7m5ubq7vLy9vb29vr6+v7+/v8DAv729vsDBwcLCwsLCwsLCw8PExMXFxsbHx8jJycrLy8zNzc7P0NDR0tLT09TU1dXW1tfX19fY2NnZ2dnZ2dnZ2tra29vb3Nzc3N3d3d3e3t7f3+Dg4OHh4eHh4uLi4uPj4+Pk5OTk5eXl5eXl5ufn5+fo6Onp6erq6+vr7Ozs7e3t7e7u7u7u7e7u7u7u7+/v7/Dw8PDw8PDw8PDw8PDw7+/v7u7tmJiYmJmZmZmZmZmYmJiYmJiXl5eXl5eXl5eXl5aXlpaWlpaWlpaWl5eXl5eXmJmcoKOpsbe6uru7vLy9vr6/v7/AwMDAwcHBwsLCw8PDw8PExMTExcXGxsbGx8fHx8jIycnJysrLzMzNzs7P0NHR0tLT09TU1dXW1tfX2NjY2dnZ2dra2tra29vb29vb29zc3d3d3d7e3t7f3+Dg4OHh4eLi4uLj4+Pj4+Pk5OTk5OXl5eXm5ubn5+jo6Ojp6enp6uvr6+vs7O3t7e3t7u7u7u7u7u7v7+/v8PDw8PHx8fHx8fHx8fHx8fHx8PDw7+/umpqampqampqampqampqamZmZmZmZmZmYmJiYmJiYmJiYmJiYmJiYmJiYmZqdoaaqrrG2uru8vL2+vr/AwMHBwsLCw8PDw8TExMTFxcXFxcbGx8fHx8jIycnJysrKysrLy8vMzM3Nzs7P0NDR0tLT09TV1dbW19fX2NjZ2dra2tvb29vb29vc3Nzc3Nzc3d3d3t7e39/f3+Dg4eHh4eLi4uPj4+Pj4+Tk5OTl5eXl5eXm5ubn5+fn6Ojp6enp6urq6+vs7O3t7e7u7u7u7u/v7+/v7+/w8PDw8PHx8fHx8fLy8vLy8vLx8vHx8fHw8O/vm5ucnJycnJycm5ycnJubm5ubm5qampqZmZmZmZmZmZmZmZmZmZqampqbnaOpr7O3ubu8vb6+v8DAwMHCw8PDxMTFxcXGxsbGxsfHx8jIyMjJycnKysrKy8vMzMzMzM3Nzc7Oz8/Q0NHR0tPT1NTV1dbW19fY2NnZ2dra29vb3Nzc3Nzd3d3d3d3d3d7e3t/f3+Dg4ODg4eHi4uLi4uPj5OTk5OTl5eXl5eXm5ubm5ubn5+fn6Ojo6Onp6urr6+vr7Ozt7e7u7u/v7+/v7/Dw8PDw8PDw8PDw8fHy8vLy8vLy8vPz8/Py8vPy8vLx8fDwnZ2dnZ2dnZ2dnZ2dnZ2dnJycnJycnJybm5ubm5ubm5ubmpubm5ubnKCnqrC1uLm6vL6/v8DAwcLCw8PExcXFxsbHx8fHyMjIyMnJycrKysrLy8vLzMzMzc3Ozs7Ozs/P0NDQ0dHS0tPT1NXV1tbX19fY2NnZ2tra29vc3Nzc3d3d3d7e3t7e3t7f39/f3+Dg4OHh4eHi4uLj4+Pj4+Tk5OXl5ubm5ubm5ufn5+fn5+fn6Ojo6enp6erq6+vs7Ozs7e3t7u7v7+/w8PDw8PDw8PDw8PDx8fHx8vLy8vLz8/Pz8/T09PTz8/Tz8/Py8vHxn5+gn5+goKCgoJ+fn5+fn5+enp6enp6dnZ2dnp+fn6ChoaGhoKKlqrC3ubq7vL2+wMHBwsLDxMTFxcbHx8fIyMnJycnKysrLy8vMzMzMzM3Nzc7Ozs/Pz9DQ0NDR0dHS0tPT09TU1dXW19fY2NjZ2dna2tvb29zc3d3d3d3e3t/f39/f3+Dg4ODg4ODg4eHh4eLi4uPj4+Tk5OTl5eXm5ubm5+fn5+fn5+jn5+jo6Ojp6enp6urq6+vr7Ozs7e3t7u7u7+/w8PDw8PDx8PDw8fHx8fHy8vLy8vPz8/T09PT09fX19PT09PT09PTz8/LyoaGhoaGhoaGhoaGhoaGhoaGgoKCgoJ+foKGjpaenqKmqq6usrK6xtrm7u7y9vr/AwsLDxMTFxsbHx8jIycnKysrLy8vLzMzMzc3Ozs7Ozs7Pz9DQ0NHR0dHS0tLS0tPT1NTV1dbW19fY2NnZ2dra29vb29zc3d3d3d7e39/f4ODg4ODg4OHh4eHh4eLi4uLi4+Pj4+Tk5OXl5eXm5ubn5+fn6Ojo6Ojo6Ojo6Onp6enp6erq6uvr6+zs7e3t7u7u7+/w8PDw8fHx8fLy8vLy8vLy8vLy8/Pz8/T09PX19fX19fb19fX19fX19fX09PPzoqKio6Ojo6Ojo6Ojo6Ojo6Ojo6OjoqOlp6mrra6vsLGys7S2t7m6u7y9vr/AwMHCxMTFxsbHyMjJycrKy8vMzMzMzc3Nzs7Ozs/Pz8/Q0NDR0dLS0tLT09PU1NTU1NXV1tbX19jY2dna2trb29vc3Nzc3d3d3t7f39/g4ODg4eHh4eHh4uLi4uLj4+Pj4+Tk5OTk5eXl5ubm5ubn5+jo6Ojo6enp6enp6enp6urq6urq6uvr6+zs7e3t7e7u7+/w8PDw8fHy8vLy8vLz8/Pz8/Pz8/Pz8/T09PX19fX29vb29/f39/f39vb29vb19fT0pKSkpKWlpaWlpaWlpaWlpaWlpaamp6msr7CwsbGysrO0tbe5ury9vr6/wMHCw8PExcbHx8jJysrLy8vMzc3Nzc7Oz8/Pz9DQ0NDR0dHS0tLT09PT1NTU1dXV1tbW1tfX19jZ2dna2tvb29zc3d3d3d7e3t/f3+Dg4OHh4eLi4uLi4uLi4+Pj5OTk5OTk5OXl5ebm5ubn5+fn6Ojo6enp6enq6urq6urq6uvr6+vr6+vs7Ozs7e3t7e7u7+/v8PDw8fHx8vLz8/Pz8/Pz8/Pz8/T09PT09fX19fX29vb29vf39/j4+Pj49/f39/f29vX1paampqanp6enp6enp6ioqKioqamqrK6xsrKys7S1tre4ubq8vb6/wMDBwsPExMXGx8jIycrKy8zMzc3Nzs/Pz8/Q0NDQ0dHS0tLS09PT1NTU1NTV1dbW1tfX19jY2NjY2dna29vb29zc3d3e3t7f39/f4ODg4eHh4uLi4uPj4+Pj5OTk5OTl5eXl5eXl5ubm5ubn5+fo6Ojo6enp6urq6urr6+vr6+vr6+zs7Ozs7Ozt7e3t7u7u7u/v7/Dw8PHx8vLy8/Pz8/P09PT09PT09PX19fX19vb29vb39/f39/j4+Pj4+Pn4+Pj4+Pj39/b2p6enqKipqampqampqqqqqqusrK2usLGztLS1tre4ubq7vL2+v8DBwsLDxMXFxsfIyMnKy8vMzc3Ozs/Pz9DQ0NHR0dLS0tPT09PU1NTV1dbW1tbW19fX2NjY2dnZ2dra2tvb3Nzc3d3d3t7f39/g4ODh4eHh4uLi4+Pj5OTk5OTk5eXl5eXm5ubm5ubm5+fn5+jo6Onp6enq6urq6+vr6+vs7Ozs7Ozs7Ozt7e3t7e3u7u7u7+/v7/Dw8fHx8vLy8/Pz8/T09PT09PX19fX19fb29vb29vb39/f3+Pj4+Pn5+fn5+fn5+fn5+fn4+Pf3qKmpqaqqqqurq6urrKytra6vsLGys7S1tre3uLm6u7y9vr/AwcLCw8TFxsbHyMnJysvMzM3Nzs/P0NDQ0dHR0tLS09PT1NTU1NXV1dbW19fX19jY2NjZ2dnZ2trb29vb3Nzd3d3e3t7f39/g4OHh4uLi4uPj4+Tk5OTk5OXl5eXm5ubm5ufn5+fo6Ojo6Ojo6Onp6erq6urr6+vr7Ozs7Ozt7e3t7e3t7e3u7u7u7+/v7+/w8PDw8fHx8vLy8/Pz8/T09PX19fX19fb29vb29vf39/f39/f3+Pj4+fn5+fn6+vr6+vr6+vr6+vr5+fj3qqurrKysra2tra6ur6+wsLGys7S1tre4ubq6u7y9vr/AwMHCw8PExcbHyMnJysvLzM3Nzs/P0NDR0dHS0tPT09TU1NTV1dbW1tfX19jY2dnZ2dnZ2trb29vb29zc3d3d3t7e39/f4ODh4eHi4uLj4+Pk5OTl5eXl5ubm5ubn5+fn6Ojo6Ojp6enp6enq6urq6urr6+vs7Ozs7e3t7e3t7u7u7u7u7u/v7+/v7+/v8PDw8PDx8fHy8vLz8/Pz9PT09fX19vb29vb29vb39/f4+Pj4+Pj5+fn5+fn6+vr6+/v7+/v8/Pz7+/v7+/v6+vn5rKytra6urq6ur7CwsbKys7O0tba3uLm6u7y8vb6/wMHBwsPExMXGxsfJycrLy8zNzc7P0NDQ0dHS0tPT1NTU1NTV1dbW19fX19jY2dnZ2tra2tvb29zc3Nzd3d3e3t7f39/g4ODh4eHi4uLj4+Tk5OXl5ebm5ubn5+fn6Ojo6Ojo6Onp6enq6urq6+vr6+vr7Ozs7O3t7e3t7e3u7u7u7+/v7+/v7+/w8PDw8PDx8fHy8vLy8/Pz8/P09PT09fX29vb29vb39/f39/f3+Pj5+fn5+fn5+vr6+vr6+vv7/Pz8/Pz9/Pz8/Pz8/Pz7+/r5rq6ur6+wsLCwsbGys7O0tLW2t7i4ubq8vL2+v8DBwsLDxMXGxsfHyMnKy8vMzc3Oz8/Q0dHR0tLT1NTU1dXV1dbW1tfX19jY2NnZ2tra29vb29zc3N3d3d7e3t/f39/g4OHh4eHi4uLj4+Pk5OXl5ubm5ufn5+jo6Ojo6enp6erq6urq6uvr6+vr7Ozs7Ozt7e3t7u7u7u7u7u7v7+/w8PDw8PDw8PDw8PHx8fHy8vPz8/Pz9PT09PX19fX19vb29vf39/j4+Pj4+Pn5+fn6+vr6+vr6+vr6+/v7+/v8/Pz8/f39/f39/f39/fz7+/r6r7CwsLGxsbGys7OztLW1tre4ubq6u7y9vr/AwMHCw8TExcbHx8jJycrLzM3Nzs/P0NHR0tLT09TU1dXV1tbW1tfX2NjY2NnZ2trb29vb29zc3d3d3t7e39/f3+Dg4ODh4eLi4uPj4+Pk5OTl5eXm5ufn5+jo6enp6enp6urq6uvr6+vr6+vs7Ozs7e3t7e7u7u7u7u/v7+/v7/Dw8PDw8PDw8fHx8fHx8fLy8/Pz8/Pz9PT09PX19fb29vb39/f39/f4+Pn5+fn5+vr6+vr7+/v7+/v7+/v7+/z8/Pz8/f39/f3+/v7+/v39/f38/Pv6sbGxsbKys7OztLW1tba3uLm6uru8vb6/wMHCwsPExcXGx8jIycrLy8zNzs7Pz9DR0dLS09TU1NXV1dbW19fY2NjZ2dnZ2trb29vc3Nzc3d3d3t7e39/f4ODg4OHh4eLi4+Pj4+Tk5OTl5ebm5ubn6Ojo6enp6erq6urr6+vr7Ozs7Ozs7O3t7e3u7u7u7u/v7+/v7/Dw8PDw8fHx8fHx8fHx8vLy8vLy8/Pz8/T09PT19fX19vb29vf39/f4+Pj4+Pn5+fr6+vr6+vv7+/v7+/z8/Pz8/Pz8/Pz9/f39/f7+/v7///////7+/v39/fz7srKys7OztLS1tba3t7i5ubu7vL2+v8DBwcLDxMTGxsfHyMnKysvMzc3Oz9DQ0NHS0tPT1NTV1dbW1tfX2NjZ2dna2trb29zc3Nzd3d3e3t7f39/f4ODg4eHh4eLi4uPj5OTk5OXl5eXm5ufn5+jo6enp6urq6uvr6+vs7Ozs7e3t7e3t7e7u7u7u7+/v7/Dw8PDw8PHx8fHx8fLy8vLy8vLy8/Pz8/Pz9PT09PT19fX29vb29/f39/f4+Pj4+Pj5+fr6+vr6+vr7+/v8/Pz8/Pz8/f39/f39/f39/f7+/v/////////////+/v79/fz8srOztLS0tba2t7e4uLm6u7y9vb6/wMHCwsPExcbHx8jIycrLy8zNzs/Q0NHR0dLT09TU1dXV1tfX19jY2dnZ2trb29vc3Nzc3N3e3t/f39/f4ODg4eHh4uLi4uLj4+Tk5eXl5ebm5ufn5+jo6Ojp6enq6+vr6+vs7Ozs7e3t7u7u7u7u7u/v7+/v7/Dw8PDx8fHx8fLy8vLy8vLy8/Pz8/Pz9PT09PT09PT09fX29vb29/f39/f4+Pj4+Pn5+fn5+vr6+/v7+/v7+/z8/Pz9/f39/f39/f39/f3+/v////////////////////79/f38tLS0tbW2tre3uLm5uru7vL2+vr/AwcLDxMTFxsfIyMnKy8vMzc7Oz9DR0dLS09PU1dXV1tbX19jY2NjZ2dra2tvc3Nzc3d3d3d7f39/f4ODg4OHh4eLi4+Pj4+Pj5OXl5eXl5ufn5+fo6Ojp6enp6err6+zs7Ozs7e3t7u7u7u7u7+/v7/Dw8PDw8PHx8fLy8vLy8vLy8vLy8/P09PT09PT09fX19PX19fX19vb39/f39/j4+Pj4+fn5+fn5+fr6+/v7+/v7+/z8/Pz9/f39/f3+/v7+/v7+/v7+///////////////////////+/f38tbW1tra3t7i4ubq7u7y8vb6/v8HBwsPExcXGx8jJycrLzMzNzs/Q0NHS0tPT1NTV1tbW19fY2NnZ2dra2tra29zc3d3d3d3e3t/f4ODg4OHh4eLi4uPj4+Pk5OTk5eXm5ubm5+fo6Ojp6enp6urq6+vs7Ozs7O3t7e7u7+/v7+/v7/Dw8PDw8PHx8fLy8vLy8/Pz8/Pz8/Pz9PT09PX09PX19fX19fX19vb29vf39/f4+Pj5+fn5+fn6+vr6+vr7+/z8/Pz8/Pz8/f39/f7+/v7////+/v7+/v/////////////////////////+/v39tba2tre3uLm5urq7vL29vr/AwcLCw8TFxsbHyMnKy8vMzM3Oz9DQ0dLS09PU1dXW1tbX2NjY2dna2tra29vb29zc3d3d3d7e39/g4ODg4eHh4uLj4+Pj5OTk5eXl5ebm5ufn6Ojp6enp6enq6urq6+zs7Ozt7e3u7u/v7/Dw8PDw8PDw8PHx8fHx8vLy8vPz8/Pz8/T09PT09PT09PX19fX19fX19fb29vb29/f39/j4+Pj5+fn5+vr6+/v7+/v7/Pz8/P39/f39/f39/f7////////////////////////////////////////+/v39tra2t7i4ubm6uru7vb2+v8DAwcLDw8TFxsfHyMnLy8zMzc3Oz9DR0dLT1NTV1dbW1tfX2NjZ2dna2trb29vb3Nzd3d3d3d3e39/g4ODg4eHi4uLj4+Pk5OTl5eXl5ubm5+fn6Onp6enp6enq6urr6+zs7O3t7e3u7+/v8PDw8PDw8PHx8fHx8fHx8vLy8vPz8/Pz9PT09PT09PT19fX19fX19fX19fX29vb29/f39/j4+Pj5+fn6+vr6+/v7+/v7+/z8/f39/f39/f3+/v/////////////////////////////////////////+/f39"],portrait:[119,249,"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAQEBAgIDBQQCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQICAgQEBAUGCQkGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQIEBAQDBQcHBwgLDgwLAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMEAwMEBAYJCQgICQoMDA0RFBMRAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAAAAAAAAAAAAAAAAAIECA4QDg8PDQ4PDw4ODw4RExUYGhkXAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQMCAQEBAQIDBAUFAwQGBwwPExscGhkZGBcXFhYVFRUXGhscHBoZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQIBAQICAQAAAAAAAAAAAAACBQUEBggIBgYHCAkJCw0NDA0PERYbHyMkIyMiIiMlJSUlJiUlJSQjIRwaAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgIDBAUEBAUFBAICAgICAQEBBAcJDA4NEBEREBAQERQTFRYXFxgaHB4jJycoKissLjE1Njc4Nzc3NTQzMi4sAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECAwMEBgcGBwkKCQgHBwcGBgcHCQ4RExQVFRYVFhYWFxkZHSAhISAhISMnKy4vMDAyNTc5Ojo6Ojs7Ozw8Ozs6AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICBAQECAsKCgwPEA8ODw8ODxAPERUXFxgaGhoaGxobHyUqMDM0NDMyMjM1Nzo7Ozs7Ozo6Ojs7Ozs8PT09PT08AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAAAAgMDAgQGBgYIDA8RExYZGRkZGRkYGRobGx0cHBweHx8gHx8pMzo/QkNEQ0RERERFRUVGRUVEQ0I/Pz4+PT09Pj4+Pj4+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAABAQIDAwQEAwICBQYIBwgLCwgLERMYGx4gICAgICAgHyAhISIhICAgIiIlKS44P0JCQ0RFRUVFRUVFRkZGRkZGRkZERENCQUBAPz8/Pz8/AAAAAQEBAQAAAQEBAAAAAAAAAAAAAQEBAQEBAgEAAAABAQICAwUEAwEEBgcJCQkKCQgJCgwNDQ4QEBATGBsfISMkJCQkJSYmJSUmJSUlJCQkJCcxOD1CQ0NDREVGRkZHRkZGRkdHR0dHR0dHR0dGRUREQ0JCQUBAAgIDBQYGBQQEBAQDAQABAQAAAAIFCQsJBwgKCgkJCgkJCgoKCw0MCwoNDg8PEBAQEREREhMUFBUWGRwfIiQmJycoKSkpKSkpKSoqKikpKCkrLzdBQ0RFRUVFRUZGR0dHR0dHR0hHR0dISEhISElJSUlISEhHR0VFCQkKCgsMCwoJCAgJCAYFAwIBAgULDxEQDxARERARERAQERERERIREBESExMUFBQUFBUWFxgYGRocICQlJygpKSorKyssLCwsLCwsLCwrKy40PEFFRUZGRkdGRkdHSEhISEhISElJSUlJSUlJSUpKSkpKSkpKSklIEBAQEBAQEA8ODQ0ODQwLCAYFBggPExQWFxcXGBcXFxUVFxYWFhYWFhYXFxcXFxgYGBkaGxwcHR8jJScpKiorKywtLS0uLy8xNDU1NTU0Njo/REVGRkdHR0hHR0hISEhISEhJSUpKSkpKSkpKSkpKSkpLS0tLS0pJFRYWFhYWFRUVFBQTEhIRDgwMCwwTFxkcHBscHh4eHR0cHBwcHBwcHBwcHBwcHB0eHx8gISEiIyYnKCkqKissLC0uLzAyODw/QkNDQ0JDREVGR0dHR0dISEhISEhJSUlJSUpKSktKSktKSkpKSktKS0tLS0tLS0pKGBkaGhoZGBkZGRgYFxcVExAQEhccHiAgHx8fICEhISEhIB8fICAfHx8fHx8gICEiIyMjJCUmJygpKSkqKywtLi8wMjU5QERGRkZGRkZGRkdHR0hISEhISEhJSUpKSkpKSkpKS0pKSktLS0pLS0tLS0tLS0tLS0tKHh4dHR0cHBwdHRwcHBwaGRoeIiYpKiopJyYlJCMjIyMkIyMjIyMjIyMjIyMjJCQlJicnKCgpKSkqKyssLC0uLzA0OD1CRUZGRkZHR0dHR0hISEhJSUlJSUlKSktLS0tLS0tLS0tLS0xLS0tLTExLS0xMTEtMS0tLJSMhIiEhICEhISEhISAgIigsMDIyMzMxLy4sKyknJiYmJiYmJiYmJiUlJSUmJygoKSoqKisrKyssLS0uLi8wMTQ8QURGRkdHR0dHR0hISElJSUlKSkpKSkpKS0tLS0tLS0tLS0tLTExNTU1MTU1MTU5OTUxLS0tMLy4rKiknJiYnJycnJyosMDM0NTU0NDU1NDMzMjEwLiwrKikpKSkpKCgoKCgpKiorKywsLC0tLS4uLi8wMTIzOD9GR0dHSEhISUlJSUlKSkpKSkpLS0pKSktKSkpKS0tLS0tLTE1NTU5OT09OTk5OT09PT05NTExMNTUzMjAvLi4uLi0tLjEzNDU1NTU1NTU1NTU1NTQ0MzIxMC4uLSwsKyoqKysrKyssLS0tLi4uLy8vMDEyNDc8QUVHSEhJSUlJSkpKSkpLS0tLS0tLS0tLS0tLSktLS0tLS0xNTk5OT09PT09OT09PT09PT09PTk1NODg3Nzc2NjY1NDQ0NTU2NjY2NzY2NjY2NTU2NjY2NTU1NDQzMzEwLy4tLS0uLi4vLy8vLy8vMDExMjM1OT9ERkdISUlJSkpKS0tLSktLS0tLS0tLTEtLTExMS0xMTU1MTU5PT09PT09PT09PT09PT09PT09PT01NOjo6Ojo6Ojk5ODg4ODg4ODg5OTg5OTk4Nzg4ODg3Nzc3ODg3ODc2NTU1NDQ0NDQ1NTQ0MzM0NDU1Njo+Q0dISElKSkpKSktLS0tLS0tLS0tLS0tMTU1NTU5NTk5OT09OTk9PT09PT09PT09PT09PT09PT09PT05NPDw9PDw8Ozs6OTk5OTk5OTk5OTk5OTk5OTk5OTk5OTk4OTk4OTk4ODg4ODg4ODg4ODg4Nzc3ODg6PUJFSElJSUpLS0tLS0tMTExMTExMTExMTExOTk5OTk5OT09PT09PT09PT09PT09PT09PT09PT09PT09PT05NPj4/Pj49PT08Ozs7Ozo6OTo6Ojo7Ojo6Ojo6Ojo6Ojk5Ojk6Ozs6OTo6Ojo6Ojo6Ojo6OTo6PD5BREhJSkpKS0tLS0tLTExMTU1NTU1NTU1NTU5PT09PT09PT09PT09PT05OT09PT09PT1BQUFBQUFBQUFBQUE5OPz8/Pz8+Pj4+PT09PTw8PD09PD0+PT09PTw8Ozs8PDw8PDw8PT49PDw8PDw8PT09PDw8PT9BQ0ZISUpKS0tLTExNTE1NTU1NTk5OTk5OTk5OT09PT09PT09PT09PT09PT09PT09PT09QUVFRUVFRUVFRUVFRUVBPQEBAQEBAPz8/Pz4+Pj09Pj4+Pj4/Pz8/Pj4+PT09Pj4+Pj4+Pz8/Pj4+Pj4/Pz8/Pz9AQkRFRkhJSktLTExMTU1OTk5OTk5OTk5OTk5OTk5PT09PT09PT1BQT09PT09PT09PUFBQUFBRUlJSUlJSUlJSUlJSUlFQQUFCQUFBQUBBQUBAPz8/Pz8/QEBAQEBAPz8/Pz8/Pz8/Pz9AQEBAQEBAQEBAQEBBQUJDREZHR0lKS0tMTU1OTk5PT05OTk5OT05PT09PT09PUFBQT09PT1BQUE9QUFBQUFBQUVFSUVJTU1NTU1NTUlJTUlNSUlFRQ0JCQkJCQkJCQkJCQUJBQUFBQkFBQkJBQUBAQUFBQUFBQUFBQkJCQkJCQkJCQkJDQ0RFRkdISUtNT09PUFBQUFBQUFBQUFBQUFBQUVFQUFBRUlJSUVFQUFFRUVBRUlJRUVFRUlJSUlJTU1NTVFRTU1NTU1NTUlJSRERERERERENDQkJCQ0NCQkJCQkJCQ0NCQkFBQkJBQkJCQkJDQ0NDQ0NEQ0RERERERUVGR0hJS09TVVVVVVVWV1ZUU1JRUlJSUlJSU1JSUlJSU1NTUlJRUVJSUlFSUlJSUlJSUlJTU1NTVFRUVFRUVFRUVVRUU1NTRUZGRUZGRkVFRUVERERERERDRERERERERERDQ0NDQ0NERERFRUVFRUVFRUZGRkZHSEhJS01QUlZZWlpaWlpcXVxaWVhWVVRUVFVUVFNTU1NTUlNTU1JSUlJSUlJSUlJSUlJTU1NTVFVVVVVWVVVVVVVVVlZWVlRUR0dGRkZHRkdGRkZGRkZGRkVFRkZHR0ZHR0hIR0ZGRkZGRkZGRkZHR0hISEhISUpNUFJTVVdZWltcXF1dXl5fX19fX19eXV1cW1pXVVRVVVRUVFRUVFNTU1NTU1NTU1NTU1RVVVVVVlZWVlZXV1dXV1ZWVldXV1ZVSEhHR0hISEhIR0dHR0dHR0dHSEhJSUhISUpKSUlJSElIR0dHSEhISElJSktMTlBTVlhZWltbW1tbXF5eXl5fX19gYGBhYWJiYF9dW1lYVlZWVVVVVVVUVFRUVFRUVFRVVVZWVlZWVlZWVlZXV1dXV1dXV1hYWFdXSUlJSUlJSkpKSUlJSUlJSUpKSkpLTEtLS0xMS0tKSktKSklJSkpKS0xMTlBTVFZYWVlaWltbW1tcXV9fX19fX19gYWJiYmJiYmJiYV9eXFtaWFdXVlZWVlZWVlZWVlZWV1dXV1ZWVldXV1dYWFhYWFlZWVlZWVhYS0pKSkpKSkpKSkpKSktLS0xMTExNTk1QUVFPTU1MTE1MTExMTE1NTk9QU1ZYWVpaWltbW1tbXFxdX19fX19fX2BhYmJjY2NiYmNjY2NjY2FfXlxaWVhXV1dXV1dXV1dXV1dXV1dXV1hYWFlZWlpaWlpaW1taWllZTUxMTEtMTExMTExNTU1OTk9QUFFYXWBlZ2dkYF5bVFBPT09PT1FSVFVXWFlZWlpbW1xcXF1dXV1eX19fX19gYGFiYmJjY2NjY2NjY2NkZWRlZWRiYWBfXlxbWllZWVlZWVlZWVlZWVpaW1tbW1tbW1tcXFxcXFtbTU1OTk1NTk5OTk9PT09PUFFTWV9nbG9ycnJyb21rZFxUUVFSUlRVV1hZWVpaWlpaW1xdXl5eXl5eX2BfX2BgYWFiYmNjY2NjY2RkZGRlZWVmZmVlZWRkY2JgXlxbW1paWlpaWlpaW1tcXFxcXFxcXFxdXV1dXV1dTU5PT1BQUE9QUFBRUVFRUlZdZm5ycnNzc3Nzc3NzcmpgWVZVVVdYWVpbW1tbW1tbXF1eXl5eXl5eX2BgYWFhYWFiYmNjY2RkZGRlZWVlZmZmZmZmZmVlZWVkYmFfXl1cXFxcW1xcXF1dXV1dXV1dXl5eX19fX19fUVFRUVJSUlJSUlJTVVtfYWducnNzc3NzdHR0dHR0dHNxbmlnZ2loZmNgX15eXl5eX19fX19fX2BgYWJiYmJiYmJiY2NkZGVlZWVmZmZmZmZmZmZmZmZmZmZmZWVlZGJhYWBgYF9fXl5fX19fX2BgYGBhYWJiYmFhU1NTU1NUVFRUVFVXXmhsb3Jzc3N0dHR0dHR0dHV1dXR0dXRzc3V0cW5raWRgYGBgYGBgYGBhYWFiYmJiYmJiYmJjY2RkZWZmZmZmZmZmZmZmZmZmZmZlZmZmZmZmZmVlZGNjYmJhYWFhYWFhYWFhYWJiY2RlZGNjVVVWVVVWWFdWVllganJzc3N0dHR1dXR0dXV0dXV1dXV1dXV1dXV1dXZ1cm1nZGRkYmJiYmJiYmJiYmNjY2NjY2NjZGVlZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmZmVlZWVkZGNjY2JiYmNjY2RkZmdnZmVkXmBkZmdnaGdmZ2pvc3N0dHR1dXV1dXV1dXZ2dnZ2dXV1dnZ2dnZ3d3d3d3d0cXFvamZlZmZkZGVkZGRkZGVlZGRlZWZmZmZmZmZmZmZmZmZnaGdnZ2dnZ2dnZ2dmZmdnZ2dmZ2dmZ2dmZmZmZmZmZ2hoaWlpamloamxwc3Nzc3Nyc3R1dHR0dHV1dXV1dnV1dnd3dnZ2dXZ2d3d4d3d4eHh4eHh4eHd2c29ub25qZ2ZmZmZmZmZlZWVlZmZmZmZmZ2ZnZ2dnZ2doaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaWlpampra2trbGtqc3N0dHV1dXV0dHR1dXR0dXV2dXV2dnZ3d3d4d3d3dnd4eHh4eHh4eHh4eHh4eHh4eHd2d3VxbmtpaGhnZ2dmZmZnZ2dnZ2dnaGdoaGhoaGhoaWlpaWlpaWlpaWlpaWlpaWlpaWhpaWlqampra2tsbW1tbm1tbm5tdHR1dXV1dXV1dXV1dXV1dXZ3d3d3d3h4eHh4eHh4eHh4eHh4eHh4eHl5eHh5eXl4eHh5eXh4eHZzcG1samppaGlpaWhoaWlpaWlpaWlpaWlpaWlpaWlpaWppaWlqamppaWpqaWpqamtsbG1tbm9vcXBwcXFxcXBvdXV1dXV1dnZ2dnZ2dnZ2dnd3eHd3eHh4eHh4eHh5eHh4eXl5eXh5eXl5eXl5enl5eXl6enp6enl5d3V0c3JvbGtqampqaWlpaWlpaWlpaWlpampqampqampra2tra2tra2tra2tsbGxtbm5vcHFyc3JycnJyc3FvdXV1dnZ2d3d3d3d3d3h3d3h4eHh3eHh4eHh4eHh4eHh4eXl5eXl5enp6enp6e3t6enp7e3t7e3p6e3t7e3l2dHFubWxsa2tra2pqampqamtrbGxra2xsbGxsbGxsbGxsbG1tbW1tbm5vb3BxcnNzdHRzdHR0fIF9dXV1dnd4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eXl5eXp6e3t7e3t7e3t7e3t8fHt7e3t7e3t7e3t7e3l3dHJxcG9vbm1sbGxsbG1tbW1tbW1tbW1tbG1tbW1tbm5vb29wcXFycnN0dXV2d3d2d3mEnrGvdnV2d3h4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHl5eXp6enp6e3t7e3t7fHt7e3t8fHt7fHx7e3t7e3t7e3t6eXd2dXV0c3Fvbm5tbW1tbm5ubW1tbW1ubm5ub29vb3BxcXFycnNzdHV3d3h8h4aCg4meucbGdnZ3eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh5eXl6enp6enp6e3t7e3t7fHx7e3t7fHx8fHt8fHx8fHx8fHt7e3t7enl5eHV0c3FxcG9ub29vb29vb29vb29wcXFxcXJyc3NzdHR1dneEkpWYpqaioKW2x8nKd3d3eHh3eHh4eHh4eHh4eHh4eHh4eHh4eHh4eXl6enp6enp7enp6e3t7e3t7e3t7e3t7e3x8fHt8fH19fXx8fHx8e3t7e3t7enl5eHd3dnVzcnJxcXFxcXFxcXFyc3Nzc3R1dXV1dnd4eYWovL+9wMHBurvEy83NeHh4eHh4eHh4eHh4eHh4eHh4eHh4eHl5eXl5eXl6eXp6ent7e3p6e3t7e3t7e3t7e3t7e3x8fHx8fX19fX19fHx8fHx7fHx8e3p6eXl5eHh3dnV0c3NycnJzc3N0dXV1dXZ2dnZ3eHl+hpu7w8TDwsLCvsLKzs/PeHh4eHh4eHh5eXl5eHh4eXh4eHh4eXl5eXl5eXp6enp6e3t7e3t7e3t7e3t7e3t7e3t7e3x9fX19fX19fX19fX18fHx8e3x8e3t7enp5eXl5eHh3d3Z1dXV1dXV1dnd2d3d4eHh5en6UpLHBw8TCwsTHyMzP0NHReXh4eHh4eXl5eXl5eHh4eXl5eXl5enp6enp6enp6enp6e3t7e3t7fHx7e3t8e3t7e3t7e319fn5+fn5+fn5+fn19fX59fHx8fHt7e3t7enp6eXl6eXh3d3d3d3Z3eHl5eYOLh317fIetvb/DxMXExcnN0NHS0tPTeXl5eXp5enp6enl5eXl5enp6enp6enp6enp6e3t7e3t7e3p7e3t7e3t7e3t8fHx8fHx8fH1+f39+fn5/f39/f35+fn9+fn59fHx8fHx7e3t7e3t7e3p6enl5eXp6e3x9iqewqp2Xk5e0w8XFx8rMztHT09PU1NXVeXl6enp6enp6enp6enp6e3p6e3p6ent7e3p7e3t7e3t7e3t7e3t7e3x8fHx9fX19fX19fX5+fn9+fn5/f39/fn5+f39/fn5+fX1+fn18fHx8fHx8fHx7e3x8e3x9fYKQqL2+uraxqKK4ycvKzM/R09TV1dXV1tbWeXp7e3t7enp6e3t7e3t7e3p6e3t6e3t7e3t7e3t7e3t8fHx7e3t8fH1+fn59fn5+fn5+fn5+fn9/f39/f39/f35/f39/fn5+fn5+fn59fX19fX19fX19fX5/fn5/gZGrvsXCurq/urbEzs/R0tPU1dbW1tfX19jYe3t7e3t7e3t7e3t7e3t7e3t7e3t7fHt7e3t7e3t8fHx9fX18fX19fX5+fn5+fn5/f39+fn5+fn9/f39/f3+AgH9/f39/gICAf39/f39/fn5/f39/f39/gICAgYKGkqi9xMnHvb7Hy83R09TV1tbX19jY2dnZ2dnZfHx7e3x7fHx8e3t8fHx8fHx8e3t8fX19fX19fH19fX19fn5+fn5+fn5/fn5/f35/f39/f35+f39/f4CAgICAgYCAgICAgYGBgYCAgICAgICBgYGBgoKBgYKDhI6dqbTCyMvLx8nO0NPV1dbX19jY2dnZ2tra2trafXx8fX19fXx8fX19fXx8fH19fX1+fn5+fn5+fn5+fn5+fn5+fn5+fn5/f39/f39/gIB/f39/gIB/f4CAgICBgYGBgYGBgYGBgYKCgoKCgoKCg4SDhISDg4SFjaK4vsHIzM3Oz9DS09XW19jY2dna2tvb29vb3NvbfX5+fn5+fn5+fn5+fn19fX5+fn5+fn5+fn5+f39+f39/f35+fn5/f39/f4CAgICAgYGBgIGBgYGBgYGBgYGBgYGBgYGCgoODg4OEhIODhISEhYaGhoaIkZyXnLXFyMzOz9HS09TV1tfY2dna29vc3N3d3d3d3t3dfn5/fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5/f39/f39/f39/f3+AgICAgIGBgYGBgYGBgYGBgoGBgoKCgoKCgoKCgoODhISFhYWGhYWFhYWGhoeIiImQpbivrb/IzM7R0tPU1dbX2NnZ2trb3N3d3t7e3t7f39/ef39/fn5+fn5+fn5+fn5+f35+fn5+f39/f39/f39/f39/f4B/gIGBgYGBgYGBgYGBgoKCgoKCg4OCg4ODg4SEhIOEhISEhYWGh4eHhoaGhoaHiImKioyiu8i/vsfLz9HT1dbW19jZ2trb29zd3d7e39/f39/g4ODff39/f39/f39/f39/gH9/f3+AgICAgIB/f3+AgICBgYCAgYGBgYKCgoGCgoKCgoKDg4SDg4OEhISEhISEhYWEhYWGhoaGh4eIiYmIiIiIjJualJmfo6vAy8fFy8/R1NXX19jZ2drb29zd3t7f3+Dg4OHh4eHh4eHggICAgYGBgICAgICAgIGAgICBgYKBgYGAgIGAgYGBgoKCgoKCgoODg4ODg4OEhISEhISEhISFhYSEhYWFhoaGhoeHh4iIiImKioyMjIuLmrCwrrW6vcTMzszN09XW19jZ2dra29vc3N3e39/g4OHh4uLi4uLi4uLhgoGCgoKCgYGBgYGBgYGCgoGBgoKBgYGBgYKBgYKCgoKCgoODg4SEhISEhISFhYWFhYWFhoaGhoWFhoaHh4eIiIiJiYmKiouLkZ2lm4yVrcDBxszMzc3Q0tPV19jZ2dra29vc3N3d3t7f4ODh4eLi4uPj4+Pj4+PigoKCg4KCgoKCgoKCgoKCgoKBgoKCgYGCgoKCgoKDg4ODhISFhYWFhYaGhYaHh4eHh4iHh4iIiIiIh4iJiYmKi4uLiouMjI6XrbzCtaa0xMvLzM7Q0tPV1tfZ2dra29zc3d3e3t7f3+Dh4eLi4uPj4+Tk5OTk5OTkg4ODg4OCgoKCgoKCgoKCgoKCgoKCgoKCgoKDhIODhISEhYWFhoaHhoeHh4iIiYmIiYmJiIiJiYqJiYmKiouLjIyMjI2NjpSnwMXGw8HHzMzMzdDT1dbY2Nna2tvc3N3d3t7f3+Dg4OHi4uPj4+Tk5OXl5eXl5eXlhISEg4ODg4ODg4ODgoKDg4ODg4ODg4ODg4OEhISEhIWFhoaGh4iIiImJiYmKioqKioqKioqKi4qKiouMjI2NkJeemZKPkJevx8jKzM7Ozs/Q0tTW19jZ2trb3Nzd3d7e3+Dg4eHh4uLj4+Tk5eXl5ebm5ubm5ubmhISEhISEhISEhISEg4ODhIODhISEhISEhISEhIWFhYaHh4eHiImJiYqLi4uLi4+Qi4+TkYyMj5eVjo2Oj4+Qmqq0qpyXoKe4ysvLzM7Pz9LV19jY2drb29zc3d7e3t/g4OHh4uLi4+Pk5OXl5ubm5ufn5+fn5+fnhoWFhYWGhYWFhYWEhISEhISEhISEhIWFhYWFhYaHh4iIiYmJioqKi4yNk6CrrLKzqqyvnpKRnba4saurrrC0u8HEwbu6w8jMz8/P0NHS1NfZ2trb29zd3d3e3t/f4OHh4eLi4+Pk5OXl5ubm5+fn5+fo6Ojn5+fnhoaGhoaGhoaFhYWFhYWFhYWFhYWFhYaGhoaGhoeIiIiJiouLjIyMjpWirbvFx8nKxcTDtq6ttsbJysbGycvNzszLzM7P0NDR0NHS09XW2Nna29vc3d3e3t/f4ODh4eLi4uPk5OTl5ebm5+fn6Ojo6Ojp6enp6Ojoh4eHh4eHh4eHhoaGhoaGhoaGhoaGh4eHh4eIiIiJiYmKi4yNjo6Rna28xcrMzM3Nzs7NysjHyc3NztDQ0dHR0dDQ0NDQ0dLS09TV1tfY2tvc3N3e3t/f4ODh4eHi4uLj4+Tk5eXm5ubn6Ojo6enp6enp6erp6enpiIiIiIiIiIiIiIiHiIiIiIiIiIiIiIiIiIiJiYqKi4uMjI2Oj5qrvcfKy8zNzc7Oz8/P0NDR0NHR0dLS0tPS0tLS0tPT1NXW19fY2drb29zd3t7f4OHh4uLi4uPj5OTl5ebm5ufn5+jp6erq6urq6urq6urq6urqiImJiYiIiIiIiIiIiIiIiIiIiIiIiYmJiYmKiouMjY2Ojo+PkqrAycrLzM3Nzs7Pz9DQ0dHR0tLS0tPT1NTT09TU1dXV1tfY2dnZ2tvc3d3e39/h4eHi4uLj4+Pk5eXm5ufn5+jo6enq6urq6urr6+vr7Ozr6+vqiYmJiYmJiYmJiYmJiYmJiYmKiYmJioqLi4uMjIyNjo+Pj5CVobzIysvMzM3Ozs/Q0dHS0tLS09PT09TU1dXV1dbW1tbX2NjZ2trb3N3e3t7f3+Dh4uLj4+Pk5OTl5ubm5+fn6Onp6erq6uvr6+vs7Ozs7Ozs7Ovqi4qKioqLi4uLi4uLi4uLi4uLi4uLjIyNjY2Njo+PkJCRkp2uv8nKy8vMzc7P0NDR0dLS09PU1NTU1NTV1tbW19fY2NjZ2drb3Nzd3t/f4ODh4eLi4+Pk5OTl5ebm5+fn5+jp6enq6urr7Ozs7Ozt7e3t7e3t7Ozri4uLi4uMjIyMjIyMjIyMjY2MjIyNjY6Ojo+Pj5CRkZGYorTByMrLy8zNzs/Q0dLR0tLT09TV1dXV1dbW19fX2NjZ2dna2tvc3d3e3+Dg4eHi4uLj5OTk5eXm5ufn5+fn6Onp6erq6+vs7O3t7e3t7e3u7u7u7e3sjIyMjY2NjY2NjY2NjY6Ojo6Ojo6Oj4+Qj5CQkJGSkpSjtsXJysvMzM3Oz9DR0tLS09PU1NXV1tbW1tfX19jY2dna2trb29zd3t7f4OHh4eLi4+Pk5OXm5ubm5+fn5+jo6enp6urr7Ozs7e3u7u7u7u7u7u7u7u7tjY6Ojo6Ojo6Ojo+Pj5CQkJCQkJCQkJGSkpKSk5SUl6G2xsnKy8zNzs/Q0dHS09PU1NXV1tbW19fX19jY2Nna2trb29vc3d3e39/g4eHi4uLj5OTk5ebn5+fn5+fo6enp6enq6+vs7Ozt7u7u7u7v7+/v7+/v7+7uj4+Pj4+Pj4+QkJCQkJCRkZGRkpKSkpOTlJSUlZaeq7bCycrLzM7Pz9DR0dLS09TU1dXW1tfX19jY2dnZ2trb29vb3Nzd3d7e39/g4eLi4uPk5OXl5ufn5+fn6Ojp6enp6urr7Ozs7e3u7u7v7+/v8PDw8PDw7+/vj4+PkJCQkZGRkZKRkZGSk5OTk5OTk5OUlZaan6WywMbJysvMzc/P0NDR0tLT1NTV1dbW19fX2NnZ2dra2tvb3Nzc3N3e3t7f4OHh4uLj4+Pk5ebm5+fn6Ojp6enp6enq6uvs7O3t7e7u7u/w8PDx8fHx8fHx8PDvkZGRkpKTk5OTk5OTk5OUl5yal52cnKKinqGuu8DGycrLy8zOzs/Q0dHS0tPU1NXW1tfX19jZ2dna2trb29zc3N3d3t7f3+Dg4eHi4uPj5OTl5ubn5+jp6enq6unp6urr6+zt7e7u7u7u7/Dx8fHx8fHx8fHx8fHwkpKTk5SUlJSUlJSVlZiboKejoqyrqbG2srS+xsjJysvMzM3Oz9DR0dLS09PU1dbW19fX2NnZ2dra29vc3Nzc3d7f39/f4ODh4eLi4+Pk5OXm5ufn6Ojp6erp6erq6+vr7Ozt7e7u7u7v8PHx8fHx8fHx8fHx8vHxk5OVlZWVlZWVlpaZoKqtsbWxsri3trvDw8TFyMnKy8vMzc7P0NHR0tLT09TV1tbX19fY2dnZ2trb29zc3Nzd3t7f39/f4OHh4uLj4+Tk5ebn5+fn6Ojp6erq6urr6+zs7Ozt7u7u7u/w8fHx8fHx8fHx8vLy8vHxlJWdoJuYnaGjpaaqsbu9vr69vr6+wMPFxsfIycrLy8zNzs/Q0dHS09PU1NTW1tfX19jZ2dnZ2tvb29zc3Nzd3t/f39/g4eHi4uPj5OTl5ubn5+fn6Ojp6urq6uvr7Ozs7O3t7u7u7/Dx8fHx8fLy8vLy8/Py8vLymZurs7Kxtrq8vr/AwcDAwMDAwcHDxcfIycrKy8vMzc3Oz9DR0dLT09TU1dbW19fX2NjZ2tra29vc3Nzc3d7e39/f4OHh4eHi4+Tk5OXm5+bn5+jp6enp6urr6+vs7Ozs7O3u7u/v8PHx8fHy8vLy8/P09PT08/Pyqay2vL/BwsLCw8PDw8LCwsLDw8TGx8jJysvLzM3Nzs/P0NHR0tPT1NTV1tbX19fY2NnZ2trb29zc3N3d3t7f39/g4OHh4uLj4+Tk5ebm5+fn6Ojp6enq6uvr6+vs7O3t7e7u7+/w8fHx8fHy8vPz8/T09PT09PPyur3BwsPDw8TExMPDxMTExMXFxsfIycnKy8zMzc7Pz9DR0dHS0tPT1NTV1tbX19jY2dna2tvb3Nzc3d3e3t7f39/g4eHi4uLj5OTl5ubn5+fn6Onp6urq6uvr7Ozs7O3t7e7u7/Dx8fHx8fLy8/P09PT09fX09PPzwsLDxMTFxcbGxcXFxsbGx8jIyMnKysvMzM3Nzs7P0NHR0tLT09PU1dXW1tfX2NnZ2dna29vc3Nzd3d7e3t/f4ODh4uLi4+Pk5OTl5ufn5+jo6enq6urr6+vs7Ozs7e3u7u7u7/Dx8fHy8vPz9PT09PT09PX19PT0w8TExcXGxsbHx8fHyMjIyMnJycrLy8zNzc3Ozs/R0dHS0tPT09TV1dbW1tfY2dnZ2drb29zc3N3d3t7e39/g4eHh4uLj5OTk5OXm5ufn6Onp6urq6+vs7Ozs7Ozt7e7u7u/v8PHx8fLy8/P09PT09PT09fX19fX0xcXGxsbHx8fIyMjIycnJycrKy8vMzM3Nzs7O0NHR0dLS09PT1NXV1tbW19fY2dna2tvb3Nzc3d7e3t7f3+Dh4eLi4uPj5OTk5ebm5+fo6enq6urr6+zs7Ozt7e3t7u7u7+/v8PHx8fLz9PT09PT09PX19vb29vX1xsfHx8jIyMjJycrKysrLy8vLy8zNzs7Ozs7P0dHS0tLT09PU1NbW19fX2NjZ2dna29vc3Nzd3t7e3t7f4OHh4uLj4+Tk5OTl5ubn5+jp6enq6uvr7Ozs7Ozt7e3u7u7v7+/w8fHx8fL09PT09PT09fX29vb29/b2x8fIyMnJycrKy8vMy8vMzMzMzc3Ozs7Pz9DQ0tLS09PT09TV1dbX19fY2dnZ2dna29zc3Nzd3t7e39/g4eHi4uLj5OTk5OXm5+fn5+jp6erq6+vs7Ozs7O3t7u7u7u/v7/Dw8fHx8fL09PT19fX19fb29/f39/b2yMjJycrKy8vLzMzMzMzNzc3Ozs7Ozs/Q0NHR0tPT09PU1NXW1tfX19fZ2dnZ2drb29zc3N3e3t7f4OHh4eHi4uPj5OTk5ebn5+fn6Onp6urr6+zs7Ozt7e3u7u7u7+/v8PDx8fHx8vP09PT19fb29vb29vf39/f2ycnKysvLzMzMzM3Nzc7Ozs7Ozs7Pz9DR0dLS09PT09TV1tbX19fX2NjZ2dra29vb3Nzd3d7e3t7g4eHh4uLi4+Pk5OXm5ufn5+jo6enq6uvr6+zs7O3u7u7u7u7v7+/w8PHx8fHy8/T09PX29vb29vf39/f39/f2ysrLy8vLzMzNzc7Ozs7Ozs7Oz8/Q0NHR0tLT09PU1NXW1tbX19fY2NnZ2trb29zc3N3d3t7e3t/g4eHi4uLj4+Tk5OXn5+fn5+jp6erq6+vs7Ozt7e3u7u7u7u/v7/Dw8PHx8fLz9PT09fX29vb29/f39/f39/f3ysvMy8vMzc3Nzs7Ozs7Ozs/P0NDQ0dHS0tPT09TU1dbW1tbX19jZ2dna2tvb29zc3d7e3t7f3+Dh4eHi4uPk5OTk5ebn5+fn6Ojp6erq6+zs7Ozt7u7u7u7u7+/v8PDw8fHx8fLz9PT09fX29vb39/f3+Pf39/f3y8vMzM3Ozs7Ozs7Ozs/Pz9DQ0dHR0tLT09PT1NXW1tbW19fY2NnZ2drb29vb3N3d3t7e3t/g4OHh4uLj4+Tk5OXl5ufn5+fo6enp6uvr7Ozs7e3u7u7u7u7v7/Dw8PDx8fHy8vP09PT09fb29vf3+Pj4+fj4+Pj4zMzMzc7Ozs7Ozs7Pz9DQ0dHR0dHS0tPT1NTV1dbW1tfX2NjY2dnZ2tvb29zc3d7e3t7e3+Dh4eHi4uPj5OTk5ebm5+fn6Ojo6enp6uvr7Ozt7u7u7u7u7u/w8PDx8fHx8fLy8/T09PT19vb39/f3+Pj5+fn5+fn4zMzMzc7Ozs7Ozs/Q0NHR0dHR0tLS09PT1NXV1tbW1tfY2NjZ2dra29vc3Nzd3t7f397f4OHh4eHi4uPk5OTl5ufn5+fn6Onp6erq6+vr7Ozt7u7v7+/v7/Dw8fHx8fHx8fLz8/T09PT19vf39/f3+Pj5+fn5+fn5zMzNzs7Ozs7Ozs/Q0dHR0dHR0tPT09PU1NXW1tbW19jY2dnZ2trb29vc3d3d3t7f39/g4eHh4eLi4+Pk5OXm5ufn5+fo6Onp6urr6+vs7O3t7u7v7+/w8PHx8fHx8fHx8vPz9PT09PX29vf39/f4+Pn5+fn5+fn5zc3Ozs7Ozs/P0NDR0dHR0dLS09PT09TV1dbW1tfX2NjZ2dra2tvb29zd3t7f39/f3+Dh4eLi4uPj5OTk5ebn5+fn5+jp6enp6uvr6+zt7e7u7u7v7/Dw8fHx8fHx8vLy8vT09PT09fb29/f3+Pj4+fn5+fn5+fn5zs7Pzs7Pz9DQ0NDR0dLS0tLT09PU1NXW1tbW19fY2NnZ2trb29zc3N3e3t/f39/f4OHh4eLi4+Pk5OTl5ufn5+fo6Onp6enq6+vr7O3t7u7u7+/w8PDx8fHx8fHx8vPz8/T09PT19fb39/f4+Pn5+fn6+vr6+vn5zs/Pz8/P0NDQ0NHR0dLT09PT09PU1dbW1tbX19jZ2dna2tvb29zc3d7e3t7f3+Dg4eHh4uLj4+Pk5OXm5+fn5+jo6enq6urq6+vr7O3u7u7v7/Dw8fHx8fHx8fHy8vPz9PT09PX29vb39/j4+fn5+fn6+vr6+vn5z8/Pz9DQ0NDR0dHS0tPT09PT09TV1tbW1tfX2NnZ2drb29vb3Nzd3t7e3t/f4OHh4eLi4uPj4+Tk5eXm5+fn6Ojp6erq6+vr6+zs7O7u7u7v8PDx8fHx8fHx8vLy8/T09PT09Pb29/f39/j4+fn5+fr6+/v6+vn5z8/P0NDR0dHR0dLS09PT09PT1NXW1tbX19jY2dnZ2trb29vc3N3e3t7e39/g4eHh4uLi4+Pj5OTl5ebn5+fo6Onp6erq6+vr7Ozs7e7u7u7v8PHx8fHx8fHy8vPz9PT09PT09fb39/f3+Pj5+fn5+vr7+/v6+vn5z9DQ0NHR0dHS0tPT09PT1NTV1dbW1tfY2NjY2dna29vb29zc3d7e3t7e3+Dh4eHi4uPj5OTk5OXm5ufn5+jo6enp6urr6+vs7O3t7e7u7u/w8fHx8fHx8fLy8/T09PT09PT19vf39/f4+Pn5+fr6+vv7+/v7+vn50NHR0dHS0tLT1NTT09TU1NXW1tbW19fY2NjZ2dra29zc3Nzd3d7e3t7f4OHh4eLh4uPk5OTk5eXm5+fn6Ojp6enp6uvr6+zs7e3u7u7v7/Dx8fHx8fHx8vPz9PT08/T09PX29vf39/f4+fr6+vr7+/v7+/v7+/r60NHS0tLT09PU1NTU1NTU1dbW1tfX19jZ2NjZ2trb3Nzc3Nzd3t7e3t/g4OHh4eHh4uPj5OTk5OXm5+fn6Ojp6enp6uvr7Ozs7e7u7u7v7/Dx8fHx8fHy8/Pz9PT09PT09PX29vf39/j5+fr6+vv7/Pv7+/v8+/v60dHS0tPT09TU1NTU1NXW1tbW19fX19jZ2NjZ2trb3Nzc3N3e3t7e39/g4eHh4eLi4uPk5OTk5Obm5+fn6Onp6enp6uvs7Ozt7e7u7u/v8PHx8fHx8fHy8/T09PT09PT09fb29/f39/j5+vr7+/v7/Pz8/Pz8/Pv70tLS09PT1NTU1NTV1tbW1tbX19fY2NnZ2dna2tvc3Nzc3d7e39/f3+Dh4eHh4uLj4+Tk5OTl5ubm5ufo6enq6urr7Ozs7O3t7u7u7/Dw8fHx8fHx8vPz9PT09PT09PX29vf39/f4+Pn6+vv7+/v7+/z8/fz8/Pv709PT09TU1NTU1dXW1tfX19bX19jY2NnZ2tra29vc3Nzd3t/f39/f4ODh4eHh4uLj5OTk5OXm5ubm5+jp6erq6urs7Ozs7e3t7u7v8PDx8fHx8fHy8/T09PT09PT09fb29/f39/f4+Pn6+vv7+/v7/Pz9/f39/Pv709PU1NTU1NXV1tbW19fX19fX19jZ2dna2tvb3Nzc3Nzd3t/f39/f4ODh4uLi4uPk5OTk5ebm5ubn5+jp6urq6uvs7Ozs7e7u7u/v8PHx8fHx8fLz9PT09PT09PT19vb39/f39/j4+fn6+/v7+/v8/P39/v7+/fz709PU1NXV1dbW1tfX19fX19fY2NnZ2dna29vb29zc3N3e3t/f39/g4eHh4uLi4+Pj5OTl5ubm5ufo6enp6erq6+vs7Ozt7u7u7u/w8PHx8fHx8vP09PT09PT09fX29/f39/f39/j5+fr7+/v7/Pz8/f3+/v7+/vz81NTU1dXW1tbW19fX19fX2NnZ2dnZ2dra29vb3Nzd3d7e3t/f3+Dh4eHh4uLj4+Pk5OXl5ubm5+jp6enp6err6+vs7O3u7u7v7+/w8fHx8vLz8/T09PT09fX19vb39/f39/j4+Pn5+vr7+/v8/Pz9/v7+///+/v391dTV1dbW1tbW19fX19jY2dna2tra2trb29vc3d3e3t7e3t/f4OHh4eHi4uPj5OTk5ebm5ubn6Onp6enp6urr6+vs7e3u7+/v7/Dx8fHy8vP09PT09PX19fb29vf39/f39/j4+fn5+vv7+/z8/P39/v7+/////v7+1dXW1tbW1tbX2NfX2NjZ2dra2trb29vb29zd3t7e3t7e39/g4OHh4eLi4+Pk5OXl5ubm5ubn6Onp6erq6uvs7Ozt7e7u7+/w8PHx8fLz8/T09PT19fb29vb39/f39/f4+Pn5+fr6+/z8/Pz9/f7+/v7///////7+1tbX1tbW19fY2NjY2NnZ2tnZ2tvb29vc3N3e3t7e3t7f4OHh4eHh4uLj4+Tk5OXm5ubm5ufo6enp6uvr7Ozs7e3u7u7v8PDx8fHx8vP09PT09fX29vb29/f39/f3+Pj5+fn5+fr7/Pz8/P3+/v7/////////////1tfX19fX2NjY2NnZ2dra2tra29vb3Nzc3d7f39/e3t/g4eLi4eLi4+Pk5OTl5ebm5ufn6Ojp6enq6uzs7O3t7e7u7+/w8fHy8vLy8/T09fX19vb29vb39/f3+Pj4+Pn5+fn5+vv7/Pz8/f7+////////////////19fX19fY2dnZ2dnZ2tra29vb29zc3Nzd3t7f39/f3+Dh4eLi4uLj4+Tk5OTl5ubm5+fo6enp6erq6+zt7e3u7u7u7/Dx8fLy8vLz9PT19fX29vf39vb3+Pj4+fn5+fn5+fn6+/z8/Pz9/v7/////////////////2NjY2NjZ2tra2dra2tvb29vc3Nzd3d7e3t/f39/f4OHh4uLi4uPj5OTk5eXm5ubm5+jp6erq6uvr7Ozt7e7u7u7v7/Hx8vLy8vP09PT19vb29/f39/f4+fn5+fn5+fn5+fr7/Pz8/Pz+/v//////////////////2NjY2dnZ2tra2trb29vc3Nzc3Nzd3t7f39/f39/g4eHh4uLi4+Pk5OTl5ebm5+fn5+jp6erq6+vs7Ozt7u7v7u/v8PHy8vLy8/P09PX19vb29/f39/f4+fn5+vn5+fn5+vr7/Pz8/P39/v//////////////////2dnZ2dnZ2tra2trb3Nzc3Nzc3Nzd3t/f39/g4ODg4eHh4uLj4+Tk5OTl5ebn5+fn6Onp6urr6+zs7O3u7u/v7+/w8PHy8vLz8/T09fb29vf39/f4+Pj5+fn6+vr6+vr6+vv7/Pz9/f3+/v//////////////////2dnZ2dnZ2trb29vc3Nzc3Nzd3d3e3t/f4ODg4OHh4eHi4uPk5OTk5OXl5ubn6Ojo6enq6uvr6+zs7e7u7+/v7/Dw8fHy8vP09PT19fb29/f3+Pj4+Pn5+vr6+vr6+vr6+/v8/P39/f3+/v7/////////////////2dnZ2dnZ2tvb29vc3Nzc3N3d3d3e3t/g4ODg4ODh4eHi4+Pk5OTk5eXl5ubn6Ojo6erq6urr6+vs7e7u7u/v7/Dx8fHy8vP09PT19fX29vf4+Pj4+Pn5+fn5+vr6+vr6+/v8/P39/f39/v7/////////////////"],tasting:[159,99,"ERIREREREREREREQDxEREBEQERAQEBAQEBAQDw8ODg0ODg0NDg4ODg4ODg8PDg4ODQ4ODg4NDQ4PDg8ODg4ODg4ODg4NDg4ODAwMDAsLCgsKCQkJCgsLCwoLCgoKCgsKCQkKCAkICAgHBgYGBwYGBgYGBgYFBQYGBgUFBQUGBgYFBQYGBQYGBwgJCQkJCAgICAcGBgcGBgUFBQUFBAQCABESEhEREhISERERERAQERESEREREBAREREQEBAQDw4ODw4ODg8PDw4ODg4ODg4PDw4ODg4ODg4ODw8PDw8PDw8PDw8ODg0ODg0MDAwMCwsMCwsKCwwLCwsLCwsLCwsLCwoKCwkJCAcIBwcIBwcHBgcIBwYHBwcGBgYGBgYGBgYGBgYGBgYGBwkJCgoJCQkICQkHBwcHBgYGBgUFBQQEAwASEhIREhISEREREREREREREREREREREREREBAQEBAPDg8ODg4PDw8ODg4ODg4ODw8PDw8PDg4ODg8PDw8QEBAPDw8PDw4ODg4ODQ0NDAsLCwsLCwwMCwsKCwsLCgoLCwsLCgoJCQgICQgJCQgHBwgICQgICAgICAcIBwYGBwcGBQYGBwcHBwgICAkJCQkJCQkJCAgHBwcGBgcFBAQDAwMBEhMTEhMTEhEREhIREREREREREREREREREREREBAQEA8PDg8PDxAQDw8PDw8PDxAQDw8PDw8ODg8PEBAQEREQEBAQDw4ODg4ODg0NDQ0LCwsLDAwMDAsLCgoLCwsLCwsLCwoKCQkJCQkJCQkJCAcHCAkJCQkICAgHCAcHBgYHBwYHBwgJCAgJCQkJCQkJCQgICQcICAcHBgYGBAQEAwMDAhMTExMTExISEhISEhISEhEREhIREhEREREREREREBAQEBAQERAQEBAPEBAQERAQEA8PEA8QDw8PEBAQEREREBAQEA8PDg4ODg4ODg0ODAwMDAwMDAwMDAwLCwsLCwoKCgsKCgkKCgoKCgoJCQoIBwgJCQkJCQgHBwcHBwcHBwgHBwcHCQkJCQoJCQkJCgkJCAkICAgHBwcGBgUFBQQDBAMTExMTExQTExMTEhISEhIRERISEhISERERERERERAQEBAREBEQEBAQEBAQEBEQEBAQEBAQEBAQEBAPEBAQEBARERAQEA8PDg4ODg4NDQwMDQ0MCwwLDAwMCwsLDAoKCwsLCwoLCgoKCgoKCQkJCQgICAgICQkJCAgJBwcICAcHBwcICAgICQkKCQkJCQoJCQkJCQkIBwcGBgYFBgYFBAQDExMTExMUExMTExISEhISEhISERISEhEREREREREQEBEQEBAREREQEBAQDxAREREREBAREBEQEBEQDw8QEBAQEBEQEBAQEA8ODg4PDg0NDQ0MDAwMCw0MDAwLDAsKCgoKCwoKCwoKCgoKCgkJCQkJCAgICAkJCQgJCQgHBwcIBwcHCAgJCQkJCQoKCgkKCQkJCAgHBwcHBgYGBQUFBAMDAxMTExMTFBMTExMTExMSEhISEhISEhERERERERERERERERAQEBAQEBAQERAQEBERERAREREREREQEBAQEBAPEBEQEA8QEBAPDw8PDw4ODQ0NDQ0NDAsMCwwMDAwLCwoKCgoKCQoKCgoJCgoKCgkJCgkJCQkJCQkJCQkIBwcICAgHCAgICQkJCQkKCgoKCgkJCAgIBwcHBgYHBgUFAwMEAwATExMUFBQUFBMUExMTExIRERESEhERERARERERERERERERERAQEBAQEBEREBAQEBEREREREREREBAQEBAQEBAREBAPEBAPEA8ODw8ODg4NDAwMDAwMDAsLCwwMDAsKCgoJCgoLCwkJCQkKCgkJCgkJCQoJCQkJCAkJCAcICAgICAkICQkJCQkJCgoKCgkJCQcHBwcHBgYGBwcGBgQDBAQDExITExMTFBMTFBQTExMSEhISEhESEhESEhEREREREREREREREBEREBAREREREBARERERERERERAQERAQEBAQEBEREBEQDxAPDg4ODg4ODQwMDQ0MDAwMDAwMDAwMCwsLCwsKCwsJCQkJCgkJCQoKCQkJCQkICQgHCAcICQgICAgICAkJCQkJCQoKCgoJCAkIBwYHBwYGBgYGBgYGBQUFAxMSExQUExMTFBUUExMTExMSEhISExEREhIREREREREREREREBAQEREREREREREREREREREREREREBAQERAREREREREREA8QDw4ODg4ODQ0NDQ0NDQ0MDAwMDAwMDAwMCwsLCgsLCQkKCgoKCgkKCgkJCAkJCQkJCAkICQkJCAgICAgJCgoKCgoKCgoKCQkJCAcHBgUGBgYGBQYGBQUFBAMUExQUFBQTExQVFBMSExMTExMSEhISEhISEREREREREREREREQERERERERERERERERERERERERERAQEBEQEBEREREREQ8PDw8PDg4ODg0NDQ0ODQ0ODQ0MDAwMDAwNDAwMDAsLCgkJCgsLCgoJCgkICQkJCgoKCggJCQkKCgkJCQgJCQkKCgoJCgoKCgoKCQgIBwYFBQcHBgYGBgYFBAQCFBQUFBQVFBMTExMTExISExMTEhMTEhISEhERERERERERERERERERERERERERERERERERERESERARERAQEREREREREREQDxAQDw4ODg4ODg4ODg0NDQ0NDQwMDA0MDQ0MDAwMDAsLCwsKCgoKCgoKCQkKCgoKCgoKCQkKCgoKCQkKCQoKCwsKCgsKCgoJCQkIBwcHBgYHBwYFBQUFBQQDARQTExQUFBQTFBQUExMSEhMTExMTEhISEhISEhISEhERERISEREREREREREREREREREREREREhERERERERERERERERERERAQEA8PDg4ODg8ODQ0ODQ0NDQ0MDQ0NDQ0NDQ0MDAsMDAwLCgsKCgoKCgoKCgoKCgkKCgoKCgoJCQkJCgoKCgoKCgoLCgoKCQkJCAcHBwcHBwYFAwQEBAUFBAEUFRQUFRUUFBQUFBQTExMTExMTExITExMTEhISEhISEREREhERERERERERERERERERERERERISEREREREREREREREREREQEBAPDw4ODg4ODg0NDg4NDQ0NDA0NDQ0NDQ0NDQwMDAwMCwoLCwsKCgoKCgoJCgoJCgoKCgoJCAkJCQoKCQoJCgkKCgoJCQkIBwcIBwcHBwcGBQUFBAQFBQUDFBUVFRUVFRQUFBQUFBMUFRQTExQUFBMTExMSEhISEhEREREREhERERERERESEhITEhISERESEhISERERERERERERERERERAPDg4ODg4ODg4NDg4ODg4NDQ0NDQ0NDQ0ODQ0MDAwMDAwLCwsLCwoKCgoKCQkKCgoKCQkKCQkJCQkJCQoKCQoKCgoKCQkKCQcHCAgHBwgHBgYGBQUFBAUFAxQVFRUVFRQUFBUVFRUUFBQUFBQUFBMTExMTExMTEhMRERMSEhISERIREREREhMTEhITEhISEhISEhIRERIREREREREREREREA8ODg8PDg4ODg4PDw8ODg4ODQ0ODQ0ODg0NDQwMDAwMDAwMDAwLCgoKCgoKCgsLCgoJCgoKCgoKCgoKCgoKCgoKCgoJCQgHBwcIBwcHBwYGBgQFBQUFBAQUFRUVFRUVFRUVFRUVFRUUFBMTExMTExMTExMTExMTEhITExISEhISEhIRERISEhITExMTEhISEhISERISEhERERERERERERAQDw8PDw8ODw8PDw8PDg4ODg0NDQ0NDQ4ODg0NDAwMDAwMDAwMDAsLCwsLCgoMCwkJCQoKCgoKCgoKCgoLCwoKCgoKCQgHBwcGBwcHBgYGBgYFBAYGBQUEFRUVFRUVFRUVFRUUFRUVFRQTExQTExMTExMTExMTExITExMSEhITEhISEhITExMTExMTExISEhIRERITEhEREhERERERERERERAPEBAPDw8PDw8PDg8ODg4NDQ0ODg4PDw4NDQ0NDQ0MDQ0MDAwMDA0MDAsLDAsJCQkKCgoKCgoKCgoKCwsKCgsKCgkJCQgHBwYGBwYGBQYGBgUGBgUFBRUWFRUVFRUVFhUUFRUWFhUUFBQUFBMTExMTExMTExMTExMTEhITExITExISExMTFBMTExMTEhISEhITExMSEhISEREREhIREREQDw8PDw8PDw8PDg4ODg4ODQ0NDg4ODg4ODQ0NDQ0MDAwMDAwMDQ0NDQwMDAsKCgoKCQkKCgoKCwsLCgoLCgsLCgoKCgkICAgIBwcGBgYGBgYGBwcFBQUVFhYVFhYVFhUVFRUVFRYWFRQUFBQUExMTFBQTExMTExMTExMTExMSExMTExMTFBQTExMTExMTEhITFBMTEhITEhIRERISEhEQEBAPDxAPDw8PDw4ODw4PDw4ODg4ODg8ODg4ODg0NDQwNDQwMDQwMDQ0NDAsKCgsLCgoKCgoKCgsLCgoKCwoKCgoKCgoJCAgICAcGBgYGBgYGBgYGBQUFFRUVFhYXFhYVFRYWFRUVFRUUFBQTFBMUFBQUExMTExMTFBMTFBQUFBQTFBQUFBQUFBMTExQUFBMTExMTExITExMSERERERERERAQEBAQEBAQDw8PDw8ODw8ODg4ODg8PDg0NDg4ODQ0NDQ0NDQ0NDA0NDQ0MCwsLCwsLCwoKCgoKCwoKCwsLCgoLCgoKCgkICQgHBwYGBgYGBgYGBgUFBRUVFhUVFxcWFhYWFhUVFRUUFBQUFBQUFBQUFBQUFBQUExQTFBQUFBUUExMUFBQUFRUUFBUVFRQUExMTFBQTExMTExISEREREREREBARERAQDw4PDw8QEBAPDw4PDw8PDw4ODg4ODQ4NDQ0NDQ0NDQwNDg0MDAsMCwsMDAsLCwsKCgoKCwsLCwoKCgoKCwoJCAkIBwcGBgYGBwYGBgYGBQQWFhUVFhcXFhYWFhUVFRUVFBQVFRQUFRQUFBQUFBQUFBQUExQUFBQVFBQTExQUFBQUFRUUFBQUExQUFBQUExMTExMSEhIRERERERAQERAQEA8PDw8PEBAQDw8PDw8PDw8PDw4ODg4ODQ0NDA0MDAwMDA0MDAwMDAsKDAwLCwwLCgsLCgsLCgoKCgoKCwsKCQkIBwcHBgcGBgYGBwYGBgUEFhYWFhcXFxcWFhYVFRUVFRUVFRUVFRUVFRUUFBQVFRUVFRQUFBQUFBMUExMUFBQVFRUUFBUUFBMUExQUFBMTFBQTEhISEREREREQEBEREBEQEBAPDw8PDw8PDw8PDw8PDw4ODg4ODg0ODQ0NDQwMDQwNDQwMDAwLCwwMCwoLCwoLCwoKCgsLCgoKCgoKCQkJCAcHBgYGBgYGBwcGBQUFBBUWFhYWFxcXFhYWFRUVFRYVFRUVFRUVFRUVFBQVFRUVFRUVFRUVFBMUFBQUFBUUFRUVFRQVFRQUFRQUFBQUExQTExISEhEREhEREREREBARERAQDw8QEA8PDw8PEBAQEA8PDg4ODg4NDg0NDQ0NDAwNDQ0NDAwMDAwMDAsLCgoKCgoLCwsLCwoKCgoKCgkJCQkIBwYGBwcHBwcGBgYGBgQWFhYXFxcXFxcWFhYWFRUWFhUVFRUWFhYVFRUVFRUVFRUVFRUVFRUUFBUVFRUVFRUVFRUVFBUUFBUVFBQUExITExMSERESEhISEREREBARERAPDw8QEBAQEBAQERAREBAPDg8PDg4NDQ0ODg4NDQ0NDQ0NDQ0MDA0NDAwMCwsLCgoKCgsLCwsKCgoKCwoJCQkJCQgHBwcHBwcGBwcHBgcGFxcXFxcXFxcXFxcXFxYWFhYWFhYWFhYWFhUVFhYVFRUVFRUVFRUVFRUVFhYVFhUWFRUVFRUVFBQUFRUUFBMSEhMTEhISEhIREhEREREREREQEBAQEBAQEBERERERERAPDg4ODg4ODQ0NDQ0NDg0NDg0NDQ4NDAwNDQwMDAwLCgoJCgoKCwsLCwoKCgoKCQkJCQkJCAcHCAcHBwcIBwcHBhcXFxcXFxcXFxcWFxcWFhYWFhYWFhYVFhYVFRYWFRUVFRUVFRUVFRUWFhYWFhYVFhUVFRUVFBQUFBQVFBMTEhISEhISEhISEhIREREREREREBEREBAQEBEREREQEBAPDw8ODg4ODg4ODQ4NDg4NDQ4ODQ0NDAsMDAwMDA0NCwoKCgoKCwwLCwsKCgoKCgoKCgkICAcIBwgHBwgICAgHBwcXFxcXFxcXFxcXFxYWFhYWFxYWFRYVFhYWFhYWFhYWFhUVFRUVFRUVFhcWFhcXFhYVFRUVFBQUFRUVFRQTExMTEhMTEhMSEhISERERERERERERERAQDw8QEREQEA8PDxAQDw4ODg4PDg4ODg4ODg4ODg0NDQwMDAwMDAwMCwoKCwoKCgoLCgoKCgoLCgsKCgkJCAgHCAcHCAgICAgICAgGFxcYFxcXFxcXFxcWFhYWFxcXFhUWFhYWFhYWFxYVFRYWFRUVFRUWFhYXFxYXFxcWFhUVFRQVFRUVFRQUFBMTExITExMTExISEhIREhISEhEREREREBAQEREREA8PDw8QEA8ODg4ODw8ODw4ODQ0ODg0NDQ0MDQ0NDQwMDQsLDAsLCgoKCwoKCQkJCgkKCgoJCAgIBwgICAgICAgHBwgHBhcXGBcXFxcXFxcXFxcXFxcXFxcWFhYWFhYVFhcWFRUWFhUVFhYWFhYWFxcXFxYXFxYWFhUVFRUVFRUUFBQTExMTExMTExISEhIREhISERIRERERERAQEBEREBAPEA8PEBAQDw4ODw8PDw8PDg4ODw4ODQ0NDQ0NDQ0MDQ4NDAwMDAwLCwsLCgkJCgkJCgoKCQgICQkICQkJCAgICAgICAYYFxgYGBcXGBcXFxcXFxcXFxcXFhcXFxcWFhcXFhYWFhUVFhYWFhYWFhcXFxYWFxcWFhYWFhUVFRUVFRUUExQUFBQTExMSEhISERISEhIRERERERERERAREREREBAQEBAQEA8ODg8PDg4ODw8ODg8ODg4ODQ0NDQ0NDA0NDAwMDAwMDAsLCwoKCwsLCgoKCgoJCQkJCQkJCQkJCQgICAgGGBcYGBgYGBgXFxcXFxcXFxcXFxcXFxcWFxcXFxYWFhYWFhYXFxYWFhYXFxYWFhYWFhYWFhYWFRYWFRUVFBQUFBMUExMSEhMTExISExMSEhIREREREREQEREREREREBAQEBAPDg4PDw4ODw8PDw8PDg4ODg0NDQ0NDQwNDQwMDAwMDAwLCwsKCgsMDAsKCwoJCQkJCQoJCQkJCQkICAgIBxgXGBgYFxcYGBcXFxcXFxcXFxgXFxcXFhcXFxcWFhYWFhYXFxYWFhYWFhYXFxcWFhYWFxcXFhYWFRYVFBUUExQUExQUExMTEhMSEhMSExMSEREREREREREREREQEBAQDw8PDw8PDxAPDw8ODw8ODg4PDg4NDQ0NDQwNDQ0MDAwMDQ0NDAwLCgoLDAwMCwsKCQkJCQoKCgoJCQgJCQkJCAgYGBcXFxcXGBgXFxcXFxcXFxcYFxcXFxcXFxcWFhcXFxcXFxcWFhYVFhYXFxcXFxcWFxYXFxYVFhYWFRQVFBQUFBMUFBQTExMTEhISEhMTEhISEhERERERERERERERDw8PDw8PDg8QDw8PDg4PDw8ODw4ODg4NDg0NDAwNDQwMDAwMDQ0NDAwMDAsMDQwMCwoKCQkKCgoKCgkJCQkJCAgIGRgYGBgYGBgYGBcYFxgYFxcXFxcXFxcXFxcXFxcXFxcXFxcXFhYWFRYWFxcXFxcXFxcXFxcWFhYWFhUVFRUUExMUExQUFBQUExMTEhMUFBMSEhEREREREhERERERERAQEBAQDw4PDw8ODg4ODw8PDg8PDw8ODQ4ODQ0MDA0MDQ0NDQ0MDA0NDQwMDA0NCwsKCgoKCQoKCgoKCgoKCgkICBkYGBkYFxgZGRkYGBcYGBgYGBgXFxcXFxcXFxcXFxcXFxYWFhYVFhYWFxcXFxcXFxcXFxcXFxcWFhYWFhYVFBQTFBQUFBQUFBMTExMTExMTExISEhISERISEREREREQEBAREBAPDw8PDw8PDg8PDw4PDw8ODg4ODg4NDQ0NDQ0NDQ0NDAwNDQ0NDQ0NDQwLCgoLCgoKCgoLCwoKCgoJCQgZGBgYGBgYGBkZGRgYGBgYGBcXFxcXFxcXFxcXFxcXFxcXFxYVFRYWFxcXFxcXFxcXFxcXFxcXFxYWFhYWFRUUFBQTFBMTFBQTExMTExMTFBMTEhISEhESEhEREREREBAQERAQEA8PDw8PDw8ODw8PDw8PDg4ODg4NDQ0ODQ0NDA0ODQ0NDQ0NDQ0NDQ0NDAsLCgoKCgoKDAwLCgoKCgoIGRgYGRkYGBgYGRkYGBgYGBcXFxcXFxcXFxcXFxcXFxcXFxcXFhUWFhcXFxcXFxcXFxcXFxcXFxcWFhYWFhUVFRUVFBUUFBQUFBQTExMTExQTExISEhEREhISERERERAQEBEQEBEQDw8PDw8PDg8PDw8PDw4ODg4ODQ0ODQ0NDQ0NDg4ODQ0NDQ0NDQ0NDQ0MCwsKCgoLCwsMCwsLCgsKCRkZGRkZGRkZGBkYGBgYGBgYGBgXFxcXFxcXFxcXFxcYFxcXFxcWFhYXFxcXFxcXFxcXFxcWFhcXFxcXFxYVFRUUFBUVFRUUFBQUFBQTEhISEhMTExISEhMTEhISEhERERAQEBAQEBAQEA8PDw8PDw8PDw4ODw8PDg4NDg4NDQ4ODg4NDQ0NDQ0NDQ0NDQ0NDQwMCwsLDAsLDAwLCwwMCwoZGRkZGRkZGBgYGBgYGBkZGRgXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxYWFRUVFBQVFRUVFBQUFBQUExMTEhMTExMSEhITExMSEhIREREREREREBAQEBEQEBAQDw8PDw8ODw8PDw8ODg0ODQ4ODg4ODg0NDQ0NDQ0NDQ0NDQ0NDg0MDAwMDAwMDAwMDAwLGRkZGRkZGRkYGBkZGRkZGhkYFxcYGBcYGBcXFxcYFxcYGBcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcWFRYVFRUVFRUVFRUVFBQUFBQUFBMTExMTExISExMTEhESERERERERERAQEBAREBAQEA8QDxAQDw8PDw8ODg4ODQ0ODg4ODg4ODQ0NDQ0NDQ0NDQ0NDQ4NDQwNDQ0MDQwLDAwMCxkZGRkZGRkZGBkZGRkZGRkZGBgYGBgYGBgXFxcXFxcYGBcXFxcXFxcXFxcXGBgXFxcXFxcXFxcXFxYWFhUWFhUVFRUVFRUVFBQVFRQUFBMTExQUExMSExMTEhIRERERERERERERERAQEBAQDw8QEBAQEA8PDw8PDg4ODQ4ODg4ODg4ODg4NDg4NDQ0NDQ0NDQ0NDQ0MDQ0NDQ0NDAwMDAsaGRkZGRgZGRkZGRoZGRoaGRkYGRgYGBgYFxcXFxcXGBgYGBcXGBcXGBgXGBcXFxcXFxcXFxcWFhcXFhYWFhYVFRUWFhUVFRQVFBUUFBMTExQUFBQTEhISEhISEREREREREREREREQEBAQEA8PEBAPDw8PDw8PDw8PDw8PDw8ODg4ODg4ODg4ODQ0NDQ0NDQ0NDAwNDQ0NDQ0NDQ0MDAwMGhoaGRkYGRkZGRkZGRkaGhoZGRkZGRgZGRgYFxcXFxgYGBgYGBgXFxgYGBcYFxcXFxcXFxcXFhcXFxcXFxcWFRUWFhYWFRUVFRQUFBQUExQTFBQUFBMSEhISEhESERESERERERERERAQEBAPDxEREA8PEBAPDw8PDw8PDw8PDw8ODg8PDg4ODg0ODg4ODg0NDQ0NDQ0NDQ0NDg0NDAwMDBoaGhoZGRkZGRkZGRoaGhoaGhoaGRkYGBkZGBgYGBgYGBgYGBgYFxcXGBgYGBgYGBcXGBcXFxcXFxcXFxcXFxUVFhYVFRUVFRUVFBQUFBQUExMUFBQUFBMSEhISEhISEhIREREREBERERAQEBAQEBAQEBAQDw8QDxAPDg8QEA8PDg4ODw4ODg4ODg4NDg4NDQ0ODg4ODg4NDQ4NDQ0MDAwZGRkaGhoZGhoZGRoaGhoaGhoaGRkZGBgYGBgXGBgZGBgYGBcYGBcXGBgYGBgYGBgXFxgXFxcXFxcXFhcXFxcVFhYWFRUVFRUVFBQUFBMTExMTFBMTExMTExMSExMSERERERERERERERERERAQEBAREREREBAQDxAQEA8PDxAQDw8ODg4ODg8ODg4ODg4ODg4PDg4ODg4ODg0ODQ0ODQ0MGRoaGhsaGhoZGRkaGhoZGhoaGhkZGRgYGBgYFxcYGRgYGBgZGBgYGBgYGBgYGBgXFxcXFxcXFxcXFxcXFxcXFhYWFhUVFRUVFRUUFBQUExQUFBQTExMTExMSEhITEhISEREREREREREREREREBAQEREREBAREBAQERAQEA8QEA8PDw8PDg4PDg4ODg4ODg4ODg8PDg4ODg4NDg4ODg4NDBkZGRoaGhoaGhoaGhoaGhoaGhoZGRkZGRkZGRgYGRkYGBgZGRgZGBgYGBgYGBgYGBgXFxcXFxcXFxcXFxcXFxcXFhYWFRUVFRUUFRQUFRQUFBQUFBMTExMTExISEhISEhISEhERERERERERERERERERERAQEBAQEREQEBAQDw8PDw8PDw8PDw8PDw4PDw4ODg4ODg4ODg4ODg4NDg4ODQ0ZGhobGxoaGxoaGhsaGhoaGhoaGRkZGRkZGRkZGhoaGRcYGBkZGhkZGRkYGRgYGBgYFxcXFxcXFxcXFxcXFxcXFxYWFhYVFRUVFRUUFBUVFBQUFBQUExMTExMTEhITExMTEhIREREREREREREQERERERERERAQEBEREBAREBEQDxAQEA8QDw8PDw8PDw8ODg4ODg4ODg4ODg4ODg4PDw4OGhoaGxsaGxsbGhsbGhoaGhsaGhgZGhoZGRoaGhoaGRkYGBgZGRoZGRkZGRkZGRgYGBcXFxcXFxcXFxcXFxcXFxcWFhcWFhYWFRUVFRUVFRUUFBQUFBQUExMTExMTExMTEhIRERERERESEhEREREREREQEBEQEBERERARERAREBAQEBAQEBAQEBAPDxAPDg8ODg4ODg4ODg4ODg4PDw8ODhoaGxsbGxsbGxsbGxoaGxsbGxoZGhsaGRkaGhoaGhkZGRkZGRkaGhkZGRkaGRkYGBgXFxcXFxcXFxcXFxcXFhYXFhYXFhYWFhUVFRUWFRUVFBQUFBQUFBMTExMTExMTExIRERISEREREhISEREREREREREREBAREREQEREQERARERAQEBAQEBAQDw8PDw8PDw4ODg4ODg4PDg8ODw8ODg4bGxsbGxsbGxsbGxsbGxsbGxsbGhsbGxsaGRkaGhoaGhkZGRoaGxoaGhkZGhoZGBgYGBgYGBcXFxcXFxcXFxcXFxcWFxYWFhYWFRYVFRUVFRUVFRQUFBMTExMTExMTExMTEhISEhISExMSEREREhISEhEREBARERESEREREREREREQEBARERAQEA8PDw8QDw8ODg4ODw8PDw8PDw8PDw8PHBwbGxscGxsbGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoZGhobGxsaGhoZGRkaGRkZGRgZGRgXFxgYGBcXFxcXFxcXFxcXFhYXFhYWFRYWFRUVFRQUFBQTFBQTExMTExMTExMTEhISExISEhIREhMTExISEREREREREhERERIREREQEBEQERAREBAQEBAQEBAPDw8PDw8PDw8PDw8PEA8PDxwcGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxobGxsaGhsbGxsaGhoZGRkZGRkaGRkZGRkZGBgYFxcXGBcXFxcXFxcXFxcXFhYVFRYWFhYWFhUVFhUUFBQTExMTExMTExMTExMSExISEhMTEhITExMTEhISEhMTExIREhISEREREREREREREBEQEBAQEBAQDw8PDxAPEBAQDxAQEBAQDw8cHBsbGxwbHBsbGxsbHBwbGxwbGxsbGxsbGxsbGxsbGxobGxoaGhoaGhoaGRoZGRkZGRkZGRgYGBgYGBgXGBcXFxcXFxcXFxcXFhYWFhYWFhYVFRUVFRUUExMUFBMTExMTExMTExMTExMUFBMTExMTFBMTEhMTExMTEhISEhEREhESEREREREQEBAQEBAQEBAPDxAQEBAPDxAQERERERAPHRwcHBwcGxsbHBwcHBwcGxscGxsbGxsbGxsbGxsbGxsbGxoaGhoZGRoaGhoaGRkZGRkZGRgYGBgYGBgYFxcXFxcXFxcXFxcXFxcWFhYWFhYWFhYVFRYVFBQUFBQUFBQUExMTExMTExMTExMUFBMTExQTExMTExQTExMSEhISERESEhEREhEREBARERAQEBAQEA8QEBAQDw8PEBEREREQDx0dHBwcHBsbGxwcHBwbGxsbGxsbGxsbGxsbGxsbGxsbGxsaGhoaGhoaGhoaGhkZGhkZGRkYGBgYFxgYGBgXFxcXFxcXFxcXFxcXFxcXFhYWFhYXFhYWFRUUFRUUFBQUFBQTExQUFBQUFBMTFBQTExMTExMTExQUExMTExMTEhESEhEREhIRERESERERERAQEBAQEBAQEBAPDxAQEREREA8dHR0dHBwcHBwcHBwcGxsbHBsbGxsbGxwbGxsbGxsbGxsbGhoaGhoaGxsaGhoaGhoZGRkZGRkYGBgYGBgXFxcXFxcXFxgYFxcXFxcWFhYWFhYWFxYWFhUVFRUVFRUUFBQTFBMUFBMTFBQUExMUFBMTExMUExMTExMTExMTExMTExIREhISEhEREhIREREREBEREBAQEBAQEREQEBERERAPHR0dHR0dHR0dHRwcHBwcHBwcGxsbGxsbGxsbGxsbGxsbGxsbGhsaGhsbGhoaGRkaGhoZGRoYGBkYGBgYGBgYGBgYFxgXFxcXFxcWFhcWFhcWFhYWFxcWFRUVFRUUFRUVFBQUFBQUFBQTExMUFBQUFBQUFBQUExMTExMTExMTExMSEhISEhIRERISEREREREREREQEBEQEBERERERERAQDx0dHR0dHR0dHR0cHBwcHBwcHBwbGxsbGxwbGxsbGxsbGxsbGxobGxsbGhoZGRkZGhoaGRkZGBgZGRkZGBgYGBgYGBcXGBcXFxcXFxcXFxcXFhYWFhcWFhUVFRUVFRUVFRQUFBQUFBUUExMTFBQUFBQUFBQUFBMTExMUExMTExQUExMTExMTEhESEhERERAQERERERERERERERERERERERAdHR0dHR4eHR0dHBwcHRwcHBwcGxsbHBwcGxsbGxsbGxsbGxsbGxsaGxoaGhoaGhoaGhkaGRkZGRkZGRkYGBgYGBgXGBgXFxcXFxcXFxcXFxYXFhYWFhYVFhUVFRUVFRUVFBUUExQUFBQUFBQVFRUVFBQUFBQTExMUFBQTExQUFBMTExMUExMSEhISERERERERERERERERERERERESEhIRHR0eHh4eHR0dHR0cHB0dHBwdHRwcHB0cHBscHBsbGxsbGxsbGxsbGhsbGxsaGxsbGhoaGhoZGRkZGRkZGRkZGBkYFxgYFxcXFxcXFxcXFxcXFxcXFxYWFhYWFRUVFRUWFRUVFRQUFBQUFRQUFRQUFRUUFBQUFBQUFBQUFBQUFBMTExMTExMTExMSEhERERESERERERESEhIRERITEhMSER0dHR4eHR0dHR0dHR0dHRwcHB0dHR0dHRwcHBwbGxsbGxwbGxsbGxsbGxsaGxsbGxsaGxsaGhkZGRkZGRkZGBkZGBcXFxcXFxcXFxcXFxcYFxcXFxcWFRYWFRUWFhYWFhUVFRQUFBQUFBUUFBQUFBQVFBQUFBQUFBQVFBQUFBQTExMTExMTExMTEhISERESEhISERESEhMSERITExMTEhEdHR0eHh4eHh0dHR0dHR0dHBwcHB0dHBwdHRwcHBwcHBscHBwcHBwbGxsbGxsaGhsbGxsbGxsaGhkZGRkYGBgZGRgXGBgXFxcXFxcXFxcXFxcXFxcWFhYWFhYVFhYVFRYVFRUUFBQUFBQUFBQUFBUUFBQUFBMUFBQUFBQUFBQTExMTExMTExMSEhIREhESERESEhISExMTEhITExMTExMSHh4fHh4eHh4eHh0dHR0dHR0dHR0dHBwcHR0dHBwcHBwcHRwcHBwcGxsbGxsbGxsbGxsbGxsbGhoaGhoZGRgYGRkYGBcXFxcXFxcXFxcXFxcXFxcXFxcWFhYWFRYWFhYXFhYVFBQUFBQUFBQUFBQVFBQUFBQTFBQUFBQUFBQUFBMTExMTExMTExISEhISEhEREhISExMTExMTExMTExMTEh4eHh4eHh4eHh4dHR0dHRwdHR0dHRwcHB0dHR0cHBwdHR0cGxwcHBsbGxsbGxsbGxsbGxsbGhoaGhoaGRkZGBgYGBcXFxcYGBcXFxcXFxcXFxcXFxcWFhYXFhUWFxcXFxcWFRUVFRQVFRQUFRQUFRQUFBQUFBQUFBQUFBQUFBQTExMTExMTExMTExMSEhISEhISEhMTExMTExMTExMTExIeHh4eHh4dHR4eHR0dHR0dHR0dHR0dHB0dHR0dHR0dHRwcHBwcHBwcGhsbGxsbGxsbGxsbGxoaGhoZGRkaGRgYFxcXFxgYGBgYGBcXGBgXFxgXFxcXFxYXFxcWFxcXFxcXFhYWFRUVFRUVFRUUFRUUFBQUExQUFBQUFBQUFBMTExMTExMTExMUExMTEhESExMTExMTExMTExMTExMTExMSHh4eHh4eHh4eHh0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0cGxsbGhsbGxsbGxsbGhsaGRoaGRkZGRkZGRkYGBkYGBgYGBgYGBgYGBgXFxcXFxcXFxcXFxcXFxcXFxYXFxYWFRUVFRUVFRUVFBQUFBMUFBQTFBMUFBQUFBQUExMTFBMTExMTExMTExMTExQTExMTExMTFBQTFBQUEh4eHh4eHh4fHh4dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHBwbGxsbGxsbGxsbGxsbGhoaGhoaGhkZGRkZGBkZGRkZGBgZGBgYGBgYFxcXFxcXFxcXFxcXFxcXFxcXFhYWFRUVFhYVFRUUFBQUFBQTExQUExMTFBQUFBQUFBMTExMTFBQTExMTExQUExMUFBQTFBQUFBQUFBUVFBMeHh4fHx8fHx4eHh4eHR0dHR0eHh0dHR0dHR0dHR0dHBwdHR0dHB0cGxscGxwcHBsbHBwbGxsbGxoaGhoaGhoaGRkZGRkZGRgZGRkYGBgYGBgXFxcXGBgXFxcXFxcXFxcXFxcWFhUVFRUWFRUWFRQUFRQUFBQUFBQUFBQUFBQUFRUUFBUUExQUFBQUExMUFBQUFBQUFBUVFRQUFRUVFRUUHx4fHx8fHx8fHh4eHh4eHh4dHh4dHR0dHR0dHR0dHR0cHR0dHR0dHRwcHBwcHBwbHBwcHBwbGxsbGxsbGhsbGhoaGhkZGRkZGRkZGBgZGBgYGBgYGBgYFxcXFxcXFxcXFxcXFxYWFhYWFhYWFhUVFRUVFRUVFRUVFRUUFRUVFRUWFRUVFBQUFRUUFBMUFBQUFBQUFRUVFRUVFRYVFRUVFR8fICAgIB8fHx8fHx8eHh4eHh4eHh4eHh4eHh4eHh4dHR0eHh0dHR0dHR0dHRwdHR0dHRwdHBwcHBwbGxscGxsaGxobGxoaGhoZGRkZGRkZGhkYGBgYGBgYGBgYGBgYFxgXFxcXFxcXFxcXFhYWFhYWFhYXFhYWFRUVFRYWFhYWFhYWFRUVFRUVFRUUFRUVFRUVFRYWFhYWFhYWFxcWFhUgICAhICAgICAgICAgHx8fHx8fHx8fHx8fHx8fHh4fHh4eHh4eHh4eHh4eHh4dHR4eHh0dHR0dHR0cHBwcHBwcGxsbGxsbGxoaGhoaGRoaGhoZGRoZGRkZGRkZGRkZGRkYGBgYGBgYFxgYFxcXFxcXFxcXFxcXFhYWFhYXFxcXFxcXFhcWFhYWFhYWFhUWFxYWFhcXFxcXFxcWFxgYGBgWJygoKSoqKisrKiopKCgnJygpKSkqKysrKysrKysrKiopKSkpKioqKiopKSkpKCgoKCgoKCgoKCgoKCgoJycnJygoKCgoKCcnJyYmJiYmJiYlJiYnJyYnKCcnJyYmJiYlJSUlJSQkJCQkJCQkJCQkJCQkJCQlJCMjIiEhISEiIiIiIiQlJCMiIiIhISAgIB8fICAgISEiIiEhISEgICAgHzk6Ojs8PDw8PT08PT09PTw8PD08PT09PT09PT09PT09PDw8PDw8PDw7Ozs7Ozo7Ojo6Ojo6Ojo6Ojo6Ojo7Ozs7PDw7Ozo6Ojo6OTk5Ojk5OTo6Ozs8PDw8Ozs7Ozs6Ojk5OTk4ODg4ODg4ODg4ODg4ODg4OTk5OTk5OTo6Ojs7Ojo7Ozs7Ojo6OTk5ODg4Nzg4ODg4ODg3NjY2NjU1NTVBQkJDQ0NDQ0NERERERERERERERERERERERERERERERERERENDQ0NDQkJCQkJCQkJCQkJCQUFBQUFBQkFCQkJCQkJCQkJCQkJBQUFBQUFBQUFBQkJDQ0NDQ0JCQkNCQkFBQUFBQEBAQEBAQEBAQEBAQEBAQEBAQUFBQUFBQkJCQ0JCQkJCQkJCQUFBQUBAQEBAQEFBQUFAQEA/P0A/Pz8/S0xMTU1NTU1NTU1NTU5OTk5OTk5OTk5OTk5OTk5OTk5OTk1NTU1NTUxMTExMS0tLS0tLS0tLS0tLS0tLS0tMTExLTEtMTExLS0tLS0tMS0tLTExMTE1NTUxMTU1NTExMS0tLS0tLS0tLS0pKSkpKSkpKSktLS0tMTExMTE1NTU1NTU1NTU1NTUxMTEtLS0tLS0tLS0tMTEtLS0tLS0pKSlZXV1dYWFhYWFlZWFhZWVlZWVlYWVlYWVlZWVlZWVlZWVlYWFhYWFhXV1dXV1dWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZXV1dXV1dXV1dXV1dXV1dXV1dXVldWVlZWVlVWVlZWVlZWVlZWV1dXV1hYWFhZWVlZWVlZWFhXV1dXV1ZWVldXV1dXV1dXV1ZWV1ZWVlZhYmJjY2NkZGRkZGRkZWVkZGRkZGRkZGRkZGRkZGRkZGRkZGRjY2NjY2NiYmJiYmJiYmJiYmJiYmJhYWFhYWFhYWFiYWJhYWJiYWFhYWFhYWJiYmJiYmJiYmJiY2NjY2JjY2NjY2NiYmJiYmJhYmJiYWJiYmJiYmNjY2NkZGRkZGRlZWVlZGRkY2NiYmJiY2NjY2NjY2RkY2NjYmNiYmJibW1ubm9vb3BwcHBwcHBwcHBwcHBwcHBwcHBwcHBwb29vb29vb29vbm5ubm5tbW1tbW1tbW5ubW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW1tbW5ubm5ubm5ubm5ubm5ubm5ubm5ubm5ubm5tbW5ubm5ubm5ubm5ubm9vb29wcHBwcHBwcHBwb29vbm5ubm5ubm9vb29wcG9vb29vb29vb3Z3d3h4eXl5eXl6eXl5eXl5eXl5eXl5eHh4eHl5eHh4eHh4eHh3eHd3d3d3dnZ2dnZ2dnZ3d3d3d3Z2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ3dnd3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d4eHd3eHh4eHh4eXl5eXl5eXl5eXh4eHd4d3d3d3h4eHh4eXl4eHh4eHh4eHiCgoODhISEhISEhISEhISEg4ODg4ODg4ODg4ODg4ODg4ODg4KCgoKCgoGBgYGBgYGAgYGBgYGBgYGBgYGBgYCBgYGBgYGBgYGBgYGBgYGBgYGBgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoODg4OEhISEg4SEhIODg4KCg4KCgoKDg4ODg4ODg4ODg4ODgoKCjY2Ojo+Pjo6Oj46Oj46Ojo6Ojo6Njo6NjY2NjY2NjY2NjY2NjIyMjIyMi4uLi4uLi4uLi4uLi4uLjIuLi4uLi4uLi4uLi4uLi4uLi4uLi4uLjIyMjIyMjIyMjIyMjIyMjI2NjY2MjIyMjIyMjIyMjIyMjIyNjY2NjY2NjY6Ojo6Ojo6Ojo6Ojo2NjY2NjY2NjY2NjY2NjY2NjY2NjYyMjJeXmJiYmJiYmJiYmJiYmJiYmJiXl5eXl5eXl5eXl5eWlpaWlpaWlpaWlZWVlZWUlJSUlJWVlZWVlZaVlZWVlZWVlJSUlZSVlZWVlZWVlZWVlZWWlpaWlpaWlpaWlpaWlpaWlpaWlpaWlpWVlZaWlpaWlpaXl5eXl5eXl5eXl5eYmJiYmJiYmJiXl5eWlpaWlpaWlpaXl5eXlpaXl5aWlpahoaGioqKioaGhoaGhoaGhoaGhoKCgoKCgoKCgoKCgoJ+goJ+fn5+fn56enp6enp6enp2enp6enp6fn56enp6enp6enp6enp6enp6enp6enp6fn5+foKCgoKCgoKCgoKCgoKCgn6Cgn5+fn5+fn5+fn6CgoKCgoKChoaGhoaGhoaGhoaGhoaGhoaGgoKCgoKCgoKCgoKCgoJ+fn5+fn5+eqKipqampqampqamoqKioqKioqKioqKioqKeop6enp6enp6enp6ampqampqWlpaWlpaWlpaWmpqampqampqampqampqampqalpaampqampqampqanp6enp6enqKiop6enp6enp6enp6enpqamp6enp6enp6enqKioqKioqKipqaioqampqampqaioqKinp6enp6eoqKinp6enpqampqampbGxsrKysrKysbKxsbGxsbGxsbGxsbGxsbGxsbCwsLCwsLCwsLCvsK+vr6+vr66urq6urq6vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+wsLCwsLCwsbGxsbGxsbGwsLCwsLCwsLCwsLCwsLCwsLCxsbGxsbGxsbKysrKysrKys7KysrKysbGxsLCwsLCwsLCxsLCwsK+vr6+urq66urq7u7u7u7u6u7q6urq6urq6urq6urq6urq6urm5ubm5ubm5ubm5ubi4uLi4uLi4uLi4uLi4uLi4uLi4uLi5ubi5ubm4uLi4uLi4uLi4uLm5ubm5urq6urq6urq6urq6ubm6urq6urm5urq6urq6urq6urq6urq7u7u7u7u7vLy8vLy8vLy7u7u6urq5urq6urq5ubq5ubm4uLi4t7e3w8PDw8TExMTEw8PDxMTEw8PDw8PDw8PDw8PDw8PDw8PDw8PCwsLCwsLCwsLBwcHBwcHBwcHBwcHBwcHCwsLCwsLCwsLCwsLCwsHBwsLCwsLCwsLCw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8TExMTExMXFxcXFxcXGxcXFxcTEw8PDw8PCwsLCwsLCwsLCwcHBwMDAv8vLy8zMzMzMzMzMzM3Nzc3MzMzMzMzMzMzMzMzMzMzMy8vLy8vLy8vKysrKysrKysrKysvKysrKysrKy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzNzM3Nzc3Nzc7Ozs7Ozs7Ozs7NzczMzMzMy8vLy8vLy8vLysrKycnIyMfR0dLS0tLS0tPT09PT09PT09PT09PT09PT09PT09PS0tLS0tLS0tLR0dHR0dHR0dHR0dHR0dHR0dHR0dLS0tLS0tLS0dLS0tLS0tLS0tHR0tLS0tLS0tLS0tLS0tLS0tLS0tLT09PT0tPS0tLT09PT09PT09PT09PU1NTU1NTU1NXV1dXV1dXV1NTU09PT09LS0tLS0tLR0dHR0NDPz87O2NnZ2tra2tvb29vb29vb29vb29vb3Nzb3Nvb29vb29vb29ra2tra2tnZ2dnZ2dnZ2dnZ2dnZ2dnZ2tra2tra2tra2tra2tra2tra2tra2tra2dna2tra2tra2tra2tra2tra29vb2tra2trb29vb29vb29vb29zc29zc3Nzc3N3d3d3d3d3d3d3c3Nvb29vb2tra2tra2dnZ2NjY19fW1uDg4OHh4eHi4uLi4uLj4+Pj4+Pj4+Pj4+Pj4+Pi4uLi4uLi4uLi4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4uLi4uLi4uLi4uHh4eLh4eHh4eHh4eHh4eHh4eLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4+Pj4+Pj4+Pk5OTk5OTk5OTk5eXk5OTj4+Pj4+Li4uLh4eHh4ODg397e3d3n5+fo6Ojo6Onp6enq6urq6urq6urq6urq6urq6urq6urp6enp6enp6eno6ejo6Ojo6Ojo6Ojo6Onp6enp6enp6enp6enp6enp6enp6eno6Ojo6Ono6Onp6enp6enp6enp6enp6enp6enp6enp6enp6urq6urq6urq6uvr6+vr7Ovs7Ozs7Ozs7Ozr6+vq6urq6unp6Ojo6Ofn5ubl5OTj7e7u7u7v7+/v8PDw8PHx8fHx8fHx8fHx8fHx8fHx8fHx8PDw8PDw8PDw7+/v7+/v7+/v7+/v7+/v8PDw8PDw8PDw8PDv7+/v7+/v8PDw7+/v7+/v7+/w8PDv8PDw7+/v7+/v7/Dw8PDv7+/w7+/w8PDx8fHx8fHx8fHy8vLy8vLy8/Py8vPz8/Ly8vLy8fHx8PDw8O/v7+7u7e3s6+rq6fLz8vPz9PT09PX19fX29vb29vb29vb29vb29vb29vb19fX19fX19fX19fX09PT09PT09PT09PT09PT09fX19fX19PT19PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09fX19fX29vb29vb29vb29/f39/f39/f4+Pj49/f39/b29vX19fT09PTz8/Ly8fDv7u34+Pj5+fr6+vr6+/v7+/v7/Pz8/Pz8/Pz8/Pz8/Pz8/Pz7+/v7+/v7+/v6+vr6+vr6+vr6+vr6+vr6+vr6+/v7+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+vr6+/r6+vr6+vr6+vr6+vr6+vr6+vr7+/v7/Pz8/Pz8/Pz8/Pz8/f39/f3+/v7+/v79/f38/Pz8+/v6+vr6+fn4+Pf29fTz+vv8/f39/f7+/v7//////////////////////////////////////////v7+/v79/f3+/v3+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v39/f3+/f7+/v7+/v7+/v7+/v7+/v39/v7+/v7+/v79/f3+/v7//////////////////////////////////////////////v7+/v39/Pv6+fj39w=="]};var ot=(n,e,t)=>Math.max(e,Math.min(t,n)),Jt=(n,e,t)=>n+(e-n)*t;function vn(n=107){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}var Wc={vista:[[.415,.642],[.645,.575],[.845,.689]],portrait:[[.2,.65],[.561,.573],[.803,.732]]},yn=()=>innerWidth/innerHeight<.84?"portrait":"vista",U0=`
uniform sampler2D map;
uniform float focus;
uniform float clock;
uniform float day;
varying vec2 vUv;
varying float away;
float hash(vec2 p){
 vec3 a=fract(vec3(p.xyx)*.1031);
 a+=dot(a,a.yzx+33.33);
 return fract((a.x+a.y)*a.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}
void main(){
 vec2 uv=vUv;
 vec4 col=texture2D(map,uv,focus*3.8);
 // Slow valley haze follows distance contours. The terrain stays fixed in world space.
 if(day>.5){
  float band=smoothstep(.22,.42,away)*(1.-smoothstep(.66,.9,away));
  vec2 p=uv*vec2(7.,24.)+vec2(clock*.012,0.);
  float cloud=noise(p)*.6+noise(p*2.8-vec2(clock*.027,0.))*.27+noise(p*6.)*.13;
  float a=smoothstep(.42,.85,cloud)*band;
  col.rgb=mix(col.rgb,vec3(.92,.96,1.),a*.14);
  col.rgb=mix(col.rgb,vec3(.77,.75,.66),focus*.38);
 }else{
  col.rgb*=.93;
 }
 gl_FragColor=col;
 #include <colorspace_fragment>
}`,Xc=class{constructor(e,t){let[A,i,r]=_d[e],s=atob(r),a=new qt(1,1,A,i),o=a.attributes.position;this.key=e,this.scene=new gA,this.camera=new Lt(47,1,.01,90);let l=(d,h)=>{let m=s.charCodeAt(Math.round(h*i)*(A+1)+Math.round(d*A))/255;return 1/(.052+.12*Math.pow(m,.8))};this.pos=(d,h)=>{let m=l(d,h);return new U((d-.5)*m,(.5-h)*m,-m)};for(let d=0;d<=i;d++)for(let h=0;h<=A;h++){let m=this.pos(h/A,d/i);o.setXYZ(d*(A+1)+h,m.x,m.y,m.z)}let c=this.uni={map:{value:t(e+".webp")},day:{value:e==="tasting"?0:1},focus:{value:0},clock:{value:0}},u=new Mt({uniforms:c,fragmentShader:U0,vertexShader:`
  varying vec2 vUv;varying float away;
  void main(){vUv=uv;away=(-position.z-5.)/15.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,side:yt});this.mount=new it(a,u),this.scene.add(this.mount),this.point=(Wc[e]||[]).map(([d,h])=>this.pos(d,h)),e!=="tasting"&&this.setBirds()}setBirds(){this.flock=[];let e=new VA({color:2109733,side:yt,transparent:!0,opacity:.79});for(let t=0;t<3;t++){let A=new Tt,i=new it(new Hn(.006,8,5),e);i.scale.set(2,.88,1),A.add(i);for(let r of[-1,1]){let s=new mt,a=[],o=[];for(let l=0;l<9;l++){let c=l/8,u=Math.sin(c*2.75)*.026;a.push(r*c*.093,u,.02*c*c,r*c*.093,u-.012*(1-c*c),-.008);let d=l*2;l<8&&o.push(d,d+1,d+2,d+2,d+1,d+3)}s.setAttribute("position",new ke(a,3)),s.setIndex(o),A.add(new it(s,e))}this.flock.push(A),this.scene.add(A)}}render(e,t,A,i,r){let{width:s,height:a,focus:o,aim:l,zoom:c,panX:u,panY:d,parx:h,pary:m}=t,g=s/a,p=this.key==="portrait",f=this.key==="tasting",S=f?1.048:p?1.03:1.06,y=p?ot(g,.465,.69):f?ot(g,1.32,2.15):ot(g,1.23,2.13),x=Math.max(1,y/g),b=Math.max(1,g/y),R=(f?1:Jt(c,1.95,o))*S;!p&&!f&&g<1.23&&(x=1+(x-1)*.22),!f&&g>2.13&&(b=1+(b-1)*.32),p&&(b=Math.min(1.15,b)),x*=R,b*=R;let C=this.camera;C.aspect=g,C.fov=2*Math.atan(.5/b)*180/Math.PI,C.updateProjectionMatrix();let F=Jt(.5+u,l[0],o),_=Jt(.5+d,l[1],o);f&&(F=g<.92?.643:.5,_=.5);let M=.5-.5/x,T=.5-.5/b;F=ot(F,.501-M,.499+M),_=ot(_,.501-T,.499+T),this.limitX=M,this.limitY=T,this.sx=x,this.sy=b,f&&g>=1&&(_=.5+.244*(1-1/b));let P=(f?.018:.083)*h+(.5-F)*.55,I=(f?.015:.048)*m+(_-.5)*.28;C.position.set(P,I,0);let B=C.projectionMatrix.elements;B[0]=2*x,B[8]=2*x*(F-.5-P/11),B[9]=2*b*(.5-_-I/11),C.projectionMatrixInverse.copy(C.projectionMatrix).invert(),C.updateMatrixWorld(!0),this.uni.clock.value=i,this.uni.focus.value=f?0:o,this.flock&&this.flock.forEach((k,L)=>{let Z=(i*.005+L*.023)%1,G=(p?.655:.478)+Math.sin(Z*5.8)*(p?.093:.125),$=(p?.411:.237)+.017*Math.cos(Z*13)+[0,.012,-.01,.004][L];k.position.set((G-.5)*14,(.5-$)*14,-14),k.rotation.z=.19*Math.cos(i*.4+L),k.scale.setScalar((p?1.8:1.23)*[1,.62,.87,.68][L]);let re=Math.sin(i*3.9+L)*.32;k.children[1].rotation.z=re,k.children[2].rotation.z=-re,k.visible=o<.2}),r&&this.point.forEach((k,L)=>{let Z=k.clone().project(C);r(L,(Z.x+1)*s/2,(1-Z.y)*a/2)}),e.render(this.scene,C)}};function Md(n){let e={};return{get(t){return e[t]||(e[t]=new Xc(t,n))},coords:Wc}}function $a(n){let e=yn();Wc[e].forEach(([t,A],i)=>n(i,t*innerWidth,A*innerHeight))}var Gr=vn(423),eo=(...n)=>new U(...n),_S=Math.PI*2;function Sd(n,e,t,A){let i=new wi(e.map(o=>eo(...o))),r=new Er(i,16,t,8,!1),s=r.attributes.position;for(let o=0;o<=16;o++){let l=i.getPointAt(o/16);for(let c=0;c<=8;c++){let u=eo().fromBufferAttribute(s,o*9+c).lerp(l,.6*o/16);s.setXYZ(o*9+c,u.x,u.y,u.z)}}let a=new it(r,new wA({color:A,roughness:.75}));n.add(a)}function zr(n,e,t,A,i,r,s=.25,a=1){let o=new qt(1,1,34,14),l=o.attributes.position,c=[],u=Gr()*.8-.4;for(let m=0;m<=14;m++)for(let g=0;g<=34;g++){let p=g/34,f=1-m/7,S=Math.sin(p*Math.PI),y=f*.168*a+.04*S,x=Math.sqrt(f*f+.01)*.073*S+u*y*p+.035*Math.sin(11*p)*f*f+s*p*p-.1*S;l.setXYZ(m*35+g,(p-.018)*A,y*A,x*A);let b=.55+.6*Math.sin((.15+.8*p)*Math.PI)+.085*f;c.push(b,b,b)}o.setAttribute("color",new ke(c,3)),o.computeVertexNormals();let d=new dn({color:r,map:e,side:yt,shininess:27,specular:2438165,vertexColors:!0});d.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>",`
   vec4 texel=texture2D(map,vMapUv);
   if(texel.b>.45 || texel.g-texel.b<.012)discard;
   diffuseColor*=texel;
  `)};let h=new it(o,d);return h.rotation.set(...i,"ZYX"),h.position.set(...t),n.add(h),h}function Ed(n,e){let t=new Tt,A=new Tt;if(t.add(A),Sd(t,[[.035,-.68,-.02],[.033,-.46,.012],[-.018,-.22,0],[0,0,0]],.014,8557624),[[[.01,-.365,0],.51,[-.5,-.13,3.16],7184219,.16],[[.026,-.44,.01],.51,[.36,-.42,-.12],5275481,.34],[[-.014,-.245,.003],.49,[-.55,.27,.23],9614706,-.16],[[-.017,-.21,-.01],.36,[.3,.52,2.23],7972465,.22],[[-.014,-.14,.005],.42,[-.72,-.4,2.89],12177285,-.28],[[-.012,-.09,.006],.38,[-.64,-.8,.39],10798713,.14],[[-.003,-.041,0],.39,[.57,.28,.52],10931322,-.19]].forEach(([r,s,a,o,l])=>zr(t,n,r,s,a,o,l,1.15)),Sd(A,[[0,-.013,0],[.006,.057,0],[0,.12,.005],[.015,.181,0]],.0072,12766807),zr(A,n,[0,.004,0],.33,[-.26,-.05,2.41],15920268,.13,1.14),zr(A,n,[0,.072,0],.275,[.69,.17,.75],16119195,.14,.96),zr(A,n,[.003,.11,0],.234,[-.56,-.06,1.44],16777143,.14,.64),zr(A,n,[.004,.122,0],.17,[-.86,.25,1.7],15925153,.15,.64),e)for(let r=0;r<7;r++){let s=new it(new Hn(Gr()*.004+.0025,10,8),new dn({color:14216367,specular:16777215,transparent:!0,opacity:.44}));A.children[1+r%2].add(s),s.position.set(.066+.02*r,.019-.004*r,-.02)}return{group:t,tip:A}}var Yc=1040;function bd(n){let e=n("leaf.webp"),t=new Tt,A=Ed(e,!0);t.add(A.group);let i=[];for(let l=0;l<5;l++){let c=Ed(e,!1);c.group.position.set([-.39,.45,-.15,.24,-.63][l],[-.25,-.22,-.36,-.41,-.43][l],[-.38,-.25,.26,.4,-.17][l]),c.group.rotation.set(.2,l*1.7,[.48,-.46,.19,-.25,.61][l]),c.group.scale.setScalar([.72,.67,.73,.64,.69][l]),c.group.traverse(u=>{u.material&&u.material.color.multiplyScalar(l<2?.56:.44)}),t.add(c.group),i.push(c.group)}let r=A.tip.children.slice(1).map(l=>({leaf:l,rest:l.rotation.clone()})),s=new mt,a=[];for(let l=0;l<60;l++)a.push(Gr()*1.18-.59,Gr()-.5,Gr()*.35);s.setAttribute("position",new ke(a,3));let o=new gr(s,new Ti({color:16772012,size:1.7,transparent:!0,opacity:.56,depthWrite:!1}));return t.add(o),{root:t,update(l,c,u){let{width:d,height:h,focus:m,turn:g,parx:p,id:f}=l,S=d/h<.84||d<740&&d/h<1.08,y=S?Math.min(d/h*.94,.51):Math.min(.95,d/h*.59),x=S?.51:.694,b=S?h<652?.388:.36:.535,R=l.harvest,C=R?ot((u-R)/Yc,0,1):0,F=ot(C/.16,0,1),_=ot((C-.16)/.79,0,1),M=_*_*(3-2*_),T=Math.sin(M*Math.PI),P=Jt(l.pull,1,F*F*(3-2*F)),I=P*Math.cos(15*_)*Math.exp(-6*_);t.scale.setScalar(y*(.65+.35*m));let B=S?.18:.38;t.position.set((x-.5)*d/h,.5-b-B*(1-m),0),t.rotation.y=g+p*.085+Math.sin(c*.6)*.034,t.rotation.z=Math.sin(c*1.45)*.014+.046*(f%3-1),i.forEach((L,Z)=>L.rotation.x=.04*Math.cos(Z+c*.91)),o.rotation.y=c*.12,o.position.y=Math.sin(c*.6)*.035,A.group.rotation.z=.017*Math.sin(2*c)-.068*I,A.group.scale.y=1+.052*I,A.group.position.y=.025*I,A.tip.visible=_<1,A.tip.position.set(0,.002*Math.sin(c*1.15)+P*.019,0),A.tip.rotation.set(.38*T,.93*T,-1.34*M-.38*T),A.tip.scale.setScalar(1-.964*M**1.18),r.forEach(({leaf:L,rest:Z},G)=>{let $=Math.sin(c*1.4+G*.79)*.015+.12*P+.32*T;L.rotation.x=Z.x+$*(G%2===0?1:-1),L.rotation.z=Z.z+(1.54-Z.z)*(.16*P+.31*T)});let k=A.tip.localToWorld(eo(.008,.125,.08));if(_>0&&l.goal){let[L,Z]=l.goal,G=eo((L-d*.5)/h,.5-Z/h,.2),$=k.clone().lerp(G,M);$.x-=.055*T,$.y+=.069*T,$.z+=.13*T;let re=A.group.worldToLocal($.clone()).sub(A.group.worldToLocal(k));A.tip.position.add(re),A.tip.localToWorld(k.set(.008,.125,.08))}l.budPos=[d*.5+k.x*h,h*(.5-k.y)]}}}var B0=vn(7666),Vr=Math.PI,Ao=(n,e=.7,t=0)=>new wA({color:n,roughness:e,metalness:t});function _A(n,e,t,A=0,i=0,r=0){let s=new it(e,t);return s.position.set(A,i,r),n.add(s),s}function to(n,e,t,A,i,r,s){let a=new Mt({transparent:!0,depthWrite:!1,uniforms:{a:{value:s}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float a;varying vec2 v;void main(){vec2 q=2.*v-1.;gl_FragColor=vec4(.025,.018,.009,a*pow(max(0.,1.-dot(q,q)),2.5));}"});return _A(n,new qt(i,r),a,e,t,A)}function Td(n){let A=new mt,i=[0,0,n?.129:.169],r=[.5,.5],s=[];for(let a=1;a<=40;a++){let o=a/40;for(let l=0;l<160;l++){let c=l/160*Vr*2,u=Math.pow(.5+.5*Math.sin(c*(n?32:53)+Math.sin(c*19)+o*1.44),6),d=.009*Math.cos(7*c)+.004*Math.sin(17*c)+.004*Math.sin(47*c),h=o*(1+d),m=.132+.037*(1-o*o)-.068*Math.pow(o,21);m+=.009*Math.sin(35*o+4*c)*Math.pow(o,6)+u*(n?.032:.012)*o*o,n&&(m-=.04*Math.exp(-32*o*o)),i.push(Math.cos(c)*h,Math.sin(c)*h,m),r.push(.5+.5*o*Math.cos(c),.5+.5*o*Math.sin(c));let g=1+(a-1)*160,p=g+l,f=g+(l+1)%160;a===1?s.push(0,p,f):s.push(p-160,p,f,p-160,f,f-160)}}return A.setAttribute("position",new ke(i,3)),A.setAttribute("uv",new ke(r,2)),A.setIndex(s),A.computeVertexNormals(),A}function wd(n,e){let t={frame:{value:new dt},rim:{value:n("yi-rim.webp")},repair:{value:0}},A=Ao(16774631,.96);return A.map=n("tea/0-"+(e?4:0)+".webp"),A.onBeforeCompile=i=>{Object.assign(i.uniforms,t),i.fragmentShader=`uniform vec4 frame; uniform float repair; uniform sampler2D rim;
`+i.fragmentShader.replace("#include <map_fragment>",`
   vec2 xy=(vMapUv-.5)*2.;
   vec2 uv=frame.xy+xy*frame.zw;
   vec4 c=texture2D(map,uv);
   if(repair>.5){
    // The pot covers only the right edge and a small arc at the foot of the Yiwu wrapper.
    vec4 edge=texture2D(rim,.5+xy*.468);
    float m=max(smoothstep(.31,.395,xy.x)*(1.-smoothstep(.04,.18,xy.y)),smoothstep(.8,.93,-xy.y));
    c=mix(c,edge*.799,m);
   }
   diffuseColor*=c;
  `)},{mat:A,set(i){let r=(e?pf:hf)[i],[s,a,o,l,c,u]=r;t.frame.value.set(s/c,1-a/u,o/c,l/u),t.repair.value=!e&&i===5?1:0,A.map=n("tea/"+i+"-"+(e?4:0)+".webp")}}}function L0(n,e,t){let A=new kn(e.map(([i,r])=>new de(i,r)),88);return _A(n,A,t)}function Rd(n){let e=new Tt,t=new Tt,A=new Tt;e.add(t,A);let i=wd(n,!1),r=wd(n,!0);_A(t,Td(!1),i.mat),_A(t,Td(!0),r.mat).rotation.y=Vr;let s=new un(1,1,.175,160,7,!0),a=s.attributes.position,o=[];for(let b=0;b<a.count;b++){let R=Math.atan2(a.getZ(b),a.getX(b)),C=a.getY(b),F=.84+B0()*.18-.15*Math.sin(R*67);o.push(F,F,F*.95);let _=1+.009*Math.cos(R*7)+.004*Math.sin(17*R)+.004*Math.sin(47*R)+.005*Math.sin(66*R+C*8);a.setXYZ(b,a.getX(b)*_,C,a.getZ(b)*_)}s.setAttribute("color",new ke(o,3)),s.computeVertexNormals();let l=Ao(12893358,.99);l.vertexColors=!0,_A(t,s,l).rotation.x=Vr/2,to(e,.04,-1.012,-.5,2.6,.33,.87),to(e,-.07,-.997,-.46,1.72,.167,.95);let c=new br({color:15061931,roughness:.28,clearcoat:.8,clearcoatRoughness:.22,side:yt}),u=Ao(12751434,.3,.48);L0(A,[[0,0],[.245,0],[.24,.045],[.27,.067],[.34,.103],[.386,.166],[.431,.274],[.471,.407],[.491,.505],[.492,.517],[.482,.522],[.475,.516],[.466,.482],[.428,.335],[.379,.228],[.32,.147],[.21,.081],[.1,.06],[0,.056]],c),_A(A,new zn(.486,.008,9,80),u,0,.518).rotation.x=Math.PI/2,_A(A,new zn(.241,.008,8,80),u,0,.024).rotation.x=Math.PI/2;let h=Ao(15578449,.19,.03),m=_A(A,new un(.45,.417,.074,88),h,0,.386),g=m.geometry.attributes.position,p=[];for(let b=0;b<g.count;b++){let R=g.getX(b),C=g.getZ(b),_=.31+.33*Math.min(1,Math.hypot(R,C)/.45)**1.7+.19*R+.24*C;p.push(_,_*.82,_*.61)}m.geometry.setAttribute("color",new ke(p,3)),h.vertexColors=!0;let f=_A(A,new On(.448,100),new Mt({transparent:!0,uniforms:{brew:{value:new Ce(13142058)}},vertexShader:"varying vec2 pt;void main(){pt=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 pt;uniform vec3 brew;
  void main(){
   float r=length(pt);
   vec3 c=brew*(.30+.56*pow(r,1.7)+.12*pt.x);
   c*=vec3(1.,.81,.64);
   c+=vec3(.46,.32,.17)*smoothstep(.80,.99,r)*.48;
   float x=pt.x+pt.y*.06;
   float spec=smoothstep(.17,.3,x)*(1.-smoothstep(.52,.61,x))*smoothstep(-.18,.98,pt.y);
   c+=vec3(1.,.87,.74)*spec*.38;
   c+=pow(max(0.,pt.y),8.)*.17;
   gl_FragColor=vec4(c,.97);
   #include <colorspace_fragment>
  }`}),0,.424,0);f.rotation.x=-Vr/2;let S=new VA({color:16772268,transparent:!0,opacity:.78});_A(A,new zn(.444,.006,6,48,1.15),S,0,.426,0).rotation.set(-Vr/2,0,.35),A.rotation.x=.378,A.position.set(-.992,-1.29,.84),A.scale.setScalar(.98),to(e,-1.111,-1.28,.54,1.65,.364,.96),to(e,-1,-1.288,.58,.87,.198,.86);let y=new Mt({transparent:!0,depthWrite:!1,uniforms:{clock:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float clock;varying vec2 v;
 void main(){
  float h=v.y;float t=clock*.9;
  float sum=0.;
  for(int k=0;k<4;k++){
   float a=float(k)*1.42;
   float x=(v.x-.5)*2.+sin(h*6.-t+a)*(.08+.26*h)+sin(h*14.-t*2.+a)*h*.23;
   sum+=exp(-x*x*51.)*.078*(.55+.45*sin(h*7.-t*1.6+a));
  }
  gl_FragColor=vec4(.99,.975,.83,sum*pow(1.-h,1.7)*smoothstep(0.,.1,h));
 }`});_A(e,new qt(.95,1.55),y,-.98,-.147,1.34);let x=-1;return{root:e,update(b,R,C){let{id:F,width:_,height:M,turn:T,tilt:P,parx:I,pary:B}=b,k=_/M<.84||_<740&&_/M<1.08,L=k?Math.min((b.stageH||.34)*.375,_/M*.276):Math.min(.24,_/M*.153),Z=L*b.scale;x!==F&&(x=F,i.set(F),r.set(F),h.color.setHex(Ge[F].tint),f.material.uniforms.brew.value.setHex(Ge[F].tint)),t.visible=!!i.mat.map.image&&!!r.mat.map.image&&(F!==5||!!n("yi-rim.webp").image);let $=(1-(b.motion?ot((C-b.since)/850,0,1):1))**3,re=k?.55:.709;e.position.set((re-.5)*_/M,(k?.5-(b.top3d||.325)+L*.12:-.022)+$*.026,0),e.scale.setScalar(Z),t.rotation.set(-.074+B*.06+P*.56,-.19+T+I*.175+$*.9+.033*Math.sin(R*.66),-.029,"YXZ"),y.uniforms.clock.value=R}}}var{sin:lA,cos:cA,pow:Cd,abs:QA,PI:no,exp:Pd,sqrt:RS,atan2:N0,hypot:O0}=Math,qe=vn(98),Ot=n=>new Ce(n),oA=(n,e,t)=>new U(n,e,t);function Hi(n,e,t,A,i,r,s){return s*Pd(-(((n-t)/i)**2+((e-A)/r)**2))}function Kn(n){return .55*lA(n*1.35)+.31*lA(n*.88)-.05}var qA=n=>.318+.067*cA(n*2.12)+.24*Pd(-((n-1.2)**2));function $n(n,e){return .38*lA(n*1.63-e*1.24)+.28*cA(e*2.19-n*2.17)+.21*cA(e*4.2+n*2.89)+.09*lA(n*8.3+e*9.6)+.04*cA(n*21-e*22)}function Fd(n){return 1+.047*lA(5*n+.73)+.042*cA(3*n)+.019*cA(9*n)+.011*lA(19*n)+.008*cA(n*35)}function Qc(n,e){return O0(n/5.5,e/4.24)/Fd(N0(e/4.24,n/5.5))}var ZA=n=>ot(n,0,1);function _n(n,e,t=!0){let A=Qc(n,e),i=QA(n-Kn(e)),r=ZA((i-qA(e)+.15)/.65),s=Hi(n,e,-2.75,-.74,1.66,2.42,2.18)+Hi(n,e,2.2,-1.9,1.93,1.94,3.08)+Hi(n,e,3.91,.22,1.4,1.6,.92)+Hi(n,e,-1.54,-2.82,1.5,1.54,1.24);s+=Hi(n,e,2,1.54,1.8,1.3,.76)+Hi(n,e,-3.85,1.24,1.17,1.32,.75),s=(s+.228*$n(n,e))*ZA((1.065-A)*4.15);let a=(.31+s)*(.34+r*.66)*ZA((i-qA(e)*.88)*9)-.048,o=a*5.65,l=a;if(t&&i>qA(e)+.16&&A<.97){let c=(Math.floor(o)+ZA((o-Math.floor(o)-.43)*8.5))/5.65;l=Jt(l,c,.78*ZA((.97-A)*13)*ZA((i-qA(e)-.16)*3))}return l}function Zc(n,e,t){let A=new it(e,t);return n.add(A),A}function Dd(n,e,t){let A=new mt;return A.setAttribute("position",new ke(n,3)),t&&A.setAttribute("color",new ke(t,3)),A.setIndex(e),A.computeVertexNormals(),A}function k0(n,e){let t=e?276:420,A=e?122:194,i=[],r=[],s=[];for(let o=0;o<=A+19;o++)for(let l=0;l<t;l++){let c=l*2*no/t,d=Math.min(o/A,1)*Fd(c),h=cA(c)*5.5*d,m=lA(c)*4.24*d,g=_n(h,m),p=QA(h-Kn(m))-qA(m),f=Ot(8229429).lerp(Ot(11912270),ZA(.36+.52*$n(h*2,m*2)+.18*g));if(p<.17&&(f=Ot(p<.02?4819582:11182200)),o>A){let S=(o-A)/19,y=$n(h*1.6+S*2,m*2)*.08,x=Cd(1-S,.58)*(1+y);g-=S*(1.55+_n(h,m))-.135*$n(h*1.8,m)*lA(no*S),h*=x,m*=x,f=Ot(5654072).lerp(Ot(10060392),ZA(y*10+.43+lA(S*55+h)*.085)),S<.16+y&&f.lerp(Ot(5202740),.68)}if(f.multiplyScalar(.86+.2*qe()),s.push(f.r,f.g,f.b),i.push(h,g,m),o>0){let S=o*t+l,y=o*t+(l+1)%t;r.push(S-t,y,S,y,S-t,y-t)}}let a=Zc(n,Dd(i,r,s),new wA({vertexColors:!0,roughness:.97,side:yt}));a.receiveShadow=!0,a.castShadow=!0}function H0(n){let e=[],t=[],A=[];for(let r=0;r<=170;r++)for(let s=0;s<=12;s++){let a=r/170*8.32-4.16,o=Kn(a)+(s/6-1)*(qA(a)+.118),l=Ot(3113589).lerp(Ot(9558203),.2+qe()*.17+.4*QA(s-6)/6);if(A.push(l.r,l.g,l.b),e.push(o,.047+qe()*.018,a),r&&s){let c=r*13+s;t.push(c-14,c-1,c,c-14,c,c-13)}}let i=Zc(n,Dd(e,t,A),new dn({vertexColors:!0,side:yt,shininess:35,specular:5338203}));i.receiveShadow=!0}var jn=class{constructor(e,t,A=!0){this.geo=e,this.root=t,this.shadows=A,this.list=[]}put(e,t,A,i,r,s,a,o=0,l=0,c=0){let u=new nt;u.compose(oA(e,t,A),new rA().setFromEuler(new zt(o,l,c,"YXZ")),oA(i,r,s)),this.list.push([u,new Ce(a)])}rod(e,t,A,i){let r=t.clone().sub(e),s=new nt;s.compose(e.clone().lerp(t,.5),new rA().setFromUnitVectors(oA(0,1,0),r.clone().normalize()),oA(A,r.length(),A)),this.list.push([s,new Ce(i)])}flush(){let e=new mr(this.geo,new Tr,this.list.length);this.list.forEach(([t,A],i)=>{e.setMatrixAt(i,t),e.setColorAt(i,A)}),e.castShadow=this.shadows,e.receiveShadow=!0,this.root.add(e),this.list=null}};function z0(n,e){let t=new jn(new _r(1,0),n),A=new jn(new Ri(1,0),n),i=new jn(new Ri(1,0),n,!1),r=new jn(new un(.72,1,1,6),n),s=new jn(new fn(1,1,1),n),a=[[-3.5,1.09,.86],[2.18,-1.97,.86],[-1.24,2.16,.83],[3.76,.64,.7]];function o(g,p){return a.every(([f,S,y])=>QA(g-f)>.79*y||QA(p-S)>.56*y)}function l(g,p,f,S=!1){let y=_n(g,p)-.052,x=(qe()-.5)*.27*f,b=oA(g,y,p),R=oA(g+x,y+f,p);r.rod(b,R,.046*f,5781794);let C=Ot(1853486).lerp(Ot(6652220),qe()),F=Ot(12937831).lerp(Ot(16504748),qe());for(let _=0;_<6;_++){let M=qe()*2*no,T=(_===0?.09:.17+qe()*.22)*f,P=oA(g+x+T*cA(M),y+f*(_===0?1.12:.6+qe()*.4),p+T*lA(M));r.rod(b.clone().lerp(R,.38+qe()*.25),P,f*.018,6177064);let I=(.13+qe()*.15)*f;for(let B=0;B<4;B++){let k=(S?F:C).clone().multiplyScalar(.63+qe()*.88),L=I*(.54+qe()*.5);A.put(P.x+(qe()-.5)*I*1.58,P.y+qe()*.14*f,P.z+(qe()-.5)*I*1.57,L,L*.73,L,k,qe()*.27,M)}}}for(let g=0;g<(e?1220:1960);g++){let p=qe()*11-5.5,f=qe()*8.4-4.2,S=Qc(p,f),y=QA(p-Kn(f))-qA(f);if(!(S>1||y<.03||!o(p,f))){if(S>.88||y<.16||f<-.95&&qe()<.21){let x=.046+qe()**2*(y<.2?.116:.375);t.put(p,_n(p,f)-x*.26,f,x,x*(1+qe()),x,Ot(7564110).lerp(Ot(12365195),qe()),qe(),qe()*4,qe())}y>.24&&(f<-1.4||S>.86||y<.53||$n(p*.76,f)>.37)&&qe()<.26&&l(p,f,.21+qe()**2*(f<.7?.95:.57),qe()<.092)}}for(let g=-3.72;g<3.94;g+=e?.064:.049)for(let p=-5.46;p<5.44;p+=e?.066:.052){if(Qc(p,g)>.938||!o(p,g)||QA(p-Kn(g))<qA(g)+.28)continue;let f=_n(p,g,!1),S=f*5.65%1;if(f<.23||S>.33||g<-2.12||$n(p*.9,g)>.53)continue;let y=_n(p,g),x=.043+.037*qe(),b=Ot(3433507).lerp(Ot(11651391),ZA(.26+$n(p*.58,g*.67)*.37+.29*qe()+y*.09));i.put(p,y+.038,g,x*1.18,x*1.26,x*1.07,b,0,qe()*6,0)}for(let g=0;g<430;g++){let p=qe()*8.02-4.01,f=Kn(p)+(qe()-.5)*qA(p)*1.9;i.put(f,.067,p,.003,.003,.006+qe()*.057,13102560,0,Math.cos(1.35*p)*.56)}let c=7553572,u=3621178;function d(g,p,f){let S=_n(g,p)+.15,y=(x,b,R,C,F,_,M)=>s.put(g+x*f,S+b*f,p+R*f,C*f,F*f,_*f,M);y(0,-.15,0,1.22,.31,.83,9925708),y(0,.01,0,1.31,.06,.94,c),y(0,.23,-.044,.93,.45,.55,15052390);for(let x=-2;x<=2;x++)for(let b of[-1,1])y(.267*x,.23,.354*b,.048,.47,.038,c),y(.234*x,.225,.241*b,.032,.46,.041,6436895),QA(x)<2&&y(.233*x,.22,.248*b,.14,.215,.031,4337441);for(let x of[-1,1]){for(let b=0;b<33;b++){let R=(b-16)/16,C=Cd(QA(R),4)*.119,F=oA(g+R*f*.592,S+(.77+C*.35)*f,p);for(let _=1;_<=4;_++){let M=_/4,T=oA(g+R*f*(.592+.168*M),S+f*(.774-.36*M+.112*M*M+C*M),p+.533*f*x*M);r.rod(F,T,.033*f,b%2?u:5462100),F=T}}y(0,.445,.43*x,1.45,.059,.091,c)}y(0,.816,0,1.29,.06,.065,u),l(g-.72*f,p+.07,.76*f,!0)}a.forEach(g=>d(...g));let h=1.3,m=Kn(h);for(let g of[-1,1]){let p=null;for(let f=-11;f<=11;f++){let S=f/11,y=oA(m+S*1.01,.49+.24*(1-S*S),h+g*.218);s.put(y.x,y.y-.246,y.z-g*.108,.105,.086,.25,12092753,0,0,-.43*S),f%2===0&&r.rod(y.clone().add(oA(0,-.24,0)),y,.024,c),p&&r.rod(p,y,.021,c),p=y}}for(let g of[t,i,r,A,s])g.flush()}function Id(){let n=new gA,e=new xA(-7,7,5,-5,.1,100),t=new Tt,A=innerWidth<850;n.add(t),k0(t,A),H0(t),z0(t,A);let i=new mn(16773062,2.08);i.position.set(-6,10,3),i.castShadow=!0,i.shadow.mapSize.set(A?1024:2048,A?1024:2048),Object.assign(i.shadow.camera,{left:-7,right:7,bottom:-7,top:7,near:.1,far:32}),i.shadow.bias=-35e-5,i.shadow.normalBias=.014,n.add(i,new Vn(16775142,10660483,1.81));let r=Zc(t,new qt(16,11),new Mt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){vec2 q=2.*v-1.;gl_FragColor=vec4(.196,.102,.048,.38*pow(max(0.,1.-dot(q,q)),3.));}"}));r.rotation.x=-no/2,r.position.y=-1.82;let s=[[-2.76,-.67],[2.1,-1.83],[-1.19,2.14]].map(([o,l],c)=>oA(o,_n(o,l)+[.17,.86,.86][c],l)),a=!0;return{scene:n,camera:e,render(o,l,c,u){let{width:d,height:h,islandYaw:m,islandPitch:g}=l,p=d/h<.84||d<740&&d/h<1.08,f=d/h,S=Math.min(h*(p?.092:.1),d*(p?.077:.058))*l.scale,y=p?0:d*.089,x=p?h*.099:h*.051;e.left=(-d/2-y)/S,e.right=(d/2-y)/S,e.top=(h/2+x)/S,e.bottom=(-h/2+x)/S,e.position.set(20*lA(m)*cA(g),20*lA(g)+.65,20*cA(m)*cA(g)),e.lookAt(0,.65,0),e.updateProjectionMatrix(),e.updateMatrixWorld(!0),u&&s.forEach((b,R)=>{let C=b.clone().project(e);u(R,(C.x+1)*d/2,(1-C.y)*h/2)}),o.shadowMap.enabled=!0,o.shadowMap.autoUpdate=!1,o.shadowMap.needsUpdate=a,o.render(n,e),a=!1}}}function Ud(n,e){let t=matchMedia("(prefers-reduced-motion: reduce)"),A={mode:"",id:0,scale:1,turn:0,tilt:0,islandYaw:.04,islandPitch:.49,zoom:1,panX:0,panY:0,parx:0,pary:0,aim:[.5,.5],width:innerWidth,height:innerHeight,motion:!t.matches,harvest:0,pull:0,goal:null,focus:0,since:0},i,r,s,a,o,l=0,c=0,u=0,d=0,h=0,m=0,g=1,p=0,f=!1,S=!1,y=0,x=1,b=!0,R=[],C,F,_=!1,M=!1,T={},P=null;function I(E){if(T[E])return T[E];let v=new Rr().load($A(E),()=>{b=!0,ht()},void 0,()=>e.error(E));return v.colorSpace=Bt,v.anisotropy=Math.min(4,i.capabilities.getMaxAnisotropy()),T[E]=v}let B=new gA,k=new xA(-1,1,.5,-.5,.01,20);k.position.set(0,0,5);let L=new mn(16771266,1.89),Z=new mn(16777164,2.25),G=new Vn(16644607,15063476,1.27);L.position.set(-2,4,3),Z.position.set(3,2,-1),B.add(L,Z,G),r=Md(I);function $(){f=!0,cancelAnimationFrame(c),c=0,document.body.classList.add("flat"),re(),n.style.display="none",(A.mode==="map"||A.mode==="island")&&$a(J),e.fallback()}try{let E={antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1},v=n.getContext("webgl2",E);v?(i=new Ni({...E,canvas:n,context:v}),i.outputColorSpace=Bt,i.autoClear=!1,i.shadowMap.type=Pr,i.setClearColor(0,0),n.addEventListener("webglcontextlost",O=>{O.preventDefault(),$()})):$()}catch(E){console.warn("3D not available",E),$()}function re(){let E=A.mode==="tea"?"tasting":yn();document.getElementById("backdrop").style.backgroundImage=`url("${$A(E+".webp")}")`}function xe(){if(A.width=innerWidth,A.height=innerHeight,re(),A.aim=r.coords[yn()][Ge[A.id].area],f){(A.mode==="map"||A.mode==="island")&&$a(J);return}let E=innerWidth/innerHeight;k.right=E/2,k.left=-E/2,k.updateProjectionMatrix();let v=Math.min(devicePixelRatio,innerWidth<800?1.7:1.65,Math.sqrt(309e4/(innerWidth*innerHeight)));i.setPixelRatio(v/x),i.setSize(innerWidth,innerHeight,!1),b=!0,ht()}let Pe=[],Ye=null,tt=80;function Xe(E,v,O){Pe[E]={x:v,y:O}}function J(E,v,O){let X=R[E];if(!X)return;let q=X._w/2,Q=X._h,fe=8,ie=q+fe,ye=A.width-q-fe,_e=tt+Q+3,Ae=A.height-74,oe=R.slice(0,E).map(K=>({left:K._x-K._w/2,right:K._x+K._w/2,top:K._y-K._h,bottom:K._y}));Ye&&oe.push(Ye);let Te=[ot(v,ie,ye),ie,ye],Me=[ot(O,_e,Ae),_e,Ae];for(let K of oe)Te.push(K.left-q-9,K.right+q+9),Me.push(K.top-8,K.bottom+Q+8);let ae=1/0,Le=Te[0],N=Me[0];for(let K of Te)for(let se of Me){if(K<ie||K>ye||se<_e||se>Ae)continue;let ue=(K-v)**2+1.12*(se-O)**2;if(!(ue>=ae)){for(let te of oe){let j=Math.min(K+q,te.right)-Math.max(K-q,te.left),ge=Math.min(se,te.bottom)-Math.max(se-Q,te.top);j>-5&&ge>-4&&(ue+=(j+6)*(ge+5)*1e6)}ue<ae&&(ae=ue,Le=K,N=se)}}X._x=Le,X._y=N,X.style.transform=`translate3d(${Le.toFixed(1)}px,${N.toFixed(1)}px,0) translate(-50%,-100%)`,X.style.visibility="visible"}function ee(){let E=document.querySelector(".basket-link svg").getBoundingClientRect();A.goal=[E.left+E.width/2,E.top+E.height/2]}function me(E){A.mode==="pick"&&!A.harvest&&A.motion&&!f&&(A.pull=E,D())}function Ie(){return!A.motion||f?0:(ee(),A.harvest=performance.now(),D(),Yc)}function Ee(){let E=document.querySelector(".intro"),v=document.querySelector("#header"),O=E?.getBoundingClientRect(),X=E?.querySelector(".start").getBoundingClientRect();Ye=O?A.mode==="island"&&A.width/A.height<.84?X:O:null,tt=v.getBoundingClientRect().bottom,R=Array.from(document.querySelectorAll("[data-pin]"));for(let q of R)q._w=q.offsetWidth,q._h=q.offsetHeight;if(C=document.querySelector("[data-bud]"),A.harvest&&ee(),F=document.querySelector("[data-space]"),F){let q=F.getBoundingClientRect();A.top3d=(q.top+q.height/2)/innerHeight,A.stageH=q.height/innerHeight}f&&$a(J),b=!0,ht()}function Qe(E){if(c=0,f||!A.mode||document.hidden||document.body.classList.contains("on-paper"))return;let v=l?E-l:20,O=A.motion?ot(1-Math.exp(-v*.009),.04,1):1,X=A.mode==="pick"?1:0,q=!!P||Math.abs(X-A.focus)>.001||Math.abs(g-A.zoom)>8e-4||Math.abs(h-A.panX)+Math.abs(m-A.panY)>8e-4||Math.abs(u-A.parx)+Math.abs(d-A.pary)>.035||M||A.harvest||A.motion&&A.mode!=="island"&&E-A.since<1e3,Q=A.mode==="island"||!A.motion||S;if(!(!b&&!q&&Q)){if(!b&&v<(q?14:innerWidth<850?48:33)){ht();return}!b&&v>76&&v<600&&q&&x<1.36&&(y++,y>=24&&(x=1.38,xe()));try{if(l=E,b=!1,p+=A.motion?Math.min(v,60)*.001:0,P){let fe=A.motion?ot((E-P.at)/640,0,1):1;A.turn=P.from+Math.PI*fe*fe*(3-2*fe),fe>=1&&(P=null)}A.focus=Jt(A.focus,X,O),A.zoom=Jt(A.zoom,g,O),A.panX=Jt(A.panX,h,O),A.panY=Jt(A.panY,m,O),A.parx=Jt(A.parx,u,O*.7),A.pary=Jt(A.pary,d,O*.7),i.clear(),A.mode==="island"?(o||(o=Id()),o.render(i,A,p,Xe)):r.get(A.mode==="tea"?"tasting":yn()).render(i,A,v,p,A.mode==="map"?Xe:null),(A.mode==="map"||A.mode==="island")&&Pe.forEach((fe,ie)=>J(ie,fe.x,fe.y)),s&&(s.root.visible=!1),a&&(a.root.visible=!1),(A.mode==="tea"||A.mode==="pick")&&(A.mode==="pick"?(s||(s=bd(I),B.add(s.root)),s.root.visible=!0,s.update(A,p,E),C&&(C.style.transform=`translate3d(${A.budPos[0]}px,${A.budPos[1]}px,0) translate(-50%,-50%)`,A.focus>=.98&&!C.classList.contains("settled")&&C.classList.add("settled"))):(a||(a=Rd(I),B.add(a.root)),a.root.visible=!0,a.update(A,p,E)),i.clearDepth(),i.render(B,k)),!S&&(q||!Q)&&ht()}catch(fe){console.error(fe),$()}}}function ht(){!f&&!c&&A.mode&&!document.hidden&&(c=requestAnimationFrame(Qe))}function D(){b=!0,ht()}function st(){P=null,h=m=0,g=1,A.islandYaw=.04,A.islandPitch=.49,A.scale=1,A.turn=A.tilt=0,D()}function Ne(E,v,O=!1){let X=A.mode!==E;S=O,A.since=performance.now(),A.harvest=0,A.pull=0,A.goal=null,A.id=v,P=null,!f&&(E==="tea"||E==="pick")&&(I("tea/"+v+"-0.webp"),I("tea/"+v+"-4.webp"),I("tasting.webp")),A.aim=r.coords[yn()][Ge[v].area],X&&E!=="map"&&E!=="pick"&&(A.focus=0,st()),(E!==A.mode||E==="tea")&&(A.turn=A.tilt=0,A.scale=1),X&&E==="map"&&A.mode!=="pick"&&st(),A.mode=E,X&&re(),Ee()}function we(E){if(!f){if(A.mode==="map"){g=ot(g*E,1,2.42);let v=r.get(yn()),O=Math.max(0,.5-.5/(v.sx*g/A.zoom)),X=Math.max(0,.5-.5/(v.sy*g/A.zoom));h=ot(h,-O,O),m=ot(m,-X,X),g===1&&(h=m=0),e.zoom(g,1,2.42)}else if(A.mode==="tea"||A.mode==="island"){let v=A.mode==="tea"?1.29:1.56;A.scale=ot(A.scale*E,.73,v),e.zoom(A.scale,.73,v)}D()}}function ve(E,v){if(!f){if(A.mode==="map"){let O=r.get(yn());h=ot(h-E/(innerWidth*O.sx),-O.limitX,O.limitX),m=ot(m-v/(innerHeight*O.sy),-O.limitY,O.limitY)}else A.mode==="island"?(A.islandYaw-=E*.008,A.islandPitch=ot(A.islandPitch+v*.005,.21,1.24)):(P=null,A.turn+=E*.012,A.tilt=ot(A.tilt+v*.006,-.76,.79),A.mode==="pick"&&(A.turn=ot(A.turn,-1.32,1.32)));D()}}let je=new Map,pe=0,Oe=!1;function _t(){let[E,v]=[...je.values()];return Math.hypot(E.x-v.x,E.y-v.y)}n.addEventListener("pointerdown",E=>{S||A.harvest||E.button>0||(n.setPointerCapture(E.pointerId),je.set(E.pointerId,{x:E.clientX,y:E.clientY,sx:E.clientX,sy:E.clientY}),je.size===1?(Oe=!1,M=!1):(Oe=!0,pe=_t()))}),window.addEventListener("pointermove",E=>{if(f||S||A.harvest)return;let v=je.get(E.pointerId);if(!v){E.pointerType==="mouse"&&A.motion&&(u=E.clientX/innerWidth*2-1,d=E.clientY/innerHeight*2-1,A.mode!=="island"&&ht());return}let O=E.clientX-v.x,X=E.clientY-v.y;if(v.x=E.clientX,v.y=E.clientY,je.size>1){let q=_t();pe>8&&q>8&&we(q/pe),pe=q;return}!M&&Math.hypot(v.x-v.sx,v.y-v.sy)<8||(M=!0,n.classList.add("drag"),ve(O,X))});function pt(E){if(je.has(E.pointerId)){if(!M&&!Oe&&E.type==="pointerup"&&!S){let v=E.clientX,O=E.clientY;if(A.mode==="pick"&&A.budPos&&Math.hypot(v-A.budPos[0],O-A.budPos[1])<Math.min(A.width*.25,A.height*.175))e.pluck();else if(A.mode==="map"||A.mode==="island"){let X=Pe.map(Q=>Math.hypot(Q.x-v,(Q.y-O)*1.12)),q=Math.min(...X);q<Math.min(A.width*.116,A.height*.13)&&e.area(X.indexOf(q))}}je.delete(E.pointerId),je.size||(M=!1,n.classList.remove("drag"),D())}}return n.addEventListener("pointerup",pt),n.addEventListener("pointercancel",pt),n.addEventListener("wheel",E=>{S||A.mode==="pick"||(E.preventDefault(),we(Math.exp(-ot(E.deltaY,-120,120)*.0027)))},{passive:!1}),t.addEventListener("change",()=>{A.motion=!t.matches,D()}),window.addEventListener("resize",()=>{xe(),Ee()}),document.addEventListener("visibilitychange",()=>{document.hidden||D()}),document.fonts.ready.then(Ee),xe(),{flip(){P||(P={from:A.turn,at:performance.now()},D())},motion:()=>A.motion,toggleMotion(){A.motion=!A.motion,u=d=0,D()},enter:Ne,reset:st,zoom:we,rotate:ve,refreshAnchors:Ee,pull:me,harvest:Ie,isFlat:()=>f,pause(E){S=E,D()},getZoom:()=>A.mode==="map"?g:A.scale}}var qc=new Map;function Bd(n,e,t,A=!1){let i=n.getContext("2d");if(A)i.setTransform(.75,-.07,.05,.68,256,89);else{n.width=1050,n.height=810;let y=t?-1:1;if(i.scale(2,2),i.translate(t?218:307,202),i.scale(y,1),qc.has(e)){i.drawImage(qc.get(e),-307,-202,525,405);return}}let r=vn(923+e*913),s=2*Math.PI,a=(y,x)=>y+(x-y)*r(),o=(y,x,b,R)=>{i.fillStyle=R,i.beginPath(),i.arc(y,x,b,0,s),i.fill()};function l(y,x,b,R,C,F,_,M){i.lineWidth=_,i.strokeStyle=M,i.beginPath(),i.moveTo(y,x),i.quadraticCurveTo(b,R,C,F),i.stroke()}function c(y,x,b,R,C,F,_,M){let T=y,P=x;for(let I=1;I<=28;I++){let B=I/28,k=1-B,L=k*k*y+2*k*B*b+B*B*C,Z=k*k*x+2*k*B*R+B*B*F;l(T,P,T,P,L,Z,_*(1-.92*B)*(1+r()*.15),M),T=L,P=Z}}function u(y,x,b,R,C,F,_,M,T=!0){i.save(),i.translate(y,x),i.rotate(Math.atan2(R-x,b-y));let P=Math.hypot(R-x,b-y),I=L=>Math.sin(L*Math.PI)*F,B=L=>Math.pow(Math.max(Math.sin(L*Math.PI),0),.82)*C*(.6+.68*L),k=i.createLinearGradient(0,-C*.8,P*.3,C+F*.68);k.addColorStop(0,M),k.addColorStop(.48,_),k.addColorStop(.96,M),i.beginPath(),i.moveTo(0,0);for(let L of[-1,1])for(let Z=0;Z<=56;Z++){let G=(L===1?56-Z:Z)/56;i.lineTo(G*P,I(G)+L*B(G)*a(.89,1.06))}i.closePath(),i.fillStyle=k,i.fill(),i.lineWidth=.42,i.strokeStyle=M,i.stroke(),i.clip();for(let L=0;L<92;L++){let Z=r();o(Z*P,I(Z)+a(-C,C),a(.24,2),r()<.62?"#fbf4da21":"#42391b0e")}if(T){for(let L=1;L<=10;L++){let Z=L/12;for(let G of[-1,1]){let $=Z+r()*.04;l(P*$,I($),P*($+.074),I($+.07)+G*C*.25,P*($+.18),I($+.18)+G*C*.97,.5,"#fffdd684")}}for(let L=0;L<24;L++)l(P*L/24,I(L/24),P*(L+.5)/24,I((L+.5)/24),P*(L+1)/24,I((L+1)/24),1.05-L/31,"#fff4d9b8")}else for(let L=0;L<24;L++){let Z=a(-C,C);l(0,0,P*.32,F*1.9+1.7*Z,P,r()*4,.55,L%3?"#fff9ce36":"#49351b21")}i.restore()}function d(y,x,b,R=!1){i.save(),i.translate(y,x),i.rotate(a(-.7,.7));let C=R?5:a(8,12);for(let F=0;F<C;F++){let _=F*s/C+r()*.19,M=b*a(.67,1.32);u(0,0,M*Math.cos(_),M*Math.sin(_),b*a(.122,.225),a(-.21,.18)*b,"#fffdf2ed",R?"#b9ab78c2":"#c3ac69a9",!1)}o(0,0,b*.132,"#9a6217e3");for(let F=0;F<23;F++){let _=r()*s,M=r()*b*.22;o(Math.cos(_)*M,Math.sin(_)*M,b*a(.02,.059),F%3?"#cc8f25dc":"#78431dcc")}if(R)for(let F=0;F<14;F++)o(a(0,b*.36),a(-.1*b,b*.11),a(.4,1.05),"#793927ae");i.restore()}function h(y,x,b,R,C,F,_,M,T){c(y,x,b,R,C,F,3.6,"#695029ba");for(let P=1;P<_;P++){let I=(P+r()*.6)/(_+1),B=1-I,k=B*B*y+2*B*I*b+I*I*C,L=B*B*x+2*B*I*R+I*I*F,Z=Math.atan2(B*(R-x)+I*(F-R),B*(b-y)+I*(C-b)),G=P%2?1:-1,$=Z+a(.45,1.14)*G,re=M*a(.65,1.29)*(1.1-I*.42);u(k,L,k+re*Math.cos($),L+re*Math.sin($),re*a(.128,.228),re*a(-.14,.2),...T[P%T.length])}}function m(y,x,b,R,C){let F=Math.atan2(R-x,b-y);c(y,x,(y+b)*.5,(x+R)*.5-10,b,R,3.1,"#54472cca");for(let _=0;_<103;_++){let M=r(),T=F+(_%2?1:-1)*a(.06,1.43),P=y*(1-M)+b*M,I=x*(1-M)+R*M-18*M*(1-M),B=C*a(.28,1.26);c(P,I,P+.43*B*Math.cos(T),I+.53*B*Math.sin(T)-2,P+Math.cos(T)*B,I+Math.sin(T)*B,a(.65,1.95),["#354833bb","#46512ccc","#5e5c31a6","#8a793e9f"][_%4])}}i.lineCap="round",i.save(),A&&(i.globalAlpha=0);for(let y=0;y<8;y++){let x=[157,159,169,164,176,174,158,166][y],b=r()*s,R=y===0?s:a(.43,3.4),C=r()*s;for(let F=0;F<R;F+=.02){let _=F+b,M=x+Math.sin(2*_+C)*2+Math.sin(5*_+C)*.62;y&&r()<.14||l(Math.cos(_)*M,Math.sin(_)*M,Math.cos(_+.01)*M,Math.sin(_+.01)*M,Math.cos(_+.021)*M,Math.sin(_+.021)*M,a(.27,.89),y?"#a5803a40":"#9d772e6a")}}for(let y=0;y<200;y++){let x=r()*s,b=a(144,192);o(Math.cos(x)*b,Math.sin(x)*b,.2+Math.pow(r(),8)*1.32,"#ae803354")}i.restore();let g=[["#879069e2","#344529dd"],["#b3aa76ea","#746b39ca"],["#8f9959e1","#445733ec"]],p=[["#b0996ed1","#804620dc"],["#ba965ccf","#6f512ad6"],["#c7ae76cc","#936232bd"]];if(e===0){c(-62,133,-164,132,-250,-59,6,"#604125c7"),c(-61,133,-162,122,-250,-59,2,"#503921b7"),h(-117,105,-223,52,-203,-102,9,53,p),h(-144,90,-178,96,-266,52,6,36,p),c(-180,52,-203,6,-268,-95,2.6,"#643e24c0"),c(-214,-8,-234,-26,-276,-29,2,"#714929da");for(let[y,x]of[[-271,-27],[-240,-52],[-263,-81],[-215,-70]])for(let b=0;b<4;b++)o(y+a(-5,5),x+a(-5,5),a(1,2.7),"#97572abd")}else if(e===1||e===3)c(-64,135,-213,85,-223,-66,6,"#725938f1"),m(-128,95,-235,59,32),m(-186,48,-215,-74,43),m(-181,48,-254,-8,35),m(-191,25,-163,-62,30),e===3&&(d(-243,34,15),d(-229,55,13),d(-159,100,11));else if(e===2)h(-83,121,-219,77,-212,-88,8,72,g),h(-92,119,-188,106,-249,35,5,44,g),u(-212,-88,-233,-142,7,-4,"#e3d9b1e7","#7e854bcc"),d(-208,-42,24),d(-245,60,18);else if(e===4){h(-60,119,-201,133,-226,-19,8,50,g);for(let[y,x,b]of[[-209,-71,19],[-188,-45,14],[-242,-21,25],[-209,37,20],[-173,61,14],[-246,84,12],[-255,-63,10]])c(-139,99,-210,76,y,x,1.7,"#7e7a38ce"),d(y,x,b)}else{for(let[y,x,b,R]of[[-273,-8,5,-40],[-182,-85,6,-20],[-254,-95,4,-12],[-282,24,7,-32],[-217,-58,7,17],[-220,49,4,-12],[-175,-35,6,-33]])u(-108,122,y,x,b,R,"#929764dd","#374b30e0",!1);c(-112,128,-228,40,-214,-103,3.3,"#627040c9"),c(-180,37,-199,-13,-245,-41,1.86,"#64743ce6"),c(-204,-22,-204,-46,-183,-59,1.73,"#64743ce6"),d(-245,-44,34,!0),d(-185,-61,23,!0),u(-214,-101,-225,-134,5,-1,"#c1bd7cc9","#737b43f6",!1),d(-206,12,23,!0)}if(A)return;let f=document.createElement("canvas");f.width=n.width,f.height=n.height;let S=f.getContext("2d");t&&(S.translate(n.width,0),S.scale(-1,1)),S.drawImage(n,0,0),qc.set(e,f)}var G0=`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><g fill="#514623">
<path d="M635,-25Q435,91 167,98Q389,99 628,-2M513,40Q420,60 320,14Q420,69 513,46M583,13Q510,148 341,235Q525,150 591,17M352,83Q258,147 137,168Q248,148 361,82"/>
<path d="M317 86Q231 20 125 34Q232 44 256 78Q291 94 317 86M242 91Q227 75 160 105Q148 114 79 118Q149 122 242 91M226 144Q145 132 97 155Q169 147 186 150Q208 152 226 144M205 150Q169 156 118 236Q163 197 186 183L219 149M290 120Q229 171 238 253Q239 231 276 175Q294 144 290 120"/>
<path d="M471 54Q407 70 344 178Q394 148 418 103Q438 64 471 54M419 48Q356 15 256 -69Q296 -2 329 13Q363 39 419 48M556 75Q493 70 459 103Q489 99 504 93Q527 82 556 75M478 135Q439 134 338 205Q371 200 419 170Q444 154 478 135M453 158Q423 161 407 206Q386 268 345 297Q414 264 453 158M498 120Q491 213 431 353Q480 291 490 234Q510 154 498 120M553 75Q526 150 579 276Q575 241 573 180Q581 108 553 75"/>
</g></svg>`;function Ld(n){n.style.setProperty("--shade",'url("data:image/svg+xml,'+encodeURIComponent(G0)+'")')}var Od=[["#763006","#c36a12","#ffa936","#ffdc80"],["#8f4e0e","#d08c25","#f7be52","#ffeaaa"],["#9b4e17","#d38a39","#ffc360","#ffe7a6"],["#975108","#d58916","#ffc43c","#fff0a4"],["#6f2109","#b3490d","#ef8120","#ffc757"],["#9f570b","#db921c","#ffca45","#fff1a0"]],V0=[.851,.727,.54],Jc=n=>-.786+.786*Math.pow(n/.981,2.64),X0=`
varying vec3 vP;
varying vec3 vN;
void main(){
 vP=position;
 vN=normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,kd=`
varying vec3 vP;
varying vec3 vN;
uniform float seed;
uniform float side;
uniform float fill;
float hash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
 q+=dot(q,q.yzx+19.19);
 return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float sq(float x){return x*x;}
float bell(float x){return exp(-x*x);}
float dash(float x,float w){return 1.-smoothstep(w*.28,w,abs(x));}
float glint(vec2 p,vec2 d){return exp(-dot(p/d,p/d));}
`,W0=kd+`
void main(){
 vec2 p=vP.xz;
 float r=length(p);
 float h=vP.y;
 float a=atan(p.y,p.x);
 vec3 N=normalize(vN);
 float n=noise(p*31.+seed);
 float speck=hash(gl_FragCoord.xy);
 float tint=(n-.5)*.03+(noise(p*154.)-.5)*.041+(speck-.5)*.025;
 float fleck=smoothstep(.854,.98,noise(p*97.3))*(.2+.8*speck);
 float hand=sin(a*9.3+h*24.)*.003+sin(205.*h+n*.5)*.003;
 vec2 light=normalize(vec2(-.64,-.76));
 float lit=dot(p/r,light);
 float curve=pow(max(0.,1.+h*1.25),2.);
 // The translucent body has a cool shadow and an ivory rim.
 float shade=.42+.26*curve-.3*lit+.06*cos(4.*a-1.)-.035*sin(180.*h);
 vec3 porcelain=mix(vec3(.60,.625,.55),vec3(1.,.993,.951),smoothstep(-.11,1.,shade));
 float d=r-fill;
 porcelain=mix(porcelain,vec3(.99,.73,.37),.45*bell(d/.055));
 porcelain+=vec3(.082,.075,.06)*bell((d-.038)/.03)*max(-lit,0.);
 porcelain-=vec3(.074,.071,.052)*bell((d-.004)/.013);
 porcelain+=.11*dash(lit-.94,.06)*smoothstep(.48,.93,r)+.045*dash(lit+.52,.09);
 if(r>.974&&h<-.016){
  porcelain=mix(vec3(.39,.39,.30),vec3(.9,.87,.765),.5+.45*lit);
 }
 // A turned lip with a fine hand-painted iron line.
 float band=r+hand*.25;
 porcelain*=1.-.065*dash(band-.934,.008);
 porcelain=mix(porcelain,vec3(.438,.408,.256),.61*dash(band-.949,.0048));
 if(h>-.037){
  porcelain=mix(porcelain,vec3(.99,.985,.92),smoothstep(-.037,-.016,h));
  porcelain+=.055*lit;
  float gold=smoothstep(-.0125,-.009,h+hand*.3);
  vec3 iron=mix(vec3(.31,.178,.065),vec3(.78,.616,.351),.51+.3*cos(a*7.)+.12*n);
  iron+=.36*dash(h+.002,.003)+.54*pow(abs(sin(a*3.+.74)),40.)+.12*lit;
  porcelain=mix(porcelain,iron,gold);
  porcelain+=.085*pow(max(0.,N.y),12.);
 }
 porcelain+=tint+.5*hand-fleck*.18;
 gl_FragColor=vec4(porcelain,1.);
}`,Y0=kd+`
uniform float time;
uniform vec2 origin;
uniform vec3 dark;
uniform vec3 amber;
uniform vec3 honey;
uniform vec3 gold;
float glare(vec2 uv,float t){
 vec2 p=uv+vec2(.345+side*.099,-.485+side*.094);
 p+=.013*vec2(sin(p.x*15.+p.y*3.),cos(p.y*13.+.5))*side;
 p.x+=side*.11*p.y;
 p.y+=.023*noise(p*13.+t);
 p*=1.+.125*side;
 p=mat2(.944,.33,-.33,.944)*p;
 p.y-=.26*p.x*p.x;
 p.x+=p.y*.115;
 float frame=dash(p.x,.345)*dash(p.y,.23);
 float glass=(1.-smoothstep(.24,.28,abs(p.x)))*(1.-smoothstep(.126,.17,abs(p.y)));
 float bars=1.-.70*dash(p.x-.078,.015)-.46*dash(p.y+.035,.016);
 float branches=.74+.26*noise(p*21.+t);
 return (frame*.24+glass*branches*bars*.61)*(1.-side*.18);
}
void main(){
 vec2 uv=vP.xy;
 float radial=length(uv);
 float d=length(uv-origin);
 float envelope=bell((d-time*1.58)/.36)*max(1.-time*.54,0.);
 float wave=envelope*sin(29.*d-46.*time);
 float fade=(1.-smoothstep(.97,1.,radial));
 vec2 p=uv+.026*wave*(uv-origin)/(d+.001)*fade;
 float r=length(p),a=atan(p.y,p.x);
 float light=dot(p,vec2(.72,-.696));
 float dust=hash(gl_FragCoord.xy);
 float grain=(noise(p*58.)-.5)*.013+(dust-.5)*.017;
 float cloudy=noise(p*2.4+seed)-.5;
 float depth=1.-smoothstep(.535,.9,fill);
 // Path length through the infusion, then the reflected light from the far wall.
 float f=.35+.235*light+.40*pow(r,2.)+.08*cloudy+.12*depth;
 f+=.07*sin(1.7*p.x+.78*p.y+seed)*r;
 f+=.2*bell((r-.77)/.24)*max(0.,light);
 f+=.022*wave;
 vec3 c=mix(dark,amber,smoothstep(-.1,.52,f));
 c=mix(c,honey,smoothstep(.44,.91,f));
 c=mix(c,gold,smoothstep(.8,1.24,f));
 c=mix(c,gold,.31*depth);
 c+=.038*bell((r-.49)/.087)*(1.-smoothstep(.025,.39,light));
 c+=vec3(.17,.11,.028)*glint(p-vec2(.34,-.37),vec2(.39,.23));
 c+=vec3(.04,.068,.04)*pow(max(light,0.),2.)*bell((r-.87)/.04);
 float film=glare(p,seed)+.56*glint(p-vec2(-.695,.42),vec2(.13,.095));
 c=mix(c,vec3(1.,.995,.925),clamp(film*(.57+depth*.06),0.,1.));
 float ring=r+.002*noise(p*14.+seed);
 c=mix(c,dark,.61*bell((ring-.981)/.014));
 c=mix(c,gold,.49*bell((ring-.947)/.012));
 float gl=pow(.51+.49*sin(a*4.+.52),8.)+.6*pow(.51+.49*sin(13.*a+.6),10.);
 c+=vec3(.9,.87,.75)*gl*(.84*dash(ring-.966,.008)+.56*dash(ring-.993,.008));
 // A few tiny air bubbles caught by the meniscus.
 for(int i=0;i<10;i++){
   float k=float(i);
   float b=seed*.82+.058*k+hash(vec2(k,seed))*.066;
   float rad=.006+.022*pow(hash(vec2(seed,k)),2.);
   vec2 diff=(p-(.966-rad)*vec2(cos(b),sin(b)))/rad;
   float bd=length(diff);
   c*=1.-.49*bell((bd-.81)/.28);
   c+=.89*glint(diff-vec2(-.39,.42),vec2(.37,.35))+.32*bell((bd-.94)/.21);
 }
 c=mix(c,vec3(dot(c,vec3(.28,.59,.13))),.085);
 c+=grain+smoothstep(.99,1.,noise(uv*143.))*.09;
 gl_FragColor=vec4(c,1.);
}`;function Q0(){let n=document.createElement("canvas"),e={alpha:!0,antialias:!0,powerPreference:"low-power"},t=n.getContext("webgl2",e);if(!t)return null;let A=new Ni({...e,canvas:n,context:t});A.setSize(620,620,!1),A.setScissorTest(!0);let i=new gA,r=new xA(-1.024,1.024,1.026,-1.022,.01,13);r.position.set(0,6.4,2.48),r.lookAt(0,-.024,0);let s={side:{value:0},seed:{value:1},fill:{value:1},time:{value:3},origin:{value:new de(-.24,.13)}};for(let u of["dark","amber","honey","gold"])s[u]={value:new U};let a=u=>new Mt({uniforms:s,vertexShader:X0,fragmentShader:u,side:yt}),o=[[0,-.87],[.36,-.87],[.403,-.852],[.412,-.807],[.48,-.745],[.62,-.661],[.81,-.45],[.9,-.29],[.984,-.09],[1,-.027],[.999,-.016],[.997,-.008],[.991,-.003],[.985,-.004],[.98,-.012]];for(let u=0;u<=66;u++){let d=.969*(1-u/66);o.push([d,Jc(d)])}let l=new kn(o.map(([u,d])=>new de(u,d)),200);i.add(new it(l,a(W0)));let c=new it(new On(1,200),a(Y0));return c.rotation.x=-Math.PI/2,i.add(c),(u,d,h,m)=>{if(t.isContextLost())return!1;s.side.value=u.closest(".serving").dataset.side==="1"?1:0,s.fill.value=h,s.time.value=m,s.seed.value=[1.1,3.5,2.86,4.11,1.73,5.8][d];for(let[S,y]of["dark","amber","honey","gold"].entries()){let x=parseInt(Od[d][S].slice(1),16);s[y].value.set(x>>16,x>>8&255,x&255).multiplyScalar(1/255)}c.scale.setScalar(h+.001),c.position.y=Jc(h);let p=m<=1.22?Math.min(262,u.width):Math.min(620,Math.max(270,Math.ceil(u.width*1.45)));A.setViewport(0,0,p,p),A.setScissor(0,0,p,p),A.render(i,r);let f=u.getContext("2d");return f.imageSmoothingQuality="high",f.clearRect(0,0,u.width,u.height),f.drawImage(n,0,620-p,p,p,0,0,u.width,u.height),!0}}function Z0(n,e,t,A){let i=n.getContext("2d"),[r,s,a,o]=Od[e];i.save(),i.clearRect(0,0,n.width,n.height),i.scale(n.width/600,n.height/600),i.translate(300,301),i.scale(1,.935);let l=(d,h,m,g)=>{i.beginPath(),i.arc(d,h,m,0,Math.PI*2),i.fillStyle=g,i.fill()},c=(d,...h)=>(h.forEach(([m,g])=>d.addColorStop(m,g)),d);l(0,0,294,c(i.createLinearGradient(-180,-250,145,255),[0,"#755437"],[.3,"#e4c889"],[.76,"#765025"],[.94,"#dabb8a"],[1,"#715236"])),l(0,0,290,"#fffcea"),l(0,0,283,"#aa976a"),l(0,0,281,c(i.createLinearGradient(-240,-214,164,209),[0,"#bec2ae"],[.24,"#a3aa9b"],[.68,"#f8efd7"],[1,"#fffbf0"]));let u=t*293;i.translate(0,-Jc(t)*113),i.scale(u/250,u/250),l(0,0,251,r),l(0,0,249,c(i.createRadialGradient(-72,-86,23,-24,-27,328),[0,r],[.49,s],[.83,a],[1,o])),i.lineWidth=3,i.strokeStyle=o,i.beginPath(),i.arc(0,0,242,0,6.29),i.stroke(),i.lineWidth=2,i.strokeStyle="#fff6e2c7",i.beginPath(),i.arc(0,0,239,3.14,3.63),i.stroke(),A<1.2&&(i.strokeStyle="rgba(255,248,200,"+.3*(1-A/1.2)+")",i.beginPath(),i.arc(0,0,198*A,0,Math.PI*2),i.stroke()),i.translate(n.closest(".serving").dataset.side==="1"?-128:-98,-126),i.rotate(-.31),i.fillStyle="#fffff95c";for(let d of[-55,5])for(let h of[-33,0])i.fillRect(d,h,55,29);i.restore()}var io,ti=0,Nd=!1,ei=new Map,Hd=new WeakMap;function zd(n){ti=0;for(let[e,t]of ei){if(!e.isConnected){ei.delete(e);continue}let A=t.motion?Math.max(0,(n-t.at)/1e3):2,i=Math.min(A/.48,1),r=t.start+(t.end-t.start)*(i*i*(3-2*i));Hd.set(e,r);let s=!1;try{s=io?.(e,t.id,r,A)}catch{io=null}s||Z0(e,t.id,r,A),e.dataset.method=s?"webgl":"2d",A>1.22&&ei.delete(e)}ei.size&&(ti=requestAnimationFrame(zd))}function ro(n,e,t,A,i){if(!Nd&&(Nd=!0,!document.body.classList.contains("flat")))try{io=Q0()}catch{io=null}if(i==="hover"&&ei.has(n))return;if(i==="enter"){let a=Math.min(620,Math.round(n.clientWidth*Math.min(2,devicePixelRatio*1.3)));a>20&&(n.width=n.height=a)}let r=V0[t],s=i==="phase"?Hd.get(n)??r:r;ei.set(n,{start:s,end:r,motion:A,id:e,at:performance.now()}),ti||(ti=requestAnimationFrame(zd))}function Gd(){ti&&cancelAnimationFrame(ti),ei.clear(),ti=0}var Kc=["nose","taste","finish"],ao=(n,e=0)=>"compare/"+n.map(t=>Ge[t].slug).join("/")+(e?"/"+Kc[e]:""),so=()=>!document.body.classList.contains("still")&&!matchMedia("(prefers-reduced-motion: reduce)").matches,jc=[[0,5],[1,4],[2,3],[0,4],[3,5],[1,2],[0,3],[2,4],[1,5],[0,2],[1,3],[4,5],[0,1],[2,5],[3,4]];function q0([n,e]){let t=jc.findIndex(A=>A.includes(n)&&A.includes(e));return jc[(t+1)%jc.length].slice()}function Vd(n,e){let t=T=>n.querySelector(T),A=T=>t('[data-side="'+T+'"]'),i=T=>T.focus({preventScroll:!0}),r=null,s=!1,a=null,o=!1,l=!1,c=!1,u=0,d=!1,h=3600;function m(T){c=T,t(".tea-table").classList.toggle("explained",T);for(let P of n.querySelectorAll(".flavour-toggle"))P.setAttribute("aria-expanded",String(T)),P.setAttribute("aria-label",(T?"\u6536\u8D77":"\u5C55\u5F00")+"\u4E24\u676F\u54C1\u996E\u77ED\u53E5"),P.nextElementSibling.hidden=!T}function g(T=!1){clearTimeout(u),d=T&&l,l=!1;let P=t(".play-round");P&&(P.setAttribute("aria-pressed","false"),P.querySelector("span").textContent=d?"\u7EE7\u7EED":"\u54C1\u4E00\u8F6E",P.setAttribute("aria-label",d?"\u7EE7\u7EED\u81EA\u52A8\u54C1\u9274":"\u81EA\u52A8\u54C1\u4E00\u8F6E\uFF0C\u4ECE\u95FB\u9999\u5230\u4F59\u97F5"),t(".tea-table").classList.remove("playing"))}function p(){if(l){g(!0);return}let T=d;d=!1,l=!0;let P=t(".play-round");P.setAttribute("aria-pressed","true"),P.setAttribute("aria-label","\u6682\u505C\u81EA\u52A8\u54C1\u9274"),P.querySelector("span").textContent="\u6682\u505C",m(!0),t(".tea-table").classList.add("playing");function I(B){if(!(!l||e.view!=="compare")){if(B===3){g();return}e.phase!==B?b(B,!1,!0):(S(0,"phase"),S(1,"phase"),f()),u=setTimeout(()=>I(B+1),h)}}I(T?e.phase:0)}document.addEventListener("visibilitychange",()=>{l&&document.hidden&&g(!0)});function f(){history.replaceState(history.state,"","#"+ao(e.pair,e.phase)),t("#sensory-status").textContent=bf(e)}function S(T,P="enter",I=0){let B=A(T),k=Ge[e.pair[T]],L=so(),Z=B.querySelector(".cup-art"),G=B.querySelector(".tea-label");P!=="phase"&&(B.dataset.tea=k.id,G.firstChild.nodeValue=k.name,G.classList.toggle("long",k.name.length>4),B.querySelector(".area-mark").textContent=_l(k.id),B.querySelector(".chooser").setAttribute("aria-label","\u66F4\u6362"+(T?"\u53F3":"\u5DE6")+"\u4FA7\u8336\u54C1\uFF0C\u5F53\u524D\u4E3A"+k.name),Bd(Z.querySelector(".botanical"),k.id,T));let $=B.querySelector(".flavours"),re=B.querySelector(".sip-line");if(re.textContent=Ml(k.id,e.phase),$.innerHTML=Sl(k.id,e.phase),$.setAttribute("aria-label",k.name+"\u7684"+Cn[e.phase]),P!=="swap"&&ro(B.querySelector(".vessel"),k.id,e.phase,L,P),!L)return;let xe="cubic-bezier(.18,.76,.2,1)";for(let Pe of[B,Z,$,G,re])for(let Ye of Pe.getAnimations())Ye.id==="pour"&&Ye.cancel();if(P==="phase")for(let Pe of[$,re])Pe.animate([{transform:"translateY(7px)",opacity:.1},{transform:"translateY(0)",opacity:1}],{id:"pour",duration:410,delay:50,fill:"backwards",easing:xe});else if(P==="swap"){let Pe=B.parentElement.clientWidth-B.offsetWidth,Ye=T?-1:1,tt=[0,.18,.38,.5,.62,.82,1].map(Xe=>{let J=Math.sin(Math.PI*Xe);return{offset:Xe,transform:`translate(${(1-Xe)*Pe*Ye}px,${J*Ye*48}%) scale(${1-J*.25})`}});Z.animate(tt,{id:"pour",duration:575,easing:"cubic-bezier(.47,.03,.22,1)"});for(let Xe of[G,$,re,B.querySelector(".area-mark")])Xe.animate([{opacity:0},{opacity:1}],{id:"pour",duration:260,easing:xe,delay:290,fill:"backwards"})}else{let Pe=I||(T?1:-1);B.animate([{transform:`translateX(${Pe*(P==="enter"?8:28)}px)`,opacity:.22},{transform:"none",opacity:1}],{id:"pour",duration:P==="enter"?530:390,easing:xe})}}let y=typeof ResizeObserver=="function"?new ResizeObserver(T=>{for(let P of T){let I=P.target;if(!I.isConnected||P.contentRect.width<20)continue;let B=Math.min(620,Math.round(P.contentRect.width*Math.min(2,devicePixelRatio*1.3)));Math.abs(I.width-B)>3&&(I.width=I.height=B,ro(I,+I.closest(".serving").dataset.tea,e.phase,!1,"resize"))}}):null;function x(){r=null,s=!1,a=null,o=!1,c=!1,d=!1,Ld(t(".table-light")),S(0),S(1),n.querySelectorAll(".vessel").forEach(T=>y?.observe(T))}function b(T,P=!1,I=!1){if(I||g(),e.phase===T)return;e.phase=T,t(".tea-table").dataset.moment=T;let B=t(".ritual");B.dataset.phase=T,B.querySelectorAll(".step").forEach((k,L)=>{k.setAttribute("aria-pressed",L===T),P&&T===L&&i(k)}),S(0,"phase"),S(1,"phase"),f()}function R(T,P,I=0){if(g(),T[0]===T[1])return;let B=e.pair;if(e.pair=T,P==="swap"){let[k,L]=n.querySelectorAll(".vessel"),Z=L.nextElementSibling;k.replaceWith(L),Z.before(k)}T.forEach((k,L)=>{k!==B[L]&&S(L,P,I)}),P==="swap"&&so()&&t(".exchange svg").animate([{transform:"rotate(0)"},{transform:"rotate(180deg)"}],{duration:500,easing:"ease-in-out"}),f()}function C(T,P){let I=e.pair.slice();do I[T]=(I[T]+P+Ge.length)%Ge.length;while(I[T]===I[1-T]);R(I,"change",P)}function F(T){let P=document.activeElement.closest(".serving");P?C(+P.dataset.side,T):b((e.phase+T+3)%3,!0)}n.addEventListener("pointerover",T=>{if(T.pointerType!=="mouse"||!so())return;let P=T.target.closest(".porcelain");if(P&&!P.contains(T.relatedTarget)&&!r){let I=P.closest(".serving");ro(P.querySelector(".vessel"),+I.dataset.tea,e.phase,!0,"hover")}}),n.addEventListener("pointerdown",T=>{s=!1,o=!1;let P=T.target.closest(".ritual");if(P&&T.button===0&&T.isPrimary){let B=P.querySelector(".phase-line").getBoundingClientRect();a={track:P,start:T.clientX,bar:B,pointer:T.pointerId,active:!1},T.target.closest(".phase-line")&&_(T.clientX);return}let I=T.target.closest(".porcelain");if(!(!I||!T.isPrimary||T.button!==0)){for(let B of t(".couple").getAnimations({subtree:!0}))B.id==="pour"&&B.finish();I.setPointerCapture(T.pointerId),r={el:I,pointer:T.pointerId,start:T.clientX,y:T.clientY,side:+I.closest(".serving").dataset.side}}});function _(T){let{track:P,bar:I,pointer:B}=a;a.active||(a.active=!0,P.classList.add("scrubbing"),P.setPointerCapture(B));let k=Math.min(1,Math.max(0,(T-I.left)/I.width));P.style.setProperty("--mark-pos",k*100+"%"),b(Math.round(k*2))}n.addEventListener("pointermove",T=>{if(a?.pointer===T.pointerId){(a.active||Math.abs(T.clientX-a.start)>5)&&_(T.clientX);return}if(!r||T.pointerId!==r.pointer)return;let P=T.clientX-r.start;Math.abs(P)>6&&so()&&(r.el.style.transform="translateX("+Math.min(24,Math.max(-24,P*.33))+"px)")});function M(T){if(a?.pointer===T.pointerId){a.active&&(T.type==="pointerup"&&_(T.clientX),a.track.classList.remove("scrubbing"),a.track.style.removeProperty("--mark-pos"),o=!0),a=null;return}if(!r||r.pointer!==T.pointerId)return;let{el:P,start:I,y:B,side:k}=r;r=null,P.style.transform="";let L=T.clientX-I;T.type==="pointerup"&&Math.abs(L)>Math.max(31,Math.abs(T.clientY-B)*1.22)&&(s=!0,C(k,L<0?1:-1))}return n.addEventListener("pointerup",M),n.addEventListener("pointercancel",M),n.addEventListener("click",T=>{T.detail&&o&&T.target.closest(".ritual")&&(T.preventDefault(),T.stopPropagation(),o=!1),T.detail&&s&&T.target.closest(".chooser")&&(T.preventDefault(),T.stopPropagation(),s=!1)},!0),{mount:x,arrow:F,setPhase:b,pause:g,play:p,expand:()=>{g(),m(!c)},stop:()=>{g(),r=null,a=null,y?.disconnect(),Gd()},swap:()=>R([e.pair[1],e.pair[0]],"swap"),next:()=>R(q0(e.pair),"another"),select(T,P){let I=e.pair.slice();I[T]=P,R(I,"change"),i(A(T).querySelector(".chooser"))}}}var Et,zi,Xd,Mn=!1;function Xr(n,e=.19,t=0,A=.024,i=1.37){if(!Et)return;let r=Et.createOscillator(),s=Et.createGain(),a=Et.currentTime+t;r.frequency.setValueAtTime(n,a),r.frequency.exponentialRampToValueAtTime(n*i,a+e*.66),s.gain.setValueAtTime(1e-4,a),s.gain.exponentialRampToValueAtTime(A,a+e*.14),s.gain.exponentialRampToValueAtTime(1e-4,a+e),r.connect(s).connect(zi),r.start(a),r.stop(a+e+.02)}function Wd(){if(!Mn)return;let n=1650+Math.random()*830;Xr(n),Xr(n*1.17,.21,.165,.018,.78),Xr(n*.97,.146,.49,.013,1.14),Xd=setTimeout(Wd,4200+Math.random()*9600)}function Yd(){Mn&&(Xr(550,.36,0,.097,1.035),Xr(825,.5,.08,.052,.994))}async function Qd(){if(!Et){Et=new AudioContext,zi=Et.createGain(),zi.gain.value=0,zi.connect(Et.destination);let n=Et.sampleRate;for(let[e,t,A,i]of[[.12,.32,370,132],[.21,.145,1600,560],[.058,.21,145,57]]){let r=Et.createBuffer(1,Math.round(n*5.5),n),s=r.getChannelData(0);for(let d=0;d<s.length;d++)s[d]=2*Math.random()-1;let a=Et.createBufferSource(),o=Et.createBiquadFilter(),l=Et.createGain();a.buffer=r,a.loop=!0,o.type="bandpass",o.Q.value=.73,o.frequency.value=A;let c=Et.createOscillator(),u=Et.createGain();c.frequency.value=e,u.gain.value=i,c.connect(u).connect(o.frequency),c.start(),l.gain.value=t,a.connect(o).connect(l).connect(zi),a.start()}}return await Et.resume(),Mn=!Mn,zi.gain.setTargetAtTime(Mn?.24:0,Et.currentTime,.14),Mn?Wd():clearTimeout(Xd),Mn}document.addEventListener("visibilitychange",()=>{Mn&&Et&&(document.hidden?Et.suspend():Et.resume())});var Je=n=>document.querySelector(n),Jd=document.documentElement,jA=document.body,j0=Je("#header"),FA=Je("#page"),rt=Je("#dialog"),Yr=Je("#notice"),jd=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;df(Jd,$A("brush.jpg"));var tf="qox-tea-basket-1",ho=!1;function Kd(){try{let n=JSON.parse(localStorage.getItem(tf)||"[]");return Array.isArray(n)?Array.from(new Set(n.filter(e=>Number.isInteger(e)&&Ge[e]))):[]}catch{return ho=!0,[]}}var V={view:"map",base:"map",from:"map",id:0,bag:Kd(),filter:0,sound:!1,pair:[0,5],phase:0,shot:0},PA=Vd(FA,V);function $d(){try{localStorage.setItem(tf,JSON.stringify(V.bag))}catch{ho=!0}}var $c=0,KA=!1,eh;var Ai=0,Zd="",co=null,Vt="",oo=0,Vi=(n,e=2450)=>{clearTimeout($c),Yr.innerText=n,Yr.classList.add("shown"),$c=setTimeout(()=>Yr.classList.remove("shown"),e)},Af=(n,e,t)=>{Je(".zoom")&&(Je(".zoom [data-action=in]").disabled=n>=t-.001,Je(".zoom [data-action=out]").disabled=n<=e+.001)},Ft=Ud(Je("#land"),{area:Ah,pluck:sf,zoom:Af,error:()=>Vi("\u90E8\u5206\u56FE\u7247\u672A\u80FD\u52A0\u8F7D\uFF0C\u8BF7\u7A0D\u540E\u91CD\u65B0\u6253\u5F00\u3002"),fallback(){setTimeout(()=>{(V.view==="map"||V.view==="island")&&Vi("\u9759\u6001\u5730\u56FE\u4E5F\u53EF\u4EE5\u91C7\u8336\u548C\u5BF9\u6BD4\u3002",2500)},200)}});function K0(n){return n?.closest("[data-action]")?.dataset.action}function th(){j0.innerHTML=yf(V)}function ni(n=!0){n&&["details","full"].includes(Vt)&&V.view==="tea"&&history.replaceState(history.state,"","#"+bt(V.id)),rt.open&&rt.close(),Vt="",rt.innerHTML="",Ft.pause(["basket","compare","catalog"].includes(V.view)),n&&co?.isConnected&&co.focus({preventScroll:!0})}function Sn(n,e,t){rt.open||(co=document.activeElement);let A=Vt===n,i=A?rt.scrollTop:0;Vt=n,rt.className="dialog-"+n,rt.innerHTML=Be("dismiss",De(n==="full"?"ArrowLeft":"X",22),"dismiss",n==="full"?"\u56DE\u5230\u54C1\u9274":"\u5173\u95ED")+e;let r=rt.querySelector(".folio");r&&r.prepend(rt.querySelector(".dismiss")),V.view==="compare"&&PA.pause(),rt.open||rt.showModal(),Ft.pause(!0),(t&&rt.querySelector('[data-action="'+t+'"]')||r||rt.querySelector("button"))?.focus({preventScroll:!0}),rt.scrollTop=i}function Xi(n){if(n==="details"){let e=Vt==="full";Sn(n,Cf(V),e?V.gardenZoom?"visit-garden":"enlarge":void 0),Av(),e&&(Je(".folio").scrollTop=V.pageTop,Je(".detail-copy").scrollTop=V.readTop)}n==="full"&&(V.pageTop=Je(".folio").scrollTop,V.readTop=Je(".detail-copy").scrollTop,Sn(n,Tl(V))),n==="guide"&&Sn(n,Pf(Ft.motion()))}function nf(){let n=Je(".paper")?.scrollTop||0;history.replaceState({tea:!0,context:{from:V.from,base:V.base,filter:V.filter,y:V.view==="catalog"?n:Ai,scroll:n}},"")}function MA(n,e=!1){KA||(rt.open&&ni(!1),location.hash==="#"+n&&(e=!0),nf(),history[e?"replaceState":"pushState"]({tea:!0},"","#"+n),Qr())}function po(){if(rt.open){if(Vt==="full"&&history.state?.lightbox){history.back();return}if(Vt==="full"){rh();return}if(Vt==="details"&&history.state?.fromStudio){history.back();return}ni();return}if(V.view==="map"){rf();return}MA(V.view==="tea"||V.view==="pick"?V.from:"map")}function Wr(n,e){let t=[n,e].filter(A=>Number.isInteger(A)&&Ge[A]);t.length||(V.bag.length>=2?t=V.bag.slice(-2):V.bag.length?t=V.bag.slice():t=V.pair.slice()),t.length===1&&t.push([...V.bag].reverse().find(A=>A!==t[0])??[5,5,0,0,5,4][t[0]]),MA(ao(t,V.view==="compare"?V.phase:0),V.view==="compare")}function $0(){return{tea:Ge[V.id].name,pick:"\u91C7\u8336 \xB7 "+Ge[V.id].name,compare:"\u8336\u9999\u5BF9\u6BD4",catalog:"\u516D\u6B3E\u8336\u8C31",island:"\u8336\u5C71\u5C0F\u5883",basket:"\u6211\u7684\u8336\u7BD3"}[V.view]||"\u5C71\u91CE\u5BFB\u8336"}function Qr(n=!0){Pt=null,clearTimeout($c),Yr.classList.remove("shown"),Yr.textContent="";let e=n&&history.state?.context,{fromStudio:t,lightbox:A}=history.state||{};KA&&(clearTimeout(eh),KA=!1,jA.classList.remove("plucking"));let[i,r,s,a,o]=location.hash.slice(1).split("/");if(i==="tea"&&V.view==="tea"&&Ge[V.id].slug===r){if(Vt==="full"&&s==="details"&&o!=="full"){rh();return}if(Vt==="details"&&!s){ni();return}}rt.open&&ni(!1);let l=Ge.findIndex(g=>g.slug===r);["tea","pick"].includes(i)&&l<0&&(i="catalog"),["map","island","tea","pick","catalog","compare","basket"].includes(i)||(i="map");let c=V.view,u=V.id;if(i==="island"&&Ft.isFlat()&&(i="map"),(i==="map"||i==="island")&&(V.base=i),(i==="tea"||i==="pick")&&c!=="tea"&&c!=="pick"&&(V.from=["catalog","basket","compare"].includes(c)?c==="compare"?ao(V.pair,V.phase):Zd:V.base),c==="compare"&&PA.stop(),i==="compare"){V.phase=Math.max(0,Kc.indexOf(a));let g=Ge.findIndex(p=>p.slug===s);l>=0&&g>=0&&g!==l&&(V.pair=[l,g])}c==="catalog"&&(Ai=Je(".paper")?.scrollTop||0),i==="catalog"&&c!=="tea"&&c!=="pick"&&c!=="catalog"&&(V.filter=0,Ai=0),e&&(V.base=e.base,V.from=e.from,V.filter=e.filter,Ai=e.y),(i==="tea"||i==="pick")&&(V.id=l),V.view=i,V.shot=0,Zd=location.hash.slice(1)||"map";let d=["catalog","compare","basket"].includes(i);Jd.style.colorScheme=i==="tea"?"dark":"light",Je("meta[name=theme-color]").content=i==="tea"?"#191b14":"#f5efdf",jA.dataset.view=i,jA.classList.toggle("on-paper",d),document.title=$0()+" \xB7 \u5343\u74EF\u96EA",th();let h={pick:Mf,map:xl,island:xl,tea:Sf,compare:Tf,catalog:vl,basket:Ef}[i];FA.innerHTML=h(V),i==="compare"&&PA.mount(),i==="basket"&&ho&&V.bag.length>0&&(Je(".titleblock p").textContent="\u5F53\u524D\u4EC5\u5728\u6B64\u9875\u9762\u4FDD\u7559\u91C7\u8336\u8BB0\u5F55\u3002"),i==="catalog"&&(c==="tea"||c==="pick")&&(Je(".paper").scrollTop=Ai),i==="basket"&&c==="basket"&&(Je(".paper").scrollTop=Ai),e&&d&&(Je(".paper").scrollTop=e.scroll||0);let m=d?V.base==="island"&&c==="island"?"island":"map":i;Ft.enter(m,V.id,d),(i==="map"||i==="island")&&Af(Ft.getZoom(),i==="map"?1:.73,i==="map"?2.42:1.56),FA.focus({preventScroll:!0}),nf(),i==="tea"&&s==="details"&&(history.replaceState({...history.state,fromStudio:t,lightbox:A},""),ih(Math.max(0,ts.indexOf(a)),!1),co=FA.querySelector('[data-action="details"]'),o==="full"&&(Xi("full"),mo()))}function Ah(n){let e=IA[n].ids;MA(bt(e.find(t=>!V.bag.includes(t))??e[0],"pick"))}function ev(){let n=[0,5,1,2,3,4].find(e=>!V.bag.includes(e));if(n===void 0){MA("catalog");return}MA(bt(n,"pick"))}function rf(){Ft.reset(),Af(1,V.view==="map"?1:.73,V.view==="map"?2.42:1.56)}var Pt=null,fo=!1;FA.addEventListener("pointerdown",n=>{let e=n.target.closest("[data-bud]");if(!e||KA||n.button!==0||!n.isPrimary)return;fo=!1;let t=e.querySelector(".budhint");Pt={button:e,hint:t,original:t.textContent,x:n.clientX,y:n.clientY,pointer:n.pointerId,moved:!1},e.setPointerCapture(n.pointerId),e.classList.add("lifting")});function nh(n){let e=Pt.y-n.clientY,t=Math.abs(Pt.x-n.clientX);return Math.hypot(t,e)>8&&(Pt.moved=!0),Ft.pull(Math.max(0,Math.min(1,e/49))),e>20&&e>t*.75}FA.addEventListener("pointermove",n=>{if(!Pt||n.pointerId!==Pt.pointer)return;let e=nh(n);Pt.button.classList.toggle("ready",e);let t=e?"\u677E\u624B\u91C7\u4E0B":Pt.original;Pt.hint.textContent!==t&&(Pt.hint.textContent=t)});function tv(n){if(!Pt||n.pointerId!==Pt.pointer)return;let e=n.type==="pointerup"&&nh(n);fo=Pt.moved||n.type!=="pointerup",Pt.hint.textContent=Pt.original,Pt.button.classList.remove("lifting","ready"),Pt=null,e?sf():Ft.pull(0)}for(let n of["pointerup","pointercancel","lostpointercapture"])FA.addEventListener(n,tv);FA.addEventListener("click",n=>{fo&&n.detail&&n.target.closest("[data-bud]")&&(n.preventDefault(),n.stopPropagation(),fo=!1)},!0);function sf(){if(KA||V.view!=="pick"||rt.open)return;let n=V.id,e=V.bag.includes(n);KA=!0,jA.classList.add("plucking"),e||(V.bag.push(n),$d()),Yd();let t=Ft.harvest();eh=setTimeout(()=>{KA=!1,jA.classList.remove("plucking"),MA(bt(n),!0),t&&!e&&Je(".basket-link svg")?.animate?.([{transform:"translateY(2px) scale(1.2)"},{transform:"translateY(-2px) scale(1.08)"},{transform:"none"}],{duration:460,easing:"ease-out"});let A=innerWidth<740||innerHeight<650;Vi((e?A?"\u5DF2\u91C7\u8FC7\u8FD9\u6B3E":"\u8336\u7BD3\u91CC\u5DF2\u6709"+Ge[n].name+"\uFF0C\u4E3A\u4F60\u6253\u5F00\u54C1\u9274\u3002":V.bag.length===6?"\u516D\u6B3E\u8336\u5DF2\u96C6\u9F50":(A?"\u5DF2\u5165\u7BD3":Ge[n].name+" \u5DF2\u6536\u5165\u8336\u7BD3")+"\u3000"+V.bag.length+" / 6")+(ho?" \xB7 \u672C\u6B21\u6709\u6548":""),A?1550:2250)},t)}function ef(n){MA(bt((V.id+n+6)%6),!0)}function mo(){if(V.view!=="tea")return;let n=Vt==="full",e=bt(V.id)+"/details"+(V.shot||n?"/"+ts[V.shot]:"")+(n?"/full":"");location.hash!=="#"+e&&history.replaceState(history.state,"","#"+e)}function ih(n=0,e=!0){V.shot=n,V.landOpen=!1,V.lastPhoto=n,V.readTop=V.pageTop=0,V.gardenZoom=!1,e&&history.pushState({...history.state,fromStudio:!0},"","#"+bt(V.id)+"/details"),Xi("details"),e&&mo()}function qd(n=!1){V.gardenZoom=n,V.beforeZoom=V.shot,n&&(V.shot=3),history.pushState({...history.state,lightbox:!0},"","#"+bt(V.id)+"/details/"+ts[V.shot]+"/full"),Xi("full")}function rh(){V.gardenZoom&&(V.shot=V.beforeZoom),Xi("details"),V.gardenZoom=!1,mo()}function Av(){let n=Je(".hometown"),e=Je(".folio"),t=Je(".plate"),A=()=>e.classList.toggle("dock-close",e.scrollTop>0&&t.offsetHeight-e.scrollTop<102);e.addEventListener("scroll",A,{passive:!0}),n.addEventListener("toggle",()=>{!n.isConnected||V.landOpen===n.open||(V.landOpen=n.open,V.landOpen?(V.lastPhoto=V.shot,V.inlineGarden=!!Je(".garden-link").offsetWidth,V.inlineGarden||JA(3,!1,!1),requestAnimationFrame(()=>{if(!n.isConnected||!n.open)return;let i=n.closest(".detail-copy"),r=V.inlineGarden?Je(".folio-actions").getBoundingClientRect().top:i.getBoundingClientRect().bottom,s=n.getBoundingClientRect().bottom-r+10;s>0&&(i.scrollHeight>i.clientHeight+1?i:Je(".folio")).scrollBy({top:Math.min(s,Math.max(0,n.getBoundingClientRect().top-rt.getBoundingClientRect().top-12)),behavior:jd()||jA.classList.contains("still")?"instant":"smooth"})})):!V.inlineGarden&&V.shot===3&&JA(V.lastPhoto,!1,!1))})}function JA(n,e,t=!0){let A=n<V.shot;if(V.shot=(n+4)%4,e)Sn("full",Tl(V),A?"bigprev":"bignext");else{let i=Je(".hero-shot"),r="\u653E\u5927"+wn[V.shot]+"\u5B9E\u62CD";i.setAttribute("aria-label",r),i.title=r,i.querySelectorAll(".proof").forEach((a,o)=>a.setAttribute("aria-hidden",V.shot!==o)),rt.querySelectorAll(".shots button").forEach((a,o)=>{a.setAttribute("aria-pressed",V.shot===o),t&&V.shot===o&&a.focus({preventScroll:!0})}),Je(".plate-no").textContent=String(V.shot+1).padStart(2,"0"),Je(".plate-description").textContent=bl(V.id,V.shot);let s=i.closest(".folio");t&&s.scrollTop>0&&s.scrollTo({top:0,behavior:jd()||jA.classList.contains("still")?"instant":"smooth"})}mo()}var Gi=null,uo=!1;rt.addEventListener("pointerdown",n=>{uo=!1;let e=n.target.closest(".hero-shot,.dialog-full>img");!e||!n.isPrimary||n.button!==0||(e.setPointerCapture(n.pointerId),Gi={x:n.clientX,y:n.clientY,id:n.pointerId})});rt.addEventListener("pointercancel",()=>{Gi=null});rt.addEventListener("pointerup",n=>{if(Gi?.id!==n.pointerId)return;let e=n.clientX-Gi.x,t=n.clientY-Gi.y;Gi=null,!(Math.abs(e)<Math.max(33,Math.abs(t)*1.28))&&(uo=!0,JA(V.shot+(e<0?1:-1),Vt==="full",!1))});rt.addEventListener("click",n=>{uo&&n.detail&&n.target.closest(".hero-shot")&&(n.preventDefault(),n.stopPropagation(),uo=!1)},!0);async function lo(n,e){let t=Number(e);if(!KA)switch(n){case"go":{let A=V.view==="tea"&&e===bt(V.id,"pick")||V.view==="pick"&&e===bt(V.id);MA(e,A);break}case"skip":FA.focus({preventScroll:!0});break;case"still":Ft.toggleMotion(),jA.classList.toggle("still",!Ft.motion()),Xi("guide"),rt.querySelector("[data-action=still]").focus();break;case"area":Ah(t);break;case"start":ev();break;case"switch":MA(bt(t,"pick"),!0),Je(".branch-options .selected")?.focus({preventScroll:!0});break;case"pluck":sf();break;case"reset":rf();break;case"out":Ft.zoom(1/1.22);break;case"in":Ft.zoom(1.22);break;case"guide":Xi("guide");break;case"dismiss":po();break;case"close":ni();break;case"compare":(V.view==="tea"||V.view==="pick")&&V.from.startsWith("compare/")?MA(V.from):V.view!=="compare"&&(V.view==="tea"?Wr(V.id):Wr());break;case"pair":Wr(t);break;case"bagcompare":V.bag.length===1?(oo=1,Sn("choose",El({...V,pair:[V.bag[0],-1]},1,!0))):Wr(...V.bag.slice(-2));break;case"choose":oo=t,Sn("choose",El(V,t));break;case"chooseitem":{if(V.view==="compare"){ni(!1),PA.select(oo,t);break}Wr(V.bag[0],t),document.querySelectorAll(".chooser")[oo].focus({preventScroll:!0});break}case"swap":PA.swap();break;case"phase":PA.setPhase(t);break;case"play-round":PA.play();break;case"read-pair":PA.expand();break;case"another":PA.next();break;case"journal":Sn("journal",wf(V));break;case"details":ih();break;case"plate-prev":JA(V.shot-1,!1,!1);break;case"plate-next":JA(V.shot+1,!1,!1);break;case"enlarge":qd();break;case"visit-garden":qd(!0);break;case"shot":JA(t,!1);break;case"bignext":JA(V.shot+1,!0);break;case"bigprev":JA(V.shot-1,!0);break;case"flip":Ft.flip();break;case"filter":V.filter=t,FA.innerHTML=vl(V),nf(),Je(".filters .selected").focus({preventScroll:!0});break;case"prev":ef(-1);break;case"next":ef(1);break;case"slide":MA(bt(t),!0);break;case"audio":try{let A=document.activeElement===Je(".sound");V.sound=await Qd(),th(),A&&Je(".sound").focus({preventScroll:!0}),Vi(V.sound?"\u5DF2\u5F00\u542F\u5C71\u95F4\u73AF\u5883\u97F3":"\u5DF2\u5173\u95ED\u5C71\u95F4\u73AF\u5883\u97F3",1400)}catch{Vi("\u672C\u6D4F\u89C8\u5668\u6682\u65F6\u65E0\u6CD5\u64AD\u653E\u73AF\u5883\u97F3\u3002")}break;case"remove":Sn("confirm",`<h2 id="dialogtitle">\u79FB\u51FA${Ge[t].name}\uFF1F</h2><p>\u79FB\u51FA\u540E\uFF0C\u8FD8\u53EF\u4EE5\u56DE\u5230\u8336\u5C71\u91CD\u65B0\u91C7\u6458\u3002</p><div class="cta-row">${Be("close","\u7559\u5728\u8336\u7BD3","cta primary")+Be("confirm:"+t,"\u786E\u8BA4\u79FB\u51FA","under")}</div>`,"close");break;case"confirm":Ai=Je(".paper").scrollTop,V.bag=V.bag.filter(A=>A!==t),$d(),ni(!1),Qr(!1),Vi("\u5DF2\u79FB\u51FA"+Ge[t].name);break}}document.addEventListener("click",n=>{let e=K0(n.target);if(e){if(n.target.closest("a")&&(n.ctrlKey||n.metaKey||n.shiftKey||n.altKey))return;n.preventDefault(),lo(...e.split(":"));return}if(n.target===rt){let t=rt.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&po()}});rt.addEventListener("cancel",n=>{n.preventDefault(),po()});window.addEventListener("keydown",n=>{if(n.metaKey||n.altKey||n.ctrlKey||n.defaultPrevented||KA)return;let e=n.key==="ArrowRight"?1:n.key==="ArrowLeft"?-1:0;if(rt.open){e&&(Vt==="full"||Vt==="details")&&(JA(V.shot+e,Vt==="full"),n.preventDefault());return}if(n.key==="Escape"){po();return}if(V.view==="compare"&&e){PA.arrow(e),n.preventDefault();return}if(!jA.classList.contains("on-paper")){if((n.key==="+"||n.key==="=")&&lo("in"),n.key==="-"&&lo("out"),n.key==="0"&&rf(),e){if(V.view==="tea")ef(e);else if(V.view==="pick"){let t=IA[Ge[V.id].area].ids;t.length>1&&lo("switch",String(t[(t.indexOf(V.id)+e+t.length)%t.length]))}else Ft.rotate(-e*50,0);n.preventDefault()}["ArrowUp","ArrowDown"].includes(n.key)&&(Ft.rotate(0,n.key==="ArrowUp"?40:-40),n.preventDefault())}});window.addEventListener("hashchange",Qr);window.addEventListener("storage",n=>{n.key===tf&&(V.bag=Kd(),Qr())});Qr();document.fonts.ready.then(()=>Ft.refreshAnchors());})();
