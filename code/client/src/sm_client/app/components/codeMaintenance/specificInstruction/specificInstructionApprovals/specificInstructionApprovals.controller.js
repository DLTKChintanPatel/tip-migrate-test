// LINT_TAG 10801E08A2999EE44DF8AFFDE6C97DCE235F9BE4090D6C2CE5E1E114C881CF7C
'use strict';
import $log from 'hlog';
import SpecificInstructionController from '../specificInstruction.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import lodash from 'lodash';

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
        || this.domain.accessType == "V" || !this.domain.accessType || !this.canEditSpecInst()) {
            this.screenIsViewOnly = true;
        }
    }

    setPlanApprovalType(specInst) {
        if (specInst && this.isFromMfgPlan) {
            specInst.planningApprovalType = lodash.get(this, "mdManufacturingPlanDomain.currentSelectedRecord.planningApprovalType", null);
        }
    }

    refreshSpecInstData(newSnSpecInst) {
        this.setPlanApprovalType(newSnSpecInst);
        angular.merge(this.domain.currentSelectedSpecificInstructionRecord, newSnSpecInst);
        this.domain.originalSpecificInstructionData = newSnSpecInst;
        if (this.domain.specificInstructionGridData && newSnSpecInst) {
            this.domain.specificInstructionGridData.forEach(instruction => {
                if (instruction && instruction.specInstSn == newSnSpecInst.specInstSn && instruction.businessUnit == newSnSpecInst.businessUnit) {
                    lodash.merge(instruction, newSnSpecInst);
                }
            });
        }
        this.$scope.$broadcast("APPROVAL_PARENT_RECORD_CHANGED");
    }
}

export default SpecificInstructionApprovalsController;
