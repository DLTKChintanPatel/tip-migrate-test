// LINT_TAG 3F25EE4D6127E614B9710C150122E93B79135BB3C7368D276913D2FF29C5D002
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, gridGetRowIndexByKey, gridDeleteRow } from '../../../../grid/grid.controller';
import { openDispositionCodeFindForm } from '../../../../common/dispositionCodeFindForm/dispositionCodeFindForm.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openPersonApprovalGroupModal } from '../../../../common/reassigneeFindForm/reassigneeFindForm.controller';

class ncTypeSetupApprovalGroupController extends ncTypeSetupController {
    constructor(ncTypeSetupApprovalGroupService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout, $compile) {
        super('ncTypeSetupApprovalGroup', dataService, nctypesetupdomain, ncTypeSetupApprovalGroupService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupApprovalGroupService = ncTypeSetupApprovalGroupService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.$compile = $compile;

        this.approvalGroupNcTypeListGridContainer = this.enums.APPROVAL_GROUP_NC_TYPE_LIST_GRID_CONTAINER;
        this.approvalGroupNcTypeListGenericName = this.enums.APPROVAL_GROUP_NC_TYPE_LIST_GRID_GENERIC_NAME;
        this.approvalGroupNcTypeList = [];
        this.visibleGridNcTypeList = [];
        this.approvalGroupNcTypeListGridConfig = null;
        this.selectedRelationIndex = 0;
        this.newRecIndex = 0;
        this.isGridDataModified = false;
        this.lastChangedMinMax = "max";

        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            self.approvalGroupNcTypeListGridConfig = self.approvalGetGridConfig( self );
        } );

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.selectedRelationIndex = 0;
            self.newRecIndex = 0;
            self.isGridDataModified = false;
            self.loadGridData(self.domain.ncType);
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.selectedRelationIndex = 0;
            self.newRecIndex = 0;
            self.isGridDataModified = false;
            self.loadGridData(self.domain.ncType);
            self.enableDisableLocation();
        } );

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.selectedRelationIndex = 0;
            self.newRecIndex = 0;
            self.isGridDataModified = false;
            self.loadGridData(self.domain.ncType);
        } );

        this.loadGridData();
    }

    loadGridData() {
        let self = this;
        this.dataLoading = true;
        this.manageScreenAccess();
        this.getApprovalListData();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
        if ( this.vari ) {
            this.approvalGroupNcTypeListGridConfig = this.approvalGetGridConfig( this );
        }
    }

    manageScreenAccess() {
        this.isScreenReadOnlyGrid = false;
        this.gridCanEdit = !this.isScreenReadOnlyGrid;
        if (this.isNcTypeModuleViewOnly()) {
            this.isScreenReadOnlyGrid = true;
            this.gridCanEdit = !this.isScreenReadOnlyGrid;
        }
    }

    getApprovalListData() {
        if (this.domain.ncType && this.domain.ncType.typeCode) {
            let params = {
                "typeCode":     this.domain.ncType.typeCode,
                "businessUnit": this.domain.ncType.businessUnit
            };
            this.ncTypeSetupApprovalGroupService.ncApprovalGroupByNcTypeList(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#apprWarningMess").modal("show");
                } else {
                    this.approvalGroupNcTypeList = data.approvalGroupList ? data.approvalGroupList : [];
                    this.visibleGridNcTypeList = this.approvalGroupNcTypeList;
                    this.orignalGridData = angular.copy(this.approvalGroupNcTypeList);
                    this.dispositionOrApprovalGrpChanged = false;
                }
            });
        }
    }

    approvalGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getApprovalListColumn( this.vari[0], this.domain.ncType.enableApprovalRelation == "T" );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual",
        };
        gridConfig.height = 500;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.gridCanEdit,
            // "allowDeleting": this.gridCanEdit,
            // "allowAdding":   this.gridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance( self.approvalGroupNcTypeListGridContainer );
            self.visibleGridNcTypeList = dataGrid.getDataSource().items();
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && !this.newRecIndex) {
                self.selectedRelationIndex = 0;
                e.component.selectRowsByIndexes( 0 );
                getGridInstance(this.approvalGroupNcTypeListGridContainer).columnOption( "locateCode", "visible",  this.domain.ncType.enableApprovalRelation == "T" );
            } else {
                e.component.selectRowsByIndexes(this.newRecIndex);
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, function ( index, col ) {
                if (col.dataField === 'disposition') {
                    // col.cellTemplate = (container, options) => {
                    //     if (options.data.disposition) {
                    //         container.append(`${options.data.disposition} `);
                    //     } else {
                    //         container.append(`${""} `);
                    //     }
                    //     // if (self.domain.ncType.businessUnit == self.userData.businessUnit) {
                    //     //     container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-disabled="vm.isScreenReadOnlyGrid" ng-click="vm.openGridDispositionCode(${options.rowIndex})"></i>`)(self.scope));
                    //     // }
                    // };
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.domain.dispositionCodeList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'disCode',
                        "displayExpr": 'disCode'
                    };
                }
                if (col.dataField === 'approvalGroup') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.approvalGroup) {
                            container.append(`${options.data.approvalGroup} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (self.domain.ncType.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-disabled="vm.isScreenReadOnlyGrid" ng-click="vm.openGridPersonApprovalGroupModal(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                }
                if ( col.dataField === 'applyToWa' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'T', "value": 'T' },
                            { "key": 'F', "value": 'F' },
                            { "key": '', "value": '' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if ( col.dataField === 'applyToPopup' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'T', "value": 'T' },
                            { "key": 'F', "value": 'F' },
                            { "key": '', "value": '' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if (col.dataField === 'locateCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.locateCode) {
                            container.append(`${options.data.locateCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (self.domain.ncType.businessUnit == self.userData.businessUnit) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-disabled="vm.isScreenReadOnlyGrid" ng-click="vm.openLocationCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                }
            } );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if ( e.parentType != 'filterRow' ) {
                if ( e.dataField == 'disposition' ) {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.maxLength = 3;
                    self.columnValueChanged(e, "disposition");
                }
                if ( e.dataField == 'approvalGroup' ) {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.maxLength = 8;
                    self.columnValueChanged(e, "approvalGroup");
                }
                if ( e.dataField == 'asmntOrder' ) {
                    self.columnValueChanged(e, "asmntOrder");
                }
                if ( e.dataField == 'applyToWa' ) {
                    self.columnValueChanged(e, "applyToWa");
                }
                if ( e.dataField == 'applyToPopup' ) {
                    self.columnValueChanged(e, "applyToPopup");
                }
                if ( e.dataField == 'locateCode' ) {
                    self.columnValueChanged(e, "locateCode");
                }
                if ( e.dataField == 'minimumExtendedCost') {
                    this.lastChangedMinMax = "min";
                    self.columnValueChanged(e, "minimumExtendedCost");
                }
                if ( e.dataField == 'maximumExtendedCost') {
                    this.lastChangedMinMax = "max";
                    self.columnValueChanged(e, "maximumExtendedCost");
                }
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = this.isGridDataModified ? self.approvalGroupNcTypeList.indexOf(e.data) : self.visibleGridNcTypeList.indexOf(e.data);

            if (index != self.selectedRelationIndex || this.domain.ncType.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            $log.info('onCellClick', e);
            if (e.data && (e.data.businessUnit != self.userData.businessUnit ) ) {
                self.disableDeleteButton = true;
                e.component.columnOption("disposition", "allowEditing", false);
                e.component.columnOption("approvalGroup", "allowEditing", false);
                e.component.columnOption("applyToWa", "allowEditing", false);
                e.component.columnOption("asmntOrder", "allowEditing", false);
                e.component.columnOption("applyToPopup", "allowEditing", false);
                e.component.columnOption("locateCode", "allowEditing", false);
                e.component.columnOption("minimumExtendedCost", "allowEditing", false);
                e.component.columnOption("maximumExtendedCost", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("disposition", "allowEditing", true);
                e.component.columnOption("approvalGroup", "allowEditing", true);
                e.component.columnOption("applyToWa", "allowEditing", true);
                e.component.columnOption("asmntOrder", "allowEditing", true);
                e.component.columnOption("applyToPopup", "allowEditing", true);
                e.component.columnOption("locateCode", "allowEditing", this.domain.ncType.enableApprovalRelation == "T");
                e.component.columnOption("minimumExtendedCost", "allowEditing", true);
                e.component.columnOption("maximumExtendedCost", "allowEditing", true);
            }
            if ( self.isGridDataModified == false) {
                self.newRecIndex = self.visibleGridNcTypeList.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRecIndex);
            } else {
                e.cancel = true;
            }
            // self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (self.isGridDataModified == false) {
                let data =  e.selectedRowsData.length > 0 ? e.selectedRowsData[0] : null;
                if (data) {
                    self.selectedRelationIndex = self.visibleGridNcTypeList.indexOf(data);
                } else {
                    self.selectedRelationIndex = self.approvalGroupNcTypeList.length - 1;
                }
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
        };
        gridConfig.onRowUpdating = ( e ) => {
            if ( e.newData.disposition ) {
                e.newData.disposition = e.newData.disposition ? e.newData.disposition.toUpperCase() : null;
            }
            if ( e.newData.approvalGroup ) {
                e.newData.approvalGroup = e.newData.approvalGroup ? e.newData.approvalGroup.toUpperCase() : null;
            }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
            // if ( this.itemMasterRecord.businessUnit != this.userData.businessUnit ) {
            //     e.cancel = true;
            // } else {
            let defer = $.Deferred();
            this.deleteRow( e.data, defer, e);
            e.cancel = defer.promise();
            // }
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.approvalGroupNcTypeListGridContainer, self.approvalGroupNcTypeListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.approvalGroupNcTypeListGridContainer, self.approvalGroupNcTypeListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    getApprovalListColumn(lang, isLocationVisible) {
        let self = this;
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'disposition',
                "allowEditing": true,
                "caption":      lang.DISPOSITION_CODE,
            },
            {
                "alignment":    'center',
                "dataField":    'asmntOrder',
                "allowEditing": true,
                "caption":      lang.ASSIGN_ORDER,
                "dataType":     'number',
            },
            {
                "alignment":        'center',
                "dataField":        'approvalGroup',
                "allowEditing":     true,
                "caption":          lang.APPROVAL_GROUP,
                "editCellTemplate": function(cellElement, cellInfo) {
                    $("<div class='cell-findform-editbox'>")
                        .dxTextBox({
                            "value":     cellInfo.data.approvalGroup,
                            "inputAttr": {
                                'style': "text-transform: uppercase"
                            },
                            "onValueChanged": function(e) {
                                cellInfo.setValue(e.value.toUpperCase());
                                self.dispositionOrApprovalGrpChanged = true;
                                self.dataChangedInGrid();
                                cellInfo.data.isEdited = "T";
                            },
                        })
                        .appendTo(cellElement);
                    cellElement.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform-edit" ng-disabled="vm.isScreenReadOnlyGrid" ng-click="vm.openGridPersonApprovalGroupModal(${cellInfo.rowIndex})"></i>`)(self.scope));
                }
            },
            {
                "alignment":    'center',
                "dataField":    'applyToWa',
                "allowEditing": true,
                "caption":      lang.APPLIES_TO_WA,
            },
            {
                "alignment":    'center',
                "dataField":    'applyToPopup',
                "caption":      lang.APPLIES_TO_POPUP,
                "allowEditing": true,
            },
            {
                "alignment":    'center',
                "dataField":    'minimumExtendedCost',
                "allowEditing": true,
                "caption":      lang.MINIMUM_EXTENDED_COST,
                "dataType":     'number'
            },
            {
                "alignment":    'center',
                "dataField":    'maximumExtendedCost',
                "allowEditing": true,
                "caption":      lang.MAXIMUM_EXTENDED_COST,
                "dataType":     'number'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "allowEditing": false,
                "caption":      lang.DATE_MODIFIED,
                "dataType":     "datetime",
                "cssClass":     'readonly'
            },
            {
                "alignment":        'center',
                "dataField":        'locateCode',
                "allowEditing":     isLocationVisible,
                "caption":          lang.LOCATION_CODE,
                "editCellTemplate": function(cellElement, cellInfo) {
                    $("<div class='cell-findform-editbox'>")
                        .dxTextBox({
                            "value":     cellInfo.data.locateCode,
                            "inputAttr": {
                                'style': "text-transform: uppercase"
                            },
                            "onValueChanged": function(e) {
                                cellInfo.setValue(e.value.toUpperCase());
                                self.dispositionOrApprovalGrpChanged = true;
                                self.dataChangedInGrid();
                                cellInfo.data.isEdited = "T";
                            },
                        })
                        .appendTo(cellElement);
                    cellElement.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform-edit" ng-disabled="vm.isScreenReadOnlyGrid" ng-click="vm.openLocationCodeFindForm(${cellInfo.rowIndex})"></i>`)(self.scope));
                }
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang.WHO_MODIFIED,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    columnValueChanged(e, fieldName) {
        let self = this;
        e.editorOptions.onValueChanged = function (args) {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value;
            e.row.data.isEdited = "T";
            if (fieldName === "disposition" || fieldName === "approvalGroup") {
                self.dispositionOrApprovalGrpChanged = true;
            }
            self.dataChangedInGrid();
        };
    }

    dataChangedInGrid () {
        if ( !this.dataLoading && !this.isScreenReadOnlyGrid ) {
            this.isGridDataModified = true;
        }
    }

    cancelChange() {
        this.approvalGroupNcTypeList = angular.copy(this.orignalGridData);
        this.visibleGridNcTypeList = this.approvalGroupNcTypeList;
        getGridInstance(this.approvalGroupNcTypeListGridContainer).refresh();
        this.isGridDataModified = false;
        this.dispositionOrApprovalGrpChanged = false;
    }

    addRow() {
        let row = {
            "ncApprovalsPk": 0,
            "ncType":        this.domain.ncType.typeCode,
            "approvalGroup": "",
            "disposition":   "",
            "asmntOrder":    null,
            "applyToWa":     "T",
            "applyToPopup":  "F",
            "businessUnit":  this.domain.ncType.businessUnit,
            "locateCode":    "",
            "dateModified":  null,
            "whoModified":   this.userData.loginId,
            "isNew":         "T",
            "isEdited":      "F",
            "isDelete":      "F"
        };
        this.approvalGroupNcTypeList.push(row);
        this.selectedRelationIndex = this.approvalGroupNcTypeList.length - 1;
        this.newRecIndex = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.approvalGroupNcTypeListGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.dataChangedInGrid();
    }

    isValidMinMaxExtendedCost(approvalGroup) {
        return ((!approvalGroup.minimumExtendedCost && approvalGroup.minimumExtendedCost != 0)
            || (!approvalGroup.maximumExtendedCost && approvalGroup.maximumExtendedCost != 0)
            || (approvalGroup.minimumExtendedCost < approvalGroup.maximumExtendedCost));
    }

    saveData () {
        let error = false;
        for (let i = 0;i < this.approvalGroupNcTypeList.length;i++) {
            if (!this.approvalGroupNcTypeList[i].disposition) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_DISPOSITION;
                angular.element( "#apprWarningMess" ).modal( "show" );
                error = true;
                break;
            } else if (!this.approvalGroupNcTypeList[i].approvalGroup) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_APPROVAL_GROUP;
                angular.element( "#apprWarningMess" ).modal( "show" );
                error = true;
                break;
            } else if (this.approvalGroupNcTypeList[i].applyToWa != "T" && this.approvalGroupNcTypeList[i].applyToWa != "F") {
                this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_APPLY_TO_WA;
                angular.element( "#apprWarningMess" ).modal( "show" );
                error = true;
                break;
            } else if (this.approvalGroupNcTypeList[i].asmtOrder == 0 || this.approvalGroupNcTypeList[i].asmtOrder < 0 ) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_POSITIVE_ASMNT_ORDER;
                angular.element( "#apprWarningMess" ).modal( "show" );
                error = true;
                break;
            } else if (!this.isValidMinMaxExtendedCost(this.approvalGroupNcTypeList[i])) {
                if (this.lastChangedMinMax == "max") {
                    this.warningMessage = this.vari[0].THE_MAXIMUM_EXTENDED_COST_NEEDS_TO_BE_GREATER_THAN_THE_MINIMUM_EXTENDED_COST_OR_BLANK;
                } else {
                    this.warningMessage = this.vari[0].THE_MINIMUM_EXTENDED_COST_NEEDS_TO_BE_LESS_THAN_THE_MAXIMUM_EXTENDED_COST_OR_BLANK;
                }
                angular.element( "#apprWarningMess" ).modal( "show" );
                error = true;
                break;
            }
        }
        if (!error) {
            for (let i = 0;i < this.approvalGroupNcTypeList.length && !error;i++) {
                for (let j = 0;j < this.orignalGridData.length && this.approvalGroupNcTypeList[i].isEdited == "T" && this.dispositionOrApprovalGrpChanged == true && !error;j++) {
                    if (this.domain.ncType.enableApprovalRelation == "T") {
                        if ( this.orignalGridData[j].disposition == this.approvalGroupNcTypeList[i].disposition && this.orignalGridData[j].approvalGroup == this.approvalGroupNcTypeList[i].approvalGroup &&  this.orignalGridData[j].locateCode == this.approvalGroupNcTypeList[i].locateCode) {
                            this.warningMessage = this.vari[0].DUPLICATE_APPROVAL_RECORD_EXIST;
                            angular.element( "#apprWarningMess" ).modal( "show" );
                            error = true;
                            break;
                        }
                    } else {
                        if ( this.orignalGridData[j].disposition == this.approvalGroupNcTypeList[i].disposition && this.orignalGridData[j].approvalGroup == this.approvalGroupNcTypeList[i].approvalGroup) {
                            this.warningMessage = this.vari[0].DUPLICATE_APPROVAL_RECORD_EXIST;
                            angular.element( "#apprWarningMess" ).modal( "show" );
                            error = true;
                            break;
                        }
                    }
                }
            }
        }
        if (!error) {
            let params = {
                "ncApprovalsList": this.approvalGroupNcTypeList,
                "businessUnit":    this.domain.ncType.businessUnit,
                "typeCode":        this.domain.ncType.typeCode
            };
            this.ncTypeSetupApprovalGroupService.createUpdateDeleteNcApproval( params ).then( data =>{
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    if ( data.message == "RELATION_EXIST" ) {
                        this.warningMessage = this.vari[0].DUPLICATE_APPROVAL_RECORD_EXIST;
                    } else if ( data.message == "INVALID_DISPOSITION" ) {
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_DISPOSITION;
                    } else if ( data.message == "INVALID_APPROVAL_GROUP" ) {
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_APPROVAL_GROUP;
                    } else if ( data.message == "INVALID_LOCATION_CODE" ) {
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_LOCATION_CODE;
                    } else if ( data.message == "INVALID_WA" ) {
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_APPLY_TO_WA;
                    } else {
                        this.warningMessage = data.message;
                    }
                    angular.element( "#apprWarningMess" ).modal( "show" );
                } else {
                    this.getApprovalListData();
                    getGridInstance( this.approvalGroupNcTypeListGridContainer ).refresh();
                    this.isGridDataModified = false;
                }
            } );
        }
    }

    deleteData () {
        let dataGrid = getGridInstance( this.approvalGroupNcTypeListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows ) {
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach( rowKeys, ( row ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = gridGetRowIndexByKey( self.approvalGroupNcTypeListGridContainer, row );
                gridDeleteRow( self.approvalGroupNcTypeListGridContainer, rIndex );
            } );
        }
    }

    deleteRow ( row, defer, e) {
        if ( row ) {
            let apprGrpArray = [];
            row.isDelete = "T";
            apprGrpArray.push(row);
            let params = {
                "ncApprovalsList": apprGrpArray,
                "businessUnit":    this.domain.ncType.businessUnit,
                "typeCode":        this.domain.ncType.typeCode
            };
            this.ncTypeSetupApprovalGroupService.createUpdateDeleteNcApproval( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#apprWarningMess" ).modal( "show" );
                    defer.reject( this.warningMessage );
                    e.cancel();
                } else {
                    defer.resolve();
                    this.orignalGridData.splice( gridGetRowIndexByKey( this.approvalGroupNcTypeListGridContainer, row), 1 );
                }
            } );
        } else {
            defer.reject();
            e.cancel();
        }
    }

    openGridDispositionCode(index) {
        if (!this.isScreenReadOnlyGrid) {
            let datagrid = getGridInstance(this.approvalGroupNcTypeListGridContainer);
            this.gridDataKey = datagrid.getKeyByRowIndex(index);
            angular.element("#dispositionCodeQuery").modal("show");
            openDispositionCodeFindForm(this);
        }
    }

    dispositionCodeFindFormGridClickOK(selectedRowData) {
        angular.element('#dispositionCodeQuery').modal('hide');
        if (selectedRowData && selectedRowData.disCode) {
            this.gridDataKey.disposition = selectedRowData.disCode;
            this.gridDataKey.isEdited = "T";
            this.dataChangedInGrid();
        }
    }

    openLocationCodeFindForm(index) {
        if (this.domain.ncType.enableApprovalRelation == "T" && !this.isScreenReadOnlyGrid) {
            let datagrid = getGridInstance(this.approvalGroupNcTypeListGridContainer);
            this.gridDataKey = datagrid.getKeyByRowIndex(index);
            let params = {
                "moduleType": "NC"
            };
            angular.element("#locationQuery").modal("show");
            openLocationFindForm(this, params, false);
        }
    }

    locationFindFormGridClickOK(selectedRowData) {
        angular.element("#locationQuery").modal("hide");
        if (selectedRowData && selectedRowData[0].locateCode) {
            this.gridDataKey.locateCode = selectedRowData[0].locateCode;
            this.gridDataKey.isEdited = "T";
            this.dataChangedInGrid();
        }
    }

    openGridPersonApprovalGroupModal(index) {
        if (!this.isScreenReadOnlyGrid) {
            let datagrid = getGridInstance(this.approvalGroupNcTypeListGridContainer);
            this.gridDataKey = datagrid.getKeyByRowIndex(index);
            openPersonApprovalGroupModal(this, "NC_TYPE_APPR", true);
        }
    }

    approvalGroupClickOk(apprGroup) {
        if (apprGroup) {
            this.gridDataKey.approvalGroup = apprGroup;
            this.gridDataKey.isEdited = "T";
            this.dataChangedInGrid();
        }
    }

    enableDisableLocation() {
        this.domain.isGridDataModified = true;
        getGridInstance(this.approvalGroupNcTypeListGridContainer).columnOption( "locateCode", "visible",  this.domain.ncType.enableApprovalRelation == "T" );
        getGridInstance(this.approvalGroupNcTypeListGridContainer).refresh();
    }

    enableApprovalRelationEdit(val) {
        if (val == 'T') {
            angular.element('#activateApprovalRelationCheckedModal').modal('show');
        } else if (val == 'F') {
            angular.element('#activateApprovalRelationUncheckedModal').modal('show');
        }
        this.enableDisableLocation();
    }

    activateApprovalRelationCheckedModalClickCancel() {
        this.domain.ncType.enableApprovalRelation = 'F';
        this.enableDisableLocation();
        this.domain.isGridDataModified = false;
    }

    activateApprovalRelationUncheckedModalClickCancel() {
        this.domain.ncType.enableApprovalRelation = 'T';
        this.enableDisableLocation();
        this.domain.isGridDataModified = false;
    }

    activateApprovalRelationModalClickYes() {
        this.domain.setNcTypeAndEditedType('enableApprovalRelation', this.domain.ncType.enableApprovalRelation);
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.isGridDataModified || this.domain.isGridDataModified) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#apprWarningMess' ).modal( 'show' );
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
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default ncTypeSetupApprovalGroupController;
