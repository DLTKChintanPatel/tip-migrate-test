import $log from 'hlog';
import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { SnParamsDomain } from "../../snParams.domain";
import { SnParamsTraceableConfigDetailsService } from "./snParamsTraceableConfigDetails.service";
import { BasicDropdownElement } from "src/sm_client/app/types/tipBasicTypes";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from "../../../../../common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component";
import { CleanUpEvents, StateTransitionInfo } from "../../../../../baseComponent.controller";
import { SnParamsService } from "../../snParams.service";
import { SnParamsTraceableConfig } from "../snParamsTraceableConfig.component";
import { OperationFindFormComponent, OperationFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component";

@Component({
	selector: 'sn-params-traceable-config-details',
    templateUrl: './snParamsTraceableConfigDetails.html'
  })
export class SnParamsTraceableConfigDetails extends SnParamsTraceableConfig implements OnInit, OnDestroy {
	nmpOptions: BasicDropdownElement[];
    trnOptions: BasicDropdownElement[];
    templateSelect: string;
    operationLookupParams: any;

    notificationTemplateFindForm = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    @ViewChild(NotificationTemplateFindFormComponent) set causeCorrectiveFindFormInit(element: NotificationTemplateFindFormComponent) {
        this.notificationTemplateFindForm.componentSetter(element);
    }

    opreationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set operationFindFormInit(element: OperationFindFormComponent) {
        this.opreationFindForm.componentSetter(element);
    }

    constructor(public domain: SnParamsDomain, public tipSharedService: TipSharedService, 
        private snParamsTraceableConfigDetailsService: SnParamsTraceableConfigDetailsService, snParamsService: SnParamsService) {
        super("snParams", domain, snParamsService, tipSharedService,);
	}

	ngOnInit(): void {
		super.onInit();

        this.nmpOptions = [ {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];
        this.trnOptions = [ {
            "id":   'T',
            "name": "Traceable BOM"
        }, {
            "id":   'R',
            "name": "Reciever/ Work Order"
        }, {
            "id":   'N',
            "name": "Neither"
        } ];
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}

    openOperationFindFormModal () {
        this.operationLookupParams = {
            "appliesTo": [ "APPLIES_TO_SN", "APPLIES_TO_TC" ]
        };
        this.opreationFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        })
    }

    selectOperationFind(selectedRows: OperationFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.selectedListRow.defaultOpcodeConfig = selectedRows[0].operationCode;
            this.dataChanged();
        }
    }

    openNotificationTemplateFind() {
        this.templateSelect = 'SN';
        // openNotificationTemplateFindForm(this, 'SN');
        this.notificationTemplateFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    openIntervalWarningTemplateFind() {
        this.templateSelect = 'FM';
        // openNotificationTemplateFindForm(this, 'FM');
        this.notificationTemplateFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    notificationTemplateGridClickOK(template: NotificationTemplateFindFormEvent) {
        this.notificationTemplateFindForm.unloadComponent();
        if (template) {
            if (this.templateSelect == 'SN') {
                this.domain.selectedListRow.notifyTemplate = template.description;
            } else if (this.templateSelect == 'FM') {
                this.domain.selectedListRow.intervalWarningTemplate = template.description;
            }
            this.dataChanged();
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=",  transitionInfo.goingToState );
                if (this.domain.selectedListRow) {
                    if (this.domain.dataChanged && (! transitionInfo.goingToState.includes("snparams") ||  transitionInfo.goingToState.includes("snparamsuiconfig"))) {
                        let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                        doLogout = false;
                        this.tipSharedService.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                }

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}