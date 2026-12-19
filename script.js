const swatches =[
    [248, 178, 64],
    [194, 142, 37],
    [78, 96, 217],
    [183, 97, 186],
    [175, 239, 209],
    [206, 100, 134],
    [44, 80, 57],
    [247, 162, 41],
    [230, 109, 164],
    [2, 76, 138],
    [89, 9, 240],
    [98, 89, 23],
    [93, 240, 231],
    [92, 227, 16],
    [134, 204, 167],
    [227, 35, 45],
    [114, 94, 36],
    [86, 130, 26],
    [213, 217, 50],
    [184, 17, 220],
    [164, 176, 237],
    [195, 170, 7],
    [140, 165, 4],
    [206, 160, 37],
    [194, 206, 241],
    [96, 122, 95],
    [123, 153, 112],
    [88, 81, 109],
    [39, 34, 81],
    [97, 96, 149],
    [130, 145, 137],
    [186, 126, 127],
    [2, 93, 84],
    [173, 37, 191],
    [112, 253, 181],
    [198, 68, 40],
    [26, 210, 147],
    [23, 206, 244],
    [79, 243, 132],
    [24, 111, 35],
    [179, 30, 19],
    [182, 87, 85],
    [226, 150, 210],
    [95, 228, 107],
    [129, 140, 20],
    [227, 219, 39],
    [142, 188, 21],
    [234, 135, 161],
    [148, 183, 154],
    [221, 161, 45],
    [233, 221, 3],
    [251, 207, 249],
    [219, 7, 135],
    [189, 164, 152],
    [176, 34, 246],
    [209, 50, 18],
    [81, 195, 4],
    [154, 226, 103],
    [10, 115, 195],
    [190, 80, 52],
    [69, 118, 245],
    [152, 62, 206],
    [89, 91, 19],
    [127, 71, 79],
    [146, 57, 126],
    [35, 223, 108],
    [235, 52, 204],
    [217, 127, 15],
    [183, 153, 213],
    [35, 84, 148],
    [222, 79, 155],
    [55, 86, 74],
    [159, 188, 171],
    [144, 80, 177],
    [60, 128, 165],
    [140, 242, 111],
    [78, 19, 79],
    [35, 224, 3],
    [46, 119, 84],
    [117, 149, 108],
    [164, 109, 76],
    [211, 74, 41],
    [156, 228, 246],
    [48, 197, 72],
    [43, 205, 103],
    [9, 65, 77],
    [211, 133, 176],
    [11, 233, 249],
    [80, 222, 254],
    [78, 205, 207],
    [131, 73, 229],
    [3, 23, 101],
    [232, 132, 136],
    [96, 12, 125],
    [205, 175, 215],
    [132, 133, 135],
    [236, 58, 66],
    [204, 57, 189],
    [103, 165, 158],
    [65, 107, 158],
    [63, 80, 233],
    [243, 60, 165],
    [22, 78, 81],
    [221, 171, 112],
    [64, 121, 1],
    [22, 42, 100],
    [182, 117, 195],
    [103, 145, 246],
    [175, 150, 100],
    [86, 140, 68],
    [66, 122, 70],
    [213, 222, 195],
    [204, 7, 14],
    [56, 34, 93],
    [90, 203, 52],
    [110, 117, 131],
    [35, 15, 221],
    [180, 221, 133],
    [6, 187, 0],
    [96, 129, 71],
    [145, 158, 44],
    [55, 99, 98],
    [122, 26, 132],
    [152, 114, 150],
    [202, 140, 9],
    [201, 55, 155],
    [50, 240, 194],
    [195, 222, 209],
    [14, 240, 140],
    [25, 198, 156],
    [207, 228, 69],
    [52, 123, 153],
    [50, 116, 84],
    [27, 61, 191],
    [210, 57, 232],
    [123, 165, 90],
    [114, 226, 217],
    [208, 40, 172],
    [176, 137, 1],
    [77, 217, 152],
    [87, 74, 50],
    [99, 135, 240],
    [164, 127, 217],
    [126, 13, 30],
    [121, 67, 195],
    [250, 159, 148],
    [108, 74, 49],
    [4, 255, 97],
    [102, 96, 148],
    [135, 38, 216],
    [47, 64, 38],
    [34, 82, 247],
    [234, 227, 121],
    [84, 22, 226],
    [98, 30, 4],
    [205, 115, 148],
    [218, 180, 17],
    [86, 203, 135],
    [52, 251, 164],
    [86, 126, 209],
    [135, 213, 97],
    [97, 80, 110],
    [55, 197, 120],
    [173, 93, 246],
    [83, 118, 100],
    [227, 180, 86],
    [39, 54, 209],
    [235, 27, 12],
    [168, 14, 89],
    [17, 85, 14],
    [1, 75, 163],
    [129, 25, 183],
    [160, 34, 117],
    [96, 205, 1],
    [252, 144, 3],
    [44, 144, 183],
    [40, 81, 28],
    [106, 112, 173],
    [145, 167, 28],
    [29, 134, 161],
    [82, 49, 36],
    [125, 220, 171],
    [29, 167, 193],
    [144, 37, 52],
    [155, 245, 122],
    [32, 31, 142],
    [174, 186, 164],
    [104, 234, 4],
    [180, 129, 255],
    [117, 69, 47],
    [241, 211, 159],
    [182, 204, 25],
    [171, 74, 67],
    [87, 237, 95],
    [243, 105, 112],
    [88, 253, 138],
    [63, 172, 198],
    [10, 108, 181],
    [78, 182, 12],
    [103, 184, 250],
    [170, 62, 85],
    [248, 189, 199],
    [61, 51, 38],
    [131, 110, 142],
    [24, 129, 163],
    [226, 9, 166],
    [8, 6, 110],
    [120, 178, 39],
    [170, 212, 197],
    [106, 94, 110],
    [62, 84, 89],
    [40, 227, 255],
    [21, 222, 251],
    [239, 241, 142],
    [44, 5, 66],
    [100, 51, 2],
    [93, 60, 165],
    [90, 251, 103],
    [151, 40, 112],
    [99, 227, 207],
    [110, 242, 26],
    [136, 102, 190],
    [0, 94, 60],
    [217, 26, 244],
    [229, 115, 74],
    [149, 172, 178],
    [82, 255, 237],
    [11, 228, 67],
    [183, 234, 53],
    [201, 217, 29],
    [244, 32, 63],
    [52, 9, 61],
    [241, 194, 235],
    [251, 32, 92],
    [253, 125, 40],
    [231, 211, 225],
    [52, 38, 13],
    [83, 55, 91],
    [149, 60, 169],
    [95, 56, 186],
    [193, 76, 113],
    [241, 129, 218],
    [120, 40, 47],
    [208, 66, 255],
    [211, 158, 40],
    [17, 204, 48],
    [30, 184, 48],
    [118, 66, 251],
    [193, 238, 131],
    [71, 109, 84],
    [16, 148, 157],
    [37, 246, 172],
    [165, 43, 127],
    [125, 80, 123],
    [158, 161, 176],
    [155, 35, 133],
    [166, 59, 183],
    [189, 61, 60],
    [207, 175, 148],
    [40, 67, 110],
    [30, 64, 171],
    [235, 104, 213],
    [199, 106, 131],
    [30, 26, 103],
    [107, 114, 98],
    [188, 159, 73],
    [237, 48, 173],
    [76, 192, 124],
    [125, 83, 239],
    [114, 127, 82],
    [25, 169, 220],
    [96, 97, 234],
    [184, 214, 134],
    [62, 220, 82],
    [92, 238, 240],
    [248, 87, 198],
    [14, 238, 100],
    [137, 200, 86],
    [78, 219, 40],
    [227, 97, 177],
    [80, 185, 235],
    [226, 12, 33],
    [252, 229, 96],
    [169, 241, 13],
    [65, 156, 23],
    [166, 38, 6],
    [129, 7, 247],
    [14, 21, 153],
    [54, 181, 86],
    [38, 10, 246],
    [189, 129, 252],
    [245, 129, 11],
    [69, 8, 43],
    [237, 194, 219],
    [103, 88, 136],
    [25, 7, 106],
    [204, 209, 8],
    [162, 48, 237],
    [252, 159, 100],
    [141, 183, 55],
    [198, 122, 44],
    [174, 205, 157],
    [169, 1, 204],
    [249, 63, 10],
    [38, 117, 252],
    [234, 121, 208],
    [57, 66, 94],
    [13, 28, 189],
    [213, 27, 241],
    [12, 244, 135],
    [55, 159, 105],
    [140, 157, 133],
    [230, 212, 33],
    [3, 117, 157],
    [155, 127, 2],
    [139, 187, 68],
    [224, 61, 120],
    [241, 179, 17],
    [124, 226, 214],
    [152, 12, 140],
    [169, 147, 23],
    [215, 32, 82],
    [174, 42, 151],
    [61, 197, 219],
    [93, 72, 55],
    [182, 228, 93],
    [193, 0, 148],
    [226, 145, 132],
    [4, 212, 178],
    [133, 235, 227],
    [194, 7, 57],
    [204, 149, 189],
    [94, 222, 210],
    [1, 11, 19],
    [125, 115, 67],
    [252, 244, 225],
    [230, 14, 211],
    [212, 99, 167],
    [126, 248, 31],
    [16, 128, 206],
    [2, 62, 129],
    [175, 69, 122],
    [37, 240, 194],
    [107, 33, 228],
    [49, 109, 149],
    [206, 202, 105],
    [107, 131, 126],
    [44, 233, 151],
    [186, 17, 163],
    [78, 164, 39],
    [36, 109, 22],
    [172, 180, 156],
    [183, 187, 251],
    [186, 210, 55],
    [150, 9, 38],
    [198, 220, 196],
    [202, 99, 125],
    [172, 28, 18],
    [62, 229, 40],
    [99, 98, 47],
    [195, 121, 91],
    [202, 247, 165],
    [55, 194, 192],
    [73, 5, 47],
    [109, 34, 8],
    [92, 85, 187],
    [157, 79, 201],
    [133, 15, 73],
    [21, 124, 230],
    [186, 56, 159],
    [196, 236, 74],
    [75, 196, 227],
    [167, 197, 253],
    [70, 51, 16],
    [47, 172, 241],
    [38, 233, 143],
    [47, 26, 128],
    [121, 86, 186],
    [35, 135, 125],
    [43, 205, 254],
    [241, 173, 17],
    [31, 125, 153],
    [240, 94, 202],
    [32, 14, 12],
    [81, 57, 132],
    [91, 124, 233],
    [164, 159, 63],
    [253, 71, 136],
    [214, 22, 227],
    [35, 139, 19],
    [241, 130, 159],
    [79, 48, 230],
    [231, 111, 251],
    [41, 74, 242],
    [73, 146, 51],
    [108, 80, 231],
    [142, 85, 157],
    [181, 13, 224],
    [167, 139, 120],
    [216, 184, 154],
    [176, 26, 182],
    [88, 156, 43],
    [6, 62, 63],
    [219, 207, 202],
    [146, 4, 88],
    [212, 62, 237],
    [203, 134, 158],
    [78, 213, 146],
    [4, 144, 13],
    [96, 185, 132],
    [77, 246, 210],
    [133, 41, 130],
    [250, 39, 127],
    [171, 136, 68],
    [120, 11, 199],
    [248, 226, 35],
    [50, 174, 70],
    [199, 29, 233],
    [226, 138, 72],
    [93, 78, 212],
    [18, 143, 40],
    [65, 211, 49],
    [7, 59, 216],
    [7, 43, 17],
    [49, 174, 49],
    [84, 108, 36],
    [249, 185, 10],
    [107, 24, 164],
    [38, 241, 158],
    [250, 248, 208],
    [60, 157, 250],
    [23, 86, 27],
    [8, 65, 150],
    [118, 145, 108],
    [193, 159, 20],
    [145, 141, 145],
    [25, 85, 44],
    [133, 21, 189],
    [74, 61, 96],
    [20, 34, 200],
    [16, 100, 211],
    [40, 189, 228],
    [159, 95, 162],
    [1, 193, 38],
    [174, 140, 205],
    [9, 193, 172],
    [117, 6, 39],
    [137, 199, 47],
    [78, 182, 159],
    [173, 59, 188],
    [19, 15, 203],
    [249, 229, 245],
    [222, 45, 78],
    [204, 168, 107],
    [90, 148, 250],
    [45, 232, 94],
    [27, 48, 49],
    [22, 104, 12],
    [161, 46, 196],
    [123, 52, 249],
    [166, 209, 152],
    [214, 172, 2],
    [171, 188, 181],
    [252, 224, 21],
    [250, 214, 235],
    [235, 84, 200],
    [143, 190, 176],
    [39, 173, 122],
    [13, 191, 252],
    [242, 6, 181],
    [215, 185, 106],
    [59, 232, 194],
    [74, 108, 22],
    [131, 71, 176],
    [167, 134, 99],
    [24, 235, 213],
    [77, 5, 171],
    [176, 130, 174],
    [192, 69, 223],
    [146, 147, 177],
    [137, 15, 88],
    [168, 99, 98],
    [145, 82, 107],
    [45, 144, 224],
    [97, 178, 148],
    [45, 92, 85],
    [151, 254, 147],
    [117, 124, 48],
    [133, 255, 108],
    [86, 13, 152],
    [200, 134, 87],
    [236, 200, 95],
    [139, 19, 206],
    [41, 189, 255],
    [121, 95, 94],
    [23, 58, 248],
    [104, 184, 139],
    [132, 29, 24],
    [85, 116, 114],
    [8, 237, 129],
    [187, 100, 168],
    [112, 162, 243],
    [244, 165, 103],
    [61, 30, 65],
    [218, 174, 115],
    [236, 121, 118],
    [75, 110, 248],
    [54, 59, 215],
    [239, 82, 9],
    [33, 230, 48],
    [39, 46, 87],
    [116, 102, 146],
    [61, 41, 8],
    [21, 254, 36],
    [106, 119, 68],
    [89, 251, 37],
    [193, 142, 200],
    [217, 117, 191],
    [236, 110, 124],
    [245, 249, 18],
    [247, 239, 132],
    [237, 84, 191],
    [21, 97, 32],
    [136, 96, 44],
    [183, 140, 254],
    [195, 215, 115],
    [193, 227, 225],
    [238, 185, 149],
    [233, 218, 135],
    [167, 19, 224],
    [139, 183, 64],
    [227, 159, 135],
    [161, 119, 243],
    [239, 124, 119],
    [89, 227, 255],
    [159, 31, 243],
    [174, 64, 192],
    [141, 212, 105],
    [143, 160, 162],
    [59, 255, 96],
    [197, 106, 121],
    [150, 60, 142],
    [103, 84, 162],
    [136, 235, 21],
    [27, 59, 121],
    [227, 219, 184],
    [253, 76, 58],
    [245, 73, 132],
    [116, 138, 147],
    [201, 100, 146],
    [229, 236, 221],
    [155, 8, 38],
    [10, 29, 129],
    [114, 91, 193],
    [252, 243, 189],
    [13, 121, 173],
    [195, 255, 182],
    [50, 159, 67],
    [196, 129, 160],
    [177, 124, 7],
    [75, 216, 136],
    [53, 20, 89],
    [138, 139, 235],
    [146, 56, 124],
    [65, 240, 173],
    [52, 211, 199],
    [199, 203, 37],
    [135, 24, 117],
    [248, 88, 79],
    [86, 91, 120],
    [51, 59, 166],
    [153, 71, 104],
    [80, 228, 107],
    [17, 124, 188],
    [198, 60, 31],
    [81, 164, 101],
    [212, 63, 238],
    [61, 241, 92],
    [240, 106, 230],
    [40, 228, 138],
    [67, 102, 184],
    [11, 244, 54],
    [120, 69, 144],
    [217, 172, 123],
    [165, 131, 19],
    [20, 34, 200],
    [191, 171, 111],
    [144, 139, 124],
    [241, 86, 122],
    [231, 38, 173],
    [197, 87, 47],
    [206, 80, 224],
    [153, 197, 86],
    [109, 89, 68],
    [236, 180, 6],
    [37, 26, 42],
    [203, 206, 114],
    [107, 251, 210],
    [49, 154, 96],
    [138, 213, 44],
    [10, 159, 183],
    [33, 159, 75],
    [220, 72, 250],
    [252, 254, 93],
    [69, 64, 231],
    [243, 199, 115],
    [75, 90, 79],
    [48, 63, 65],
    [118, 219, 206],
    [94, 187, 10],
    [225, 200, 193],
    [62, 215, 48],
    [165, 86, 32],
    [230, 86, 65],
    [118, 237, 47],
    [176, 93, 57],
    [84, 35, 46],
    [156, 110, 184],
    [138, 99, 152],
    [175, 228, 108],
    [40, 66, 124],
    [81, 222, 21],
    [170, 129, 120],
    [130, 135, 53],
    [155, 206, 232],
    [167, 112, 240],
    [167, 138, 229],
    [71, 24, 56],
    [244, 214, 11],
    [246, 177, 163],
    [92, 208, 193],
    [130, 4, 119],
    [31, 192, 236],
    [2, 170, 30],
    [198, 248, 137],
    [204, 138, 246],
    [152, 88, 57],
    [36, 238, 153],
    [77, 27, 65],
    [9, 54, 17],
    [234, 180, 116],
    [205, 143, 8],
    [163, 86, 48],
    [171, 13, 47],
    [145, 221, 99],
    [204, 154, 55],
    [35, 36, 61],
    [144, 113, 205],
    [136, 167, 13],
    [16, 211, 186],
    [108, 72, 74],
    [237, 251, 130],
    [245, 56, 113],
    [164, 214, 173],
    [159, 148, 141],
    [94, 108, 109],
    [243, 232, 20],
    [3, 255, 39],
    [61, 170, 39],
    [237, 194, 125],
    [129, 172, 10],
    [0, 178, 129],
    [13, 70, 120],
    [136, 39, 108],
    [134, 136, 120],
    [140, 134, 59],
    [12, 57, 8],
    [237, 205, 203],
    [243, 118, 83],
    [218, 236, 67],
    [108, 104, 20],
    [153, 25, 87],
    [161, 143, 124],
    [194, 144, 51],
    [85, 189, 134],
    [31, 148, 21],
    [197, 84, 112],
    [249, 159, 93],
    [131, 168, 52],
    [228, 153, 190],
    [204, 138, 224],
    [50, 209, 42],
    [122, 145, 225],
    [230, 63, 168],
    [132, 146, 238],
    [5, 145, 193],
    [215, 223, 63],
    [155, 145, 232],
    [9, 118, 29],
    [79, 145, 15],
    [145, 34, 139],
    [57, 146, 159],
    [226, 144, 231],
    [131, 203, 95],
    [129, 124, 210],
    [167, 91, 22],
    [244, 135, 235],
    [150, 128, 201],
    [203, 42, 241],
    [222, 181, 144],
    [225, 218, 176],
    [101, 89, 43],
    [2, 58, 240],
    [108, 169, 69],
    [165, 186, 99],
    [150, 116, 159],
    [192, 73, 202],
    [114, 226, 47],
    [162, 176, 11],
    [171, 176, 105],
    [254, 13, 24],
    [226, 92, 197],
    [58, 99, 132],
    [238, 173, 136],
    [142, 128, 40],
    [69, 222, 200],
    [138, 172, 107],
    [176, 83, 166],
    [228, 73, 220],
    [169, 146, 161],
    [10, 246, 183],
    [59, 216, 21],
    [117, 253, 205],
    [29, 101, 222],
    [169, 207, 127],
    [191, 89, 88],
    [153, 152, 89],
    [41, 231, 253],
    [79, 131, 84],
    [4, 238, 89],
    [220, 18, 38],
    [236, 169, 118],
    [220, 82, 144],
    [176, 27, 77],
    [212, 1, 52],
    [86, 232, 169],
    [58, 184, 204],
    [149, 167, 178],
    [52, 89, 69],
    [65, 11, 138],
    [122, 4, 91],
    [6, 16, 124],
    [50, 70, 39],
    [76, 240, 84],
    [15, 206, 63],
    [0, 32, 53],
    [140, 242, 255],
    [88, 44, 96],
    [143, 199, 112],
    [110, 134, 138],
    [109, 76, 147],
    [20, 215, 123],
    [16, 99, 244],
    [155, 53, 209],
    [218, 163, 14],
    [209, 122, 131],
    [101, 137, 148],
    [100, 50, 135],
    [240, 30, 102],
    [113, 220, 240],
    [73, 63, 55],
    [7, 37, 120],
    [104, 234, 217],
    [231, 34, 51],
    [90, 99, 159],
    [54, 78, 152],
    [160, 6, 3],
    [145, 72, 250],
    [64, 61, 220],
    [82, 125, 65],
    [51, 76, 18],
    [90, 195, 174],
    [209, 126, 10],
    [171, 148, 7],
    [178, 16, 144],
    [236, 126, 62],
    [164, 78, 7],
    [135, 14, 64],
    [136, 158, 229],
    [180, 106, 60],
    [203, 137, 7],
    [16, 150, 228],
    [212, 225, 78],
    [71, 249, 122],
    [46, 54, 61],
    [188, 129, 157],
    [6, 69, 127],
    [205, 2, 48],
    [41, 50, 31],
    [117, 0, 231],
    [2, 41, 254],
    [203, 205, 228],
    [171, 167, 191],
    [166, 116, 248],
    [236, 171, 247],
    [226, 31, 104],
    [227, 41, 106],
    [239, 143, 53],
    [127, 107, 70],
    [42, 188, 69]
]

