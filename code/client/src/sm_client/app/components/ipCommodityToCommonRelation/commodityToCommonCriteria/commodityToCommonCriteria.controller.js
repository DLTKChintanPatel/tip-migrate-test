// LINT_TAG BCE447977A8ACD8C9928C23486D6349E1D6C89565CA8E19BD4C2AF063B363320
'use strict';
import $log from 'hlog';
import IpCommodityToCommonRelationController from '../ipCommodityToCommonRelation.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';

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
        this.screenIsViewOnly = this.userData.menuAccessMap.IPfrmIpCommodityToCriteria121.accessType != 'E';
        this.gridCanEdit = !this.screenIsViewOnly;

        this.loadData();
        this.gridClean = true;
        let self1 = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "specificCriteriaDetail tip:logout" );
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
            self1.loadIpCommodityCommonCriteriaList();
        } );
    }

    loadData () {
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
                    if ( data.ipCommodityToCommonCriteriaList ) {
                        this.ipCommodityToCommonCriteriaGridData = data.ipCommodityToCommonCriteriaList;
                    } else {
                        this.ipCommodityToCommonCriteriaGridData = [];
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
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            e.component.selectRowsByIndexes( 0 );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if ( e.parentType == 'dataRow' ) {
                if ( e.dataField == 'critCode' ) {
                    e.editorOptions.maxLength = 20;
                }
                if ( e.dataField == 'critCodeOrder' ) {
                    e.editorOptions.maxLength = 10;
                }
            }
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            if ( e.data.businessUnit != this.userData.businessUnit ) {
                e.cancel = true;
            }
            // } else {
            //     e.component.columnOption( "statusCode", "allowEditing", false );
            // }
        };
        gridConfig.onRowInserted = ( e ) => {
            this.gridClean = false;
        };
        gridConfig.onRowDeleted = ( e ) => {
            this.gridClean = false;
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
                if ( e.row.data.businessUnit != this.userData.businessUnit ) {
                    $links.filter( ".dx-link-edit" ).remove();
                    $links.filter( ".dx-link-delete" ).remove();
                }
            }

            if ( e.rowType != "data" || !e.row.isEditing ) {
                return;
            }
            if ( e.column.dataField === 'critCode' && !e.row.inserted ) {
                // e.cellElement.html(this.$compile(`<i class="glyphicon glyphicon-search" ng-click="vm.openCommonCriteriaForm(true)"></i>`)(this.$scope));
                // e.component.columnOption( "StatusCode", "cssClass", 'readonly' );
            }
            // var fieldData = options.value,
            // fieldHtml = "";
            // if(fieldData && fieldData.value) {
            // if(fieldData.diff) {
            //     options.cellElement.addClass((fieldData.diff > 0) ? "inc" : "dec");
            //     fieldHtml += "<div class='current-value'>" +
            //         Globalize.formatCurrency(fieldData.value, "USD") +
            //         "</div> <div class='diff'>" +
            //         Math.abs(fieldData.diff).toFixed(2) +
            //         "  </div>";
            // } else {
            //     fieldHtml = fieldData.value;
            // }

            // }
        };
        gridConfig.onRowInserting = ( e ) => {
            $log.info( 'onRowInserting', e );
            if ( e.data.critCode ) {
                e.data.critCode = e.data.critCode.toUpperCase();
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
            if ( e.data.businessUnit != this.userData.businessUnit ) {
                e.cancel = true;
            } else {
                let defer = $.Deferred();
                this.deleteRow( e.data, defer );
                e.cancel = defer.promise();
            }
        };
        return gridConfig;
    }

    saveRow ( row, defer, e ) {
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
                this.warningMessage = data.message;
                defer.reject( this.warningMessage );
                angular.element( "#commodityToCommonRelWarningModal" ).modal( "show" );
            } else {
                let params2 = {
                    "commRefNum":   this.domain.currentSelectedCommodityRecord.commRefNum,
                    "critCode":     row.critCode.toUpperCase(),
                    "businessUnit": this.userData.businessUnit
                };
                defer.resolve();
                this.commodityToCommonCriteriaService.getIpCommToCommonCriteria( params2 ).then( data2 =>{
                    $log.info( 'getIpCommToCommonCriteria:', data2 );
                    let element = this.commodityToCommonCriteriaGridData.find( function ( item ) {
                        return item.critCode == data2.critCode;
                    } );

                    element.critCode = data2.critCode;
                    element.description = data2.description;
                    element.critCodeOrder = data2.critCodeOrder;
                    element.revisedBy = data2.revisedBy;
                    element.dateRevised = data2.dateRevised;
                    element.originatingBusinessUnit = data2.originatingBusinessUnit;
                    element.businessUnit = data2.businessUnit;

                    getGridInstance( this.ipCommodityToCommonCriteriaGridContainer ).refresh();
                } );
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
                    if ( data.messsage == "RELATION_EXIST" ) {
                        this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                    } else if ( data.message == "INVALID_CRITERIA" ) {
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
                    } else if ( data.message == "INVALID_OPERATION" ) {
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_OPERATION;
                    } else {
                        this.warningMessage = data.message;
                    }
                    defer.reject( this.warningMessage );
                    angular.element( "#commodityToCommonRelWarningModal" ).modal( "show" );
                } else {
                    let params2 = {
                        "commRefNum":   this.domain.currentSelectedCommodityRecord.commRefNum,
                        "critCode":     row.critCode.toUpperCase(),
                        "businessUnit": this.userData.businessUnit
                    };
                    defer.resolve();
                    this.commodityToCommonCriteriaService.getIpCommToCommonCriteria( params2 ).then( data2 =>{
                        $log.info( 'getting full row data' );
                        let element = this.commodityToCommonCriteriaGridData.find( function ( item ) {
                            return item.critCode == data2.critCode;
                        } );

                        element.critCode = data2.critCode;
                        element.description = data2.description;
                        element.critCodeOrder = data2.critCodeOrder;
                        element.revisedBy = data2.revisedBy;
                        element.dateRevised = data2.dateRevised;
                        element.originatingBusinessUnit = data2.originatingBusinessUnit;
                        element.businessUnit = data2.businessUnit;

                        getGridInstance( this.ipCommodityToCommonCriteriaGridContainer ).refresh();
                    } );
                }
            } );
        } else {
            this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
            angular.element( "#commodityToCommonRelWarningModal" ).modal( "show" );
            defer.reject( this.warningMessage );
        }
    }

    deleteRow ( row, defer ) {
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

    openCommonCriteriaForm ( isSingleSelection ) {
        angular.element( '#commonCriteriaQuery' ).modal( 'show' );
        if ( isSingleSelection ) {
            this.fromGrid = true;
            openCommonCriteriaFindForm( this, "IP", false );
        } else {
            openCommonCriteriaFindForm( this, "IP", true );
        }
    }

    commonCriteriaFindFormGridClickOK ( data ) {
        angular.element( '#commonCriteriaQuery' ).modal( 'hide' );
        if ( data ) {
            if ( this.fromGrid ) {
                this.fromGrid = false;
                let key = gridGetSelectedRowKeys( this.ipCommodityToCommonCriteriaGridContainer );
                if ( key ) {
                    key[0].critCode = data[0].critCode;
                }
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
                    "businessUnit": data[i].businessUnit,
                    "loginId":      this.userData.loginId
                };
                params.ipCommToCritList.push( opToCrit );
            }
        }
        this.commodityToCommonCriteriaService.saveMultipleIpCommToCommonCriteria( params ).then( data2 =>{
            if ( data2.message ) {
                if ( data2.messsage == "RELATION_EXIST" ) {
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