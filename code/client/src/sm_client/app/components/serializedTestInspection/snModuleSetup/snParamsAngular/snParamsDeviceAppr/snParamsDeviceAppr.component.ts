import $log from 'hlog';
import { SnParamsCommonController } from '../snParamsCommon.controller';
import { SnParamsEscalationService } from './snParamsEscalation.service';
import { OnInit, OnDestroy, ViewChild, Component } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { SnParamsDomain } from '../snParams.domain';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from '../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { SnParamsService } from '../snParams.service';

@Component({
	selector: 'sn-params-escalation',
    templateUrl: './snParamsEscalation.html'
  })
export class SnParamsEscalation extends SnParamsCommonController implements OnInit, OnDestroy {
    screenIsViewOnly: boolean;
    isScreenReadOnlyGrid: boolean;
    gridCanEdit: boolean;
    templateFindFormDataField: string;
    alreadySelectedTemplateDescription: string;
    notificationTemplateFindForm = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    @ViewChild(NotificationTemplateFindFormComponent) set causeCorrectiveFindFormInit(element: NotificationTemplateFindFormComponent) {
        this.notificationTemplateFindForm.componentSetter(element);
    }

    constructor(domain: SnParamsDomain, public tipSharedService: TipSharedService, 
        private snParamsEscalationService: SnParamsEscalationService, snParamsService: SnParamsService) {
        super("snParamsEscalation", domain, tipSharedService, snParamsService);
        
    }
    ngOnInit(): void {
        super.onInit();
        this.manageScreenAccess();
        this.domain.validNotificationTemplate = true;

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

    manageScreenAccess(): boolean {
        this.screenIsViewOnly = super.manageScreenAccess();
        return this.screenIsViewOnly;
    }

    openNotificationTemplateFindForm(dataField?: string): void {
        this.templateFindFormDataField = dataField;
        this.alreadySelectedTemplateDescription = this.domain.snParams.snParamsExt[this.templateFindFormDataField];
		this.notificationTemplateFindForm.loadComponent().then(element => {
			element.showFindForm();
		})
    }

    notificationTemplateGridClickOK(template: NotificationTemplateFindFormEvent): void {
        if (template) {
            this.domain.snParams.snParamsExt[this.templateFindFormDataField] = template.description;
            this.dataModified();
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