const releaseDate = new Date("2026-12-16T00:00:00Z");
const millisecondsPerDay = 24 * 60 * 60 * 1000;

function getDailySwatchIndex(listLength) {
    if (listLength === 0) {
        throw new Error("At least one swatch is required to start the game.");
    }

    const now = new Date();
    const todayUTC = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
    const daysElapsed = Math.floor((todayUTC - releaseDate.getTime()) / millisecondsPerDay);
    return Math.max(0, daysElapsed) % listLength;
}

const dailyColor = getDailySwatchIndex(swatches.length);
const targetRgb = swatches[dailyColor];
const channelNames = ["Red", "Green", "Blue"];
const storagePrefix = "swatch-le-guesses-";
const todayKey = `${storagePrefix}${new Date().toISOString().slice(0, 10)}`;
const guessList = document.getElementById("past-guesses");
const guessButton = document.getElementById("guess-button");
const gameStatus = document.getElementById("game-status");
const rgbInputs = [
    document.getElementById("red"),
    document.getElementById("green"),
    document.getElementById("blue")
];
const wheelControls = rgbInputs.map((input) => ({
    input,
    wheel: document.getElementById(`${input.id}-wheel`),
    editButton: document.getElementById(`${input.id}-edit`),
    numberInput: document.getElementById(`${input.id}-number`),
    options: [],
    selectedValue: -1,
    rowHeight: 40,
    scrollFrame: 0
}));
let storageAvailable = true;
let guesses = loadSavedGuesses();
let gameWon = guesses.some((guess) => isCorrectGuess(guess));

