import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GtTypeCommonController } from "../gtTypeCommon.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { GtTypeDomain } from "../gtType.domain";
import { GtTypeActivationService } from "./gtTypeActivation.service";
import { frequencyTypeList } from "src/sm_client/app/components/common/enums-angular";
import { BasicDropdownElement } from "src/sm_client/app/types/tipBasicTypes";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component";
import { CleanUpEvents, StateTransitionInfo } from "../../../baseComponent.controller";
import { getAllowTypeList } from "src/sm_client/app/utils/tipUtils";
import { GtTypeService } from "../gtType.service";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'gt-type-activation',
    templateUrl: './gtTypeActivation.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        NotificationTemplateFindFormComponent,
        TipAttributeDirectivesModule
    ],  })
export class GtTypeActivation extends GtTypeCommonController implements OnInit, OnDestroy {
	frequencyNumberStatus: boolean;
	frequencyTypeList: BasicDropdownElement[];
	allowTypeList: BasicDropdownElement[];
	revisionDate: Date | string;
	templateFindFormDataField: string;
	screenIsViewOnly: boolean;
    alwChkoutLtZeroList: { id: string; name: string; }[];

    notificationTemplateFindForm = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    @ViewChild(NotificationTemplateFindFormComponent) set causeCorrectiveFindFormInit(element: NotificationTemplateFindFormComponent) {
        this.notificationTemplateFindForm.componentSetter(element);
    }

    constructor(domain: GtTypeDomain, public tipSharedService: TipSharedService, 
        private gtTypeActivationService: GtTypeActivationService, gtTypeService: GtTypeService, router: Router) {
        super("gtType", domain, tipSharedService, gtTypeService, router);
		
        this.frequencyNumberStatus = true;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.frequencyTypeList = frequencyTypeList;
        this.domain.validNotificationTemplate = true;
        this.allowTypeList = getAllowTypeList(this.vari[0]);
        this.alwChkoutLtZeroList = [ {
            "id":   'N',
            "name": this.vari[0]['NMP_NO_MESSAGE']
        }, {
            "id":   'M',
            "name": this.vari[0]['NMP_MESSAGE']
        }, {
            "id":   'P',
            "name": this.vari[0]['NMP_PREVENT']
        } ];
	}

	ngOnInit(): void {
		super.onInit();
        this.manageScreenAccess();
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
}// Missing CommonModule export
