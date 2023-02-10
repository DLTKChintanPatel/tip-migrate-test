import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { MdWorkOrderDomain } from "../mdWorkOrder.domain";
import $log from 'hlog';
import BaseComponentController from "../../../baseComponent.controller";
import { WONotesService } from "./woNotes.service";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import lodash from "lodash";
import { WorkOrderNotesRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderNotesRequestDTO.model";



@Component({
    selector: 'work-order-notes',
    templateUrl: './woNotes.html'
})
export class WONotesComponent extends BaseComponentController implements OnInit, AfterViewInit, OnDestroy {
    

    changed: boolean;
    isDataLoading: boolean;
    workOrderAttachSettings: TipAttachmentSettings;
    tabSaved: boolean;
    workOrderData: any;
    dataLoading: boolean;
    workOrderNotes: string;


    @ViewChild("workOrderAttachment") workOrderAttachmentComponent: TipAttachmentBarComponent;
 
   constructor(private woNotesService: WONotesService, public domain: MdWorkOrderDomain, tipSharedService: TipSharedService) {
        super('woNotes', tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
    }

    ngOnInit(): void {

        super.onInit();
        this.onConstructor();

        this.subscribeToEventQueueService(this.domain, 'WORK_ORDER_SAVE', () => {
            this.saveWorkOrderNotesData();
        });


        this.subscribeToEventQueueService(this.domain, 'WORK_ORDER_CHANGED', () => {
            this.activate();
        });

        this.subscribeToEventQueueService(this.domain, 'WO_RECORD_CHANGED', () => {
            this.activate();
        });
    }

    ngAfterViewInit(): void {
        this.domain.allAttachmentBarComponents = [ this.workOrderAttachmentComponent ];
    }

    ngOnDestroy(): void { 
        super.onDestroy();
    }

    onConstructor(): void {
      
        this.changed = false;
        this.workOrderNotes = "";
        this.isDataLoading = false;


        this.workOrderAttachSettings = {
            "isViewOnly":          this.isScreenReadOnly(),
            "moduleType":          "G",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        
        this.setupAttachBars( this.workOrderAttachSettings );

        this.activate();
    }


    activate() {
        super.activate();
        this.tabSaved = true;
        this.getWorkOrderNotes();
    }

    dataChanged() {
        if (!this.isDataLoading) {
            this.domain.recordEdited = true;
        }
    }

    saveAttachments (attachmentGrp: number) {
        this.workOrderAttachSettings.attachmentGrp = attachmentGrp;
        this.dataChanged();
    }

    getCurrentSelectedWorkOrder() {
        if (lodash.size(this.domain.currentGridResults) > 0) {
            return this.domain.currentGridResults[this.domain.currentWoRecordIndex];
        } else {
            return null;
        }
    }

    checkIfWorkOrderIsNotApproved() {
        this.workOrderData = this.getCurrentSelectedWorkOrder();
        if (this.workOrderData.changeEventNum > 0 && this.workOrderData.planApprovalStatus != 'APPROVED') {
            return true;
        }
        return false;
    }

    isScreenReadOnly() {
        return this.domain.screenIsViewOnly == true || !this.domain.active
            || (this.domain.selectedListRow && this.domain.selectedListRow.businessUnit != this.userData.businessUnit)
            || this.checkWorkOrderCancelled(this.domain.selectedListRow)
            || this.checkIfWorkOrderIsNotApproved();
    }

    getWorkOrderNotes() {
        if (this.domain.selectedListRow) {
            this.dataLoading = true;
            let request: WorkOrderNotesRequestDTO = {
                "workOrder":    this.domain.selectedListRow.workOrder,
                "businessUnit": this.userData.businessUnit
            };

            this.woNotesService.getWorkOrderNotes(request)
                .subscribe(data => {
                    $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        this.tipSharedService.uiRouter.stateService.go('error', { "data": data.message });
                    } else {
                        this.workOrderNotes = data.text;
                        this.workOrderAttachSettings.attachmentGrp = data.attachmentGrp;
                        this.domain.setWorkOrderNotesData(data);
                    }
                    setTimeout(() => {
                        this.isDataLoading = false;
                    }, 600);
                });
        }
    }

    saveWorkOrderNotesData() {
        if (this.domain.recordEdited) {
            this.isDataLoading = true;
            let request: WorkOrderNotesRequestDTO = {
                "workOrder":     this.domain.selectedListRow.workOrder,
                "businessUnit":  this.userData.businessUnit,
                "text":          this.workOrderNotes,
                "attachmentGrp": this.workOrderAttachSettings.attachmentGrp
            };

            this.woNotesService.updateWorkOrderNotes(request)
                .subscribe(data => {
                    $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        this.tipSharedService.uiRouter.stateService.go('error', { "data": data.message });
                    } else {
                        this.workOrderNotes = data.text;
                        this.workOrderAttachSettings.attachmentGrp = data.attachmentGrp;
                        this.domain.setWorkOrderNotesData(data);
                        this.domain.recordEdited = false;
                        setTimeout(() => {
                            this.isDataLoading = false;
                        }, 600);
                    }
                });
        }
    }

    
}