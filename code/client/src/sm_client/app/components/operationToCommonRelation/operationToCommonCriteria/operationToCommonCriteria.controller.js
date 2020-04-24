// LINT_TAG 8489BE46D3637C925112C560BA3C470799E685C39AA789822A4B1211619F16B2
'use strict';
import $log from 'hlog';
import OperationToCommonRelationController from '../operationToCommonRelation.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';
import { openWarehouseFindForm } from '../../common/warehouseFindForm/warehouseFindForm.controller';

class OperationToCommonCriteriaController extends OperationToCommonRelationController {
    constructor ( operationToCommonCriteriaService, dataService, $state, operationtocommonrelationdomain, $stateParams, $q, $scope, $location, $timeout, $compile ) {
        super( 'operationToCommonCriteria', dataService, operationtocommonrelationdomain, operationToCommonCriteriaService, $state, $stateParams, $q, $scope, $timeout, $location );
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.$scope = $scope;
        this.operationToCommonCriteriaService = operationToCommonCriteriaService;
        this.domain = operationtocommonrelationdomain;
        this.queryButton = false;
        this.operationToCommonCriteriaGridContainer = this.enums.OPERATION_TO_COMMON_CRITERIA_GRID_CONTAINER;
        this.operationToCommonCriteriaGenericName = this.enums.OPERATION_TO_COMMON_CRITERIA_GENERIC_NAME;
        this.operationToCommonCriteriaGridData = [];
        this.warningMessage = "";
        this.$compile = $compile;
        this.domain.createNewDisable = true;
        this.warehouseSelectedRowIndex = -1;
        // this.screenIsViewOnly = this.domain.accessType != 'E' && !(this.userData.businessUnit == this.domain.currentSelectedOperationRecord.businessUnit);
        if (this.domain.accessType != 'E') {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = !(this.userData.businessUnit == this.domain.currentSelectedOperationRecord.businessUnit);
        }

        this.loadData();
        this.gridClean = true;
        let self1 = this;
        self1.relationDataEdited = false;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self1.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'OPERATION_RECORD_CHANGED', function ( event, arg ) {
            self1.loadOpCommonCriteriaList();
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self1.relationDataEdited ) {
                event.preventDefault();
                self1.$scope.$emit("SET_WARNING_MESS", self1.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );

        $scope.$on( 'tip:logout', () => {
            $log.info( "opCodeToCommonCriteria tip:logout" );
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
    }

    loadData () {
        this.loadOpCommonCriteriaList();
        this.operationToCommonCriteriaGridConfig = this.operationCodeToCommonCriteriaSetGridConfig( this );
    }

    loadOpCommonCriteriaList () {
        if ( this.domain.currentSelectedOperationRecord ) {
            let params = {
                "operation":    this.domain.currentSelectedOperationRecord.operationCode,
                "businessUnit": this.userData.businessUnit,
            };
            this.operationToCommonCriteriaService.getOperationToCommonCriteriaList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "warningModal" ).modal( "show" );
                } else {
                    if ( data.criteriaList ) {
                        this.operationToCommonCriteriaGridData = data.criteriaList;
                        this.originalOperationToCommonCriteriaGridData = angular.copy( this.operationToCommonCriteriaGridData );
                    } else {
                        this.originalOperationToCommonCriteriaGridData = angular.copy( this.operationToCommonCriteriaGridData );
                    }
                }
            } );
        }
    }

    operationCodeToCommonCriteriaSetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.operationToCommonCriteriaService.getCriteriaGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.errorRowEnabled = false;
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
            "allowUpdating": !this.screenIsViewOnly,
            "allowDeleting": !this.screenIsViewOnly,
            "allowAdding":   !this.screenIsViewOnly
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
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
                if ( e.dataField == 'criteriaCode' ) {
                    e.editorOptions.maxLength = 20;
                }
                if ( e.dataField == 'critCodeOrder' ) {
                    e.editorOptions.maxLength = 10;
                }
            }
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            if ( e.data.originatingBusinessUnit != this.userData.businessUnit ) {
                e.cancel = true;
            } else {
                e.component.columnOption( "statusCode", "allowEditing", false );
                this.relationDataEdited = true;
            }
        };
        gridConfig.onRowInserted = ( e ) => {
            this.gridClean = false;
            this.warehouseSelectedRowIndex = -1;
        };
        gridConfig.onRowDeleted = ( e ) => {
            this.gridClean = false;
        };
        gridConfig.onRowUpdating = ( e ) => {
            e.newData.criteriaCode = e.newData.criteriaCode ? e.newData.criteriaCode.toUpperCase() : e.oldData.criteriaCode ;
            e.newData.warehouse = e.newData.warehouse ? e.newData.warehouse.toUpperCase() : e.oldData.warehouse;
        };
        gridConfig.onRowUpdated = ( e ) =>{
            let defer = $.Deferred();
            this.saveRow( e.key, defer, e );
            e.cancel = defer.promise();
            this.gridClean = false;
            this.relationDataEdited = false;
            this.warehouseSelectedRowIndex = -1;
        };
        gridConfig.onInitNewRow = ( e ) =>{
            $log.info( 'onInitNewRow', e );
            e.component.columnOption( "criteriaCode", "allowEditing", true );
        };
        gridConfig.onCellPrepared = ( e ) =>{
            if ( e.rowType == "data" && e.column.command == "edit" ) {
                var $links = e.cellElement.find( ".dx-link" );
                if ( e.row.data.originatingBusinessUnit != this.userData.businessUnit ) {
                    $links.filter( ".dx-link-edit" ).remove();
                    $links.filter( ".dx-link-delete" ).remove();
                }
            }

            if ( e.rowType != "data" || !e.row.isEditing ) {
                return;
            }
            if ( e.column.dataField === 'criteriaCode') {
                if (!e.row.inserted ) {
                    e.component.columnOption( "criteriaCode", "cssClass", 'readonly' );
                    e.component.columnOption("criteriaCode", "allowEditing", false);
                } else {
                    e.cellElement.append(self.$compile(`<i style="margin-top: -18px; position: relative; padding-top: 0px; right:6px" class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openCommonCriteriaForm(true)"></i>`)(self.$scope));
                }
            }
            if ( e.column.dataField === 'warehouse') {
                let template = "";
                self.warehouseSelectedRowIndex = e.rowIndex;
                template += `<i style="margin-top: -18px; position: relative; padding-top: 0px; right:6px" class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openWarehouseFindFormModal(${e.rowIndex})"></i>`;
                e.cellElement.append(self.$compile(template)(self.$scope));
            }
            if ($links) {
                $links.filter(".dx-link-cancel").on("click", function(args) {
                    console.log("cancel_clicked");
                    self.relationDataEdited = false;
                    self.warehouseSelectedRowIndex = -1;
                });
            }
        };
        gridConfig.onRowInserting = ( e ) => {
            $log.info( 'onRowInserting', e );
            e.data.criteriaCode = e.data.criteriaCode ? e.data.criteriaCode.toUpperCase() : null;
            e.data.warehouse = e.data.warehouse ? e.data.warehouse.toUpperCase() : null;

            let defer = $.Deferred();
            this.insertRow( e.data, defer, e );
            e.cancel = defer.promise();
        };
        gridConfig.onRowInserted = ( e ) => {
            e.component.columnOption( "criteriaCode", "allowEditing", false );
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
            if ( e.data.originatingBusinessUnit != this.userData.businessUnit ) {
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
            "operationCode": this.domain.currentSelectedOperationRecord.operationCode,
            "criteriaCode":  row.criteriaCode,
            "critCodeOrder": row.critCodeOrder ? row.critCodeOrder : null,
            "warehouse":     row.warehouse ? row.warehouse : null,
            "businessUnit":  row.businessUnit,
            "loginId":       this.userData.loginId
        };
        console.log(`SAVING: ${JSON.stringify(params)}`);
        this.dataService.saveOrUpdateOperationToCommonCriteria( params ).then( data =>{
            $log.info( 'Received: ', data );
            if ( data.message ) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element("#operationToCommonRelWarningModal").modal("show");
                defer.reject('');
            } else {
                let params2 = {
                    "operationCode": this.domain.currentSelectedOperationRecord.operationCode,
                    "criteriaCode":  row.criteriaCode.toUpperCase(),
                    "businessUnit":  this.userData.businessUnit
                };
                defer.resolve();
                this.dataService.getOperationToCommonCriteria( params2 ).then( data2 =>{
                    $log.info( 'getting full row data:', data2 );
                    let element = this.operationToCommonCriteriaGridData.find( function ( item ) {
                        return item.criteriaCode == data2.data.criteriaCode;
                    } );

                    element.criteriaCode = data2.data.criteriaCode;
                    element.description = data2.data.description;
                    element.critCodeOrder = data2.data.critCodeOrder;
                    element.warehouse = data2.data.warehouse;
                    element.revisedBy = data2.data.revisedBy;
                    element.dateRevised = data2.data.dateRevised;
                    element.originatingBusinessUnit = data2.data.originatingBusinessUnit;
                    element.businessUnit = data2.data.businessUnit;

                    getGridInstance( this.operationToCommonCriteriaGridContainer ).refresh();
                } );
            }
        } );
    }

    insertRow ( row, defer, e ) {
        if (!row.criteriaCode) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
            defer.reject('');
            angular.element("#operationToCommonRelWarningModal").modal("show");
        } else {
            let params = {
                "operationCode": this.domain.currentSelectedOperationRecord.operationCode,
                "criteriaCode":  row.criteriaCode.toUpperCase(),
                "critCodeOrder": row.critCodeOrder ? row.critCodeOrder : null,
                "warehouse":     row.warehouse ? row.warehouse : null,
                "businessUnit":  this.userData.businessUnit,
                "loginId":       this.userData.loginId,
                "isNew":         true
            };
            console.log(`INSERTING: ${JSON.stringify(params)}`);
            this.dataService.saveOrUpdateOperationToCommonCriteria( params ).then( data =>{
                $log.info( 'inserting row: ', e );
                if ( data.data.message ) {
                    if ( data.data.message == "Criteria Relation Exists" ) {
                        this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                        row.criteriaCode = "";
                    } else if ( data.data.message == "No Active Criteria Exists" ) {
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
                        row.criteriaCode = "";
                    } else {
                        this.warningMessage = this.getVariMessage(data.data.message);
                    }
                    defer.reject('');
                    angular.element("#operationToCommonRelWarningModal").modal("show");
                } else {
                    let params2 = {
                        "operationCode": this.domain.currentSelectedOperationRecord.operationCode,
                        "criteriaCode":  row.criteriaCode.toUpperCase(),
                        "businessUnit":  this.userData.businessUnit
                    };
                    defer.resolve();
                    this.dataService.getOperationToCommonCriteria( params2 ).then( data2 =>{
                        $log.info( 'getting full row data', data2 );
                        let element = this.operationToCommonCriteriaGridData.find( function ( item ) {
                            return item.criteriaCode == data2.data.criteriaCode;
                        } );

                        element.criteriaCode = data2.data.criteriaCode;
                        element.description = data2.data.description;
                        element.critCodeOrder = data2.data.critCodeOrder;
                        element.warehouse = data2.data.warehouse;
                        element.revisedBy = data2.data.revisedBy;
                        element.dateRevised = data2.data.dateRevised;
                        element.originatingBusinessUnit = data2.data.originatingBusinessUnit;
                        element.businessUnit = data2.data.businessUnit;

                        getGridInstance( this.operationToCommonCriteriaGridContainer ).refresh();
                    } );
                }
            } );
        }
    }

    deleteRow ( row, defer ) {
        let params = {
            "operationCode": this.domain.currentSelectedOperationRecord.operationCode,
            "criteriaCode":  row.criteriaCode,
            "businessUnit":  row.businessUnit,
            "loginId":       this.userData.loginId
        };
        this.dataService.deleteOperationToCommonCriteria( params ).then( data =>{
            if ( data.message ) {
                this.warningMessage = this.getVariMessage(data.message);
                defer.reject('');
                angular.element("#operationToCommonRelWarningModal").modal("show");
            } else {
                defer.resolve();
            }
        } );
    }

    saveCriteria () {
        this.loadOpCommonCriteriaList();
        this.gridClean = true;
    }

    cancelCriteria () {
        this.operationToCommonCriteriaGridData = angular.copy( this.originalOperationToCommonCriteriaGridData );
        this.gridClean = true;
    }

    openCommonCriteriaForm (isNew) {
        this.isNewRow = isNew;
        angular.element( '#commonCriteriaQuery' ).modal( 'show' );
        if (isNew) {
            openCommonCriteriaFindForm( this, "IP", false );
        } else {
            openCommonCriteriaFindForm( this, "IP", true );
        }
    }

    commonCriteriaFindFormGridClickOK ( data ) {
        $log.info("commonCriteriaFindFormGridClickOK: ", data);
        angular.element( '#commonCriteriaQuery' ).modal( 'hide' );
        let params = {
            "opToCritList": []
        };
        if (this.isNewRow) {
            let exists = false;
            for ( let j = 0; j < this.operationToCommonCriteriaGridData.length; j++ ) {
                if ( this.operationToCommonCriteriaGridData[j].criteriaCode == data[0].critCode ) {
                    exists = true;
                    break;
                }
            }
            if (exists) {
                this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                angular.element("#operationToCommonRelWarningModal").modal("show");
            } else {
                // add to row
                let gi = getGridInstance( this.operationToCommonCriteriaGridContainer );
                gi.cellValue(0, 'criteriaCode', data[0].critCode);
                gi.cellValue(0, 'description', data[0].critDesc);
            }
        } else {
            for ( let i = 0; i < data.length; i++ ) {
                let exists = false;
                for ( let j = 0; j < this.operationToCommonCriteriaGridData.length; j++ ) {
                    exists = false;
                    if ( this.operationToCommonCriteriaGridData[j].criteriaCode == data[i].critCode ) {
                        exists = true;
                        break;
                    }
                }
                if ( !exists ) {
                    let opToCrit = {
                        "operationCode": this.domain.currentSelectedOperationRecord.operationCode,
                        "criteriaCode":  data[i].critCode,
                        "businessUnit":  this.userData.businessUnit,
                        "loginId":       this.userData.loginId,
                        "warehouse":     data[i].warehouse
                    };
                    params.opToCritList.push( opToCrit );
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                    angular.element("#operationToCommonRelWarningModal").modal("show");
                }
            }
            this.dataService.saveMultipleOperationToCommonCriteria( params ).then( data2 =>{
                if ( data2.message ) {
                    this.warningMessage = data2.message;
                } else {
                    this.loadOpCommonCriteriaList();
                    getGridInstance( this.operationToCommonCriteriaGridContainer ).refresh();
                }
            } );
        }
    }

    openWarehouseFindFormModal() {
        angular.element('#warehouseQuery').modal('show');
        openWarehouseFindForm(this);
    }

    warehouseFindFormGridClickOK(rowData) {
        angular.element('#warehouseQuery').modal('hide');
        if (rowData) {
            let gridInstance = getGridInstance( this.operationToCommonCriteriaGridContainer );
            gridInstance.cellValue(this.warehouseSelectedRowIndex, 'warehouse', rowData.warehouse);
        }
    }
}

export default OperationToCommonCriteriaController;