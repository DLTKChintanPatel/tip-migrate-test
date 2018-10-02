// LINT_TAG 34CFAFDFEF18C9F85EAD4763289F48E37CF1C815F780A31A885D1BE3339EA8FB
'use strict';
import $log from 'hlog';
import ncTypeSetupController from '../ncTypeSetup.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../../grid/grid.controller';

class ncTypeSetupCATypeRelationController extends ncTypeSetupController {
    constructor(ncTypeSetupCATypeRelationService, dataService, $state, nctypesetupdomain, $stateParams, $q, $scope, $timeout){
        super('ncTypeSetupCATypeRelation', dataService, nctypesetupdomain, ncTypeSetupCATypeRelationService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = nctypesetupdomain;
        this.ncTypeSetupCATypeRelationService = ncTypeSetupCATypeRelationService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.ncTypeSetupCaTypeRelationGridContainer = 'ncTypeSetupCaTypeRelationGridContainer';
        this.ncTypeSetupCaTypeRelationGenericName = 'ncTypeSetupCaTypeRelationGenericName';
        this.ncTypeSetupCaTypeRelationGridConfig = this.getNcTypeSetupCaTypeRelationGridConfigs();
        this.ncTypeSetupCaTypeRelationGridData = [];
        this.isEdited = false;
        this.selectedRow = null;
        this.selectedRowIndex = null;

        this.getRelationList();

        var self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
            
        } );

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {

        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {

        } );

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {

        } );
    }

    manageScreenAccess(){
        this.gridCanEdit = true;
        if(this.userData.businessUnit != this.domain.ncType.businessUnit){
            this.gridCanEdit = false;
        }
    }

    getNcTypeSetupCaTypeRelationGridConfigs () {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncTypeSetupCATypeRelationService.getNcTypeSetupCaTypeRelationGridColumns( this.vari[0] );
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": this.gridCanEdit,
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            if(self.ncTypeSetupCaTypeRelationGridData.length > 0){
                var keys = e.component.getSelectedRowKeys();
                if ( keys.length == 0 &&  self.selectedRow == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.selectedRowIndex = 0;
                    self.selectedRow = (self.ncTypeSetupCaTypeRelationGridData && self.ncTypeSetupCaTypeRelationGridData.length > 0) ? self.ncTypeSetupCaTypeRelationGridData[0]: {};
                }else{
                    e.component.selectRowsByIndexes(self.ncTypeSetupCaTypeRelationGridData.indexOf(self.selectedRow));
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        return gridConfig;
    }
    
    getRelationList(){
        let params = {
            ncType: this.domain.originalNcType.typeCode,
            businessUnit: this.userData.businessUnit,
        }
        this.ncTypeSetupCATypeRelationService.getNcTypeCaRelation(params)
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.originalRelationData = data.caRelation;
                    this.ncTypeSetupCaTypeRelationGridData = angular.copy(this.originalRelationData);
                    if(data.caRelation.length > 0){
                        this.selectedRow = data.caRelation[0];
                        this.selectedRowIndex = 0;
                    }
                }
            } );
    }

    newRelation(){
        let row = {
            caType: "",
            caDesc: "",
        }
        this.ncTypeSetupCaTypeRelationGridData.push(row);
        this.selectedRow = row;
        this.selectedRowIndex = this.ncTypeSetupCaTypeRelationGridData.length - 1;
        this.updateGridRow();
    }

    deleteRelation(){
        this.ncTypeSetupCaTypeRelationGridData.splice(this.selectedRowIndex,1);
        if(this.ncTypeSetupCaTypeRelationGridData.length > 0){
            if(this.selectedRowIndex == 0){
                this.selectedRow = this.ncTypeSetupCaTypeRelationGridData[this.selectedRowIndex];
            }else{
                this.selectedRowIndex--;
                this.selectedRow = this.ncTypeSetupCaTypeRelationGridData[this.selectedRowIndex];
            }
            this.updateGridRow();
        }else{
            this.selectedRow = null;
            this.selectedRowIndex = null;
        }
    }

    saveRelation(){

    }

    cancelRelation(){
        this.ncTypeSetupCaTypeRelationGridData = angular.copy(this.originalRelationData);
        if(this.ncTypeSetupCaTypeRelationGridData.length > 0){
            this.selectedRow = this.ncTypeSetupCaTypeRelationGridData[0];
            this.selectedRowIndex = 0;
            this.updateGridRow();
        }
    }

    updateGridRow(){
        //let dataGrid = getGridInstance( this.ncTypeSetupCaTypeRelationGridContainer );
        //dataGrid.selectRowsByIndexes( this.selectedRowIndex );
        this.ncTypeSetupCaTypeRelationGridConfig = this.getNcTypeSetupCaTypeRelationGridConfigs();
    }
}

export default ncTypeSetupCATypeRelationController;