
'use strict';
import { WorkInstructionCommonController } from '../workInstructionCommon.controller';
import { Component} from "@angular/core";
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { WorkInstructionDomain } from "../workInstruction.domain";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { workInstructionService } from "../workInstruction.service";
import { NotificationService } from "../../../common/notification/notification.service";
import { showModal } from '../../../utils/htmlComponentUtils';
import { map } from 'rxjs/operators';
import { GenericApprovalComponent } from 'src/sm_client/app/components/common/genericApproval/genericApproval.component';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'work-order-approval',
    templateUrl: './workOrderApproval.html',
    standalone: true,
    imports: [
        CommonModule,
        GenericApprovalComponent
    ]
})
export class WorkOrderApprovalComponent extends WorkInstructionCommonController  {

    gridIsViewOnly: boolean;
    thisContext: any;
    
    constructor(public workInstructionService: workInstructionService, public domain: WorkInstructionDomain, tipSharedService: TipSharedService, public notificationService: NotificationService, protected router: Router) {
        super('workOrderApproval', domain, tipSharedService, workInstructionService, notificationService, router);
        if (!this.vari) {
            this.initLanguage();
        }

        this.gridIsViewOnly = true;

        if (this.domain.accessType == 'E') {
            this.gridIsViewOnly = false;
        }
        this.thisContext = this;

        this.subscribeToEventQueueService(this.domain, "WO_RECORD_CHANGED", () => {
            this.navigateWithReload(this.tipSharedService.navigationService.getCurrentState().url, {});
        });

        // $scope.$on('tip:logout', () => {
        //     $log.info('tip:logout');
        //     self.removeOrAddListeners(false);
        //     var doLogout = self.cleanup('tip:logout');
        //     if (angular.isUndefined(doLogout)) {
        //         doLogout = true;
        //     }
        //     if (doLogout) {
        //         self.logout(true);
        //     } else {
        //         self.springlogout();
        //     }
        // });
    }

    refreshWorkOrder(updatedWorkOrder, updatedWorkOrderList) {
        if (updatedWorkOrder) {
            lodash.merge(this.domain.workInstructions.selectedWo, updatedWorkOrder);
            this.domain.workInstructions.selectedWo.woplanningApprovalType = updatedWorkOrder.planningApprovalType;
            this.domain.auditTrailRouteRev = this.domain.workInstructions.selectedWo.auditTrailRevision;
            this.domain.maxRouteRev = this.domain.workInstructions.selectedWo.auditTrailRevision;
            this.domain.workInstructions.workOrderList[this.domain.workInstructions.selectedWoIndex] = this.domain.workInstructions.selectedWo;
            this.setHeader();
            this.domain.dispatchEvent("APPROVAL_PARENT_RECORD_CHANGED");
        } else {
            var params = {
                "businessUnit": this.userData.businessUnit,
                "workOrder":    this.domain.workInstructions.selectedWo.workOrder
            };

            this.angularDataService.getWOQueryResult( params ).pipe(map(response => response.body)).subscribe( data => {
                if ( data.message ) {
                    this.warningMessage = this.getVariMessage( data.message );
                    showModal( '#generalWorkInstructionQueryWarningModal' );
                } else {
                    if (data.workOrderQueryResult && data.workOrderQueryResult.length > 0) {
                        this.refreshWorkOrder(data.workOrderQueryResult[0], []);
                    }
                }
            } );
        }
        if (updatedWorkOrderList) {
            this.handleUpdatedWorkOrders(updatedWorkOrderList);
        }
    }
}
