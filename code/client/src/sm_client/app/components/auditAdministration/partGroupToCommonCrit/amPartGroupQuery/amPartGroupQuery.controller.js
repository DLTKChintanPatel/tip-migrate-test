'use strict';
import $log from 'hlog';
import AuditAdministrationController from '../../auditAdministration.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../../grid/grid.controller';

class AmPartGroupQueryController extends AuditAdministrationController {
    constructor(amPartGroupQueryService, dataService, $state, auditadministrationdomain, $stateParams, $q, $scope) {
        super('amPartGroupQuery', dataService, auditadministrationdomain, $state, $stateParams, $q, $scope);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope
        this.amPartGroupQueryService = amPartGroupQueryService;
        this.auditadministrationdomain = auditadministrationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.auditadministrationdomain.clearScreenFlags();
        this.auditadministrationdomain.isPartGroupRelationActive = true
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
                this.auditadministrationdomain.cleanDomainForPartGroupToCommonCrit();
                this.auditadministrationdomain.setPartGroupListForUI(data.partGroupList);
                // this.auditadministrationdomain.setCommodityList({});
                // this.$state.go('app.auditadministration.ampartgrouplist');
            }
        })
    }
    
    clearFields(){
        this.partGroupDesc = "";
        this.partGroup ="";
    }

}

export default AmPartGroupQueryController;
