// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ChangeClassificationFormViewService } from './changeClassificationFormView.service';
import { ChangeClassificationDomain } from '../changeClassification.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import {ChangeClassificationUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/changeClassificationUpdateRequestDTO.model";
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'change-classification-form-view',
    templateUrl: './changeClassificationFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class ChangeClassificationFormView extends BaseComponentController implements OnInit, OnDestroy {
    changeClassificationFormViewService: ChangeClassificationFormViewService;
    angularDataService: AngularDataService;
    domain: ChangeClassificationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newChangeClassificationRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(changeClassificationFormViewService: ChangeClassificationFormViewService, angularDataService: AngularDataService,
        changeClassificationDomain: ChangeClassificationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("changeClassificationFormView", angularDataService, navigationService, changeClassificationDomain, tipSharedService);

        this.changeClassificationFormViewService = changeClassificationFormViewService;
        this.domain = changeClassificationDomain;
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
        if (!this.record.changeClassification) {
            let warningMessage = this.vari[0].ENTER_CHANGE_CLASSIFICATION;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params  : ChangeClassificationUpdateRequestDTO = {
            "isNew":                      this.domain.newRecord,
            "changeClassificationRecord": {
                ...this.record,
                "businessUnit": this.record.businessUnit ? this.record.businessUnit : this.userData.businessUnit
            },
            "businessUnit":               this.userData.businessUnit
        };

        this.changeClassificationFormViewService.saveChangeClassification(params)
            .subscribe(data => {
                if (data.message == "DUPLICATE_RECORD_IN_SAME_BU" || data.message == "DUPLICATE_RECORD_IN_OTHER_BU") {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].CHANGE_CLASSIFICATION);
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK)
                        .then(() => {
                            this.doFocus("Change_Classification");
                        });
                } else if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    let changeClassificationRecord = data.changeClassificationRecord;
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(changeClassificationRecord, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(changeClassificationRecord);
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
        return item.countryCode == record.countryCode;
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
}
