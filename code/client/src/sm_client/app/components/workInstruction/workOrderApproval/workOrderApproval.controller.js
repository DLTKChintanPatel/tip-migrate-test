
// LINT_TAG 7B78E7D085DAE8F753E19D010D1F514285E032FF3FFCFBEF4E0F8990DFCD4E2D
'use strict';
import WorkInstructionController from '../workInstruction.controller';
import lodash from 'lodash';

class WorkOrderApprovalController extends WorkInstructionController {
    constructor(dataService, workinstructiondomain, workInstructionStepRelationservice, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService) {
        super(dataService, workinstructiondomain, workInstructionStepRelationservice, $state, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService);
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

    refreshWorkOrder(updatedWorkOrder, updatedWorkOrderList) {
        if (updatedWorkOrder) {
            lodash.merge(this.domain.workInstructions.selectedWo, updatedWorkOrder);
            this.domain.workInstructions.selectedWo.woplanningApprovalType = updatedWorkOrder.planningApprovalType;
            this.domain.workInstructions.workOrderList[this.domain.workInstructions.selectedWoIndex] = this.domain.workInstructions.selectedWo;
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
        if (updatedWorkOrderList) {
            this.handleUpdatedWorkOrders(updatedWorkOrderList);
        }
    }
}

export default WorkOrderApprovalController;
