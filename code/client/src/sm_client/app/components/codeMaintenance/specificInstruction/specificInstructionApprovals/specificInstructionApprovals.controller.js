// LINT_TAG 5D39288E5C616DDF93ABE9841305B0A74C90051D11772249B76BA603F5C2CC4C
'use strict';
import $log from 'hlog';
import SpecificInstructionController from '../specificInstruction.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class SpecificInstructionApprovalsController extends SpecificInstructionController {
    constructor(specificInstructionApprovalsService, dataService, $state, specificInstructionDomain, $stateParams, $q, $scope, mdManufacturingPlanDomain, messageDialogBoxService) {
        super('specificInstructionApprovals', dataService, specificInstructionDomain, specificInstructionApprovalsService, $state, $stateParams, $q, $scope, mdManufacturingPlanDomain, messageDialogBoxService);
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.specificInstructionApprovalsService = specificInstructionApprovalsService;
        this.domain = specificInstructionDomain;
        this.vari = this.dataService.returnLanguage();
        this.$scope = $scope;
        let self = this;
        $scope.$on('SPECIFIC_INSTRUCTION_RECORD_CHANGED', function(event, arg) {
            setTimeout(()=>{
                $scope.$broadcast("APPROVAL_PARENT_RECORD_CHANGED");
            }, 0);
            self.viewOnlyCheck();
        });
        this.viewOnlyCheck();
        $scope.$on( 'OPERATION_STEP_SELECTION_CHANGED', function ( event, args ) {
            self.broadCastToRefreshSpecList();
        });
        $scope.$on( 'CURRENT_OPERATION_SWITCH_TOGGLED', function ( event, args ) {
            if (self.domain.showCurrentOperationSelected == false) {
                self.$state.go("app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructionlist");
            }
        });

        $scope.$on( 'MANUFACTURING_PLAN_RECORD_CHANGED', function ( event, args ) {
            self.domain.clearDomain();
            self.getOperationStepsOfRoutingUnderMFGPlan();
        });
    }

    viewOnlyCheck() {
        this.domain.accessType = this.userData.menuAccessMap.SFEfrmSnSpecInstruct828.accessType;
        this.screenIsViewOnly = false;
        if (this.domain.currentSelectedSpecificInstructionRecord.RStatus == "I"
        || this.domain.currentSelectedSpecificInstructionRecord.businessUnit != this.userData.businessUnit
        || this.domain.accessType == "V" || !this.domain.accessType) {
            this.screenIsViewOnly = true;
        }
    }

    refreshParentData() {
        let params = {
            "specInstSn":   this.domain.currentSelectedSpecificInstructionRecord.specInstSn,
            "planNumber":   this.domain.currentSelectedSpecificInstructionRecord.planNumber,
            "planRevision": this.domain.currentSelectedSpecificInstructionRecord.planRevision,
            "businessUnit": this.domain.currentSelectedSpecificInstructionRecord.businessUnit,
        };
        this.dataService.getSpecificInstructionBySn(params).then(result => result.data).then(data => {
            if (data.message) {
                console.log(data.message);
            } else {
                let inst = data.snSpecInstructions;
                angular.merge(this.domain.currentSelectedSpecificInstructionRecord, inst);
                this.$scope.$broadcast("APPROVAL_PARENT_RECORD_CHANGED");
            }
        });
    }
}

export default SpecificInstructionApprovalsController;
