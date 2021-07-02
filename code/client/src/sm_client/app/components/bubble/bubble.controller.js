// LINT_TAG D9F2B68B1E97BC39AA889AC923157FADBDBA98BA12248AE401352E69B0E4B195
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import panzoom from 'panzoom';
import smRatingHistory from '../supplierMaster/smRatingHistory/smRatingHistory';

class DashboardController extends ComponentController {
    constructor (dataService, BubbleService, $state, $q, $scope, $localStorage, BubbleDomain) {
        super('dashboard', dataService, $state, $q, $scope);
        $log.info("DashboardController");
        this.bubbleService = BubbleService;
        this.domain = BubbleDomain;
        this.$localStorage = $localStorage;
        this.dataService = dataService;
        this.$scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.languageLoaded = false;
        this.initEventListeners();
        this.initBubble();

        $scope.$on('tip:logout', (event) => {
            $log.info("dashboard tip:logout", event);
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.worker = Tesseract.createWorker({
            "langPath":    './scripts',
            "gzip":        false,
            "logger":      m => console.log(m),
            "cacheMethod": "none"
        });

        (async () => {
            $("#myLoadPanel").dxLoadPanel("instance").show();
            await this.worker.load();
            await this.worker.loadLanguage('gdt_model_16');
            await this.worker.initialize('gdt_model_16');
            this.languageLoaded = true;
            $("#myLoadPanel").dxLoadPanel("instance").hide();
        })();
    }

    initEventListeners() {
        let self = this;
        this.listElement = document.getElementById("list");
        this.listElement.style.display = "none";

        this.canvas = document.getElementById("demoCanvas");
        this.imageRoad = new MarvinImage();

        this.listElement.addEventListener("contextmenu", (event) => {
            event.stopPropagation();
            event.preventDefault();
        });

        this.listElement.addEventListener("mousedown", (event) => {
            self.bubbleClicked = true;
        });

        $("#fileInput").on("change", function(evt) {
            self.fileChanged(self, evt);
        });

        document.addEventListener('contextmenu', event => event.preventDefault());
    }

    initBubble() {
        let self = this;
        this.fileLoaded = false;
        this.zoomElement = document.querySelector(".pan");
        this.instance = panzoom(this.zoomElement, {
            "bounds":               true,
            "boundsPadding":        0.1,
            "maxZoom":              1,
            "minZoom":              0.25,
            "initialX":             0,
            "initialY":             0,
            "initialZoom":          0.5,
            "zoomDoubleClickSpeed": 1,
            "zoomSpeed":            0.050,
            "beforeMouseDown":      function(e) {
                if (self.bubbleRightClicked) {
                    self.bubbleRightClicked = false;
                    self.listElement.style.display = "block";
                    self.listElement.style.top = (e.pageY - 40) + "px";
                    self.listElement.style.left = (e.pageX) + "px";
                }
                let ignore = self.manualMode || self.combineMode || self.bubbleClicked;
                self.bubbleClicked = false;
                return ignore;
            }
        });
        // canvas.height = 800;
        // canvas.width = 1300;
        this.scale = 2.5;
        this.font = '17px "verisurfgdt"';
        this.savedBlob = {};
        this.balloons = [];
        this.balloonCnt = 0;
        this.fileName = "";
        this.currentBalloon = -1;
        this.detectionParams = {};
        this.originalParams = {};
        this.autoScans = [];
        this.combineMode = false;
        this.bubblesToCombine = [];
        this.greyScaleParam = 100;
        this.whiteSpaceParam = 20;
        this.manualMode = false;
        this.autoScanOngoing = false;
        this.bubbleRightClicked = false;
        this.bubbleClicked = false;
        this.transform = {};
        this.cornerScale = .08;
        this.panRectangleCommand = null;

        this.instance.on('transform', function(e) {
            if (self.panRectangleCommand) {
                let transform = e.getTransform();
                self.panRectangleCommand.h = (screen.availHeight - 240) * self.cornerScale / transform.scale;
                self.panRectangleCommand.w = (screen.availWidth - 240) * self.cornerScale / transform.scale;
                self.panRectangleCommand.x = (-transform.x) * self.cornerScale;
                self.panRectangleCommand.y = (-transform.y) * self.cornerScale;
                self.panStage.update();
            }
        });
        this.charDimStage = new createjs.Stage("charDim");
    }

    prepareEaselCanvas() {
        let self = this;
        let diagram = new Image();
        let stageCanvas = document.getElementById('demoCanvas');
        let originalCanvas = document.getElementById('original');
        diagram.src = originalCanvas.toDataURL('image/png');
        stageCanvas.height = originalCanvas.height;
        stageCanvas.width = originalCanvas.width;

        diagram.onload = function() {
            self.fileLoaded = true;
            self.$scope.$apply();
            self.stage = new createjs.Stage("demoCanvas");
            let bitmap = new createjs.Bitmap(originalCanvas);
            self.stage.addChild(bitmap);
            let x, y, width, height, selectCommand;
            let rectangle;

            const mousedownFunc = function(event) {
                if (event.nativeEvent.button == 0) {
                    if (self.listElement.style.display != "none") {
                        self.listElement.style.display = "none";
                    }
                    x = event.stageX;
                    y = event.stageY;
                    if (self.manualMode) {
                        rectangle = new createjs.Shape();
                        self.stage.addChild(rectangle);
                        rectangle.graphics.beginStroke("black").setStrokeStyle(2);
                        rectangle.alpha = .05;
                        rectangle.graphics.beginFill('#EBBB39');
                        selectCommand = rectangle.graphics
                            .drawRect(x - 1, y - 1, 0 + 1, 0 + 1).command;
                        self.stage.addChild(rectangle);
                        self.stage.update();
                    }
                }
            };

            bitmap.addEventListener('mousedown', mousedownFunc);

            const pressMoveFunc = function (event) {
                width = event.stageX - x;
                height = event.stageY - y;
                if (self.manualMode) {
                    selectCommand.h = height;
                    selectCommand.w  = width;
                    self.stage.update();
                }
            };

            bitmap.addEventListener('pressmove', pressMoveFunc);

            self.stage.on('pressup', function(event) {
                if (self.manualMode) {
                    if (Math.abs(width) > 5 || Math.abs(height) > 5) {
                        self.cropAndDetect(x, y, height, width, rectangle, selectCommand);
                    } else {
                        self.removeRectangle(rectangle);
                    }
                }
                width = 0;
                height = 0;
            });
            self.stage.update();

            let instruction = document.getElementById("instruction");
            instruction.innerHTML = "";

            // if (balloons.length > 0) {
            //     putSavedBalloons(0, 0, 1);
            // }

            // autoscan();
        };
    }

    cropAndDetect(x, y, height, width, rectangle, selectCommand) {
        if (!x && this.autoScans.length > 0) {
            let scan = this.autoScans.shift();
            x = scan.x;
            y = scan.y;
            height = scan.height;
            width = scan.width;
        } else if (!x) {
            this.autoScanOngoing = false;
            document.getElementById("autoScan").innerText = "Auto Scan";
            this.$scope.$apply();
            return;
        }
        let bufferCanvas = document.getElementById('cropped');
        let originalCanvas = document.getElementById('original');
        let bufferContext = bufferCanvas.getContext('2d');
        bufferCanvas.width = Math.max(height, width);
        bufferCanvas.height = Math.max(height, width);
        bufferContext.clearRect(0, 0, bufferCanvas.width, bufferCanvas.height);
        x = width >= 0 ? x : x + width;
        y = height >= 0 ? y : y + height;
        width = Math.abs(width);
        height = Math.abs(height);
        bufferContext.drawImage(originalCanvas, x - 1, y - 1,
            width + 1, height + 1, 0, 0, (width + 1), (height + 1));

        this.detectionParams = {
            "x":             x,
            "y":             y,
            "height":        height,
            "width":         width,
            "rectangle":     rectangle,
            "selectCommand": selectCommand
        };

        this.detect();
    }

    detect() {
        let bufferCanvas = document.getElementById('cropped');
        this.worker.recognize(bufferCanvas.toDataURL())
            .then(({ "data": { text } }) => {
                if (text && text.length > 2) {
                    // text = text.replaceAll("À", ":");
                    // text = this.replaceSymbolChar(text);
                    this.postDetection(text);
                } else {
                    if (this.detectionParams.rectangle) {
                        this.removeRectangle(this.detectionParams.rectangle);
                    }
                    this.detectionParams = {};
                    if (this.autoScans.length > 0) {
                        this.cropAndDetect();
                    }
                }
            })
            .catch((error) => {
                alert("Not recognized: " + error );
                if (this.detectionParams.rectangle) {
                    this.removeRectangle(this.detectionParams.rectangle);
                }
                this.detectionParams = {};
                if (this.autoScans.length > 0) {
                    this.cropAndDetect();
                }
            });
    }

    postDetection(text) {
        // let text = document.getElementById("recognizedText").value;
        let rectText = this.prepareText(text, this.detectionParams.x + this.detectionParams.width / 2,
            this.detectionParams.y + this.detectionParams.height / 2, '#000000', 'bottom');
        let newRectangle = new createjs.Shape();
        this.removeRectangle(this.detectionParams.rectangle);
        newRectangle.graphics.beginStroke("black").setStrokeStyle(2);
        newRectangle.alpha = .1;
        newRectangle.graphics.beginFill('#EBBB39');
        newRectangle.text = text;
        this.detectionParams.selectCommand = newRectangle.graphics.drawRect(this.detectionParams.x,
            this.detectionParams.y, this.detectionParams.width, this.detectionParams.height).command;
        this.detectionParams.selectCommand.alpha = .1;
        let container = new createjs.Container();
        container.addChild(newRectangle, rectText);
        this.stage.addChild(newRectangle);
        this.createBalloon(text, this.detectionParams.x - 15, this.detectionParams.y - 15, newRectangle, rectText);
    }

    removeRectangle(rectangle) {
        this.stage.removeChild(rectangle);
        this.stage.update();
    }

    createBalloon(textVal, bx, by, rectangle, rectText) {
        bx = Math.max(bx, 15);
        by = Math.max(by, 15);
        let self = this;
        let circle = new createjs.Shape();
        circle.graphics.beginStroke("black").beginFill("#E50000").drawCircle(0, 0, 15);
        circle.aplha = .2;
        circle.x = bx;
        circle.y = by;

        this.balloonCnt += 1;
        let container = new createjs.Container();
        container.x = 0;
        container.y = 0;
        container.addChild(circle);
        let text = this.prepareText(this.balloonCnt, bx, by, '#ffffff', 'middle');
        container.addChild(text);
        this.stage.addChild(container);
        this.balloons.push({ 'id':              this.balloonCnt,
            'value':           textVal,
            'container':       container,
            'circle':          circle,
            'text':            text,
            'rectangle':       rectangle,
            'rectText':        rectText,
            'detectionParams': this.detectionParams
        });
        this.stage.addChild(container);
        this.stage.update();
        this.detectionParams = {};
        let id = this.balloons.length - 1;
        container.on("mousedown", function (evt) {
            self.bubbleClicked = true;
            if (evt.nativeEvent.button == 0) {
                if (self.combineMode) {
                    let index = self.bubblesToCombine.findIndex(rec => rec == id);
                    if (index == -1) {
                        self.bubblesToCombine.push(id);
                        circle.graphics.clear().beginStroke("black").beginFill("#0000E5").drawCircle(0, 0, 15);
                    } else {
                        self.bubblesToCombine.splice(index, 1);
                        circle.graphics.clear().beginStroke("black").beginFill("#E50000").drawCircle(0, 0, 15);
                    }
                    self.stage.update();
                } else {
                    angular.element("#rdModal").modal("show");
                    self.updateCharDim(self, self.balloons[id].value);
                    // let modalText = document.getElementById("modalText");
                    // modalText.value = self.balloons[id].value;
                    self.currentBalloon = id;
                }
            } else {
                self.currentBalloon = id;
                self.bubbleRightClicked = true;
            }
        });
        rectangle.on("mousedown", function (evt) {
            // alert("Balloon No: " + balloons[id].id + "\nValue: " + balloons[id].value);
            // angular.element("#myModal").modal("show");
            // let modalText = document.getElementById("modalText");
            // modalText.value = balloons[id].value;

            angular.element("#rdModal").modal("show");
            self.updateCharDim(self, self.balloons[id].value);
            self.currentBalloon = id;
        });
        if (self.autoScans.length > 0)  {
            if (!self.autoScanOngoing) {
                self.autoScans = [];
            } else {
                self.cropAndDetect();
            }
        } else if (self.autoScanOngoing) {
            self.autoScanOngoing = false;
            document.getElementById("autoScan").innerText = "Auto Scan";
            this.$scope.$apply();
        }
    }

    removeBaloon(id) {
        this.listElement.style.display = "none";
        if (!id) {
            id = this.currentBalloon;
        }
        let balloon = this.balloons[id];
        this.stage.removeChild(balloon.rectangle);
        this.stage.removeChild(balloon.container);
        for (let i = id + 1; i < this.balloons.length; i++) {
            this.balloons[i].id = this.balloons[i].id - 1;
            this.balloons[i].text.text = this.balloons[i].id;
        }
        this.balloonCnt--;
        this.stage.update();
    }

    fileChanged(self, evt) {
        var file = evt.target.files[0];

        if (file.name.endsWith("pdf")) {
            var fileReader = new FileReader();
            fileReader.onload = function() {
                var typedarray = new Uint8Array(this.result);
                self.renderPdf(typedarray);
            };
            fileReader.readAsArrayBuffer(file);
        } else {
            self.renderImage(window.URL.createObjectURL(file));
        }
    }

    renderImage(url) {
        let self = this;
        var image = new Image();
        image.src = url;
        let originalCanvas = document.getElementById('original');
        let originalContext = originalCanvas.getContext('2d');
        image.onload = function() {
            originalCanvas.height = 768;
            originalCanvas.width = 1024;
            // originalCanvas.height = image.height;
            // originalCanvas.width = image.width;
            originalContext.drawImage(image, 0, 0, originalCanvas.width, originalCanvas.height);
            self.initPanCanvas();
            self.prepareEaselCanvas();
        };
    }

    renderPdf(typedarray) {
        let self = this;

        // Loaded via <script> tag, create shortcut to access PDF.js exports.
        var pdfjsLib = window['pdfjs-dist/build/pdf'];

        // The workerSrc property shall be specified.
        pdfjsLib.GlobalWorkerOptions.workerSrc = './scripts/pdf.worker.min.js';

        // Asynchronous download of PDF
        let loadingTask = pdfjsLib.getDocument(typedarray);
        loadingTask.promise.then(function(pdf) {
            console.log('PDF loaded');

            // Fetch the first page
            let pageNumber = 1;
            pdf.getPage(pageNumber).then(function(page) {
                console.log('Page loaded');
                self.scale = 3000 / page.getViewport().viewBox[3];

                if (self.scale < 2) {
                    self.greyScaleParam = 200;
                    self.whiteSpaceParam = 35;
                } else {
                    self.scale = 2.5;
                }

                let viewport = page.getViewport({ "scale": self.scale });

                // Prepare canvas using PDF page dimensions
                let original = document.getElementById('original');
                let context = original.getContext('2d');
                original.height = viewport.height;
                original.width = viewport.width;

                // Render PDF page into canvas context
                let renderContext = {
                    "canvasContext": context,
                    "viewport":      viewport
                };
                let renderTask = page.render(renderContext);

                renderTask.promise.then(function () {
                    console.log('Page rendered');
                    //preparing easel canvus when pdf render complete

                    self.initPanCanvas();

                    self.prepareEaselCanvas();
                });
            });
        }, function (reason) {
            console.error(reason);
        });
    }

    reset(onlyStage) {
        this.initBubble();
        this.panStage.clear();
        this.stage.clear();
        this.fileLoaded = false;
        if (!onlyStage) {
            let canvas = document.getElementById("demoCanvas");
            const ctx1 = canvas.getContext('2d');
            ctx1.clearRect(0, 0, canvas.width, canvas.height);
            canvas = document.getElementById("cropped");
            const ctx2 = canvas.getContext('2d');
            ctx2.clearRect(0, 0, canvas.width, canvas.height);
            canvas = document.getElementById("original");
            const ctx3 = canvas.getContext('2d');
            ctx3.clearRect(0, 0, canvas.width, canvas.height);
            canvas = document.getElementById("cornerPan");
            const ctx4 = canvas.getContext('2d');
            ctx4.clearRect(0, 0, canvas.width, canvas.height);
            document.getElementById("fileInput").value = "";
            let instruction = document.getElementById("instruction");
            instruction.innerHTML = "Choose a pdf file.";
        }
    }

    // rotate(degrees) {
    //     let bufferCanvas = document.getElementById('cropped');
    //     let image = new Image();
    //     image.src = bufferCanvas.toDataURL('image/png');
    //     image.onload = function(){
    //         let bufferContext = bufferCanvas.getContext('2d');
    //         bufferContext.clearRect(0,0,image.width,image.height);
    //         bufferContext.save();
    //         bufferContext.translate(image.width/2, image.height/2); // sets scale and origin
    //         bufferContext.rotate(degrees*Math.PI / 240);
    //         bufferContext.drawImage(image, -image.width / 2, -image.height / 2);
    //         bufferContext.restore();
    //     }
    // }

    // save() {
    //     var canvas = document.getElementById('original');
    //     canvas.toBlob(function(blob){
    //         savedBlob = blob;
    //         var link = document.createElement("a"); // Or maybe get it from the current document
    //         link.href = URL.createObjectURL(blob);
    //         link.download = "savedBlob.txt";
    //         link.innerHTML = "Click here to download the file";
    //         fs.writeFileSync('./data.json', balloons.join(',') , 'utf-8');
    //         // localStorage.setItem("balloons", JSON.stringify(balloons));
    //         link.click();
    //         stage.clear();
    //     },'image/png');

    // }

    // restore() {
    //     let image = new Image();
    //     let blob = savedBlob;
    //     let blobUrl = "savedBlob.txt";
    //     // balloons = JSON.parse(localStorage.getItem("balloons"));
    //     // image.src = URL.createObjectURL(blob);
    //     image.src = blobUrl;
    //     let originalCanvas = document.getElementById('original');
    //     let originalContext = originalCanvas.getContext('2d');
    //     image.onload = function(){
    //         originalCanvas.height = image.height;
    //         originalCanvas.width = image.width;
    //         originalContext.drawImage(image, 0, 0);
    //         prepareEaselCanvas();
    //     }
    // }

    prepareText(textData, bx, by, color) {
        let textHandler = function (text) {
            text.textAlign = 'center';
            text.textBaseline = "middle";
            text.x = bx;
            text.y = by;
        };
        let text = new createjs.Text();
        text.text = textData;
        text.color = color;
        text.font = this.font;
        textHandler.apply(this, [ text ]);
        return text;
    }

    autoscan() {
        let self = this;
        if (this.autoScanOngoing) {
            this.autoScanOngoing = false;
            document.getElementById("autoScan").innerText = "Auto Scan";
            this.$scope.$apply();
        } else {
            this.autoScanOngoing = true;
            document.getElementById("autoScan").innerText = "Stop Scan";
            let originalCanvas = document.getElementById('original');
            // imageRoad.load("test_images/1676806_REV_C.jpg", imageRoadLoaded);
            this.imageRoad.load(originalCanvas.toDataURL('image/png'), function() {
                self.imageRoadLoaded(self);
            });
        }
    }

    // Find Text regions in the road image
    imageRoadLoaded() {
        let segments = Marvin.findTextRegions(this.imageRoad, this.whiteSpaceParam, 10, 40, this.greyScaleParam);
        // var segments = Marvin.findTextRegions(imageRoad, 35, 10, 40, 200);
        this.drawSegments(segments);
    }

    drawSegments(segments) {
        if (this.autoScans.length > 0) {
            return;
        }
        for (let i in segments) {
            let seg = segments[i];
            // Skip segments that are too small
            if (seg.height >= 12) {
                let newSeg = {
                    "x":             seg.x1 - 3,
                    "y":             seg.y1 - 2,
                    "height":        seg.height + 5,
                    "width":         seg.width - 12,
                    "rectangle":     null,
                    "selectCommand": null
                };
                let merged = false;
                for (let j in this.autoScans) {
                    let existingSeg = this.autoScans[j];
                    if (this.checkIfOverlap(existingSeg, newSeg) || this.checkIfOverlap(newSeg, existingSeg)) {
                        let newx = Math.min(existingSeg.x, newSeg.x);
                        let newy = Math.min(existingSeg.y, newSeg.y);
                        existingSeg.width =  Math.max(existingSeg.x + existingSeg.width, newSeg.x + newSeg.width) - newx;
                        existingSeg.height = Math.max(existingSeg.y + existingSeg.height, newSeg.y + newSeg.height) - newy;
                        existingSeg.x = newx;
                        existingSeg.y = newy;
                        merged = true;
                        break;
                    }
                }
                if (!merged) {
                    this.autoScans.push(newSeg);
                }
            }
        }
        this.cropAndDetect();
    }

    checkIfOverlap(seg1, seg2) {
        return this.checkPointInside(seg1, seg2.x, seg2.y) ||
            this.checkPointInside(seg1, seg2.x + seg2.width, seg2.y) ||
            this.checkPointInside(seg1, seg2.x, seg2.y + seg2.height) ||
            this.checkPointInside(seg1, seg2.x + seg2.width, seg2.y + seg2.height);
    }

    checkPointInside(seg1, px, py) {
        if (seg1.x <= px && seg1.x + seg1.width >= px &&
            seg1.y <= py && seg1.y + seg1.height >= py) {
            return true;
        }
        return false;
    }

    combineBubbles() {
        this.bubblesToCombine.sort(function(a, b) {
            return b - a;
        });
        let combinedText = "";
        let combinedX = this.balloons[this.bubblesToCombine[0]].detectionParams.x;
        let combinedY = this.balloons[this.bubblesToCombine[0]].detectionParams.y;
        let combinedHeight = this.balloons[this.bubblesToCombine[0]].detectionParams.height;
        let combinedWidth = this.balloons[this.bubblesToCombine[0]].detectionParams.width;
        for (let i = 0; i < this.bubblesToCombine.length; i++) {
            let balloon = this.balloons[this.bubblesToCombine[i]];
            combinedText = balloon.value + combinedText;
            if (balloon.detectionParams.x < combinedX) {
                if (balloon.detectionParams.x + balloon.detectionParams.width > combinedX + combinedWidth) {
                    combinedX = balloon.detectionParams.x;
                    combinedWidth = balloon.detectionParams.width;
                } else {
                    combinedWidth = (combinedX - balloon.detectionParams.x) + combinedWidth;
                    combinedX = balloon.detectionParams.x;
                }
            } else {
                if (balloon.detectionParams.x + balloon.detectionParams.width > combinedX + combinedWidth) {
                    combinedWidth = (balloon.detectionParams.x - combinedX) + balloon.detectionParams.width;
                }
            }
            if (balloon.detectionParams.y < combinedY) {
                if (balloon.detectionParams.y + balloon.detectionParams.height > combinedY + combinedHeight) {
                    combinedY = balloon.detectionParams.y;
                    combinedHeight = balloon.detectionParams.height;
                } else {
                    combinedHeight = (combinedY - balloon.detectionParams.y) + combinedHeight;
                    combinedY = balloon.detectionParams.y;
                }
            } else {
                if (balloon.detectionParams.y + balloon.detectionParams.height > combinedY + combinedHeight) {
                    combinedHeight = (balloon.detectionParams.y - combinedY) + balloon.detectionParams.height;
                }
            }
            this.removeBaloon(this.bubblesToCombine[i]);
        }
        this.detectionParams = {
            "x":             combinedX,
            "y":             combinedY,
            "height":        combinedHeight,
            "width":         combinedWidth,
            "rectangle":     null,
            "selectCommand": null
        };
        this.bubblesToCombine = [];
        this.postDetection(combinedText);
    }

    changeCombineMode() {
        if (this.combineMode) {
            this.combineMode = false;
            let mergeLabel = document.getElementById("mergeLabel");
            mergeLabel.innerText = "Merge";
            this.combineBubbles();
        } else {
            this.bubblesToCombine.push(this.currentBalloon);
            this.balloons[this.currentBalloon].circle.graphics.clear().beginStroke("black").beginFill("#0000E5").drawCircle(0, 0, 15);
            this.stage.update();
            this.combineMode = true;
            let mergeLabel = document.getElementById("mergeLabel");
            mergeLabel.innerText = "Merge all selected";
        }
        this.listElement.style.display = "none";
    }

    replaceSymbolChar(text) {
        let gdt = [ ":", "~", "!", "#", "$", "%", ">", "<", "?", "]", ";", "\\", "^", "&", "*", "[", "_", "{", "}" ];
        let subst = [ "À", "Æ", "Ç", "È", "Ì", "Ð", "Ò", "Ñ", "Ù", "¶", "Ý", "Þ", "ß", "à", "æ", "è", "¥", "£", "µ" ];

        for (let i = 0; i < gdt.length; i++) {
            if (text.includes(subst[i])) {
                text = text.replaceAll(subst[i], gdt[i]);
            }
        }
        return text;
    }

    manualScanToggle() {
        if (this.manualMode) {
            this.manualMode = false;
            document.getElementById("manualScan").innerText = "Manual Scan: Start";
            // instance.resume();
        } else {
            this.manualMode = true;
            document.getElementById("manualScan").innerText = "Manual Scan: End";
            // instance.pause();
        }
    }

    initPanCanvas() {
        let self = this;
        let panCanvas = document.getElementById('cornerPan');
        panCanvas.width = original.width * this.cornerScale;
        panCanvas.height = original.height * this.cornerScale;

        this.panStage = new createjs.Stage("cornerPan");
        let image = new createjs.Bitmap(original);
        image.scaleX = this.cornerScale;
        image.scaleY = this.cornerScale;
        this.panStage.addChild(image);
        let rectangle = new createjs.Shape();
        rectangle.graphics.beginStroke("black").setStrokeStyle(2);
        rectangle.graphics.drawRect(0, 0, panCanvas.width, panCanvas.height);
        this.panStage.addChild(rectangle);

        let transform = this.instance.getTransform();
        let panRectangle = new createjs.Shape();
        panRectangle.graphics.beginStroke("#FF7E82").setStrokeStyle(2);
        let rectHeight = (screen.availHeight - 240) * this.cornerScale / transform.scale;
        let rectWidth = (screen.availWidth - 240) * this.cornerScale / transform.scale;
        panRectangle.alpha = .3;
        panRectangle.graphics.beginFill('#FF7E82');
        this.panRectangleCommand = panRectangle.graphics.drawRect(0, 0, rectWidth, rectHeight).command;
        let x, y;

        const mousedownFunc = function(event) {
            if (event.nativeEvent.button == 0) {
                if (self.listElement.style.display != "none") {
                    self.listElement.style.display = "none";
                }
                x = event.stageX;
                y = event.stageY;
            }
        };

        panRectangle.addEventListener('mousedown', mousedownFunc);

        const pressMoveFunc = function (event) {
            let width = (event.stageX - x) / self.cornerScale;
            let height = (event.stageY - y) / self.cornerScale;
            transform = self.instance.getTransform();
            self.instance.smoothMoveTo(transform.x - width, transform.y - height);
        };

        panRectangle.addEventListener('pressmove', pressMoveFunc);

        this.panStage.addChild(panRectangle);
        this.panStage.update();
    }

    modalOkClicked() {
        // var modalText = document.getElementById("modalText");
        // if (modalText) {
        //     if (modalText.value != this.balloons[this.currentBalloon].value) {
        //         this.balloons[this.currentBalloon].rectText.text = modalText.value;
        //         this.balloons[this.currentBalloon].value = modalText.value;
        //     }
        // }
        // this.stage.update();
    }

    updateCharDim(self, text) {
        self.clearCharDimModal(self);
        let textList = text.split('\n');
        textList.pop();
        let index = 1;
        textList.forEach(t => {
            self.addTextToCharDim(self, t, index++);
        });
        self.charDimStage.update();
    }

    addTextToCharDim(self, text, index) {
        let html = document.createElement('div');
        html.id = 'ab';
        html.innerHTML = self.prepareGdtSymbol(text);
        html.contentEditable = true;
        html.style.height = '25px';
        /* html.style.width =  "200px"; */
        html.style.width =  text.length * 12 + "px";
        html.style.position = "absolute";
        html.style.top = 0;
        html.style.left = 0;
        html.style.border = "none";
        html.style.resize = "none";
        html.oninput = function(evt) {
            html.style.width = self.replaceSpanTags(html.innerHTML).length * 12 + "px";
            // html.style.width = html.value * 9 + "px"
        };
        html.onclick = function(evt) {
            alert("Charecteristics: " + self.parseCharecteristics(text)
                + "\nMulti: " + self.parseMulti(text)
                + "\nTolerance: " + self.parseTolerance(text)
                + "\nDatum: " + self.parseDatum(text)
                + "\nTarget: " + self.parseTarget(text)
                + "\nNotes: " + self.parseNotes(text));
            // html.style.width = html.value * 9 + "px"
        };
        let charBody = document.getElementById('charBody');
        charBody.appendChild(html);

        let gg = new createjs.DOMElement(html);
        gg.x = 20;
        gg.y = 25 * index;
        self.charDimStage.addChild(gg);
    }

    replaceSpanTags(text) {
        return text.replace(/<\/?span[^>]*>/g, "");
    }

    clearCharDimModal(self) {
        self.charDimStage.clear();
        let charBody = document.getElementById('charBody');
        while (charBody.childElementCount > 1) {
            charBody.removeChild(charBody.lastElementChild);
        }
    }

    prepareGdtSymbol(text) {
        let gdt = [ ":", "~", "!", "#", "$", "%", ">", "<", "?", "]", ";", "\\", "^", "&", "*", "[", "_", "{", "}" ];
        let subst = [ "À", "Æ", "Ç", "È", "Ì", "Ð", "Ò", "Ñ", "Ù", "¶", "Ý", "Þ", "ß", "à", "æ", "è", "¥", "£", "µ" ];

        for (let i = 0; i < gdt.length; i++) {
            if (text.includes(subst[i])) {
                text = text.replaceAll(subst[i], "<span class='gdtSymbolSpan'>" + gdt[i] + "</span>");
            }
        }
        return text;
    }

    //Finds and returns the first gdt symbol found in the string.
    parseCharecteristics(text) {
        let subst = [ "À", "Æ", "Ç", "È", "Ì", "Ð", "Ò", "Ñ", "Ù", "¶", "Ý", "Þ", "ß", "à", "æ", "è", "¥", "£", "µ" ];
        for (let i = 0; i < text.length; i++) {
            if (subst.includes(text[i])) {
                return text[i];
            }
        }
    }

    //Finds and returns integer found before or after x/X.
    //Example: "x2 123.113" will return 2
    //Example: "ABC 12X 12.12" will return 12
    parseMulti(text) {
        let matches = text.match(/((\d+X)|(X\d+))/ig);
        if (matches && matches.length > 0) {
            return matches[0].match(/\d+/g)[0];
        }
        return "";
    }

    //Finds and returns integer or float found after +-
    //Example: "x2 +-123.113" will return 123.113
    //Example: "ABC 12X 10+-.12" will return .12
    parseTolerance(text) {
        let matches = text.match(/¶\.?\d+/g);
        if (matches && matches.length > 0) {
            return matches[0].match(/\.?\d+/g)[0];
        }
        return "";
    }

    //Finds Charecters given in last frames of feature control frame
    //Example: "12|10.121|A|B|C" will return [A, B, C]
    //Example: "12|10.12 D|A|C" will return [A, C]
    parseDatum(text) {
        let subStrList = text.split("|");
        let datums = [];
        if (subStrList && subStrList.length > 0) {
            subStrList.forEach(subStr => {
                if (subStr.length === 1 && subStr.match(/[a-z]/ig)) {
                    datums.push(subStr);
                }
            });
        }
        return datums;
    }

    //Finds the first number in the string that is not tolerance or multi
    //Example: "x2 123.113" will return 123.113
    //Example: "ABC 12X 10+-.12" will return 10
    parseTarget(text) {
        let matches = text.match(/(?!(x|¶))(\d*\.?\d+|\d+)(?!x)/ig);
        return matches && matches.length > 0 ? matches[0] : "";
    }

    parseNotes(text) {
        let matches = text.match(/([a-z][a-z]([a-z]|\s)*)/ig);
        return matches && matches.length > 0 ? matches[0] : "";
    }
}
export default DashboardController;
