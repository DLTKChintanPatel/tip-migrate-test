// LINT_TAG 7C6EA7347EF559111049AE3A5186AD8330BC0C4017A59E09977074D3264D8C7B
'use strict';
import $log from 'hlog';
import PartGroupToCommonRelationController from '../amPartGroupToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../../grid/grid.controller';

class AmPartGroupQueryController extends PartGroupToCommonRelationController {
    constructor(amPartGroupQueryService, dataService, $state, ampartgrouptocommonrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('amPartGroupQuery', dataService, ampartgrouptocommonrelationdomain, amPartGroupQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope
        this.amPartGroupQueryService = amPartGroupQueryService;
        this.domain = ampartgrouptocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.isPartGroupRelationActive = true
        this.scope.$broadcast('STATE_LOADED', this);

    }

    query(){
        let params = {
            description: this.partGroupDesc,
            partGroup: this.partGroup ? this.partGroup.toUpperCase(): this.partGroup,
        }
        this.amPartGroupQueryService.getPartGroupListForPartGroupToCommonRel(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element('#warningMessage').modal('show');
            }
            else{
                this.domain.clearPartGroupToCommCritDomain();
                this.domain.setPartGroupListForUI(data.partGroupList);
                // this.domain.setPartGroupList({});
                this.$state.go('app.ampartgrouptocommonrelation.ampartgrouplist');
            }
        })
    }
    
    clearFields(){
        this.partGroupDesc = "";
        this.partGroup ="";
    }

}

export default AmPartGroupQueryController;
