// LINT_TAG 25F33369257096ECC8F998541215C1AE774A19092164DABD0D518E0A0A5EE779
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller'
import {openFedSupllyClassificationFindForm} from './../../../common/fedSupllyClassificationFindForm/fedSupllyClassificationFindForm.controller';
import {openFedSupplyCodeFindForm} from './../../../common/fedSupllyCodeFindForm/fedSupllyCodeFindForm.controller';
import {openAssetClassifictaionFindForm} from './../../../common/assetClasificationFindForm/assetClasificationFindForm.controller';

class GTMasterPropertyRecordController extends GTMasterController {
    constructor(gtMasterPropertyRecordService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gtmasterservice) {
        super(gtMasterPropertyRecordService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gtmasterservice);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtMasterPropertyRecordService = gtMasterPropertyRecordService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gtMasterService = gtmasterservice;
        this.validationTypes = ['O','L','V', 'N', 'D'];
        this.domain = gtmasterdomain;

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
            // if ( self.domain.recordEdited ) {
            //     event.preventDefault();
            //     self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
            //     angular.element('#warningMessGTMasterIdentification').modal('show');
            // }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    } 
    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if(action) {
            action();
        }
    }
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
    //                 angular.element('#warningMessGTMasterPropertyRecord').modal('show');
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

    openFedSupplyCodeFindForm() {
        angular.element('#fedSupplyCodeFindFormQuery').modal('show');
        openFedSupplyCodeFindForm(this);
    }

    fedSupplyCodeFindFormGridClickOK(selectRow) {
        this.record.fedSupplyCode = selectRow[0].fedSupplyCode;
        angular.element('#fedSupplyCodeFindFormQuery').modal('hide');
    }

    openFedSupllyClassificationFindForm() {
        angular.element('#fedSupllyClassificationFindFormQuery').modal('show');
        openFedSupllyClassificationFindForm(this);
    }

    fedSupllyClassificationFindFormGridClickOK(selectRow) {
        this.record.fedSupplyClass = selectRow[0].fedSupplyClass;
        angular.element('#fedSupllyClassificationFindFormQuery').modal('hide');
    }

    openassetClassifictaionFindForm() {
        angular.element('#assetClassifictaionFindFormQuery').modal('show');
        openAssetClassifictaionFindForm(this);
    }

    assetClassifictaionFindFormGridClickOK(selectRow) {
        this.record.toolClass = selectRow[0].toolClass;
        angular.element('#assetClassifictaionFindFormQuery').modal('hide');
    }

}

export default GTMasterPropertyRecordController;
