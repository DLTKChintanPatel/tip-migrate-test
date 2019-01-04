// LINT_TAG B0E1E599BCE9F224438D7F3AFD218B40CF92855D15B8675AB2FFD66EA3A9B5F6
'use strict';
import $log from 'hlog';
import AssetRepairController from '../assetRepair.controller'
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import {openWorkOrderFindForm} from '../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openCaCategoryFindForm} from '../../../common/caCategoryFindForm/caCategoryFindForm.controller';
class AssetRepairQueryController extends AssetRepairController {
    constructor(assetRepairQueryService, dataService, $state, assetrepairdomain, $stateParams, $q, $scope, $location, $timeout, assetrepairservice) {
        super(assetRepairQueryService, dataService, $state, assetrepairdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetrepairQueryService = assetRepairQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetRepairService = assetrepairservice;
        this.domain = assetrepairdomain;
        this.record=[];
        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );
    } 
    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.record=[];
    }
    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }
    loginIdFindFormGridClickOK(rowData){
        angular.element('#loginIdQuery').modal('hide');
       this.record.loginid=rowData[0].loginId;
        
    }
    openWorkOrderFindForm(){
        angular.element('#WorkOrderFind').modal('show');
        openWorkOrderFindForm(this);
    }
    selectWorkOrderFind(rowData){
        angular.element('#WorkOrderFind').modal('hide');
        this.record.workOrder=rowData.workOrder;
    }
    openCaCategoryFindForm(){
        angular.element('#caCategoryQuery').modal('show');
        openCaCategoryFindForm(this);
    }
    caCategoryFindFormGridClickOK(rowData){
        angular.element('#caCategoryQuery').modal('hide');
        this.record.categoryCode=rowData.caCategory;
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            //toolClass: this.domain.queryData.toolClass,
            //toolClassDesc: this.domain.queryData.toolClassDesc,
            // status: this.domain.active == true ? "A" : "I",
            //businessUnit: this.userData.businessUnit,
            businessUnit: "ORA"
        };
        this.dataService.listAssetRepair( params )
            .then( data => {
                $log.info( 'listAssetRepair: ', data );
                if ( data.data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistAssetRepairQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.data.gtRepairList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }  

    listAssetRepair( params ) {
        return this.dataService.listAssetRepair(params).then(result => result.data);
    }
}

export default AssetRepairQueryController;
