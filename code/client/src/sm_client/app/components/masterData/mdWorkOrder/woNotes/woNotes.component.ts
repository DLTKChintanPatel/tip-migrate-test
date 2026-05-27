import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild, ChangeDetectionStrategy, signal, viewChild, ChangeDetectorRef } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { MdWorkOrderDomain, WorkOrderQueryResultMod } from "../mdWorkOrder.domain";
import { WONotesService } from "./woNotes.service";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import * as lodash from 'lodash';
import { WorkOrderNotesRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderNotesRequestDTO.model";
import { MdWorkOrderCommonController } from "../mdWorkOrderCommon.controller";
import { CleanUpEvents, StateTransitionInfo } from "../../../baseComponent.controller";
import { isObjectNullOrEmpty, isNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { getAdditionalDmWhereUsedData } from "src/sm_client/app/utils/tipUtils";

@Component({
    selector: 'work-order-notes',
    templateUrl: './woNotes.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttachmentBarComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class WONotesComponent extends MdWorkOrderCommonController implements OnInit, AfterViewInit, OnDestroy {

    // Signal properties (template-reactive properties)
    workOrderNotesSignal = signal<string>('');
    workOrderAttachSettingsSignal = signal<TipAttachmentSettings>({} as TipAttachmentSettings);
    changedSignal = signal<boolean>(false);
    isDataLoadingSignal = signal<boolean>(false);

    // Backward-compatible getters and setters
    get workOrderNotes(): string { return this.workOrderNotesSignal(); }
    set workOrderNotes(value: string) { this.workOrderNotesSignal.set(value); }

    get workOrderAttachSettings(): TipAttachmentSettings { return this.workOrderAttachSettingsSignal(); }
    set workOrderAttachSettings(value: TipAttachmentSettings) { this.workOrderAttachSettingsSignal.set(value); }

    get changed(): boolean { return this.changedSignal(); }
    set changed(value: boolean) { this.changedSignal.set(value); }

    get isDataLoading(): boolean { return this.isDataLoadingSignal(); }
    set isDataLoading(value: boolean) { this.isDataLoadingSignal.set(value); }

    // Non-signal properties
    tabSaved: boolean;
    workOrderData: WorkOrderQueryResultMod = {};
    dataLoading: boolean;
    prevAttachmentGrp: number;

    // Signal-based ViewChild
    workOrderAttachmentComponent = viewChild<TipAttachmentBarComponent>("workOrderAttachment");

    constructor(
        private readonly woNotesService: WONotesService,
        public readonly domain: MdWorkOrderDomain,
        readonly tipSharedService: TipSharedService,
        protected readonly router: Router,
        private readonly cdr: ChangeDetectorRef
    ) {
        super("woOpStepRel", domain, tipSharedService, router);
    }

    // Helper functions for signal updates
    updateWorkOrderNotes(value: string): void {
        this.workOrderNotesSignal.set(value);
        this.dataChanged();
    }

    updateWorkOrderAttachSettings(settings: TipAttachmentSettings): void {
        this.workOrderAttachSettingsSignal.set(settings);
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
        const attachComp = this.workOrderAttachmentComponent();
        if (attachComp) {
            this.domain.allAttachmentBarComponents = [attachComp];
        }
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
        this.workOrderAttachSettings = { ...this.workOrderAttachSettings, attachmentGrp };
        this.dataChanged();
        this.cdr.markForCheck();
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
        // Don't fetch notes if selectedListRow doesn't exist or workOrder is null/empty (new work order being created)
        if (!isObjectNullOrEmpty(this.domain.selectedListRow) && !isNullOrEmpty(this.domain.selectedListRow.workOrder)) {
            this.dataLoading = true;
            let request: WorkOrderNotesRequestDTO = {
                "workOrder":    this.domain.selectedListRow.workOrder,
                "businessUnit": this.userData.businessUnit
            };

            this.woNotesService.getWorkOrderNotes(request)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('Received: ', data);
                    if (data.message && data.messageType == 'ERROR') {
                        this.navigate(['error'], { "data": data.message });
                    } else {
                        this.workOrderNotes = data.text;
                        this.workOrderAttachSettings = { ...this.workOrderAttachSettings, attachmentGrp: data.attachmentGrp };
                        this.prevAttachmentGrp = data.attachmentGrp;
                        this.domain.setWorkOrderNotesData(data);
                        this.cdr.markForCheck();
                    }
                    setTimeout(() => {
                        this.isDataLoading = false;
                    }, 600);
                });
        } else {
            // For new work orders, initialize with empty values
            this.workOrderNotes = "";
            this.workOrderAttachSettings = { ...this.workOrderAttachSettings, attachmentGrp: 0 };
            this.prevAttachmentGrp = 0;
            this.cdr.markForCheck();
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
                        this.navigate(['error'], { "data": data.message });
                    } else {
                        this.updateDmWhereUsedList();
                        this.workOrderNotes = data.text;
                        this.workOrderAttachSettings = { ...this.workOrderAttachSettings, attachmentGrp: data.attachmentGrp };
                        this.prevAttachmentGrp = data.attachmentGrp;
                        this.domain.setWorkOrderNotesData(data);
                        this.domain.recordEdited = false;
                        this.domain.selectedListRow.attachmentGrp = data.attachmentGrp;
                        this.domain.selectedListRow.workOrderNoteMtsn = data.notesMtsn;
                        // Sync revision to prevent G_WORK_ORDERS_AUDIT001 unique constraint violation on subsequent saves (Bug-2642372)
                        if (data.workOrderRevision != null) {
                            this.domain.selectedListRow.workOrderRevision = data.workOrderRevision;
                            this.domain.currentGridResults[this.domain.currentWoRecordIndex].workOrderRevision = data.workOrderRevision;
                        }
						this.cdr.markForCheck();
                        setTimeout(() => {
                            this.isDataLoading = false;
                        }, 600);
                    }
                });
        }
    }

    updateDmWhereUsedList(): void {
        const attachComp = this.workOrderAttachmentComponent();
        if (attachComp) {
            const settings = attachComp.settings();
            this.workOrderAttachSettings = {
                ...settings,
                prevAttachGrp: this.prevAttachmentGrp,
                attachmentGrp: this.workOrderAttachSettings.attachmentGrp,
                whereUsedModule: "WO",
                additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.domain.selectedListRow.partNumber,
                    null, "WO Notes", this.domain.selectedListRow.workOrder)
            };

            // Use new method with settings directly (avoids timing issues)
            TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
                [this.workOrderAttachSettings],
                attachComp.attachmentService,
                attachComp.lang()
            );
        }
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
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
