// LINT_TAG E666ADD59E80182CC4A618C53FA90DCDB530961AF7F1A2AECF2D46474F3E0AD3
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
            self.loadInit();
        } );

        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.loadInit();
        } );

        this.loadInit();
        
    }

    
    loadInit(){
        this.agencyCodeList = [
            {"id":"D"},
            {"id":"LB"}, 
            {"id":"LD"},
            {"id":"LH"}, 
            {"id":"0"}, 
            {"id":"1"}, 
            {"id":"2"}, 
            {"id":"3"}, 
            {"id":"4"}, 
            {"id":"5"}, 
            {"id":"6"}, 
            {"id":"7"}, 
            {"id":"8"}, 
            {"id":"9"}
        ];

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
