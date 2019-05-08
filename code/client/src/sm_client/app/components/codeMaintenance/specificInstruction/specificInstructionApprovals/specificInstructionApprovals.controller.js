// LINT_TAG A356091CBCD2BE24BCCC71550694F6E742F3D1162F9FB6C74E25C1238A2AC9D0
'use strict';
import $log from 'hlog';
import SpecificInstructionController from '../specificInstruction.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class SpecificInstructionApprovalsController extends SpecificInstructionController {
    constructor(specificInstructionApprovalsService, dataService, $state, specificInstructionDomain, $stateParams, $q, $scope) {
        super('specificInstructionApprovals', dataService, specificInstructionDomain, specificInstructionApprovalsService, $state, $stateParams, $q, $scope);
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.specificInstructionApprovalsService = specificInstructionApprovalsService;
        this.domain = specificInstructionDomain;
        this.vari = this.dataService.returnLanguage();
        $scope.$on('SPECIFIC_INSTRUCTION_RECORD_CHANGED', function(event, arg) {
            $scope.$broadcast("APPROVAL_PARENT_RECORD_CHANGED");
            this.viewOnlyCheck();
        });
        this.viewOnlyCheck();
    }

    viewOnlyCheck() {
        this.screenIsViewOnly = this.domain.accessType;
        if (this.domain.currentSelectedSpecificInstructionRecord.rstatus == "I" || this.domain.currentSelectedSpecificInstructionRecord.businessUnit != this.userData.businessUnit || this.domain.accessType == "V" || !this.domain.accessType) {
            this.screenIsViewOnly = true;
            this.domain.deleteDisable = true;
            if (this.domain.accessType) {
                this.domain.createNewDisable = true;
            }
        }
    }
}

export default SpecificInstructionApprovalsController;
