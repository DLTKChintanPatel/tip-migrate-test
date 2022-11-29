// LINT_TAG CF72B9202378876B18D60801350981F1B2282E0E2E36CA9517F176391B0A1EA6
'use strict';
import $log                         from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';
import GridController, { getGridInstance, getToolBarConfig, gridGetSelectedRowsDataAll, gridRefresh, initGridStateStoring } from '../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import lodash from 'lodash';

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

        this.allAttachmentBarSettings = [];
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
        this.dataSegmentSupOverrideViewOverrideGridContainer = this.enums.DATA_SEGMENT_SUP_OVERRIDE_GRID_CONTAINER;
        this.dataSegmentSupOverrideGridGenericName = this.enums.DATA_SEGMENT_SUP_OVERRIDE_GENERIC_NAME;
        this.sfeTimeLapseInfoGridContainer = this.enums.SFE_TIME_LAPSE_INFO_GRID_CONTAINER;
        this.sfeTimeLapseInfoGridGenericName = this.enums.SFE_TIME_LAPSE_INFO_GRID_GENERIC_NAME;
        this.materialExpirViewOverrideGridConfig = this.getMaterialExpirViewOverrideGridConfig(this);

        var self = this;
        $scope.$on( 'OPERATION_CHANGED', function ( event, arg ) {
            $log.info( "specificInstructions OPERATION_CHANGED" );
            let doNotResetBatch = arg ? arg.doNotResetBatch : false;
            self.getSpecificInstructions(doNotResetBatch);
            $scope.$emit('UPDATE_OP_NOTES');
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
            self.customElementInstData = {};
            self.buildCustomDataElements();
            self.updateInstView(self.customInstElementsDataFromDb, null, self.domain.currentSelectedBatch);
        } );

        if ( !this.vari ) {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
            } );
        }

        $scope.$on( 'FOCUS_ON_INSTRUCTION_DATA_SEGMENT', function ( event, arg ) {
            self.setFocusFromBarcode();
        } );

        $scope.$on( 'BATCH_LOCKED', function ( event, arg ) {
            self.setCustomeElementsReadonlyFlag(self.customDataCaptureInstView, true, true);
        } );

        $scope.$on( 'OP_STEP_READONLY_LOGIC_CHANGED', (event, arg) => {
            let isReadOnly = arg ? arg.opStepReadOnly : true;
            self.setCustomeElementsReadonlyFlag(self.customDataCaptureInstView, isReadOnly, true);
        } );

        $scope.$on( 'BATCH_RECORD_CANCELED', (event, arg) => {
            self.cancelInstCustomElementsData();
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
        this.initializeCustomInstDataMeasurementVariables();
        let gOperationPk = lodash.get(this, "domain.currentSelectedBatch.sfeBatchRecordsPk", null);
        if (gOperationPk === null && !this.domain.customElementsUpdated) {
            this.createDefferForSingleQuantity().then((customDataCaptureInstView) =>  {
                this.triggerAutomaticBatchCreationForSingleQtyWO(customDataCaptureInstView, true);
            });
        }
    }

    activate () {
        this.refreshPromise.then(() => {
            this.scope.$emit("UPDATE_OP_NOTES");
            this.getSpecificInstructions();
        });
        if (this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord && this.domain.currentOperationInfo.woOperationStepRecord.orderQty) {
            this.domain.orderQty = this.domain.currentOperationInfo.woOperationStepRecord.workOrderQty;
        }
        this.showSideBar();
        if (!this.$state.previousState.name.includes('sfeoperations') && !this.$state.previousState.name.includes('sfeinstructions')) {
            this.$scope.$emit('CHECK_OP_VALIDATION');
        }
        super.activate();
    }

    getSpecificInstructions (doNotResetBatch) {
        this.customDataCaptureInstView = [];
        this.customElementInstData = {};
        this.domain.customElementsUpdated = false;
        this.domain.fromSfeInstruction = true;
        this.domain.isTimeLapseElementInStep = false;
        this.timeLapseInfoGridDataCollection = this.timeLapseInfoGridDataCollection || {};
        this.domain.currentSelectedBatchIndex = (doNotResetBatch && this.domain.currentSelectedBatchIndex) ? this.domain.currentSelectedBatchIndex : 0;
        this.timeLapseInfoGridConfig = this.getTimeLapseInfoGridConfig();
        $log.info( "getSpecificInstructions enter" );
        if ( this.domain.currentOperationInfo && this.domain.currentOperationInfo.woOperationStepRecord
            && this.domain.current.gridData[this.domain.current.recordIndex] &&
            (this.domain.current.gridData[this.domain.current.recordIndex].manufacturingPlanRequired != "T"
            || (this.domain.current.gridData[this.domain.current.recordIndex].planNumber
                && this.domain.current.gridData[this.domain.current.recordIndex].planRevision))) {
            /*There has been another get instruction api call for operation completion process on shopFloorExecution.controller
            (method name: loadInstCustomElements()), any parameter chagnes made to this request object should be reflected to that
            method also to keep things consistent */
            let request = {
                "operationCode":          this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                "opcodeRevision":         this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
                "partNumber":             this.domain.selectedWorkOrderData.partNumber,
                "partRevision":           this.domain.selectedWorkOrderData.partRevision,
                "workOrder":              this.domain.currentOperationInfo.woOperationStepRecord.workOrder,
                "stepOrder":              this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                "subStepOrder":           this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub,
                "routeCode":              this.domain.selectedWorkOrderData.templateRouterCodeUsed,
                "routeNumber":            this.domain.selectedWorkOrderData.templateRouteNumberUsed,
                "businessUnit":           this.userData.businessUnit,
                'planNumber':             this.domain.currentOperationInfo.woOperationStepRecord.planNumber,
                'planRevision':           this.domain.currentOperationInfo.woOperationStepRecord.planRevision,
                'checkChangeEventNumber': this.isCurrentSelectedWorkOrderInProcessOfChangeEvent(this.domain.selectedWorkOrderData),
                "changeEventNumber":      this.getChangeEventNumberForFetchingSpecInst(this.domain.selectedWorkOrderData),
                'isFromSFEInstruction':   true,
                'goperationHistPk':       this.domain.currentOperationInfo.woOperationStepRecord.goperationHistPk
            };

            this.instructionService.getSFEInstructionData( request )
                .then( data => {
                    $log.info( 'Received: ', data );
                    if ( data.message && data.messageType == 'ERROR' ) {
                        // this.$state.go( 'error', { "data": data.message } );
                    }
                    this.instructionData = data;
                    if (this.instructionData.instructionData.length > 1) {
                        this.currentIndex = -1;
                    } else {
                        this.currentIndex = 0;
                    }
                    this.domain.orderQty = this.domain.currentOperationInfo.woOperationStepRecord.workOrderQty;
                    this.domain.setSfeInstructionData( data );
                    this.setSpecificInstructions();
                    this.getSavedElementsInstData();
                    this.loadSnTransHist(null).then( () => {
                        this.dataCaptureIndex = this.domain.snTransHistSnList.length - 1;
                    });
                } );
            this.setInstructionHeader();
        } else {
            this.instructionData = { "instructionData": [] };
            this.setSpecificInstructions();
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
            this.memoText = this.removeDeleteButtonFromSpecInst(this.memoText);
            div.innerHTML = this.memoText;
            if (document.getElementById('opInstDiv')) {
                document.getElementById('opInstDiv').innerHTML = "";
                //$("#opInstDiv").html("");
                document.getElementById('opInstDiv').appendChild(div);
            }
            this.customDataCaptureInstView = this.instructionData.instructionData[this.currentIndex] ? this.instructionData.instructionData[this.currentIndex].customElementsData : [];
            this.populateInstPkToCustomElement(this.customDataCaptureInstView, this.instructionData.instructionData[this.currentIndex]);
            let timeLapseElement = this.customDataCaptureInstView.find(element => element.elementType === 'timeLapseEvent');
            this.setTimeLapseRowsInfo(timeLapseElement, "specificInstructions", this.customDataCaptureInstView.indexOf(timeLapseElement), this.instructionData.instructionData[this.currentIndex] ? this.instructionData.instructionData[this.currentIndex].snSpecInstructionsPk : null);
            this.customRecordDetail = this.instructionData.instructionData[this.currentIndex] ? this.instructionData.instructionData[this.currentIndex].customRecordDetail : null;

            // Set ModuleFk and ModuleRev
            if (this.customRecordDetail) {
                this.setHasCustomElementData(this.customRecordDetail.moduleFk, this.customRecordDetail.moduleRev, this.customRecordDetail.moduleName);
            } else {
                this.setHasCustomElementData(0, 0, "SNS"); // No custom Element
            }

            this.domain.sfeInstEnableCustomDataCapture = this.customDataCaptureInstView.length > 0;
            //this.buildCustomDataElements();
        } else {
            $("#panelTest").css("height", maxHeight);
            $("#ShopFloorSplitter").css("height", maxHeight);
            // $("#instructionsMemo").css("height", 735);
            this.memoHeight = 735;
            this.domain.sfeInstEnableCustomDataCapture = false;
            // $("#instructionsMemoContainer").dxHtmlEditor({ "height": 735 });
        }
    }

    buildCustomDataElements() {
        this.setSpecificInstructions();
        this.allAttachmentBarSettings = [];
        let isStepAlreadyReversedFromComplete = this.getIsStepAlreadyReversedFromComplete(null);
        this.recordIsViewOnly = this.domain.currentOperationInfo.isOperationReadOnly || this.domain.readonlyOpSteps  || this.domain.readonlyGroupOpStep
            || (this.domain.currentSelectedBatch && (this.domain.currentSelectedBatch.status == 'C' || this.domain.batchLockedByOther)) || this.domain.sfeViewOnly
            || (this.domain.stepsToDisable && this.domain.currentOperationInfo.woOperationStepRecord && this.domain.stepsToDisable.includes(this.domain.currentOperationInfo.woOperationStepRecord.stepSn))
            || !this.doesUserHaveSkill();
        this.initializeCustomInstDataMeasurementVariables();
        if (this.customDataCaptureInstView != null) {
            this.customDataCaptureInstView.forEach(element => {
                element.drawRedBackGround = false;
                element.embeddedHtml = true;
                element.id = element.elementId;
                element.isRequired = (element.isRequired === "T" || element.isRequired == true) ? true : false;
                element.mruCapable = element.mruCapable === "T" ? true : false;
                if (element.elementType === 'input' || element.elementType === 'number' || element.elementType === 'spcDataEntry') {
                    element.isMachineCapable = element.machineCapable == 'T';
                    element.disableMachineEvent = this.isMachineDisabled;
                    element.machineEventName = 'machine';
                    element.acceptPolingValueEventName = 'acceptPolingValueForMachineFunction';
                }
                if (this.domain.sfeViewOnly || (this.recordIsViewOnly && !isStepAlreadyReversedFromComplete) || this.objectIsEmpty(this.domain.currentSelectedBatch) || !this.domain.currentSelectedBatch.batchNumber || this.domain.currentSelectedBatch.status == 'C' || this.domain.readonlyOpSteps  || this.domain.readonlyGroupOpStep) {
                    element.isReadOnly = true;
                } else {
                    element.isReadOnly = false;
                }
                element.isViewOnlyUser = this.domain.sfeViewOnly || (this.recordIsViewOnly && !isStepAlreadyReversedFromComplete);
                element.isVisible = true;
                element.canDelete = false;
                if (this.domain.selectedWorkOrderData.orderQty == 1) {
                    element.ngClickEventName = 'preventPriorCheckOnCustomElement';
                }
                element.startStampClickEventName = 'stampClickEvent';
                element.stopStampClickEventName = 'stopStampEvent';
                element.ngChangeEventName = 'customeElementDataInstUpdated';
                element.dataSourceName = 'customElementInstData';
                if (element.elementType == 'timeControlled') {
                    element.startDateFieldChangeEventName = 'stampClickEvent';
                    element.stopDateFieldChangeEventName = 'stopStampEvent';
                }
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
                    this.customElementInstData[element.bindValue] = element.defaultSelectedOption;
                }
                if (element.maxLimitTc) {
                    element.minLimitTc = element.minLimitTc ? element.minLimitTc : 0;
                //this.customElementData[element.bindValue4] = element.maxLimitTc;
                }
                if (element.elementType === 'attachmentbarWithTextarea') {
                    element.attachmentSettings = this.getAttachmentSettings(true);
                    this.allAttachmentBarSettings.push(element.attachmentSettings);
                    element.attachmentSaveEvent = () => {
                        this.customeElementDataInstUpdated();
                        if (!this.customElementInstData[element.id]) {
                            this.customElementInstData[element.id] = "";
                        }
                    };
                }
                if (element.elementType === 'spcDataEntry') {
                    this.customElementInstData[element.bindValue] = true;
                    element.startSessionEventName = 'startSessionEvent';
                    element.viewPastResultsEventName = 'viewPastResultsEvent';
                    if (element.method == '%') {
                        element.methodDesc = this.vari[0].PERCENTAGE;
                    } else {
                        element.methodDesc = this.vari[0].FIXED_SIZE;
                    }
                    let sampleSize = element.sampleSize > 1 ? element.sampleSize : 1;
                    if (element.method === '%') {
                        element.sampleQty = Math.ceil((this.domain.selectedWorkOrderData.orderQty * 100) / sampleSize);
                        this.setSpcDataEntrySampleQtyForPercentage(element);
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
                if (element.elementType === 'number') {
                    element.ngBlurEvent = this.numberToleranceValidation;
                }
                if (element.elementType === 'timeLapseEvent') {
                    this.getMinStepSn().then(minStepSn => {
                        var dataFetchParams = {
                            "businessUnit":   this.userData.businessUnit,
                            "gOperationPk":   this.domain.currentOperationInfo.woOperationStepRecord.goperationPk,
                            "gUiElementPk":   element.guiElementsPk,
                            "opCodeRevision": this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
                            "workOrder":      this.domain.selectedWorkOrderData.workOrder,
                            "snsn":           minStepSn,
                            "screenName":     "specificInstructions",
                            "modulePk":       element.snSpecInstructionsPk
                        };
                        this.instructionService.getTimeLapseInfoGridData(dataFetchParams).then(data => {
                            // if (data.message) {
                            //     this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                            //     angular.element('#sfeInstWarningMess').modal('show');
                            // } else {
                            //     var endTime = this.customElementInstData[element.bindValue];
                            //     element.dateTimeRow = data.dateTimeRow;
                            //     if (data.completionDate) {
                            //         element.dateTimeRow.completionDate = this.frmtDateToDate(data.completionDate);
                            //     }
                            //     this.setTimeLapseAttributeValuesToGridRows(data.gridRows, data.attribute);
                            //     if (endTime) {
                            //         this.setTimeLapseGridDuration(data.gridRows, endTime, this.frmtDateToDate(data.completionDate));
                            //     }
                            //     //element.infoGridData = data.gridRows || [];
                            //     this.timeLapseInfoGridDataCollection[element.elementId] = data.gridRows || [];
                            // }

                            if (data.message) {
                                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                                angular.element('#sfeInstWarningMess').modal('show');
                            } else {
                                if (data.timeLapseOperationDataList && data.timeLapseOperationDataList.length > 0) {
                                    this.domain.timeLapseOperationBatchData = data;
                                    this.domain.isTimeLapseElementInStep = true;
                                    this.domain.timeLapseElementIndex = this.customDataCaptureInstView.indexOf(element);
                                    this.domain.timeLapseBatchSelectGridData = data.timeLapseBatchSelectList;
                                    this.setStatusTimeLapseBatchSelectList(data.timeLapseOperationDataList, data.timeLapseBatchSelectList);
                                    this.updateTimeLapseView();
                                }
                            }
                        });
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

                if (element.elementType == 'recordAsset' && element.assetInputType == 'undefined') {
                    this.buildRecordAssetElementForUndefinedInputType(element);
                } else if (element.elementType === 'recordAsset') {
                    let getAssetSpecParam = {
                        "GUiCustomRecordsPk": this.customRecordDetail.guiCustomRecordsPk,
                        "GUiElementsId":      element.elementId,
                        "screenName":         "specificInstructions",
                        "businessUnit":       this.userData.businessUnit
                    };
                    this.dataService.getGUiAssetSpecData(getAssetSpecParam).then(data => {
                        if (data.data.message) {
                            let message = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                            this.domain.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            this.groupNoToAssetVal = [];
                            this.groupToRequiredAssetValMap = {};
                            if (data.data.assetSpecData && data.data.assetSpecData.length > 0) {
                                this.domain.recordAssetGroupsGridData = data.data.assetSpecData;
                            } else {
                                this.domain.recordAssetGroupsGridData = element.recordAssetGroupsGrid ? element.recordAssetGroupsGrid : [];
                            }
                            let subElements = [];
                            if (this.domain.recordAssetGroupsGridData && this.domain.recordAssetGroupsGridData.length > 0) {
                                let groupNames = [];
                                let groupsToShow = [];
                                this.domain.recordAssetGroupsGridData.forEach(record => {
                                    if (!groupNames.includes(record.groupName)) {
                                        this.groupToRequiredAssetValMap[record.groupNo] = [];
                                        this.groupToRequiredAssetValMap[record.groupNo].push(record.assetValue);
                                        groupNames.push(record.groupName);
                                        groupsToShow.push(record);
                                    } else {
                                        if (this.isNullOrUndefined(this.groupToRequiredAssetValMap[record.groupNo])) {
                                            this.groupToRequiredAssetValMap[record.groupNo] = [];
                                        }
                                        this.groupToRequiredAssetValMap[record.groupNo].push(record.assetValue);
                                    }
                                });
                                for (let j = 0; j < groupsToShow.length; j++) {
                                    let elem = angular.copy(element);
                                    elem.required = groupsToShow[j].isRequired == 'T' ? true : false;
                                    element.isRequired = element.isRequired || elem.required;
                                    elem.drawRedBorder = elem.required;
                                    let label;
                                    if (element.assetInputType == 'assetNumber') {
                                        label = this.vari[0].RECORD_ASSET_NUMBER_WHEN_USED;
                                    } else if (element.assetInputType == 'assetFamily') {
                                        label = this.vari[0].RECORD_ASSET_FAMILY_WHEN_USED;
                                    }
                                    elem.label = label.replace('%1%', groupsToShow[j].groupName ?  groupsToShow[j].groupName : '');
                                    elem.id = element.id + "-" + j;
                                    elem.ngBlurEventName = 'assetNumberLostFocus';
                                    elem.ngfocusEventName = 'assetNumberGotFocus';
                                    elem.maxlength = 32;
                                    elem.hasValidInput = true;
                                    elem.labelOrig = elem.label;
                                    elem.groupNo = groupsToShow[j].groupNo;
                                    elem.bindValue = this.formKeyForRecordAssetDataSegment(element.elementId, groupsToShow[j].groupNo, element.assetInputType);
                                    subElements.push(elem);
                                }
                            } else {
                                let elem = angular.copy(element);
                                elem.required = element.required == 'T';
                                elem.label = '""';
                                subElements.push(element);
                            }
                            this.assignUILayoutDataSources(subElements);
                            element.subElements = subElements;
                        }
                    });
                    // element.ngBlurEventName = 'assetNumberLostFocus';
                    // element.ngfocusEventName = 'assetNumberGotFocus';
                    // element.maxlength = 32;
                    // element.hasValidInput = true;
                    // element.labelOrig = element.label;
                    // let label = "";
                    // let spec = '';
                    // if (element.assetInputType === "assetNumber" ) {
                    //     element.assetNumber = element.assetNumber || element.elementSpecInputValue || '';
                    //     label = this.vari[0].RECORD_ASSET_NUMBER_WHEN_USED.replace('%1%', element.assetNumber || '');
                    //     spec = '-an-' + element.assetNumber;
                    // } else if (element.assetInputType === 'assetFamily') {
                    //     element.assetFamily = element.assetFamily || element.elementSpecInputValue || '';
                    //     label = this.vari[0].RECORD_ASSET_FAMILY_WHEN_USED.replace('%1%', element.assetFamily || '');
                    //     spec = '-af-' + element.assetFamily;
                    // } else {
                    //     label = '""';
                    // }
                    // element.label = label;
                    // if (!isNaN(element.id)) {
                    //     element.id = element.id + spec;
                    // }
                }
            });
            //this.assignUILayoutDataSources(this.customDataCaptureInstView);
            let self = this;
            let fillElements = document.getElementById('opInstDiv').getElementsByClassName("customElement");
            this.elementIdToCustomInstElemMap = {};
            for (var n = 0; n < fillElements.length; n++) {
                if (fillElements[n].id != 0) {
                    this.elementIdToCustomInstElemMap[fillElements[n].id] = this.customDataCaptureInstView.filter(elem => elem.elementId == fillElements[n].id);
                    let html = angular.element(`<span ng-repeat="element in vm.elementIdToCustomInstElemMap['${fillElements[n].id}']">
                    <button class="btn btn-primary" ng-if="element.toleranceValidation == 'P'" ng-click="vm.getDataSegmentSupOverrideList(element, true)">{{vm.vari[0].VIEW_OVERRIDE}}</button><br>
                    <tipqaui element="element" lang="vm.vari[0]"></tipqaui>${this.extraElementArguments()}</span>`);
                    let element = document.getElementById(fillElements[n].id);
                    element = angular.element(element);
                    element.append(html);
                    html = self.$compile(html)(self.$scope);
                }
            }
            //this.domain.customElementsUpdated = false;
            this.assignUILayoutDataSources(this.customDataCaptureInstView);

            //Syncing subelements datasource to element dataSource for recordAsset
            let recordAssetElements = this.customDataCaptureInstView.filter(element => element.elementType == "recordAsset");
            if (recordAssetElements && recordAssetElements.length > 0) {
                recordAssetElements.forEach(element => {
                    if (element.subElements && element.subElements.length > 0) {
                        element.subElements.forEach(subElement => {
                            subElement.dataSource = element.dataSource;
                        });
                    }
                });
            }
        }
    }

    setElementReadOnly(element) {
        let isStepAlreadyReversedFromComplete = this.getIsStepAlreadyReversedFromComplete(null);
        element.isReadOnly = this.domain.sfeViewOnly || (this.recordIsViewOnly && !isStepAlreadyReversedFromComplete) || this.objectIsEmpty(this.domain.currentSelectedBatch) || !this.domain.currentSelectedBatch.batchNumber || this.domain.currentSelectedBatch.status == 'C' || this.domain.batchLockedByOther;
        if (element.elementType === "recordAsset") {
            if (element.subElements && element.subElements.length > 0) {
                element.subElements.forEach(subElement => {
                    subElement.isReadOnly = element.isReadOnly;
                });
            }
        }
    }

    updateTimeLapseView() {
        if (this.domain.copyOfSelectedTimeLapseBatchRec) {
            this.domain.currentSelectedTimeLapseBatchRecord = angular.copy(this.domain.copyOfSelectedTimeLapseBatchRec);
            this.domain.copyOfSelectedTimeLapseBatchRec = null;
        }
        let tempTimeLapseBatchData = null;
        if (this.domain.currentSelectedBatch && this.domain.currentSelectedBatch.batchNumber) {
            tempTimeLapseBatchData = this.domain.timeLapseOperationBatchData.timeLapseOperationDataList.find(x => x.batchNumber === this.domain.currentSelectedBatch.batchNumber);
        }
        if (!tempTimeLapseBatchData) {
            tempTimeLapseBatchData = this.domain.timeLapseOperationBatchData.timeLapseOperationDataList[0];
        }
        this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow = tempTimeLapseBatchData.dateTimeRow;
        if (tempTimeLapseBatchData.completionDate) {
            this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.completionDate = this.frmtDateToDate(tempTimeLapseBatchData.completionDate);
        }
        if (this.domain.currentSelectedTimeLapseBatchRecord) {
            this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.opCollectionBatchNumber = this.domain.currentSelectedTimeLapseBatchRecord.batchNumber;
            this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.completionDate = this.frmtDateToDate(this.domain.currentSelectedTimeLapseBatchRecord.startDateTime);
            this.domain.currentSelectedBatch.quantity = this.domain.currentSelectedTimeLapseBatchRecord.quantity;
            this.domain.currentSelectedTimeLapseBatchRecord = null;
        }
        this.setTimeLapseAttributeValuesToGridRows(tempTimeLapseBatchData.gridRows, this.domain.timeLapseOperationBatchData.attribute);
        this.timeLapseInfoGridDataCollection[this.customDataCaptureInstView[this.domain.timeLapseElementIndex].elementId] = [];

        //if same operation code and same time lapse segment combination being used in multiple instructions, then there will be multiple
        //opTimeLapseData record which needs to be filtered out
        if (tempTimeLapseBatchData.gridRows) {
            let timeLapseGridRow = tempTimeLapseBatchData.gridRows.find(record => record.stepOrder == this.domain.currentOperationInfo.woOperationStepRecord.stepOrder
                && record.subStepOrder == this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub
                && (this.isNullOrEmpty(record.batchNumber) || record.batchNumber == this.domain.currentSelectedBatch.batchNumber));
            if (!this.objectIsEmpty(timeLapseGridRow)) {
                this.timeLapseInfoGridDataCollection[this.customDataCaptureInstView[this.domain.timeLapseElementIndex].elementId].push(timeLapseGridRow);
            }
        }
        //After rendering time lapse element, need to populate fields with already saved data value
        if (this.domain.customElementsInstDataFromDb && this.domain.currentSelectedBatch
            && this.domain.currentSelectedBatch.batchNumber && this.customElementInstData) {
            let timeLapseDataSavedValue = this.domain.customElementsInstDataFromDb.find(item => item.elementId == this.customDataCaptureInstView[this.domain.timeLapseElementIndex].elementId && item.batchNumber == this.domain.currentSelectedBatch.batchNumber);
            if (timeLapseDataSavedValue) {
                this.populateTimeLapseSegmentFieldsWithSavedValue(timeLapseDataSavedValue, this.customDataCaptureInstView[this.domain.timeLapseElementIndex], this.customElementInstData);
            }
        }
    }

    timeLapseSerializedBatchSelectPromptClickOk() {
        if (this.domain.isBatchSelectForWarning) {
            this.domain.isBatchSelectForWarning = false;
            if (this.domain.currentSelectedTimeLapseBatchRecords && this.domain.currentSelectedTimeLapseBatchRecords.length > 0) {
                let selectedIndex = this.timeLapseWarningResponseData.timeLapseEventsData[0].timeLapseOperationDataList.findIndex(row => row.batchNumber === this.domain.currentSelectedTimeLapseBatchRecords[0].batchNumber);
                if (selectedIndex > -1) {
                    this.currentTimeLapseWarneBatchIndex = selectedIndex;
                    this.initiateTimeLapseWarning();
                }
            }
        } else {
            this.domain.isBatchRecordEdited = true;
            this.lockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk);
            this.domain.currentSelectedBatch.quantity = this.domain.currentSelectedTimeLapseBatchRecords.length;
            this.domain.batchToSerialNumsMap[this.domain.currentSelectedBatch.batchNumber] = [];
            let serialNumberList = this.domain.currentSelectedTimeLapseBatchRecords.map(row => row.serialNumber);
            this.formBatchToSerialNumsRelation(serialNumberList);
            this.setCurrentBatchSerialNumbers();
            this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.opCollectionBatchNumber = this.domain.currentSelectedTimeLapseBatchRecords[0].batchNumber;
            this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.completionDate = this.frmtDateToDate(this.domain.currentSelectedTimeLapseBatchRecords[0].startDateTime);
            this.domain.currentSelectedTimeLapseBatchRecords = [];
            angular.element('#timeLapseSerializedBatchSelectPrompt').modal('hide');
        }
    }

    sortCustomDataByDisplayOrder(gridData) {
        var i = 0;
        if (gridData && gridData.length > 0) {
            gridData.sort((a, b)=>{
                if (a.displayOrder < b.displayOrder) {
                    return -1;
                }
                if (a.displayOrder > b.displayOrder) {
                    return 1;
                }
                return 0;
            });
        }
        return gridData;
    }

    extraElementArguments() {
        let string = `
        <div class="row" style="margin-bottom: 10px;" ng-show="element.elementType === 'customDataCalculation'" >
            <div class='col-sm-3 text-left'>
                <label>{{vm.vari[0].CUSTOM_DATA_CALCULATION}}</label>
            </div>
            <div class="col-sm-3">
                <label ng-focus="vm.helpModalListener(vm.vari[0].CHARACTERISTIC_DESCRIPTION, 'Description', 'Description_1')" ng-mouseleave="vm.cleanHelpTimer(vm.timer)">{{vm.vari[0].CHARACTERISTIC_DESCRIPTION}}</label>
                <div class="row">
                    <div class="col-sm-12">
                        <input type="text" class="form-control" readonly ng-model="element.label"  name="none" autocomplete="off"/>
                    </div>
                </div>
            </div>
            <div class = "col-sm-3">
                <button class="btn btn-md btn-sm btn-primary" ng-hide = "!vm.hideAcceptForMachine(element) || element.elementType != 'customDataCalculation'" ng-disabled="vm.isMachineDisabled(element)" ng-click="vm.machine(element)"> {{ vm.vari[0].MACHINE }}</button>
                <button class="btn btn-md btn-sm btn-primary" ng-hide = "vm.hideAcceptForMachine(element)" ng-click="vm.acceptPolingValueForMachineFunction(element)"> {{ vm.vari[0].ACCEPT }}</button>
            </div>
            <div class="col-sm-3">
                <button class="btn" ng-attr-title="{{vm.vari[0].BEGINNING}}" ng-disabled="vm.disableBackCustom(element)" ng-click="vm.goFirstCustom(element)">
                    <i class="glyphicon glyphicon-step-backward noMargin"></i>
                </button>
                <button class="btn" ng-attr-title="{{vm.vari[0].BACK}}" ng-disabled="vm.disableBackCustom(element)" ng-click="vm.goBackCustom(element)">
                    <i class="glyphicon glyphicon-backward noMargin"></i>
                </button>
                <button class="btn" ng-attr-title="{{vm.vari[0].FORWARD}}" ng-disabled="vm.disableForwardCustom(element)" ng-click="vm.goForwardCustom(element)">
                    <i class="glyphicon glyphicon-forward noMargin"></i>
                </button>
                <button class="btn" ng-attr-title="{{vm.vari[0].END}}" ng-disabled="vm.disableForwardCustom(element)" ng-click="vm.goLastCustom(element)">
                    <i class="glyphicon glyphicon-step-forward noMargin"></i>
                </button>
                <button class="btn" title="Save" ng-disabled="!vm.editCustomDataRow[element.id] ||vm.objectIsEmpty(vm.domain.currentSelectedBatch)" ng-click="vm.saveCustomDataChanges(element)"><i class="glyphicon glyphicon-ok noMargin"></i></button>
                <button class="btn" title="Cancel" ng-disabled="!vm.editCustomDataRow[element.id] ||vm.objectIsEmpty(vm.domain.currentSelectedBatch)" ng-click="vm.cancelCustomDataChanges(element)"><i class="glyphicon glyphicon-remove noMargin"></i></button>
                <!-- <button type="button" class="btn btn-primary center-block" ng-attr-title="{{vm.vari[0].OK }}" ng-click = "vm.customModalClickOk()"><div class="fixed-length" style="width: 60px;">{{ vm.vari[0].OK }}</div></button> -->
            </div>
        </div>
        <div class="row margin-btn-rows" ng-show="element.elementType === 'customDataCalculation'" >
            <div class='col-xs-12 margin-btn-rows' style="height: 400px">
                    <tipgrid gridcontainer="vm.customDataCalcGridContainer + element.id"
                    gridconfig="vm.customDataCalcGridConfig"
                    results="vm.customDataCalcGridData[element.id]"
                    lang= "vm.vari[0]"
                    pagescope= "vm"></tipgrid>
            </div>
        </div>
        <div class="margin-btn-rows" style="margin:5px;" ng-if="element.elementType === 'timeLapseEvent'">
            <div class="row">
                <div class="col-sm-9">
                    <h3><strong>{{vm.vari[0].TIME_LAPSE_EVENT}}</strong></h3>
                </div>
                <div class="col-sm-3">
                    <div class="row">
                        <label>{{vm.vari[0].BATCH_NUMBER}}</label>
                    </div>
                    <div class="row">
                        <input class="col-sm-12" type="text" ng-readonly="true" ng-model="element.dateTimeRow.opCollectionBatchNumber" ng-click="vm.element.ngClickEvent()"/>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-sm-3">
                    <label ng-focus="vm.helpModalListener(vm.vari[0].OPERATION_CODE, 'Operation_Code', 'Operation_Code_1')" ng-mouseleave="vm.cleanHelpTimer(vm.timer)">{{vm.vari[0].OPERATION_CODE}}</label>
                </div>
                <div class="col-sm-2" style="padding: 0px">
                    <div class="col-sm-6">
                        <label ng-focus="vm.helpModalListener(vm.vari[0].STEP_ORDER, 'Step_Order_Sub_Step_Order', 'Step_Order_Sub_Step_Order_1')" ng-mouseleave="vm.cleanHelpTimer(vm.timer)">{{vm.vari[0].STEP_ORDER}}</label>
                    </div>
                    <div class="col-sm-6">
                        <label>{{vm.vari[0].SUB_DASH_STEP_ORDER}}</label>
                    </div>
                </div>
                <div class="col-sm-3">
                    <label>{{vm.vari[0].SEGMENT_NAME}}</label>
                </div>
                <div class="col-sm-4">
                    <label>{{vm.vari[0].COMPLETION_DATE_TIME}}</label>
                </div>
            </div>
            <div class="row">
                <div class="col-sm-3">
                    <input class="col-sm-12" type="text" ng-readonly="true" ng-model="element.dateTimeRow.operationCode" ng-click="vm.element.ngClickEvent()"/>
                </div>
                <div class="col-sm-2" style="padding: 0px">
                    <div class="col-sm-6">
                        <input class="col-sm-12" type="text" ng-readonly="true" ng-model="element.dateTimeRow.stepOrder" ng-click="vm.element.ngClickEvent()"/>
                    </div>
                    <div class="col-sm-6">
                        <input class="col-sm-12" type="text" ng-readonly="true" ng-model="element.dateTimeRow.subStepOrder" ng-click="vm.element.ngClickEvent()"/>
                    </div>
                </div>
                <div class="col-sm-3">
                    <input class="col-sm-12" type="text" ng-readonly="true" ng-model="element.dateTimeRow.segmentName" ng-click="vm.element.ngClickEvent()"/>
                </div>
                <div class="col-sm-4">
                    <input class="col-sm-12" type="datetime-local" placeholder="dd/mm/yy hh:mm:ss AM/PM" ng-readonly="true" ng-model="element.dateTimeRow.completionDate" ng-click="vm.element.ngClickEvent()"/>
                </div>
            </div>
            <hr class="sqm-hr">
            <div class="row">
                <div class="col-sm-8">
                    <div class="row">
                        <div class="col-sm-12">
                            <label ng-mouseenter="vm.openHelpInfo('End_Time', vm)" ng-mouseleave="vm.cleanHelpTimer(vm.timer)">{{vm.vari[0].END_TIME}}</label>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-sm-6">
                            <input class="col-sm-12" type="datetime-local" placeholder="dd/mm/yy hh:mm:ss AM/PM" ng-readonly="!element.dateTimeRow.completionDate" ng-model="vm.customElementInstData[element.id]" ng-click="vm.element.ngClickEvent()"/>
                        </div>
                        <div class="col-sm-1">
                            <button class="btn btn-default btn-sm" ng-if="!vm.customElementInstData[element.id]" ng-disabled="vm.isTimeLapseEndTimeStampDisabled() || !element.dateTimeRow.completionDate" ng-click="element.startStampClickEvent(element)">
                                {{vm.vari[0].STAMP}}
                            </button>
                            <button class="btn btn-default btn-sm" ng-if="vm.customElementInstData[element.id]" ng-disabled="vm.isTimeLapseEndTimeStampDisabled()" ng-click="element.startStampClickEvent(element)">
                                {{vm.vari[0].UN_STAMP}}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row" style="padding-top: 5px;">
                <div class='col-xs-12 col-sm-12 margin-btn-rows'>
                    <!--+ element.id-->
                    <tipgrid 
                        gridcontainer="vm.sfeTimeLapseInfoGridContainer + element.id"
                        gridconfig="vm.timeLapseInfoGridConfig"
                        results="vm.timeLapseInfoGridDataCollection[element.id]" 
                        gridcanedit="false"
                        stategenericname="vm.sfeTimeLapseInfoGridGenericName" 
                        lang="vm.vari[0]" 
                        pagescope="vm">
                    </tipgrid>
                </div>
            </div>
        </div>`;
        return string;
    }

    getTimeLapseInfoGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.instructionService.getTimeLapseInfoGridColumns(this.vari[0]);
        gridConfig.sorting = {
            "mode": "none"
        };
        gridConfig.headerFilter =  {
            "visible":     false,
            "allowSearch": false
        };
        gridConfig.filterRow = {
            "visible": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.height = 150;
        return gridConfig;
    }

    startStampClickEvent(element) {
        if (this.priorStepIncompleteForSingleQtyWO()) {
            this.priorStepOrdersIncomplete();
            return;
        } else if (element.elementType == 'datetimewithstamp') {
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

                this.startOperationIfNotStarted();
                if (this.checkForOvenAutoclave(element)) {
                    this.initiateInventoryGrid(element, true);
                }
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
        this.customeElementDataInstUpdated();
    }

    stopStampClickEvent(element) {
        //stamp click on stop
        if (this.priorStepIncompleteForSingleQtyWO()) {
            this.priorStepOrdersIncomplete();
            return;
        } else if (!element.dataSource[element.bindValue3]) {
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
        this.customeElementDataInstUpdated();
    }

    customeElementDataInstUpdated() {
        const isNewBatchRecord = this.isNullOrEmpty(lodash.get(this, "domain.currentSelectedBatch.sfeBatchRecordsPk", 0));
        if (!isNewBatchRecord && (this.domain.lockedBatchPk != this.domain.currentSelectedBatch.sfeBatchRecordsPk || this.domain.batchLockedByOther)) {
            this.lockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk).then(data => {
                if (this.domain.lockedBatchPk == this.domain.currentSelectedBatch.sfeBatchRecordsPk && !this.domain.batchLockedByOther) {
                    this.domain.customElementsUpdated = true;
                    this.isCustomElementEdited = true;
                }
            });
        } else {
            this.domain.customElementsUpdated = true;
            this.isCustomElementEdited = true;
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
            this.description = this.domain.currentOperationInfo.woOperationStepRecord.stepOrderDesc;
            this.stepCode = this.domain.currentOperationInfo.woOperationStepRecord.stepOrder;
            this.subStepCode = this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub;
            this.mfgComplete = this.domain.currentOperationInfo.woOperationStepRecord.qtyMfg;
            this.acceptedQty = this.domain.currentOperationInfo.woOperationStepRecord.qtyAccepted;
            this.ncrQty = this.domain.currentOperationInfo.woOperationStepRecord.qtyNcr;
            this.domain.scrapQty = this.domain.currentOperationInfo.woOperationStepRecord.qtyScrap;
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
        return this.domain.sfeViewOnly || this.objectIsEmpty(this.domain.currentSelectedBatch) || (!this.domain.customElementsUpdated
            && !this.domain.isBatchRecordEdited) || this.domain.currentSelectedBatch.status == 'C' || this.domain.batchLockedByOther
            || !this.doesUserHaveSkill();
    }

    disableInstDataCollectionNavigation() {
        return this.domain.customElementsUpdated || this.domain.isBatchRecordEdited;
    }

    saveInstCustomElementsData() {
        saveAttachmentBars(this.allAttachmentBarSettings).then(() => {
            let dataToSaveOperationLevel = this.createCustomElementDataDto();
            this.customElementInstSaveData = dataToSaveOperationLevel;
            this.validateCustomElementsInstData(dataToSaveOperationLevel);
        });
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

        if (this.editedCustomDataCalcId != null && this.editCustomDataRow[this.editedCustomDataCalcId]) {
            let customCalcElement = this.customDataCaptureInstView.find(x => x.id == this.editedCustomDataCalcId);
            this.saveCustomDataChanges(customCalcElement);
            return;
        }

        failed = failed || !this.doBatchValidation();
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
                batchRecordsDTO.serialNumbersAssociatedToBatch = this.domain.batchToSerialNumsMap[this.domain.currentSelectedBatch.batchNumber];
                batchRecordsDTO.isNewBatch = this.domain.isNewBatch;
                this.domain.currentSelectedBatch.snsn = minStepSn;
                batchRecordsDTO.batchReocord = this.domain.currentSelectedBatch;
                if (this.domain.isTimeLapseElementInStep)  {
                    batchRecordsDTO.operationTimeLapseDataPk = this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.operationTimeLapseDataPk;
                    batchRecordsDTO.opCollectionBatchNumber = this.customDataCaptureInstView[this.domain.timeLapseElementIndex].dateTimeRow.opCollectionBatchNumber;
                }
                let params = {
                    "customElementsData":    dataToSave,
                    "moduleSn":              minStepSn,
                    "loginId":               this.userData.loginId,
                    "workOrder":             this.domain.selectedWorkOrderData.workOrder,
                    "operationCode":         this.domain.currentOperationInfo.woOperationStepRecord.operationCode,
                    "stepOrder":             this.domain.currentOperationInfo.woOperationStepRecord.stepOrder,
                    "businessUnit":          this.userData.businessUnit,
                    "moduleFk":              this.domain.currentOperationInfo.operation.goperationPk,
                    "moduleRev":             this.domain.currentOperationInfo.woOperationStepRecord.opcodeRevision,
                    "customDataEdited":      this.isCustomElementEdited || this.customCalcNeedToBeSaved || this.domain.customElementsUpdated,
                    "screenName":            "specificInstructions",
                    "workOrderSerializable": this.domain.workOrderSerializable,
                    "batchRecordDTO":        batchRecordsDTO
                };
                this.instructionService.saveCustomElementDataForSn(params).then(data => {
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element('#sfeInstWarningMess').modal('show');
                    } else {
                        //this.startOperationIfNotStarted();
                        // this.initSaveMaterialAllocationCustomData(dataToSave, angular.copy(this.customElementMaterialAllocation), angular.copy(this.deletedMaterialAllocation));
                        //this.setSpecificInstructions();
                        //this.getSavedElementsInstData();
                        if (this.domain.isNewBatch) {
                            this.domain.currentSelectedBatchIndex = this.newBatchIndex;
                        }
                        this.isCustomElementEdited = false;
                        this.customCalcNeedToBeSaved = false;
                        this.domain.isBatchRecordEdited = false;
                        this.unlockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk);
                        this.domain.batchInfoFetchedAfterSaving = false;
                        this.getSavedElementsInstData();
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
                if (key1.includes('ev2') && (!this.customElementInstData[key1.replace('ev2', '')] && this.customElementInstData[key1.replace('ev2', '')] != 0)) {
                    let newKey = key1.replace('ev2', '');
                    this.customElementInstData[newKey] = "";
                }
                if (key1.includes('ev3') && (!this.customElementInstData[key1.replace('ev3', '')] && this.customElementInstData[key1.replace('ev3', '')] != 0)) {
                    let newKey = key1.replace('ev3', '');
                    this.customElementInstData[newKey] = "";
                }
                if (key1.includes('oven') && (!this.customElementInstData[key1.replace('oven', '')] && this.customElementInstData[key1.replace('oven', '')] != 0)) {
                    let newKey = key1.replace('oven', '');
                    this.customElementInstData[newKey] = "";
                }
            }
            for (let key in this.customElementInstData) {
                if (!key.includes('ev2') && !key.includes('ev3') && !key.includes('oven')) {
                    let data = {};
                    let fullKey = null;
                    if (key.indexOf("groupNo") !== -1) {
                        //recordAsset element, custom key
                        fullKey = JSON.parse(key);
                        data.elementId = fullKey.elementId;
                    } else {
                        data.elementId = key;
                    }
                    let element = this.customDataCaptureInstView.find(o => o.elementId == data.elementId);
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
                        case 'recordAsset': {
                            if (element.assetInputType == 'undefined') {
                                data.textValue = this.customElementInstData[key];
                                break;
                            }
                            if (!this.isNullOrEmpty(fullKey)) {
                                let recordAssetCustData = {
                                    "groupNo":    fullKey.groupNo,
                                    "assetValue": this.customElementInstData[key]
                                };
                                // this.groupNoToAssetVal.push(recordAssetCustData);
                                let alreadyAddedToCustomDto = customElementDataDTO.filter(record => record.elementId == fullKey.elementId);
                                if (!alreadyAddedToCustomDto || alreadyAddedToCustomDto.length == 0) {
                                    data.screenName = "specificInstructions";
                                    data.recordAssetData = [];
                                    data.recordAssetData.push(recordAssetCustData);
                                    customElementDataDTO.push(data);
                                } else {
                                    let correspondingElem = customElementDataDTO.find(record => record.elementId == fullKey.elementId);
                                    if (correspondingElem) {
                                        correspondingElem.recordAssetData.push(recordAssetCustData);
                                    }
                                }
                            }
                            break;
                        }
                        default: {
                            break;
                        }
                    }
                    if (data) {
                        data.screenName = "specificInstructions";
                        let skipCustomDataDto =  (element.elementType == "recordAsset" && element.assetInputType != 'undefined');
                        if (!skipCustomDataDto) {
                            customElementDataDTO.push(data);
                        }
                    }
                }
            }
        }
        $log.info('customElementDataDTO', customElementDataDTO);
        return customElementDataDTO;
    }

    getSavedElementsInstData(snTransHistSn) {
        let promise1 = this.getWorkOrderSerialNumbers(null, this.domain.batchInfoFetchedAfterSaving);
        this.domain.batchInfoFetchedAfterSaving = false;
        Promise.all([ promise1 ]).then(data => {
            if (this.domain.workOrderSerializable) {
                this.domain.timeLapseSerializedBatchSelectGridConfig = this.getTimeLapseSerializedBatchSelectGridConfig();
            } else {
                this.domain.timeLapseNonSerializedBatchSelectGridConfig = this.getTimeLapseNonSerializedBatchSelectGridConfig();
            }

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
                    "businessUnit": this.domain.currentOperationInfo.woOperationStepRecord.businessUnit,
                    "stepSn":       this.domain.currentOperationInfo.woOperationStepRecord.stepSn
                };
                return this.instructionService.getMinStepSn(params).then(data => {
                    let message = data.message;
                    if (message) {
                        this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                        angular.element('#sfeInstWarningMess').modal('show');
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
                        if (data.assetCustomData && data.assetCustomData.length > 0) {
                            this.domain.recordAssetSavedData = data.assetCustomData;
                        }
                        this.domain.customElementsInstDataFromDb = data.customElementsData;
                        this.customElementInstData = {};
                        this.buildCustomDataElements();
                        this.updateInstView(data.customElementsData, snTransHistSn, this.domain.currentSelectedBatch);
                        //this.updateInstView(this.instructionData.instructionData[this.currentIndex].customElementsData);
                    }
                }
            });
        }
    }

    updateInstView(dataFromDb, snTransHistSn, batchRecord ) {
        let batchNumber = null;
        let isStepAlreadyReversedFromComplete = this.getIsStepAlreadyReversedFromComplete(null);
        if (!this.objectIsEmpty(batchRecord)) {
            batchNumber = batchRecord.batchNumber;
        }
        //this.customElementInstData = {};
        let customDataCaptureInstViewIndexsThatHaveData = new Set();
        if (dataFromDb && dataFromDb.length > 0) {
            for (let i = 0; i < dataFromDb.length; i++) {
                for (let j = 0; j < this.customDataCaptureInstView.length; j++) {
                    if (dataFromDb[i].elementId == this.customDataCaptureInstView[j].elementId && this.customDataCaptureInstView[j].dataCaptureLevel == 'O' && dataFromDb[i].batchNumber == batchNumber) { //Do this only for operation level elements
                        customDataCaptureInstViewIndexsThatHaveData.add(j);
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
                                } else {
                                    this.customDataCaptureInstView[j].showSpcDataEntryGrid = false;
                                    this.customDataCaptureInstView[j].spcDataEntryList = [];
                                }
                                break;
                            }
                            case 'number': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                this.customDataCaptureInstView[j].drawRedBackGround = !this.numberFieldToleranceValidate(this.customDataCaptureInstView[j], this.customElementInstData);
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
                                this.customDataCaptureInstView[j].drawRedBackGround = !this.timeControlledToleranceValidate(this.customDataCaptureInstView[j], this.customElementInstData);
                                break;
                            }
                            case 'timeLapseEvent': {
                                this.populateTimeLapseSegmentFieldsWithSavedValue(dataFromDb[i], this.customDataCaptureInstView[j], this.customElementInstData);
                                break;
                            }
                            case 'customDataCalculation': {
                                this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].numberValue;
                                this.customDataCalculationElements[this.elementIdtoCustomElement[dataFromDb[i].elementId]].gridGenerated = true;
                                break;
                            }
                            case 'recordAsset': {
                                if (this.customDataCaptureInstView[j].assetInputType == 'undefined') {
                                    this.customElementInstData[dataFromDb[i].elementId] = dataFromDb[i].textValue;
                                    break;
                                }
                                if (this.domain.recordAssetSavedData && this.domain.recordAssetSavedData.length > 0) {
                                    let recordAssetSavedData = this.domain.recordAssetSavedData.filter(record => record.snCustomDataPk == dataFromDb[i].snCustomDataPk);
                                    if (recordAssetSavedData) {
                                        recordAssetSavedData.forEach(row => {
                                            let key = this.formKeyForRecordAssetDataSegment(dataFromDb[i].elementId, row.groupNo);
                                            this.customElementInstData[key] = row.assetValue;
                                        });
                                    }
                                }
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

        this.customDataCaptureInstView.forEach((dataCapture, j) => {
            if (!customDataCaptureInstViewIndexsThatHaveData.has(j)) {
                this.clearCustomDataCaptureElementValues(dataCapture);
            }
        });

        this.assignUILayoutDataSources(this.customDataCaptureInstView);

        // if (this.customDataCaptureInstView.length > 0) {
        //     for (let i = 0; i < this.customDataCaptureInstView.length; i++) {
        //         if (this.customElementInstData[this.customDataCaptureInstView[i].id] == undefined && this.customDataCaptureInstView[i].elementType == "attachmentbarWithTextarea") {
        //             this.customDataCaptureInstView[i].attachmentSettings = this.getAttachmentSettings(true);
        //             this.customDataCaptureInstView[i].attachmentSaveEvent = () => {
        //                 this.customeElementDataInstUpdated();
        //                 if (!this.customElementInstData[this.customDataCaptureInstView[i].id]) {
        //                     this.customElementInstData[this.customDataCaptureInstView[i].id] = "";
        //                 }
        //             };
        //         }
        //     }
        // }

        //Syncing subelements datasource to element dataSource for recordAsset
        let recordAssetElements = this.customDataCaptureInstView.filter(element => element.elementType == "recordAsset");
        if (recordAssetElements && recordAssetElements.length > 0) {
            recordAssetElements.forEach(element => {
                if (element.subElements && element.subElements.length > 0) {
                    element.subElements.forEach(subElement => {
                        subElement.dataSource = element.dataSource;
                    });
                }
            });
        }

        if ((this.domain.currentOperationInfo.isOperationReadOnly && !isStepAlreadyReversedFromComplete) || !this.doesUserHaveSkill()) {
            super.setScreenViewOnly([ this.customDataCaptureInstView ]);
        }
        this.customDataCalcIndex = 0;
        this.customDataCalc(snTransHistSn);
    }

    clearCustomDataCaptureElementValues(customDataCaptureInst) {
        let elementId = customDataCaptureInst.elementId;
        switch (customDataCaptureInst.elementType) {
            case 'textarea':
            case 'attachmentbarWithTextarea': {
                customDataCaptureInst.memoTextOriginal = "";
                if (customDataCaptureInst.attachmentSettings) {
                    customDataCaptureInst.attachmentSettings.attachmentGrp = 0;
                }
                break;
            }
            case 'spcDataEntry': {
                customDataCaptureInst.memoTextOriginal = "";
                customDataCaptureInst.showSpcDataEntryGrid = false;
                customDataCaptureInst.spcDataEntryList = [];
                break;
            }
            case 'timeControlled': {
                // confused. What to clear? no data came for batch but element id
                break;
            }
            case 'timeLapseEvent': {
                this.populateTimeLapseSegmentFieldsWithSavedValue({ "elementId": elementId }, customDataCaptureInst, this.customElementInstData);
                break;
            }
            case 'customDataCalculation': {
                this.customDataCalculationElements[this.elementIdtoCustomElement[elementId]].gridGenerated = true;
                break;
            }
            default: {
                break;
            }
        }
    }

    allowPrevInstDataCapture () {
        return ( this.domain.snTransHistSnList && !this.domain.customElementsUpdated && this.dataCaptureIndex > 0 ) ? true : false;
    }

    allowNextInstDataCapture () {
        return ( this.domain.snTransHistSnList && !this.domain.customElementsUpdated && this.dataCaptureIndex < ( this.domain.snTransHistSnList.length - 1 ) ) ? true : false;
    }

    prevRecordInstDataCapture() {
        if (this.domain.snTransHistSnList && this.domain.snTransHistSnList.length > 1 && this.dataCaptureIndex > 0) {
            this.dataCaptureIndex--;
            this.setRecordInstDataCapture(this.domain.snTransHistSnList[this.dataCaptureIndex]);
        }
    }

    nextRecordInstDataCapture() {
        if (this.domain.snTransHistSnList && this.domain.snTransHistSnList.length > 1 && this.dataCaptureIndex < this.domain.snTransHistSnList.length - 1) {
            this.dataCaptureIndex++;
            this.setRecordInstDataCapture(this.domain.snTransHistSnList[this.dataCaptureIndex]);
        }
    }

    firstRecordInstDataCapture() {
        if (this.domain.snTransHistSnList && this.domain.snTransHistSnList.length > 1) {
            this.dataCaptureIndex = 0;
            this.setRecordInstDataCapture(this.domain.snTransHistSnList[this.dataCaptureIndex]);
        }
    }

    lastRecordInstDataCapture() {
        if (this.domain.snTransHistSnList && this.domain.snTransHistSnList.length > 1) {
            this.dataCaptureIndex = this.domain.snTransHistSnList.length - 1;
            this.setRecordInstDataCapture(this.domain.snTransHistSnList[this.dataCaptureIndex]);
        }
    }

    setRecordInstDataCapture(transHistSn) {
        saveAttachmentBars(this.allAttachmentBarSettings).then(() => {
            let isStepAlreadyReversedFromComplete = this.getIsStepAlreadyReversedFromComplete(null);
            let promise1 = this.loadCustomElements();
            let readOnlyLogic = ((this.domain.currentOperationInfo.isOperationReadOnly || this.domain.readonlyOpSteps || this.domain.readonlyGroupOpStep)
                && !isStepAlreadyReversedFromComplete) || !this.doesUserHaveSkill();
            this.recordIsViewOnly = (transHistSn == 0) ?  readOnlyLogic : true;
            this.pieceLevelElementsGridCanEdit = !this.recordIsViewOnly;
            Promise.all([ promise1 ]).then(data1 => {
                this.getSavedElementsInstData(transHistSn);
                this.loadUILayout();
            });
        });
    }

    cancelInstCustomElementsData() {
        cancelAttachmentBars(this.allAttachmentBarSettings).then(() => {
            this.unlockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk).then(data => {
                this.domain.customElementsUpdated = false;
                this.setSpecificInstructions();
                this.getSavedElementsInstData();
            });
        });
    }

    stampClickEvent(element, groupManagement, manualEntry) {
        if (this.priorStepIncompleteForSingleQtyWO()) {
            this.priorStepOrdersIncomplete();
            return;
        } else if (element.elementType == 'datetimewithstamp') {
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
                this.customElementInstData[element.id] = null;
                this.setTimeLapseGridDuration(this.timeLapseInfoGridDataCollection[element.elementId], this.customElementInstData[element.id], element.dateTimeRow.completionDate);
            }
        } else if (!manualEntry && (!element.dataSource[element.bindValue2] && element.elementType == "timeControlled") || (!element.dataSource[element.bindValue] && element.elementType == "datetime")) {
            //Stamp
            this.dataService.getCurrentDBTime().then(result => {
                if (element.elementType == "timeControlled") {
                    element.dataSource[element.bindValue2] = this.frmtDateToDate(result.data.currentDate, true);
                } else if ( element.elementType == "datetime") {
                    element.dataSource[element.bindValue] = this.frmtDateToDate(result.data.currentDate, true);
                }
            });
        } else {
            if (element.elementType == "timeControlled") {
                //won't clear if manually populated
                if (!manualEntry || !element.dataSource[element.bindValue2]) {
                    //Un-Stamp or manually removed
                    element.dataSource[element.bindValue2] = "";
                }
                this.updateTimeDurationFields(element);
            } else if (element.elementType == "datetime" &&
                        (!manualEntry || !element.dataSource[element.bindValue])) {
                //Un-Stamp or manually removed
                element.dataSource[element.bindValue] = "";
            }
        }
        this.customeElementDataInstUpdated();
    }

    stopStampEvent(element, manualEntry) {
        //stamp click on stop
        if (this.priorStepIncompleteForSingleQtyWO()) {
            this.priorStepOrdersIncomplete();
            return;
        } else if (!manualEntry && !element.dataSource[element.bindValue3]) {
            //Stamp
            this.dataService.getCurrentDBTime().then(result => {
                element.dataSource[element.bindValue3] = this.frmtDateToDate(result.data.currentDate, true);
                this.updateTimeDurationFields(element);
                // this.cureMaterialAllocationRecords(element);
            });
        } else {
            //won't clear if manually populated
            if (!manualEntry || !element.dataSource[element.bindValue3]) {
                //Un-Stamp or manually removed
                element.dataSource[element.bindValue3] = "";
            }
            this.updateTimeDurationFields(element);
        }
        this.customeElementDataInstUpdated();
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
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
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

    initializeCustomInstDataMeasurementVariables() {
        this.retrievalMethods = [
            {
                "Method": "Entry"
            },
            {
                "Method": "Formula"
            },
            {
                "Method": "Polling"
            },
            {
                "Method": "Static"
            },
            {
                "Method": "Text"
            }
        ];
        this.customDataCalculationElements = [];
        this.elementIdtoCustomElement = {};
        this.customDataCalcGridContainer = "sfeCustomDataCalcGridContainer";
        this.customDataCalcGridConfig = this.customDataInstCalcGridConfig(this);
        this.customDataCalcGridData = {};
        this.currentCustomGrid = {};
        this.currentSnCustomData = {};
        this.editCustomDataRow = {};
        this.numOfCustomRows = {};
    }

    customDataInstCalcGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getCustomDataCalcGridColumns(this.vari ? this.vari[0] : {});
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'true'
        };
        gridConfig['height'] = 350;
        gridConfig['selection'] = { "mode": 'single' };
        gridConfig['editing'] =  { "mode": 'cell' };
        gridConfig.onContentReady = ( e ) => {
            let id = Number(e.element[0].id.replace("sfeCustomDataCalcGridContainer", ""));
            var dataGrid = getGridInstance(this.customDataCalcGridContainer + id);
            self.customDataCalcGridInstance = e.component;
        };
        gridConfig['onEditorPreparing'] = (e) => {
            if (e.row && e.row.data) {
                if (e.dataField == "measure" && e.parentType == 'dataRow') {
                    if (e.row.data.retrievalMethod == "Formula" || self.objectIsEmpty(self.domain.currentSelectedBatch) || !self.domain.currentSelectedBatch.batchNumber) {
                        e.editorOptions.readOnly = true;
                    } else {
                        e.editorOptions.readOnly = false;
                        e.editorOptions.onValueChanged = function ( args ) {
                            e.row.data.measure = args.value;
                            const isNewBatchRecord = self.isNullOrEmpty(lodash.get(self, "domain.currentSelectedBatch.sfeBatchRecordsPk", 0));
                            if (!isNewBatchRecord && (self.domain.lockedBatchPk != self.domain.currentSelectedBatch.sfeBatchRecordsPk || self.domain.batchLockedByOther)) {
                                self.lockBatchRecord(self.domain.currentSelectedBatch.sfeBatchRecordsPk).then(data => {
                                    if (self.domain.lockedBatchPk == self.domain.currentSelectedBatch.sfeBatchRecordsPk && !self.domain.batchLockedByOther) {
                                        let id = Number(e.element[0].id.replace("sfeCustomDataCalcGridContainer", ""));
                                        self.editCustomDataRow[id] = true;
                                        self.editedCustomDataCalcId = id;
                                        self.evaluateFormula(id);
                                    }
                                });
                            } else {
                                let id = Number(e.element[0].id.replace("sfeCustomDataCalcGridContainer", ""));
                                self.editCustomDataRow[id] = true;
                                self.editedCustomDataCalcId = id;
                                self.evaluateFormula(id);
                            }
                        };
                    }
                }
                if (self.recordIsViewOnly) {
                    e.editorOptions.readOnly = true;
                }
            }
            // e.editorOptions.onValueChanged = function ( args ) {
            //     e.setValue(args.value);
            //     self.customeElementDataInstUpdated();
            // };
        };

        gridConfig.onCellClick = (e) => {
            e.component.selectRowsByIndexes([ e.rowIndex ]);
        };

        // gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        // gridConfig.onToolbarPreparing = (e) => {
        //     getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        // };

        return gridConfig;
    }

    getCustomDataCalcGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'identifier',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.IDENTIFIER
            },
            {
                "alignment":    'center',
                "dataField":    'testName',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TEST_NAME
            },
            {
                "alignment":          'center',
                "dataField":          'finalChekbox',
                "dataType":           "boolean",
                "cssClass":           'readonly',
                "allowEditing":       false,
                "caption":            lang.FINAL,
                "calculateCellValue": function (data) {
                    let cellvalue = data.finalChekbox == 'T' ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                },
            },
            {
                "alignment":    'center',
                "dataField":    'valueDesc',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.VALUE_DESCRIPTION
            },
            {
                "alignment":    "center",
                "dataField":    'measure',
                "caption":      lang.VARIABLE_ACTUAL,
                "cellTemplate": function ( container, options ) {
                    if (options.data.measure) {
                        container[0].innerText = Number(options.data.measure).toFixed(4);
                    } else {
                        container[0].innerText = 0;
                    }

                    if ( options.data.retrievalMethod == 'Formula' ) {
                        container.addClass('readonly');
                    }
                    if (options.data.toleranceMin && options.data.toleranceMax) {
                        if (options.data.measure) {
                            let measureVar = options.data.measure ? Number(options.data.measure) : 0;
                            let minVar = Number(options.data.toleranceMin);
                            let maxVar = Number(options.data.toleranceMax);
                            if (measureVar >= minVar
                                && measureVar <= maxVar) {
                                container.addClass('tip-green-background');
                            } else {
                                container.addClass('tip-red-background');
                            }
                        }
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    "retrievalMethod",
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.RETRIEVAL_METHOD,
                "lookup":       {
                    "dataSource":  this.retrievalMethods,
                    "valueExpr":   "Method",
                    "displayExpr": "Method"
                },
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'deviceId',
            //     "caption":   lang.DEVICE_ID
            // },
            {
                "alignment":    'center',
                "dataField":    'toleranceMin',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TOLERANCE_MIN
            },
            {
                "alignment":    'center',
                "dataField":    'toleranceMax',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TOLERANCE_MAX
            },
            {
                "alignment":    'center',
                "dataField":    'formula',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.FORMULA,
                "minWidth":     300
            }
        ];
        return columns;
    }

    evaluateFormula(id) {
        for (let item in this.customDataCalcGridData[id]) {
            if (!this.isNullOrEmpty(this.customDataCalcGridData[id][item].formula)) {
                let identifierValues = {};
                this.customDataCalcGridData[id].forEach(element => {
                    identifierValues[element.identifier] = element.measure ? Number(element.measure) : 0;
                });
                let currentFormula = this.customDataCalcGridData[id][item].formula;
                for (let key in identifierValues) {
                    currentFormula = currentFormula.split(key).join(identifierValues[key]);
                }
                this.timeout(() => {
                    this.customDataCalcGridData[id][item].measure = eval(currentFormula);
                }, 100);
            }
        }
    }

    machine(element) {
        this.setMachineData(element);
        angular.element("#sfeInstructionMachineModal").modal('show');
        this.focusId = 'deviceId';
        this.doFocus();
        setTimeout(function () {
            $("#deviceId").select();
        }, 0);
    }

    hideMachineModal() {
        //this.currentMachineElement.isInPollingMode = false;
        angular.element("#sfeInstructionMachineModal").modal("hide");
    }

    isMachineDisabled(element) {
        if (element.elementType === 'input' || element.elementType === 'number') {
            // return this.domain.currentOperationInfo.woOperationStepRecord.operationStatus != 'S';
            return element.isReadOnly;
        } else if (element.elementType === 'spcDataEntry') {
            let dataGrid = getGridInstance(element.spcDataEntryListContainer);
            if (dataGrid) {
                let selectedRows = dataGrid.getSelectedRowsData();
                return element.isReadOnly || !(selectedRows && selectedRows.length > 0);
            } else {
                return true;
            }
        } else {
            let dataGrid = getGridInstance(this.customDataCalcGridContainer + element.id);
            if (dataGrid) {
                let selectedRow = dataGrid.getSelectedRowsData();
                if (selectedRow && selectedRow.length > 0) {
                    return selectedRow[0].retrievalMethod == 'Formula'
                        || selectedRow[0].retrievalMethod == 'Entry'
                        || element.isReadOnly;
                    //|| this.domain.currentOperationInfo.woOperationStepRecord.operationStatus != 'S';
                } else {
                    return true;
                }
            } else {
                return true;
            }
        }
    }

    setMachineData(element) {
        this.currentMachineElement = element;
        if (element.elementType === 'input' || element.elementType === 'number' || element.elementType === 'spcDataEntry') {
            this.machineDataRetrievalMethod = element.machineDataRetrievalMethod || "";
            this.deviceId = element.machineDataDeviceId || "";
            this.testName = element.machineDataTestName || "";
            if (element.elementType === 'spcDataEntry') {
                let dataGrid = getGridInstance(element.spcDataEntryListContainer);
                let selectedRow = dataGrid.getSelectedRowsData()[0];
                let rows = dataGrid.getVisibleRows();
                element.selectedRowIndex = rows.findIndex(row => row.data.piece == selectedRow.piece);
            }
        } else {
            let dataGrid = getGridInstance(this.customDataCalcGridContainer + element.id);
            let selectedRow = dataGrid.getSelectedRowsData()[0];
            let rows = dataGrid.getVisibleRows();
            element.selectedRowIndex = rows.findIndex(row => row.data.identifier == selectedRow.identifier);
            this.machineDataRetrievalMethod = '';
            this.deviceId = selectedRow.deviceId ? selectedRow.deviceId : (element.machineDataDeviceId ? element.machineDataDeviceId : "");
            this.testName = selectedRow.testName ? selectedRow.testName : (element.machineDataTestName ? element.machineDataTestName : "");

            if (this.machineRetrievalMethods[selectedRow.retrievalMethod]) {
                this.machineDataRetrievalMethod = this.machineRetrievalMethods[selectedRow.retrievalMethod];
            }
            this.machineVariableActual = null;
        }
    }

    acceptPolingValueForMachineFunction(element) {
        element.isInPollingMode = false;
        if (element.elementType === 'input' || element.elementType === 'number' || element.elementType === 'spcDataEntry') {
            this.customeElementDataInstUpdated();
            if (element.elementType === 'spcDataEntry' || element.elementType === 'number') {
                this.setEditInfoInSpcDataGrid(element, element.selectedRowIndex);
                getGridInstance(element.spcDataEntryListContainer).saveEditData();
            }
        } else {
            this.editCustomDataRow[element.id] = true;
        }
    }

    hideAcceptForMachine(element) {
        return !element.isInPollingMode;
    }

    disableMachineDataPromptOk(deviceId) {
        return !(deviceId != null && deviceId.length > 0);
    }

    machineDataPromptClickOk(element) {
        angular.element("#sfeInstructionMachineModal").modal('hide');
        if (element.elementType == 'customDataCalculation') {
            this.customDataCalcGridData[element.id][element.selectedRowIndex].measure = this.machineVariableActual;
            getGridInstance(this.customDataCalcGridContainer + element.id).saveEditData().then(() => {
                this.evaluateFormula(element.id);
            });
            this.editCustomDataRow[element.id] = true;
            element.isInPollingMode = false;
        } else {
            this.initiateMachineFunction(element);
        }
    }

    machineFunction(element, url, params, index) {
        this.dataService.getInspectMachineFuncResponse(url, params).then(data=>{
            if (data.message) {
                this.domain.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.value || (params.testName && data[params.testName])) {
                    if (element.isInPollingMode || params.machineDataRetrievalMethod == 'S') {
                        if (element.elementType === 'input' || element.elementType === 'number') {
                            this.customElementInstData[element.id] = data.value || data[params.testName];
                            if (!element.isInPollingMode)  {
                                this.customeElementDataInstUpdated();
                            }
                        } else if (element.elementType === 'spcDataEntry') {
                            element.spcDataEntryList[index].variable = data.value || data[params.testName];
                            if (!element.isInPollingMode)  {
                                this.setEditInfoInSpcDataGrid(element, index);
                                getGridInstance(element.spcDataEntryListContainer).saveEditData();
                                this.customeElementDataInstUpdated();
                            }
                        } else {
                            this.machineVariableActual = data.value ? data.value : data[params.testName];
                        }
                    }
                    if (element.isInPollingMode) {
                        this.timeout(() => {
                            if (element.isInPollingMode) {
                                this.machineFunction(element, url, params, index);
                            }
                        }, 500);
                    }
                }
            }
        });
    }

    initiateMachineFunction(element) {
        if (this.vari[0].GET_REQUEST_URL_PREFIX && this.vari[0].GET_REQUEST_URL_PREFIX != null) {
            let url = this.vari[0].GET_REQUEST_URL_PREFIX;
            let params = this.getMachineDataParams(element);
            if (params.machineDataRetrievalMethod == 'S') {
                this.machineFunction(element, url, params, element.selectedRowIndex);
            } else if (params.machineDataRetrievalMethod == 'P') {
                element.isInPollingMode = true;
                this.machineFunction(element, url, params, element.selectedRowIndex);
            }
        } else {
            return;
        }
    }

    disableForwardCustom(customCalcElement) {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer + customCalcElement.id);
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                return (rowIndex == rows.length - 1);
            }
            return true;
        } else {
            return true;
        }
    }

    disableBackCustom(customCalcElement) {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer + customCalcElement.id);
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                return (rowIndex == 0);
            }
            return true;
        } else {
            return true;
        }
    }

    cancelCustomDataChanges(customCalcElement) {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.customDataCalcGridData[customCalcElement.id] = angular.copy(this.currentCustomGrid[customCalcElement.id]);
            this.editCustomDataRow[customCalcElement.id] = false;
            this.unlockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk);
        });
    }

    saveCustomDataChanges(customCalcElement) {
        if (!this.doBatchValidation()) {
            return;
        }
        this.saveCustomDataToDb(customCalcElement);
    }

    saveCustomDataToDb(customCalcElement) {
        let customDataCalc = {};
        var gridData = [];
        customDataCalc.customGrid = this.customDataCalcGridData[customCalcElement.id];
        let gridString = JSON.stringify(customDataCalc);
        let snCustomDataCalc = this.currentSnCustomData[customCalcElement.id] ? this.currentSnCustomData[customCalcElement.id] : null;
        if (snCustomDataCalc) {
            snCustomDataCalc.customDataCalc = gridString;
        }
        let params = {
            "snCustDataCalc": snCustomDataCalc,
            "businessUnit":   this.userData.businessUnit
        };
        this.dataService.saveCustomDataCalcRunTimeDataForSn(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.messsage;
                angular.element('#sfeInstWarningMess').modal('show');
            } else {
                if (data.data.snCustDataCalc) {
                    this.currentSnCustomData[customCalcElement.id] = data.data.snCustDataCalc;
                    let customData = data.data.snCustDataCalc.customDataCalc;
                    gridData = JSON.parse(customData).customGrid;
                    this.editCustomDataRow[customCalcElement.id] = false;
                    this.editedCustomDataCalcId = null;
                    let finalValue = 0;
                    var i = 0;
                    for (; i < this.customDataCalcGridData[customCalcElement.id].length ; i++) {
                        if (this.customDataCalcGridData[customCalcElement.id][i].finalChekbox == "T") {
                            this.customElementInstData[customCalcElement.id] = this.customDataCalcGridData[customCalcElement.id][i].measure;
                        }
                    }
                    this.savedCustomDataCalcElementId = customCalcElement.id;
                    this.preventReload = true;
                    //This variable is for saving custom data calculation number value
                    this.customCalcNeedToBeSaved = true;
                    this.saveInitCustomElementsData();
                } else {
                    gridData = this.sortCustomDataByDisplayOrder(this.customDataCalcGridData[customCalcElement.id]);
                    this.manipulateCustomGridData(gridData);
                }
                this.isCustomElementEdited = false;
                this.domain.isBatchRecordEdited = false;
                this.unlockBatchRecord(this.domain.currentSelectedBatch.sfeBatchRecordsPk);
                this.editCustomDataRow = {};
            }
        });
    }

    saveInitCustomElementsData() {
        let dataToSaveOperationLevel = this.createCustomElemenetDataDto();
        //Prepare elements for next data collection
        this.customDataCaptureInstView.forEach(record => record.addedToCustomDTO = false);
        this.dataToSave = dataToSaveOperationLevel;
        this.validateCustomElementsData(this.dataToSave);
    }

    createCustomElemenetDataDto() {
        let customElementDataDTO = [];
        // this.groupNoToAssetVal = [];
        if (this.customElementInstData) {
            for (var key1 in this.customElementInstData) {
                if (key1.includes('ev2') && (!this.customElementInstData[key1.replace('ev2', '')] && this.customElementInstData[key1.replace('ev2', '')] != 0)) {
                    let newKey = key1.replace('ev2', '');
                    this.customElementInstData[newKey] = "";
                }
                if (key1.includes('ev3') && (!this.customElementInstData[key1.replace('ev3', '')] && this.customElementInstData[key1.replace('ev3', '')] != 0)) {
                    let newKey = key1.replace('ev3', '');
                    this.customElementInstData[newKey] = "";
                }
                if (key1.includes('oven') && (!this.customElementInstData[key1.replace('oven', '')] && this.customElementInstData[key1.replace('oven', '')] != 0)) {
                    let newKey = key1.replace('oven', '');
                    this.customElementInstData[newKey] = "";
                }
            }
            for (let key in this.customElementInstData) {
                if (!key.includes('ev2') && !key.includes('ev3') && !key.includes('oven')) {
                    let data = {};
                    let fullKey = null;
                    let elemSearchId = null;
                    if (key.indexOf("groupNo") !== -1) {
                        //This element is duplicable
                        //Element id is not unique for this type
                        fullKey = JSON.parse(key);
                        data.elementId = fullKey.elementId;
                    } else {
                        data.elementId = key;
                    }
                    elemSearchId = data.elementId;
                    let elements = this.customDataCaptureInstView.filter(o => o.elementId == elemSearchId && !o.addedToCustomDTO);
                    elements[0].addedToCustomDTO = true;
                    let element = elements[0];
                    data.guiElementsFk = element.guiElementsPk;
                    switch (element.elementType) {
                        case 'input':
                        case 'dropdown':
                        case 'radiogroup': {
                            data.textValue = this.customElementInstData[key];
                            break;
                        }
                        case 'checkbox':
                            data.textValue = (this.customElementData[key] == "T") ? "T" : "F";
                            break;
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
                        case 'recordAsset': {
                            if (!this.isNullOrEmpty(fullKey) && fullKey.groupNo && this.groupNoToAssetVal) {
                                let recordAssetCustData = {
                                    "groupNo":    fullKey.groupNo,
                                    "assetValue": this.customElementInstData[key]
                                };
                                elements[0].addedToCustomDTO = false;
                                // this.groupNoToAssetVal.push(recordAssetCustData);
                                let alreadyAddedToCustomDto = customElementDataDTO.filter(record => record.elementId == fullKey.elementId);
                                if (!alreadyAddedToCustomDto || alreadyAddedToCustomDto.length == 0) {
                                    data.screenName = "specificInstructions";
                                    data.recordAssetData = [];
                                    data.recordAssetData.push(recordAssetCustData);
                                    customElementDataDTO.push(data);
                                } else {
                                    let correspondingElem = customElementDataDTO.find(record => record.elementId == fullKey.elementId);
                                    if (correspondingElem) {
                                        correspondingElem.recordAssetData.push(recordAssetCustData);
                                    }
                                }
                            }
                            break;
                        }
                        default: {
                            break;
                        }
                    }
                    if (data) {
                        data.screenName = "specificInstructions";
                        if (element.elementType != "recordAsset") {
                            customElementDataDTO.push(data);
                        }
                    }
                }
            }
        }
        $log.info('customElementDataDTO', customElementDataDTO);
        return customElementDataDTO;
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

        if (this.editedCustomDataCalcId != null && this.editCustomDataRow[this.editedCustomDataCalcId]) {
            let customCalcElement = this.customDataCaptureInstView.find(x => x.id == this.editedCustomDataCalcId);
            this.saveCustomDataChanges(customCalcElement);
            return;
        }

        failed = failed || !this.doBatchValidation();

        if (!failed) {
            this.validateAllRecordAssetNumberElementData(this.customDataCaptureInstView).done(() => {
                this.saveCustomInstElementsData(this.dataToSave);
            });
        }
    }

    customDataCalc(snTransHistSnsn) {
        if (this.customDataCalcIndex < this.customDataCalculationElements.length) {
            if (this.customDataCalculationElements[this.customDataCalcIndex].gridGenerated) {
                this.getCustomDataCalcRunTimeData(this.customDataCalculationElements[this.customDataCalcIndex], this.elementIdSn, snTransHistSnsn);
            } else {
                let customCalcElement = this.customDataCalculationElements[this.customDataCalcIndex];
                var gridData = angular.copy(this.customDataCalcGridData[customCalcElement.id]);
                var i = 0;
                for (;i < gridData.length;i++) {
                    if (gridData[i].finalChekbox == "T") {
                        gridData[i].measure = customCalcElement ? this.customElementInstData[customCalcElement.elementId] ? this.customElementInstData[customCalcElement.elementId] : "" : "";
                    } else {
                        gridData[i].measure = gridData[i].measure ? gridData[i].measure : "";
                    }
                }
                this.customDataCalcGridData[customCalcElement.id] = angular.copy(gridData);
                this.numOfCustomRows[customCalcElement.id] = this.customDataCalcGridData[customCalcElement.id].length;
                this.currentCustomGrid[customCalcElement.id] = angular.copy(this.customDataCalcGridData[customCalcElement.id]);
                this.currentSnCustomData[customCalcElement.id].snsn =  this.elementIdSn;
                this.currentSnCustomData[customCalcElement.id].batchNumber = this.domain.currentSelectedBatch.batchNumber;
                this.customDataCalcIndex += 1;
                this.customDataCalc();
            }
        }
    }

    getCustomDataCalcRunTimeData(customCalcElement, stepSn, snTransHistSnsn) {
        var gridData = [];
        let params = {
            "snsn":            stepSn,
            // "gUiElementFk": customCalcElement.guiElementsPk,
            // "opCodePk":     this.domain.currentOperationInfo.woOperationStepRecord.goperationPk,
            "businessUnit":    this.userData.businessUnit,
            "elementId":       customCalcElement.id,
            "snTransHistSnsn": snTransHistSnsn,
            "batchNumber":     this.domain.currentSelectedBatch ? this.domain.currentSelectedBatch.batchNumber : null
        };
        this.dataService.getCustomDataCalcRunTimeDataForSn(params).then(data => {
            if (data.data.message) {
                this.domain.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.data.customData) {
                    this.currentSnCustomData[customCalcElement.id] = data.data.customData;
                    let customData = data.data.customData.customDataCalc;
                    gridData = this.sortCustomDataByDisplayOrder(JSON.parse(customData).customGrid);
                } else {
                    gridData = this.sortCustomDataByDisplayOrder(this.customDataCalcGridData[customCalcElement.id]);
                    let customJson = {
                        "customGrid": gridData
                    };
                    this.currentSnCustomData[customCalcElement.id] = {};
                    let gridString = JSON.stringify(customJson);
                    let snCustomDataCalc = {
                        "customDataCalc": gridString,
                        "businessUnit":   this.userData.businessUnit,
                        "opCodePk":       this.domain.currentOperationInfo.operation.goperationPk,
                        "gUiElementsFk":  customCalcElement.guiElementsPk,
                        "elementId":      customCalcElement.elementId,
                        "snsn":           this.elementIdSn,
                        "moduleName":     "SN",
                        "batchNumber":    this.domain.currentSelectedBatch.batchNumber
                    };
                    this.currentSnCustomData[customCalcElement.id] = snCustomDataCalc;
                }
                var i = 0;
                for (;i < gridData.length;i++) {
                    if (gridData[i].finalChekbox == "T") {
                        gridData[i].measure = customCalcElement ? this.customElementInstData[customCalcElement.elementId] ? this.customElementInstData[customCalcElement.elementId] : "" : "";
                    } else {
                        gridData[i].measure = gridData[i].measure ? gridData[i].measure : "";
                    }
                }
                this.customDataCalcGridData[customCalcElement.id] = angular.copy(gridData);
                this.numOfCustomRows[customCalcElement.id] = this.customDataCalcGridData[customCalcElement.id].length;
                this.currentCustomGrid[customCalcElement.id] = angular.copy(this.customDataCalcGridData[customCalcElement.id]);
                this.customDataCalcIndex += 1;
                this.customDataCalc();
                this.evaluateFormula(customCalcElement.id);
            }
        });
    }

    getSpcDataEntryGridConfig(element) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.instructionService.getSpcDataEntryGridColumns(this.vari[0], element);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.bindingOptions = {
            'editing.allowUpdating': 'vm.gridcanedit',
            'dataSource':            'vm.results'
        };
        gridConfig.height = 300;
        gridConfig.width = "100%";
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows(e.key, false);
            }
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'variable') {
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.variable,
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value : null);
                                },
                                "onKeyDown": (e) => {
                                    if (e.event.keyCode == 9 ) {
                                        let variable = lodash.get(e, 'event.target.value');
                                        options.setValue(variable ? variable : null);
                                    }
                                }
                            });
                    };
                }
            });
        };

        gridConfig.onRowUpdating = (e) => {
            e.newData.whoModified = this.userData.loginId;
            e.newData.dateModified = this.getCurrentDate();
        };
        gridConfig.onRowUpdated = (e) => {
            this.customeElementDataInstUpdated();
        };
        gridConfig.stateStoring = initGridStateStoring(this, element.spcDataEntryListContainer, element.spcDataEntryGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, element.spcDataEntryListContainer, element.spcDataEntryGenericName, this.gridConfigList, this.vari[0]);
        };
        return gridConfig;
    }

    prevRecordDataCapture() {
        if (this.domain.batchList && this.domain.batchList.length > 1 && this.domain.currentSelectedBatchIndex > 0) {
            this.domain.currentSelectedBatchIndex -= 1;
            this.setRecordDataCapture();
        }
    }

    nextRecordDataCapture() {
        if (this.domain.batchList && this.domain.batchList.length > 1 && this.domain.currentSelectedBatchIndex < (this.domain.batchList.length - 1)) {
            this.domain.currentSelectedBatchIndex += 1;
            this.setRecordDataCapture();
        }
    }

    firstRecordDataCapture() {
        if (this.domain.batchList && this.domain.batchList.length > 1 && this.domain.currentSelectedBatchIndex > 0) {
            this.domain.currentSelectedBatchIndex = 0;
            this.setRecordDataCapture();
        }
    }

    lastRecordDataCapture() {
        if (this.domain.batchList && this.domain.batchList.length > 1 && this.domain.currentSelectedBatchIndex < (this.domain.batchList.length - 1)) {
            this.domain.currentSelectedBatchIndex = this.domain.batchList.length - 1;
            this.setRecordDataCapture();
        }
    }

    setRecordDataCapture() {
        this.domain.currentSelectedBatch = angular.copy(this.domain.batchList[this.domain.currentSelectedBatchIndex]);
        this.setCurrentBatchSerialNumbers();
        let isStepAlreadyReversedFromComplete = this.getIsStepAlreadyReversedFromComplete(null);
        this.recordIsViewOnly = ((this.domain.currentOperationInfo.isOperationReadOnly || this.domain.readonlyOpSteps || this.domain.readonlyGroupOpStep)
            && !isStepAlreadyReversedFromComplete) || this.domain.currentSelectedBatch.status == 'C' || this.domain.sfeViewOnly || !this.doesUserHaveSkill();
        this.checkBatchRecordLockStatus(this.domain.currentSelectedBatch.sfeBatchRecordsPk).then( data => {
            if (!this.objectIsEmpty(data)) {
                if (data.message) {
                    this.domain.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if ( data.isLocked && this.domain.batchLockedByOther) {
                    this.recordIsViewOnly = this.recordIsViewOnly || this.domain.batchLockedByOther;
                    this.domain.messageDialogBoxService.show(this.domain.recordLockStatusMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (this.notificationService) {
                    this.notificationService.subscribe(this.createRecordLockSubscriptionTopic("SNB", this.domain.currentSelectedBatch.sfeBatchRecordsPk, this.userData.businessUnit), this);
                }
            }
        });
        this.customElementInstData = {};
        this.buildCustomDataElements();
        this.updateInstView(this.domain.customElementsInstDataFromDb, null, this.domain.currentSelectedBatch);
    }
    doFocus() {
        if (this.focusId) { //set focus for validation.
            $('#' + this.focusId).focus();
            this.focusId = "";
        }
    }

    preventPriorCheckOnCustomElement() {
        let self = this;
        this.timeout(() => {
            if (this.priorStepOrdersIncomplete() && this.domain.customElementsUpdated) {
                this.cancelInstCustomElementsData();
            }
        }, 300);
    }

    batchCreateDisable() {
        return this.domain.orderQty == 1 || this.domain.isBatchRecordEdited || this.domain.orderQty === this.domain.totalBatchQty
        || this.domain.sfeViewOnly || this.domain.readonlyOpSteps || this.domain.readonlyGroupOpStep
        || (this.domain.stepsToDisable && this.domain.currentOperationInfo.woOperationStepRecord && this.domain.stepsToDisable.includes(this.domain.currentOperationInfo.woOperationStepRecord.stepSn))
        || this.domain.currentOperationInfo.isOperationReadOnly || !this.doesUserHaveSkill();
    }
}

export default SfeInstructionsController;
