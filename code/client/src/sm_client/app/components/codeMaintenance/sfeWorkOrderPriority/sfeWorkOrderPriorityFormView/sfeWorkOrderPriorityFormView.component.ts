import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SfeWorkOrderPriorityFormViewService } from './sfeWorkOrderPriorityFormView.service';
import { SfeWorkOrderPriorityDomain } from '../sfeWorkOrderPriority.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { SfeWorkOrderPriority } from 'src/sm_client/app/common/dataservice/domain/sfeWorkOrderPriority.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';
@Component({
    selector: 'sfe-work-order-priority-form-view',
    templateUrl: './sfeWorkOrderPriorityFormView.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        FormsModule,
        CapitalizeDirective,
        ValidateNumber
    ]
})
export class SfeWorkOrderPriorityFormView extends BaseComponentController implements OnInit, OnDestroy {
    sfeWorkOrderPriorityFormViewService: SfeWorkOrderPriorityFormViewService;
    angularDataService: AngularDataService;
    domain: SfeWorkOrderPriorityDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newSfeWorkOrderPriorityRecord: any;
    record: SfeWorkOrderPriority;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(sfeWorkOrderPriorityFormViewService: SfeWorkOrderPriorityFormViewService, angularDataService: AngularDataService,
        sfeWorkOrderPriorityDomain: SfeWorkOrderPriorityDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("sfeWorkOrderPriorityFormView", angularDataService, navigationService, sfeWorkOrderPriorityDomain, tipSharedService, router);

        this.sfeWorkOrderPriorityFormViewService = sfeWorkOrderPriorityFormViewService;
        this.domain = sfeWorkOrderPriorityDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck() {
        if (!this.record.priority) {
            let warningMessage = this.vari[0].ENTER_PRIORITY;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        if (!this.record.prioritySequence || this.record.prioritySequence == 0) {
            let warningMessage = this.vari[0].ENTER_PRIORITY_SEQ;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params = {
            "sfeWorkOrderPriority": {
                ...this.record,
                "rstatus": this.domain.newRecord ? 'A' : this.record.rstatus
            },
            "newRecord": this.domain.newRecord
        };

        this.sfeWorkOrderPriorityFormViewService.saveOrUpdateSfeWorkOrderPriority(params).subscribe(data => {
            if (data.message) {
                let message = this.getVariMessage(data.message);
                // DUPLICATE_RECORD_IN_OTHER_BU
                message = message.replace("%1%", this.vari[0].SFE_WORK_ORDER_PRIORITY);
                this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
            } else if (data.sfeWorkOrderPriority) {
                this.record = data.sfeWorkOrderPriority;
                this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
                this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
                this.domain.clearFlags();
            }
        });
    }

    filterBy(record: SfeWorkOrderPriority, item: SfeWorkOrderPriority) {
         return item.priority == record.priority;
    }

    cleanup(eventType, transitionInfo?) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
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

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()) || record.businessUnit != this.userData.businessUnit || record.rstatus == 'I';
    }
}
