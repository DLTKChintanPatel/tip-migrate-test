// LINT_TAG 49F428490877FDFFA9642E3F20C162D01CB14066B5A5C8C610D79E0EADC6A41C
'use strict';
import $log from 'hlog';
import PartGroupToCommonRelationController from '../amPartGroupToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../../grid/grid.controller';

class AmPartGroupQueryController extends PartGroupToCommonRelationController {
    constructor(amPartGroupQueryService, dataService, $state, ampartgrouptocommonrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('amPartGroupQuery', dataService, ampartgrouptocommonrelationdomain, amPartGroupQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.amPartGroupQueryService = amPartGroupQueryService;
        this.domain = ampartgrouptocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.isPartGroupRelationActive = true;
        this.scope.$broadcast('STATE_LOADED', this);
    }

    query() {
        let params = {
            "description":   this.partGroupDesc,
            "partGroup":     this.partGroup ? this.partGroup.toUpperCase() : this.partGroup,
            "usingChildren": this.usingChildren,
        };
        this.amPartGroupQueryService.getPartGroupListForPartGroupToCommonRel(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element('#warningMessage').modal('show');
            } else {
                this.domain.clearPartGroupToCommCritDomain();
                this.domain.setPartGroupListForUI(data.partGroupList);
                // this.domain.setPartGroupList({});
                this.$state.go('app.ampartgrouptocommonrelation.ampartgrouplist');
            }
        });
    }

    clearFields() {
        this.partGroupDesc = "";
        this.partGroup = "";
        this.usingChildren = false;
    }

    showChildBUCheckBox() {
        let a = this.userData.businessUnitObj.buIsMasterBu == 'T' && this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint == 'T';
        return a;
    }
}

export default AmPartGroupQueryController;
