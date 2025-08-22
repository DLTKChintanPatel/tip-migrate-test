// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ChangePriorityFormViewService } from './changePriorityFormView.service';
import { ChangePriorityDomain } from '../changePriority.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import {ChangePriorityUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/changePriorityUpdateRequestDTO.model";
import { dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import {TipSharedService} from "../../../../sharedTools/tipSharedService.service";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'change-priority-form-view',
    templateUrl: './changePriorityFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class ChangePriorityFormView extends BaseComponentController implements OnInit, OnDestroy {
    changePriorityFormViewService: ChangePriorityFormViewService;
    angularDataService: AngularDataService;
    domain: ChangePriorityDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newChangePriorityRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(changePriorityFormViewService: ChangePriorityFormViewService, angularDataService: AngularDataService,
        changePriorityDomain: ChangePriorityDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("changePriorityFormView", angularDataService, navigationService, changePriorityDomain, tipSharedService)

        this.changePriorityFormViewService = changePriorityFormViewService;
        this.domain = changePriorityDomain;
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
        if (!this.record.changePriority && this.record.changePriority != "") {
            let warningMessage = this.vari[0].ENTER_CHANGE_PRIORITY;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params : ChangePriorityUpdateRequestDTO = {
            "isNew":                this.domain.newRecord,
            "changePriorityRecord": this.record,
            "businessUnit":         this.userData.businessUnit
        };

        this.changePriorityFormViewService.saveChangePriority( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'saveUpdateChangePriority: ', data );
                if (data.message == "DUPLICATE_RECORD_IN_SAME_BU" || data.message == "DUPLICATE_RECORD_IN_OTHER_BU") {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].CHANGE_PRIORITY);
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(() => {
                            this.doFocus("Change_Priority");
                        });
                } else if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let changePriorityRecord = data.changePriorityRecord;
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(changePriorityRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(changePriorityRecord);
                    this.domain.clearFlags();
                }
            } );
    }

    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
        return item.changePriority == record.changePriority;
    }

    dateToFrmtDateDetailedWithoutAmPm(date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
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
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }

    isChangePriorityFieldDisabled() {
        return this.readOnly || this.domain?.currentSelectedRecord?.RStatus == 'I' || this.domain.newRecord != true;
    }

    isDescFieldDisabled() {
        return this.readOnly || this.domain?.currentSelectedRecord?.RStatus == 'I' || (!this.domain.isBuIndependent()
            && !this.domain.isNewRecord() && this.record.businessUnit != this.userData.businessUnit)
    }
}
