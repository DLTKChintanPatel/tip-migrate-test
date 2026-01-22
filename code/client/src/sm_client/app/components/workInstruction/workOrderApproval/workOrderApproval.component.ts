
'use strict';
import { WorkInstructionCommonController } from '../workInstructionCommon.controller';
import { Component, signal, computed, effect, viewChild, WritableSignal, ChangeDetectionStrategy } from "@angular/core";
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { WorkInstructionDomain } from "../workInstruction.domain";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { showModal } from '../../../utils/htmlComponentUtils';
import { map } from 'rxjs/operators';
import { GenericApprovalComponent } from 'src/sm_client/app/components/common/genericApproval/genericApproval.component';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'work-order-approval',
    templateUrl: './workOrderApproval.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GenericApprovalComponent
    ]
})
export class WorkOrderApprovalComponent extends WorkInstructionCommonController  {

    // Phase 2: Property to Signal Conversion
    gridIsViewOnly = signal<boolean>(true);
    thisContext = signal<any>(this);

    constructor(public domain: WorkInstructionDomain, tipSharedService: TipSharedService, protected router: Router) {
        super('workOrderApproval', domain, tipSharedService, router);

        this.gridIsViewOnly.set(true);

        if (this.domain.accessType == 'E') {
            this.gridIsViewOnly.set(false);
        }
        this.thisContext.set(this);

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
