import { GtTypeCommonController } from '../gtTypeCommon.controller';
import { GtTypeEscalationService } from './gtTypeEscalation.service';
import { OnInit, OnDestroy, ViewChild, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { GtTypeDomain } from '../gtType.domain';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { GtTypeService } from '../gtType.service';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'gt-type-escalation',
    templateUrl: './gtTypeEscalation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        NotificationTemplateFindFormComponent,
        TipAttributeDirectivesModule
    ],  })
export class GtTypeEscalation extends GtTypeCommonController implements OnInit, OnDestroy {
    screenIsViewOnly: boolean;
    isScreenReadOnlyGrid: boolean;
    gridCanEdit: boolean;
    templateFindFormDataField: string;
    alreadySelectedTemplateDescription: string;
    notificationTemplateFindForm = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    @ViewChild(NotificationTemplateFindFormComponent) set causeCorrectiveFindFormInit(element: NotificationTemplateFindFormComponent) {
        this.notificationTemplateFindForm.componentSetter(element);
    }

    constructor(domain: GtTypeDomain, public tipSharedService: TipSharedService, 
        private gtTypeEscalationService: GtTypeEscalationService, gtTypeService: GtTypeService, router: Router) {
        super("gtTypeEscalation", domain, tipSharedService, gtTypeService, router);
        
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
        this.alreadySelectedTemplateDescription = this.domain.gtType.gtTypeExt[this.templateFindFormDataField];
		this.notificationTemplateFindForm.loadComponent().then(element => {
			element.showFindForm();
		})
    }

    notificationTemplateGridClickOK(template: NotificationTemplateFindFormEvent): void {
        if (template) {
            this.domain.gtType.gtTypeExt[this.templateFindFormDataField] = template.description;
            this.dataModified();
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState );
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
