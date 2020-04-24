// LINT_TAG 48AB0F15D1B9B05F2F5697AFA1E697BF1DDBE5175CFA946000FD685C38C5605B
'use strict';
import $log from 'hlog';
import ProcessToCommonRelationController from '../processToCommonRelation.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';
import { openWarehouseFindForm } from '../../common/warehouseFindForm/warehouseFindForm.controller';

class ProcessToCommonCriteriaController extends ProcessToCommonRelationController {
    constructor ( processToCommonCriteriaService, dataService, $state, processtocommonrelationdomain, $stateParams, $q, $scope, $location, $timeout, $compile, messageDialogBoxService ) {
        super( 'processToCommonCriteria', dataService, processtocommonrelationdomain, processToCommonCriteriaService, $state, $stateParams, $q, $scope, $timeout, $location );
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.processToCommonCriteriaService = processToCommonCriteriaService;
        this.domain = processtocommonrelationdomain;
        this.queryButton = false;
        this.$scope = $scope;
        this.$compile = $compile;
        this.messageDialogBoxService = messageDialogBoxService;
        this.processToCommonCriteriaGridContainer = this.enums.PROCESS_TO_COMMON_CRITERIA_GRID_CONTAINER;
        this.processToCommonCriteriaGenericName = this.enums.PROCESS_TO_COMMON_CRITERIA_GENERIC_NAME;
        this.processToCommonCriteriaGridCanEdit = false;
        this.processToCommonCriteriaGridData = [];
        this.warningMessage = "";
        this.domain.createNewDisable = true;
        this.warehouseSelectedRowIndex = -1;
        //this.screenIsViewOnly = this.domain.accessType != "E";
        if (this.domain.accessType != 'E') {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = !(this.userData.businessUnit == this.domain.currentSelectedProcessRecord.businessUnit);
        }

        this.currentCriteriaRecord = {};
        this.currentRowIndex = null;
        this.$compile = $compile;
        this.$scope = $scope;
        this.loadData();
        this.gridClean = true;
        let self1 = this;
        this.criteriaFindFormOpen = null;

        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self1.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'PROCESS_RECORD_CHANGED', function ( event, arg ) {
            self1.loadProcessCommonCriteriaList();
        } );

