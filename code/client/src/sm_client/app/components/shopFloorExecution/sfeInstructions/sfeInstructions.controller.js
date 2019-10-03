// LINT_TAG 675701BDB0556BFB00C9CE7E4151E0EB2B41057C0FC431971B2B1274C3D6C0C8
'use strict';
import $log                         from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';

class SfeInstructionsController extends ShopFloorExecutionController {
    constructor ( sfeInstructionsService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout, tcDetailService, $compile ) {
        super( 'sfeInstructions', dataService, shopfloorexecutiondomain, sfeInstructionsService, $state, $stateParams, $q, $scope, $timeout, tcDetailService );

        this.instructionService = sfeInstructionsService;

        this.instructionImage = [];
        this.memoText = null;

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

        this.customDataCaptureView = [];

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
                        self.$state.go( 'error', { "data": data.message } );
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
                this.instructionAttachSettings.attachmentGrpList = this.instructionData.instructionConcatenated.attatchmentGrp;
                //$("#instructionsMemo").html(this.memoText);
                $("#panelTest").css("height", (this.instructionData.instructionConcatenated.visableAttatchment.length * 535) + 320);
                $("#ShopFloorSplitter").css("height", (this.instructionData.instructionConcatenated.visableAttatchment.length * 535) + 320);
                if (this.instructionData.instructionConcatenated.visableAttatchment.length == 0) {
                    // $("#instructionsMemo").css("height", 735);
                    $("#instructionsMemoContainer").dxHtmlEditor({ "height": 735 });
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
                        $("#instructionsMemoContainer").dxHtmlEditor({ "height": 735 });
                    }
                    this.memoText = thisInstruction.memoText;
                    //$("#instructionsMemo").html(this.memoText);
                    this.instructionAttachSettings.attachmentGrpList = 0;
                    this.instructionAttachSettings.attachmentGrp = thisInstruction.attachmentGrp;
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
            this.customDataCaptureView = this.instructionData.instructionData[this.currentIndex].elements;
            this.assignUILayoutDataSources(this.customDataCaptureView);
            this.buildCustomDataElements();
        } else {
            $("#panelTest").css("height", 820);
            $("#ShopFloorSplitter").css("height", 820);
            // $("#instructionsMemo").css("height", 735);
            $("#instructionsMemoContainer").dxHtmlEditor({ "height": 735 });
        }
    }

    buildCustomDataElements() {
        this.customDataCaptureView.forEach(element => {
            element.embeddedHtml = true;
            element.isVisible = true;
        });
        let self = this;
        var fillElements = document.getElementsByClassName("customElement");
        for (var n = 0; n < fillElements.length; n++) {
            if (fillElements[n].id != 0) {
                let html = angular.element(`<span ng-repeat="element in vm.customDataCaptureView | filter:{elementId:${fillElements[n].id}}"><tipqaui element="element" lang="vm.vari[0]"></tipqaui></span>`);
                let element = document.getElementById(fillElements[n].id);
                element = angular.element(element);
                element.append(html);
                html = self.$compile(html)(self.$scope);
            }
        }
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
        editorConfig.height = 250;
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
        this.validateCustomElementsData(dataToSaveOperationLevel);
    }

    validateCustomElementsData(dataToSave) {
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
                        this.initSaveMaterialAllocationCustomData(dataToSave, angular.copy(this.customElementMaterialAllocation), angular.copy(this.deletedMaterialAllocation));
                        let promise1 = this.loadCustomElements();
                        Promise.all([ promise1 ]).then(data1 => {
                            this.getSavedElementsData();
                            this.loadUILayout();
                        });
                        this.isCustomElementEdited = false;
                        this.materialExpirSupOverrides = [];
                    }
                });
            }
        });
    }

    createCustomElementDataDto() {
        let customDataCaptureViewDTO = [];
        if (this.customDataCaptureView) {
            for (var key1 in this.customDataCaptureView) {
                if (key1.includes('ev2') && !this.customDataCaptureView[key1.replace('ev2', '')]) {
                    let newKey = key1.replace('ev2', '');
                    this.customDataCaptureView[newKey] = "";
                }
                if (key1.includes('ev3') && !this.customDataCaptureView[key1.replace('ev3', '')]) {
                    let newKey = key1.replace('ev3', '');
                    this.customDataCaptureView[newKey] = "";
                }
                if (key1.includes('oven') && !this.customDataCaptureView[key1.replace('oven', '')]) {
                    let newKey = key1.replace('oven', '');
                    this.customDataCaptureView[newKey] = "";
                }
            }
            for (let key in this.customDataCaptureView) {
                if (!key.includes('ev2') && !key.includes('ev3') && !key.includes('oven')) {
                    let data = {};
                    data.elementId = key;
                    let element = this.customDataCaptureView.find(o => o.elementId == key);
                    data.guiElementsFk = element.guiElementsPk;
                    switch (element.elementType) {
                        case 'input':
                        case 'checkbox':
                        case 'dropdown':
                        case 'radiogroup': {
                            data.textValue = this.customDataCaptureView[key];
                            break;
                        }
                        case 'textarea':
                        case 'attachmentbarWithTextarea': {
                            data.memoText = this.customDataCaptureView[key];
                            if (data.memoText != element.memoTextOriginal) {
                                data.isMemoTextChanged = true;
                            }
                            if (element.attachmentSettings && element.attachmentSettings.attachmentGrp) {
                                data.attachmentGrp = element.attachmentSettings.attachmentGrp;
                            }
                            break;
                        }
                        case 'number': {
                            data.numberValue = Number(this.customDataCaptureView[key]);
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
                            data.dateValue = this.customDataCaptureView[key] ? this.frmtDateDetailedToDate(this.customDataCaptureView[key], true) : null;
                            break;
                        }
                        case 'timeControlled': {//TODO
                            data.startTime = this.customDataCaptureView[key + 'ev2'] ? this.frmtDateDetailedToDate(this.customDataCaptureView[key + 'ev2'], true) : null;
                            data.endTime = this.customDataCaptureView[key + 'ev3'] ? this.frmtDateDetailedToDate(this.customDataCaptureView[key + 'ev3'], true) : null;
                            data.elapsedTime = this.customDataCaptureView[key];
                            data.textValue = this.customDataCaptureView[key + 'oven'];
                            break;
                        }
                        case 'customDataCalculation': {
                            if (this.savedCustomDataCalcElementId && element.elementId == this.savedCustomDataCalcElementId) {
                                data.numberValue = this.customDataCaptureView[key];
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
                        customDataCaptureViewDTO.push(data);
                    }
                }
            }
        }
        $log.info('customDataCaptureViewDTO', customDataCaptureViewDTO);
        return customDataCaptureViewDTO;
    }

    getSavedElementsData(snTransHistSn) {
        let elementIdList = [];
        if (this.customDataCaptureView) {
            for (let key in this.customDataCaptureView) {
                if (this.customDataCaptureView[key] && this.customDataCaptureView[key].elementId) {
                    elementIdList.push(this.customDataCaptureView[key].elementId);
                }
            }
        }
        if (this.pieceLevelDataCaptureView) {
            for (let key in this.pieceLevelDataCaptureView) {
                if (this.pieceLevelDataCaptureView[key] && this.pieceLevelDataCaptureView[key].elementId) {
                    elementIdList.push(this.pieceLevelDataCaptureView[key].elementId);
                }
            }
        }

        if (this.domain.currentOperationInfo.woOperationStepRecord.stepSn) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "stepSn":       this.domain.currentOperationInfo.woOperationStepRecord.stepSn
            };
            return this.shopFloorExecutionService.getMinStepSn(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#sfeWarningMess').modal('show');
                } else {
                    this.elementIdSn = data.stepSn;
                    return this.getSavedElementsDataByMinStepSn(data.stepSn, elementIdList, snTransHistSn); // ModuleSn
                }
            });
        }
    }

    getSavedElementsDataByMinStepSn(minStepSn, elementIdList, snTransHistSn) {
        if (minStepSn) {
            let params = {
                "elementId":     elementIdList,
                "moduleSn":      minStepSn,
                "snTransHistSn": snTransHistSn,
                "businessUnit":  this.userData.businessUnit
            };
            return this.shopFloorExecutionService.getSavedCustomElementDataForSn(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#sfeWarningMess').modal('show');
                } else {
                    $log.info('customElementsData', data.customElementsData);
                    if (data.customElementsData) {
                        this.customElementsDataFromDb = data.customElementsData;
                        this.updateView(data.customElementsData);
                        return this.getSerialsToDisplayPieceLevelData(data.customElementsData);
                    }
                }
            });
        }
    }
}

export default SfeInstructionsController;
