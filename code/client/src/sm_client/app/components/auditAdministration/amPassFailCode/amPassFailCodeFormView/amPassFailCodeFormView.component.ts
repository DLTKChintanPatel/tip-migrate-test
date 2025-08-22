// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AmPassFailCodeFormViewService } from './amPassFailCodeFormView.service';
import { AmPassFailCodeDomain } from '../amPassFailCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular'; 
import { AmPassFailCodeSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amPassFailCodeSaveRequestDTO.model';
import { dateToFrmtDateDetailed } from '../../../../utils/dateUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';

@Component({
    selector: 'am-pass-fail-code-form-view',
    templateUrl: './amPassFailCodeFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule
    ]
})
export class AmPassFailCodeFormView extends BaseComponentController implements OnInit, OnDestroy {
    amPassFailCodeFormViewService: AmPassFailCodeFormViewService;
    angularDataService: AngularDataService;
    domain: AmPassFailCodeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newAmPassFailCodeRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(amPassFailCodeFormViewService: AmPassFailCodeFormViewService, angularDataService: AngularDataService,
        amPassFailCodeDomain: AmPassFailCodeDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("amPassFailCodeFormView", angularDataService, navigationService, amPassFailCodeDomain, tipSharedService);

        this.amPassFailCodeFormViewService = amPassFailCodeFormViewService;
        this.domain = amPassFailCodeDomain;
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
        if (this.record) {
            let rec = this.record;
            rec.pfCode = rec.pfCode?.toUpperCase();
            if (!rec.pfCode) {
                this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_PASSFAIL_TO_CONTINUE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    $('#passOrFailCode').focus();
                });
                result = false;
                return result;
            }
            if (!rec.pfCodeStatus) {
                let warningMessage = this.vari[0].PLEASE_ENTER_STATUS_TO_CONTINUE;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                result = false;
                return result;
            }
        }
        return result;
    }

    saveData() {
        if (this.validationCheck()) {
            let params: AmPassFailCodeSaveRequestDTO = {
                "pfCode": this.record.pfCode,
                "pfCodeDesc": this.record.pfCodeDesc,
                "pfCodeStatus": this.record.pfCodeStatus,
                "rStatus": this.domain.newRecord ? 'A' : this.record.rStatus,
                "amPfCodesPk": this.record.amPfCodesPk,
                "businessUnit": this.userData.businessUnit,
                "reactivate": false
            };
            this.amPassFailCodeFormViewService.saveAmPassFailCode(params).subscribe(data => {
                // TODO: Fix hlog usage - $log.info("saveAmPassFailCode result: ", data);
                if (data?.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].PASS_OR_FAIL_CODE);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        $('#passOrFailCode').focus();
                    });
                } else if (data?.amPfCodesRec) {
                    this.updateRecordInGrid(data.amPfCodesRec);
                    this.codeMaintenanceFormViewComponent.changeRecordTo(data.amPfCodesRec);
                    this.domain.clearFlags();
                }
            });
        }
    }

    updateRecordInGrid(amPfCodeRecord: any) {
        this.domain.setCurrentSelectedRecord(amPfCodeRecord);
        
        let originalGridData = this.domain.getOriginalGridData();
        let index = originalGridData.findIndex(item => item.amPfCodesPk == amPfCodeRecord.amPfCodesPk);
        if (index != -1) {
            originalGridData[index] = amPfCodeRecord;
        } else {
            originalGridData.push(amPfCodeRecord);
        }
        this.domain.setOriginalGridData(originalGridData);

        let currentGridResults = this.domain.getCurrentGridResults();
        index = currentGridResults.findIndex(item => item.amPfCodesPk == amPfCodeRecord.amPfCodesPk);
        if (index != -1) {
            currentGridResults[index] = amPfCodeRecord;
        } else {
            currentGridResults.push(amPfCodeRecord);
        }
        this.domain.setCurrentGridResults(currentGridResults);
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

    dateToFrmtDateDetailed(date) {
        return dateToFrmtDateDetailed(date);
    }

    recordChanged(record: any) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord())
                        || (this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit && !this.domain.isNewRecord());
    }
}
