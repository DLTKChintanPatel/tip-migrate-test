// LINT_TAG 47BAED1258FC96F8255B7BCC323215AA5C8DDD95F793EFE020C6522308F2341F
'use strict';
import $log                         from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';

class SfeInstructionsController extends ShopFloorExecutionController {
    constructor ( sfeInstructionsService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout, tcDetailService, $compile ) {
        super( 'sfeInstructions', dataService, shopfloorexecutiondomain, sfeInstructionsService, $state, $stateParams, $q, $scope, $timeout, tcDetailService );

        this.instructionService = sfeInstructionsService;

        this.instructionImage = [];
        this.memoText = null;
        this.memoHeight = 250;

        this.currentIndex = 0;

        this.domain.tab = 'INST';
        this.$compile = $compile;
        this.$scope = $scope;

        this.instructionData = null;
        this.domain.fullScreenDisable = false;
        this.instructionAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "SN",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "attachmentGrpList":   null,
            "viewingDoc":          false
        };

        this.customDataCaptureInstView = [];
        this.customElementInstData = {};
        this.customElementsUpdated = false;

        var self = this;
        $scope.$on( 'OPERATION_CHANGED', function ( event, arg ) {
            $log.info( "specificInstructions OPERATION_CHANGED" );
            self.getSpecificInstructions();
        } );

        $scope.$on( 'SFE_RECORD_CHANGED', function ( event, arg ) {
            $log.info( "specificInstructions OPERATION_CHANGED" );
            self.getSpecificInstructions();
        } );

        $scope.$on( 'LOAD_OPERATIONS', function ( event, arg ) {
            $log.info( "specificInstructions OPERATION_CHANGED" );
            self.getSpecificInstructions();
        } );

