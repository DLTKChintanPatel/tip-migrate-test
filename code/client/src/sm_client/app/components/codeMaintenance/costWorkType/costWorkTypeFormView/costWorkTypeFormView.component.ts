// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CostWorkTypeFormViewService } from './costWorkTypeFormView.service';
import { CostWorkTypeDomain } from '../costWorkType.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'cost-work-type-form-view',
    templateUrl: './costWorkTypeFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class CostWorkTypeFormView extends BaseComponentController implements OnInit, OnDestroy {
    costWorkTypeFormViewService: CostWorkTypeFormViewService;
    angularDataService: AngularDataService;
    domain: CostWorkTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newCostWorkTypeRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(costWorkTypeFormViewService: CostWorkTypeFormViewService, angularDataService: AngularDataService,
        costWorkTypeDomain: CostWorkTypeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService,  tipSharedService: TipSharedService) {
        super("costWorkTypeFormView", angularDataService, navigationService, costWorkTypeDomain, tipSharedService)

        this.costWorkTypeFormViewService = costWorkTypeFormViewService;
        this.domain = costWorkTypeDomain;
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
        let validate = true;
        if (!this.record.costWorkType) {
            let warningMessage = this.vari[0].PLEASE_ENTER_A_CRITERIA_STATUS_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_MACHINE_CODE_BEFORE_CONTINUING : 'PLEASE_ENTER_A_CRITERIA_STATUS_BEFORE_CONTINUING';
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            validate = false;
        }
        return validate;
    }

    saveData() {
        if (!this.validationCheck()) {
            return;
        }
        let params = {
            "costWorkType": {
                ...this.record,
                "rstatus": this.domain.newRecord ? 'A' : this.record.rstatus,
                "businessUnit": this.userData.businessUnit,
            },
            "businessUnit": this.userData.businessUnit,
            "isNew":        this.domain.newRecord
        };

        this.costWorkTypeFormViewService.updateSaveCostWorkType(params).subscribe(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].COST_WORK_TYPE);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.costWorkType) {
                this.codeMaintenanceFormViewComponent.updateRecordInGrid(data.costWorkType, this.filterBy.bind(this));
                this.codeMaintenanceFormViewComponent.changeRecordTo(data.costWorkType);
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
         return item.costWorkType == record.costWorkType;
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
        this.readOnly = this.isFieldReadOnly(record);
    }

    isFieldReadOnly(record: any) {
        return this.domain.isViewOnly() ||
            (!this.domain.isNewRecord() &&
                (objectIsEmpty(record) ||
                    record.rstatus != 'A' ||
                    record.businessUnit != this.userData.businessUnit
                )
            );
    }
}
