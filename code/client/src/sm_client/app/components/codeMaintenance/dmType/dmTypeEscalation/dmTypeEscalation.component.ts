// LINT_TAG D54DAD13BDD95254E66F565780FBDA0B0CED4D113188026CAC642FC272A25E63
'use strict';
import $log from 'hlog';
import dmTypeController from '../dmType.controller';
import { openNotificationTemplateFindForm } from "../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller";
import { DmTypeCommonController } from '../dmTypeCommon.controller';
import { DmTypeEscalationService } from './dmTypeEscalation.service';
import { OnInit, OnDestroy, ViewChild, Component } from '@angular/core';
import angular from 'angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmTypeDomain } from '../dmType.domain';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from '../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';

@Component({
	selector: 'dm-type-escalation',
    templateUrl: './dmTypeEscalation.html'
  })
export class DmTypeEscalation extends DmTypeCommonController implements OnInit, OnDestroy {
    screenIsViewOnly: boolean;
    isScreenReadOnlyGrid: boolean;
    gridCanEdit: boolean;
    templateFindFormDataField: string;
    notificationTemplateFindForm = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    @ViewChild(NotificationTemplateFindFormComponent) set causeCorrectiveFindFormInit(element: NotificationTemplateFindFormComponent) {
        this.notificationTemplateFindForm.componentSetter(element);
    }

    constructor(domain: DmTypeDomain, public tipSharedService: TipSharedService, private dmTypeEscalationService: DmTypeEscalationService) {
        super("dmTypeEscalation", domain, tipSharedService);
        
    }
    ngOnInit(): void {
        super.onInit();
        this.manageScreenAccess();
        this.domain.validNotificationTemplate = true;

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.dataService.returnLanguage();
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

    manageScreenAccess(): void {
        this.screenIsViewOnly = this.domain.screenIsViewOnly;
        this.gridCanEdit = !this.isScreenReadOnlyGrid;
        if (this.userData.businessUnit != this.domain.dmType.businessUnit) {
            this.screenIsViewOnly = true;
            this.gridCanEdit = !this.screenIsViewOnly;
        }
    }

    openNotificationTemplateFindForm(dataField?: string): void {
        this.templateFindFormDataField = dataField;
		this.notificationTemplateFindForm.loadComponent().then(element => {
			element.showFindForm();
		})
    }

    notificationTemplateGridClickOK(template: NotificationTemplateFindFormEvent): void {
        if (template) {
            this.domain.dmType.dmTypeExtHist[this.templateFindFormDataField] = template.description;
            this.dataModified();
            this.validateNotificationTemplate(this.templateFindFormDataField);
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                $log.info( "goingtostate=", transitionInfo.goingToState );
                if (this.domain.saveDataDisable == false && this.checkGoingIsTotallyNewState(transitionInfo)) {
                    this.showWarningMessage("SAVE_DATA_WARNING");
                    return false;
                }
            }
            break;
        }
        return true;
    }
}
