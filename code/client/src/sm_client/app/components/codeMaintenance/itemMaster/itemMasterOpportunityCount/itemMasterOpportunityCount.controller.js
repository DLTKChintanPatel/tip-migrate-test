// LINT_TAG 81C7354E33F9D8753EF0B04965472A7D6622EF7EE4550A778897623AD28DAFF8
'use strict';
import $log from 'hlog';
import ItemMasterController from '../itemMaster.controller';
import GridController from '../../../grid/grid.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openProcessCodeFindForm } from '../../../common/processCodeFindForm/processCodeFindForm.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';

import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridGetRowIndexByKey, gridDeleteRow } from '../../../grid/grid.controller';

class ItemMasterOpportunityCount extends ItemMasterController {
    constructor ( itemMasterOpportunityCountService, dataService, $state, itemmasterdomain, itemMasterService, $stateParams, $q, $scope, $location, $timeout, $compile, messageDialogBoxService ) {
        super( 'itemMasterOpportunityCount', dataService, itemmasterdomain, itemMasterService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService );
        this.scope = $scope;
        this.location = $location;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.itemmasterdomain = itemmasterdomain;
        this.itemMasterOpportunityCountService = itemMasterOpportunityCountService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.$state = $state;
        this.$compile = $compile;
        this.findFormLoaded = {};
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "itemMasterOpportunityCount tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on( 'UPDATE_DOMAIN_OBJ', function ( event, arg ) {
            // self.updateDomainCritObjectOnTabChange();
        } );

        $scope.$on( 'CREATE_NEW_CRIT', function ( event, arg ) {
            self.createNewCrit();
        } );

        $scope.$on( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED', function ( event, arg ) {
            self.isDataModified = false;
            self.selectedRelationIndex = 0;
            self.newRecIndex = 0;
            self.loadDataOnScreen();
        } );

        $scope.$on( 'LOAD_ITEM_MASTER_HOLD_DATA', function ( event, arg ) {
            self.isDataModified = false;
            self.selectedRelationIndex = 0;
            self.newRecIndex = 0;
            self.loadDataOnScreen();
        } );

        this.opportunityCountListGridContainer = this.enums.OPPORTUNITY_COUNT_LIST_GRID_CONTAINER;
        this.opportunityCountListGenericName = this.enums.OPPORTUNITY_COUNT_LIST_GENERIC_NAME;
        this.opportunityCountList = [];
        this.newRecIndex = 0;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            self.opportunityCountListGridConfig = self.listGetGridConfig( self );
        } );

        this.isDataModified = false;
        this.gridCanEdit = true;
        this.disableDeleteButton = true;
        // this.itemmasterdomain.createNewDisable = false
        // this.itemmasterdomain.deleteDisable = false

        // this.isDataModified = false
        this.loadDataOnScreen();

        $( '#warningMess' ).on( 'hidden.bs.modal', function () {
            self.focusCell(self.focusId);
        } );
    }

    loadDataOnScreen () {
        let self = this;
        this.dataLoading = true;
        this.itemMasterRecord = this.itemmasterdomain.modifiedItemMasterRecord ? angular.copy( this.itemmasterdomain.modifiedItemMasterRecord ) : angular.copy( this.itemmasterdomain.selectedListRow );
        if (this.itemMasterRecord) {
            this.loadOpportunityCountData();
        }
        this.manageScreenAccess();
        setTimeout( function () {
            self.dataLoading = false;
        }, 300 );
        if ( this.vari ) {
            this.opportunityCountListGridConfig = this.listGetGridConfig( this );
        }
    }

    manageScreenAccess () {
        this.isScreenReadOnly = false;
        this.gridCanEdit = true;
        this.itemmasterdomain.saveDataDisable = this.itemmasterdomain.modifiedItemMasterRecord ? false : true;
        if ( this.itemmasterdomain.accessType != "E" || (this.itemMasterRecord && (this.itemMasterRecord.businessUnit != this.userData.businessUnit || this.itemMasterRecord.RStatus != "A"))) {
            this.isScreenReadOnly = true;
            this.itemmasterdomain.deleteDisable = true;
            if (this.itemmasterdomain.accessType != "E") {
                this.itemmasterdomain.createNewDisable = true;
                this.itemmasterdomain.deleteDisable = true;
            }
            this.gridCanEdit = false;
        } else if (this.itemmasterdomain.modifiedItemMasterRecord) {
            this.itemmasterdomain.createNewDisable = true;
            this.itemmasterdomain.deleteDisable = true;
            this.gridCanEdit = false;
        }
    }

    loadOpportunityCountData() {
        let params = {
            "businessUnit": this.itemMasterRecord.businessUnit,
            "partNumber":   this.itemMasterRecord.partNumber
        };
        this.itemMasterOpportunityCountService.getOpportunityCountDataForItemMaster(params).then( data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#opportunityCountListWarningModal").modal("show");
            } else {
                this.opportunityCountList = data.pnToOperationList ? data.pnToOperationList : [];
                this.orignalGridData = angular.copy(this.opportunityCountList);
            }
        });
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getOpportunityCountListGridColumns( this.vari[0] );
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
            this.firstLoad = false;
            var dataGrid = getGridInstance( self.opportunityCountListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && !this.newRecIndex) {
                self.selectedRelationIndex = 0;
                self.selectedRelation = self.opportunityCountList[self.selectedRelationIndex];
                e.component.selectRowsByIndexes( 0 );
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
                if (col.dataField === 'processCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.processCode) {
                            container.append(`${options.data.processCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (self.itemMasterRecord.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridProcessCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.processCode,
                                "maxLength": 20,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    options.key.isModified = true;
                                    self.dataChanged();
                                }
                            });
                        if (self.itemMasterRecord.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width:10px;" ng-click = "vm.openGridProcessCodeFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
                if (col.dataField === 'operationCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.operationCode) {
                            container.append(`${options.data.operationCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (self.itemMasterRecord.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openGridOperationCodeFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.operationCode,
                                "maxLength": 15,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    options.key.isModified = true;
                                    self.dataChanged();
                                }
                            });
                        if (self.itemMasterRecord.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width:10px;" ng-click = "vm.openGridOperationCodeFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
                if (col.dataField === 'emailTo') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.emailTo) {
                            container.append(`${options.data.emailTo} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (self.itemMasterRecord.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openLoginIdForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":          options.data.emailTo,
                                "maxLength":      8,
                                "onValueChanged": (e) => {
                                    options.setValue(e.value);
                                    options.key.isModified = true;
                                    self.dataChanged();
                                }
                            });
                        if (self.itemMasterRecord.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width:10px;" ng-click = "vm.openLoginIdForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
                if ( col.dataField === 'applyToDpm' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'T', "value": 'T' },
                            { "key": 'F', "value": 'F' },
                            { "key": '', "value": '' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if ( col.dataField === 'processDefault' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'T', "value": 'T' },
                            { "key": 'F', "value": 'F' },
                            { "key": '', "value": '' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
            } );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            // if ( e.parentType == 'dataRow' ) {
            // if ( e.dataField == 'operationCode' ) {
            //     e.editorElement.addClass( "uppercase" );
            //     e.editorOptions.maxLength = 15;
            //     self.columnValueChanged(e, "operationCode");
            // }
            // if ( e.dataField == 'processCode' ) {
            //     e.editorElement.addClass( "uppercase" );
            //     e.editorOptions.maxLength = 20;
            //     self.columnValueChanged(e, "processCode");
            // }
            if ( e.dataField == 'opportunityCount' ) {
                self.columnValueChanged(e, "opportunityCount");
            }
            if ( e.dataField == 'applyToDpm' ) {
                self.columnValueChanged(e, "applyToDpm");
            }
            if ( e.dataField == 'processDefault' ) {
                self.columnValueChanged(e, "processDefault");
            }
            if ( e.dataField == 'groupSize' ) {
                self.columnValueChanged(e, "groupSize");
            }
            if ( e.dataField == 'calcFrequency' ) {
                self.columnValueChanged(e, "calcFrequency");
            }
            if ( e.dataField == 'cpv' ) {
                self.columnValueChanged(e, "cpv");
            }
            // if ( e.dataField == 'emailTo' ) {
            //     self.columnValueChanged(e, "emailTo");
            // }
            // }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = self.opportunityCountList.indexOf(e.data);
            if ((self.isDataModified == true && index != self.selectedRelationIndex) || this.itemMasterRecord.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            }
            // self.oldRecord.gcontractProgramRelPk = e.data.gcontractProgramRelPk;
            // self.gridDataCopyBeforeInserting = angular.copy(self.contractToProgramRelationGridData);
        };
        gridConfig.onCellClick = (e) => {
            if (e.data && (e.data.businessUnit != self.userData.businessUnit || !e.data.isNew) ) {
                self.disableDeleteButton = true;
                e.component.columnOption("processCode", "allowEditing", false);
                e.component.columnOption("operationCode", "allowEditing", false);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("processCode", "allowEditing", true);
                e.component.columnOption("operationCode", "allowEditing", true);
            }
            if ( self.isDataModified == false) {
                self.newRecIndex = self.opportunityCountList.indexOf(e.data);
                e.component.selectRowsByIndexes(self.newRecIndex);
            } else {
                e.cancel = true;
            }
            // self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (self.isDataModified == false) {
                let data = e.selectedRowsData.length > 0 ? e.selectedRowsData[0] : null;
                if (data) {
                    self.selectedRelationIndex = self.opportunityCountList.indexOf(data);
                } else {
                    self.selectedRelationIndex = self.opportunityCountList.length - 1;
                }
            } else {
                e.component.selectRowsByIndexes(self.selectedRelationIndex);
            }
        };
        gridConfig.onRowUpdating = ( e ) => {
            if ( e.newData.processCode ) {
                e.newData.processCode = e.newData.processCode ? e.newData.processCode.toUpperCase() : null;
            }
            if ( e.newData.operationCode ) {
                e.newData.operationCode = e.newData.operationCode ? e.newData.operationCode.toUpperCase() : null;
            }
        };
        // gridConfig.onInitNewRow = ( e ) =>{
        //     $log.info( 'onInitNewRow', e );
        //     e.component.columnOption( "processCode", "allowEditing", true );
        //     e.component.columnOption( "operationCode", "allowEditing", true );
        //     e.component.columnOption( "opportunityCount", "allowEditing", true );
        //     e.component.columnOption( "applyToDpm", "allowEditing", true );
        //     e.component.columnOption( "processDefault", "allowEditing", true );
        //     e.component.columnOption( "groupSize", "allowEditing", true );
        //     e.component.columnOption( "calcFrequency", "allowEditing", true );
        //     e.component.columnOption( "cpv", "allowEditing", true );
        //     e.component.columnOption( "emailTo", "allowEditing", true );
        //     e.component.columnOption( "cpv", "allowEditing", true );
        // };
        // gridConfig.onCellPrepared = ( e ) =>{
        //     if ( e.rowType == "data" && e.column.command == "edit" ) {
        //         var $links = e.cellElement.find( ".dx-link" );
        //         if ( this.itemMasterRecord.businessUnit != this.userData.businessUnit ) {
        //             $links.filter( ".dx-link-edit" ).remove();
        //             $links.filter( ".dx-link-delete" ).remove();
        //         }
        //     }

        //     if ( e.rowType != "data" || !e.row.isEditing ) {
        //         return;
        //     }
        //     if ( e.column.dataField === 'critCode' && !e.row.inserted ) {
        //         // e.component.columnOption( "StatusCode", "cssClass", 'readonly' );
        //         // e.component.columnOption("criteriaCode", "allowEditing", false);
        //     }

        //     // }
        // };
        // gridConfig.onRowInserted = ( e ) => {
        //     if(!e.data.isNew){
        //         e.component.columnOption( "processCode", "allowEditing", false );
        //         e.component.columnOption( "operationCode", "allowEditing", false );
        //     }
        //     else{
        //         e.component.columnOption( "processCode", "allowEditing", true );
        //         e.component.columnOption( "operationCode", "allowEditing", true );
        //     }

        // };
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
        gridConfig.stateStoring = initGridStateStoring( self, self.opportunityCountListGridContainer, self.opportunityCountListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.opportunityCountListGridContainer, self.opportunityCountListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.opportunityCountList );
        };
        return gridConfig;
    }

    getOpportunityCountListGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'operationCode',
                "allowEditing": false,
                "caption":      lang.OPERATION_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'processCode',
                "allowEditing": false,
                "caption":      lang.PROCESS_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'opportunityCount',
                "allowEditing": true,
                "caption":      lang.OPPORTUNITY_COUNT,
                "dataType":     'number',
            },
            {
                "alignment":    'center',
                "dataField":    'applyToDpm',
                "allowEditing": true,
                "caption":      lang.USE_FOR_DPM_OPERATION_CALCULATION,
                "width":        190
            },
            {
                "alignment":    'center',
                "dataField":    'processDefault',
                "allowEditing": true,
                "caption":      lang.AUTOFILL_PROCESS_CODE_FOR_NEW_IN_PROCESS_INSPECTION,
                "width":        220
            },
            {
                "alignment":    'center',
                "dataField":    'groupSize',
                "allowEditing": true,
                "caption":      lang.CALCULATION_GROUP_SIZE,
                "dataType":     'number',
            },
            {
                "alignment":    'center',
                "dataField":    'calcFrequency',
                "allowEditing": true,
                "caption":      lang.CALCULATION_FREQUENCY,
                "dataType":     'number',
            },
            {
                "alignment":    'center',
                "dataField":    'cpv',
                "allowEditing": true,
                "caption":      lang.CONTROL_POINT_VALUE,
                "dataType":     'number',
            },
            {
                "alignment":    'center',
                "dataField":    'emailTo',
                "allowEditing": true,
                "caption":      lang.NOTIFICATION
            },
            {
                "alignment":    'center',
                "dataField":    'lastCalcDate',
                "allowEditing": false,
                "caption":      lang.LAST_CALCULATION,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'loginid',
                "allowEditing": false,
                "caption":      lang.REVISED_BY,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "allowEditing": false,
                "caption":      lang.DATE_REVISED,
                "dataType":     "date",
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    columnValueChanged(e, fieldName) {
        let self = this;
        e.editorOptions.onValueChanged = function (args) {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value;
            e.row.data.isModified = true;
            self.dataChanged();
        };
    }

    dataChanged () {
        if ( !this.dataLoading && !this.isScreenReadOnly ) {
            this.isDataModified = true;
        }
    }

    cancelChange() {
        this.opportunityCountList = angular.copy(this.orignalGridData);
        getGridInstance(this.opportunityCountListGridContainer).refresh();
        this.isDataModified = false;
    }

    addRow() {
        let row = {
            "GPnToOperationPk": 0,
            "processCode":      "",
            "operationCode":    "",
            "partNumber":       this.itemMasterRecord.partNumber,
            "opportunityCount": null,
            "businessUnit":     this.itemMasterRecord.businessUnit,
            "loginid":          this.userData.loginId,
            "groupSize":        null,
            "emailTo":          "",
            "cpv":              null,
            "calcFrequency":    null,
            "processDefault":   "F",
            "applyToDpm":       "F",
            "isNew":            true
        };
        this.opportunityCountList.push(row);
        this.selectedRelationIndex = this.opportunityCountList.length - 1;
        this.newRecIndex = this.selectedRelationIndex;
        let dataGrid = getGridInstance(this.opportunityCountListGridContainer);
        dataGrid.selectRowsByIndexes(this.selectedRelationIndex);
        this.dataChanged();
    }

    deleteData () {
        let dataGrid = getGridInstance( this.opportunityCountListGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows ) {
            let rowKeys = dataGrid.getSelectedRowKeys();
            let self = this;
            angular.forEach( rowKeys, ( row ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = gridGetRowIndexByKey( self.opportunityCountListGridContainer, row );
                gridDeleteRow( self.opportunityCountListGridContainer, rIndex );
            } );
        }
    }

    saveData () {
        let error = false;
        for (let i = 0;i < this.opportunityCountList.length;i++) {
            if (!this.opportunityCountList[i].operationCode) {
                this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_OPERATION;
                angular.element( "#warningMess" ).modal( "show" );
                error = true;
                break;
            }
        }
        if (!error) {
            for (let i = 0;i < this.opportunityCountList.length && !error;i++) {
                for (let j = 0;j < this.orignalGridData.length && this.opportunityCountList[i].isNew && !error;j++) {
                    if ( this.orignalGridData[j].operationCode == this.opportunityCountList[i].operationCode && this.orignalGridData[j].processCode == this.opportunityCountList[i].processCode) {
                        this.warningMessage = this.vari[0].DUPLICATE_RECORD_EXIST;
                        angular.element( "#warningMess" ).modal( "show" );
                        error = true;
                        break;
                    }
                }
            }
        }
        if (!error) {
            let params = {
                "gPnToOperationList": this.opportunityCountList,
                "businessUnit":       this.itemMasterRecord.businessUnit,
                "partNumber":         this.itemMasterRecord.partNumber
            };
            this.itemMasterOpportunityCountService.saveOrUpdateOpportunityCount( params ).then( data =>{
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    if ( data.message == "RELATION_EXIST" ) {
                        this.warningMessage = this.vari[0].DUPLICATE_RECORD_EXIST;
                    } else if ( data.message == "INVALID_PROCESS_CODE" ) {
                        this.focusId = 'processCode';
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_PROCESS_CODE;
                    } else if ( data.message == "INVALID_OPERATION" ) {
                        this.focusId = 'operationCode';
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_OPERATION;
                    } else if ( data.message == "INVALID_LOGINID" ) {
                        this.focusId = 'emailTo';
                        this.warningMessage = this.vari[0].INVALID_LOGINID;
                    } else {
                        this.warningMessage = data.message;
                    }
                    angular.element( "#warningMess" ).modal( "show" );
                } else {
                    this.loadOpportunityCountData();
                    getGridInstance( this.opportunityCountListGridContainer ).refresh();
                    this.isDataModified = false;
                }
            } );
        }
    }

    focusCell( dataField ) {
        let dataGrid = getGridInstance( this.opportunityCountListGridContainer );
        let selectedRow = dataGrid.getSelectedRowsData()[0];
        if ( selectedRow && dataField ) {
            let rIndex = gridGetRowIndexByKey( this.opportunityCountListGridContainer, selectedRow );
            dataGrid.focus(dataGrid.getCellElement(rIndex, dataField));
            this.focusId = "";
        }
    }

    deleteRow ( row, defer, e) {
        if ( row ) {
            let params = {
                "partNumber":    this.itemMasterRecord.partNumber,
                "operationCode": row.operationCode,
                "processCode":   row.processCode,
                "businessUnit":  row.businessUnit,
            };
            this.itemMasterOpportunityCountService.deleteOpportunityCount( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#warningMess" ).modal( "show" );
                    defer.reject( this.warningMessage );
                    e.cancel();
                } else {
                    defer.resolve();
                    this.orignalGridData.splice( gridGetRowIndexByKey( this.opportunityCountListGridContainer, row), 1 );
                }
            } );
        } else {
            defer.reject();
            e.cancel();
        }
    }

    //Find Form Start
    openGridProcessCodeFindForm(index) {
        let datagrid = getGridInstance(this.opportunityCountListGridContainer);
        this.gridDataKey = datagrid.getKeyByRowIndex(index);
        if (this.gridDataKey.isNew) {
            this.findFormLoaded.processCodeFindForm = true;
            this.timeout(() => {
                angular.element('#processCodeQuery').modal('show');
                openProcessCodeFindForm(this);
            }, 0);
        }
    }

    processCodeFindFormGridClickOK(data) {
        angular.element('#processCodeQuery').modal('hide');
        if (data && data[0].processCode) {
            this.gridDataKey.processCode = data[0].processCode;
            this.dataChanged();
        }
    }

    openGridOperationCodeFindForm(index) {
        let datagrid = getGridInstance(this.opportunityCountListGridContainer);
        this.gridDataKey = datagrid.getKeyByRowIndex(index);
        if (this.gridDataKey.isNew) {
            let params = {};
            params.appliesTo = [ "APPLIES_TO_NC" ];
            this.findFormLoaded.operationFindForm = true;
            this.timeout(() => {
                openOperationFindForm(this, params);
            }, 0);
        }
    }

    selectOperationFind(data) {
        if (data && data[0] && data[0].operationCode) {
            this.gridDataKey.operationCode = data[0].operationCode;
            this.dataChanged();
        }
    }

    openLoginIdForm(index) {
        let datagrid = getGridInstance(this.opportunityCountListGridContainer);
        this.gridDataKey = datagrid.getKeyByRowIndex(index);
        this.findFormLoaded.loginIdFindForm = true;
        this.timeout(() => {
            angular.element("#loginIdQuery").modal("show");
            openLoginIdFindForm(this);
        }, 0);
    }

    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
        if (data && data[0].loginId) {
            this.gridDataKey.emailTo = data[0].loginId;
            this.gridDataKey.isModified = true;
            this.dataChanged();
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.isDataModified || this.itemmasterdomain.modifiedItemMasterRecord ) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#warningMess' ).modal( 'show' );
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

    warnClickOK () {
        switch ( this.okExecute ) {
            case "methodReset":
                this.resetMethod();
                break;
            default:
                break;
        }
        this.okExecute = null;
    }
}

export default ItemMasterOpportunityCount;
