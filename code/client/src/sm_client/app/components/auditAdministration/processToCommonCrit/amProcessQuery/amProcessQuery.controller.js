// LINT_TAG D248C7F768D70C841023ACB9362EA729E4AE95EAB8F2012858544C3BA9C86339
'use strict';
import $log from 'hlog';
import ProcessToCommonRelation from '../amProcessToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../../grid/grid.controller';

class AmProcessQueryController extends ProcessToCommonRelation {
    constructor(amProcessQueryService, dataService, $state, amprocesstocommonrelationdomain, $stateParams, $q, $scope) {
        super('amProcessQuery', dataService, amprocesstocommonrelationdomain, amProcessQueryService, $state, $stateParams, $q, $scope);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.amProcessQueryService = amProcessQueryService;
        this.domain = amprocesstocommonrelationdomain;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.isProcessRelationActive = true;
        this.scope.$broadcast('STATE_LOADED', this);
    }
    query() {
        let params = {
            "description":            this.description,
            "processCode":            this.processCode ? this.processCode.toUpperCase() : this.processCode,
            "businessUnit":           this.userData.businessUnit,
            "parentBusinessUnit":     this.userData.masterBusinessUnit,
            "allowQueryLbuCodeMaint": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
            "usingChildren":          this.usingChildren
        };
        this.amProcessQueryService.getProcessListForCommToCommonRel(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element('#warningMessage').modal('show');
            } else {
                this.domain.clearProcessToCommCritDomain();
                if (data.processCodeList && data.processCodeList.length) {
                    this.domain.setProcessListForUI(data.processCodeList);
                    this.domain.currentRecordIndex = 0;
                } else {
                    this.domain.setProcessListForUI([]);
                }

                this.$state.go('app.amprocesstocommonrelation.amprocesscodelist');
            }
        });
    }

    clearFields() {
        this.description = "";
        this.processCode = "";
        this.usingChildren = false;
    }

    showChildBUCheckBox() {
        let a = this.userData.businessUnitObj.buIsMasterBu == 'T' && this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint == 'T';
        return a;
    }
}

export default AmProcessQueryController;
