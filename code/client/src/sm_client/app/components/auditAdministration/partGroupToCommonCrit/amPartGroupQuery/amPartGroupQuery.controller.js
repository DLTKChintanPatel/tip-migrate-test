// LINT_TAG 6723139C92C98C0802C6242E8DBBF9F99805D3D247F272F930B8114EC01D8787
'use strict';
import $log from 'hlog';
import AuditAdministrationController from '../../auditAdministration.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../../grid/grid.controller';

class AmPartGroupQueryController extends AuditAdministrationController {
    constructor(amPartGroupQueryService, dataService, $state, auditadministrationdomain, $stateParams, $q, $scope, $timeout) {
        super('amPartGroupQuery', dataService, auditadministrationdomain, $state, $stateParams, $q, $scope, $timeout);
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
                // this.auditadministrationdomain.setPartGroupList({});
                this.$state.go('app.auditadministration.ampartgrouplist');
            }
        })
    }
    
    clearFields(){
        this.partGroupDesc = "";
        this.partGroup ="";
    }

}

export default AmPartGroupQueryController;
