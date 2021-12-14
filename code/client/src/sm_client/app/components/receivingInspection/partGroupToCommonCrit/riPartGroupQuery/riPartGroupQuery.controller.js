// LINT_TAG D521509A705AB4A988B0F5A9D888853C4488C0F8AF807507EDFC6EE88B57FCAB
'use strict';
import $log from 'hlog';
import PartGroupToCommonRelationController from '../riPartGroupToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../../grid/grid.controller';

class RiPartGroupQueryController extends PartGroupToCommonRelationController {
    constructor(riPartGroupQueryService, dataService, $state, ripartgrouptocommonrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('riPartGroupQuery', dataService, ripartgrouptocommonrelationdomain, riPartGroupQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.riPartGroupQueryService = riPartGroupQueryService;
        this.domain = ripartgrouptocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.isPartGroupRelationActive = true;

        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }

        this.scope.$broadcast('STATE_LOADED', this);
    }

    query() {
        let params = {
            "partGroupDesc": this.partGroupDesc,
            "partGroup":     this.partGroup ? this.partGroup.toUpperCase() : this.partGroup,
            "businessUnit":  this.userData.businessUnit,
            "queryLbu":      this.domain.usingChildren
        };
        this.riPartGroupQueryService.getPartGroupListForPartGroupToCommonRel(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element('#warningMessage').modal('show');
            } else {
                this.domain.clearPartGroupToCommCritDomain();
                this.domain.setPartGroupListForUI(data.partGroupList);
                // this.domain.setPartGroupList({});
                this.$state.go('app.ripartgrouptocommonrelation.ripartgrouplist');
            }
        });
    }

    clearFields() {
        this.partGroupDesc = "";
        this.partGroup = "";
        this.domain.usingChildren = false;
    }
}

export default RiPartGroupQueryController;
