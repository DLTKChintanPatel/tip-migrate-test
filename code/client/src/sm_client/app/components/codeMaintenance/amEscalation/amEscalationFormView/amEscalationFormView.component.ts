// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AmEscalationFormViewService } from './amEscalationFormView.service';
import { AmEscalationDomain } from '../amEscalation.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
// TODO: Fix hlog import - import $log from "hlog";
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import * as lodash from 'lodash';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { AmEscalationDTO } from 'src/sm_client/app/common/dataservice/dto/amEscalationDTO.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GenericCodeMaintenanceComponent } from '../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipCodeMaintenanceModule } from '../../tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceFormViewModule } from '../../tipCodeMaintenanceFormView/tipCodeMaintenanceFormView.module';
import { TipLoginIdFindFormModule } from 'src/sm_client/app/components/tipBasicComponents/tip-login-id-find-form/tip-login-id-find-form.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
    selector: 'am-escalation-form-view',
    templateUrl: './amEscalationFormView.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceFormViewComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceFormViewModule,
        TipLoginIdFindFormModule,
        TipDateFieldModule
    ]
})
export class AmEscalationFormView extends BaseComponentController implements OnInit, OnDestroy {
    amEscalationFormViewService: AmEscalationFormViewService;
    angularDataService: AngularDataService;
    domain: AmEscalationDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newAmEscalationRecord: any;
    record: AmEscalationDTO;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;

    constructor(amEscalationFormViewService: AmEscalationFormViewService, angularDataService: AngularDataService,
        amEscalationDomain: AmEscalationDomain, messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("amEscalationFormView", angularDataService, navigationService, amEscalationDomain, tipSharedService);

        this.amEscalationFormViewService = amEscalationFormViewService;
        this.domain = amEscalationDomain;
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
        let result = false;
        if (this.record) {
            let rec = this.record;
            if (rec.businessUnit && rec.amRecordPk && rec.amsn && rec.auditType && rec.businessUnit == this.userData.businessUnit) {
                result = true;
            }
        }
        return result;
    }

    saveData() {
        if (this.validationCheck()) {
            let params = lodash.cloneDeep(this.record);
            if(this.record.lastEscLoginid) {
                params.lastEscLoginid = this.record.lastEscLoginid.toLowerCase();
            }
            this.amEscalationFormViewService.updateEscalation(params).subscribe(data => {
                // TODO: Fix hlog usage - $log.info("updateEscalation result: ", data);
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if(data.success) {
                        this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
                        this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
                        this.domain.clearFlags();
                    } else {
                        let warningMessage = this.vari[0].UNABLE_TO_SAVE;
                        this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                        this.domain.clearFlags();
                        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.CANCEL_CHANGES);
                    }
                }
            });
        }
      
    }

    filterBy(record: AmEscalationDTO, item: AmEscalationDTO) {
         return item.amsn == record.amsn;
    }

    openLoginFindForm() {
      this.loginIdFindFormComponent.showFindForm();
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent) {

        this.record.lastEscLoginid = rows[0].loginId;
        this.codeMaintenanceFormViewComponent.valueChanged();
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

    recordChanged(record: AmEscalationDTO) {
        this.record = record;
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }
}