        if ( !this.vari ) {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
            } );
        }

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "sfe opNotes tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        this.activate();
    }

    activate () {
        if ( this.domain.getSfeInstructionData() ) {
            this.instructionData = this.domain.getSfeInstructionData();
            this.setSpecificInstructions();
            this.setInstructionHeader();
        } else {
            this.getSpecificInstructions();
        }
        this.showSideBar();
    }

    getSpecificInstructions () {
        $log.info( "getSpecificInstructions enter" );
        if ( this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord
            && this.domain.current.gridData[this.domain.current.recordIndex] &&
            (this.domain.current.gridData[this.domain.current.recordIndex].manufacturingPlanRequired != "T"
            || (this.domain.current.gridData[this.domain.current.recordIndex].planNumber
                && this.domain.current.gridData[this.domain.current.recordIndex].planRevision))) {
            let request = {
                "operationCode":        this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                "partNumber":           this.domain.selectedWorkOrderData.partNumber,
                "partRevision":         this.domain.selectedWorkOrderData.partRevision,
                "workOrder":            this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
                "stepOrder":            this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                "subStepOrder":         this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
                "routeCode":            this.domain.selectedWorkOrderData.templateRouteCodeUsed,
                "routeNumber":          this.domain.selectedWorkOrderData.templateRouteNumberUsed,
                "businessUnit":         this.userData.businessUnit,
                'planNumber':           this.domain.current.gridData[this.domain.current.recordIndex].planNumber ? this.domain.current.gridData[this.domain.current.recordIndex].planNumber : null,
                'planRevision':         this.domain.current.gridData[this.domain.current.recordIndex].planRevision ? this.domain.current.gridData[this.domain.current.recordIndex].planRevision : null,
                'isFromSFEInstruction': true
            };

            this.instructionService.getSFEInstructionData( request )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message && data.messageType == 'ERROR' ) {
                        // this.$state.go( 'error', { "data": data.message } );
                    } else {
                        this.instructionData = data;
                        if (this.instructionData.instructionData.length > 1) {
                            this.currentIndex = -1;
                        } else {
                            this.currentIndex = 0;
                        }
                        this.domain.setSfeInstructionData( data );
                        this.setSpecificInstructions();
                    }
                } );
            this.setInstructionHeader();
        }
    }

    setSpecificInstructions() {
        this.instructionImage = [];
        this.memoText = "";
        //$("#instructionsMemo").html("");
        $("#instructionsMemo").css("height", 200);
        // $("#instructionsMemoContainer").dxHtmlEditor({ "height": 735 });
        this.instructionAttachSettings.attachmentGrp = 0;
        this.instructionAttachSettings.attachmentGrpList = 0;

        if (this.instructionData.instructionData.length > 0) {
            if (this.currentIndex == -1) {
                this.memoText = this.instructionData.instructionConcatenated.memoText;
                this.instructionImage = this.instructionData.instructionConcatenated.visableAttatchment;
                this.instructionAttachSettings.attachmentGrp = 0;
                this.instructionAttachSettings.businessUnit = this.userData.businessUnit;
                this.instructionAttachSettings.attachmentGrpList = this.instructionData.instructionConcatenated.attatchmentGrp.concat(this.instructionData.nonViewableAttachments);
                //$("#instructionsMemo").html(this.memoText);
                $("#panelTest").css("height", (this.instructionData.instructionConcatenated.visableAttatchment.length * 535) + 320);
                $("#ShopFloorSplitter").css("height", (this.instructionData.instructionConcatenated.visableAttatchment.length * 535) + 320);
                if (this.instructionData.instructionConcatenated.visableAttatchment.length == 0) {
                    // $("#instructionsMemo").css("height", 735);
                    this.memoHeight = 735;
                    // $("#instructionsMemoContainer").dxHtmlEditor({ "height": 735 });
                    $("#panelTest").css("height", 820);
                    $("#ShopFloorSplitter").css("height", 820);
                }
            } else {
                let thisInstruction = this.instructionData.instructionData[this.currentIndex];
                if (thisInstruction) {
                    if (thisInstruction.attatchment) {
                        this.instructionImage.push(thisInstruction.attatchment);
                    } else {
                        // $("#instructionsMemo").css("height", 735);
                        this.memoHeight = 735;
                        // $("#instructionsMemoContainer").dxHtmlEditor({ "height": 735 });
                    }
                    this.memoText = thisInstruction.memoText;
                    //$("#instructionsMemo").html(this.memoText);
                    this.instructionAttachSettings.attachmentGrpList = this.instructionData.instructionConcatenated.attatchmentGrp.concat(this.instructionData.nonViewableAttachments);
                    this.instructionAttachSettings.attachmentGrp = 0;
                    this.instructionAttachSettings.businessUnit = thisInstruction.attachmentGrpBusinessUnit;
                    $("#panelTest").css("height", 820);
                    $("#ShopFloorSplitter").css("height", 820);
                }
            }

            const div = document.createElement('div');
            div.className = 'col-md-12';
            div.innerHTML = this.memoText;
            document.getElementById('memoDiv').innerHTML = "";
            document.getElementById('memoDiv').appendChild(div);
            this.customDataCaptureInstView = this.instructionData.instructionData[this.currentIndex].elements;
            this.buildCustomDataElements();
        } else {
            $("#panelTest").css("height", 820);
            $("#ShopFloorSplitter").css("height", 820);
            // $("#instructionsMemo").css("height", 735);
            this.memoHeight = 735;
            // $("#instructionsMemoContainer").dxHtmlEditor({ "height": 735 });
        }
    }

    buildCustomDataElements() {
        this.customDataCaptureInstView.forEach(element => {
            element.embeddedHtml = true;
            element.id = element.elementId;
            element.isRequired = element.isRequired === "T" ? true : false;
            element.mruCapable = element.mruCapable === "T" ? true : false;
            if (this.domain.sfeViewOnly || this.recordIsViewOnly) {
                element.isReadOnly = true;
            } else {
                element.isReadOnly = false;
            }
            element.isVisible = true;
            element.canDelete = false;
            // element.startStampClickEventName = 'startStampClickEvent';
            // element.stopStampClickEventName = 'stopStampClickEvent';
            element.ngChangeEventName = 'customeElementDataInstUpdated';
            element.dataSourceName = 'customElementInstData';
            if (element.elementType === 'datetime') {
                element.showStampUnStampButton = true;
            }
            element.bindValue = element.elementId;
            element.bindValue2 = element.elementId + 'ev2';
            element.bindValue3 = element.elementId + 'ev3';

            // this.customDataCaptureView[i].id = this.customDataCaptureView[i].elementId;
            // this.customDataCaptureView[i].isRequired = this.customDataCaptureView[i].isRequired === "T" ? true : false;
            // this.customDataCaptureView[i].mruCapable = this.customDataCaptureView[i].mruCapable === "T" ? true : false;
            // if (this.domain.sfeViewOnly || this.recordIsViewOnly) {
            //     this.customDataCaptureView[i].isReadOnly = true;
            // } else {
            //     this.customDataCaptureView[i].isReadOnly = false;
            // }
            // this.customDataCaptureView[i].isVisible = true;
            // this.customDataCaptureView[i].canDelete = false;
            // this.customDataCaptureView[i].startStampClickEventName = 'startStampClickEvent';
            // this.customDataCaptureView[i].stopStampClickEventName = 'stopStampClickEvent';
            // this.customDataCaptureView[i].ngChangeEventName = 'customeElementDataUpdated';
            // this.customDataCaptureView[i].dataSourceName = 'customElementData';
            // if (this.customDataCaptureView[i].elementType === 'timeControlled') {
            //     this.customDataCaptureView[i].width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
            // }
            // if (this.customDataCaptureView[i].elementType === 'timeLapseEvent') {
            //     this.customDataCaptureView[i].width = "col-xs-12 col-sm-12 col-md-12";
            // }
            // if (this.customDataCaptureView[i].elementType === 'datetime') {
            //     this.customDataCaptureView[i].showStampUnStampButton = true;
            // }
            // this.customDataCaptureView[i].bindValue = this.customDataCaptureView[i].elementId;
            // this.customDataCaptureView[i].bindValue2 = this.customDataCaptureView[i].elementId + 'ev2';
            // this.customDataCaptureView[i].bindValue3 = this.customDataCaptureView[i].elementId + 'ev3';
            // //Convert String to JSON object
            // if (this.customDataCaptureView[i].attributes &&
            //                     this.customDataCaptureView[i].elementType != 'timeLapseEvent') {
            //     let lData = JSON.parse(this.customDataCaptureView[i].attributes);
            //     lData.tempNumMaxValue = angular.copy(lData.numMaxValue);
            //     lData.tempNumMinValue = angular.copy(lData.numMinValue);
            //     lData.numMaxValue = null;
            //     lData.numMinValue = null;
            //     for (let key in lData) {
            //         this.customDataCaptureView[i][key] = lData[key];
            //     }
            // }
            // if (this.customDataCaptureView[i].defaultSelectedOption) {
            //     this.customElementData[this.customDataCaptureView[i].bindValue] = this.customDataCaptureView[i].defaultSelectedOption;
            // }
            // if (this.customDataCaptureView[i].maxLimitTc) {
            //     this.customDataCaptureView[i].minLimitTc = this.customDataCaptureView[i].minLimitTc ? this.customDataCaptureView[i].minLimitTc : 0;
            //     //this.customElementData[this.customDataCaptureView[i].bindValue4] = this.customDataCaptureView[i].maxLimitTc;
            // }
            // if (this.customDataCaptureView[i].elementType === 'attachmentbarWithTextarea') {
            //     this.customDataCaptureView[i].attachmentSettings = this.getAttachmentSettings();
            // }
            // if (this.customDataCaptureView[i].elementType === 'spcDataEntry') {
            //     this.customElementData[this.customDataCaptureView[i].bindValue] = true;
            //     this.customDataCaptureView[i].startSessionEventName = 'startSessionEvent';
            //     this.customDataCaptureView[i].viewPastResultsEventName = 'viewPastResultsEvent';
            //     if (this.customDataCaptureView[i].method == '%') {
            //         this.customDataCaptureView[i].methodDesc = this.vari[0].PERCENTAGE;
            //     } else {
            //         this.customDataCaptureView[i].methodDesc = this.vari[0].FIXED_SIZE;
            //     }
            //     let sampleSize = this.customDataCaptureView[i].sampleSize > 1 ? this.customDataCaptureView[i].sampleSize : 1;
            //     if (this.customDataCaptureView[i].method === '%') {
            //         this.customDataCaptureView[i].sampleQty = Math.ciel((this.domain.selectedWorkOrderData.orderQty * 100) / sampleSize);
            //     } else {
            //         this.customDataCaptureView[i].sampleQty = sampleSize;
            //     }
            //     this.customDataCaptureView[i].showSpcDataEntryGrid = this.customDataCaptureView[i].showSpcDataEntryGrid || false;
            //     this.customDataCaptureView[i].spcDataEntryListContainer = this.enums.SPC_DATA_ENTRY_LIST_CONTAINER + this.customDataCaptureView[i].label;
            //     this.customDataCaptureView[i].spcDataEntryGenericName = this.enums.SPC_DATA_ENTRY_GENERIC_NAME + this.customDataCaptureView[i].label;
            //     this.customDataCaptureView[i].spcDataEntryList = this.customDataCaptureView[i].spcDataEntryList || [];
            //     this.customDataCaptureView[i].spcDataEntryListConfig = this.getSpcDataEntryGridConfig(this.customDataCaptureView[i]);
            //     this.customDataCaptureView[i].spcDataEntryCanEdit = this.domain.currentOperationInfo.woOperationStepRecord.operationStatus != 'C';
            // }
            // if (this.customDataCaptureView[i].elementType === 'timeLapseEvent') {
            //     var dataFetchParams = {
            //         "businessUnit":   this.userData.businessUnit,
            //         "gOperationPk":   this.domain.currentOperationInfo.operation.goperationPk,
            //         "gUiElementPk":   this.customDataCaptureView[i].guiElementsPk,
            //         "opCodeRevision": this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
            //         "workOrder":      this.domain.selectedWorkOrderData.workOrder
            //     };
            //     this.shopFloorExecutionService.getTimeLapseInfoGridData(dataFetchParams).then(data => {
            //         if (data.message) {
            //             this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
            //             angular.element('#sfeWarningMess').modal('show');
            //         } else {
            //             var endTime = this.customElementData[this.customDataCaptureView[i].bindValue];
            //             this.customDataCaptureView[i].dateTimeRow = data.dateTimeRow;
            //             if (data.completionDate) {
            //                 this.customDataCaptureView[i].dateTimeRow.completionDate = this.frmtDateToDate(data.completionDate);
            //             }
            //             this.setTimeLapseAttributeValuesToGridRows(data.gridRows, data.attribute);
            //             if (endTime) {
            //                 this.setTimeLapseGridDuration(data.gridRows, endTime, this.frmtDateToDate(data.completionDate));
            //             }
            //             //this.customDataCaptureView[i].infoGridData = data.gridRows || [];
            //             this.timeLapseInfoGridDataCollection[this.customDataCaptureView[i].elementId] = data.gridRows || [];
            //         }
            //     });
            // }
            // if (this.customDataCaptureView[i].elementType === 'customDataCalculation') {
            //     this.customDataCaptureView[i].dataFetched = false;
            //     this.customDataCaptureView[i].gridGenerated = false;
            //     let customDataCalcGridMaintData = this.customDataCaptureView[i].customGrid ? this.customDataCaptureView[i].customGrid : [];
            //     this.customDataCalcGridData[this.customDataCaptureView[i].id] = customDataCalcGridMaintData;
            //     var gridData = this.sortCustomDataByDisplayOrder(this.customDataCalcGridData[this.customDataCaptureView[i].id]);
            //     let customJson = {
            //         "customGrid": gridData
            //     };
            //     let gridString = JSON.stringify(customJson);
            //     let snCustomDataCalc = {
            //         "customDataCalc": gridString,
            //         "businessUnit":   this.userData.businessUnit,
            //         "opCodePk":       this.domain.currentOperationInfo.operation.goperationPk,
            //         "gUiElementsFk":  this.customDataCaptureView[i].guiElementsPk,
            //         "elementId":      this.customDataCaptureView[i].elementId,
            //         "moduleName":     "SN"
            //     };
            //     this.currentSnCustomData[this.customDataCaptureView[i].id] = snCustomDataCalc;
            //     this.customDataCalcGridData[this.customDataCaptureView[i].id] = angular.copy(gridData);
            //     this.currentCustomGrid[this.customDataCaptureView[i].id] = angular.copy(this.customDataCalcGridData[this.customDataCaptureView[i].id]);
            //     this.editCustomDataRow[this.customDataCaptureView[i].id] = false;
            //     this.numOfCustomRows[this.customDataCaptureView[i].id] = this.currentCustomGrid[this.customDataCaptureView[i].id].length;
            //     this.customDataCalculationElements.push(this.customDataCaptureView[i]);
            //     this.elementIdtoCustomElement[this.customDataCaptureView[i].id] = this.customDataCalculationElements.length - 1;
            // }
        });
        this.assignUILayoutDataSources(this.customDataCaptureInstView);
        let self = this;
        var fillElements = document.getElementsByClassName("customElement");
        for (var n = 0; n < fillElements.length; n++) {
            if (fillElements[n].id != 0) {
                let html = angular.element(`<span ng-repeat="element in vm.customDataCaptureInstView | filter:{elementId:${fillElements[n].id}}"><tipqaui element="element" lang="vm.vari[0]"></tipqaui></span>`);
                let element = document.getElementById(fillElements[n].id);
                element = angular.element(element);
                element.append(html);
                html = self.$compile(html)(self.$scope);
            }
        }
        this.customElementsUpdated = false;
        this.getSavedElementsInstData();
    }

    customeElementDataInstUpdated() {
        this.customElementsUpdated = true;
    }

    // toggleImage () {
    //     if ( this.instructionImage != null ) {
    //         angular.element( "#sfeImageDiv" ).toggle();
    //         if ( angular.element( "#sfeImageDiv" ).is( ":visible" ) ) {
    //             angular.element( "#instructionsMemo" ).css( 'height', '150px' );
    //         } else {
    //             angular.element( "#instructionsMemo" ).css( 'height', '600px' );
    //         }
    //     } else {
    //         angular.element( "#sfeImageDiv" ).hide();
    //         angular.element( "#instructionsMemo" ).css( 'height', '600px' );
    //     }
    // }

    setInstructionHeader () {
        if ( this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord ) {
            this.operationCode = this.domain.currentOperationInfo.woOperationStepRecord.operationCode;
            this.stepCode = this.domain.currentOperationInfo.woOperationStepRecord.stepOrder;
            this.subStepCode = this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub;
            this.mfgComplete = this.domain.currentOperationInfo.woOperationStepRecord.qtyMfg;
            this.acceptedQty = this.domain.currentOperationInfo.woOperationStepRecord.qtyAccepted;
            this.ncrQty = this.domain.currentOperationInfo.woOperationStepRecord.qtyNcr;
            this.scrapQty = this.domain.currentOperationInfo.woOperationStepRecord.qtyScrap;
        }
    }

    loadSnTransHist() {
        this.snTransHistSnList = [];
        if (this.domain.selectedWorkOrderData && this.domain.selectedWorkOrderData.workOrder) {
            let currentOp = this.domain.currentOperationInfo;
            let params = {
                "workOrder":    this.domain.selectedWorkOrderData.workOrder,
                "businessUnit": this.userData.businessUnit,
                "operation":    currentOp.woOperationStepRecord.operationCode,
                "stepOrder":    currentOp.woOperationStepRecord.stepOrder,
                "subStepOrder": currentOp.woOperationStepRecord.stepOrderSub,
                "controlMfg":   currentOp.operation.opControlManufacturing
            };
            return this.dataService.getSnTransHistForWoStep(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#warningModalParent").modal("show");
                } else {
                    if (data.data.snTransHist && data.data.snTransHist.length > 0) {
                        this.snTransHistSnList = data.data.snTransHist.map((record) => {
                            return record.snsn;
                        });
                    }
                    this.snTransHistSnList.push(0);
                }
            });
        }
    }

    firstSpec () {
        if (this.instructionData.instructionData.length > 1) {
            this.currentIndex = -1;
        } else {
            this.currentIndex = 0;
        }
        this.setSpecificInstructions();
    }

    prevSpec () {
        if (this.instructionData.instructionData.length > 1) {
            if ( this.currentIndex > -1 ) {
                this.currentIndex--;
            }
        } else {
            if ( this.currentIndex > 0 ) {
                this.currentIndex--;
            }
        }
        this.setSpecificInstructions();
    }

    nextSpec () {
        if ( this.currentIndex < this.instructionData.instructionData.length - 1 ) {
            this.currentIndex++;
            this.setSpecificInstructions();
        }
    }

    lastSpec () {
        this.currentIndex = this.instructionData.instructionData.length - 1;
        this.setSpecificInstructions();
    }

    firstSpecDisable() {
        var ok = false;
        if (this.instructionData && this.instructionData.instructionData.length > 1) {
            if (this.currentIndex == -1) {
                ok = true;
            }
        } else {
            if (this.currentIndex == 0) {
                ok = true;
            }
        }
        if (!this.instructionData) {
            ok = true;
        }
        return ok;
    }

    nextSpecDisable() {
        var ok = false;
        if (this.instructionData && this.currentIndex == this.instructionData.instructionData.length - 1) {
            ok = true;
        }
        if (!this.instructionData) {
            ok = true;
        }
        if (this.instructionData && this.instructionData.instructionData.length == 0) {
            ok = true;
        }
        return ok;
    }

    getEditorConfigInsMemo() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = this.memoHeight;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.memoText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    saveInstCustomElementsData() {
        let dataToSaveOperationLevel = this.createCustomElementDataDto();
        this.customElementInstSaveData = dataToSaveOperationLevel;
        this.validateCustomElementsInstData(dataToSaveOperationLevel);
    }

    validateCustomElementsInstData(dataToSave) {
        let failed = false;
        for (var i = 0; i < dataToSave.length - 1; i++) {
            if ( dataToSave[i].numberValue && (dataToSave[i].numberValue > dataToSave[i].numMaxValue) || (dataToSave[i].numberValue < dataToSave[i].numMinValue)) {
                let range = dataToSave[i].numMinValue + " to " + dataToSave[i].numMaxValue;
                this.customeDatawarningMessage = this.vari[0].RECORD_VALUE_OUTSIDE_MIN_MAX_RANGE_YES_NO.replace('%1%', dataToSave[i].numberValue);
                this.customeDatawarningMessage = this.customeDatawarningMessage.replace('%2%', range);
                angular.element('#customeInstDataWarningMessYesNo').modal('show');
                failed = true;
                return;
            }
        }
        if (!failed) {
            this.saveCustomInstElementsData(dataToSave);
        }
    }

    customedataInstModalContinue() {
        angular.element('#customeInstDataWarningMessYesNo').modal('hide');
        this.saveCustomInstElementsData(this.customElementInstSaveData);
    }

    saveCustomInstElementsData(dataToSave) {
        this.getMinStepSn().then(minStepSn => {
            if (minStepSn) {
                let params = {
                    "customElementsData": dataToSave,
                    "moduleSn":           minStepSn,
                    "loginId":            this.userData.loginId,
                    "workOrder":          this.domain.selectedWorkOrderData.workOrder,
                    "operationCode":      this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                    "stepOrder":          this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                    "businessUnit":       this.userData.businessUnit,
                    "moduleFk":           this.domain.currentOperationInfo.operation.goperationPk,
                    "moduleRev":          this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision
                };
                this.instructionService.saveCustomElementDataForSn(params).then(data => {
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element('#sfeWarningMess').modal('show');
                    } else {
                        this.startOperationIfNotStarted();
                        // this.initSaveMaterialAllocationCustomData(dataToSave, angular.copy(this.customElementMaterialAllocation), angular.copy(this.deletedMaterialAllocation));
                        let promise1 = this.loadCustomElements();
                        Promise.all([ promise1 ]).then(data1 => {
                            this.setSpecificInstructions();
                        });
                        this.customElementsUpdated = false;
                        // this.materialExpirSupOverrides = [];
                    }
                });
            }
        });
    }

    createCustomElementDataDto() {
        let customElementDataDTO = [];
        if (this.customElementInstData) {
            for (var key1 in this.customElementInstData) {
                if (key1.includes('ev2') && !this.customElementInstData[key1.replace('ev2', '')]) {
                    let newKey = key1.replace('ev2', '');
                    this.customElementInstData[newKey] = "";
                }
                if (key1.includes('ev3') && !this.customElementInstData[key1.replace('ev3', '')]) {
                    let newKey = key1.replace('ev3', '');
                    this.customElementInstData[newKey] = "";
                }
                if (key1.includes('oven') && !this.customElementInstData[key1.replace('oven', '')]) {
                    let newKey = key1.replace('oven', '');
                    this.customElementInstData[newKey] = "";
                }
            }
            for (let key in this.customElementInstData) {
                if (!key.includes('ev2') && !key.includes('ev3') && !key.includes('oven')) {
                    let data = {};
                    data.elementId = key;
                    let element = this.customDataCaptureInstView.find(o => o.elementId == key);
                    data.guiElementsFk = element.guiElementsPk;
                    switch (element.elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup': {
                            data.textValue = this.customElementInstData[key];
                            break;
                        }
                        case 'textarea':
                        case 'attachmentbarWithTextarea': {
                            data.memoText = this.customElementInstData[key];
                            if (data.memoText != element.memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if (element.attachmentSettings && element.attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = element.attachmentSettings.attachmentGrp;
                            }
                            break;
                        }
                        case 'number': {
                            data.numberValue = Number(this.customElementInstData[key]);
                            data.numMaxValue = element.tempNumMaxValue;
                            data.numMinValue = element.tempNumMinValue;
                            break;
                        }
                        case 'spcDataEntry': {
                            let fields = {
                                "showSpcDataEntryGrid": element.showSpcDataEntryGrid,
                                "spcDataEntryList":     element.spcDataEntryList
                            };
                            data.memoText = JSON.stringify(fields);
                            if (data.memoText != element.memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            break;
                        }
                        case 'date':
                        case 'datetime':
                        case 'datetimewithstamp':
                        case 'timeLapseEvent': {
                            data.dateValue = this.customElementInstData[key] ? this.frmtDateDetailedToDate(this.customElementInstData[key], true) : null;
                            break;
                        }
                        case 'timeControlled': {//TODO
                            data.startTime = this.customElementInstData[key + 'ev2'] ? this.frmtDateDetailedToDate(this.customElementInstData[key + 'ev2'], true) : null;
                            data.endTime = this.customElementInstData[key + 'ev3'] ? this.frmtDateDetailedToDate(this.customElementInstData[key + 'ev3'], true) : null;
                            data.elapsedTime = this.customElementInstData[key];
                            data.textValue = this.customElementInstData[key + 'oven'];
                            break;
                        }
                        case 'customDataCalculation': {
                            if (this.savedCustomDataCalcElementId && element.elementId == this.savedCustomDataCalcElementId) {
                                data.numberValue = this.customElementInstData[key];
                            } else {
                                data = null;
                            }
                            break;
                        }
                        default: {
                            break;
                        }
                    }
                    if (data) {
                        data.screenName = "specificInstructions";
                        customElementDataDTO.push(data);
                    }
                }
            }
        }
        $log.info('customElementDataDTO', customElementDataDTO);
        return customElementDataDTO;
    }

    getSavedElementsInstData(snTransHistSn) {
        let elementIdList = [];
        if (this.customDataCaptureInstView) {
            for (let key in this.customDataCaptureInstView) {
                if (this.customDataCaptureInstView[key] && this.customDataCaptureInstView[key].elementId) {
                    elementIdList.push(this.customDataCaptureInstView[key].elementId);
                }
            }
        }

        if (this.domain.currentOperationInfo.woOperationStepRecord.stepSn) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "stepSn":       this.domain.currentOperationInfo.woOperationStepRecord.stepSn
            };
            return this.instructionService.getMinStepSn(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#sfeWarningMess').modal('show');
                } else {
                    this.elementIdSn = data.stepSn;
                    return this.getSavedElementsInstDataByMinStepSn(data.stepSn, elementIdList, snTransHistSn); // ModuleSn
                }
            });
        }
    }

    getSavedElementsInstDataByMinStepSn(minStepSn, elementIdList, snTransHistSn) {
        if (minStepSn) {
            let params = {
                "elementId":     elementIdList,
                "moduleSn":      minStepSn,
                "snTransHistSn": snTransHistSn,
                "businessUnit":  this.userData.businessUnit
            };
            return this.instructionService.getSavedCustomElementDataForSn(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#sfeInstWarningMess').modal('show');
                } else {
                    $log.info('customElementsData', data.customElementsData);
                    if (data.customElementsData) {
                        //this.customElementsDataFromDb = data.customElementsData;
                        this.updateInstView(data.customElementsData);
                        //return this.getSerialsToDisplayPieceLevelData(data.customElementsData);
                    }
                }
            });
        }
    }

    updateInstView(dataFromDb) {
        this.customElementInstData = {};
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let j = 0; j < this.customDataCaptureInstView.length; j++) {
                    if (dataFromDb[i].elementId == this.customDataCaptureInstView[j].elementId && this.customDataCaptureInstView[j].dataCaptureLevel == 'O') { //Do this only for operation level elements
                        switch (this.customDataCaptureInstView[j].elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'radiogroup': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                break;
                            }
                            case 'textarea':
                            case 'attachmentbarWithTextarea': {
                                if (dataFromDb[i].textMtsn) {
                                    this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                    this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                        this.customElementInstData[dataFromDb[i].elementId] = data.text;
                                        this.customDataCaptureInstView[j].memoTextOriginal = angular.copy(this.customElementInstData[dataFromDb[i].elementId]);
                                    });
                                } else {
                                    this.customElementInstData[dataFromDb[i].elementId] = "";
                                }
                                if (dataFromDb[i].attachmentGrp) {
                                    this.customDataCaptureInstView[j].attachmentSettings.attachmentGrp = dataFromDb[i].attachmentGrp;
                                }
                                break;
                            }
                            case 'spcDataEntry': {
                                if (dataFromDb[i].textMtsn) {
                                    this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].textMtsn;
                                    this.getMemoTextByMtsn(dataFromDb[i].textMtsn).then(data => {
                                        this.customElementInstData[dataFromDb[i].elementId] = data.text;
                                        this.customDataCaptureInstView[j].memoTextOriginal = angular.copy(this.customElementInstData[dataFromDb[i].elementId]);
                                        let fields = JSON.parse(data.text);
                                        this.customDataCaptureInstView[j].showSpcDataEntryGrid = fields.showSpcDataEntryGrid || false;
                                        this.customDataCaptureInstView[j].spcDataEntryList = fields.spcDataEntryList || [];
                                    });
                                }
                                break;
                            }
                            case 'number': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                break;
                            }
                            case 'date':
                            case 'datetime':
                            case 'datetimewithstamp': {
                                this.customElementInstData[dataFromDb[i].elementId] = this.frmtDateToDate(dataFromDb[i].dateValue);
                                break;
                            }
                            case 'timeControlled': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].elapsedTime;
                                this.customElementInstData[dataFromDb[i].elementId + 'ev2'] = this.frmtDateToDate(dataFromDb[i].startTime, true);
                                this.customElementInstData[dataFromDb[i].elementId + 'ev3'] = this.frmtDateToDate(dataFromDb[i].endTime, true);
                                this.customElementInstData[dataFromDb[i].elementId + 'oven'] = dataFromDb[i].textValue;
                                if (dataFromDb[i].startTime) {
                                    this.loadAssociatedMaterialAllocationRecords(dataFromDb[i].elementId);
                                }
                                break;
                            }
                            case 'timeLapseEvent': {
                                var endDate = this.frmtDateToDate(dataFromDb[i].dateValue);
                                this.customElementInstData[dataFromDb[i].elementId] = endDate;
                                if (this.customDataCaptureInstView[i].dateTimeRow && this.customDataCaptureInstView[i].dateTimeRow.completionDate) {
                                    this.setTimeLapseGridDuration(this.timeLapseInfoGridDataCollection[dataFromDb[i].elementId], endDate, this.customDataCaptureInstView[i].dateTimeRow.completionDate);
                                }
                                break;
                            }
                            case 'customDataCalculation': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                this.customDataCalculationElements[this.elementIdtoCustomElement[dataFromDb[i].elementId]].gridGenerated = true;
                                break;
                            }
                            default: {
                                break;
                            }
                        }
                    }
                }
            }
        }
        this.assignUILayoutDataSources(this.customDataCaptureInstView);
        // this.customDataCalcIndex = 0;
        // this.customDataCalc();
    }

    allowPrevInstDataCapture () {
        return ( this.snTransHistSnList && !this.customElementsUpdated && this.dataCaptureIndex > 0 ) ? true : false;
    }

    allowNextInstDataCapture () {
        return ( this.snTransHistSnList && !this.customElementsUpdated && this.dataCaptureIndex < ( this.snTransHistSnList.length - 1 ) ) ? true : false;
    }

    cancelInstCustomElementsData() {
        this.customElementsUpdated = false;
        this.setSpecificInstructions();
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if (event) {
                    if (this.customElementsUpdated) {
                        this.warningMessage = this.vari[0].PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING;
                        angular.element('#sfeInstWarningMess').modal('show');
                        event.preventDefault();
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default SfeInstructionsController;
