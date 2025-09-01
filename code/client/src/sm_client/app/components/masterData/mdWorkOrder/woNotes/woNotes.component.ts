import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { MdWorkOrderDomain, WorkOrderQueryResultMod } from "../mdWorkOrder.domain";
// TODO: Fix hlog import - import $log from "hlog";
import { WONotesService } from "./woNotes.service";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import * as lodash from 'lodash';
import { WorkOrderNotesRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderNotesRequestDTO.model";
import { MdWorkOrderCommonController } from "../mdWorkOrderCommon.controller";
import { CleanUpEvents, StateTransitionInfo } from "../../../baseComponent.controller";
import { isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";

@Component({
    selector: 'work-order-notes',
    templateUrl: './woNotes.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttachmentBarComponent
    ],})
export class WONotesComponent extends MdWorkOrderCommonController implements OnInit, AfterViewInit, OnDestroy {

    changed: boolean;
    isDataLoading: boolean;
    workOrderAttachSettings: TipAttachmentSettings;
    tabSaved: boolean;
    workOrderData: WorkOrderQueryResultMod = {};
    dataLoading: boolean;
    workOrderNotes: string;
    prevAttachmentGrp: number;

    @ViewChild("workOrderAttachment") workOrderAttachmentComponent: TipAttachmentBarComponent;
 
   constructor(private woNotesService: WONotesService, public domain: MdWorkOrderDomain, tipSharedService: TipSharedService, private router: Router) {
        super("woOpStepRel", domain, tipSharedService);

    }

    ngOnInit(): void {

        super.onInit();
        this.onConstructor();

        this.subscribeToEventQueueService(this.domain, 'WORK_ORDER_SAVE', () => {
            this.saveWorkOrderNotesData();
        });

        this.subscribeToEventQueueService(this.domain, 'WORK_ORDER_CHANGED', () => {
            this.loadNotes();
        });

        this.subscribeToEventQueueService(this.domain, 'WO_RECORD_CHANGED', () => {
            this.loadNotes();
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

        this.loadNotes();
    }

    loadNotes() {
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
            return {};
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
        if (!isObjectNullOrEmpty(this.domain.selectedListRow)) {
            this.dataLoading = true;
            let request: WorkOrderNotesRequestDTO = {
                "workOrder":    this.domain.selectedListRow.workOrder,
                "businessUnit": this.userData.businessUnit
            };

            this.woNotesService.getWorkOrderNotes(request)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        this.router.navigate(['error'], { queryParams: { "data": data.message } });
                    } else {
                        this.workOrderNotes = data.text;
                        this.workOrderAttachSettings.attachmentGrp = data.attachmentGrp;
                        this.prevAttachmentGrp = data.attachmentGrp;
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
                    // TODO: Fix hlog usage - $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        this.router.navigate(['error'], { queryParams: { "data": data.message } });
                    } else {
                        this.updateDmWhereUsedList();
                        this.workOrderNotes = data.text;
                        this.workOrderAttachSettings.attachmentGrp = data.attachmentGrp;
                        this.prevAttachmentGrp = data.attachmentGrp;
                        this.domain.setWorkOrderNotesData(data);
                        this.domain.recordEdited = false;
                        this.domain.selectedListRow.attachmentGrp = data.attachmentGrp;
                        this.domain.selectedListRow.workOrderNoteMtsn = data.notesMtsn;
                        setTimeout(() => {
                            this.isDataLoading = false;
                        }, 600);
                    }
                });
        }
    }

    updateDmWhereUsedList(): void {
        this.workOrderAttachmentComponent.settings.prevAttachGrp = this.prevAttachmentGrp;
        this.workOrderAttachmentComponent.settings.attachmentGrp = this.workOrderAttachSettings.attachmentGrp;
        this.workOrderAttachmentComponent.settings.whereUsedModule = "WO";
        this.workOrderAttachmentComponent.settings.additionalDmWhereUsedData = getAdditionalDmWhereUsedData(null, this.domain.selectedListRow.partNumber,
            null, "WO Notes", this.domain.selectedListRow.workOrder);
        TipAttachmentBarComponent.updateDmWhereUsedList([this.workOrderAttachmentComponent]);
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

}// Missing CommonModule export
