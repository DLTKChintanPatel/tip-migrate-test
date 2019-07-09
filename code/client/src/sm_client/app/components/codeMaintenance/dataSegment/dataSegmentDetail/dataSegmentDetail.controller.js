// LINT_TAG E4FDB408766C224959FA99130C80DEECB5373885A040BC0AB85397CF34239366
'use strict';
import $log from 'hlog';
import DataSegmentController from './../dataSegment.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../grid/grid.controller';
import { openInventoryItemNumberFindForm } from '../../../common/inventoryItemNumberFindForm/inventoryItemNumberFindForm.controller';

class DataSegmentDetailController extends DataSegmentController {
    constructor(dataSegmentDetailService, dataService, $state, datasegmentdomain, $stateParams, $q, $scope, $location, $timeout, datasegmentservice, messageDialogBoxService) {
        super('dataSegmentDetail', dataService, datasegmentdomain, dataSegmentDetailService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.dataSegmentDetailService = dataSegmentDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.messageDialogBoxService = messageDialogBoxService;
        this.dataSegmentService = datasegmentservice;
        this.domain = datasegmentdomain;
        this.dataSegmentHistoryGridContainer = this.enums.DATA_SEGMENT_HISTORY_GRID_CONTAINER;
        this.dataSegmentHistoryGenericName = this.enums.DATA_SEGMENT_HISTORY_GENERIC_NAME;
        this.invItemNumberGridContainer = this.enums.DATA_SEGMENT_INVENTORY_GRID_CONTAINER;
        this.invItemNumberGridGenericName = this.enums.DATA_SEGMENT_INVENTORY_GRID_GENERIC_NAME;
        this.timeLapseEventListGridConainer = this.enums.TIME_LAPSE_EVENT_LIST_GRID_CONTAINER;
        this.timeLapseEventListGenericName = this.enums.TIME_LAPSE_EVENT_LIST_GENERIC_NAME;
        this.timeLapseEventListData = [];
        this.invItemNumberGridData = [];
        this.currentInvItemNumberSelectedRecord = {};
        this.submitData = {};
        this.invItemNumberGridConfig = this.getListInvItemNumberGridConfig(this);
        this.methods = [ '%', 'F' ];
        this.methodDescs = { '%': this.vari[0].PERCENTAGE, 'F': this.vari[0].FIXED_SIZE };
        this.methodDesc = '';
        super.activate();
        this.segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
        this.loadData();
        this.redirectToState = $stateParams.redirectToState;
        let self = this;
        this.newRecord = false;
        this.isFirstTimeLapseRow = true;
        this.nextTimeLapseId = 1;
        this.isTimeLapseRowInserting = false;
        this.loadTimeLapseEventListGrid();
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
            self.segmentTypeList = self.dataSegmentService.getSegmentTypeList(self.vari[0]);
        });
        $scope.$on('SEGMENT_RECORD_CHANGED', function (event, arg) {
            self.loadData();
        });
        $scope.$on('SAVE_DATA', function (event, arg) {
            self.addCustomElement();
        });
        $scope.$on('CANCEL_DATA', function (event, arg) {
            self.cancelChanges();
        });
        $scope.$on('CREATE_SEGMENT', function (event, arg) {
            self.initNew();
        });
        $scope.$on('DELETE_SEGMENT', function (event, arg) {
            self.deleteCustomElement();
        });
        if ($stateParams.initNew) {
            self.initNew();
        }
        this.sortableOptionsCustomDataCaptureView = {
            "connectWith": '#CAIdentificationParentId .tipitem',
            'ui-floating': true
        };
    }

    getListInvItemNumberGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.dataSegmentDetailService.getInvItemNumberGridColumns(this.vari[0]);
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

    getInvItemNumberGridDataList() {
        let params = {
            "inventoryItemNumber": this.submitData.invItemNumber,
            "businessUnit":        this.userData.businessUnit
        };
        this.dataSegmentDetailService.getInventoryItemNumberRecords(params).then(result => {
            if (result.message) {
                let msg = result.message;
                let warningMessage = this.vari[0].msg ? this.vari[0].msg : msg;
                this.showWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (this.objectIsEmpty(result.inventoryRecords)) {
                this.showWarningMessage(this.vari[0].PLEASE_ENTER_A_VALID_INVENTORY_ITEM_NUMBER, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.invItemNumberGridData = result.inventoryRecords;
            }
            this.clearInventoryItemNumber();
        });
    }

    showWarningMessage(msg, decision) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    clearInventoryItemNumber() {
        this.submitData.invItemNumber = '';
    }

    methodChanged() {
        this.methodDesc = this.segmentRecord && this.segmentRecord.method && this.methodDescs[this.segmentRecord.method] ? this.methodDescs[this.segmentRecord.method] : '';
    }

    filterSegmentTypeList() {
        if ((this.segmentRecord.appliesToOperation == 'T' || this.segmentRecord.appliesToOperation == true) &&
            (this.segmentRecord.appliesToAM != 'T' || this.segmentRecord.appliesToAM == false) &&
            (this.segmentRecord.appliesToDM != 'T' || this.segmentRecord.appliesToDM == false) &&
            (this.segmentRecord.appliesToGT != 'T' || this.segmentRecord.appliesToGT == false) &&
            (this.segmentRecord.appliesToSN != 'T' || this.segmentRecord.appliesToSN == false) &&
            (this.segmentRecord.appliesToCA != 'T' || this.segmentRecord.appliesToCA == false) &&
            (this.segmentRecord.appliesToNC != 'T' || this.segmentRecord.appliesToNC == false) &&
            (this.segmentRecord.appliesToRI != 'T' || this.segmentRecord.appliesToRI == false) &&
            (this.segmentRecord.appliesToIP != 'T' || this.segmentRecord.appliesToIP == false) &&
            (this.segmentRecord.appliesToCH != 'T' || this.segmentRecord.appliesToCH == false)) {
            return this.segmentTypeList;
        } else {
            return this.segmentTypeList.filter(segmentType => segmentType.id != 'spcDataEntry');
        }
    }

    setUserAccess() {
        this.screenIsViewOnly = true;
        if (this.segmentRecord && !angular.equals(this.segmentRecord, {})) {
            this.screenIsViewOnly = (this.userData.businessUnit != this.segmentRecord.businessUnit);
        }
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = this.screenIsViewOnly ? true : false;
        this.domain.saveDataDisable = true;
    }

    loadData() {
        if (this.domain.currentSelectedDataSegment) {
            this.segmentRecord = angular.copy(this.domain.currentSelectedDataSegment);
            let segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
            let segmentType = segmentTypeList.find( x => x.id === this.segmentRecord.elementType );
            this.domain.elementType = segmentType ? segmentType.name : this.segmentRecord.elementType;
            //this.domain.elementType = this.segmentRecord.elementType;
            this.domain.label = this.segmentRecord.label;
            this.selectedElementType = this.segmentTypeList.find(x => x.id === this.segmentRecord.elementType);
            //Convert String to JSON object
            if (this.segmentRecord.attributes) {
                let lData = JSON.parse(this.segmentRecord.attributes);
                for (var key in lData) {
                    this.segmentRecord[key] = lData[key];
                }
            }
            this.segmentRecord.appliesToOperation = ((this.domain.currentSelectedDataSegment.appliesToOperation == true || this.domain.currentSelectedDataSegment.appliesToOperation == 'T') ? true : false);
            this.segmentRecord.appliesToAM = ((this.domain.currentSelectedDataSegment.appliesToAM == true || this.domain.currentSelectedDataSegment.appliesToAM == 'T') ? true : false);
            this.segmentRecord.appliesToDM = ((this.domain.currentSelectedDataSegment.appliesToDM == true || this.domain.currentSelectedDataSegment.appliesToDM == 'T') ? true : false);
            this.segmentRecord.appliesToGT = ((this.domain.currentSelectedDataSegment.appliesToGT == true || this.domain.currentSelectedDataSegment.appliesToGT == 'T') ? true : false);
            this.segmentRecord.appliesToSN = ((this.domain.currentSelectedDataSegment.appliesToSN == true || this.domain.currentSelectedDataSegment.appliesToSN == 'T') ? true : false);
            this.segmentRecord.appliesToCA = ((this.domain.currentSelectedDataSegment.appliesToCA == true || this.domain.currentSelectedDataSegment.appliesToCA == 'T') ? true : false);
            this.segmentRecord.appliesToNC = ((this.domain.currentSelectedDataSegment.appliesToNC == true || this.domain.currentSelectedDataSegment.appliesToNC == 'T') ? true : false);
            this.segmentRecord.appliesToCH = ((this.domain.currentSelectedDataSegment.appliesToCH == true || this.domain.currentSelectedDataSegment.appliesToCH == 'T') ? true : false);
            this.segmentRecord.appliesToRI = ((this.domain.currentSelectedDataSegment.appliesToRI == true || this.domain.currentSelectedDataSegment.appliesToRI == 'T') ? true : false);
            this.segmentRecord.appliesToIP = ((this.domain.currentSelectedDataSegment.appliesToIP == true || this.domain.currentSelectedDataSegment.appliesToIP == 'T') ? true : false);
            this.segmentRecord.radioGroupOptions = this.segmentRecord.radioGroupOptions && this.segmentRecord.radioGroupOptions.length > 0 ? this.segmentRecord.radioGroupOptions.join() : "";
            this.segmentRecord.dropDownOptions = this.segmentRecord.dropdownselection && this.segmentRecord.dropdownselection.length > 0 ? this.segmentRecord.dropdownselection.join() : "";
            this.updatePreviewElement();
            this.methodChanged();
        } else {
            this.segmentRecord = {};
        }
        this.newRecord = false;
        this.setUserAccess();
    }

    updatePreviewElement() {
        if (this.selectedElementType) {
            this.customDataCaptureView = [];
            this.previewElement = angular.copy(this.segmentRecord);
            this.previewElement.elementType = this.selectedElementType.id;
            this.previewElement.isReadOnly = true;
            this.previewElement.isVisible = true;
            this.previewElement.canDelete = false;
            if (this.previewElement.elementType === 'timeControlled') {
                this.previewElement.width = 'col-xs-12 col-sm-12 col-md-12';
            }
            /*
                Badri 04/14 : Temporary solution to prevent the bad preview of radio group
                till an engineer addresses it.
            */
            if ('radiogroup' != this.previewElement.elementType) {
                this.customDataCaptureView.push(this.previewElement);
            }
            this.loadPieceLevelDataCaptureGrid();
        }
    }

    initNew() {
        this.domain.elementType = "";
        this.domain.label = "";
        this.segmentRecord = {};
        this.segmentRecord.guiElementsPk = 0;
        this.segmentRecord.radioGroupOptions = "";
        this.segmentRecord.dropDownOptions = "";
        this.segmentRecord.mruCapable = "F";
        this.segmentRecord.appliesToOperation = false;
        this.segmentRecord.appliesToAM = false;
        this.segmentRecord.appliesToDM = false;
        this.segmentRecord.appliesToGT = false;
        this.segmentRecord.appliesToSN = false;
        this.segmentRecord.appliesToCA = false;
        this.segmentRecord.appliesToNC = false;
        this.segmentRecord.appliesToCH = false;
        this.segmentRecord.appliesToRI = false;
        this.segmentRecord.appliesToIP = false;
        this.segmentRecord.dataCaptureLevel = "O";
        this.screenIsViewOnly = false;
        this.newRecord = true;
        this.isFirstTimeLapseRow = true;
        this.nextTimeLapseId = 1;
        this.isTimeLapseRowInserting = false;
    }

    dataModified() {
        this.domain.saveDataDisable = false;
    }

    cancelChanges() {
        this.domain.saveDataDisable = true;
        this.loadData();
    }

    deleteCustomElement(confirm) {
        let params = {
            "guiElementsPk": this.segmentRecord.guiElementsPk,
            "loginId":       this.userData.loginId,
            "businessUnit":  this.userData.businessUnit
        };
        if (confirm) {
            this.dataSegmentService.deleteCustomElement(params).then(data => {
                let message = data.message;
                if (message) {
                    this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                    angular.element('#warningModal').modal('show');
                } else {
                    if (data.success) {
                        this.domain.currentSelectedDataSegment = "";
                        this.domain.elementType = "";
                        this.domain.label = "";
                        if (this.domain.dataSegmentGridData && this.domain.dataSegmentGridData.length > 0) {
                            for (var i = 0; i < this.domain.dataSegmentGridData.length; i++) {
                                if (this.domain.dataSegmentGridData[i] && this.domain.dataSegmentGridData[i].guiElementsPk === this.segmentRecord.guiElementsPk) {
                                    this.domain.dataSegmentGridData.splice(i, 1);
                                    break;
                                }
                            }
                        }
                        this.$state.go("app.datasegment.datasegmentlist");
                    }
                }
                angular.element('#customElementDeleteConfirm').modal('hide');
            });
        } else {
            angular.element('#customElementDeleteConfirm').modal('show');
        }
    }

    updateDataSegmentGridListData(updatedSegmentRecord) {
        if (updatedSegmentRecord && this.domain.dataSegmentGridData && this.domain.dataSegmentGridData.length > 0) {
            for (var i = 0; i < this.domain.dataSegmentGridData.length; i++) {
                if (this.domain.dataSegmentGridData[i] && this.domain.dataSegmentGridData[i].guiElementsPk === updatedSegmentRecord.guiElementsPk) {
                    this.domain.dataSegmentGridData[i] = updatedSegmentRecord;
                    break;
                }
            }
        }
    }

    addCustomElement() {
        if (this.selectedElementType.id == 'spcDataEntry') {
            let newElement = {};
            newElement.moduleName = "SN";
            newElement.guiElementsPk = this.segmentRecord.guiElementsPk;
            newElement.loginId = this.userData.loginId;
            newElement.elementType = this.selectedElementType.id;
            newElement.label = this.segmentRecord.label;
            newElement.isVisible = true;
            newElement.canDelete = true;
            newElement.mruCapable = this.segmentRecord.mruCapable;
            newElement.appliesToOperation = ((this.segmentRecord.appliesToOperation == true || this.segmentRecord.appliesToOperation == 'T') ? 'T' : 'F');
            newElement.appliesToAM = ((this.segmentRecord.appliesToAM == true || this.segmentRecord.appliesToAM == 'T') ? 'T' : 'F');
            newElement.appliesToDM = ((this.segmentRecord.appliesToDM == true || this.segmentRecord.appliesToDM == 'T') ? 'T' : 'F');
            newElement.appliesToGT = ((this.segmentRecord.appliesToGT == true || this.segmentRecord.appliesToGT == 'T') ? 'T' : 'F');
            newElement.appliesToSN = ((this.segmentRecord.appliesToSN == true || this.segmentRecord.appliesToSN == 'T') ? 'T' : 'F');
            newElement.appliesToCA = ((this.segmentRecord.appliesToCA == true || this.segmentRecord.appliesToCA == 'T') ? 'T' : 'F');
            newElement.appliesToNC = ((this.segmentRecord.appliesToNC == true || this.segmentRecord.appliesToNC == 'T') ? 'T' : 'F');
            newElement.appliesToCH = ((this.segmentRecord.appliesToCH == true || this.segmentRecord.appliesToCH == 'T') ? 'T' : 'F');
            newElement.appliesToRI = ((this.segmentRecord.appliesToRI == true || this.segmentRecord.appliesToRI == 'T') ? 'T' : 'F');
            newElement.appliesToIP = ((this.segmentRecord.appliesToIP == true || this.segmentRecord.appliesToIP == 'T') ? 'T' : 'F');
            //Prepare data to send to server-- start
            let params = angular.copy(newElement);
            //create clob---Start
            let customAttributes = {};
            customAttributes.minimum = this.segmentRecord.minimum;
            customAttributes.target = this.segmentRecord.target;
            customAttributes.maximum = this.segmentRecord.maximum;
            customAttributes.method = this.segmentRecord.method;
            customAttributes.units2 = this.segmentRecord.units2;
            customAttributes.sampleSize = this.segmentRecord.sampleSize;
            params.attributes = JSON.stringify(customAttributes);
            //create clob---End
            params.businessUnit = this.userData.businessUnit;
            params.minimum = this.segmentRecord.minimum;
            params.target = this.segmentRecord.target;
            params.maximum = this.segmentRecord.maximum;
            params.method = this.segmentRecord.method;
            params.sampleSize = this.segmentRecord.sampleSize;
            params.units2 = this.segmentRecord.units2;
            params.isNew = this.newRecord;
            this.dataSegmentDetailService.updateSaveSfeSpcDataEntry(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        if (data.message == 'INVALID_SFE_CRIT_CODE') {
                            setTimeout(() => {
                                $('#label').focus();
                            }, 0);
                        } else if (data.message == 'INVALID_MINIMUM') {
                            setTimeout(() => {
                                $('#spcMinimum').focus();
                            }, 0);
                        } else if (data.message == 'INVALID_TARGET') {
                            setTimeout(() => {
                                $('#spcTarget').focus();
                            }, 0);
                        } else if (data.message == 'INVALID_MAXIMUM') {
                            setTimeout(() => {
                                $('#spcMaximum').focus();
                            }, 0);
                        } else if (data.message == 'INVALID_SAMPLE_SIZE') {
                            setTimeout(() => {
                                $('#spcSampleSize').focus();
                            }, 0);
                        }
                    });
                } else {
                    if (data.element) {
                        this.segmentRecord.guiElementsPk = data.element.guiElementsPk;
                        this.segmentRecord.dateModified = data.element.dateModified;
                        this.segmentRecord.dateModified = data.element.dateModified;
                        this.segmentRecord.whoModified = data.element.whoModified;
                        this.segmentRecord.revision = data.element.revision;
                        this.segmentRecord.spcCritSn = data.element.spcCritSn;
                        this.domain.currentSelectedDataSegment = angular.copy(this.segmentRecord);
                        let segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
                        let segmentType = segmentTypeList.find( x => x.id === this.segmentRecord.elementType );
                        this.domain.elementType = segmentType ? segmentType.name : this.segmentRecord.elementType;
                        //this.domain.elementType = this.segmentRecord.elementType;
                        this.domain.label = this.segmentRecord.label;
                        this.updateDataSegmentGridListData(this.domain.currentSelectedDataSegment);
                        this.newRecord = false;
                    }
                    this.domain.saveDataDisable = true;
                    //Redirect to previsous state when needed
                    if (this.redirectToState) {
                        this.$state.go(this.redirectToState);
                    }
                }
            });
        } else {
            this.continueCreateOrUpdateCustomElement();
        }
    }

    loadPieceLevelDataCaptureGrid() {
        this.pieceLevelElementsGridData = [];
        this.pieceLevelDataCaptureGridContainer = "pieceLevelDataCaptureGridContainer";
        this.pieceLevelElementsGridCanEdit = false;
        this.pieceLevelElementsGridConfig = this.getPieceLevelElementsGridConfig(this);
        let gridInstance = getGridInstance(this.pieceLevelDataCaptureGridContainer);
        if (gridInstance) {
            gridInstance.option("columns", this.pieceLevelElementsGridConfig.columns);
        }
    }

    getPieceLevelElementsGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.generateColumnsFromElements();
        gridConfig['filterRow'] = {
            "visible": false
        };
        gridConfig['groupPanel'] = {
            "visible": false
        };
        gridConfig['height'] = 100;
        return gridConfig;
    }

    generateColumnsFromElements() {
        let customDataCaptureView = this.customDataCaptureView;
        let columns = [
            {
                "alignment":       'center',
                "dataField":       'serialNum',
                "allowReordering": false,
                "caption":         this.vari[0].PIECE
            }
        ];
        for ( let i = 0; i < customDataCaptureView.length; i++ ) {
            if (customDataCaptureView[i].dataCaptureLevel == 'P') {
                let column = {
                    "alignment": 'center',
                    "dataField": customDataCaptureView[i].elementId,
                    "caption":   customDataCaptureView[i].label,
                };
                columns.push(column);
            }
        }
        return columns;
    }

    continueCreateOrUpdateCustomElement() {
        let newElement = {};
        newElement.moduleName = "SN";
        newElement.guiElementsPk = this.segmentRecord.guiElementsPk;
        newElement.loginId = this.userData.loginId;
        // reset elementType to datetime
        newElement.elementType = this.selectedElementType.id == 'datetimewithstamp' ? 'datetime' : this.selectedElementType.id;
        newElement.label = this.segmentRecord.label;
        newElement.isVisible = true;
        newElement.canDelete = true;
        newElement.mruCapable = this.segmentRecord.mruCapable;
        newElement.appliesToOperation = ((this.segmentRecord.appliesToOperation == true || this.segmentRecord.appliesToOperation == 'T') ? 'T' : 'F');
        newElement.appliesToAM = ((this.segmentRecord.appliesToAM == true || this.segmentRecord.appliesToAM == 'T') ? 'T' : 'F');
        newElement.appliesToDM = ((this.segmentRecord.appliesToDM == true || this.segmentRecord.appliesToDM == 'T') ? 'T' : 'F');
        newElement.appliesToGT = ((this.segmentRecord.appliesToGT == true || this.segmentRecord.appliesToGT == 'T') ? 'T' : 'F');
        newElement.appliesToSN = ((this.segmentRecord.appliesToSN == true || this.segmentRecord.appliesToSN == 'T') ? 'T' : 'F');
        newElement.appliesToCA = ((this.segmentRecord.appliesToCA == true || this.segmentRecord.appliesToCA == 'T') ? 'T' : 'F');
        newElement.appliesToNC = ((this.segmentRecord.appliesToNC == true || this.segmentRecord.appliesToNC == 'T') ? 'T' : 'F');
        newElement.appliesToCH = ((this.segmentRecord.appliesToCH == true || this.segmentRecord.appliesToCH == 'T') ? 'T' : 'F');
        newElement.appliesToRI = ((this.segmentRecord.appliesToRI == true || this.segmentRecord.appliesToRI == 'T') ? 'T' : 'F');
        newElement.appliesToIP = ((this.segmentRecord.appliesToIP == true || this.segmentRecord.appliesToIP == 'T') ? 'T' : 'F');
        newElement.dataCaptureLevel = this.segmentRecord.dataCaptureLevel;
        //Prepare data to send to server-- start
        let params = angular.copy(newElement);
        //create clob---Start
        let customAttributes = {};
        if (this.segmentRecord.maxlength) {
            customAttributes.maxlength = this.segmentRecord.maxlength;
        }
        if (this.segmentRecord.numMaxValue) {
            customAttributes.numMaxValue = this.segmentRecord.numMaxValue;
        }
        if (this.segmentRecord.numMinValue) {
            customAttributes.numMinValue = this.segmentRecord.numMinValue;
        }
        if (this.segmentRecord.maxLimitTc || this.segmentRecord.maxLimitTc == 0) {
            customAttributes.maxLimitTc = this.segmentRecord.maxLimitTc;
        }
        if (this.segmentRecord.minLimitTc || this.segmentRecord.minLimitTc == 0) {
            customAttributes.minLimitTc = this.segmentRecord.minLimitTc;
        }
        if (this.segmentRecord.defaultSelectedOption) {
            customAttributes.defaultSelectedOption = this.segmentRecord.defaultSelectedOption;
        }
        if (this.segmentRecord.radioGroupOptions) {
            customAttributes.radioGroupOptions = this.segmentRecord.radioGroupOptions.split(',');
        }
        if (this.segmentRecord.dropDownOptions) {
            customAttributes.dropdownselection = this.segmentRecord.dropDownOptions.split(',');
        }
        if (this.segmentRecord.duration || this.segmentRecord.duration == 0) {
            customAttributes.duration = this.segmentRecord.duration;
        }
        // Time controlled new data elements
        if ( this.segmentRecord.minDuration || this.segmentRecord.minDuration == 0) {
            customAttributes.minDuration = this.segmentRecord.minDuration;
        }
        if ( this.segmentRecord.maxDuration || this.segmentRecord.maxDuration == 0) {
            customAttributes.maxDuration = this.segmentRecord.maxDuration;
        }
        if (this.selectedElementType.id == 'timeControlled') {
            customAttributes.requireInventoryItems = this.segmentRecord.requireInventoryItems ? this.segmentRecord.requireInventoryItems : 'F';
            customAttributes.ovenAutoclaveNeeded = this.segmentRecord.ovenAutoclaveNeeded ? this.segmentRecord.ovenAutoclaveNeeded : 'F';
        }

        params.attributes = JSON.stringify(customAttributes);
        //create clob---End
        params.businessUnit = this.userData.businessUnit;
        //Prepare data to send to server-- end
        this.dataSegmentService.createOrUpdateCustomElement(params).then(data => {
            let message = data.message;
            if (message) {
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#warningModal').modal('show');
            } else {
                if (data.element) {
                    this.segmentRecord.guiElementsPk = data.element.guiElementsPk;
                    this.segmentRecord.dateModified = data.element.dateModified;

                    // changing elementType from datetime to datetimewithstamp
                    // to enable stamp functionality in tipqaui
                    this.segmentRecord.elementType = data.element.elementType == 'datetime' ? 'datetimewithstamp' : data.element.elementType;
                    this.segmentRecord.whoModified = data.element.whoModified;
                    this.segmentRecord.revision = data.element.revision;
                    this.domain.currentSelectedDataSegment = angular.copy(this.segmentRecord);
                    let segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
                    let segmentType = segmentTypeList.find( x => x.id === this.segmentRecord.elementType );
                    this.domain.elementType = segmentType ? segmentType.name : this.segmentRecord.elementType;
                    //this.domain.elementType = params.elementType;
                    this.domain.label = this.segmentRecord.label;
                    if (this.newRecord) {
                        this.domain.originalGridData = this.domain.originalGridData ? this.domain.originalGridData : [];
                        this.domain.originalGridData.push( this.domain.currentSelectedDataSegment );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                    } else {
                        this.updateDataSegmentGridListData(this.domain.currentSelectedDataSegment);
                    }
                    this.newRecord = false;
                }
                this.domain.saveDataDisable = true;
                //Redirect to previsous state when needed
                if (this.redirectToState) {
                    this.$state.go(this.redirectToState);
                }
            }
        });
    }

    canChangeDataCaptureLevel() {
        return !(this.segmentRecord.appliesToOperation != true ||
                                this.segmentRecord.appliesToAM == true ||
                                this.segmentRecord.appliesToDM == true ||
                                this.segmentRecord.appliesToGT == true ||
                                this.segmentRecord.appliesToSN == true ||
                                this.segmentRecord.appliesToCA == true ||
                                this.segmentRecord.appliesToNC == true ||
                                this.segmentRecord.appliesToCH == true ||
                                this.segmentRecord.appliesToRI == true ||
                                this.segmentRecord.appliesToIP == true ||
                                this.selectedElementType.id == 'textarea' ||
                                this.selectedElementType.id == 'attachmentbarWithTextarea' ||
                                this.selectedElementType.id == 'timeControlled' ||
                                this.selectedElementType.id == 'sectionHeader' ||
                                this.selectedElementType.id == 'radiogroup' ||
                                this.selectedElementType.id == 'spcDataEntry');
    }

    openAuditTrailModal() {
        this.dataSegmentHistoryGridConfig = this.auditTrailGridConfig();
        let params = {
            "elementId": this.segmentRecord.elementId
        };
        this.dataSegmentHistoryData = [];
        this.dataSegmentDetailService.customElementAuditTrail(params).then(data => {
            let message = data.message;
            if (message) {
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#warningModal').modal('show');
            } else {
                if (data.customElements) {
                    this.dataSegmentHistoryData = data.customElements;
                    for (let i = 0; i < this.dataSegmentHistoryData.length; i++) {
                        if (this.dataSegmentHistoryData[i].attributes) {
                            let lData = JSON.parse(this.dataSegmentHistoryData[i].attributes);
                            for (var key in lData) {
                                this.dataSegmentHistoryData[i][key] = lData[key];
                            }
                        }
                    }
                }
            }
        });
        angular.element("#customElementAuditTrail").modal('show');
    }

    auditTrailGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.dataSegmentDetailService.getHistoryGridColumns(this.vari[0], this.segmentTypeList);
        gridConfig.height = 350;
        gridConfig.stateStoring = initGridStateStoring(self, self.dataSegmentHistoryGridContainer, self.dataSegmentHistoryGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.dataSegmentHistoryGridContainer, self.dataSegmentHistoryGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    openInventoryItemNumberFindForm() {
        openInventoryItemNumberFindForm(this);
    }

    selectInventoryItemNumberFind(data) {
        this.submitData.invItemNumber = data.inventoryItemNumber;
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (!this.domain.saveDataDisable) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element('#warningModal').modal('show');
                }
                doLogout = false;
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info("unloadHandler");
                super.cleanup();
                this.addCustomElement();
                doLogout = false;
                break;
        }
        return doLogout;
    }

    setFocus(id) {
        this.$timeout(() => {
            $('#' + id).focus();
            //this.readFromBarcode("PN:800819; REV:A; INV:005; SN:01; PKG:200003876F1; Task:057CNONWBS; R/T S/L:28 hrs; Uponexpir:S; Epir:30-NOV-2017;");
        }, 300);
    }

    loadTimeLapseEventListGrid() {
        let params = {
            "label":            "",
            "elementType":      "",
            "businessUnit":     this.userData.businessUnit,
            "dataCaptureLevel": ""
        };
        this.dataSegmentDetailService.findCustomElement(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningModal").modal("show");
            } else {
                if (data.customElements) {
                    this.timeLapseRowLookUp = data.customElements;
                    this.timeLapseEventListGridConfig = this.getTimeLapseEventListGridConfig(this);
                }
            }
        });
    }

    getTimeLapseEventListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.dataSegmentDetailService.getTimeLapseEventListColumns(this.vari[0], this.timeLapseRowLookUp);
        gridConfig['filterRow'] = {
            "visible": false
        };
        gridConfig['groupPanel'] = {
            "visible": false
        };
        gridConfig.editing = {
            "mode":          'row',
            'allowUpdating': 'true'
        };
        gridConfig.onInitNewRow = ( e ) => {
            e.data.isFirstRow = this.isFirstTimeLapseRow;
            e.data.id = this.isFirstTimeLapseRow ? 0 : this.nextTimeLapseId++;
            this.isFirstTimeLapseRow = false;
        };
        gridConfig.onRowInserting = ( e ) => {
            if (e.data.label) {
                let event = this.timeLapseRowLookUp.find(o => o.elementId === e.data.label);
                e.data.elementId = e.data.label;
                let eventAttributes = JSON.parse(event.attributes);
                if (eventAttributes) {
                    e.data.maxDuration = eventAttributes.maxDuration ? eventAttributes.maxDuration : null;
                    e.data.minDuration = eventAttributes.minDuration ? eventAttributes.minDuration : null;
                }
            }
            this.isTimeLapseRowUpdating = false;
        };
        gridConfig.onEditorPreparing = function (e) {
            if (e.parentType === "dataRow" && e.dataField === "label") {
                if (!e.row.inserted) {
                    e.editorOptions.disabled = true;
                }
            }
            if (e.parentType === "dataRow" && e.dataField === "warnPriorToFailure") {
                if (e.row.data.isFirstRow || !e.row.data.maxDuration) {
                    e.editorOptions.disabled = true;
                }
            }
            if (e.parentType === "dataRow" && e.dataField === "warnMinutes") {
                e.editorOptions.disabled = e.row.data.isFirstRow;
            }
        };
        gridConfig['height'] = 400;
        return gridConfig;
    }

    addTimeLapseEvent() {
        $log.info("clickAddTimeLapseEvent");
        this.isTimeLapseRowUpdating = true;
        getGridInstance(this.timeLapseEventListGridConainer).addRow();
    }

    canDeleteTimeLapseEvent() {
        let dataGrid = getGridInstance( this.timeLapseEventListGridConainer );
        let keys = dataGrid.getSelectedRowKeys();
        if ( !keys || keys.length == 0 ) {
            return false;
        }
        return true;
    }

    deleteTimeLapseEvent() {
        $log.info("deleteTimeLapseEvent");
        let dataGrid = getGridInstance(this.timeLapseEventListGridConainer);
        let indices = dataGrid.getSelectedRowKeys().map(function(key) {
            return dataGrid.getRowIndexByKey(key);
        });
        this.isFirstTimeLapseRow = dataGrid.getSelectedRowsData()[0].isFirstRow;
        dataGrid.getSelectedRowsData()[0].isDeleted = true;
        dataGrid.deleteRow(indices[0]);
    }

    readFromBarcode(barCodeString) {
        if (this.segmentRecord.requireInventoryItems) {
            let inventoryItemNumberInput = document.getElementById('invItemNumberMaterialAllocation');
            if (inventoryItemNumberInput === document.activeElement && barCodeString.startsWith("PN:")) {
                var codeEntries = barCodeString.split(';');
                inventoryItemNumberInput.value = null;
                var isCarriageReturn = barCodeString.slice(-1) === '\n';
                var i = 0;
                for (i = 0; i < codeEntries.length; i++) {
                    if (codeEntries[i].startsWith('INV:') || codeEntries[i].startsWith(' INV:')) {
                        codeEntries[i] = codeEntries[i].trim();
                        inventoryItemNumberInput.value = codeEntries[i].substring(4);
                        if (isCarriageReturn) {
                            this.setFocus('invItemNumberMaterialAllocation');
                        }
                    }
                }
            }
        }
    }
}

export default DataSegmentDetailController;
