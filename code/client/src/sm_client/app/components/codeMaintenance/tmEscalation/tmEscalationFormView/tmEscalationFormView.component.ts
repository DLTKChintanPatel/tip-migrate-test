// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TmEscalationFormViewService } from './tmEscalationFormView.service';
import { TmEscalationDomain } from '../tmEscalation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { isNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GSkillsToEmp } from 'src/sm_client/app/common/dataservice/domain/gSkillsToEmp.model';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import {  dateToFrmtDate, dateToFrmtDateYyyyMmDd } from 'src/sm_client/app/utils/dateUtils';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';
import { TipLoginIdFindFormModule } from 'src/sm_client/app/components/tipBasicComponents/tip-login-id-find-form/tip-login-id-find-form.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
    selector: 'tm-escalation-form-view',
    templateUrl: './tmEscalationFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule,
        TipLoginIdFindFormModule,
        TipDateFieldModule
    ]
})
export class TmEscalationFormView extends BaseComponentController implements OnInit, OnDestroy {
    tmEscalationFormViewService: TmEscalationFormViewService;
    angularDataService: AngularDataService;
    domain: TmEscalationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newTmEscalationRecord: any;
    record: GSkillsToEmp;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;

    constructor(tmEscalationFormViewService: TmEscalationFormViewService, angularDataService: AngularDataService,
        tmEscalationDomain: TmEscalationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("tmEscalationFormView", angularDataService, navigationService, tmEscalationDomain, tipSharedService);

        this.tmEscalationFormViewService = tmEscalationFormViewService;
        this.domain = tmEscalationDomain;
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

    saveData() {
       
        this.record.nextEscDate = dateToFrmtDate(this.record.nextEscDateObject);

        let params = {
            "escalation": {
                ...this.record
            },
            "businessUnit": this.userData.businessUnit
        };

        this.tmEscalationFormViewService.updateTmEscalation(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.record.nextEscDateObject = this.record.nextEscDate ? dateToFrmtDateYyyyMmDd(this.record.nextEscDate) : null;
                this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
                this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
                this.domain.clearFlags();
            }
        });
    }

    filterBy(record?: GSkillsToEmp, item?: GSkillsToEmp) {
        return item.gskillsToEmpPk == record.gskillsToEmpPk;
    }

    loginIdFindFormGridClickOK(rows) {
        this.record.lastEscLoginid = rows[0].loginId;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    openLoginIdFindForm() {
       this.loginIdFindFormComponent.showFindForm();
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
        this.readOnly = this.domain.isViewOnly() || objectIsEmpty(this.record) || isNullOrEmpty(this.record.skillLevel);
    }

    isStatusInactive() {
        if (this.domain && this.domain.getCurrentSelectedRecord()) {
            return this.domain.getCurrentSelectedRecord()["rstatus"] == "I";
        }
        return false;
    }
}