function isRgbValue(value) {
    return Number.isInteger(value) && value >= 0 && value <= 255;
}

function isRgbGuess(value) {
    return Array.isArray(value) && value.length === 3 && value.every(isRgbValue);
}

function isCorrectGuess(guess) {
    return guess.every((value, index) => value === targetRgb[index]);
}

function setStatus(message, state = "info") {
    gameStatus.textContent = message;
    gameStatus.dataset.state = state;
}

function setControlValue(input, value) {
    input.value = String(value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
}

function updateWheelControl(control) {
    const value = Number(control.input.value);
    control.wheel.setAttribute("aria-valuenow", String(value));
    control.wheel.setAttribute("aria-valuetext", String(value));
    control.editButton.textContent = String(value);

    if (document.activeElement !== control.numberInput) {
        control.numberInput.value = String(value);
    }

    if (control.selectedValue !== value) {
        if (control.selectedValue >= 0) {
            control.options[control.selectedValue].classList.remove("is-selected");
        }
        control.options[value].classList.add("is-selected");
        control.selectedValue = value;
    }
}

function scrollWheelTo(control, value, behavior = "auto") {
    control.wheel.scrollTo({
        top: value * control.rowHeight,
        behavior
    });
}

function initializeWheelControls() {
    wheelControls.forEach((control) => {
        const options = document.createElement("div");
        options.className = "wheel-options";
        options.setAttribute("aria-hidden", "true");

        for (let value = 0; value <= 255; value++) {
            const option = document.createElement("span");
            option.className = "wheel-option";
            option.textContent = String(value);
            options.append(option);
        }

        control.wheel.append(options);
        control.options = options.children;
        const configuredRowHeight = Number.parseFloat(
            getComputedStyle(control.wheel).getPropertyValue("--wheel-row-height")
        );
        if (Number.isFinite(configuredRowHeight)) {
            control.rowHeight = configuredRowHeight;
        }

        control.wheel.addEventListener("scroll", () => {
            if (control.scrollFrame !== 0) {
                return;
            }

            control.scrollFrame = requestAnimationFrame(() => {
                control.scrollFrame = 0;
                const nextValue = Math.max(
                    0,
                    Math.min(255, Math.round(control.wheel.scrollTop / control.rowHeight))
                );
                if (nextValue !== Number(control.input.value)) {
                    setControlValue(control.input, nextValue);
                }
            });
        });

        control.wheel.addEventListener("keydown", (event) => {
            const currentValue = Number(control.input.value);
            let nextValue = currentValue;

            if (event.key === "ArrowDown") {
                nextValue += 1;
            } else if (event.key === "ArrowUp") {
                nextValue -= 1;
            } else if (event.key === "PageDown") {
                nextValue += 10;
            } else if (event.key === "PageUp") {
                nextValue -= 10;
            } else if (event.key === "Home") {
                nextValue = 0;
            } else if (event.key === "End") {
                nextValue = 255;
            } else {
                return;
            }

            event.preventDefault();
            nextValue = Math.max(0, Math.min(255, nextValue));
            setControlValue(control.input, nextValue);
            scrollWheelTo(control, nextValue, "smooth");
        });

        control.editButton.addEventListener("click", () => {
            control.editButton.hidden = true;
            control.numberInput.hidden = false;
            control.numberInput.value = "";
            control.numberInput.focus();
        });

        const finishNumberEdit = () => {
            if (control.numberInput.hidden) {
                return;
            }

            const typedValue = control.numberInput.valueAsNumber;
            if (Number.isInteger(typedValue) && typedValue >= 0 && typedValue <= 255) {
                setControlValue(control.input, typedValue);
                scrollWheelTo(control, typedValue);
            } else {
                control.numberInput.value = control.input.value;
                setStatus("Enter a whole number between 0 and 255.", "warning");
            }

            control.numberInput.hidden = true;
            control.editButton.hidden = false;
        };

        control.numberInput.addEventListener("blur", finishNumberEdit);
        control.numberInput.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                event.preventDefault();
                control.numberInput.blur();
            } else if (event.key === "Escape") {
                control.numberInput.value = control.input.value;
                control.numberInput.blur();
            }
        });

        updateWheelControl(control);
    });
}

