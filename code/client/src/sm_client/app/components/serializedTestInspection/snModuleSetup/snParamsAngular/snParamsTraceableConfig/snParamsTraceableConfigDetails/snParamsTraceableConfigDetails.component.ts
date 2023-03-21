import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { SnParamsCommonController } from "../snParamsCommon.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SnParamsDomain } from "../snParams.domain";
import { SnParamsActivationService } from "./snParamsActivation.service";
import { frequencyTypeList } from "../../../common/enums-angular";
import { BasicDropdownElement } from "src/sm_client/app/types/tipBasicTypes";
import $log from 'hlog';
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from "../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component";
import { CleanUpEvents, StateTransitionInfo } from "../../../baseComponent.controller";
import { getAllowTypeList } from "src/sm_client/app/utils/tipUtils";
import { SnParamsService } from "../snParams.service";

@Component({
	selector: 'sn-params-activation',
    templateUrl: './snParamsActivation.html'
  })
export class SnParamsActivation extends SnParamsCommonController implements OnInit, OnDestroy {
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

    constructor(domain: SnParamsDomain, public tipSharedService: TipSharedService, 
        private snParamsActivationService: SnParamsActivationService, snParamsService: SnParamsService) {
        super("snParams", domain, tipSharedService, snParamsService);
		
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