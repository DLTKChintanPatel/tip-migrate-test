// LINT_TAG 947EB59CC1FBAF1D3DF22094879063919B06BA02D5E732C19989504633CC31C5
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../businessUnitSetup.controller';
import GridController from '../../../grid/grid.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    getQueryConfig,
    getToolBarConfig,
    initGridStateStoring
} from '../../../grid/grid.controller';

import TreeListController from '../../../treeList/treeList.controller';

class BusinessUnitActivationController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitActivationService, $state, $stateParams, $q, $scope, $timeout) {
        super('businessUnitActivation', dataService, businessUnitSetupDomain, businessUnitActivationService, $state, $stateParams, $q, $scope, $timeout);
        super.activate();
        this.dataService = dataService;
        this.$scope = $scope;
        this.domain = businessUnitSetupDomain;
        this.businessUnitActivationService = businessUnitActivationService;
        // this.loadData();
        let self = this;
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.loadData();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.loadData();
        } );

        this.loadData();
        
    }

    loadData(){
        this.loadInit();
        this.screenIsViewOnly = false;
        if(this.domain.currentBuRecord){
            this.setScreenAcess();
        }
        else{
            this.screenIsViewOnly = true;
        }
    }

    setScreenAcess(){
        if(this.domain.accessType != "E" || this.domain.showBuHistory){
            this.screenIsViewOnly = true;
        }
        else{
            this.screenIsViewOnly = false;
        }
    }
    
    loadInit(){
        this.agencyCodeList = [ "D","lB","LD","LH","UN","0","1","2","3","4","5","6","7","8","9"];

        if(this.domain.currentBuRecord){
            if(this.domain.currentBuRecord.buIsMasterBu && this.domain.currentBuRecord.buIsMasterBu == "T"){
                this.currentBuType = "MASTER";
            }
            else if(this.domain.currentBuRecord.parentBu && this.domain.currentBuRecord.parentBu != null && this.domain.currentBuRecord.parentBu != ""){
                this.currentBuType = "CHILD";
            }else{
                this.currentBuType = "STANDALONE";
            }
        }
         
    }

}

export default BusinessUnitActivationController;