function loadSavedGuesses() {
    try {
        const savedKeys = Array.from(
            { length: localStorage.length },
            (_, index) => localStorage.key(index)
        );
        savedKeys
            .filter((key) => key && key.startsWith(storagePrefix) && key !== todayKey)
            .forEach((key) => localStorage.removeItem(key));

        const savedValue = localStorage.getItem(todayKey);
        if (savedValue === null) {
            return [];
        }

        let savedGuesses;
        try {
            savedGuesses = JSON.parse(savedValue);
        } catch (error) {
            if (!(error instanceof SyntaxError)) {
                throw error;
            }
            localStorage.removeItem(todayKey);
            setStatus("Saved guesses were unreadable and have been cleared.", "warning");
            return [];
        }

        if (!Array.isArray(savedGuesses) || !savedGuesses.every(isRgbGuess)) {
            localStorage.removeItem(todayKey);
            setStatus("Saved guesses were invalid and have been cleared.", "warning");
            return [];
        }

        return savedGuesses;
    } catch (error) {
        storageAvailable = false;
        setStatus("This browser could not access saved guesses. You can still play, but progress will not persist.", "warning");
        return [];
    }
}

function saveGuesses() {
    if (!storageAvailable) {
        return false;
    }

    try {
        localStorage.setItem(todayKey, JSON.stringify(guesses));
        return true;
    } catch (error) {
        storageAvailable = false;
        setStatus("This browser could not save your guesses. You can keep playing, but progress may be lost when you leave.", "warning");
        return false;
    }
}

