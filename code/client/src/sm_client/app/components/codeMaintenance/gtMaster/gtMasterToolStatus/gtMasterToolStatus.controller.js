// LINT_TAG 7B399E877878B1EBA4965ED85917336BB4ECC841CFFCB0801D47D79278E8EFF0
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller'
import { openCriticalityCodeFindForm } from '../../../common/criticalityCodeFindForm/criticalityCodeFindForm.controller';
import { openLocationFindForm } from '../../../common/locationFindForm/locationFindForm.controller';
import { openAssetLimitaionFindForm } from '../../../common/assetLimitaionFindForm/assetLimitaionFindForm.controller';
/* grid column*/
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';


class GTMasterToolStatusController extends GTMasterController {
    constructor(gtMasterToolStatusService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gtmasterservice) {
        super(gtMasterToolStatusService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gtmasterservice);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtMasterToolStatusService = gtMasterToolStatusService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gtMasterService = gtmasterservice;
        this.validationTypes = ['O','L','V', 'N', 'D'];
        this.domain = gtmasterdomain;
             /* grid column*/
             this.gridListContainer = this.enums.ASSET_CATEGORY_LIST_GRID_CONTAINER;
             this.gridListGenericName = this.enums.ASSET_CATEGORY_LIST_GENERIC_NAME;
             this.gridListConfig = this.getListGridConfigs(this);

             this.record = {};
             if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
                 this.record = angular.copy(this.domain.currentSelectedRecord);
             }
     
             if(this.domain.recordEdited){
                 this.record = {
                     businessUnit: this.userData.businessUnit,
                 }
             }
             let self = this;

            //  this.routingListGridData = []
            //  if(this.domain.originalGridData){
            //      this.routingListGridData = this.domain.originalGridData;
            //  }
             
        //      $scope.$on( 'RECORD_CHANGED', function ( ) {
        //         self.updateGridRow();
        //     } );
        //     $scope.$on( 'DELETE_DATA', function ( ) {
        //         self.updateGridRow();
        //     } );

                     
        // $scope.$on( 'LANGUAGE_READY', function () {
        //     self.vari = self.dataService.returnLanguage();
        // } );

        // $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
        //     self.manageScreenAccess();
        // } );

        // $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
        //     self.manageScreenAccess();
        // } );

        // $scope.$on( 'SAVE_DATA', function ( event, arg ) {
        //     self.manageScreenAccess();
        // } );
        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if(self.record.category && self.record.category != ""){
                self.saveData(self.record);
            }else{
                self.warningMessage = self.vari[0].ENTER_CATEGORY_CODE;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => { $('#category').focus(); }, 500);
                }
                angular.element('#warningMessGTMasterIdentification').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        });
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
             self.record = {
                 businessUnit: self.userData.businessUnit,
             }
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessGTMasterIdentification').modal('show');
            }
        });
    }
    /* grid column*/
    updateGridRow(){
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows(this.domain.currentSelectedRecord, false );
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e ); 
            var keys = e.component.getSelectedRowKeys();
            if(self.domain.originalGridData.length > 0){
                if ( keys.length == 0 && self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = (self.domain.originalGridData && self.domain.originalGridData.length > 0) ? self.domain.originalGridData[0]: {};
                }else{
                    e.component.selectRowsByIndexes(self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord));
                    self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord);
                    self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );  
            self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(e.selectedRowsData[0])];           
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (gridDoubleClick(e)) {
                self.navToFormViewTab(); 
            } else {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getListGridColumns(lang){
        let columns = [
           {            
               alignment: 'center',
               dataField: 'category',
               caption: lang.ASSET_CATEGORY
           }, 
           {            
                alignment: 'center',
                dataField: 'categoryDesc',
                caption: lang.DESCRIPTION

           },
           {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT

           }
        ]
        return columns;
    }

            
    //     $scope.$on( 'RECORD_CHANGED', function ( ) {
    //         $log.info( 'recordChanged' );
    //     } );
    // } 
    // clearQuery(){
    //     $log.info( 'clearQuery' );
    //     this.domain.queryData = [];
    // }

    // queryData(){
    //     $log.info( 'queryData' );
    //     let params = {
    //         category: this.domain.queryData.category,
    //         categoryDesc: this.domain.queryData.categoryDesc,
    //         status: this.domain.active == true ? "A" : "I",
    //         businessUnit: this.userData.businessUnit,
           
    //     };
    //     this.listGTMaster( params )
    //         .then( data => {
    //             $log.info( 'listGTMaster: ', data );
    //             if ( data.message ) {
    //                 this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
    //                 angular.element('#warningMessGTMasterToolStatus').modal('show');
    //             } else {
    //                 this.domain.originalGridData = data.gtCategoryList;
    //                 this.domain.currentRecordIndex = null;
    //                 this.domain.currentSelectedRecord = null;
    //                 this.navToListTab();
    //             }
    //         } );
    // }

    // listGTMaster( params ) {
    //     return this.dataService.listGTMaster(params).then(result => result.data);
    // }

    openCriticalityCodeFindForm() {
        angular.element('#criticalityCodeQuery').modal('show');
        openCriticalityCodeFindForm(this)
    }

    criticalityCodeFindFormGridClickOK(selectedRow) {
        this.record.toolCriticalityCode = selectedRow[0].toolCriticalityCode;
        angular.element('#criticalityCodeQuery').modal('hide');
    }

    openLocationFindForm() {
        angular.element( '#locationQuery' ).modal( 'show' );
        openLocationFindForm( this, null ); // Need to discuss for this param//enums.MODULE_NAME_NC
    }

    locationFindFormGridClickOK(selectedRow) {
        this.record.location = selectedRow[0].locateCode;
        angular.element( '#locationQuery' ).modal( 'hide' );
    }

    assetLimitaionQuery() {
        angular.element('#assetLimitaionQuery').modal('show');
        openAssetLimitaionFindForm(this);
    }

    assetLimitaionFindFormGridClickOK(selectedRow) {
        this.record.toolLimitationCode = selectedRow[0].toolLimitationCode;
        angular.element('#assetLimitaionQuery').modal('hide');
    }
}

export default GTMasterToolStatusController;