        $scope.$on( 'tip:logout', () => {
            $log.info( "comminCrit tip:logout" );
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
    }

    loadData () {
        this.loadProcessCommonCriteriaList();
        this.processToCommonCriteriaGridConfig = this.processToCommonCriteriaSetGridConfig( this );
    }

    loadProcessCommonCriteriaList () {
        if ( this.domain.currentSelectedProcessRecord ) {
            let params = {
                "processCode":          this.domain.currentSelectedProcessRecord.processCode.toUpperCase(),
                "businessUnit":         this.userData.businessUnit,
                "screenOrModule":       "IP",
                "isActivatedCriterias": true
            };
            this.processToCommonCriteriaService.getProcessToCommonCriteriaList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "warningModal" ).modal( "show" );
                } else {
                    if ( data.criteriaList ) {
                        this.processToCommonCriteriaGridData = data.criteriaList;
                        this.originalProcessToCommonCriteriaGridData = angular.copy( this.processToCommonCriteriaGridData );
                    } else {
                        this.originalProcessToCommonCriteriaGridData = angular.copy( this.processToCommonCriteriaGridData );
                    }
                }
            } );
        }
    }

    processToCommonCriteriaSetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.processToCommonCriteriaService.getCriteriaGridColumns( this.vari[0], this.$scope, this.$compile );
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
            "mode": 'row'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit'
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
                this.currentCriteriaRecord.operationCode = e.data.operationCode;
                this.currentCriteriaRecord.critCodeOrder = e.data.critCodeOrder;
                e.component.columnOption( "statusCode", "allowEditing", false );
            }
        };
        gridConfig.onRowInserted = ( e ) => {
            this.gridClean = false;
            this.warehouseSelectedRowIndex = -1;
        };
        gridConfig.onRowDeleted = ( e ) => {
            this.gridClean = false;
        };
        gridConfig.onRowUpdated = ( e ) =>{
            let defer = $.Deferred();
            this.saveRow( e.key, defer, e );
            e.cancel = defer.promise();
            this.gridClean = false;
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
                    e.component.columnOption("criteriaCode", "allowEditing", false);
                } else {
                    e.cellElement.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform-edit" ng-click="vm.openCommonCriteriaFindFormSingle()"></i>`)(self.$scope));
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
                    self.warehouseSelectedRowIndex = -1;
                });
            }
        };
        gridConfig.onRowInserting = ( e ) => {
            $log.info( 'onRowInserting', e );
            e.data.criteriaCode = e.data.criteriaCode ? e.data.criteriaCode.toUpperCase() : null;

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
            "processCode":   this.domain.currentSelectedProcessRecord.processCode.toUpperCase(),
            "criteriaCode":  row.criteriaCode,
            "critCodeOrder": row.critCodeOrder ? row.critCodeOrder : null,
            "businessUnit":  row.businessUnit,
            "operationCode": row.operationCode ? row.operationCode.toUpperCase() : null,
            "loginId":       this.userData.loginId,
            "warehouse":     row.warehouse ? row.warehouse : null,
        };
        this.processToCommonCriteriaService.saveOrUpdateProcessToCommonCriteria( params ).then( data =>{
            $log.info( 'Received: ', data );
            if ( data.message ) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                row.critCodeOrder = this.currentCriteriaRecord.critCodeOrder;
                row.operationCode = this.currentCriteriaRecord.operationCode;
                defer.reject('');
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let params2 = {
                    "processCode":  this.domain.currentSelectedProcessRecord.processCode.toUpperCase(),
                    "criteriaCode": row.criteriaCode.toUpperCase(),
                    "businessUnit": this.userData.businessUnit
                };
                defer.resolve();
                this.processToCommonCriteriaService.getProcessToCommonCriteria( params2 ).then( data2 =>{
                    $log.info( 'getting full row data:', data2 );
                    let element = this.processToCommonCriteriaGridData.find( function ( item ) {
                        return item.criteriaCode == data2.criteriaCode;
                    } );

                    element.criteriaCode = data2.criteriaCode;
                    element.description = data2.description;
                    element.critCodeOrder = data2.critCodeOrder;
                    element.revisedBy = data2.revisedBy;
                    element.dateRevised = data2.dateRevised;
                    element.originatingBusinessUnit = data2.originatingBusinessUnit;
                    element.businessUnit = data2.businessUnit;

                    getGridInstance( this.processToCommonCriteriaGridContainer ).refresh();
                } );
            }
        } );
    }

    insertRow ( row, defer, e ) {
        if (!row.criteriaCode) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
            defer.reject ('');
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            let params = {
                "processCode":   this.domain.currentSelectedProcessRecord.processCode.toUpperCase(),
                "criteriaCode":  row.criteriaCode.toUpperCase(),
                "critCodeOrder": row.critCodeOrder ? row.critCodeOrder : null,
                "warehouse":     row.warehouse ? row.warehouse : null,
                "operationCode": row.operationCode ? row.operationCode.toUpperCase() : null,
                "businessUnit":  this.userData.businessUnit,
                "loginId":       this.userData.loginId,
                "isNew":         true
            };
            this.processToCommonCriteriaService.saveOrUpdateProcessToCommonCriteria( params ).then( data =>{
                $log.info( 'inserting row: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    row.critCodeOrder = this.currentCriteriaRecord.critCodeOrder;
                    row.operationCode = this.currentCriteriaRecord.operationCode;
                    defer.reject('');
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let params2 = {
                        "processCode":   this.domain.currentSelectedProcessRecord.processCode.toUpperCase(),
                        "criteriaCode":  row.criteriaCode.toUpperCase(),
                        "operationCode": row.operationCode ? row.operationCode.toUpperCase() : null,
                        "businessUnit":  this.userData.businessUnit
                    };
                    defer.resolve();
                    this.loadProcessCommonCriteriaList();
                    getGridInstance(this.processToCommonCriteriaGridContainer).refresh();
                    // this.processToCommonCriteriaService.getProcessToCommonCriteria( params2 ).then( data2 =>{
                    //     $log.info( 'getting full row data' );
                    //     let element = this.processToCommonCriteriaGridData.find( function ( item ) {
                    //         return item.criteriaCode == data2.criteriaCode;
                    //     } );

                    //     element.criteriaCode = data2.criteriaCode;
                    //     element.description = data2.description;
                    //     element.critCodeOrder = data2.critCodeOrder;
                    //     element.operationCode = data2.operationCode;
                    //     element.revisedBy = data2.revisedBy;
                    //     element.dateRevised = data2.dateRevised;
                    //     element.originatingBusinessUnit = data2.originatingBusinessUnit;
                    //     element.businessUnit = data2.businessUnit;

                    //     getGridInstance( this.processToCommonCriteriaGridContainer ).refresh();
                    // } );
                }
            } );
        }
    }

    deleteRow ( row, defer ) {
        let params = {
            "processCode":  this.domain.currentSelectedProcessRecord.processCode.toUpperCase(),
            "criteriaCode": row.criteriaCode,
            "businessUnit": row.businessUnit,
            "loginId":      this.userData.loginId
        };
        this.processToCommonCriteriaService.deleteProcessToCommonCriteria( params ).then( data =>{
            if ( data.message ) {
                this.warningMessage = data.message;
                defer.reject('');
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                defer.resolve();
            }
        } );
    }

    saveCriteria () {
        this.loadProcessCommonCriteriaList();
        this.gridClean = true;
    }

    cancelCriteria () {
        this.processToCommonCriteriaGridData = angular.copy( this.originalProcessToCommonCriteriaGridData );
        this.gridClean = true;
    }

    openCommonCriteriaFormMultiple () {
        this.criteriaFindFormOpen = "multiple";
        angular.element( '#commonCriteriaQuery' ).modal( 'show' );
        openCommonCriteriaFindForm( this, "IP", true );
    }
    openCommonCriteriaFindFormSingle ( rowIndex ) {
        this.currentRowIndex = rowIndex;
        this.criteriaFindFormOpen = "single";
        angular.element( '#commonCriteriaQuery' ).modal( 'show' );
        openCommonCriteriaFindForm( this, "IP", false );
    }

    commonCriteriaFindFormGridClickOK ( data ) {
        angular.element( '#commonCriteriaQuery' ).modal( 'hide' );
        if ( this.criteriaFindFormOpen == "single") {
            let exists = false;
            for ( let j = 0; j < this.processToCommonCriteriaGridData.length; j++ ) {
                if ( this.processToCommonCriteriaGridData[j].criteriaCode == data[0].critCode ) {
                    exists = true;
                    break;
                }
            }
            if (exists) {
                let warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                // add to row
                let gi = getGridInstance( this.processToCommonCriteriaGridContainer );
                gi.cellValue(0, 'criteriaCode', data[0].critCode);
                gi.cellValue(0, 'description', data[0].critDesc);
            }
        } else {
            let params = {
                "processToCritList": []
            };
            for ( let i = 0; i < data.length; i++ ) {
                let exists = false;
                for ( let j = 0; j < this.processToCommonCriteriaGridData.length; j++ ) {
                    exists = false;
                    if ( this.processToCommonCriteriaGridData[j].criteriaCode == data[i].critCode ) {
                        exists = true;
                        break;
                    }
                }
                if ( exists ) {
                    let warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                } else {
                    let processToCrit = {
                        "processCode":  this.domain.currentSelectedProcessRecord.processCode.toUpperCase(),
                        "criteriaCode": data[i].critCode,
                        "businessUnit": this.userData.businessUnit,
                        "loginId":      this.userData.loginId
                    };
                    params.processToCritList.push( processToCrit );
                }
            }
            this.processToCommonCriteriaService.saveMultipleProcessToCommonCriteria( params ).then( data2 =>{
                if ( data2.message ) {
                    this.warningMessage = data2.message;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loadProcessCommonCriteriaList();
                    getGridInstance( this.processToCommonCriteriaGridContainer ).refresh();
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
            let gridInstance = getGridInstance( this.processToCommonCriteriaGridContainer );
            gridInstance.cellValue(this.warehouseSelectedRowIndex, 'warehouse', rowData.warehouse);
        }
    }
}

export default ProcessToCommonCriteriaController;
