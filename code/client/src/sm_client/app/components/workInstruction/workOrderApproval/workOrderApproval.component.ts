import { WorkInstructionCommonController } from '../workInstructionCommon.controller';
import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { Router } from '@angular/router';
import * as lodash from 'lodash';
import { WorkInstructionDomain } from "../workInstruction.domain";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { workInstructionService } from "../workInstruction.service";
import { NotificationService } from "../../../common/notification/notification.service";
import { showModal } from '../../../utils/htmlComponentUtils';
import { map } from 'rxjs/operators';
import { GenericApprovalComponent } from 'src/sm_client/app/components/common/genericApproval/genericApproval.component';

@Component({
    selector: 'work-order-approval',
    templateUrl: './workOrderApproval.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        GenericApprovalComponent
    ]
})
export class WorkOrderApprovalComponent extends WorkInstructionCommonController  {


    gridIsViewOnly = signal<boolean>(true);
    thisContext = signal<any>(this);
    constructor(public workInstructionService: workInstructionService, public domain: WorkInstructionDomain, tipSharedService: TipSharedService, public notificationService: NotificationService, protected router: Router) {
        super('workOrderApproval', domain, tipSharedService, workInstructionService, notificationService, router);
        if (!this.lang()) {
            this.initLanguage();
        }

        this.gridIsViewOnly.set(true);

        if (this.domain.accessType() == 'E') {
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
            this.domain.workInstructions.update(wi => {
                const newSelectedWo = lodash.merge({}, wi.selectedWo, updatedWorkOrder);
                newSelectedWo.woplanningApprovalType = updatedWorkOrder.planningApprovalType;
                this.domain.auditTrailRouteRev = newSelectedWo.auditTrailRevision;
                this.domain.maxRouteRev = newSelectedWo.auditTrailRevision;
                const newWorkOrderList = [...wi.workOrderList];
                newWorkOrderList[wi.selectedWoIndex] = newSelectedWo;
                return { ...wi, selectedWo: newSelectedWo, workOrderList: newWorkOrderList };
            });
            this.setHeader();
            setTimeout(() => this.domain.dispatchEvent("APPROVAL_PARENT_RECORD_CHANGED"), 0);
        } else {
            var params = {
                "businessUnit": this.userData.businessUnit,
                "workOrder":    this.domain.workInstructions().selectedWo.workOrder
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
