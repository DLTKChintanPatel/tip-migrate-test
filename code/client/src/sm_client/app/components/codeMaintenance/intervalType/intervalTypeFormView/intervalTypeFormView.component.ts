import { Component, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { IntervalTypeFormViewService } from './intervalTypeFormView.service';
import { IntervalTypeDomain } from '../intervalType.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../baseComponent.controller';
import { isNullOrUndefined, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';
@Component({
    selector: 'interval-type-form-view',
    templateUrl: './intervalTypeFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceFormViewComponent,
    FormsModule,
    CommonModule,
    CapitalizeDirective,
    TipTrueFalseValueDirective
  ]
})
export class IntervalTypeFormView extends BaseComponentController {
    intervalTypeFormViewService: IntervalTypeFormViewService;
    angularDataService: AngularDataService;
    domain: IntervalTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newIntervalTypeRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(intervalTypeFormViewService: IntervalTypeFormViewService, angularDataService: AngularDataService,
        intervalTypeDomain: IntervalTypeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("intervalTypeFormView", angularDataService, navigationService, intervalTypeDomain, tipSharedService, router);

        this.intervalTypeFormViewService = intervalTypeFormViewService;
        this.domain = intervalTypeDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
    }

    validationCheck() {
        if (!this.record.intervalType || !this.record.intervalType.trim()) {
            this.messageDialogBoxService.show(this.vari[0].ENTER_INT_TYPE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#intervalType').focus();
            });
            return false;
        } 
        return true;
    }

    saveData() {
        if (!this.validationCheck()) {
            return;
        }
        let params = {
            "isNew":                    this.domain.newRecord,
            "businessUnit":             this.userData.businessUnit,
            "intervalType":             this.record.intervalType,
            "intervalDesc":             this.record.intervalDesc,
            "rstatus":                   "A",
            "alwInterQtyCheckInUpdate": this.record.alwInterQtyCheckInUpdate,
            "alwInterQtyPmUpdate":      this.record.alwInterQtyPmUpdate

        };

        this.intervalTypeFormViewService.saveUpdateIntervalType(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].INTERVAL_TYPE);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data) {
                this.codeMaintenanceFormViewComponent.updateRecordInGrid(data, this.filterBy.bind(this));
                this.codeMaintenanceFormViewComponent.changeRecordTo(data);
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
         return item.intervalType == record.intervalType;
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
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord())|| 
        record.status == 'I' || (!isNullOrUndefined(record.businessUnit) && record.businessUnit != this.userData.businessUnit);
    }
}
