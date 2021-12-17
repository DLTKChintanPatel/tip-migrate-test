// LINT_TAG 8E6F4C436D3C3EE935E43CE7DCBA9DE8D7A07B829E9DF634464D8D3ED04CE3D3
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import OperationCodeController from '../operationCode.controller';
import { openDataSegmentFindForm } from './../../../common/dataSegmentFindForm/dataSegmentFindForm.controller';
import { openOperationUpdateForm } from '../../../common/operationUpdateForm/operationUpdateForm.controller';
import GridController, { getGridInstance } from '../../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import { openAssetFamilyFindForm } from "../../../common/assetFamilyFindForm/assetFamilyFindForm.controller";
import { openAssetNumberFindForm } from "../../../common/assetNumberFindForm/assetNumberFindForm.controller";

class OperationCustomDataCaptureController extends OperationCodeController {
    constructor ( operationCustomDataCaptureService, dataService, $state, operationcodedomain, $stateParams, $q, $scope, $location, $timeout, mdManufacturingPlanDomain, messageDialogBoxService, $compile ) {
        super( 'operationCustomDataCapture', dataService, operationcodedomain, operationCustomDataCaptureService, $state, $stateParams, $q, $scope, mdManufacturingPlanDomain, messageDialogBoxService, $timeout, $location );
        super.activate();
        this.operationCustomDataCaptureService = operationCustomDataCaptureService;
        this.domain = operationcodedomain;
        this.$timeout = $timeout;
        this.$compile = $compile;
        let self = this;
        this.scope = $scope;
        this.enableCustomDataCapture = false;
        this.dateModified = "";
        this.whoModified = "";
        this.pieceLevelDataCaptureGridContainer = this.enums.PIECE_LEVEL_DATA_CAPTURE_GRID;
        this.invItemNumberGridContainer = this.enums.DATA_SEGMENT_INVENTORY_GRID_CONTAINER;
        this.invItemNumberGridGenericName = this.enums.DATA_SEGMENT_INVENTORY_GRID_GENERIC_NAME;
        this.viewPieceGrid = false;
        this.customRecordRev = "";
        this.originalTimeLapseEvents = [];
        this.invItemNumberGridData = [];
        this.currentInvItemNumberSelectedRecord = {};
        this.invItemNumberGridConfig = this.getListInvItemNumberGridConfig(this);
        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'OPERATION_RECORD_CHANGED', function () {
            self.initializeVariables();
            if (self.domain.currentSelectedOperationRecord.goperationPk) {
                self.screenIsViewOnly = !self.domain.isRecordEditableBasedOnOpMethod();
                self.viewPieceGrid = false;
                self.disableEditPieceLevelData = true;
                self.loadElements();
            } else {
                self.screenIsViewOnly = true;
            }
        } );
        $scope.$on( 'SAVE_DATA', function () {
            self.updateRecordsToElementsRelation();
        } );
        $scope.$on( 'CANCEL_DATA', function () {
            self.cancelChanges();
        } );
        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (!self.domain.saveDataDisable) {
                event.preventDefault();
                this.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element( '#operationCustomDataCaptureWarningModal' ).modal( 'show' );
            }
        });
        super.activate();
        this.initializeVariables();
        if (this.domain.currentSelectedOperationRecord.goperationPk) {
            this.screenIsViewOnly = !this.domain.isRecordEditableBasedOnOpMethod();
            this.disableEditPieceLevelData = true;
            this.initializeCustomVariable();
            this.loadElements();
        } else {
            this.screenIsViewOnly = true;
        }

        this.recordAssetGroupsGridContainer = this.enums.DATA_SEGMENT_RECORD_ASSET_GROUPS_GRID_CONTAINER;
        this.recordAssetGroupsGridConfig = this.getRecordAssetGroupsGridConfig(this);
    }

    applyUserAccess () {
        if ( this.operationRecord.rstatus == "I" || this.operationRecord.businessUnit != this.userData.businessUnit  || !this.domain.accessType || this.domain.accessType == "V" || (!this.$state.current.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanoperationcode") && this.domain.currentSelectedOperationRecord.planNumber)
        || this.viewOnlyCheckForMfgPlan()) {
            this.screenIsViewOnly = true;
            this.setScreenViewOnly();
            if ( !this.domain.accessType ) {
                this.warningMessage = this.vari[0].NOT_AUTHORIZED_G_OPERATION;
                this.$state.go( 'error', { "data": this.warningMessage } );
            }
        }
    }

    getOperationTimeLapseDataList (customDataCaptureView) {
        if ( customDataCaptureView.isDataModified ) {
            this.isDataModified = true;
        }
        let operationTimeLapseDataList = [];
        let attributes = customDataCaptureView.attributes;
        for (let i = 0; i < attributes.length; i++) {
            let operationTimeLapseObj = {
                "gOperationPk":              this.operationRecord.goperationPk,
                "gUiElementPk":              customDataCaptureView.guiElementsPk,
                "dataSegmentPk":             attributes[i].guiElementsPk,
                "operationCodeCollectionPk": attributes[i].operationCodeCollectionPk,
                "stepOrder":                 attributes[i].stepOrder,
                "subStepOrder":              attributes[i].subStepOrder,
                "opCodeRevision":            this.customRecordRev,
            };
            operationTimeLapseDataList.push(operationTimeLapseObj);
        }
        return operationTimeLapseDataList;
    }

    updateRecordsToElementsRelation () {
        let saveOperationDataPromise = this.saveOperationData();
        Promise.all([ saveOperationDataPromise ]).then(() => {
            let isValidated = false;
            isValidated = this.checkValidity(this.customDataCaptureView);

            if ( isValidated ) {
                if (this.enableCustomDataCapture && (!this.customDataCaptureView || this.customDataCaptureView.length == 0)) {
                    this.messageDialogBoxService.show(this.getVariMessage("THE_OPERATION_IS_ENABLED_FOR_CUSTOM_DATA_CAPTURE_BUT_NO_DATA_SEGMENT_HAS_BEEN_ASSOCIATED"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                }
                let elementSpecData = [];
                let operationTimeLapseDataList = [];
                for ( let i = 0; i < this.customDataCaptureView.length; i++ ) {
                    let elementSpec = {};
                    elementSpec.elementId = this.customDataCaptureView[i].elementId;
                    elementSpec.isRequired = this.customDataCaptureView[i].isRequired ? "T" : "F";
                    if (this.customDataCaptureView[i].elementType == "recordAsset" && this.segmentRecord && this.segmentRecord.assetInputType != "undefined") {
                        elementSpec.recordAssetGroupsGrid = this.customDataCaptureView[i].recordAssetGroupsGrid;
                        elementSpec.recordAssetGroupsGrid.forEach(item => {
                            item.screenName = "shopData";
                            item.GUiElementsId = this.customDataCaptureView[i].elementId;
                        });
                    }
                    elementSpecData.push(elementSpec);
                }
                if ( this.isDataModified ) {
                    let params = {
                        "enableDataCapture": this.enableCustomDataCapture,
                        "moduleFk":          this.operationRecord.goperationPk,
                        "moduleRev":         this.operationRecord.revision,
                        "moduleName":        "SN",
                        "loginId":           this.userData.loginId,
                        "elementSpecData":   elementSpecData,
                        "screenName":        "shopData",
                        "businessUnit":      this.userData.businessUnit
                    };
                    this.saveConfiguration();
                    this.operationCustomDataCaptureService.updateRecordsToElementsRelation( params ).then( data => {
                        let message = data.message;
                        if ( message ) {
                            this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                            angular.element( '#operationCustomDataCaptureWarningModal' ).modal( 'show' );
                        } else {
                            this.operationRecord = data.operationRecord;
                            this.updateGridResult(this.operationRecord);

                            if ( data.customRecordDetail ) {
                                this.enableCustomDataCaptureOriginal = data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false;
                                this.dateModified = data.customRecordDetail.dateModified ? this.dateToFrmtDateDetailedWithoutAmPm(data.customRecordDetail.dateModified) : null;
                                this.whoModified = data.customRecordDetail.whoModified;
                                this.customRecordRev = data.customRecordDetail.revision;
                            }

                            for ( let i = 0; i < this.customDataCaptureView.length; i++ ) {
                                if ( this.customDataCaptureView[i].elementType === 'timeLapseEvent' ) {
                                    let operationTimeLapseData = [];
                                    operationTimeLapseData = this.getOperationTimeLapseDataList(this.customDataCaptureView[i]);
                                    if ( operationTimeLapseData && operationTimeLapseData.length > 0 ) {
                                        operationTimeLapseDataList = operationTimeLapseDataList.concat(operationTimeLapseData);
                                    }
                                }
                            }

                            if ( operationTimeLapseDataList && operationTimeLapseDataList.length > 0 ) {
                                this.saveTimeLapseEventChanges(operationTimeLapseDataList).then( timLapseData => {
                                    this.domain.saveDataDisable = true;
                                    if (data.operationUpdated) {
                                        this.updateOperationRevisionForTemplates(this.operationRecord);
                                        // let formParams = {
                                        //     "operationRecord": this.operationRecord
                                        // };
                                        // openOperationUpdateForm(this, formParams);
                                    }
                                    this.disableEditPieceLevelData = true;
                                    this.loadElements();
                                });
                            } else {
                                this.isDataModified = false;
                                this.domain.saveDataDisable = true;
                                this.operationRecord = data.operationRecord;
                                if (this.operationRecord && this.operationRecord.allowEditPieceLevelData) {
                                    this.operationRecord.allowEditPieceLevelData = data.operationRecord.allowEditPieceLevelData == 'T' ? true : false;
                                }
                                this.domain.currentSelectedOperationRecord = this.operationRecord;
                                if (data.operationUpdated) {
                                    this.updateOperationRevisionForTemplates(this.operationRecord);
                                    // let formParams = {
                                    //     "operationRecord": this.operationRecord
                                    // };
                                    // openOperationUpdateForm(this, formParams);
                                }
                                this.disableEditPieceLevelData = true;
                                this.loadElements();
                            }
                        }
                    } );
                }
            }
        });
    }

    saveOperationData() {
        if (this.operationRecord && this.operationRecord.operationCode) {
            if (!this.objectIsEmpty(this.domain.currentSelectedOperationRecord) && !!this.domain.currentSelectedOperationRecord.businessUnit) {
                this.operationRecord.commonOperation = this.operationRecord.commonOperation == false ? "F" : "T";
                this.operationRecord.cloneAssociatedSpecInst = this.operationRecord.cloneAssociatedSpecInst == false ? "F" : "T";
                this.operationRecord.reqSfeWitness = this.operationRecord.reqSfeWitness ? this.operationRecord.reqSfeWitness : "N";
                this.operationRecord.allowEditPieceLevelData = this.operationRecord.allowEditPieceLevelData == true ? "T" : "F";
                this.operationRecord.operationCode = this.operationRecord.operationCode.toUpperCase();
                let params = {
                    "isOperationCodeDetailUpdated":   true,
                    "isOpCodeToSkillLevelRelUpdated": false,
                    "isOpCodeToDefectCodeRelUpdated": false,
                    "operationRecord":                this.operationRecord,
                    "opeartionCodeToSkillLevelList":  [],
                    "operationCodeToDefectCodeList":  [],
                    "requiredToolsList":              this.requiredToolsList
                };
                return this.operationCustomDataCaptureService.saveOrUpdateOperationCodeData(params).then(data => {
                    if (data.message == "NO_DATA_CHANGES") {
                        console.log("No data changes for the operation");
                    } else if ( data.message ) {
                        this.warningMessage = this.getVariMessage(data.message);
                        angular.element("#operationCustomDataCaptureWarningModal").modal("show");
                    } else {
                        this.operationRecord = data.operationRecord;
                        this.operationRecord.commonOperation = data.operationRecord.commonOperation == 'T' ? true : false;
                        this.operationRecord.cloneAssociatedSpecInst = data.operationRecord.cloneAssociatedSpecInst == 'T' ? true : false;
                        this.operationRecord.allowEditPieceLevelData = data.operationRecord.allowEditPieceLevelData == 'T' ? true : false;
                        this.dateModified = this.operationRecord.dateModified ? this.dateToFrmtDateDetailedWithoutAmPm(this.operationRecord.dateModified) : null;
                        this.requiredToolsList = data.requiredToolsList;
                        this.domain.currentSelectedOperationRecord = this.operationRecord;
                        this.originalOperationRecord = angular.copy(this.operationRecord);
                        this.isNew = false;
                    }
                });
            } else {
                deferred.resolve([]);
                return deferred.promise;
            }
        } else {
            deferred.resolve([]);
            return deferred.promise;
        }
    }

    getOpRequiredToolsGridList(record) {
        let params = {
            "operationCode": record.operationCode,
            "revision":      record.revision,
            "businessUnit":  record.businessUnit
        };
        this.operationCustomDataCaptureService.getOpRequiredToolsGridList(params).then(res => {
            if (res.message) {
                this.showWarningMessage(res.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.requiredToolsList = res.opCritRequiredToolList ? res.opCritRequiredToolList : [];
            }
        });
    }

    updateOperationRevisionForTemplates(operationRecord) {
        if (this.isFromMfgPlan && this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber == operationRecord.planNumber
            && this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision == operationRecord.planRevision) {
            if (this.mdManufacturingPlanDomain.currentSelectedRecord.routeCode) {
                let params = {
                    "routeCodeTemplateList": [ this.mdManufacturingPlanDomain.currentSelectedRecord ],
                    "operationRecord":       operationRecord
                };
                this.dataService.updateRouteCodeTemplateList( params ).then( data =>{
                    if ( data.data.message ) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } );
            }
        } else if (!operationRecord.planNumber && !operationRecord.planRevision) { // checking both null and 0
            let formParams = {
                "isFromMfgPlan":   this.isFromMfgPlan,
                "operationRecord": operationRecord
            };
            openOperationUpdateForm(this, formParams);
        }
    }

    updateGridResult(operationRecord) {
        let length = this.domain.currentOperationCodeGridResults.length;
        for (let i = 0; i < length; i++) {
            if ( this.domain.currentOperationCodeGridResults[i].goperationPk == operationRecord.goperationPk ) {
                this.domain.currentOperationCodeGridResults[i] = angular.copy(operationRecord);
            }
        }
        let kparams = {
            "moduleFk":   this.operationRecord.goperationPk,
            "moduleRev":  this.operationRecord.revision,
            "moduleName": "SN",
        };
        this.dataService.clearCustomElementIdCacheEntry(kparams);
    }

    openModalForPieceLevelElements(elementId) {
        this.clickedElement = this.customDataCaptureView.find(x => x.elementId === elementId);
        angular.element('#askForRequireModal').modal('show');
    }

    loadElements () {
        let params = {
            "moduleFk":   this.operationRecord.goperationPk,
            "moduleRev":  this.operationRecord.revision,
            "moduleName": "SN",
        };
        this.dateModified = null;
        this.whoModified = null;
        this.customRecordRev = null;
        this.applyUserAccess();
        this.domain.deleteDisable = !this.domain.isRecordEditableBasedOnOpMethod();
        //this.$timeout( () => {  }, 0); // sync only
        this.customDataCaptureView = [];
        this.originalTimeLapseEvents = [];
        if (params.moduleFk && params.moduleFk != 0 && params.moduleRev && params.moduleRev != 0) {
            $log.info("params: ", params);
            this.operationCustomDataCaptureService.getAllCustomElements(params).then(data => {
                $log.info("getAllCustomElements: ", data);
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#operationCustomDataCaptureWarningModal').modal('show');
                } else {
                    if (data.customRecordDetail) {
                        this.enableCustomDataCaptureOriginal = data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false;
                        this.enableCustomDataCapture = data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false;
                        this.dateModified = data.customRecordDetail.dateModified;
                        this.whoModified = data.customRecordDetail.whoModified;
                        this.customRecordRev = data.customRecordDetail.revision;
                    }
                    if (data.elements && data.elements.length > 0) {
                        // changing elementType from datetime to datetimewithstamp to enable stamp functionality
                        data.elements.forEach(element => {
                            if (element.elementType == 'datetime' && element.dataCaptureLevel == 'O') {
                                element.elementType = 'datetimewithstamp';
                            }
                        });

                        this.customDataCaptureView = data.elements;
                        for (let i = 0; i < this.customDataCaptureView.length; i++) {
                            if (this.customDataCaptureView[i].elementType == "recordAsset") {
                                this.processRecordAssetGroupInfo(this.customDataCaptureView[i]);
                            }
                            this.prepareElementToDisplay(this.customDataCaptureView[i]);

                            if (this.customDataCaptureView[i].elementType === 'timeLapseEvent') {
                                this.prepareTimeLapseEvent(this.customDataCaptureView[i], false, i);
                            }
                            if (this.customDataCaptureView[i].elementType === 'customDataCalculation') {
                                if (this.customDataCaptureView[i].customGrid) {
                                    this.customDataCalcGridData[this.customDataCaptureView[i].elementId] = this.customDataCaptureView[i].customGrid;
                                } else {
                                    this.customDataCalcGridData[this.customDataCaptureView[i].elementId] = [];
                                }
                            }
                            if (this.customDataCaptureView[i].dataCaptureLevel === 'P') {
                                this.disableEditPieceLevelData = false;
                            }
                        }
                        this.loadUILayout();
                    }
                    this.loadPieceLevelDataCaptureGrid();
                    let self = this;
                    setTimeout(function () {
                        self.originalCustomDataCaptureView = angular.copy(self.customDataCaptureView);
                        self.isDataModified = false;
                        self.domain.saveDataDisable = true;
                    }, 250);
                }
            });
        } else {
            this.viewPieceGrid = false;
        }
        this.initUISortingOptions();
    }

    loadPieceLevelDataCaptureGrid() {
        this.pieceLevelElementsGridData = [];
        this.pieceLevelElementsGridCanEdit = false;
        this.pieceLevelElementsConfigGenericName = 'pieceLevelDataCapture' + this.operationRecord.operationCode;
        if (!this.pieceLevelElementsGridConfig) {
            this.pieceLevelElementsGridConfig = this.getPieceLevelElementsGridConfig(this);
        } else {
            getGridInstance(this.pieceLevelDataCaptureGridContainer).option('columns', this.generateColumnsFromElements());
        }
    }

    getPieceLevelElementsGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.generateColumnsFromElements();
        gridConfig['stateStoring'] = initGridStateStoring(self, self.pieceLevelDataCaptureGridContainer, self.pieceLevelElementsConfigGenericName);
        gridConfig['onToolbarPreparing'] = (e) => {
            getToolBarConfig(e, self, self.pieceLevelDataCaptureGridContainer, self.pieceLevelElementsConfigGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig['filterRow'] = {
            "visible": false
        };
        gridConfig['groupPanel'] = {
            "visible": false
        };
        return gridConfig;
    }

    generateColumnsFromElements() {
        let self = this;
        let customDataCaptureView = this.customDataCaptureView;
        let columns = [
            {
                "alignment":       'center',
                "dataField":       'serialNum',
                "allowReordering": false,
                "caption":         this.vari[0].PIECE
            }
        ];
        if (customDataCaptureView) {
            for ( let i = 0; i < customDataCaptureView.length; i++ ) {
                if (customDataCaptureView[i].dataCaptureLevel == 'P') {
                    let column = {
                        "alignment":          'center',
                        "dataField":          customDataCaptureView[i].elementId,
                        "caption":            customDataCaptureView[i].label,
                        "dataType":           this.getColumnDataTypeByElement(customDataCaptureView[i].elementType),
                        "headerCellTemplate": (columnHeader, headerInfo) => {
                            columnHeader.append(self.$compile(`<br/><a href="#" ng-click="vm.openModalForPieceLevelElements(${headerInfo.column.dataField})">${customDataCaptureView[i].label}</a> <i class="glyphicon glyphicon-remove show-pointer" ng-click="vm.deleteElementGridClick(${headerInfo.column.dataField})"></i>`)(self.scope));
                        }
                    };
                    columns.push(column);
                }
            }
        }
        this.viewPieceGrid = columns.length > 1 ? true : false;
        return columns;
    }

    getColumnDataTypeByElement(elementType) {
        let columnType = null;
        switch (elementType) {
            case "date":
                columnType = elementType;
                break;
            case "datetime":
                columnType = elementType;
                break;
            case "number":
                columnType = elementType;
                break;
            case "checkbox":
                columnType = "boolean";
                break;
            default:
                columnType = "string";
                break;
        }
        return columnType;
    }

    prepareElementToDisplay( elementToView ) {
        elementToView.id = elementToView.elementId;
        elementToView.isRequired = elementToView.isRequired === "T" ? true : false;
        elementToView.mruCapable = elementToView.mruCapable === "T" ? true : false;
        elementToView.isReadOnly = this.screenIsViewOnly;
        elementToView.isVisible = elementToView.dataCaptureLevel == "O" ? true : false; //Hide piece level elements from screen. we need to display it in grid instead
        elementToView.canDelete = false;
        elementToView.isDataModified = false;
        if (elementToView.elementType === 'timeControlled') {
            elementToView.width = "col-xs-12 col-sm-8 col-md-8"; //default is 'col-xs-12 col-sm-6 col-md-4'
        } else if (elementToView.elementType === 'timeLapseEvent') {
            elementToView.width = "col-xs-12 col-sm-12 col-md-12";
        }
        //Convert String to JSON object
        if (elementToView.attributes && elementToView.elementType !== 'timeLapseEvent') {
            let lData = JSON.parse(elementToView.attributes);
            for (var key in lData) {
                elementToView[key] = lData[key];
            }
        }
        if (elementToView.elementType === 'input' || elementToView.elementType === 'number' || elementToView.elementType === 'spcDataEntry') {
            elementToView.isMachineCapable = elementToView.machineCapable == 'T';
        }

        if (elementToView.elementType === 'recordAsset') {
            let subElements = [];
            if (this.domain.recordAssetGroupsGridData && this.domain.recordAssetGroupsGridData.length > 0) {
                let groupNames = [];
                let groupsToShow = [];
                this.domain.recordAssetGroupsGridData.forEach(record => {
                    if (!groupNames.includes(record.groupName)) {
                        groupNames.push(record.groupName);
                        groupsToShow.push(record);
                    }
                });
                for (let i = 0; i < groupsToShow.length; i++) {
                    let elem = angular.copy(elementToView);
                    elem.required = groupsToShow[i].isRequired == 'T';
                    elem.drawRedBorder = elem.required;
                    elem.isReadOnly = this.screenIsViewOnly;
                    let label;
                    if (this.segmentRecord.assetInputType == 'assetNumber') {
                        label = this.vari[0].RECORD_ASSET_NUMBER_WHEN_USED;
                    } else if (this.segmentRecord.assetInputType == 'assetFamily') {
                        label = this.vari[0].RECORD_ASSET_FAMILY_WHEN_USED;
                    }
                    elem.label = label.replace('%1%', groupsToShow[i].groupName ? groupsToShow[i].groupName : '');
                    subElements.push(elem);
                }
            } else if (this.segmentRecord.assetInputType == 'undefined') {
                let elem = angular.copy(elementToView);
                elem.required = this.segmentRecord.required == 'T';
                subElements.push(elem);
            }
            elementToView.subElements = subElements;
        }

        if (elementToView.elementType === 'attachmentbarWithTextarea') {
            if (this.objectIsEmpty(lodash.get(elementToView, "attachmentSettings", null))) {
                elementToView.attachmentSettings = this.getAttachmentSettings();
            }
            elementToView.attachmentSettings.isViewOnly = this.screenIsViewOnly;
        }
    }

    getAttachmentSettings() {
        let attachmentSetting = {
            "isViewOnly":          this.screenIsViewOnly,
            "moduleType":          "G",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars(attachmentSetting);
        return attachmentSetting;
    }

    dataModified () {
        this.isDataModified = true;
        this.domain.saveDataDisable = false;
    }

    initUISortingOptions () {
        this.sortableOptionsCustomDataCaptureView = {
            "connectWith": '#CAIdentificationParentId .tipitem',
            'ui-floating': true,
            'cancel':      ".unsortable",
            "stop":        () => {
                this.dataModified();
            }
        };
    }

    initializeVariables () {
        this.operationRecord = this.domain.currentSelectedOperationRecord ? this.domain.currentSelectedOperationRecord : {};
        this.selectedElementType = "";
        this.label = "";
        this.numMinValue = "";
        this.numMaxValue = "";
        this.maxLimitTc = "";
        this.minLimitTc = "";
        this.maxlength = "";
        this.guiElementsPk = 0;
        this.defaultSelectedOption = "";
        this.isRequired = false;
        this.mruCapable = false;
        this.radioGroupOptions = "";
        this.dropDownOptions = "";
        this.elementTypes = [
            { "id": 'input', "name": this.vari[0].TEXT_FIELD },
            { "id": 'textarea', "name": this.vari[0].TEXT_BOX },
            { "id": 'attachmentbarWithTextarea', "name": this.vari[0].TEXT_BOX_WITH_ATTACHMENT },
            { "id": 'number', "name": this.vari[0].NUMERIC_FIELD },
            { "id": 'dropdown', "name": this.vari[0].DROPDOWN_SELECT },
            { "id": 'sectionHeader', "name": this.vari[0].SECTION_HEADER },
            { "id": 'radiogroup', "name": this.vari[0].RADIO_SELECT },
            { "id": 'date', "name": this.vari[0].DATE },
            { "id": 'timeControlled', "name": this.vari[0].TIME_CONTROLLED },
            { "id": 'spcDataEntry', "name": this.vari[0].SPC_DATA_ENTRY }
        ],
        this.selectedElementType = { "id": 'input', "name": this.vari[0].TEXT_FIELD }; //This sets the default value of the select in the ui

        if (this.operationRecord && this.operationRecord.allowEditPieceLevelData) {
            this.operationRecord.allowEditPieceLevelData = this.operationRecord.allowEditPieceLevelData == 'T' ? true : false;
        }

        if (!this.objectIsEmpty(this.domain.currentSelectedOperationRecord) && !!this.domain.currentSelectedOperationRecord.businessUnit) {
            this.getOpRequiredToolsGridList(this.domain.currentSelectedOperationRecord);
        }
    }

    clickPlus () {
        // this.initializeVariables();
        let findFormParams = {
            "appliesTo": "OPERATION"
        };
        openDataSegmentFindForm(this, false, findFormParams, this.$timeout, false, false, true);
    }

    openCustomElementEditingModal ( element ) {
        for ( let i = 0; i < this.elementTypes.length; i++ ) {
            if ( this.elementTypes[i].id == element.elementType ) {
                this.selectedElementType = this.elementTypes[i];
            }
        }
        this.guiElementsPk = element.guiElementsPk;
        this.label = element.label;
        this.isRequired = element.isRequired;
        this.mruCapable = element.mruCapable;
        this.maxlength = element.maxlength;
        this.numMaxValue = element.numMaxValue;
        this.numMinValue = element.numMinValue;
        this.maxLimitTc = element.maxLimitTc;
        this.minLimitTc = element.minLimitTc;
        this.defaultSelectedOption = element.defaultSelectedOption;
        this.radioGroupOptions = element.radioGroupOptions && element.radioGroupOptions.length > 0 ? element.radioGroupOptions.join() : "";
        this.dropDownOptions = element.dropdownselection && element.dropdownselection.length > 0 ? element.dropdownselection.join() : "";
        angular.element( '#addCustomElement' ).modal( 'show' );
    }

    deleteElementGridClick(elementId) {
        if (this.screenIsViewOnly) {
            return;
        }
        for ( var i = 0; i < this.customDataCaptureView.length; i++ ) {
            if ( this.customDataCaptureView[i] && this.customDataCaptureView[i].elementId === elementId ) {
                this.deleteElement(this.customDataCaptureView[i]);
                break;
            }
        }
    }

    deleteElement ( element, confirm ) {
        if ( confirm ) {
            for ( var i = 0; i < this.customDataCaptureView.length; i++ ) {
                if ( this.customDataCaptureView[i] && this.customDataCaptureView[i].elementId === element.elementId ) {
                    this.customDataCaptureView.splice( i, 1 );
                    break;
                }
            }
            let tempTimeLapseEvent = this.originalTimeLapseEvents.find(x => x.elementId === element.elementId);
            if ( tempTimeLapseEvent ) {
                this.originalTimeLapseEvents.splice( this.originalTimeLapseEvents.indexOf(tempTimeLapseEvent), 1 );
            }
            angular.element( '#customElementDeleteConfirm' ).modal( 'hide' );
            //Update the Piece Level grid
            let updatedColumns = this.generateColumnsFromElements();
            let dataGrid = getGridInstance(this.pieceLevelDataCaptureGridContainer);
            if (dataGrid) {
                dataGrid.option("columns", updatedColumns);
            }
            if (this.customDataCaptureView.length == 0) {
                this.originalOperationAllowEditPieceLevelData = angular.copy(this.operationRecord.allowEditPieceLevelData);
                this.operationRecord.allowEditPieceLevelData = false;
                this.disableEditPieceLevelData = true;
            } else {
                let pieceDataAvailable = false;
                for ( let i = 0; i < this.customDataCaptureView.length; i++ ) {
                    if (this.customDataCaptureView[i].dataCaptureLevel === 'P') {
                        pieceDataAvailable = true;
                    }
                }
                if (!pieceDataAvailable) {
                    this.originalOperationAllowEditPieceLevelData = angular.copy(this.operationRecord.allowEditPieceLevelData);
                    this.operationRecord.allowEditPieceLevelData = false;
                    this.disableEditPieceLevelData = true;
                }
            }
            this.dataModified();
        } else {
            this.elemetToDelete = element;
            angular.element( '#customElementDeleteConfirm' ).modal( 'show' );
        }
    }

    openAssetFamilyFindForm () {
        angular.element( '#assetFamilyQuery' ).modal( 'show' );
        openAssetFamilyFindForm(this);
    }

    assetFamilyFindFormGridClickOK(selectedRows) {
        angular.element( '#assetFamilyQuery' ).modal( 'hide' );
        if (selectedRows && selectedRows.length > 0) {
            this.updateAssetValueInGrid(selectedRows[0].toolFamily);
        }
    }

    openAssetNumberFindForm() {
        angular.element( '#assetNumberQuery' ).modal( 'show' );
        openAssetNumberFindForm(this);
    }

    assetNumberFindFormGridClickOK(rows) {
        angular.element( '#assetNumberQuery' ).modal( 'hide' );
        if (rows && rows.length > 0) {
            this.updateAssetValueInGrid(rows[0].toolNum);
        }
    }

    setAssetSegmentPromptInputLabel() {
        let dataGrid = getGridInstance(this.recordAssetGroupsGridContainer);
        if (this.segmentRecord.assetInputType === 'assetNumber') {
            if (dataGrid) {
                dataGrid.columnOption("assetValue", "caption", this.vari[0].ASSET_NUMBER_TO_CAPTURE);
            }
            this.assetTypePromtLabel = this.vari[0].ASSET_NUMBER_TO_CAPTURE;
            this.assetTypePromtHeader = this.vari[0].PLEASE_ENTER_ASSET_NUMBERS_TO_CAPTURE;
        } else if (this.segmentRecord.assetInputType === 'assetFamily') {
            if (dataGrid) {
                dataGrid.columnOption("assetValue", "caption", this.vari[0].ASSET_FAMILY_TO_CAPTURE);
            }
            this.assetTypePromtLabel = this.vari[0].ASSET_FAMILY_TO_CAPTURE;
            this.assetTypePromtHeader = this.vari[0].PLEASE_ENTER_ASSET_FAMILIES_TO_CAPTURE;
        } else {
            this.assetTypeLabel = '';
            this.assetTypePromtHeader = '';
        }
    }

    // saveAssetDataSegment(newElementToAdd) {
    //     let params = {
    //         ...newElementToAdd,
    //         "loginId": this.userData.loginId,
    //     };
    //     if (this.segmentRecord.assetInputType === "assetNumber") {
    //         params.assetNumber = this.segmentRecord.assetNumber;
    //     } else if (this.segmentRecord.assetInputType === "assetFamily") {
    //         params.assetFamily = this.segmentRecord.assetFamily;
    //     }
    //     this.dataService.createOrUpdateCustomElement(params).then(data => {
    //         let message = data.data.message;
    //         if (message) {
    //             this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
    //             angular.element( '#operationCustomDataCaptureWarningModal' ).modal( 'show' );
    //         } else {
    //             angular.element('#opCodeAssetTypeDataSegmentModal').modal('hide');
    //             this.prepareElementToDisplay( newElementToAdd );
    //             this.customDataCaptureView.push( newElementToAdd );
    //             this.loadUILayout();
    //             this.loadPieceLevelDataCaptureGrid();
    //             this.dataModified();
    //         }
    //     });
    // }

    assetPromptClickOk() {
        if (this.domain.recordAssetGroupsGridData.some(item => this.isNullOrEmpty(item.assetValue))) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ADD_MISSING_ASSET_INFO"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }
        angular.element('#opCodeAssetTypeDataSegmentModal').modal('hide');
        let newElementToAdd = angular.copy(this.assetSegmentRecordToAdd);
        newElementToAdd.attributes = JSON.stringify(this.segmentRecord);
        this.prepareElementToDisplay(newElementToAdd);
        this.customDataCaptureView.push(newElementToAdd);
        this.loadUILayout();
        this.loadPieceLevelDataCaptureGrid();
        this.dataModified();
    }

    dataSegmentFindFormGridClickOK (selectedRows) {
        let selectedElements = selectedRows.length > 0 ? selectedRows : null;
        if ( selectedElements ) {
            for (let i = 0; i < selectedElements.length; i++) {
                let duplicateElement = this.isDuplicateDataSegment(selectedElements[i]);
                let isTimeDurationElementAlreadyExist = this.customDataCaptureView.find(x => x.elementType === 'timeControlled');
                if ( duplicateElement ) {
                    this.warningMessage = this.vari[0].DUPLICATE_DATA_SEGMENT_IN_OPERATION;
                    angular.element( '#operationCustomDataCaptureWarningModal' ).modal( 'show' );
                } else if ( selectedElements[i].elementType === 'timeControlled' && isTimeDurationElementAlreadyExist ) {
                    this.warningMessage = this.vari[0].CAN_NOT_ADD_MORE_THAN_ONE_TIME_ELEMENT;
                    angular.element( '#operationCustomDataCaptureWarningModal' ).modal( 'show' );
                } else {
                    let newElementToAdd = angular.copy( selectedElements[i] );
                    if (newElementToAdd.elementType === 'sectionHeader') {
                        newElementToAdd.isRequired = 'F';
                    } else {
                        newElementToAdd.isRequired = 'T';
                    }
                    if (newElementToAdd.elementType === 'recordAsset') {
                        this.processRecordAssetGroupInfo(newElementToAdd);
                        if (this.segmentRecord.assetInputType != "undefined") {
                            let showAssetTypeDataSegmentModal = this.domain.recordAssetGroupsGridData.some(item => this.isNullOrEmpty(item.assetValue));
                            if (showAssetTypeDataSegmentModal) {
                                this.setAssetSegmentPromptInputLabel();
                                angular.element('#opCodeAssetTypeDataSegmentModal').modal('show');
                                continue;
                            }
                        }
                    }

                    if (newElementToAdd.elementType === 'timeLapseEvent') {
                        this.prepareTimeLapseEvent(newElementToAdd, true);
                    } else {
                        this.prepareElementToDisplay( newElementToAdd );
                        this.customDataCaptureView.push( newElementToAdd );

                        if (newElementToAdd.elementType === 'customDataCalculation') {
                            if (newElementToAdd.customGrid) {
                                this.customDataCalcGridData[newElementToAdd.elementId] = newElementToAdd.customGrid;
                            } else {
                                this.customDataCalcGridData[newElementToAdd.elementId] = [];
                            }
                        }
                        //Update the Piece Level grid
                        if (newElementToAdd.dataCaptureLevel == 'P') {
                            this.disableEditPieceLevelData = false;
                        }
                        this.loadUILayout();
                        this.loadPieceLevelDataCaptureGrid();
                        // let updatedColumns = this.generateColumnsFromElements();
                        // let dataGrid = getGridInstance(this.pieceLevelDataCaptureGridContainer);
                        // if (!dataGrid) {
                        //     // TODO
                        //     this.loadPieceLevelDataCaptureGrid();
                        //     dataGrid = getGridInstance(this.pieceLevelDataCaptureGridContainer);
                        // }
                        // dataGrid.option("columns", updatedColumns);
                        this.dataModified();
                    }
                }
            }
        }
    }

    prepareTimeLapseEvent (timeLapseEvent, isNew, index) {
        timeLapseEvent.attributes = JSON.parse(timeLapseEvent.attributes);
        let dataSegments = [];
        this.timeLapseEventListData = [];
        this.operationCodes = [];

        this.getDataSegments().then( data => {
            //find segments by matching element Id
            for (var i = 0; i < timeLapseEvent.attributes.length; i++) {
                let element = timeLapseEvent.attributes[i];
                let segment = data.find(x => x.guiElementsPk === element.elementsPk);
                if ( segment ) {
                    segment = angular.copy(segment);
                    if ( element.warnMinutes )
                        segment.warnMinutes = element.warnMinutes;
                    if ( element.warnPriorToFailure )
                        segment.warnPriorToFailure = element.warnPriorToFailure;
                    if ( element.minDuration )
                        segment.minDuration = element.minDuration;
                    if ( element.maxDuration )
                        segment.maxDuration = element.maxDuration;

                    segment.stepOrder = null;
                    segment.subStepOrder = null;
                    segment.operationCodeEvaluated = null;
                    segment.operationCodeCollectionPk = i > 0 ? this.operationRecord.goperationPk : null;
                    segment.attributes = typeof segment.attributes == 'string' ? JSON.parse(segment.attributes) : segment.attributes;
                    dataSegments.push(segment);
                }
            }

            if (dataSegments.length) {
                this.getOperationCodes().then( data => {
                    this.operationCodeCollections = data;
                    if (this.objectIsEmpty(this.mdManufacturingPlanDomain)
                    || this.objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)) {
                        this.operationCodeCollections.push({
                            "operationCodeCollectionPk": this.domain.currentSelectedOperationRecord.goperationPk,
                            "operationCode":             this.domain.currentSelectedOperationRecord.operationCode
                        });
                    }
                    timeLapseEvent.attributes = dataSegments;

                    if ( isNew ) {
                        this.prepareElementToDisplay( timeLapseEvent );
                        this.dataModified();
                        this.customDataCaptureView.push( timeLapseEvent );
                        this.prepareTimeLapseGridConfig(timeLapseEvent);
                    } else {
                        this.getOperationTimeLapseData(this.operationRecord.goperationPk, timeLapseEvent.guiElementsPk).then(data=>{
                            let attributes = timeLapseEvent.attributes;

                            for (let i = 0; i < attributes.length; i++) {
                                let segment = data.find(x => x.dataSegmentPk === attributes[i].guiElementsPk);
                                if (segment) {
                                    attributes[i].stepOrder = segment.stepOrder;
                                    attributes[i].subStepOrder = segment.subStepOrder;
                                    attributes[i].operationCodeCollectionPk = segment.operationCodeCollectionPk;

                                    if ( i > 0 ) {
                                        attributes[i].operationCodeEvaluated = attributes[0].operationCodeCollectionPk;
                                    }
                                }
                            }

                            for ( let i = 0; i < this.customDataCaptureView.length ;i++) {
                                if (this.customDataCaptureView[i].guiElementsPk == timeLapseEvent.guiElementsPk) {
                                    this.customDataCaptureView[i] = timeLapseEvent;
                                    break;
                                }
                            }
                            this.prepareTimeLapseGridConfig(timeLapseEvent);
                        });
                    }
                });
            }
        });
    }

    prepareTimeLapseGridConfig(timeLapseEvent) {
        this.originalTimeLapseEvents.push( angular.copy(timeLapseEvent) );
        timeLapseEvent.timeLapseEventListGridConainer = this.enums.TIME_LAPSE_EVENT_LIST_GRID_CONTAINER;
        timeLapseEvent.timeLapseEventListGenericName = this.enums.TIME_LAPSE_EVENT_LIST_GENERIC_NAME;
        timeLapseEvent.timeLapseEventListGridConfig = this.getTimeLapseEventListGridConfig(timeLapseEvent);
    }

    addCustomElement () {
        let newElement = {};
        newElement.moduleName = "SN";
        newElement.moduleFk = this.operationRecord.goperationPk;
        newElement.moduleRev = this.operationRecord.revision;
        newElement.guiElementsPk = this.guiElementsPk;
        newElement.loginId = this.userData.loginId;
        newElement.elementType = this.selectedElementType.id;
        newElement.label = this.label;
        newElement.isVisible = true;
        newElement.canDelete = true;
        newElement.isRequired = this.isRequired;
        newElement.mruCapable = this.mruCapable;
        newElement.maxlength = this.maxlength;
        newElement.numMaxValue = this.numMaxValue;
        newElement.numMinValue = this.numMinValue;
        newElement.maxLimitTc = this.maxLimitTc;
        newElement.minLimitTc = this.minLimitTc;
        newElement.defaultSelectedOption = this.defaultSelectedOption;
        newElement.radioGroupOptions = this.radioGroupOptions.split( ',' );
        newElement.dropdownselection = this.dropDownOptions.split( ',' );

        //Prepare data to send to server-- start
        let params = angular.copy( newElement );
        //create clob---Start
        let customAttributes = {};
        if ( this.maxlength ) {
            customAttributes.maxlength = this.maxlength;
        }
        if ( this.numMaxValue ) {
            customAttributes.numMaxValue = this.numMaxValue;
        }
        if ( this.numMinValue ) {
            customAttributes.numMinValue = this.numMinValue;
        }
        if ( this.maxLimitTc || this.maxLimitTc == 0) {
            customAttributes.maxLimitTc = this.maxLimitTc;
        }
        if ( this.minLimitTc || this.minLimitTc == 0) {
            customAttributes.minLimitTc = this.minLimitTc;
        }
        if ( this.defaultSelectedOption ) {
            customAttributes.defaultSelectedOption = this.defaultSelectedOption;
        }
        if ( this.radioGroupOptions ) {
            customAttributes.radioGroupOptions = this.radioGroupOptions.split( ',' );
        }
        if ( this.dropDownOptions ) {
            customAttributes.dropdownselection = this.dropDownOptions.split( ',' );
        }
        params.attributes = JSON.stringify( customAttributes );
        //create clob---End
        params.isRequired = newElement.isRequired ? "T" : "F";
        params.mruCapable = newElement.mruCapable ? "T" : "F";
        //Prepare data to send to server-- end
        this.operationCustomDataCaptureService.updateElement( params ).then( data => {
            let message = data.message;
            if ( message ) {
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element( '#operationCustomDataCaptureWarningModal' ).modal( 'show' );
            } else {
                if ( data.customRecordDetail ) {
                    this.enableCustomDataCaptureOriginal = data.customRecordDetail.enableCustomDataCapture === 'T' ? true : false;
                    this.dateModified = data.customRecordDetail.dateModified;
                    this.whoModified = data.customRecordDetail.whoModified;
                    this.customRecordRev = data.customRecordDetail.revision;
                }
                let isNewElement = newElement.guiElementsPk ? false : true;
                if ( data.element ) {
                    newElement.guiElementsPk = data.element.guiElementsPk;
                    newElement.id = data.element.elementId;
                }
                if ( isNewElement ) {
                    // Add only if it's new
                    this.customDataCaptureView.push( newElement );
                } else {
                    //Replace with existing
                    for ( var i = 0; i < this.customDataCaptureView.length; i++ ) {
                        if ( this.customDataCaptureView[i].guiElementsPk === params.guiElementsPk ) {
                            this.customDataCaptureView[i] = newElement;
                            break;
                        }
                    }
                }
                this.initializeVariables();
            }
            angular.element( '#addCustomElement' ).modal( 'hide' );
        } );
    }

    cancelChanges () {
        this.enableCustomDataCapture = angular.copy( this.enableCustomDataCaptureOriginal );
        this.customDataCaptureView = angular.copy( this.originalCustomDataCaptureView );
        this.operationRecord.allowEditPieceLevelData = angular.copy( this.originalOperationAllowEditPieceLevelData );
        this.loadPieceLevelDataCaptureGrid();
        this.isDataModified = false;
        this.domain.saveDataDisable = true;
        if ( angular.equals( this.operationRecord, {} ) ) {
            this.setScreenViewOnly();
        }
        this.disableEditPieceLevelData = true;
        this.loadElements();
    }

    /** Load Ui layout from database. If there is not configuration exist in database it will load default config. */
    loadUILayout () {
        let operationCode = this.operationRecord.operationCode;
        let revision = this.operationRecord.revision;
        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     operationCode,
            "typeRev":      revision,
            "businessUnit": this.userData.businessUnit
        };
        super.loadUILayout( params ).then( result =>{
            if ( result && angular.isString( result.layoutObject ) ) {
                let uiLayoutObj = angular.fromJson( result.layoutObject );
                if ( uiLayoutObj ) {
                    $log.info( "Loading custom layout from server" );
                    let allSavedElements = super.createAndLoadLookUpMap( [ uiLayoutObj.customDataCaptureView ] );
                    let allDefaultElements = super.createAndLoadLookUpMap( [ this.customDataCaptureView ] );
                    if ( uiLayoutObj.customDataCaptureView ) {
                        this.customDataCaptureView = this.mergeUiLayout( uiLayoutObj.customDataCaptureView, this.customDataCaptureView, allSavedElements, allDefaultElements );
                    }
                }
            }
            this.$timeout( () => { }, 0); // sync only
        } );
    }

    setScreenViewOnly () {
        this.screenIsViewOnly = true;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        super.setScreenViewOnly( [ this.customDataCaptureView ] );
    }

    saveConfiguration () {
        let operationCode = this.operationRecord.operationCode;
        let revision = this.operationRecord.revision;
        let customDataCaptureView = this.getViewWithoutDataSources( this.customDataCaptureView );

        let uiLayout = { "customDataCaptureView": customDataCaptureView };
        let uiLayoutString = angular.toJson( uiLayout ); //Angular toJson strips out any $$ properties.

        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     operationCode,
            "typeRev":      revision,
            "businessUnit": this.userData.businessUnit,
            "layoutObject": uiLayoutString
        };
        $log.info( "UI Layout save obj:", params );
        super.saveUILayout( params ).then( result =>{
            if ( result.message ) {
                this.warningMessage = "Error saving UI Layout. The layout was not saved. Error is: " + result.message;
                angular.element( '#warningMess' ).modal( 'show' );
            }
        } );
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.isDataModified ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#operationCustomDataCaptureWarningModal' ).modal( 'show' );
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                super.cleanup();
                this.saveData();
                doLogout = false;
                break;
        }
        return doLogout;
    }

    getTimeLapseEventListGridConfig(selectedRow) {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.operationCustomDataCaptureService.getTimeLapseEventListColumns(this.vari[0]);
        gridConfig['filterRow'] = {
            "visible": false
        };
        gridConfig['groupPanel'] = {
            "visible": false
        };
        gridConfig.editing = {
            "mode":          'cell',
            'allowUpdating': !this.screenIsViewOnly,
        };
        gridConfig.sorting = {
            "mode": "none"
        };
        gridConfig.headerFilter =  {
            "visible":     false,
            "allowSearch": false
        };
        gridConfig.allowColumnReordering = false;

        let self = this;
        let superCustomizeColumns = gridConfig.customizeColumns;

        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns( columns );
            $.each(columns, function (index, col) {
                if (col.dataField === 'operationCodeCollectionPk') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.operationCodeCollections
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'operationCodeCollectionPk',
                        "displayExpr": 'operationCode'
                    };
                } else if (col.dataField === 'operationCodeEvaluated') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.operationCodeCollections
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'operationCodeCollectionPk',
                        "displayExpr": 'operationCode'
                    };
                }
            });
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.parentType === "dataRow" && e.dataField === "operationCodeCollectionPk") {
                if (e.row.data.elementType == 'timeLapseEvent') {
                    e.editorOptions.readOnly = true;
                } else if (e.row.data.elementType === "datetime") {
                    var valueChangedSuper = e.editorOptions.onValueChanged;
                    e.editorOptions.onValueChanged = (args) => {
                        selectedRow.attributes.forEach(element => {
                            if (element.elementType === 'timeLapseEvent') {
                                element.operationCodeEvaluated = args.value;
                            }
                        });
                        valueChangedSuper(args);
                    };
                }
            }
        };

        gridConfig.onCellPrepared = (e) => {
            if (e.row && e.column.dataField == 'label' && e.data.elementType == 'timeLapseEvent') {
                e.cellElement.addClass('readonly');
                let fieldHtml = "<div>" + (e.displayValue || "") + "</div>";
                e.cellElement.html(fieldHtml);
            }
        };

        gridConfig.onRowUpdating = e => {
            console.log(e);
            selectedRow.isDataModified = true;
            this.isDataModified = true;
        };

        gridConfig['height'] = 400;
        return gridConfig;
    }

    cancelTimeLapseEventChanges (timeLapseDataSegmentPK) {
        let originalTimeLapseDataSegment = this.originalTimeLapseEvents.find(x => x.guiElementsPk === timeLapseDataSegmentPK);

        for ( var i = 0;i < this.customDataCaptureView.length;i++ ) {
            if (this.customDataCaptureView[i].guiElementsPk === timeLapseDataSegmentPK) {
                this.customDataCaptureView[i].attributes = angular.copy(originalTimeLapseDataSegment.attributes);
                this.customDataCaptureView[i].isDataModified = false;
            }
        }

        var isModified = false;
        this.originalTimeLapseEvents.forEach(event => {
            for ( var i = 0;i < this.customDataCaptureView.length;i++ ) {
                if (this.customDataCaptureView[i].guiElementsPk === event.guiElementsPk && this.customDataCaptureView[i].isDataModified) {
                    isModified = true;
                }
            }
        });

        this.isDataModified = isModified || this.isDataModified;
    }

    checkValidity(customDataCaptureView) {
        let warningMessage = "";
        let error = false;

        for (let i = 0;i < customDataCaptureView.length;i++) {
            if (customDataCaptureView[i].elementType === 'timeLapseEvent') {
                let attributes = customDataCaptureView[i].attributes;
                for (var j = 0; j < attributes.length; j++) {
                    if ( !attributes[j].operationCodeCollectionPk ) {
                        warningMessage = this.vari[0].PLEASE_ENTER_AN_OPERATION_CODE_COLLECTION_VALUE_BEFORE_CONTINUING;
                        error = true;
                    } else if ( !attributes[j].stepOrder ) {
                        warningMessage = this.vari[0].PLEASE_ENTER_AN_STEP_ORDER_VALUE_BEFORE_CONTINUING;
                        error = true;
                    } else if ( !attributes[j].subStepOrder ) {
                        warningMessage = this.vari[0].PLEASE_ENTER_AN_SUB_STEP_ORDER_VALUE_BEFORE_CONTINUING;
                        error = true;
                    }

                    if ( error ) {
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        break;
                    }
                }
                if ( error )
                    break;
            }
        }

        return !error;
    }

    saveTimeLapseEventChanges (operationTimeLapseDataList) {
        let params = {
            "timeLapseEventData": operationTimeLapseDataList
        };

        return this.dataService.saveOperationTimeLapseData(params).then(data => {
            $log.info('routingList: ', data);
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element('#generalRoutingOpWarningModal').modal('show');
            } else {
                return data;
            }
        });
    }

    getDataSegments() {
        let params = {
            "businessUnit": this.userData.businessUnit,
        };

        return this.dataService.findCustomElement(params).then(data =>{
            let dataSegmentListGridData = [];
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                dataSegmentListGridData = data.data.customElements;
            }
            return dataSegmentListGridData;
        });
    }

    getOperationCodes() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };

        // get plan related op codes
        if (!this.objectIsEmpty(this.mdManufacturingPlanDomain)
            && !this.objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)) {
            params.planNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber;
            params.planRevision = this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision;
        }

        return this.dataService.getRoutingOpCodes(params).then(data => {
            $log.info('routingList: ', data);
            let temp = [];
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element('#generalRoutingOpWarningModal').modal('show');
            } else {
                temp = data.data.operationList.map(item => {
                    item.operationCodeCollectionPk = item.goperationPk;
                    delete item.goperationPk;
                    return item;
                });
            }
            return temp;
        });
    }

    getOperationTimeLapseData(gOperationPk, gUiElementPk) {
        let params = {
            "gOperationPk": gOperationPk,
            "gUiElementPk": gUiElementPk,
            "businessUnit": this.userData.businessUnit
        };

        if (!this.objectIsEmpty(this.mdManufacturingPlanDomain)
            && !this.objectIsEmpty(this.mdManufacturingPlanDomain.currentSelectedRecord)) {
            params.planNumber = this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber;
            params.planRevision = this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision;
        }

        return this.dataService.getOperationTimeLapseData(params).then(data => {
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element('#generalRoutingOpWarningModal').modal('show');
            } else {
                return data.data.timeLapseEventData;
            }
        });
    }

    initializeCustomVariable() {
        this.retrievalMethods = [
            {
                "method": "Entry"
            },
            {
                "method": "Formula"
            },
            {
                "method": "Polling"
            },
            {
                "method": "Static"
            }
        ];
        this.customDataCalcGridData = {};
        this.customDataCalcGridContainer = "opCodeCustomDataCalcGridContainer";
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig(this);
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
                "dataField":    'displayOrder',
                "allowEditing": true,
                "caption":      lang.DISPLAY_ORDER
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
                "alignment": 'center',
                "dataField": 'valueDesc',
                "caption":   lang.VALUE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": "retrievalMethod",
                "caption":   lang.RETRIEVAL_METHOD,
                "lookup":    {
                    "dataSource":  this.retrievalMethods,
                    "valueExpr":   "method",
                    "displayExpr": "method"
                },
            },
            {
                "alignment": 'center',
                "dataField": 'deviceId',
                "caption":   lang.DEVICE_ID
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMin',
                "caption":   lang.TOLERANCE_MIN
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMax',
                "caption":   lang.TOLERANCE_MAX
            },
            {
                "alignment": 'center',
                "dataField": 'formula',
                "caption":   lang.FORMULA,
                "minWidth":  300
            }
        ];
        return columns;
    }

    getCustomDataCalcGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getCustomDataCalcGridColumns(this.vari ? this.vari[0] : {});
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': !this.screenIsViewOnly
        };

        gridConfig['filterRow'] = {
            "visible": false
        };

        gridConfig['groupPanel'] = {
            "visible": false
        };

        gridConfig.sorting = {
            "mode": "none"
        };

        gridConfig.headerFilter =  {
            "visible":     false,
            "allowSearch": false
        };

        gridConfig['selection'] = { "mode": 'single' };

        gridConfig['editing'] =  { "mode": 'cell' };

        gridConfig.onContentReady = ( e ) => {
            this.customDataCalcGridInstance = e.component;
        };

        gridConfig['onEditorPreparing'] = (e) => {
            if (e.row && e.row.data) {
                e.component.selectRowsByIndexes([ e.row.dataIndex ]);
                if (e.row.data.finalChekbox == "F") {
                    if (e.dataField == "retrievalMethod") {
                        e.editorOptions.readOnly = false;
                    } else if (e.dataField == "deviceId") {
                        if (e.row.data.retrievalMethod == "Entry" || e.row.data.retrievalMethod == "Formula") {
                            e.editorOptions.readOnly = true;
                        } else {
                            e.editorOptions.readOnly = false;
                        }
                    } else if (e.dataField == "formula") {
                        if (e.row.data.retrievalMethod != "Formula") {
                            e.editorOptions.readOnly = true;
                        }
                    }
                } else {
                    e.row.data.retrievalMethod = "Formula";
                    if (e.dataField == "retrievalMethod" || e.dataField == "deviceId") {
                        e.editorOptions.readOnly = true;
                    } else if (e.dataField == "formula") {
                        e.editorOptions.readOnly = false;
                    }
                }
            }
        };

        gridConfig.onRowClick = ( e ) => {

        };

        gridConfig['onRowUpdated'] = (e) => {

        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }

    getListInvItemNumberGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.operationCustomDataCaptureService.getInvItemNumberGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 200;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            this.invItemNumberGridData = e.component.getVisibleRows().map(row => row.data);
            if (self.invItemNumberGridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.currentInvItemNumberSelectedRecord;
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.currentInvItemNumberSelectedRecord = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows(this.currentInvItemNumberSelectedRecord, false);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.currentInvItemNumberSelectedRecord = e.component.getSelectedRowsData()[0];
        };

        gridConfig.onRowClick = (e) => {
        };
        return gridConfig;
    }

    setAssetRecordSpecData(elementToView) {
        if (elementToView.elementType === 'recordAsset') {
            let elementAttributes = JSON.parse(elementToView.attributes);
        }
    }

    isDuplicateDataSegment(selectedElement) {
        return this.customDataCaptureView.find(x => {
            if (x.elementId === selectedElement.elementId) {
                return true;
            } else {
                return false;
            }
        });
    }

    getRecordAssetGroupsGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'groupName',
                "allowEditing": false,
                "caption":      lang.GROUP_NAME
            },
            {
                "alignment":    'center',
                "dataField":    'groupNo',
                "allowEditing": false,
                "caption":      lang.GROUP
            },
            {

                "alignment":    'center',
                "dataField":    'assetValue',
                "allowEditing": !this.screenIsViewOnly,
                "caption":      lang.ASSET_NUMBER_TO_CAPTURE
            },
            {
                "alignment":          'center',
                "dataField":          'isRequired',
                "dataType":           "boolean",
                "allowEditing":       false,
                "caption":            lang.REQUIRED,
                "calculateCellValue": function (data) {
                    let cellvalue = data.isRequired == 'T' ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                },
            }
        ];
        return columns;
    }

    getRecordAssetGroupsGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getRecordAssetGroupsGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': '!vm.screenIsViewOnly'
        };
        gridConfig['editing'] =  { "mode": 'cell' };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'assetValue') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.assetValue) {
                            container.append(`${options.data.assetValue} `);
                        } else {
                            container.append(` `);
                        }
                        if (!self.screenIsViewOnly) {
                            if (self.segmentRecord && self.segmentRecord.assetInputType === 'assetNumber') {
                                container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openAssetNumberFindForm()"></i>`)(self.scope));
                            } else if (self.segmentRecord && self.segmentRecord.assetInputType === 'assetFamily') {
                                container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openAssetFamilyFindForm()"></i>`)(self.scope));
                            }
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.assetValue,
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value : '');
                                }
                            });
                        if (!self.screenIsViewOnly) {
                            if (self.segmentRecord && self.segmentRecord.assetInputType === 'assetNumber') {
                                let template = "";
                                template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                                style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openAssetNumberFindForm()">`;
                                template += `</i>`;
                                cellElement.append(self.$compile(template)(self.scope));
                            } else if (self.segmentRecord && self.segmentRecord.assetInputType === 'assetFamily') {
                                let template = "";
                                template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                                style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openAssetFamilyFindForm()">`;
                                template += `</i>`;
                                cellElement.append(self.$compile(template)(self.scope));
                            }
                        }
                    };
                }
            });
        };

        gridConfig.onCellClick = (e) => {
            if (e.rowIndex != null) {
                this.selectedRecordAssetRowIndex = e.rowIndex;
                e.component.selectRowsByIndexes(e.rowIndex);
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.rowIndex != null) {
                e.component.selectRowsByIndexes(e.rowIndex);
            }
        };

        gridConfig.onRowUpdating = (e) => {
            $log.info('onRowUpdating', e);
            if (e.newData.assetValue) {
                this.validateAssetValue(e.newData.assetValue);
            }
        };

        gridConfig['height'] = 250;

        return gridConfig;
    }

    validateAssetValue(assetValue) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "elementType":  "recordAsset"
        };
        if (this.segmentRecord.assetInputType === 'assetNumber') {
            params.assetNumber = assetValue;
        } else if (this.segmentRecord.assetInputType === 'assetFamily') {
            params.assetFamily = assetValue;
        }
        this.dataService.validateAssetNumberOrFamily(params).then(result => result.data).then(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                this.domain.recordAssetGroupsGridData[this.selectedRecordAssetRowIndex].assetValue = "";
            }
        });
    }

    processRecordAssetGroupInfo(newElementToAdd) {
        this.assetSegmentRecordToAdd = newElementToAdd;
        this.segmentRecord = JSON.parse(newElementToAdd.attributes);
        this.recordAssetGroupsGridConfig = this.getRecordAssetGroupsGridConfig(this);
        this.domain.recordAssetGroupsGridData = this.segmentRecord.recordAssetGroupsGrid ? this.segmentRecord.recordAssetGroupsGrid : [];
    }

    updateAssetValueInGrid(value) {
        let datagrid = getGridInstance(this.recordAssetGroupsGridContainer);
        let currentSelectedRecordInGrid = datagrid.getSelectedRowsData()[0];
        let actualIndex = this.domain.recordAssetGroupsGridData.findIndex(item => item.rowId == currentSelectedRecordInGrid.rowId);
        if (actualIndex != -1) {
            this.domain.recordAssetGroupsGridData[actualIndex].assetValue = value;
            datagrid.selectRowsByIndexes(this.selectedRecordAssetRowIndex);
        }
    }
}

export default OperationCustomDataCaptureController;
