// LINT_TAG E9BA5342D4EAE611698F0B301F7FB07FE2E2AF2A25D9A85561D5B21A25D20875
'use strict';
import $log from 'hlog';
import IpCommodityToCommonRelationController from '../ipCommodityToCommonRelation.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';

class CommodityToCommonCriteriaController extends IpCommodityToCommonRelationController {
    constructor ( commodityToCommonCriteriaService, dataService, $state, ipcommoditytocommonrelationdomain, $stateParams, $q, $scope, $location, $timeout, $compile ) {
        super( 'commodityToCommonCriteria', dataService, ipcommoditytocommonrelationdomain, commodityToCommonCriteriaService, $state, $stateParams, $q, $scope, $timeout, $location );
        super.activate();
        this.$scope = $scope;
        this.$compile = $compile;
        this.parentScope = $scope.$parent.$parent.vm;
        this.commodityToCommonCriteriaService = commodityToCommonCriteriaService;
        this.domain = ipcommoditytocommonrelationdomain;
        this.queryButton = false;
        this.ipCommodityToCommonCriteriaGridContainer = this.enums.IP_COMMODITY_TO_COMMON_CRIT_GRID_CONTAINER;
        this.ipCommodityToCommonCriteriaGenericName = this.enums.IP_COMMODITY_TO_COMMON_CRIT_GRID_GENERIC_NAME;
        this.ipCommodityToCommonCriteriaGridData = [];
        this.warningMessage = "";
        this.domain.createNewDisable = true;
        this.vari = this.dataService.returnLanguage();
        //this.screenIsViewOnly = this.domain.accessType != 'E';
        // if(this.domain.accessType != 'E'){
        //     this.screenIsViewOnly = true;
        // }
        // else{
        //     this.screenIsViewOnly = !(this.userData.businessUnit == this.domain.currentSelectedCommodityRecord.businessUnit);
        // }

        // this.gridCanEdit = !this.screenIsViewOnly;

        this.loadData();
        this.gridClean = true;
        let self1 = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "commodityToCommonCriteria tip:logout" );
            self1.removeOrAddListeners( false );
            var doLogout = self1.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self1.logout( true );
            } else {
                self1.springlogout();
            }
        } );

        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self1.vari = self1.dataService.returnLanguage();
        } );
        $scope.$on( 'COMMODITY_RECORD_CHANGED', function ( event, arg ) {
            self1.loadData();
        } );
    }

    loadData () {
        if (this.domain.accessType != 'E') {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = (this.userData.businessUnit != this.domain.currentSelectedCommodityRecord.businessUnit);
        }

        this.gridCanEdit = !this.screenIsViewOnly;

        this.gridClean = true;
        this.loadIpCommodityCommonCriteriaList();
        this.ipCommodityToCommonCriteriaGridConfig = this.commodityToCommonCriteriaSetGridConfig( this );
    }

    loadIpCommodityCommonCriteriaList () {
        if ( this.domain.currentSelectedCommodityRecord ) {
            let params = {
                "commRefNum":   this.domain.currentSelectedCommodityRecord.commRefNum,
                "businessUnit": this.domain.currentSelectedCommodityRecord.businessUnit,
            };
            this.commodityToCommonCriteriaService.getIpCommodityToCommonCriteriaList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "commodityToCommonRelWarningModal" ).modal( "show" );
                } else {
                    this.ipCommodityToCommonCriteriaGridData = [];
                    if ( data.ipCommodityToCommonCriteriaList ) {
                        this.ipCommodityToCommonCriteriaGridData = data.ipCommodityToCommonCriteriaList;
                    }
                    this.originalIpCommodityToCommonCriteriaGridData = angular.copy( this.ipCommodityToCommonCriteriaGridData );
                }
            } );
        }
    }

    commodityToCommonCriteriaSetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.commodityToCommonCriteriaService.getCriteriaGridColumns( this.vari[0], this.$scope, this.$compile );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editable = false;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.enableAppearanceFocusedRow = false;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.editing = {
            "mode":          'row',
            "allowUpdating": this.gridCanEdit,
            "allowDeleting": this.gridCanEdit,
            // "allowAdding":   this.gridCanEdit,
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            let selectedRowKeys = gridGetSelectedRowKeys(this.ipCommodityToCommonCriteriaGridContainer);
            if (!selectedRowKeys || selectedRowKeys.length == 0) {
                e.component.selectRowsByIndexes( 0 );
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if ( e.parentType == 'dataRow' ) {
                if ( e.dataField == 'critCode' ) {
                    e.editorElement.addClass( "uppercase" );
                    e.editorOptions.maxLength = 20;
                }
                if ( e.dataField == 'critCodeOrder' ) {
                    e.editorOptions.maxLength = 10;
                }
                if ( e.dataField == 'operationCode' ) {
                    e.editorElement.addClass( "uppercase" );
                    e.editorElement.maxLength = 15;
                }
            }
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            if ( e.data.originatingBusinessUnit != this.userData.businessUnit ) {
                e.cancel = true;
            } else {
                let dataGrid = getGridInstance(this.ipCommodityToCommonCriteriaGridContainer);
                dataGrid.selectRows(e.data, false);
            }
        };
        gridConfig.onRowInserted = ( e ) => {
            this.gridClean = false;
        };
        gridConfig.onRowDeleted = ( e ) => {
            this.gridClean = false;
        };
        gridConfig.onRowUpdating = ( e ) => {
            e.newData.critCode = e.newData.critCode ? e.newData.critCode.toUpperCase() : e.oldData.critCode;
            if ( e.newData.operationCode ) {
                e.newData.operationCode = e.newData.operationCode ? e.newData.operationCode.toUpperCase() : e.oldData.operationCode;
            }
        };
        gridConfig.onRowUpdated = ( e ) =>{
            let defer = $.Deferred();
            this.saveRow( e.key, defer, e );
            e.cancel = defer.promise();
            this.gridClean = false;
        };
        gridConfig.onInitNewRow = ( e ) =>{
            $log.info( 'onInitNewRow', e );
            e.component.columnOption( "critCode", "allowEditing", true );
            e.component.columnOption( "operationCode", "allowEditing", true );
            e.component.columnOption( "displayOrder", "allowEditing", true );
        };
        gridConfig.onCellPrepared = ( e ) =>{
            if ( e.rowType == "data" && e.column.command == "edit" ) {
                var $links = e.cellElement.find( ".dx-link" );
                if ( e.row.data.originatingBusinessUnit != this.userData.businessUnit ) {
                    $links.filter( ".dx-link-edit" ).remove();
                    $links.filter( ".dx-link-delete" ).remove();
                }
            }

            // if ( e.rowType != "data" || !e.row.isEditing ) {
            //     return;
            // }
            if ( e.column.dataField === 'critCode' && e.row && e.row.data && !e.row.data.ipCommToCritPk ) {
                e.component.columnOption("critCode", "allowEditing", true);
            }

            // }
        };
        gridConfig.onRowInserting = ( e ) => {
            $log.info( 'onRowInserting', e );
            if ( e.data.critCode ) {
                e.data.critCode = e.data.critCode ? e.data.critCode.toUpperCase() : null;
            }
            if ( e.data.operationCode ) {
                e.data.operationCode = e.data.operationCode ? e.data.operationCode.toUpperCase() : null;
            }
            let defer = $.Deferred();
            this.insertRow( e.data, defer, e );
            e.cancel = defer.promise();
        };
        gridConfig.onRowInserted = ( e ) => {
            e.component.columnOption( "critCode", "allowEditing", false );
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
            if ( e.data.originatingBusinessUnit != this.userData.businessUnit ) {
                e.cancel = true;
            } else {
                let defer = $.Deferred();
                this.deleteRow( e.data, defer, e);
                e.cancel = defer.promise();
            }
        };

        gridConfig.customizeColumns = (columns, index) => {
            $.each(columns, function (i, col) {
                // if (col.dataField === 'critCode') {
                //     col.cellTemplate = (container, options) => {
                //         if (options.data.critCode) {
                //             container.append(`${options.data.critCode} `);
                //         } else {
                //             container.append(`${""} `);
                //         }
                //         container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click=" vm.openCommonCriteriaForm(true, ${options.rowIndex}, '${options.data.critCode ? options.data.critCode : ''}')"></i>`)(self.$scope));
                //     };
                //     col.validationRules = [
                //         {
                //             "type":    "required",
                //             "message": self.vari[0].ENTER_VALID_CRITERIA_CODE
                //         },
                //     ];
                // }
                if (col.dataField === 'operationCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.operationCode) {
                            container.append(`${options.data.operationCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openOperationFind(${options.rowIndex})"></i>`)(self.$scope));
                    };
                }
            });
        };
        return gridConfig;
    }

    saveRow ( row, defer ) {
        let params = {
            "ipCommToCritPk": row.ipCommToCritPk ? row.ipCommToCritPk : 0,
            "commRefNum":     this.domain.currentSelectedCommodityRecord.commRefNum,
            "operationCode":  row.operationCode,
            "critCode":       row.critCode,
            "critCodeOrder":  row.critCodeOrder ? row.critCodeOrder : null,
            "businessUnit":   row.businessUnit,
            "loginId":        this.userData.loginId
        };
        this.commodityToCommonCriteriaService.saveOrUpdateIpCommToCommonCriteria( params ).then( data =>{
            $log.info( 'Received: ', data );
            if ( data.message ) {
                if ( data.message == "RELATION_EXIST" ) {
                    this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                    row.critCode = "";
                } else if ( data.message == "INVALID_CRITERIA" ) {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
                    row.critCode = "";
                } else if ( data.message == "INVALID_OPERATION" ) {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_OPERATION;
                    row.operationCode = "";
                } else {
                    this.warningMessage = data.message;
                }
                if (defer) {
                    defer.reject( true );
                }
                angular.element( "#commodityToCommonRelWarningModal" ).modal( "show" );
                this.loadIpCommodityCommonCriteriaList();
            } else {
                if (defer) {
                    defer.resolve(false);
                }
                this.loadIpCommodityCommonCriteriaList();
                getGridInstance( this.ipCommodityToCommonCriteriaGridContainer ).refresh();
            }
        } );
    }

    insertRow ( row, defer, e ) {
        if ( row && row.critCode ) {
            let params = {
                "commRefNum":    this.domain.currentSelectedCommodityRecord.commRefNum,
                "operationCode": row.operationCode ? row.operationCode.toUpperCase() : "",
                "critCode":      row.critCode ? row.critCode.toUpperCase() : "",
                "critCodeOrder": row.critCodeOrder ? row.critCodeOrder : null,
                "businessUnit":  this.userData.businessUnit,
                "loginId":       this.userData.loginId,
                "isNew":         true
            };

            this.commodityToCommonCriteriaService.saveOrUpdateIpCommToCommonCriteria( params ).then( data =>{
                $log.info( 'inserting row: ', data );
                if ( data.message ) {
                    if ( data.message == "RELATION_EXIST" ) {
                        this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                        row.critCode = "";
                    } else if ( data.message == "INVALID_CRITERIA" ) {
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
                        row.critCode = "";
                    } else if ( data.message == "INVALID_OPERATION" ) {
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_OPERATION;
                        row.operationCode = "";
                    } else {
                        this.warningMessage = data.message;
                    } if (defer) {
                        defer.reject( this.warningMessage );
                    }
                    angular.element( "#commodityToCommonRelWarningModal" ).modal( "show" );
                } else {
                    if (defer) {
                        defer.resolve();
                    }
                    this.loadIpCommodityCommonCriteriaList();
                    let datagrid = getGridInstance(this.ipCommodityToCommonCriteriaGridContainer);
                    datagrid.cancelEditData();
                    getGridInstance( this.ipCommodityToCommonCriteriaGridContainer ).refresh();
                }
            } );
        } else {
            this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
            angular.element( "#commodityToCommonRelWarningModal" ).modal( "show" );
            if (defer) {
                defer.reject( this.warningMessage );
            }
        }
    }

    deleteRow ( row, defer, e) {
        if ( row ) {
            let params = {
                "commRefNum":   this.domain.currentSelectedCommodityRecord.commRefNum,
                "critCode":     row.critCode,
                "businessUnit": row.businessUnit,
                "loginId":      this.userData.loginId
            };
            this.commodityToCommonCriteriaService.deleteIpCommToCommonCriteria( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#commodityToCommonRelWarningModal" ).modal( "show" );
                    defer.reject( this.warningMessage );

                    e.cancel();
                } else {
                    defer.resolve();
                }
            } );
        } else {
            defer.reject();
            e.cancel();
        }
    }

    saveCriteria () {
        this.loadIpCommodityCommonCriteriaList();
        this.gridClean = true;
    }

    cancelCriteria () {
        this.ipCommodityToCommonCriteriaGridData = angular.copy( this.originalIpCommodityToCommonCriteriaGridData );
        this.gridClean = true;
    }

    openOperationFind(index) {
        $log.info("openOperationFind: ", index);
        let datagrid = getGridInstance(this.ipCommodityToCommonCriteriaGridContainer);
        this.gridKey = datagrid.getKeyByRowIndex(index);
        let findFormParams = {};
        findFormParams.appliesTo = [ 'APPLIES_TO_IP' ];
        openOperationFindForm(this, findFormParams, false);
        angular.element('#OperationFind').modal('show');
    }

    selectOperationFind(rowData) {
        angular.element('#OperationFind').modal('hide');
        this.gridKey.operationCode = rowData[0].operationCode;
        this.saveRow(this.gridKey);
        this.gridClean = false;
    }

    openCommonCriteriaForm ( isSingleSelection, index, critCode ) {
        if ( isSingleSelection ) {
            if (!critCode) {
                let datagrid = getGridInstance(this.ipCommodityToCommonCriteriaGridContainer);
                this.gridKey = datagrid.getKeyByRowIndex(index);
                datagrid.selectRowsByIndexes(index);
                angular.element( '#commonCriteriaQuery' ).modal( 'show' );
                this.fromGrid = true;
                openCommonCriteriaFindForm( this, "IP", false );
            }
        } else {
            angular.element( '#commonCriteriaQuery' ).modal( 'show' );
            openCommonCriteriaFindForm( this, "IP", true );
        }
    }

    commonCriteriaFindFormGridClickOK ( data ) {
        angular.element( '#commonCriteriaQuery' ).modal( 'hide' );
        if ( data ) {
            if ( this.fromGrid ) {
                this.fromGrid = false;
                let defer = $.Deferred();
                this.gridKey.critCode = data[0].critCode;
                this.gridKey.commRefNum = this.domain.currentSelectedCommodityRecord.commRefNum,
                this.gridKey.businessUnit = this.userData.businessUnit,
                this.gridKey.loginId = this.userData.loginId;
                this.insertRow(this.gridKey, defer, null);
            } else {
                this.insertMutipleRecords( data );
            }
        }
    }

    insertMutipleRecords ( data ) {
        let params = {
            "ipCommToCritList": []
        };
        for ( var i = 0; i < data.length; i++ ) {
            let exists = false;
            for ( var j = 0; j < this.ipCommodityToCommonCriteriaGridData.length; j++ ) {
                exists = false;
                if ( this.ipCommodityToCommonCriteriaGridData[j].critCode == data[i].critCode ) {
                    exists = true;
                    break;
                }
            }
            if ( !exists ) {
                var opToCrit = {
                    "commRefNum":   this.domain.currentSelectedCommodityRecord.commRefNum,
                    "critCode":     data[i].critCode,
                    "businessUnit": this.userData.businessUnit,
                    "loginId":      this.userData.loginId
                };
                params.ipCommToCritList.push( opToCrit );
            } else {
                this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                angular.element( "#commodityToCommonRelWarningModal" ).modal( "show" );
                return;
            }
        }
        this.commodityToCommonCriteriaService.saveMultipleIpCommToCommonCriteria( params ).then( data2 =>{
            if ( data2.message ) {
                if ( data2.message == "RELATION_EXIST" ) {
                    this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                } else if ( data2.message == "INVALID_CRITERIA" ) {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
                } else if ( data2.message == "INVALID_OPERATION" ) {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_OPERATION;
                } else {
                    this.warningMessage = data2.message;
                }
                angular.element( "#commodityToCommonRelWarningModal" ).modal( "show" );
            } else {
                this.loadIpCommodityCommonCriteriaList();
                getGridInstance( this.ipCommodityToCommonCriteriaGridContainer ).refresh();
            }
        } );
    }
}

export default CommodityToCommonCriteriaController;