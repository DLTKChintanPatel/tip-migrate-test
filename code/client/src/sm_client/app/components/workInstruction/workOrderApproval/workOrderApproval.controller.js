// LINT_TAG CEC24D5165FBEFBB832BEEF02FA148BFEB8B189D210D3799AB4B6C2C5ED193A0
'use strict';
import WorkInstructionController from '../workInstruction.controller';

class WorkOrderApprovalController extends WorkInstructionController {
    constructor(dataService, workinstructiondomain, workInstructionStepRelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(dataService, workinstructiondomain, workInstructionStepRelationservice, $state, $stateParams, $q, $scope, $timeout);
        const self = this;
        this.domain = workinstructiondomain;
        this.Scope = $scope.vm;

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        this.gridIsViewOnly = true;
        
        if(this.domain.accessType == 'E') {
            this.gridIsViewOnly = false;
        }

        $scope.$on('tip:logout', () => {
            $log.info('tip:logout');
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup('tip:logout');
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

    }

    refreshWorkOrder(updatedWorkOrder) {
        this.domain.workInstructions.selectedWo = updatedWorkOrder;
        this.domain.workInstructions.workOrderList[this.domain.workInstructions.selectedWoIndex] = updatedWorkOrder;
    }
}

export default WorkOrderApprovalController;