function createGuessCard(guess) {
    const winningGuess = isCorrectGuess(guess);
    const card = document.createElement("article");
    card.className = winningGuess ? "guess-card guess-card-won" : "guess-card";

    const swatch = document.createElement("div");
    swatch.className = "swatch guess-swatch";
    swatch.style.setProperty("--swatch-color", `rgb(${guess.join(", ")})`);
    swatch.setAttribute("role", "img");
    swatch.setAttribute("aria-label", `Guess swatch: rgb(${guess.join(", ")})`);
    card.append(swatch);

    const values = document.createElement("div");
    values.className = "guess-values";

    guess.forEach((value, index) => {
        const channel = document.createElement("div");
        channel.className = "guess-channel";

        const valueLabel = document.createElement("span");
        valueLabel.textContent = `${channelNames[index]}: ${value}`;

        const direction = document.createElement("span");
        if (value === targetRgb[index]) {
            direction.className = "direction direction-correct";
            direction.textContent = "✓";
            direction.setAttribute("aria-label", `${channelNames[index]} matches target`);
        } else if (value < targetRgb[index]) {
            direction.className = "direction direction-up";
            direction.textContent = "▲";
            direction.setAttribute("aria-label", `Increase ${channelNames[index].toLowerCase()}`);
        } else {
            direction.className = "direction direction-down";
            direction.textContent = "▼";
            direction.setAttribute("aria-label", `Decrease ${channelNames[index].toLowerCase()}`);
        }

        channel.append(valueLabel, direction);
        values.append(channel);
    });

    card.append(values);
    return card;
}

