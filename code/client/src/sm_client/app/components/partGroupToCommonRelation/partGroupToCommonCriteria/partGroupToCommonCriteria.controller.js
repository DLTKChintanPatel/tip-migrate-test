// LINT_TAG ECF69CDC84FBDE7BD2184ECB9B33DDBE0FC2CCD890D005B96611061BE7E0DA3C
'use strict';
import $log from 'hlog';
import PartGroupToCommonRelationController from '../partGroupToCommonRelation.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';

class PartGroupToCommonCriteriaController extends PartGroupToCommonRelationController {
    constructor ( partGroupToCommonCriteriaService, dataService, $state, partgrouptocommonrelationdomain, $stateParams, $q, $scope, $location, $timeout, $compile ) {
        super( 'partGroupToCommonCriteria', dataService, partgrouptocommonrelationdomain, partGroupToCommonCriteriaService, $state, $stateParams, $q, $scope, $timeout, $location );
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.partGroupToCommonCriteriaService = partGroupToCommonCriteriaService;
        this.domain = partgrouptocommonrelationdomain;
        this.$scope = $scope;
        this.$compile = $compile;
        this.queryButton = false;
        this.partGroupToCommonCriteriaGridContainer = this.enums.PART_GROUP_TO_COMMON_CRITERIA_GRID_CONTAINER;
        this.partGroupToCommonCriteriaGenericName = this.enums.PART_GROUP_TO_COMMON_CRITERIA_GENERIC_NAME;
        this.partGroupToCommonCriteriaGridCanEdit = false;
        this.partGroupToCommonCriteriaGridData = [];
        this.warningMessage = "";
        this.domain.createNewDisable = true;
        //this.screenIsViewOnly = this.domain.accessType != "E" && this.userData.businessUnit != this.domain.currentSelectedPartGroupRecord.businessUnit;
        if (this.domain.accessType != 'E') {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = !(this.userData.businessUnit == this.domain.currentSelectedPartGroupRecord.businessUnit);
        }

        this.currentCriteriaRecord = {};
        this.loadData();
        this.gridClean = true;
        let self1 = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self1.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'PART_GROUP_RECORD_CHANGED', function ( event, arg ) {
            self1.partGroupToCommonCriteriaGridData = [];
            self1.loadData();
        } );

