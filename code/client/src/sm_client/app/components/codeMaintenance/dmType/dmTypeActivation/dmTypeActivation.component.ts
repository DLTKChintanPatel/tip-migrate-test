import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DmTypeCommonController } from "../dmTypeCommon.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { DmTypeDomain } from "../dmType.domain";
import { DmTypeActivationService } from "./dmTypeActivation.service";
import { frequencyTypeList } from "src/sm_client/app/components/common/enums-angular";
import { BasicDropdownElement } from "src/sm_client/app/types/tipBasicTypes";
import { dateToFrmtDateYyyyMmDd } from "src/sm_client/app/utils/dateUtils";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { ReassigneeFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component";
import { BusinessUnitOnlyRequestDTO } from "src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "../../../baseComponent.controller";
import { getAllowTypeList } from "src/sm_client/app/utils/tipUtils";
import { DmTypeService } from "../dmType.service";
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'dm-type-activation',
    templateUrl: './dmTypeActivation.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        ReassigneeFindFormComponent,
        NotificationTemplateFindFormComponent,
        TipAttributeDirectivesModule
    ],  })
export class DmTypeActivation extends DmTypeCommonController implements OnInit, OnDestroy {
	frequencyNumberStatus: boolean;
	frequencyTypeList: BasicDropdownElement[];
	allowTypeList: BasicDropdownElement[];
	revisionDate: Date | string;
	templateFindFormDataField: string;
	screenIsViewOnly: boolean;
    thisContext: DmTypeActivation = this;

    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassignFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }
    notificationTemplateFindForm = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    @ViewChild(NotificationTemplateFindFormComponent) set causeCorrectiveFindFormInit(element: NotificationTemplateFindFormComponent) {
        this.notificationTemplateFindForm.componentSetter(element);
    }

    constructor(domain: DmTypeDomain, public tipSharedService: TipSharedService, 
        private dmTypeActivationService: DmTypeActivationService, dmTypeService: DmTypeService, router: Router) {
        super("dmType", domain, tipSharedService, dmTypeService, router);
		
        this.frequencyNumberStatus = true;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.frequencyTypeList = frequencyTypeList;
        this.domain.validNotificationTemplate = true;
        this.allowTypeList = getAllowTypeList(this.vari[0]);

	}

	ngOnInit(): void {
		super.onInit();
        this.manageScreenAccess();
        this.loadHeaderList();
		this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.angularDataService.returnLanguage();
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
        this.loadData();
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

    useSecuredFileSystemAccess (): boolean {
        return (this.vari[0].ACTIVATE_SECURED_FILE_SYSTEM_ACCESS === 'TRUE');
    }

    lookupAssignedTo(): void {
        // TODO: Fix hlog usage - $log.info("lookupAssignedTo");
        this.reassignFindForm.loadComponent().then(element => {
            element.showPersonApprovalFindForm();
        });
    }

    approvalGroupFindFormGridClickOK(resp: string): void {
        this.domain.dmType.autoAssignDocOwner = resp;
        this.dataModified();
    }

    loadHeaderList(): void {
        let params: BusinessUnitOnlyRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.dmTypeActivationService.getDmProcessHeaderList(params).subscribe( data => {
            // TODO: Fix hlog usage - $log.info("getDmProcessHeaderList result: ", data);
            if (data.message) {
                let warnMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warnMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.rptHeaderList = data.list;
            }
        });
    }

    loadData(): void {
        if (this.domain.dmType) {
            this.revisionDate = dateToFrmtDateYyyyMmDd(this.domain.dmType.revisionDate);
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
            this.domain.dmType.dmTypeExt.notiTempltReassigned = template.description;
            this.dataModified();
            this.validateNotificationTemplate(this.templateFindFormDataField);
        }
    }

    manageScreenAccess(): void {
        this.screenIsViewOnly = false;
        if (this.isDMTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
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
