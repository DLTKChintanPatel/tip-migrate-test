// LINT_TAG A42843AE83D9DA1C839C70B9C0C1DE31E85E5B6CD82D63C29CA755EF9B791F35
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NcTypeSetupEscalationService } from './ncTypeSetupEscalation.service';
import { NcTypeSetupService } from '../../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from '../../ncTypeSetupCommonController';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { NotificationTemplateFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component';

@Component({
	selector: 'nc-type-setup-notifications-escalation',
	templateUrl: './ncTypeSetupEscalation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        NotificationTemplateFindFormComponent
    ],    
  })
export class NcTypeSetupEscalation extends NcTypeSetupCommonController implements OnInit, OnDestroy {
    domain: NcTypeSetupDomain;
    screenIsViewOnly: boolean;
    messageDialogBoxService: MessageDialogBoxService;
    moduleType: string;
    templateFindFormDataField: string;
    @ViewChild(NotificationTemplateFindFormComponent) notificationTemplateFindForm: NotificationTemplateFindFormComponent;

    constructor(public ncTypeSetupEscalationService: NcTypeSetupEscalationService, ncTypeSetupDomain: NcTypeSetupDomain, 
        ncTypeSetupService: NcTypeSetupService, public tipSharedService: TipSharedService) {
        super("ncTypeSetupEscalation", ncTypeSetupService, ncTypeSetupDomain, tipSharedService);
        this.domain = ncTypeSetupDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.manageScreenAccess();
        this.moduleType = "NC";
        this.templateFindFormDataField = "";

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.manageScreenAccess();
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.manageScreenAccess();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            this.manageScreenAccess();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    manageScreenAccess() {
        this.screenIsViewOnly = false;
        if (this.isNcTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
        }
    }

    openNotificationTemplateFindForm(dataField) {
        this.templateFindFormDataField = dataField;
        this.notificationTemplateFindForm.showFindForm();
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.ncType[this.templateFindFormDataField] = template.description;
            this.dataModified();
        }
    }

    validateNotificationTemplate(dataField) {
        if (!this.domain.ncType[dataField]) {
            return;
        }
        let params = {
            "moduleType":   'NC',
            "businessUnit": this.userData.businessUnit
        };
        return this.ncTypeSetupEscalationService.getNotificationTemplates(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let templateList = data.notificationTemplateList ? data.notificationTemplateList : [];
                for (let item of templateList) {
                    if (this.domain.ncType[dataField] == item.description) {
                        return;
                    }
                }
                this.messageDialogBoxService.show(this.getVariMessage('INVALID_NOTIFICATION_TEMPLATE'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.doFocus(dataField);
                });
            }
        });
    }

    cleanup ( eventType, transitionInfo ) {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState);
                if ( this.domain.saveDataDisable == false && this.checkGoingIsTotallyNewState(transitionInfo)) {
                    this.messageDialogBoxService.show('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK);
                    doLogout = false;
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                // TODO: Fix hlog usage - $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