        $scope.$on( 'tip:logout', () => {
            $log.info( "pgrpToCommonCriteria tip:logout" );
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
        if (this.domain.accessType != 'E') {
            this.screenIsViewOnly = true;
        } else {
            this.screenIsViewOnly = !(this.userData.businessUnit == this.domain.currentSelectedPartGroupRecord.businessUnit);
        }
        this.currentCriteriaRecord = {};
        this.gridClean = true;
        this.loadPartGroupCommonCriteriaList();
        this.partGroupToCommonCriteriaGridConfig = this.partGroupToCommonCriteriaSetGridConfig( this );
        let gridInstance = getGridInstance(this.partGroupToCommonCriteriaGridContainer);
        if (gridInstance) {
            if (this.screenIsViewOnly) {
                gridInstance.option("editing.allowAdding", false);
            } else {
                gridInstance.option("editing.allowAdding", true);
            }
        }
    }

    loadPartGroupCommonCriteriaList () {
        if ( this.domain.currentSelectedPartGroupRecord ) {
            let params = {
                "partGroup":    this.domain.currentSelectedPartGroupRecord.partGroup.toUpperCase(),
                "businessUnit": this.userData.businessUnit,
            };
            this.partGroupToCommonCriteriaService.getPartGroupToCommonCriteriaList( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "warningModal" ).modal( "show" );
                } else {
                    if ( data.criteriaList ) {
                        this.partGroupToCommonCriteriaGridData = data.criteriaList;
                        this.originalPartGroupToCommonCriteriaGridData = angular.copy( this.partGroupToCommonCriteriaGridData );
                    } else {
                        this.originalPartGroupToCommonCriteriaGridData = angular.copy( this.partGroupToCommonCriteriaGridData );
                    }
                }
            } );
        }
    }

    partGroupToCommonCriteriaSetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.partGroupToCommonCriteriaService.getCriteriaGridColumns( this.vari[0] );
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
            "mode": 'row',
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit',
            "editing.allowDeleting": 'vm.gridcanedit',
            "editing.allowAdding":   'vm.gridcanedit'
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
            if ( e.data.businessUnit != this.userData.businessUnit ) {
                e.cancel = true;
            } else {
                this.currentCriteriaRecord.operationCode = e.data.operationCode;
                this.currentCriteriaRecord.critCodeOrder = e.data.critCodeOrder;
                e.component.columnOption( "statusCode", "allowEditing", false );
            }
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
            if (this.screenIsViewOnly) {
                e.cancel = true;
            } else {
                e.component.columnOption( "criteriaCode", "allowEditing", true );
            }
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
            if (e.column.dataField === 'criteriaCode') {
                if (!e.row.inserted) {
                    e.component.columnOption( "criteriaCode", "cssClass", 'readonly' );
                    e.component.columnOption("criteriaCode", "allowEditing", false);
                } else {
                    e.cellElement.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openCommonCriteriaForm(true)"></i>`)(self.$scope));
                }
            }
            if (e.column.dataField === 'operationCode') {
                if (!e.row.inserted) {
                    e.cellElement.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openOperationFindForm(false,${e.rowIndex})"></i>`)(self.$scope));
                } else {
                    e.cellElement.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openOperationFindForm(true,${e.rowIndex})"></i>`)(self.$scope));
                }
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
            "partGroup":     this.domain.currentSelectedPartGroupRecord.partGroup.toUpperCase(),
            "criteriaCode":  row.criteriaCode,
            "critCodeOrder": row.critCodeOrder ? row.critCodeOrder : null,
            "businessUnit":  row.businessUnit,
            "operationCode": row.operationCode ? row.operationCode.toUpperCase() : null,
            "loginId":       this.userData.loginId
        };
        this.partGroupToCommonCriteriaService.saveOrUpdatePartGroupToCommonCriteria( params ).then( data =>{
            $log.info( 'Received: ', data );
            if ( data.message ) {
                if ( data.message == "No Operation Exists" ) {
                    this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_OPERATION;
                    //this.warningMessage = data.message; //update for vari[0] message;
                } else {
                    this.warningMessage = this.getVariMessage(data.message);
                }
                row.critCodeOrder = this.currentCriteriaRecord.critCodeOrder;
                row.operationCode = this.currentCriteriaRecord.operationCode;
                defer.reject('');
                angular.element("#pgrpToCommonRelWarningModal").modal("show");
            } else {
                let params2 = {
                    "partGroup":    this.domain.currentSelectedPartGroupRecord.partGroup.toUpperCase(),
                    "criteriaCode": row.criteriaCode.toUpperCase(),
                    "businessUnit": this.userData.businessUnit
                };
                if (defer) {
                    defer.resolve();
                }
                this.partGroupToCommonCriteriaService.getPartGroupToCommonCriteria( params2 ).then( data2 =>{
                    $log.info( 'getting full row data:', data2 );
                    let element = this.partGroupToCommonCriteriaGridData.find( function ( item ) {
                        return item.criteriaCode == data2.criteriaCode;
                    } );

                    element.criteriaCode = data2.criteriaCode;
                    element.description = data2.description;
                    element.critCodeOrder = data2.critCodeOrder;
                    element.revisedBy = data2.revisedBy;
                    element.dateRevised = data2.dateRevised;
                    element.originatingBusinessUnit = data2.originatingBusinessUnit;
                    element.businessUnit = data2.businessUnit;

                    getGridInstance( this.partGroupToCommonCriteriaGridContainer ).refresh();
                } );
            }
        } );
    }

    insertRow ( row, defer, e ) {
        var newRow = e;
        if (!row.criteriaCode) {
            this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
            defer.reject('');
            angular.element("#pgrpToCommonRelWarningModal").modal("show");
        } else {
            let params = {
                "partGroup":     this.domain.currentSelectedPartGroupRecord.partGroup.toUpperCase(),
                "criteriaCode":  row.criteriaCode.toUpperCase(),
                "critCodeOrder": row.critCodeOrder ? row.critCodeOrder : null,
                "operationCode": row.operationCode ? row.operationCode.toUpperCase() : null,
                "businessUnit":  this.userData.businessUnit,
                "loginId":       this.userData.loginId,
                "isNew":         true
            };
            this.partGroupToCommonCriteriaService.saveOrUpdatePartGroupToCommonCriteria( params ).then( data =>{
                $log.info( 'inserting row: ', data );
                if ( data.message ) {
                    if ( data.message == "Part Group Relation Exists" ) {
                        this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                        row.criteriaCode = "";
                    } else if ( data.message == "No Active Part Group Exists" ) {
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
                        row.criteriaCode = "";
                    } else if ( data.message == "No Operation Exists" ) {
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_OPERATION;
                        row.operationCode = "";
                    } else {
                        this.warningMessage = this.getVariMessage(data.message);
                    }
                    angular.element("#pgrpToCommonRelWarningModal").modal("show");
                    defer.reject('');
                } else {
                    let params2 = {
                        "partGroup":     this.domain.currentSelectedPartGroupRecord.partGroup.toUpperCase(),
                        "criteriaCode":  row.criteriaCode.toUpperCase(),
                        "operationCode": row.operationCode ? row.operationCode.toUpperCase() : null,
                        "businessUnit":  this.userData.businessUnit
                    };
                    defer.resolve();
                    this.partGroupToCommonCriteriaService.getPartGroupToCommonCriteria( params2 ).then( data2 =>{
                        $log.info( 'getting full row data' );
                        // let element = this.partGroupToCommonCriteriaGridData.find( function ( item ) {
                        //     return item.criteriaCode == data2.criteriaCode;
                        // } );
                        let element = newRow.data;
                        element.criteriaCode = data2.criteriaCode;
                        element.description = data2.description;
                        element.critCodeOrder = data2.critCodeOrder;
                        element.operationCode = data2.operationCode;
                        element.revisedBy = data2.revisedBy;
                        element.dateRevised = data2.dateRevised;
                        element.originatingBusinessUnit = data2.originatingBusinessUnit;
                        element.businessUnit = data2.businessUnit;

                        getGridInstance( this.partGroupToCommonCriteriaGridContainer ).refresh();
                        this.loadPartGroupCommonCriteriaList();
                    } );
                }
            } );
        }
    }

    deleteRow ( row, defer ) {
        let params = {
            "partGroup":    this.domain.currentSelectedPartGroupRecord.partGroup.toUpperCase(),
            "criteriaCode": row.criteriaCode,
            "businessUnit": row.businessUnit,
            "loginId":      this.userData.loginId
        };
        this.partGroupToCommonCriteriaService.deletePartGroupToCommonCriteria( params ).then( data =>{
            if ( data.message ) {
                this.warningMessage = this.getVariMessage(data.message);
                defer.reject('');
                angular.element("#pgrpToCommonRelWarningModal").modal("show");
            } else {
                defer.resolve();
            }
        } );
    }

    saveCriteria () {
        this.loadPartGroupCommonCriteriaList();
        this.gridClean = true;
    }

    cancelCriteria () {
        this.partGroupToCommonCriteriaGridData = angular.copy( this.originalPartGroupToCommonCriteriaGridData );
        this.gridClean = true;
    }

    openCommonCriteriaForm(isNew, rowIndex) {
        getGridInstance(this.partGroupToCommonCriteriaGridContainer).editRow(rowIndex);
        this.isNewRow = isNew;
        angular.element('#commonCriteriaQuery').modal('show');
        if (isNew) {
            openCommonCriteriaFindForm(this, "IP", false);
        } else {
            openCommonCriteriaFindForm(this, "IP", true);
        }
    }

    commonCriteriaFindFormGridClickOK(data) {
        angular.element('#commonCriteriaQuery').modal('hide');
        let params = {
            "pgToCritList": []
        };
        if (this.isNewRow) {
            let exists = false;
            for (let j = 0; j < this.partGroupToCommonCriteriaGridData.length; j++) {
                if (this.partGroupToCommonCriteriaGridData[j].criteriaCode == data[0].critCode) {
                    exists = true;
                    break;
                }
            }
            if (exists) {
                this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                angular.element("#pgrpToCommonRelWarningModal").modal("show");
            } else {
                // add to row
                let gi = getGridInstance(this.partGroupToCommonCriteriaGridContainer);
                gi.cellValue(0, 'criteriaCode', data[0].critCode);
                gi.cellValue(0, 'description', data[0].critDesc);
            }
        } else {
            for (let i = 0; i < data.length; i++) {
                let exists = false;
                for (let j = 0; j < this.partGroupToCommonCriteriaGridData.length; j++) {
                    exists = false;
                    if (this.partGroupToCommonCriteriaGridData[j].criteriaCode == data[i].critCode) {
                        exists = true;
                        break;
                    }
                }
                if (!exists) {
                    var opToCrit = {
                        "partGroup":    this.domain.currentSelectedPartGroupRecord.partGroup.toUpperCase(),
                        "criteriaCode": data[i].critCode,
                        "businessUnit": this.userData.businessUnit,
                        "loginId":      this.userData.loginId
                    };
                    params.pgToCritList.push(opToCrit);
                } else {
                    this.warningMessage = this.vari[0].DUPLICATE_RELATION_WARN;
                    angular.element("#pgrpToCommonRelWarningModal").modal("show");
                    return;
                }
            }
            this.partGroupToCommonCriteriaService.saveMultiplePartGroupToCommonCriteria(params).then(data2 => {
                if (data2.message) {
                    this.warningMessage = data2.message;
                } else {
                    this.loadPartGroupCommonCriteriaList();
                    getGridInstance(this.partGroupToCommonCriteriaGridContainer).refresh();
                }
            });
        }
    }

    openOperationFindForm (isNew, rowIndex) {
        this.isNewRow = isNew;
        this.rowIndex = rowIndex;
        this.operationFindFormRow = getGridInstance(this.partGroupToCommonCriteriaGridContainer).getKeyByRowIndex(rowIndex);
        getGridInstance(this.partGroupToCommonCriteriaGridContainer).editRow(rowIndex);
        let findFormParams = {};
        findFormParams.appliesTo = [];
        findFormParams.appliesTo.push( "APPLIES_TO_IP" );
        openOperationFindForm( this, findFormParams );
        angular.element( '#OperationFind' ).modal( 'show' );
    }

    selectOperationFind ( rowData ) {
        angular.element( '#OperationFind' ).modal( 'hide' );
        if (this.isNewRow) { 
            let gi = getGridInstance(this.partGroupToCommonCriteriaGridContainer);
            gi.cellValue(this.rowIndex, 'operationCode', rowData[0].operationCode);
        } else {
            if (rowData && rowData.length > 0 && rowData[0] && rowData[0].operationCode) {
                this.operationFindFormRow.operationCode = rowData[0].operationCode;
                this.saveRow(this.operationFindFormRow);
                this.gridClean = false;
            }
        }
    }
}

export default PartGroupToCommonCriteriaController;