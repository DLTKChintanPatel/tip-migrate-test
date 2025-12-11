import { Component, OnDestroy, OnInit, viewChild, ChangeDetectionStrategy, signal } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RepairFormViewService } from './repairFormView.service';
import { RepairDomain } from '../repair.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { Router } from '@angular/router';
@Component({
    selector: 'repair-form-view',
    templateUrl: './repairFormView.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceFormViewComponent,
        FormsModule,
        CommonModule,
        CapitalizeDirective
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class RepairFormView extends BaseComponentController implements OnInit, OnDestroy {
    newRepairRecord: any;

    recordSignal = signal<any>({});
    readOnlySignal = signal<boolean>(false);

    codeMaintenanceFormViewComponent = viewChild(GenericCodeMaintenanceFormViewComponent);

    get record() {
        return this.recordSignal();
    }
    set record(value: any) {
        this.recordSignal.set(value);
    }

    get readOnly() {
        return this.readOnlySignal();
    }
    set readOnly(value: boolean) {
        this.readOnlySignal.set(value);
    }

    constructor(readonly repairFormViewService: RepairFormViewService, readonly angularDataService: AngularDataService,
        readonly domain: RepairDomain, readonly messageDialogBoxService: MessageDialogBoxService,
        readonly navigationService: NavigationService, readonly tipSharedService: TipSharedService, readonly router: Router) {
        super("repairFormView", angularDataService, navigationService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck() {
        const record = this.recordSignal();
        if (!record.repairCode || !record.repairCode.trim()) {
            this.messageDialogBoxService.show(this.vari[0].ENTER_REPAIR_CODE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#repairCode').focus();
            });
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }

        const record = this.recordSignal();
        let params = {
            "isNew":        this.domain.newRecord,
            "repairCode":   record.repairCode,
            "repairDesc":   record.repairDesc,
            "businessUnit": this.userData.businessUnit,
            "status":       "A"
        };
        this.repairFormViewService.saveUpdateRepair(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].REPAIR_CODE);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    $('#repairCode').focus();
                });
            } else if (data) {
                const formViewComp = this.codeMaintenanceFormViewComponent();
                if (formViewComp) {
                    formViewComp.updateRecordInGrid(data, this.filterBy.bind(this));
                    formViewComp.changeRecordTo(data);
                }
                this.domain.clearFlags();
            }
        });
    }

    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
         return item.repairCode == record.repairCode;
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

    onRecordPropertyChange(property: string, value: any): void {
        this.recordSignal.update(r => {
            r[property] = value;
            return r;
        });
        const formViewComp = this.codeMaintenanceFormViewComponent();
        if (formViewComp) {
            formViewComp.valueChanged();
        }
    }

    recordChanged(record: any) {
        this.recordSignal.set(record);
        this.readOnlySignal.set(this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord()));
    }
}
