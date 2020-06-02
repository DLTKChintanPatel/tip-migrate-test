// LINT_TAG A900179EE3709648EA938F7B39EE9ECF183EC7B1F6F7D82B33B6B821D5D07E96
'use strict';
import $log                         from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';

class SfeInstructionsController extends ShopFloorExecutionController {
    constructor ( sfeInstructionsService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout, tcDetailService, notificationService, $compile ) {
        super( 'sfeInstructions', dataService, shopfloorexecutiondomain, sfeInstructionsService, $state, $stateParams, $q, $scope, $timeout, tcDetailService, notificationService);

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
        this.domain.customElementsUpdated = false;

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

        $scope.$on( 'BATCH_NUMBER_UPDATE', function ( event, arg ) {
            $log.info( "Batch number changed" );
            self.updateInstView(self.customInstElementsDataFromDb, null, self.currentSelectedBatch);
        } );

        if ( !this.vari ) {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
            } );
        }

        $scope.$on( 'FOCUS_ON_INSTRUCTION_DATA_SEGMENT', function ( event, arg ) {
            self.setFocusFromBarcode();
        } );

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
            this.getSavedElementsInstData();
            this.setInstructionHeader();
            this.loadSnTransHist();
            if (this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord && this.domain.currentOperationInfo.woOperationStepRecord.orderQty) {
                this.orderQty = this.domain.currentOperationInfo.woOperationStepRecord.workOrderQty;
            }
        }
        //  else {
        //     this.getSpecificInstructions();
        // }
        this.showSideBar();
    }

    getSpecificInstructions () {
        this.customDataCaptureInstView = [];
        this.customElementInstData = {};
        this.domain.customElementsUpdated = false;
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
                "routeCode":            this.domain.selectedWorkOrderData.templateRouterCodeUsed,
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
                        this.orderQty = this.domain.currentOperationInfo.woOperationStepRecord.workOrderQty;
                        this.domain.setSfeInstructionData( data );
                        this.setSpecificInstructions();
                        this.getSavedElementsInstData();
                        this.loadSnTransHist();
                    }
                } );
            this.setInstructionHeader();
        }
    }

    setSpecificInstructions() {
        //$("#opInstDiv").html("");
        if (document.getElementById('opInstDiv')) {
            document.getElementById('opInstDiv').innerHTML = "";
        }
        this.instructionImage = [];
        this.memoText = "";
        //$("#instructionsMemo").html("");
        $("#instructionsMemo").css("height", 200);
        let maxHeight = window.innerHeight / 1.35;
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
                    $("#panelTest").css("height", maxHeight);
                    $("#ShopFloorSplitter").css("height", maxHeight);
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
                    $("#panelTest").css("height", maxHeight);
                    $("#ShopFloorSplitter").css("height", maxHeight);
                }
            }

            const div = document.createElement('div');
            div.className = 'col-md-12';
            div.innerHTML = this.memoText;
            if (document.getElementById('opInstDiv')) {
                document.getElementById('opInstDiv').innerHTML = "";
                //$("#opInstDiv").html("");
                document.getElementById('opInstDiv').appendChild(div);
            }
            this.customDataCaptureInstView = this.instructionData.instructionData[this.currentIndex] ? this.instructionData.instructionData[this.currentIndex].customElementsData : [];
            //this.buildCustomDataElements();
        } else {
            $("#panelTest").css("height", maxHeight);
            $("#ShopFloorSplitter").css("height", maxHeight);
            // $("#instructionsMemo").css("height", 735);
            this.memoHeight = 735;
            // $("#instructionsMemoContainer").dxHtmlEditor({ "height": 735 });
        }
    }

    buildCustomDataElements() {
        this.setSpecificInstructions();
        if (this.customDataCaptureInstView != null) {
            this.customDataCaptureInstView.forEach(element => {
                element.embeddedHtml = true;
                element.id = element.elementId;
                element.isRequired = (element.isRequired === "T" || element.isRequired == true) ? true : false;
                element.mruCapable = element.mruCapable === "T" ? true : false;
                if (this.domain.sfeViewOnly || this.recordIsViewOnly || this.objectIsEmpty(this.currentSelectedBatch) || !this.currentSelectedBatch.batchNumber || this.currentSelectedBatch.status == 'C') {
                    element.isReadOnly = true;
                } else {
                    element.isReadOnly = false;
                }
                element.isVisible = true;
                element.canDelete = false;
                element.startStampClickEventName = 'stampClickEvent';
                element.stopStampClickEventName = 'stopStampEvent';
                element.ngChangeEventName = 'customeElementDataInstUpdated';
                element.dataSourceName = 'customElementInstData';
                if (element.elementType === 'datetime') {
                    element.showStampUnStampButton = true;
                }
                element.bindValue = element.elementId;
                element.bindValue2 = element.elementId + 'ev2';
                element.bindValue3 = element.elementId + 'ev3';

                if (element.elementType === 'datetime') {
                    element.showStampUnStampButton = true;
                }
                //Convert String to JSON object
                if (element.attributes && element.elementType != 'timeLapseEvent') {
                    let lData = JSON.parse(element.attributes);
                    lData.tempNumMaxValue = angular.copy(lData.numMaxValue);
                    lData.tempNumMinValue = angular.copy(lData.numMinValue);
                    lData.numMaxValue = null;
                    lData.numMinValue = null;
                    for (let key in lData) {
                        element[key] = lData[key];
                    }
                }
                if (element.defaultSelectedOption) {
                    this.customElementData[element.bindValue] = element.defaultSelectedOption;
                }
                if (element.maxLimitTc) {
                    element.minLimitTc = element.minLimitTc ? element.minLimitTc : 0;
                //this.customElementData[element.bindValue4] = element.maxLimitTc;
                }
                if (element.elementType === 'attachmentbarWithTextarea') {
                    element.attachmentSettings = this.getAttachmentSettings();
                }
                if (element.elementType === 'spcDataEntry') {
                    element.startSessionEventName = 'startSessionEvent';
                    element.viewPastResultsEventName = 'viewPastResultsEvent';
                    if (element.method == '%') {
                        element.methodDesc = this.vari[0].PERCENTAGE;
                    } else {
                        element.methodDesc = this.vari[0].FIXED_SIZE;
                    }
                    let sampleSize = element.sampleSize > 1 ? element.sampleSize : 1;
                    if (element.method === '%') {
                        element.sampleQty = Math.ciel((this.domain.selectedWorkOrderData.orderQty * 100) / sampleSize);
                    } else {
                        element.sampleQty = sampleSize;
                    }
                    element.showSpcDataEntryGrid = element.showSpcDataEntryGrid || false;
                    element.spcDataEntryListContainer = this.enums.SPC_DATA_ENTRY_LIST_CONTAINER + element.label;
                    element.spcDataEntryGenericName = this.enums.SPC_DATA_ENTRY_GENERIC_NAME + element.label;
                    element.spcDataEntryList = element.spcDataEntryList || [];
                    element.spcDataEntryListConfig = this.getSpcDataEntryGridConfig(element);
                    element.spcDataEntryCanEdit = this.domain.currentOperationInfo.woOperationStepRecord.operationStatus != 'C';
                }
                if (element.elementType === 'timeLapseEvent') {
                    var dataFetchParams = {
                        "businessUnit":   this.userData.businessUnit,
                        "gOperationPk":   this.domain.currentOperationInfo.operation.goperationPk,
                        "gUiElementPk":   element.guiElementsPk,
                        "opCodeRevision": this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
                        "workOrder":      this.domain.selectedWorkOrderData.workOrder
                    };
                    this.shopFloorExecutionService.getTimeLapseInfoGridData(dataFetchParams).then(data => {
                        if (data.message) {
                            this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                            angular.element('#sfeWarningMess').modal('show');
                        } else {
                            var endTime = this.customElementData[element.bindValue];
                            element.dateTimeRow = data.dateTimeRow;
                            if (data.completionDate) {
                                element.dateTimeRow.completionDate = this.frmtDateToDate(data.completionDate);
                            }
                            this.setTimeLapseAttributeValuesToGridRows(data.gridRows, data.attribute);
                            if (endTime) {
                                this.setTimeLapseGridDuration(data.gridRows, endTime, this.frmtDateToDate(data.completionDate));
                            }
                            //element.infoGridData = data.gridRows || [];
                            this.timeLapseInfoGridDataCollection[element.elementId] = data.gridRows || [];
                        }
                    });
                }
                if (element.elementType === 'customDataCalculation') {
                    element.dataFetched = false;
                    element.gridGenerated = false;
                    let customDataCalcGridMaintData = element.customGrid ? element.customGrid : [];
                    this.customDataCalcGridData[element.id] = customDataCalcGridMaintData;
                    var gridData = this.sortCustomDataByDisplayOrder(this.customDataCalcGridData[element.id]);
                    let customJson = {
                        "customGrid": gridData
                    };
                    let gridString = JSON.stringify(customJson);
                    let snCustomDataCalc = {
                        "customDataCalc": gridString,
                        "businessUnit":   this.userData.businessUnit,
                        "opCodePk":       this.domain.currentOperationInfo.operation.goperationPk,
                        "gUiElementsFk":  element.guiElementsPk,
                        "elementId":      element.elementId,
                        "moduleName":     "SN"
                    };
                    this.currentSnCustomData[element.id] = snCustomDataCalc;
                    this.customDataCalcGridData[element.id] = angular.copy(gridData);
                    this.currentCustomGrid[element.id] = angular.copy(this.customDataCalcGridData[element.id]);
                    this.editCustomDataRow[element.id] = false;
                    this.numOfCustomRows[element.id] = this.currentCustomGrid[element.id].length;
                    this.customDataCalculationElements.push(element);
                    this.elementIdtoCustomElement[element.id] = this.customDataCalculationElements.length - 1;
                }
                if (element.elementType === 'recordAsset') {
                    element.ngBlurEventName = 'assetNumberLostFocus';
                    element.ngfocusEventName = 'assetNumberGotFocus';
                    element.maxlength = 32;
                    element.hasValidInput = true;
                    element.labelOrig = element.label;
                    let elementSpecData = element.elementSpecData ? JSON.parse(element.elementSpecData) : {};
                    let label = "";
                    if (element.assetInputType === "assetNumber" ) {
                        element.assetNumber = element.assetNumber || elementSpecData.assetNumber || '';
                        label = this.vari[0].RECORD_ASSET_NUMBER_WHEN_USED.replace('%1%', element.assetNumber || '');
                    } else if (element.assetInputType === 'assetFamily') {
                        element.assetFamily = element.assetFamily || elementSpecData.assetFamily || '';
                        label = this.vari[0].RECORD_ASSET_FAMILY_WHEN_USED.replace('%1%', element.assetFamily || '');
                    } else {
                        label = '""';
                    }
                    element.label = label;
                }
            });
            //this.assignUILayoutDataSources(this.customDataCaptureInstView);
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
            this.domain.customElementsUpdated = false;
            this.assignUILayoutDataSources(this.customDataCaptureInstView);
        }
    }

    customeElementDataInstUpdated() {
        this.domain.customElementsUpdated = true;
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
            this.description = this.domain.currentOperationInfo.woOperationStepRecord.stepOrderDesc;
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
                    this.dataCaptureIndex = this.snTransHistSnList.length - 1;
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
        this.getSavedElementsInstData();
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
        this.getSavedElementsInstData();
    }

    nextSpec () {
        if ( this.currentIndex < this.instructionData.instructionData.length - 1 ) {
            this.currentIndex++;
            this.setSpecificInstructions();
            this.getSavedElementsInstData();
        }
    }

    lastSpec () {
        this.currentIndex = this.instructionData.instructionData.length - 1;
        this.setSpecificInstructions();
        this.getSavedElementsInstData();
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

    disableSaveInstDataCollection() {
        return this.domain.sfeViewOnly || this.objectIsEmpty(this.currentSelectedBatch) || (!this.domain.customElementsUpdated
            && !this.isBatchRecordEdited) || this.currentSelectedBatch.status == 'C';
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
            this.validateAllRecordAssetNumberElementData(this.customDataCaptureInstView).done(() => {
                this.saveCustomInstElementsData(dataToSave);
            });
        }
    }

    customedataInstModalContinue() {
        angular.element('#customeInstDataWarningMessYesNo').modal('hide');
        this.saveCustomInstElementsData(this.customElementInstSaveData);
    }

    saveCustomInstElementsData(dataToSave) {
        this.getMinStepSn().then(minStepSn => {
            if (minStepSn) {
                let batchRecordsDTO = {};
                batchRecordsDTO.serialNumbersAssociatedToBatch = this.batchToSerialNumsMap[this.currentSelectedBatch.batchNumber];
                batchRecordsDTO.isNewBatch = this.isNewBatch;
                this.currentSelectedBatch.snsn = minStepSn;
                batchRecordsDTO.batchReocord = this.currentSelectedBatch;
                if (this.isTimeLapseElementInStep)  {
                    batchRecordsDTO.operationTimeLapseDataPk = this.customDataCaptureView[this.timeLapseElementIndex].dateTimeRow.operationTimeLapseDataPk;
                    batchRecordsDTO.opCollectionBatchNumber = this.customDataCaptureView[this.timeLapseElementIndex].dateTimeRow.opCollectionBatchNumber;
                }
                let params = {
                    "customElementsData": dataToSave,
                    "moduleSn":           minStepSn,
                    "loginId":            this.userData.loginId,
                    "workOrder":          this.domain.selectedWorkOrderData.workOrder,
                    "operationCode":      this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                    "stepOrder":          this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                    "businessUnit":       this.userData.businessUnit,
                    "moduleFk":           this.domain.currentOperationInfo.operation.goperationPk,
                    "moduleRev":          this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
                    "screenName":         "specificInstructions",
                    "customDataEdited":   true,
                    "batchRecordDTO":     batchRecordsDTO
                };
                this.instructionService.saveCustomElementDataForSn(params).then(data => {
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element('#sfeWarningMess').modal('show');
                    } else {
                        //this.startOperationIfNotStarted();
                        // this.initSaveMaterialAllocationCustomData(dataToSave, angular.copy(this.customElementMaterialAllocation), angular.copy(this.deletedMaterialAllocation));
                        let promise1 = this.loadCustomElements();
                        Promise.all([ promise1 ]).then(data1 => {
                            this.setSpecificInstructions();
                            this.getSavedElementsInstData();
                        });
                        this.domain.customElementsUpdated = false;
                        //this.domain.externalDomain.refreshData = true;
                        this.$scope.$emit('UPDATE_OP_STATUS');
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
                        case 'recordAsset':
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
        let promise1 = this.getWorkOrderSerialNumbers();
        Promise.all([ promise1 ]).then(data => {
            let elementIdList = [];
            if (this.customDataCaptureInstView) {
                for (let key in this.customDataCaptureInstView) {
                    if (this.customDataCaptureInstView[key] && this.customDataCaptureInstView[key].elementId) {
                        elementIdList.push(this.customDataCaptureInstView[key].elementId);
                    }
                }
            }

            if (this.domain.currentOperationInfo.woOperationStepRecord &&
                this.domain.currentOperationInfo.woOperationStepRecord.stepSn) {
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
        });
    }

    getSavedElementsInstDataByMinStepSn(minStepSn, elementIdList, snTransHistSn) {
        if (minStepSn) {
            let params = {
                "elementId":     elementIdList,
                "moduleSn":      minStepSn,
                "snTransHistSn": snTransHistSn,
                "businessUnit":  this.userData.businessUnit,
                "screenName":    "specificInstructions"
            };
            return this.instructionService.getSavedCustomElementDataForSn(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#sfeInstWarningMess').modal('show');
                } else {
                    $log.info('customElementsData', data.customElementsData);
                    if (data.customElementsData) {
                        //this.customDataCaptureInstView = data.customElementsData;
                        this.customInstElementsDataFromDb = data.customElementsData;
                        this.buildCustomDataElements();
                        this.updateInstView(data.customElementsData, snTransHistSn, this.currentSelectedBatch);
                        //this.updateInstView(this.instructionData.instructionData[this.currentIndex].customElementsData);
                    }
                }
            });
        }
    }

    updateInstView(dataFromDb, snTransHistSn, batchRecord ) {
        let batchNumber = null;
        if (!this.objectIsEmpty(batchRecord)) {
            batchNumber = batchRecord.batchNumber;
        }
        this.customElementInstData = {};
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let j = 0; j < this.customDataCaptureInstView.length; j++) {
                    if (dataFromDb[i].elementId == this.customDataCaptureInstView[j].elementId && this.customDataCaptureInstView[j].dataCaptureLevel == 'O' && dataFromDb[i].batchNumber == batchNumber) { //Do this only for operation level elements
                        switch (this.customDataCaptureInstView[j].elementType) {
                            case 'input':
                            case 'checkbox':
                            case 'dropdown':
                            case 'recordAsset':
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
        if (this.domain.currentOperationInfo.isOperationReadOnly) {
            super.setScreenViewOnly([ this.customDataCaptureInstView ]);
        }
        // this.customDataCalcIndex = 0;
        // this.customDataCalc();
    }

    allowPrevInstDataCapture () {
        return ( this.snTransHistSnList && !this.domain.customElementsUpdated && this.dataCaptureIndex > 0 ) ? true : false;
    }

    allowNextInstDataCapture () {
        return ( this.snTransHistSnList && !this.domain.customElementsUpdated && this.dataCaptureIndex < ( this.snTransHistSnList.length - 1 ) ) ? true : false;
    }

    prevRecordInstDataCapture() {
        if (this.snTransHistSnList && this.snTransHistSnList.length > 1 && this.dataCaptureIndex > 0) {
            this.dataCaptureIndex--;
            this.setRecordInstDataCapture(this.snTransHistSnList[this.dataCaptureIndex]);
        }
    }

    nextRecordInstDataCapture() {
        if (this.snTransHistSnList && this.snTransHistSnList.length > 1 && this.dataCaptureIndex < this.snTransHistSnList.length - 1) {
            this.dataCaptureIndex++;
            this.setRecordInstDataCapture(this.snTransHistSnList[this.dataCaptureIndex]);
        }
    }

    firstRecordInstDataCapture() {
        if (this.snTransHistSnList && this.snTransHistSnList.length > 1) {
            this.dataCaptureIndex = 0;
            this.setRecordInstDataCapture(this.snTransHistSnList[this.dataCaptureIndex]);
        }
    }

    lastRecordInstDataCapture() {
        if (this.snTransHistSnList && this.snTransHistSnList.length > 1) {
            this.dataCaptureIndex = this.snTransHistSnList.length - 1;
            this.setRecordInstDataCapture(this.snTransHistSnList[this.dataCaptureIndex]);
        }
    }

    setRecordInstDataCapture(transHistSn) {
        let promise1 = this.loadCustomElements();
        this.recordIsViewOnly = (transHistSn == 0) ? this.domain.currentOperationInfo.isOperationReadOnly : true;
        this.pieceLevelElementsGridCanEdit = !this.recordIsViewOnly;
        Promise.all([ promise1 ]).then(data1 => {
            this.getSavedElementsInstData(transHistSn);
            this.loadUILayout();
        });
    }

    cancelInstCustomElementsData() {
        this.domain.customElementsUpdated = false;
        this.setSpecificInstructions();
        this.getSavedElementsInstData();
    }

    stampClickEvent(element) {
        if (element.elementType == 'datetimewithstamp') {
            if (!element.dataSource[element.bindValue]) {
                //Stamp
                this.dataService.getCurrentDBTime().then(result => {
                    element.dataSource[element.bindValue] = this.frmtDateToDate(result.data.currentDate, true);
                });
            } else {
                //Un-Stamp
                element.dataSource[element.bindValue] = "";
            }
        } else if (element.elementType == 'timeLapseEvent') {
            if (!this.customElementInstData[element.id]) {
                //Stamp
                this.dataService.getCurrentDBTime().then(result => {
                    this.customElementInstData[element.id] = this.frmtDateToDate(result.data.currentDate, true);
                    this.setTimeLapseGridDuration(this.timeLapseInfoGridDataCollection[element.elementId], this.customElementInstData[element.id], element.dateTimeRow.completionDate);
                });
            } else {
                //Un-Stamp
                this.customElementInstData[element.id] = "";
            }
        } else if ((!element.dataSource[element.bindValue2] && element.elementType == "timeControlled") || (!element.dataSource[element.bindValue] && element.elementType == "datetime")) {
            //Stemp
            this.dataService.getCurrentDBTime().then(result => {
                if (element.elementType == "timeControlled") {
                    element.dataSource[element.bindValue2] = this.frmtDateToDate(result.data.currentDate, true);
                } else if ( element.elementType == "datetime") {
                    element.dataSource[element.bindValue] = this.frmtDateToDate(result.data.currentDate, true);
                }

                // this.startOperationIfNotStarted();
                // if (this.checkForOvenAutoclave(element)) {
                //     this.initiateInventoryGrid(element, true);
                // }
            });
        } else {
            //Un-Stemp
            if (element.elementType == "timeControlled") {
                element.dataSource[element.bindValue2] = "";
                this.updateTimeDurationFields(element);
            } else if (element.elementType == "datetime") {
                element.dataSource[element.bindValue] = "";
            }
        }
        this.domain.customElementsUpdated = true;
    }

    stopStampEvent(element) {
        //stamp click on stop
        if (!element.dataSource[element.bindValue3]) {
            //Stemp
            this.dataService.getCurrentDBTime().then(result => {
                element.dataSource[element.bindValue3] = this.frmtDateToDate(result.data.currentDate, true);
                this.updateTimeDurationFields(element);
                // this.cureMaterialAllocationRecords(element);
            });
        } else {
            //Un-Stemp
            element.dataSource[element.bindValue3] = "";
            this.updateTimeDurationFields(element);
        }
        this.customeElementDataUpdated();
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
                    if (this.domain.customElementsUpdated) {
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

    setFocusFromBarcode() {
        if (this.customDataCaptureInstView && this.customDataCaptureInstView.length > 0) {
            $('#' + this.customDataCaptureInstView[0].elementId + ' input').focus();
        }
    }
}

export default SfeInstructionsController;
