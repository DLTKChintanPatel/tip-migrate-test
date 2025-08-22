// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { EnvironmentFormViewService } from './environmentFormView.service';
import { EnvironmentDomain } from '../environment.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { ChEnvironment } from 'src/sm_client/app/common/dataservice/domain/chEnvironment.model';
import { dateToFrmtDateDetailedWithoutAmPm } from '../../../../utils/dateUtils';
import { EnvironmentUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/environmentUpdateRequestDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'environment-form-view',
    templateUrl: './environmentFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class EnvironmentFormView extends BaseComponentController implements OnInit, OnDestroy {
    environmentFormViewService: EnvironmentFormViewService;
    angularDataService: AngularDataService;
    domain: EnvironmentDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newEnvironmentRecord: any;
    record: ChEnvironment;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(environmentFormViewService: EnvironmentFormViewService, angularDataService: AngularDataService,
        environmentDomain: EnvironmentDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("environmentFormView", angularDataService, navigationService, environmentDomain, tipSharedService)

        this.environmentFormViewService = environmentFormViewService;
        this.domain = environmentDomain;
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
        let result = true;
        if (!this.record.environment || this.record.environment == '') {
            this.warningMessage = this.vari[0].PLEASE_ENTER_A_ENVIRONMENT_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
            result = false;
        }
        return result;
    }

    getDate(date) {
        return dateToFrmtDateDetailedWithoutAmPm(date);
    }

    saveData() {
        if (this.validationCheck()) {
            let params : EnvironmentUpdateRequestDTO = {
                environment: {
                    ...this.record,
                    rstatus: this.domain.newRecord ? 'A' : this.record.rstatus
                },
                isNew:        this.domain.newRecord,
                businessUnit: this.userData.businessUnit,
            };
    
            this.environmentFormViewService.saveOrUpdateRecord(params).subscribe(data => {
                if (data?.message) {
                    let message = data.message;
                    this.warningMessage = this.getVariMessage(message);
                    this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].ENVIRONMENT_HEADER);
                    this.messageDialogBoxService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else if (data?.environment) {
                    // if (!params.isNew) {
                    //     let environment = angular.copy(data.environment);
                    //     let index = this.domain.originalGridData.findIndex(row => angular.equals(row, this.domain.currentSelectedRecord));
                    //     if (index != -1) {
                    //         this.domain.originalGridData[index] = environment;
                    //     }
                    //     if (angular.equals(this.domain.currentEnvironmentGridResults[this.domain.currentRecordIndex], this.domain.currentSelectedRecord)) {
                    //         this.domain.currentEnvironmentGridResults[this.domain.currentRecordIndex] = environment;
                    //     }
                    //     this.domain.currentSelectedRecord = environment;
                    //     this.record = data.environment;
                    // } else {
                    //     this.record = data.environment;
                    //     this.domain.originalGridData.push(this.record);
                    //     this.domain.currentEnvironmentGridResults.push(this.record);
                    //     this.domain.currentRecordIndex = this.domain.currentEnvironmentGridResults.length - 1;
                    //     this.domain.currentSelectedRecord = this.domain.currentEnvironmentGridResults[this.domain.currentRecordIndex];
                    // }
                    this.updateRecordInGrid(data.environment);
                    this.codeMaintenanceFormViewComponent.changeRecordTo(data.environment);
                    this.domain.clearFlags();
                }
            });
        }
    }

    updateRecordInGrid(environmentRecord: any) {
        this.domain.setCurrentSelectedRecord(environmentRecord);

        let originalGridData = this.domain.getOriginalGridData();
        let index = originalGridData.findIndex(item => item.chEnvironmentPk == environmentRecord.chEnvironmentPk);
        if(index != -1) {
            originalGridData[index] = environmentRecord;
        } else {
            originalGridData.push(environmentRecord);
        }
        this.domain.setOriginalGridData(originalGridData);

        let currentGridResults = this.domain.getCurrentGridResults();
        index = currentGridResults.findIndex(item => item.chEnvironmentPk == environmentRecord.chEnvironmentPk);
        if(index != -1) {
            currentGridResults[index] = environmentRecord;
        } else {
            currentGridResults.push(environmentRecord);
        }
        this.domain.setCurrentGridResults(currentGridResults);
    }

    /**
    * The method that is used to filter the record which has been just saved from the grid lists.
    * @param  record  the record which has been just saved
    * @param  item  each item in gridList
    * example for country code commented.
    */
    filterBy(record, item) {
        // return item.countryCode == record.countryCode;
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
        let isRecordBuDifferent = this.userData.businessUnit != this.domain.currentSelectedRecord?.businessUnit;
        this.readOnly = this.domain.isViewOnly() || ((isRecordBuDifferent || objectIsEmpty(record)) && !this.domain.isNewRecord());
    }
}
