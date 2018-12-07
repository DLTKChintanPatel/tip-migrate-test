// LINT_TAG F0109941459A9D041729534A296D62C935B2E15C3795FBF40BA5C79EA8483B1E
'use strict';
import $log from 'hlog';
import dmTypeController from '../dmType.controller';
import GridController from '../../../grid/grid.controller';
//import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class dmTypeCategoryRelationController extends dmTypeController {
    constructor(dmTypeCategoryRelationService, dataService, $state, dmTypedomain, $stateParams, $q, $scope, $timeout){
        super('dmTypeCategoryRelation', dataService, dmTypedomain, dmTypeCategoryRelationService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmTypedomain;
        this.dmTypeCategoryRelationService = dmTypeCategoryRelationService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.manageScreenAccess();
        this.ncTypeSetupCaTypeRelationGridContainer = 'ncTypeSetupCaTypeRelationGridContainer';
        this.dmTypeCategoryRelationGridContainer = 'dmTypeCategoryRelationGridContainer';
        this.dmTypeCategoryRelationGenericName = 'dmTypeCategoryRelationGenericName';
        this.dmTypeCategoryRelationGridConfig = this.getDMTypeCategoryRelationGridConfigs();
        this.dmTypeCategoryRelationGridData = [];
        this.isEdited = false;
        this.selectedRow = null;
        this.selectedRowIndex = null;

        this.getRelationList();

        var self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();          
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.manageScreenAccess();
            self.selectedRow = null;
            self.selectedRowIndex = null;
            self.isEdited = false;
            self.dmTypeCategoryRelationGridData = [];
            self.getRelationList();
        } );

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            self.manageScreenAccess();
            self.selectedRow = null;
            self.selectedRowIndex = null;
            self.isEdited = false;
            self.dmTypeCategoryRelationGridData = [];
            self.getRelationList();
        } );

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.manageScreenAccess();
            self.selectedRow = null;
            self.selectedRowIndex = null;
            self.isEdited = false;
            self.dmTypeCategoryRelationGridData = [];
            self.getRelationList();
        } );

        $scope.$on('$stateChangeStart', function (event) {
            if (self.isEdited) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
                angular.element('#caTypeRelWarningMess').modal('show');
            }
        });
    }

    manageScreenAccess(){
        this.gridCanEdit = true;
        if( this.isDMTypeModuleViewOnly()){
            this.gridCanEdit = false;
        }
    }

    getDMTypeCategoryRelationGridConfigs () {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.dmTypeCategoryRelationService.getDMTypeCategoryRelationGridColumns( this.vari[0] );
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": this.gridCanEdit,
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            if(self.dmTypeCategoryRelationGridData.length > 0){
                var keys = e.component.getSelectedRowKeys();
                if ( keys.length == 0 && self.selectedRow == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.selectedRowIndex = 0;
                    self.selectedRow = (self.dmTypeCategoryRelationGridData && self.dmTypeCategoryRelationGridData.length > 0) ? self.dmTypeCategoryRelationGridData[0]: {};
                }else{
                    e.component.selectRowsByIndexes(self.selectedRowIndex);
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if ( e.selectedRowsData.length > 0 ) {
                self.selectedRowIndex = self.dmTypeCategoryRelationGridData.indexOf( e.selectedRowsData[0] );
                self.selectedRow = self.dmTypeCategoryRelationGridData[self.selectedRowIndex];
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            self.selectedRowIndex = e.row.rowIndex;
            self.selectedRow = self.dmTypeCategoryRelationGridData[self.selectedRowIndex];
            e.component.selectRowsByIndexes( this.selectedRowIndex );

            if ( e.dataField == "type" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
                    e.row.data.type = args.value;
                    self.isEdited = true;
                    self.updateDesc(e.row.data);
                };
            }
        };

        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, function ( index, col ) {
                if(col.dataField === 'type'){
                    col.lookup = {
                        "dataSource": self.caTypeList,
                        "valueExpr": 'type',
                        "displayExpr": 'type'
                    };
                }

            } );
        };

        return gridConfig;
    }

    updateDesc(row){
        for(var i = 0; i < this.caTypeList.length ; i++){
            if(row.type == this.caTypeList[i].type){
                row.typeDesc = this.caTypeList[i].typeDesc;
                break;
            }else{
                row.typeDesc = "";
            }
        }
    }
    
    getRelationList(){ 
        let params = {
            dmType: this.domain.originalDMType.typeCode,
            businessUnit: this.userData.businessUnit,
        }
        this.dmTypeCategoryRelationService.getDMTypeCaRelation(params)
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    self.scope.$emit("SET_WARNING_MESS", data.message);
                    angular.element('#caTypeRelWarningMess').modal('show');
                } else {
                    this.originalRelationData = data.caRelation;
                    this.dmTypeCategoryRelationGridData = angular.copy(this.originalRelationData);
                    if(data.caRelation.length > 0){
                        this.selectedRow = data.caRelation[0];
                        this.selectedRowIndex = 0;
                    }
                    this.caTypeList = data.caTypeList;
                }
            } );
    }

    newRelation(){
        this.isEdited = true;
        let row = {
            caType: "",
            caDesc: "",
        }
        this.dmTypeCategoryRelationGridData.push(row);
        this.selectedRow = row;
        this.selectedRowIndex = this.dmTypeCategoryRelationGridData.length - 1;
        this.updateGridRow();
    }

    deleteRelation(){
        this.dmTypeCategoryRelationGridData.splice(this.selectedRowIndex,1);
        if(this.dmTypeCategoryRelationGridData.length > 0){
            if(this.selectedRowIndex == 0){
                this.selectedRow = this.dmTypeCategoryRelationGridData[this.selectedRowIndex];
            }else{
                this.selectedRowIndex--;
                this.selectedRow = this.dmTypeCategoryRelationGridData[this.selectedRowIndex];
            }
            this.updateGridRow();
        }else{
            this.selectedRow = null;
            this.selectedRowIndex = null;
        }
        this.isEdited = true;
    }

    saveRelation(){
        let params = {
            caTypeRelation: this.dmTypeCategoryRelationGridData,
            dmType: this.domain.originalDMType.typeCode,
            businessUnit: this.userData.businessUnit,
        }
        this.dmTypeCategoryRelationService.updateDMTypeCaRelation(params)
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    if(data.message = 'DUPLICATE_NC_RELATION_EXISTS'){
                       this.scope.$emit("SET_WARNING_MESS", this.vari[0].DUPLICATE_NC_RELATION_EXISTS);
                        angular.element('#caTypeRelWarningMess').modal('show'); 
                    }else{
                        this.scope.$emit("SET_WARNING_MESS", data.message);
                        angular.element('#caTypeRelWarningMess').modal('show'); 
                    }
                    
                } else {
                    this.originalRelationData = data.caRelation;
                    this.dmTypeCategoryRelationGridData = angular.copy(this.originalRelationData);
                    this.isEdited = false;
                }
            } );
    }

    cancelRelation(){
        this.dmTypeCategoryRelationGridData = angular.copy(this.originalRelationData);
        if(this.dmTypeCategoryRelationGridData.length > 0){
            this.selectedRow = this.dmTypeCategoryRelationGridData[0];
            this.selectedRowIndex = 0;
            this.updateGridRow();
        }
        this.isEdited = false;
    }

    updateGridRow(){
        //let dataGrid = getGridInstance( this.dmTypeCategoryRelationGridContainer );
        //dataGrid.selectRowsByIndexes( this.selectedRowIndex );
        this.dmTypeCategoryRelationGridConfig = this.getDMTypeCategoryRelationGridConfigs();
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.isGridDataModified) {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#caTypeRelWarningMess' ).modal( 'show' );
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default dmTypeCategoryRelationController;