function renderGame() {
    document.getElementById("color").style.backgroundColor = `rgb(${targetRgb.join(", ")})`;
    guessList.replaceChildren(...guesses.map(createGuessCard));

    rgbInputs.forEach((input, index) => {
        input.disabled = gameWon;

        const control = wheelControls[index];
        control.wheel.setAttribute("aria-disabled", String(gameWon));
        control.wheel.tabIndex = gameWon ? -1 : 0;
        control.editButton.disabled = gameWon;
        control.numberInput.disabled = gameWon;
        updateWheelControl(control);
    });
    guessButton.disabled = gameWon;

    if (gameWon) {
        setStatus(`Correct! You solved today's swatch in ${guesses.length} ${guesses.length === 1 ? "guess" : "guesses"}.`, "won");
    } else if (guesses.length > 0) {
        setStatus(`${guesses.length} ${guesses.length === 1 ? "guess" : "guesses"} so far. Keep going!`);
    }
}

rgbInputs.forEach((input, index) => {
    input.addEventListener("input", () => {
        updateWheelControl(wheelControls[index]);
    });
});

guessButton.addEventListener("click", () => {
    if (gameWon) {
        return;
    }

    const guess = rgbInputs.map((input) => Number(input.value));
    if (!isRgbGuess(guess)) {
        setStatus("Choose a valid value between 0 and 255 for each color channel.", "warning");
        return;
    }

    guesses.push(guess);
    gameWon = isCorrectGuess(guess);
    const saved = saveGuesses();
    renderGame();

    if (gameWon && !saved) {
        setStatus("Correct! You solved today's swatch, but the result could not be saved.", "warning");
    } else if (!gameWon && !saved) {
        setStatus("Guess added, but it could not be saved in this browser.", "warning");
    }
});

initializeWheelControls();
renderGame();