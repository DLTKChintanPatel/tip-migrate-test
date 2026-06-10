'use strict';
import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { BasicDropdownElement } from "src/sm_client/app/types/tipBasicTypes";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { SnParamsTraceableConfigDetailsService } from "./snParamsTraceableConfigDetails.service";
import { SnParamsDomain } from "../../snParams.domain";
import { SnParamsService } from "../../snParams.service";
import { SnParamsCommonController } from "../../snParamsCommon.controller";
import { OperationFindFormComponent, OperationFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component";
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component";
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
	selector: 'sn-params-traceable-config-details',
    templateUrl: './snParamsTraceableConfigDetails.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        CapitalizeDirective,
        TipTrueFalseValueDirective,
        OperationFindFormComponent,
        NotificationTemplateFindFormComponent
    ]
})
export class SnParamsTraceableConfigDetails extends SnParamsCommonController implements OnInit, OnDestroy {
	nmpOptions: BasicDropdownElement[];
    trnOptions: BasicDropdownElement[];
    templateSelect: string;
    operationLookupParams: any;

    notificationTemplateFindForm = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    @ViewChild(NotificationTemplateFindFormComponent) set causeCorrectiveFindFormInit(element: NotificationTemplateFindFormComponent) {
        this.notificationTemplateFindForm.componentSetter(element);
    }

    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set operationFindFormInit(element: OperationFindFormComponent) {
        this.operationFindForm.componentSetter(element);
    }

    constructor(public domain: SnParamsDomain, public snParamsService: SnParamsService, public tipSharedService: TipSharedService, 
        private snParamsTraceableConfigDetailsService: SnParamsTraceableConfigDetailsService, router: Router) {
        super("snParamsTraceableConfigDetails", domain, tipSharedService, snParamsService, router);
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
        this.operationFindForm.loadComponent().then(element => {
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
        this.notificationTemplateFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    openIntervalWarningTemplateFind() {
        this.templateSelect = 'FM';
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
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=",  transitionInfo.goingToState );
                if (this.domain.selectedListRow) {
                    if(!this.allowStateChange(transitionInfo.goingToState)) {
                        doLogout = false;
                        let warningMessage = this.getVariMessage("SAVE_DATA_WARNING");
                        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
                // TODO: Fix hlog usage - $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
