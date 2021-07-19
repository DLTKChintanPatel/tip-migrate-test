// LINT_TAG 46BF1BA2294B5DFD7BA6A11E15E84A22BA359EE2B39E579186993D1F51C45993
'use strict';
import $log from 'hlog';
import CharManagementController from '../CharManagement.controller';
import panzoom from 'panzoom';
import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';
import { openManufacturerFindForm } from '../../common/manufacturerFindForm/manufacturerFindForm.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openPoNumberFindForm } from '../../common/poNumberFindForm/poNumberFindForm.controller';
import { openProcessCodeFindForm } from '../../common/processCodeFindForm/processCodeFindForm.controller';
import { openStepOrderFindForm } from '../../common/stepOrderFindForm/stepOrderFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import lodash, { findLastIndex } from 'lodash';

//TODO: Change variable names with balloons with bubbles
//TODO: change usage of dom elements to using angular/jquery
class CharManagementFormViewController extends CharManagementController {
    constructor(charManagementFormViewService, dataService, $state, charManagementDomain, $q, $scope, $timeout, charManagementService, messageDialogBoxService) {
        super("charManagementFormView", charManagementService, dataService, $state, charManagementDomain, $q, $scope, $timeout, messageDialogBoxService);
        $log.info("CharManagementFormViewController");
        this.scope = $scope;
        this.charManagementFormViewService = charManagementFormViewService;
        this.charManagementDomain = charManagementDomain;
        this.dataService = dataService;
        this.timeout = $timeout;
        this.toggledOverlay = false;
        this.loadData();
        this.initUi();
        this.currentBubbleRecord = {};

        let self = this;

        if (this.domain.fileRef) {
            self.loadFile(self);
        }

        this.scope.$on('tip:logout', (event) => {
            this.removeOrAddFormVieweners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        self.worker = Tesseract.createWorker({
            "langPath":    './scripts',
            "gzip":        false,
            "logger":      m => console.log(m),
            "cacheMethod": "none"
        });

        (async () => {
            $("#myLoadPanel").dxLoadPanel("instance").show();
            await self.worker.load();
            await self.worker.loadLanguage('gdt_model_16');
            await self.worker.initialize('gdt_model_16');
            self.languageLoaded = true;
            $("#myLoadPanel").dxLoadPanel("instance").hide();
        })();

        self.scope.$on('CREATE_NEW', () => {
            self.charManagementRecord = self.domain.currentSelectedRecord;
            self.initUi();
            self.loadFile(self);
        });

        self.scope.$on('SAVE_RECORD', () => {
            self.saveRecord(self.charManagementRecord);
        });

        self.scope.$on('RECORD_CHANGED', () => {
            self.charManagementRecord = null;
            self.timeout(() => {
                self.initUi();
                self.loadData();
            }, 10);
        });
    }

    initUi() {
        //TODO: Refactor to separate the initializations which is needed only once.
        this.timeout(() => {
            this.initEventListeners();
            this.initBubbleCanvas();
            this.initHeaderDrawer();
            this.initDropDownLists();
        }, 10);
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

        document.addEventListener('contextmenu', event => event.preventDefault());
    }

    initBubbleCanvas() {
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
                    self.listElement.style.top = (e.layerY - 10) + "px";
                    self.listElement.style.left = (e.layerX) + "px";
                }
                let ignore = self.manualMode || self.combineMode || self.bubbleClicked;
                self.bubbleClicked = false;
                return ignore;
            }
        });
        this.scale = 2.5;
        this.savedBlob = {};
        this.balloons = [];
        this.newBubbleNo = 0;
        this.fileName = "";
        this.currentBalloon = -1;
        this.detectionParams = {};
        this.originalParams = {};
        this.autoScans = [];
        this.combineMode = false;
        this.mergeLabal = this.vari[0].MERGE;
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
        this.manualScanLabel = this.getVariMessage("MANUAL_MODE");
        this.autoScanLabel = this.getVariMessage("AUTO_SCAN");
        this.domain.bubbleList = [];
        this.domain.updatedBubbleList = [];
        this.charDimensionsList = [];
        this.currentBubbleRecord = null;
        this.currentBubbleRow = null;
        this.stage = null;
        this.panStage = null;
        this.charDimStage = new createjs.Stage("charDim");

        this.critInstructionElement = {
            "id":         "critInstruction",
            "isReadOnly": false,
            "dataSource": self.currentBubbleRow,
            "bindValue":  "critInstruction"
        };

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
    }

    initHeaderDrawer() {
        this.charManageDrawerView = [];
        this.headerUiFields();
        this.assignUILayoutDataSources(this.charManageDrawerView);
        this.lookUpUIElementById = super.createAndLoadLookUpMap([ this.charManageDrawerView ]);
    }

    initDropDownLists() {
        this.charManagementRecord.uomTypeList = [
            {
                "id":   "M",
                "name": "Metric"
            },
            {
                "id":   "I",
                "name": "Imperial"
            } ];
        this.charManagementRecord.siteCodeList = [];
        this.methodElementArrayList = [
            {
                "id":   "%",
                "name": "%-Percent"
            },
            {
                "id":   "1916",
                "name": "1916 - MIL-STD 1916 Sampling Procedure"
            },
            {
                "id":   "AUTO",
                "name": "AUTO - Automatic Sampling Code"
            },
            {
                "id":   "F",
                "name": "F -Fixed Quantity"
            },
            {
                "id":   "Z14",
                "name": "Z14 - ANSI/ASQC Z1.4 Sampling Procedure"
            } ];
        this.getAqlSampleListByPlanCode();
        this.loadDescriptionListsData();
        this.frequencyTypeList = [ "", "D", "W", "M", "Y" ];
        this.qtyTypeList = [ "", "P", "L" ];
        this.toleranceTypeList = [
            {
                "id":   "ATT",
                "name": this.getVariMessage("ATTRIBUTE")
            },
            {
                "id":   "BIL",
                "name": this.getVariMessage("BI_LATETERAL")
            },
            {
                "id":   "UNI",
                "name": this.getVariMessage("UNILATERAL")
            },
            {
                "id":   "UMN",
                "name": this.getVariMessage("UNILATERAL_MIN_ONLY")
            },
            {
                "id":   "UMX",
                "name": this.getVariMessage("UNILATERAL_MAX_ONLY")
            },
            {
                "id":   "UMM",
                "name": this.getVariMessage("UNILATERAL_MIN_MAX")
            },
            {
                "id":   "TO",
                "name": this.getVariMessage("TARGET_ONLY")
            },
            {
                "id":   "DC",
                "name": this.getVariMessage("DATA_COLLECTION")
            },
            {
                "id":   "POS",
                "name": this.getVariMessage("POSITION")
            }
        ];

        this.charDropDownList = [
            {
                "name":       "Straightness",
                "symbol":     "¥",
                "fontSymbol": "_",
            },
            {
                "name":       "Flatness",
                "symbol":     "è",
                "fontSymbol": "[",
            },
            {
                "name":       "Circularity",
                "symbol":     "£",
                "fontSymbol": "{",
            },
            {
                "name":       "Cylindricity",
                "symbol":     "µ",
                "fontSymbol": "}",
            },
            {
                "name":       "Profile of a Surface",
                "symbol":     "Æ",
                "fontSymbol": "~",
            },
            {
                "name":       "Profile of a Line",
                "symbol":     "Ç",
                "fontSymbol": "!",
            },
            {
                "name":       "Perpendicularity",
                "symbol":     "à",
                "fontSymbol": "&",
            },
            {
                "name":       "Angularity",
                "symbol":     "ß",
                "fontSymbol": "^"
            },
            {
                "name":       "Parallelism",
                "symbol":     "æ",
                "fontSymbol": "*",
            },
            {
                "name":       "Position",
                "symbol":     "È",
                "fontSymbol": "#",
            },
            {
                "name":       "Concentricity",
                "symbol":     "Ì",
                "fontSymbol": "$",
            },
            {
                "name":       "Symmetry",
                "symbol":     "Ð",
                "fontSymbol": "%",
            },
            {
                "name":       "Circular runout",
                "symbol":     "Ý",
                "fontSymbol": ";",
            },
            {
                "name":       "Total runout",
                "symbol":     "Þ",
                "fontSymbol": "\\",
            }
        ];

        this.headerFields = [
            {
                "id":   "drawingNo",
                "name": this.getVariMessage("DRAWING_NO")
            },
            {
                "id":   "drawingRev",
                "name": this.getVariMessage("DRAWING_REV")
            },
            {
                "id":   "partNumber",
                "name": this.getVariMessage("PART_NUMBER")
            },
            {
                "id":   "partRevision",
                "name": this.getVariMessage("PART_REVISION")
            },
            {
                "id":   "supplier",
                "name": this.getVariMessage("SUPPLIER")
            },
            {
                "id":   "siteCode",
                "name": this.getVariMessage("SITE_CODE")
            },
            {
                "id":   "customerNumber",
                "name": this.getVariMessage("CUSTOMER")
            },
            {
                "id":   "manufacturer",
                "name": this.getVariMessage("MANUFACTURER")
            }
        ];
    }

    prepareEaselCanvas() {
        let self = this;
        let diagram = new Image();
        let stageCanvas = document.getElementById('demoCanvas');
        let originalCanvas = document.getElementById('original');
        diagram.src = originalCanvas.toDataURL('image/png');
        stageCanvas.height = originalCanvas.height;
        stageCanvas.width = originalCanvas.width;

        //TODO: Check if diagram is needed and refactor
        diagram.onload = function() {
            self.fileLoaded = true;
            self.scope.$apply();
            self.stage = new createjs.Stage("demoCanvas");
            let bitmap = new createjs.Bitmap(originalCanvas);
            self.stage.addChild(bitmap);
            let x, y, width, height, selectCommand;
            let rectangle;

            bitmap.on("mousedown", function(event) {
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
            });

            bitmap.on('pressmove', function (event) {
                width = event.stageX - x;
                height = event.stageY - y;
                if (self.manualMode) {
                    selectCommand.h = height;
                    selectCommand.w  = width;
                    self.stage.update();
                }
            });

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
            $("#myLoadPanel").dxLoadPanel("instance").hide();
            if (self.charManagementRecord.gCharManagementPk && !self.toggledOverlay) {
                self.loadBubbles();
            }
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
            $("#autoScanCircle").css("color", "red");
            this.autoScanLabel = this.getVariMessage("AUTO_SCAN");
            this.scope.$apply();
            return;
        }

        //TODO: Check and remove if all this is necessary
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
            "selectCommand": selectCommand,
            "bubbleState":   "N"
        };

        this.detect();
    }

    detect() {
        let bufferCanvas = document.getElementById('cropped');
        this.worker.recognize(bufferCanvas.toDataURL())
            .then(({ "data": { text } }) => {
                if (text && text.length > 2) {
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

    postDetection(text, loading) {
        if (!loading && !this.combineMode) {
            this.initNewBubble(text);
        } else {
            this.combineMode = false;
        }
        let newRectangle = new createjs.Shape();
        this.removeRectangle(this.detectionParams.rectangle);
        newRectangle.graphics.beginStroke("black").setStrokeStyle(2);
        newRectangle.alpha = .1;
        newRectangle.graphics.beginFill('#EBBB39');
        newRectangle.text = text;
        this.detectionParams.selectCommand = newRectangle.graphics.drawRect(this.detectionParams.x,
            this.detectionParams.y, this.detectionParams.width, this.detectionParams.height).command;
        this.detectionParams.selectCommand.alpha = .1;
        this.stage.addChild(newRectangle);
        this.createBalloon(text, this.detectionParams.x - 15, this.detectionParams.y - 15, newRectangle);
    }

    removeRectangle(rectangle) {
        this.stage.removeChild(rectangle);
        this.stage.update();
    }

    createBalloon(textVal, bx, by, rectangle) {
        bx = Math.max(bx, 15);
        by = Math.max(by, 15);
        let self = this;
        let circle = new createjs.Shape();
        if (this.detectionParams.bubbleState == "A") {
            this.colorCircle(circle, "#5B9618");
        } else {
            this.colorCircle(circle, "#E50000");
        }
        circle.aplha = .2;
        circle.x = bx;
        circle.y = by;

        let container = new createjs.Container();
        container.x = 0;
        container.y = 0;
        container.addChild(circle);
        let text = this.prepareText(this.newBubbleNo, bx, by, '#ffffff', "20px Arial");
        container.addChild(text);
        this.balloons.push({
            'id':        this.newBubbleNo,
            'value':     textVal,
            'container': container,
            'circle':    circle,
            'text':      text,
            'rectangle': rectangle,
            'location':  this.detectionParams,
            'rStatus':   'A'
        });
        this.stage.addChild(container);
        this.stage.update();
        this.detectionParams = {};
        let bubble = this.balloons[this.balloons.length - 1];
        container.on("mousedown", function (evt) {
            self.bubbleClicked = true;
            if (evt.nativeEvent.button == 0) {
                if (self.combineMode) {
                    let index = self.bubblesToCombine.findIndex(rec => rec == bubble.id);
                    if (index == -1) {
                        self.bubblesToCombine.push(bubble.id);
                        self.colorCircle(circle, "#0000E5");
                    } else {
                        self.bubblesToCombine.splice(index, 1);
                        self.colorCircle(circle, "#E50000");
                    }
                    self.stage.update();
                } else {
                    if (self.currentBalloon != bubble.id) {
                        if (!self.charDimensionPaneVisible) {
                            self.showCharDimensionPanel();
                        } else {
                            self.updateCharDimProperties(self);
                        }
                        self.currentBalloon = bubble.id;
                        self.currentBubbleRecord = self.domain.bubbleList.find(b => b.bubbleNo == bubble.id);
                        if (self.currentBubbleRecord) {
                            self.charDimensionsList = JSON.parse(self.currentBubbleRecord.charDimPropertiesString);
                            self.currentBubbleRow = (self.charDimensionsList && self.charDimensionsList.length > 0) ?
                                self.charDimensionsList[0] : {};
                            self.currentBubbleRowIndex = 0;
                        }
                        self.charDimEnabled = self.currentBubbleRecord.bubbleState != "A";
                        self.acceptEditLabel = self.charDimEnabled ? self.getVariMessage("ACCEPT") : self.getVariMessage("EDIT");
                        self.updateCharDim(self, self.currentBubbleRecord.bubbleTextString);
                        self.prepareHint(self, 1, self.charDimensionsList.length);
                    } else {
                        self.updateCharDimProperties(self);
                        self.hideCharDimensionPanel();
                    }

                    self.scope.$apply();
                }
            } else {
                self.currentBalloon = bubble.id;
                self.bubbleRightClicked = true;
            }
        });
        if (self.autoScans.length > 0)  {
            if (!self.autoScanOngoing) {
                self.autoScans = [];
            } else {
                self.cropAndDetect();
            }
        } else if (self.autoScanOngoing) {
            self.autoScanOngoing = false;
            $("#autoScanCircle").css("color", "red");
            this.autoScanLabel = this.getVariMessage("AUTO_SCAN");
            this.scope.$apply();
        }
    }

    loadFile(self) {
        if (self.domain.fileRef && self.domain.fileRef.name.endsWith("pdf")) {
            let fileReader = new FileReader();
            fileReader.onload = function() {
                let typedarray = new Uint8Array(this.result);
                self.renderPdf(typedarray);
            };
            fileReader.readAsArrayBuffer(self.domain.fileRef);
        } else if (self.domain.fileRef) {
            self.renderImage(window.URL.createObjectURL(self.domain.fileRef));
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
            originalContext.drawImage(image, 0, 0, originalCanvas.width, originalCanvas.height);
            self.initPanCanvas();
            self.prepareEaselCanvas();
        };
    }

    renderPdf(typedarray) {
        let self = this;

        $("#myLoadPanel").dxLoadPanel("instance").show();
        var pdfjsLib = window['pdfjs-dist/build/pdf'];
        pdfjsLib.GlobalWorkerOptions.workerSrc = './scripts/pdf.worker.min.js';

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

    //TODO: check if only stage is needed and remove
    reset(onlyStage) {
        this.panStage.clear();
        this.stage.clear();
        this.initBubbleCanvas();
        this.fileLoaded = false;
        if (!onlyStage) {
            let canvas = document.getElementById("demoCanvas");
            const ctx1 = canvas.getContext('2d');
            $("#demoCanvas").off();
            ctx1.clearRect(0, 0, canvas.width, canvas.height);
            canvas = document.getElementById("cropped");
            const ctx2 = canvas.getContext('2d');
            $("#canvas").off();
            ctx2.clearRect(0, 0, canvas.width, canvas.height);
            canvas = document.getElementById("original");
            const ctx3 = canvas.getContext('2d');
            $("#original").off();
            ctx3.clearRect(0, 0, canvas.width, canvas.height);
            canvas = document.getElementById("cornerPan");
            const ctx4 = canvas.getContext('2d');
            $("#cornerPan").off();
            ctx4.clearRect(0, 0, canvas.width, canvas.height);
        }
    }

    prepareText(textData, bx, by, color, font) {
        let textHandler = function (text) {
            text.textAlign = 'center';
            text.textBaseline = "middle";
            text.x = bx;
            text.y = by;
        };
        let text = new createjs.Text();
        text.text = textData;
        text.color = color;
        text.font = font;
        textHandler.apply(this, [ text ]);
        return text;
    }

    autoScan() {
        let self = this;
        if (this.autoScanOngoing) {
            this.autoScanOngoing = false;
            $("#autoScanCircle").css("color", "red");
            this.autoScanLabel = this.getVariMessage("AUTO_SCAN");
            this.scope.$apply();
        } else {
            if (this.balloons && this.balloons.length > 0) {
                this.removeBubbles(this.balloons);
            }
            this.autoScanOngoing = true;
            this.autoScanLabel = this.getVariMessage("STOP_SCAN");
            $("#autoScanCircle").css("color", "green");
            let originalCanvas = document.getElementById('original');
            //TODO: Rename variable and method names
            this.imageRoad.load(originalCanvas.toDataURL('image/png'), function() {
                self.imageRoadLoaded(self);
            });
        }
    }

    imageRoadLoaded() {
        let segments = Marvin.findTextRegions(this.imageRoad, this.whiteSpaceParam, 10, 40, this.greyScaleParam);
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
        let balloon = this.balloons.find(b => b.id == this.bubblesToCombine[0] && b.rStatus == "A");
        let combinedX = balloon.location.x;
        let combinedY = balloon.location.y;
        let combinedHeight = balloon.location.height;
        let combinedWidth = balloon.location.width;
        let removeList = [];
        for (let i = 0; i < this.bubblesToCombine.length; i++) {
            balloon = this.balloons.find(b => b.id == this.bubblesToCombine[i] && b.rStatus == "A");
            combinedText = balloon.value + combinedText;
            //TODO: Take this combination process in a method
            if (balloon.location.x < combinedX) {
                if (balloon.location.x + balloon.location.width > combinedX + combinedWidth) {
                    combinedX = balloon.location.x;
                    combinedWidth = balloon.location.width;
                } else {
                    combinedWidth = (combinedX - balloon.location.x) + combinedWidth;
                    combinedX = balloon.location.x;
                }
            } else {
                if (balloon.location.x + balloon.location.width > combinedX + combinedWidth) {
                    combinedWidth = (balloon.location.x - combinedX) + balloon.location.width;
                }
            }
            if (balloon.location.y < combinedY) {
                if (balloon.location.y + balloon.location.height > combinedY + combinedHeight) {
                    combinedY = balloon.location.y;
                    combinedHeight = balloon.location.height;
                } else {
                    combinedHeight = (combinedY - balloon.location.y) + combinedHeight;
                    combinedY = balloon.location.y;
                }
            } else {
                if (balloon.location.y + balloon.location.height > combinedY + combinedHeight) {
                    combinedHeight = (balloon.location.y - combinedY) + balloon.location.height;
                }
            }
            if (i < this.bubblesToCombine.length - 1) {
                removeList.push(balloon);
            } else {
                balloon.rStatus = 'I';
                this.stage.removeChild(balloon.rectangle);
                this.stage.removeChild(balloon.container);
                this.detectionParams = {
                    "x":             combinedX,
                    "y":             combinedY,
                    "height":        combinedHeight,
                    "width":         combinedWidth,
                    "rectangle":     null,
                    "selectCommand": null,
                    "bubbleState":   "N"
                };
                this.newBubbleNo = balloon.id;
                this.bubblesToCombine = [];
                this.updateCombinedBubble(balloon.id, combinedText);
                this.postDetection(combinedText);
            }
        }
        this.removeBubbles(removeList);
    }

    changeCombineMode() {
        if (this.combineMode) {
            this.mergeLabal = this.vari[0].MERGE;
            this.combineBubbles();
        } else {
            this.balloons.sort(function(a, b) {
                return a.id - b.id;
            });
            this.bubblesToCombine.push(this.currentBalloon);
            let balloon = this.balloons.find(b => b.id == this.currentBalloon && b.rStatus == "A");
            this.colorCircle(balloon.circle, "#0000E5");
            this.stage.update();
            this.combineMode = true;
            this.mergeLabal = this.vari[0].MERGE_ALL_SELECTED;
        }
        this.listElement.style.display = "none";
    }

    manualScanToggle() {
        if (this.manualMode) {
            this.manualMode = false;
            this.manualScanLabel = this.getVariMessage("MANUAL_MODE");
        } else {
            this.manualMode = true;
            this.manualScanLabel = this.getVariMessage("STOP_MANUAL");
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

    headerUiFields() {
        this.charManageDrawerView = [
            {
                "id":                "drawingNo",
                "elementType":       "input",
                "displayLabelID":    "DRAWING_NO",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "charManagementRecord",
                "bindValue":         "drawingNo",
                "width":             "col-md-12",
                "ngChangeEventName": "dataModified",
                "maxlength":         10,
            },
            {
                "id":                "drawingRev",
                "elementType":       "input",
                "displayLabelID":    "DRAWING_REV",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "charManagementRecord",
                "bindValue":         "drawingRev",
                "width":             "col-md-12",
                "ngChangeEventName": "dataModified",
                "maxlength":         30,
            },
            {
                "id":                "partNumber",
                "elementType":       "searchableinput",
                "displayLabelID":    "PART_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "charManagementRecord",
                "ngClickEventName":  "insertPartNumber",
                "bindValue":         "partNumber",
                "width":             "col-md-12",
                "ngChangeEventName": "dataModified",
                "maxlength":         50,
            },
            {
                "id":                "partRevision",
                "elementType":       "input",
                "displayLabelID":    "PART_REVISION",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "charManagementRecord",
                "bindValue":         "partRevision",
                "width":             "col-md-12",
                "ngChangeEventName": "dataModified",
                "maxlength":         20,
            },
            {
                "id":                "supplier",
                "elementType":       "searchableinput",
                "displayLabelID":    "SUPPLIER",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "charManagementRecord",
                "ngClickEventName":  "openSupplierFindForm",
                "bindValue":         "supplier",
                "width":             "col-md-12",
                "ngChangeEventName": "supplierUpdated",
                "maxlength":         30,
            },
            {
                "id":                "siteCode",
                "elementType":       "dropdown",
                "displayLabelID":    "SITE_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "charManagementRecord",
                "bindValue":         "siteCode",
                "width":             "col-md-12",
                "ngChangeEventName": "dataModified",
                "dropdownselection": "siteCodeList",
            },
            {
                "id":                "customerNumber",
                "elementType":       "searchableinput",
                "displayLabelID":    "CUSTOMER",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "charManagementRecord",
                "bindValue":         "customerNumber",
                "ngClickEventName":  "openCustomerFindForm",
                "width":             "col-md-12",
                "ngChangeEventName": "dataModified",
                "maxlength":         30,
            },
            {
                "id":                "manufacturer",
                "elementType":       "searchableinput",
                "displayLabelID":    "MANUFACTURER",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "charManagementRecord",
                "bindValue":         "manufacturer",
                "ngClickEventName":  "openManufacturerFindForm",
                "width":             "col-md-12",
                "ngChangeEventName": "dataModified",
                "maxlength":         25,
            },
            {
                "id":                "poNumber",
                "elementType":       "searchableinput",
                "displayLabelID":    "PO_NUMBER",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "charManagementRecord",
                "bindValue":         "poNumber",
                "ngClickEventName":  "insertPoNumber",
                "width":             "col-md-12",
                "ngChangeEventName": "dataModified",
                "maxlength":         20,
            },
            {
                "id":                "poLine",
                "elementType":       "number",
                "displayLabelID":    "PO_LINE",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "charManagementRecord",
                "bindValue":         "poLine",
                "ngChangeEventName": "dataModified",
                "integerLen":        10,
                "floatLen":          0
            },
            {
                "id":                "operationCode",
                "elementType":       "searchableinput",
                "displayLabelID":    "OPERATION_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "charManagementRecord",
                "bindValue":         "operationCode",
                "ngClickEventName":  "openOperationFindForm",
                "width":             "col-md-12",
                "ngChangeEventName": "dataModified",
                "maxlength":         15,
            },
            {
                "id":                "stepOrder",
                "elementType":       "numbersearchable",
                "displayLabelID":    "STEP_ORDER",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "charManagementRecord",
                "bindValue":         "stepOrder",
                "ngClickEventName":  "openStepOrderFindForm",
                "ngChangeEventName": "dataModified",
                "integerLen":        10,
                "floatLen":          0
            },
            {
                "id":                "stepOrderSub",
                "elementType":       "numbersearchable",
                "displayLabelID":    "SUB_STEP_ORDER",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "charManagementRecord",
                "bindValue":         "stepOrderSub",
                "ngClickEventName":  "openStepOrderFindForm",
                "ngChangeEventName": "dataModified",
                "integerLen":        10,
                "floatLen":          0
            },
            {
                "id":                "processCode",
                "elementType":       "searchableinput",
                "displayLabelID":    "PROCESS_CODE",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "charManagementRecord",
                "bindValue":         "processCode",
                "ngClickEventName":  "openProcessCodeFindForm",
                "width":             "col-md-12",
                "ngChangeEventName": "dataModified",
                "maxlength":         20,
            },
            {
                "id":                "critStatus",
                "elementType":       "input",
                "displayLabelID":    "CRITERIA_STATUS",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "charManagementRecord",
                "bindValue":         "critStatus",
                "width":             "col-md-12",
                "ngChangeEventName": "dataModified",
                "maxlength":         1,
            },
            {
                "id":                "critDesc",
                "elementType":       "textareaForTextSummary",
                "displayLabelID":    "DESCRIPTION",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "charManagementRecord",
                "bindValue":         "critDesc",
                "width":             "col-md-12",
                "ngChangeEventName": "dataModified",
                "zoomMemoEventName": "openZoomMemoForm",
                "maxlength":         30,
            },
            {
                "id":                "units2",
                "elementType":       "dropdownExtended",
                "displayLabelID":    "UOM_TYPE",
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "charManagementRecord",
                "bindValue":         "units2",
                "width":             "col-md-12",
                "ngChangeEventName": "dataModified",
                "dropdownselection": "uomTypeList",
            },

        ];
    }

    openZoomMemoForm(element) {
        this.zoomElement = element;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this);
    }

    default() {
        angular.element("#defaultPopUpModal").modal("show");
    }

    dataModified() {
        this.domain.recordEdited = true;
    }

    insertPartNumber() {
        this.domain.findFormLoaded.partNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK(selectedRow) {
        angular.element('#partNumberQuery').modal('hide');
        if (selectedRow && selectedRow.length > 0 && selectedRow[0]) {
            this.charManagementRecord.partNumber = selectedRow[0].partNumber;
            this.charManagementRecord.partRevision = selectedRow[0].partRevision;
        }
        this.dataModified();
    }

    openProcessCodeFindForm() {
        this.domain.findFormLoaded.processCode = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#processCodeQuery').modal('show');
            openProcessCodeFindForm(this);
        }, 0);
    }

    processCodeFindFormGridClickOK(selectedRow) {
        angular.element('#processCodeQuery').modal('hide');
        this.charManagementRecord.processCode = selectedRow[0].processCode;
        this.dataModified();
    }

    openStepOrderFindForm() {
        this.domain.findFormLoaded.stepOrder = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openStepOrderFindForm(this, null, this.charManagementRecord.operationCode);
        }, 0);
    }

    stepOrderFindFormGridClickOK(selectedRow) {
        if (selectedRow.length > 0 && selectedRow[0].workOrder) {
            this.charManagementRecord.stepOrder = selectedRow[0].stepOrder;
            this.charManagementRecord.operationCode = selectedRow[0].operationCode;
            this.charManagementRecord.stepOrderSub = selectedRow[0].stepOrderSub;
            this.dataModified();
        }
    }

    openOperationFindForm() {
        this.domain.findFormLoaded.operation = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            let findFormParams = {};
            openOperationFindForm(this, findFormParams);
            angular.element('#OperationFind').modal('show');
        }, 0);
    }

    selectOperationFind(selectedRow) {
        angular.element('#OperationFind').modal('hide');
        if (selectedRow && selectedRow[0]) {
            this.charManagementRecord.operationCode = selectedRow[0].operationCode;
            this.dataModified();
        }
    }

    insertPoNumber() {
        this.domain.findFormLoaded.poNumber = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#poNumberQuery').modal('show');
            openPoNumberFindForm(this, false);
        }, 0);
    }

    poNumberFindFormGridClickOK(selectedRow) {
        angular.element('#poNumberQuery').modal('hide');
        this.charManagementRecord.poNumber = selectedRow[0].poNumber;
        this.charManagementRecord.poLine = selectedRow[0].poLine;
        this.dataModified();
    }

    openManufacturerFindForm() {
        this.domain.findFormLoaded.manufacturer = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#manufacturerQuery').modal('show');
            openManufacturerFindForm(this);
        }, 0);
    }

    manufacturerFindFormGridClickOK(selectedRow) {
        angular.element('#manufacturerQuery').modal('hide');
        this.charManagementRecord.manufacturer = selectedRow[0].manufacturer;
    }

    openCustomerFindForm() {
        this.domain.findFormLoaded.customer = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            angular.element('#customerQuery').modal('show');
            openCustomerFindForm(this);
        }, 0);
    }

    customerFindFormGridClickOK(selectedRow) {
        angular.element('#customerQuery').modal('hide');
        this.charManagementRecord.customerNumber = selectedRow[0].customer;
        this.dataModified();
    }

    openSupplierFindForm() {
        this.domain.findFormLoaded.supplier = true;
        setTimeout(() => {
            angular.element('#supplierQuery').modal('show');
            openSupplierFindForm(this);
        }, 0);
    }

    supplierFindFormGridClickOK(supplierRowData) {
        this.supplierUpdated();
        this.charManagementRecord.supplier = supplierRowData.supplierNumber;
        if (supplierRowData && supplierRowData.siteCode) {
            this.charManagementRecord.siteCode = supplierRowData.siteCode;
        }
    }

    loadData() {
        let self = this;
        this.setOriginalSelectedRecord(this.domain.currentSelectedRecord);
        this.charManagementRecord = this.domain.currentSelectedRecord ? this.domain.currentSelectedRecord : {};
        if (!this.objectIsEmpty(this.charManagementRecord) && this.charManagementRecord.gCharManagementPk) {
            let params = {
                "charManagementPk": this.charManagementRecord.gCharManagementPk,
                "businessUnit":     this.charManagementRecord.businessUnit
            };
            this.dataService.getCharManagementDrawingFile(params)
                .then(response => {
                    if (response.message) {
                        self.messageDialogBoxService.show(self.getVariMessage(data.message), self.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (response.data) {
                            let fileName = self.extractReportFileNameFromHeader(response.headers('Content-Disposition'));
                            if (fileName.endsWith("pdf")) {
                                let typedarray = new Uint8Array(response.data);
                                self.renderPdf(typedarray);
                            } else {
                                self.renderImage(window.URL.createObjectURL(response.data));
                            }
                        }
                    }
                });
        }
    }

    loadBubbles() {
        let self = this;
        if (!this.objectIsEmpty(this.charManagementRecord) && this.charManagementRecord.gCharManagementPk) {
            let params = {
                "charManagementPk": this.charManagementRecord.gCharManagementPk,
                "businessUnit":     this.charManagementRecord.businessUnit
            };
            this.charManagementFormViewService.getCharManagementBubbles(params)
                .then(data => {
                    if (data.message) {
                        self.messageDialogBoxService.show(self.getVariMessage(data.message), self.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.bubblesList && data.bubblesList.length > 0) {
                            self.domain.bubbleList = data.bubblesList;
                            self.drawBubbles(self);
                        }
                    }
                });
        }
    }

    supplierUpdated() {
        this.charManagementRecord.siteCodeList = [];
        if (this.userData.restrictSupplier) {
            this.charManagementRecord.siteCodeList = this.charManagementRecord.supplier ? this.charManagementRecord.supplier : [];
            this.charManagementRecord.siteCodeList.sort();
        } else {
            this.validateSupplierAndGetSiteCodes();
        }
        this.dataModified();
    }

    validateSupplierAndGetSiteCodes() {
        let self = this;
        if (this.charManagementRecord && this.charManagementRecord.supplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.charManagementRecord.supplier
            };
            this.charManagementFormViewService.validateSupplier(params).then(data => {
                self.charManagementRecord.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
                self.charManagementRecord.siteCodeList.sort();
            });
        }
    }

    getAqlSampleListByPlanCode() {
        let self = this;
        if (this.charManagementRecord && this.charManagementRecord.planCode && this.charManagementRecord.businessUnit) {
            let params = {
                "businessUnit": this.charManagementRecord.businessUnit,
                "planCode":     this.charManagementRecord.planCode
            };
            this.charManagementFormViewService.getAqlSampleList(params).then(data =>{
                if (data.message) {
                    self.messageDialogBoxService.show(self.getVariMessage(data.message), self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let initAqlArrayList = [];
                    for (let item of data.aqlSampleList) {
                        if (initAqlArrayList.indexOf(item.aql) == -1) {
                            initAqlArrayList.push(item.aql);
                        }
                    }
                    let index = 0;
                    this.aqlArrayList = [];
                    for (let item of initAqlArrayList) {
                        this.aqlArrayList.push({
                            "aql":   item,
                            "order": index++
                        });
                    }
                }
            } );
        }
    }

    methodChanged() {
        this.poplulateListsByPlanCode();
        this.dataModified();
    }

    poplulateListsByPlanCode() {
        this.getAqlSampleListByPlanCode();
        let tempArray = this.levelList.filter(item => item.planCode == this.charManagementRecord.planCode);
        this.levelElementArrayList = [];
        this.generateElementArrayFromObjects(tempArray, this.levelElementArrayList, "inspectionLevel", "inspLevelName");
    }

    loadDescriptionListsData() {
        let self = this;
        this.classCodeElementArrayList = [];
        this.classCodeList = [];
        this.levelList = [];
        this.charManagementFormViewService.getDescriptionListsData().then(data =>{
            if (data.message) {
                self.messageDialogBoxService.show(self.getVariMessage(data.message), self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.classCodeList = data.classCodeList;
                self.levelList = data.inspectionLevelList;
                self.generateElementArrayFromObjects( self.classCodeList, self.classCodeElementArrayList, "classification", "description" );
                if (self.charManagementRecord && self.charManagementRecord.planCode) {
                    self.poplulateListsByPlanCode();
                }
            }
        } );
    }

    generateElementArrayFromObjects(objectArrayToBeConverted, resultElementArrayList, fieldName, fieldDesc, includeBlank = true) {
        if (objectArrayToBeConverted) {
            if (fieldDesc) {
                resultElementArrayList.length = 0;
                if (includeBlank) {
                    resultElementArrayList.push({ "value": '', "label": '' });
                }
                for (let i = 0; i < objectArrayToBeConverted.length; i++ ) {
                    resultElementArrayList.push( {
                        "value": objectArrayToBeConverted[i][fieldName],
                        "label": objectArrayToBeConverted[i][fieldName] + ' - ' + objectArrayToBeConverted[i][fieldDesc]
                    });
                }
                resultElementArrayList.sort((a, b) => (a.label > b.label) ? 1 : -1);
            } else {
                resultElementArrayList.length = 0;
                if (includeBlank) {
                    resultElementArrayList.push("");
                }
                for (let i = 0; i < objectArrayToBeConverted.length; i++) {
                    resultElementArrayList.push(objectArrayToBeConverted[i][fieldName]);
                }
                resultElementArrayList.sort();
            }
        }
    }

    initNewBubble(text) {
        this.newBubbleNo = 1;

        this.balloons.sort(function(a, b) {
            return a.id - b.id;
        });

        for (let i = this.balloons.length - 1; i >= 0; i--) {
            if (this.balloons[i].location.y > this.detectionParams.y
                || (this.balloons[i].location.y == this.detectionParams.y && this.balloons[i].location.x > this.detectionParams.x)) {
                let id = this.balloons[i].id;
                this.balloons[i].id = id + 1;
                this.balloons[i].text.text = id + 1;
                this.bubbleUpdated(id, 1, false);
            } else {
                this.newBubbleNo = this.balloons[i].id + 1;
                break;
            }
        }

        let bubbleLocation = {
            "x":      this.detectionParams.x,
            "y":      this.detectionParams.y,
            "height": this.detectionParams.height,
            "width":  this.detectionParams.width
        };
        let bubble = {
            "gCharManagementPk":    this.domain.currentSelectedRecord.gCharManagementPk,
            "bubbleNo":             this.newBubbleNo,
            "bubbleLocationString": JSON.stringify(bubbleLocation),
            "bubbleState":          "N",
            "bubbleTextString":     text,
            "businessUnit":         this.userData.businessUnit,
            "rStatus":              "A"
        };
        bubble.charDimPropertiesString = this.initCharDimProperties(text);
        this.domain.bubbleList.push(bubble);
        this.domain.updatedBubbleList.push(lodash.cloneDeep(bubble));
        this.stage.update();
        this.dataModified();
    }

    drawBubbles(self) {
        self.domain.bubbleList.forEach(bubble => {
            self.timeout(() => {
                this.newBubbleNo = bubble.bubbleNo;
                let bubbleLocation = JSON.parse(bubble.bubbleLocationString);
                self.detectionParams = bubbleLocation;
                self.detectionParams.bubbleState = bubble.bubbleState;
                self.postDetection(bubble.bubbleTextString, true);
            }, 10);
        });
    }

    // removeBaloon(id) {
    //     this.listElement.style.display = "none";
    //     if (!id) {
    //         id = this.currentBalloon;
    //     }
    //     this.stage.removeChild(balloon.rectangle);
    //     this.stage.removeChild(balloon.container);
    //     for (let i = id + 1; i < this.balloons.length; i++) {
    //         this.balloons[i].id = this.balloons[i].id - 1;
    //         this.balloons[i].text.text = this.balloons[i].id;
    //     }
    //     this.newBubbleNo--;
    //     this.stage.update();
    // }

    removeBubbles(removeList) {
        this.listElement.style.display = "none";

        this.balloons.sort(function(a, b) {
            return a.id - b.id;
        });

        if (!removeList) {
            removeList = [];
            removeList.push(this.balloons.find(b => b.id == this.currentBalloon && b.rStatus == "A"));
        }

        removeList.sort(function(a, b) {
            return a.id - b.id;
        });
        let decr = 0;

        let index = this.balloons.findIndex(b => b.id == removeList[0].id && b.rStatus == "A");
        let removeIndexList = [];

        for (let i = index; i < this.balloons.length; i++) {
            let bubble = this.balloons[i];
            let findIndex = removeList.findIndex(b => b.id == bubble.id);
            if (findIndex > -1) {
                this.stage.removeChild(bubble.rectangle);
                this.stage.removeChild(bubble.container);
                bubble.rStatus = 'I';
                removeIndexList.push(i);
                this.bubbleUpdated(bubble.id, 0, true);
                decr++;
            } else {
                this.bubbleUpdated(bubble.id, -decr, false);
                bubble.id = bubble.id - decr;
                bubble.text.text = bubble.id;
            }
        }
        removeIndexList.forEach(b => {
            this.balloons.splice(b, 1);
        });

        this.stage.update();
        this.dataModified();
    }

    bubbleUpdated(id, incr, removed) {
        let bubbleIndex = this.domain.bubbleList.findIndex(b => id == b.bubbleNo && b.rStatus == "A");
        if (bubbleIndex > -1) {
            this.domain.bubbleList[bubbleIndex].bubbleNo = id + incr;
            if (removed) {
                this.domain.bubbleList[bubbleIndex].rStatus = "I";
            }
            let updatedIndex = this.domain.updatedBubbleList.findIndex(b => id == b.bubbleNo && b.rStatus == "A");
            if (updatedIndex > -1) {
                if (removed && !this.domain.bubbleList[bubbleIndex].gCharMngmntBubblesPk) {
                    this.domain.updatedBubbleList.splice(updatedIndex, 1);
                    this.domain.bubbleList.splice(bubbleIndex, 1);
                } else if (removed) {
                    this.domain.updatedBubbleList[updatedIndex].rStatus = "I";
                } else {
                    this.domain.updatedBubbleList[updatedIndex].bubbleNo = id + incr;
                }
            } else {
                this.domain.updatedBubbleList.push(lodash.cloneDeep(this.domain.bubbleList[bubbleIndex]));
            }
        }
    }

    updateCombinedBubble(id, text) {
        let bubbleIndex = this.domain.bubbleList.findIndex(b => id == b.bubbleNo);
        if (bubbleIndex > -1) {
            let bubbleLocation = {
                "x":      this.detectionParams.x,
                "y":      this.detectionParams.y,
                "height": this.detectionParams.height,
                "width":  this.detectionParams.width
            };
            this.domain.bubbleList[bubbleIndex].bubbleTextString = text;
            this.domain.bubbleList[bubbleIndex].bubbleLocationString = JSON.stringify(bubbleLocation);
            this.domain.bubbleList[bubbleIndex].charDimPropertiesString = this.initCharDimProperties(text);
            let updatedIndex = this.domain.updatedBubbleList.findIndex(b => id == b.bubbleNo);
            if (updatedIndex > -1) {
                this.domain.updatedBubbleList[updatedIndex] = lodash.cloneDeep(this.domain.bubbleList[bubbleIndex]);
            } else {
                this.domain.updatedBubbleList.push(lodash.cloneDeep(this.domain.bubbleList[bubbleIndex]));
            }
        }
    }

    toggleOverlay() {
        if (this.toggledOverlay) {
            this.toggledOverlay = false;
            if (this.charManagementRecord.gCharManagementPk) {
                this.loadBubbles();
            }
        } else {
            this.toggledOverlay = true;
            this.reset();
            this.loadData();
            this.initHeaderDrawer();
        }
    }

    getEditorConfigForStandardDisp() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.standardDispoModalValue',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    initCharDimProperties(text) {
        let textRows = text.split('\n');
        let charDimList = [];
        textRows.forEach(row => {
            if (row.length > 0) {
                let datum = this.parseDatum(row);
                let propertyRow = {
                    "rowText":            "row",
                    "critCode":           "",
                    "characteristic":     this.parseCharecteristics(row),
                    "toleranceType":      "",
                    "multi":              this.parseMulti(row),
                    "valueType":          "V",
                    "UoM":                "",
                    "critInstruction":    this.parseNotes(row),
                    "primary":            datum.length > 0 ? datum[0] : "",
                    "secondary":          datum.length > 1 ? datum[1] : "",
                    "tertiary":           datum.length > 2 ? datum[2] : "",
                    "target":             this.parseTarget(row),
                    "bilateralTolerance": this.parseTolerance(row)
                };
                charDimList.push(propertyRow);
            }
        });
        return JSON.stringify(charDimList);
    }

    updateCharDimProperties(self) {
        if (self.charDimEdited) {
            self.charDimensionsList[self.currentBubbleRowIndex] = self.currentBubbleRow;
            self.currentBubbleRecord.charDimPropertiesString = JSON.stringify(self.charDimensionsList);
            if (self.charDimTextEdited) {
                let updatedText = "";
                self.charDimensionsList.forEach(row => {
                    updatedText += row.rowText + '\n';
                });
                self.currentBubbleRecord.bubbleTextString = updatedText;
                self.charDimTextEdited = false;
            }
            let updatedIndex = self.domain.updatedBubbleList.findIndex(b => self.currentBalloon == b.bubbleNo);
            if (updatedIndex > -1) {
                self.domain.updatedBubbleList[updatedIndex] = lodash.cloneDeep(self.currentBubbleRecord);
            } else {
                self.domain.updatedBubbleList.push(lodash.cloneDeep(self.currentBubbleRecord));
            }
            self.charDimEdited = false;
        }
    }

    charDimModified() {
        this.charDimEdited = true;
        this.dataModified();
    }

    updateCharDim(self, text) {
        self.clearCharDimModal(self);
        let textList = text.split('\n');
        textList.pop();
        let index = 1;
        textList.forEach(t => {
            self.currentBubbleRow.rowText = text;
            self.addTextToCharDim(self, t, index++);
        });
        self.charDimStage.update();
    }

    addTextToCharDim(self, text, index) {
        let html = document.createElement('div');
        html.id = 'charDimText';
        html.innerHTML = self.prepareGdtSymbol(text);
        html.contentEditable = true;
        html.style.height = '25px';
        html.style.width =  text.length * 12 + "px";
        html.style.position = "absolute";
        html.style.top = '20px';
        html.style.left = '20px';
        html.style.border = "none";
        html.style.resize = "none";
        html.readOnly = !this.charDimEnabled;
        html.oninput = function() {
            if (self.charDimEnabled) {
                let updatedText = self.replaceSpanTags(html.innerHTML);
                self.dataModified();
                html.style.width = updatedText.length * 12 + "px";
                self.charDimTextEdited = true;
                self.parseFromUpdatedText(self, updatedText);
                self.scope.$apply();
            }
        };
        html.onkeydown = function() {
            if (!self.charDimEnabled) {
                return false;
            }
        };
        html.onclick = function() {
            if (self.currentBubbleRowIndex != index - 1) {
                self.currentBubbleRowIndex = index - 1;
                self.currentBubbleRow = self.charDimensionsList[self.currentBubbleRowIndex];
                self.prepareHint(self, index, self.charDimensionsList.length);
                self.scope.$apply();
            }
        };
        let charBody = document.getElementById('charBody');
        charBody.appendChild(html);

        let gg = new createjs.DOMElement(html);
        gg.x = 20;
        gg.y = 25 * index;
        self.charDimStage.addChild(gg);
    }

    replaceSpanTags(text) {
        let gdt = [ ":", "~", "!", "#", "$", "%", ">", "<", "?", "]", ";", "\\", "^", "&", "*", "[", "_", "{", "}" ];
        let subst = [ "À", "Æ", "Ç", "È", "Ì", "Ð", "Ò", "Ñ", "Ù", "¶", "Ý", "Þ", "ß", "à", "æ", "è", "¥", "£", "µ" ];
        text = text.replace(/<\/?span[^>]*>/g, "");
        for (let i = 0; i < gdt.length; i++) {
            if (text.includes(gdt[i])) {
                text = text.replaceAll(gdt[i], subst[i]);
            }
        }
        return text;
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
        // let subst = [ "À", "Æ", "Ç", "È", "Ì", "Ð", "Ò", "Ñ", "Ù", "¶", "Ý", "Þ", "ß", "à", "æ", "è", "¥", "£", "µ" ];
        for (let i = 0; i < text.length; i++) {
            let findIndex = this.charDropDownList.findIndex(c => c.symbol == text[i]);
            if (findIndex > -1) {
                return this.charDropDownList[findIndex].fontSymbol;
            }
        }
        return "";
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

    parseFromUpdatedText(self, text) {
        self.currentBubbleRow.rowText = text;
        self.currentBubbleRow.characteristic = self.parseCharecteristics(text);
        self.currentBubbleRow.multi = self.parseMulti(text);
        self.currentBubbleRow.critInstruction = self.parseNotes(text);
        self.currentBubbleRow.target = self.parseTarget(text);
        self.currentBubbleRow.bilateralTolerance = self.parseTolerance(text);
        let datum = this.parseDatum(text);
        self.currentBubbleRow.primary = datum.length > 0 ? datum[0] : "";
        self.currentBubbleRow.secondary = datum.length > 1 ? datum[1] : "";
        self.currentBubbleRow.tertiary = datum.length > 2 ? datum[2] : "";
    }

    prepareHint(self, index, length) {
        if (self.hintContainer) {
            self.charDimStage.removeChild(self.hintContainer);
            self.charDimStage.update();
        }
        let text = self.prepareText("Dimension " + index + " of " + length, 250, 140, '#808080', 'middle', "10 px Arial");
        self.hintContainer = new createjs.Container();
        self.hintContainer.x = 0;
        self.hintContainer.y = 0;
        self.hintContainer.addChild(text);
        self.charDimStage.addChild(self.hintContainer);
        self.charDimStage.update();
    }

    bubbleAcceptEdit() {
        let self = this;

        if (self.charDimEnabled) {
            self.charDimEdited = true;
            self.currentBubbleRecord.bubbleState = "A";
            let bubble = self.balloons.find(b => b.id == self.currentBalloon && b.rStatus == "A");
            if (bubble) {
                self.colorCircle(bubble.circle, '#5B9618');
                self.stage.update();
            }
            self.updateCharDimProperties(self);
            self.dataModified();
            self.hideCharDimensionPanel();
        } else {
            self.charDimEnabled = true;
            self.acceptEditLabel = this.getVariMessage("ACCEPT");
            let bubble = self.balloons.find(b => b.id == self.currentBalloon && b.rStatus == "A");
            if (bubble) {
                self.colorCircle(bubble.circle, '#E50000');
                self.stage.update();
            }
            self.scope.$apply();
        }
    }

    colorCircle(circle, color) {
        circle.graphics.beginStroke("black").beginFill(color).drawCircle(0, 0, 15);
    }

    showCharDimensionPanel() {
        this.charDimensionPaneVisible = true;
        $('#tab_identification').removeClass("col-md-12");
        $('#charDimensionPane').removeClass("char-dimension-pane");
        $('#tab_identification').addClass("col-md-8");
        $('#charDimensionPane').addClass("col-md-4");
        $('#charDimensionPane').addClass("char-dimension-pane-active");
    }

    hideCharDimensionPanel() {
        this.currentBalloon = -1;
        this.currentBubbleRecord = null;
        this.charDimensionsList = [];
        this.currentBubbleRow = null;
        this.charDimensionPaneVisible = false;
        $('#tab_identification').removeClass("col-md-8");
        $('#charDimensionPane').removeClass("col-md-4");
        $('#charDimensionPane').removeClass("char-dimension-pane-active");
        $('#tab_identification').addClass("col-md-12");
        $('#charDimensionPane').addClass("char-dimension-pane");
    }

    resetBubbles() {
        let self = this;
        this.domain.updatedBubbleList = [];
        this.domain.bubbleList.forEach(b => {
            b.rStatus = "I";
            self.domain.updatedBubbleList.push(b);
        });
        this.saveRecord(this.charManagementRecord);
        this.toggleOverlay();
        this.toggledOverlay = false;
    }

    mapToHeaderField() {
        this.headerToMap = "";
        angular.element("#mapHeaderModal").modal("show");
        this.listElement.style.display = "none";
    }

    mapToHeaderOkClicked() {
        let self = this;
        let bubble = this.domain.bubbleList.find(b => b.bubbleNo == self.currentBalloon && b.rStatus == "A");
        if (bubble) {
            this.charManagementRecord[this.headerToMap] = bubble.bubbleTextString.replaceAll("\n", "");
            bubble.bubbleType = "H";
            let location = JSON.parse(bubble.bubbleLocationString);
            this.bubbleUpdated(bubble.bubbleNo, 0, false);
            // this.drawLinkedIcon(location.x + location.width, location.y - 20);
            this.dataModified();
            self.timeout(() => {
                $("#openCloseAdminPaneAnchor").trigger("click");
            }, 10);
        }
    }

    // TODO: Adding Icon to header bubble WIP
    // drawLinkedIcon(x, y) {
    //     let self = this;
    //     let diagram = new Image();
    //     diagram.src = "images/icons/mapped_bubble_icon.png";

    //     diagram.onload = function() {
    //         let bitmap = new createjs.Bitmap(diagram);
    //         bitmap.x = x;
    //         bitmap.y = y;
    //         bitmap.height = 20;
    //         bitmap.width = 20;
    //         self.stage.addChild(bitmap);
    //         self.stage.update();
    //     };
    // }
}

export default CharManagementFormViewController;

