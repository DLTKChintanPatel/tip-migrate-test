// LINT_TAG 83FC92C9241EE574613BC1225848EDF7BB1DE1CF16D98FF38F64D21DD1215046
'use strict';
import WorkInstructionController from '../workInstruction.controller';

class WorkOrderApprovalController extends WorkInstructionController {
    constructor(dataService, workinstructiondomain, workInstructionStepRelationservice, $state, $stateParams, $q, $scope, $timeout) {
        super(dataService, workinstructiondomain, workInstructionStepRelationservice, $state, $stateParams, $q, $scope, $timeout);
        const self = this;
        this.domain = workinstructiondomain;
        this.Scope = $scope.vm;
        this.$scope = $scope;

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        this.gridIsViewOnly = true;

        if (this.domain.accessType == 'E') {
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
        if (updatedWorkOrder) {
            this.domain.workInstructions.selectedWo = updatedWorkOrder;
            this.domain.workInstructions.workOrderList[this.domain.workInstructions.selectedWoIndex] = updatedWorkOrder;
            this.setHeader();
            this.$scope.$broadcast("APPROVAL_PARENT_RECORD_CHANGED");
        } else {
            var params = {
                "businessUnit": this.userData.businessUnit,
                "workOrder":    this.domain.workInstructions.selectedWo.workOrder
            };

            this.dataService.getWOQueryResult( params ).then( data => {
                if ( data.data.message ) {
                    this.warningMessage = this.getVariMessage( data.data.message );
                    angular.element( '#generalWorkInstructionQueryWarningModal' ).modal( 'show' );
                } else {
                    if (data.data.workOrderQueryResult && data.data.workOrderQueryResult.length > 0) {
                        this.refreshWorkOrder(data.data.workOrderQueryResult[0]);
                    }
                }
            } );
        }
    }
}

export default WorkOrderApprovalController;
