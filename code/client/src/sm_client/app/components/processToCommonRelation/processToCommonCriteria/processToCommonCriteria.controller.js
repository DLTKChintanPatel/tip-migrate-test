// LINT_TAG 667208ADD3E10F7162020BEB40B28B6589562A51FAC05BB31C9D7835A99613B
'use strict';
import $log from 'hlog';
import ProcessToCommonRelationController from '../processToCommonRelation.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';

class ProcessToCommonCriteriaController extends ProcessToCommonRelationController {
    constructor ( processToCommonCriteriaService, dataService, $state, processtocommonrelationdomain, $stateParams, $q, $scope, $location, $timeout, $compile ) {
        super( 'processToCommonCriteria', dataService, processtocommonrelationdomain, processToCommonCriteriaService, $state, $stateParams, $q, $scope, $timeout, $location );
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.processToCommonCriteriaService = processToCommonCriteriaService;
        this.domain = processtocommonrelationdomain;
        this.queryButton = false;
        this.processToCommonCriteriaGridContainer = this.enums.PROCESS_TO_COMMON_CRITERIA_GRID_CONTAINER;
        this.processToCommonCriteriaGenericName = this.enums.PROCESS_TO_COMMON_CRITERIA_GENERIC_NAME;
        this.processToCommonCriteriaGridCanEdit = false;
        this.processToCommonCriteriaGridData = [];
        this.warningMessage = "";
        this.domain.createNewDisable = true;
        this.screenIsViewOnly = this.userData.menuAccessMap.IPfrmIpPgrpToCrit121.accessType != "E";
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
            'editing.allowUpdating': '!vm.screenIsViewOnly',
            'editing.allowDeleting': '!vm.screenIsViewOnly',
            'editing.allowAdding':   '!vm.screenIsViewOnly',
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
            e.component.columnOption( "criteriaCode", "allowEditing", true );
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
            if ( e.column.dataField === 'criteriaCode' && !e.row.inserted ) {
                // e.component.columnOption( "statusCode", "cssClass", 'readonly' );
                e.component.columnOption("criteriaCode", "allowEditing", false);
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
            "processCode":   this.domain.currentSelectedProcessRecord.processCode.toUpperCase(),
            "criteriaCode":  row.criteriaCode,
            "critCodeOrder": row.critCodeOrder ? row.critCodeOrder : null,
            "businessUnit":  row.businessUnit,
            "operationCode": row.operationCode ? row.operationCode.toUpperCase() : null,
            "loginId":       this.userData.businessUnit
        };
        this.processToCommonCriteriaService.saveOrUpdateProcessToCommonCriteria( params ).then( data =>{
            $log.info( 'Received: ', data );
            if ( data.message ) {
                this.warningMessage = data.message;
                if ( data.message == "No Operation Exists" ) {
                    //this.warningMessage = data.message; //update for vari[0] message;
                }
                row.critCodeOrder = this.currentCriteriaRecord.critCodeOrder;
                row.operationCode = this.currentCriteriaRecord.operationCode;
                defer.reject( this.warningMessage );
            } else {
                let params2 = {
                    "process":      this.domain.currentSelectedProcessRecord.processCode.toUpperCase(),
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
        if(!row.criteriaCode){
            this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
            defer.reject ( this.warningMessage);
        }else{
            let params = {
                "processCode":   this.domain.currentSelectedProcessRecord.processCode.toUpperCase(),
                "criteriaCode":  row.criteriaCode.toUpperCase(),
                "critCodeOrder": row.critCodeOrder ? row.critCodeOrder : null,
                "operationCode": row.operationCode ? row.operationCode.toUpperCase() : null,
                "businessUnit":  this.userData.businessUnit,
                "loginId":       this.userData.loginId,
                "isNew":         true
            };
            this.processToCommonCriteriaService.saveOrUpdateProcessToCommonCriteria( params ).then( data =>{
                $log.info( 'inserting row: ', data );
                if ( data.message ) {
                    this.warningMessage = data.message;
                    if ( data.messsage == "Part Group Relation Exists" ) {
                        this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                    } else if ( data.message == "No Active Part Group Exists" ) {
                        this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_CRITERIA;
                    }
                    defer.reject( this.warningMessage );
                } else {
                    let params2 = {
                        "processCode":   this.domain.currentSelectedProcessRecord.processCode.toUpperCase(),
                        "criteriaCode":  row.criteriaCode.toUpperCase(),
                        "operationCode": row.operationCode ? row.operationCode.toUpperCase() : null,
                        "businessUnit":  this.userData.businessUnit
                    };
                    defer.resolve();
                    this.processToCommonCriteriaService.getProcessToCommonCriteria( params2 ).then( data2 =>{
                        $log.info( 'getting full row data' );
                        let element = this.processToCommonCriteriaGridData.find( function ( item ) {
                            return item.criteriaCode == data2.criteriaCode;
                        } );

                        element.criteriaCode = data2.criteriaCode;
                        element.description = data2.description;
                        element.critCodeOrder = data2.critCodeOrder;
                        element.operationCode = data2.operationCode;
                        element.revisedBy = data2.revisedBy;
                        element.dateRevised = data2.dateRevised;
                        element.originatingBusinessUnit = data2.originatingBusinessUnit;
                        element.businessUnit = data2.businessUnit;

                        getGridInstance( this.processToCommonCriteriaGridContainer ).refresh();
                    } );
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
                defer.reject( this.warningMessage );
                e.cancel();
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
        this.criteriaFindFormOPen = "single";
        angular.element( '#commonCriteriaQuery' ).modal( 'show' );
        openCommonCriteriaFindForm( this, "IP", false );
    }

    commonCriteriaFindFormGridClickOK ( data ) {
        angular.element( '#commonCriteriaQuery' ).modal( 'hide' );
        if ( this.criteriaFindFormOpen = "single" ) {
            var x = 2;
        }
        if ( this.criteriaFindFormOpen = "multiple" ) {
            let params = {
                "processToCritList": []
            };
            for ( var i = 0; i < data.length; i++ ) {
                let exists = false;
                for ( var j = 0; j < this.processToCommonCriteriaGridData.length; j++ ) {
                    exists = false;
                    if ( this.processToCommonCriteriaGridData[j].criteriaCode == data[i].critCode ) {
                        exists = true;
                        break;
                    }
                }
                if ( !exists ) {
                    var processToCrit = {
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
                } else {
                    this.loadProcessCommonCriteriaList();
                    getGridInstance( this.processToCommonCriteriaGridContainer ).refresh();
                }
            } );
        }
    }
}

export default ProcessToCommonCriteriaController;