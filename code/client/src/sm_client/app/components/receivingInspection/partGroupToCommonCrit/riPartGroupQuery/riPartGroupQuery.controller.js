// LINT_TAG 13E47C6F6A617F91F69B3AA27FE4C9FD3AB6081F6D842EDA18973B88527E6C93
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
            "businessUnit":  this.userData.businessUnit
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
    }
}

export default RiPartGroupQueryController;
