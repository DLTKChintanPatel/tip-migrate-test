// LINT_TAG B9906BC77D25E1BA14ED099A50A98F9752B92CBC42D58D5DFEF610E1DE00EA34
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';
// import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';

//insert code here
class IpCommodityToCommonRelationController extends ComponentController {
    constructor ( name, dataService, ipcommoditytocommonrelationdomain, ipCommodityToCommonRelationService, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = ipcommoditytocommonrelationdomain;
        this.relationScope = $scope;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.operationToCommmonRelationService = ipCommodityToCommonRelationService;
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        super.activate();

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        if ($stateParams && $stateParams.module != this.domain.fromModule) {
            this.domain.fromModule = $stateParams.module;
        }

        this.domain.fromModule == "IP" ? this.validateUnAuthorizedAccess("IPfrmIpCommodityToCriteria121") : this.validateUnAuthorizedAccess('SFEfrmIpCommodityToCriteria827');
    }

    setRecord(record, scope) {
        this.domain.currentSelectedCommodityRecord = record;
        this.relationScope.$broadcast('COMMODITY_RECORD_CHANGED');
    }

    // Navigation
    isPrevEnabled () {
        return this.domain.currentCommodityCodeGridResults && this.domain.currentCommodityCodeGridResults.length > 1 && this.domain.currentCommodityRecordIndex > 0;
    }

    isNextEnabled () {
        return this.domain.currentCommodityCodeGridResults && this.domain.currentCommodityCodeGridResults.length > 1 && this.domain.currentCommodityRecordIndex < this.domain.currentCommodityCodeGridResults.length - 1;
    }

    prevRecord() {
        console.log("prev Record");
        if (this.domain.currentCommodityCodeGridResults && this.domain.currentCommodityCodeGridResults.length > 1 && this.domain.currentCommodityRecordIndex > 0) {
            this.domain.currentCommodityRecordIndex--;
            this.setRecord(this.domain.currentCommodityCodeGridResults[this.domain.currentCommodityRecordIndex], this.Scope);
        }
    }

    nextRecord() {
        console.log("next Record");
        if (this.domain.currentCommodityCodeGridResults && this.domain.currentCommodityCodeGridResults.length > 1 && this.domain.currentCommodityRecordIndex < this.domain.currentCommodityCodeGridResults.length - 1) {
            this.domain.currentCommodityRecordIndex++;
            this.setRecord(this.domain.currentCommodityCodeGridResults[this.domain.currentCommodityRecordIndex], this.Scope);
        }
    }

    firstRecord() {
        console.log("first Record");
        if (this.domain.currentCommodityCodeGridResults && this.domain.currentCommodityCodeGridResults.length > 1) {
            this.domain.currentCommodityRecordIndex = 0;
            this.setRecord(this.domain.currentCommodityCodeGridResults[this.domain.currentCommodityRecordIndex], this.Scope);
        }
    }

    lastRecord() {
        console.log("last Record");
        if (this.domain.currentCommodityCodeGridResults && this.domain.currentCommodityCodeGridResults.length > 1) {
            this.domain.currentCommodityRecordIndex = this.domain.currentCommodityCodeGridResults.length - 1;
            this.setRecord(this.domain.currentCommodityCodeGridResults[this.domain.currentCommodityRecordIndex], this.Scope);
        }
    }
}

export default IpCommodityToCommonRelationController;
