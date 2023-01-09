// LINT_TAG BD0547177F40E679A2EF19FF8A01691FF693E6D622458158F7046265DB94FCD
'use strict';
import $log from 'hlog';
import dmTypeController from '../dmType.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, gridGetRowIndexByKey, gridDeleteRow } from '../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openPersonApprovalGroupModal } from '../../../common/reassigneeFindForm/reassigneeFindForm.controller';

class dmTypeApprovalGroupController extends dmTypeController {
    constructor(dmTypeApprovalGroupService, dataService, $state, dmtypedomain, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService) {
        super('dmTypeApprovalGroup', dataService, dmtypedomain, dmTypeApprovalGroupService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmtypedomain;
        this.dmTypeApprovalGroupService = dmTypeApprovalGroupService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.$compile = $compile;

        this.approvalGroupDMTypeListGridContainer = this.enums.APPROVAL_GROUP_DM_TYPE_LIST_GRID_CONTAINER;
        this.approvalGroupDMTypeListGenericName = this.enums.APPROVAL_GROUP_DM_TYPE_LIST_GRID_GENERIC_NAME;
        this.approvalGroupDMTypeList = [];
        this.approvalGroupDMTypeListGridConfig = null;
        this.selectedRelationIndex = 0;
        this.newRecIndex = 0;
        this.isGridDataModified = false;
        this.messageDialogBoxService = messageDialogBoxService;

        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            self.approvalGroupDMTypeListGridConfig = self.approvalGetGridConfig( self );
        } );

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.selectedRelationIndex = 0;
            self.newRecIndex = 0;
            self.isGridDataModified = false;
            self.loadGridData(self.domain.dmType);
        });

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.selectedRelationIndex = 0;
            self.newRecIndex = 0;
            self.isGridDataModified = false;
            self.loadGridData(self.domain.dmType);
        });

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.selectedRelationIndex = 0;
            self.newRecIndex = 0;
            self.isGridDataModified = false;
            self.loadGridData(self.domain.dmType);
        });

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
            this.approvalGroupDMTypeListGridConfig = this.approvalGetGridConfig( this );
        }
    }

    manageScreenAccess() {
        this.isScreenReadOnlyGrid = this.domain.screenIsViewOnly;
        this.gridCanEdit = !this.isScreenReadOnlyGrid;
        if (this.userData.businessUnit != this.domain.dmType.businessUnit) {
            this.isScreenReadOnlyGrid = true;
            this.gridCanEdit = !this.isScreenReadOnlyGrid;
        }
    }

    getApprovalListData() {
        if (this.domain.dmType && this.domain.dmType.dmTypeCode) {
            let params = {
                "dmType":       this.domain.dmType.dmTypeCode,
                "businessUnit": this.domain.dmType.businessUnit
            };
            this.dataService.getDmTypeToAprovalsList(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element("#apprWarningMess").modal("show");
                } else {
                    this.approvalGroupDMTypeList = data.data.dmTypeToAprovalsList ? data.data.dmTypeToAprovalsList : [];
                    this.orignalGridData = angular.copy(this.approvalGroupDMTypeList);
                }
            });
        }
    }

    approvalGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getApprovalListColumn( this.vari[0], this.domain.dmType.enableApprovalRelation == "T" );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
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
            var dataGrid = getGridInstance( self.approvalGroupDMTypeListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && !this.newRecIndex) {
                self.selectedRelationIndex = 0;
                e.component.selectRowsByIndexes( 0 );
                getGridInstance(this.approvalGroupDMTypeListGridContainer).columnOption( "locateCode", "visible",  this.domain.dmType.enableApprovalRelation == "T" );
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
                if (col.dataField === 'approvalGroup') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.approvalGroup) {
                            container.append(`${options.data.approvalGroup} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (self.domain.dmType.businessUnit == self.userData.businessUnit || self.isScreenReadOnlyGrid) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right" ng-click="vm.openGridPersonApprovalGroupModal(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.approvalGroup,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value);
                                    options.data.isEdited = "T";
                                    self.dataChangedInGrid();
                                }
                            });
                        if (self.domain.dmType.businessUnit == self.userData.businessUnit || self.isScreenReadOnlyGrid) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width:10px;" ng-click = "vm.openGridPersonApprovalGroupModal(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            } );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            // if ( e.parentType == 'dataRow' ) {
            // if ( e.dataField == 'disposition' ) {
            //     e.editorElement.addClass( "uppercase" );
            //     e.editorOptions.maxLength = 3;
            //     self.columnValueChanged(e, "disposition");
            // }
            // if ( e.dataField == 'approvalGroup' ) {
            //     // e.editorElement.addClass( "uppercase" );
            //     // e.editorOptions.maxLength = 8;
            //     self.columnValueChanged(e, "approvalGroup");
            // }
            if ( e.dataField == 'asmntOrder' ) {
                self.columnValueChanged(e, "asmntOrder");
            }
            // if ( e.dataField == 'applyToWa' ) {
            //     self.columnValueChanged(e, "applyToWa");
            // }
            // if ( e.dataField == 'applyToPopup' ) {
            //     self.columnValueChanged(e, "applyToPopup");
            // }
            // if ( e.dataField == 'locateCode' ) {
            //     self.columnValueChanged(e, "locateCode");
            // }
            // }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.approvalGroupDMTypeList.indexOf(e.data);
            if (index != self.selectedRelationIndex || this.domain.dmType.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
        };
        gridConfig.onCellClick = (e) => {
            // $log.info('onCellClick', e);
            // if (e.data && (e.data.businessUnit != self.userData.businessUnit ) ) {
            //     self.disableDeleteButton = true;
            //     e.component.columnOption("disposition", "allowEditing", false);
            //     e.component.columnOption("approvalGroup", "allowEditing", false);
            //     e.component.columnOption("applyToWa", "allowEditing", false);
            //     e.component.columnOption("asmntOrder", "allowEditing", false);
            //     e.component.columnOption("applyToPopup", "allowEditing", false);
            //     e.component.columnOption("locateCode", "allowEditing", false);
            // } else {
            //     self.disableDeleteButton = false;
            //     e.component.columnOption("disposition", "allowEditing", true);
            //     e.component.columnOption("approvalGroup", "allowEditing", true);
            //     e.component.columnOption("applyToWa", "allowEditing", true);
            //     e.component.columnOption("asmntOrder", "allowEditing", true);
            //     e.component.columnOption("applyToPopup", "allowEditing", true);
            //     e.component.columnOption("locateCode", "allowEditing", this.domain.dmType.enableApprovalRelation == "T");
            // }
            if ( self.isGridDataModified == false) {
                self.newRecIndex = self.approvalGroupDMTypeList.indexOf(e.data);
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
                    self.selectedRelationIndex = self.approvalGroupDMTypeList.indexOf(data);
                } else {
                    self.selectedRelationIndex = self.approvalGroupDMTypeList.length - 1;
                }
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
        };
        gridConfig.onRowUpdating = ( e ) => {
            // if ( e.newData.disposition ) {
            //     e.newData.disposition = e.newData.disposition ? e.newData.disposition.toUpperCase() : null;
            // }
            // if ( e.newData.approvalGroup ) {
            //     e.newData.approvalGroup = e.newData.approvalGroup ? e.newData.approvalGroup.toUpperCase() : null;
            // }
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
        gridConfig.stateStoring = initGridStateStoring( self, self.approvalGroupDMTypeListGridContainer, self.approvalGroupDMTypeListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.approvalGroupDMTypeListGridContainer, self.approvalGroupDMTypeListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    getApprovalListColumn(lang, isLocationVisible) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "caption":   lang.LOGIN_ID_APPROVAL_GROUP,
            },
            {
                "alignment":    'center',
                "dataField":    'asmntOrder',
                "caption":      lang.ASSIGNMENT_ORDER,
                "allowEditing": true,
            },
            {
                "alignment":          'center',
                "dataField":          'approvals',
                "caption":            lang.APPROVAL,
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.approvals == 'T' || data.approvals == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'notification',
                "caption":            lang.NOTIFICATION,
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.notification == 'T' || data.notification == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                }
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
            self.dataChangedInGrid();
        };
    }

    dataChangedInGrid () {
        if ( !this.dataLoading && !this.isScreenReadOnlyGrid ) {
            this.isGridDataModified = true;
        }
    }

    cancelChange() {
        this.approvalGroupDMTypeList = angular.copy(this.orignalGridData);
        getGridInstance(this.approvalGroupDMTypeListGridContainer).refresh();
        this.isGridDataModified = false;
    }

    addRow() {
        let row = {
            "dmTypeToAprovalsPk": 0,
            "approvalGroup":      "",
            "asmntOrder":         null,
            "approvals":          "T",
            "notification":       "T",
            "businessUnit":       this.domain.dmType.businessUnit,
        };
        this.approvalGroupDMTypeList.push(row);
        this.selectedRelationIndex = this.approvalGroupDMTypeList.length - 1;
        this.newRecIndex = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.approvalGroupDMTypeListGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.dataChangedInGrid();
    }

    saveData () {
        let error = false;
        for (let i = 0;i < this.approvalGroupDMTypeList.length;i++) {
            if (!this.approvalGroupDMTypeList[i].approvalGroup) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_APPROVAL_GROUP;
                angular.element( "#apprWarningMess" ).modal( "show" );
                error = true;
                break;
            } else if (this.approvalGroupDMTypeList[i].asmntOrder == 0 || this.approvalGroupDMTypeList[i].asmntOrder < 0 ) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_POSITIVE_ASMNT_ORDER;
                angular.element( "#apprWarningMess" ).modal( "show" );
                error = true;
                break;
            }
        }
        if (!error) {
            let editedRelationList = [];
            editedRelationList.push(this.approvalGroupDMTypeList[this.selectedRelationIndex]);
            let params = {
                "dmTypeToAprovalsList": editedRelationList,
                "dmTypeCode":           this.domain.dmType.dmTypeCode,
            };
            this.dataService.saveOrUpdateDmTypeToApprovals( params ).then( data =>{
                $log.info( 'Received: ', data );
                data = data.data;
                if ( data.message && data.message != "RECORD_UPDATE" ) {
                    if ( data.message == "DUPLICATE_APPROVALS_CODE" ) {
                        this.warningMessage = this.vari[0].DUPLICATE_APPROVAL_RECORD_EXIST;
                    } else if ( data.message == "INVALID_DISPOSITION" ) {
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_DISPOSITION;
                    } else if ( data.message == "INVALID_LOGINID" || data.message == "INVALID_APPR_GROUP" || data.message == "INVALID_MIXED" ) {
                        this.warningMessage = this.vari[0][data.message];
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
                    getGridInstance( this.approvalGroupDMTypeListGridContainer ).refresh();
                    this.isGridDataModified = false;
                }
            });
        }
    }

    deleteData () {
        let dataGrid = getGridInstance( this.approvalGroupDMTypeListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows ) {
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach( rowKeys, ( row ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = gridGetRowIndexByKey( self.approvalGroupDMTypeListGridContainer, row );
                gridDeleteRow( self.approvalGroupDMTypeListGridContainer, rIndex );
            } );
        }
    }

    deleteRow ( row, defer, e) {
        if ( row ) {
            this.dataService.deleteDmTypeToApprovals( row ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#apprWarningMess" ).modal( "show" );
                    defer.reject( this.warningMessage );
                    e.cancel();
                } else {
                    defer.resolve();
                    this.orignalGridData.splice( gridGetRowIndexByKey( this.approvalGroupDMTypeListGridContainer, row), 1 );
                }
            } );
        } else {
            defer.reject();
            e.cancel();
        }
    }

    openGridPersonApprovalGroupModal(index) {
        if (!this.isScreenReadOnlyGrid) {
            let datagrid = getGridInstance(this.approvalGroupDMTypeListGridContainer);
            this.gridDataKey = datagrid.getKeyByRowIndex(index);
            openPersonApprovalGroupModal(this, "DM_TYPE_APPR", false);
        }
    }

    approvalGroupClickOk(apprGroup) {
        if (apprGroup) {
            this.gridDataKey.approvalGroup = apprGroup;
            this.gridDataKey.isEdited = "T";
            this.dataChangedInGrid();
        }
    }

    /*
    openGridPersonApprovalGroupModal(index) {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(data) {
        let exist = false;
        for (let j = 0; j < this.approvalGroupDMTypeList.length; j++) {
            if (data[0].loginId === this.approvalGroupDMTypeList[j].approvalGroup) {
                exist = true;
                break;
            } else {
                exist = false;
            }
        }
        if (!exist) {
            if (data != null && data[0] != null) {
                this.approvalGroupDMTypeList[this.selectedRelationIndex].approvalGroup = data[0].loginId;
            }
        } else {
            this.warningMessage = this.vari[0].DUPLICATE_APPROVAL_RECORD_EXIST;
            angular.element( '#apprWarningMess' ).modal( 'show' );
        }
        angular.element('#loginIdQuery').modal('hide');
    }
    */

    locationChange() {
        getGridInstance(this.approvalGroupDMTypeListGridContainer).columnOption( "locateCode", "visible",  this.domain.dmType.enableApprovalRelation == "T" );
        getGridInstance(this.approvalGroupDMTypeListGridContainer).refresh();
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType :" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.isGridDataModified) {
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

export default dmTypeApprovalGroupController;
