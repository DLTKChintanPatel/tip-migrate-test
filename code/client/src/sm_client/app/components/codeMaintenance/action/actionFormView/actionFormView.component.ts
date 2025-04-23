// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, Inject, OnDestroy, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { UIRouter } from '@uirouter/angular';
import { ActionFormViewService } from './actionFormView.service';
import { ActionDomain } from '../action.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GActionCodes } from 'src/sm_client/app/common/dataservice/domain/gActionCodes.model';
import { CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES } from '../../../common/enums-angular';

@Component({
    selector: 'action-form-view',
    templateUrl: './actionFormView.html'
})
export class ActionFormView extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    actionFormViewService: ActionFormViewService;
    angularDataService: AngularDataService;
    domain: ActionDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newActionRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    // Action form field labels - default values
    ACTION_CODE_LABEL = 'Action Code';
    DESCRIPTION_LABEL = 'Description';
    REPLACEMENT_ACTION_LABEL = 'Replacement Action';
    BUSINESS_UNIT_LABEL = 'Business Unit';
    REVISED_BY_LABEL = 'Revised By';
    DATE_REVISED_LABEL = 'Date Revised';

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(actionFormViewService: ActionFormViewService, angularDataService: AngularDataService,
        actionDomain: ActionDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("actionFormView", angularDataService, uiRouter, actionDomain, tipSharedService);

        this.actionFormViewService = actionFormViewService;
        this.domain = actionDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        
        // Initialize language object
        this.vari = this.angularDataService.returnLanguage();
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
        
        // Always load the language settings
        this.vari = this.angularDataService.returnLanguage();
        
        // Subscribe to domain events
        this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            // When creating a new record, we want to ensure the language object is available
            this.vari = this.angularDataService.returnLanguage();
            
            // Initialize a new record with the current user data
            this.record = this.domain.getNewRecord(this.userData);
            
            // Force component readOnly state to be set correctly for new records
            this.recordChanged(this.record);
        });
    }
    
    ngAfterViewInit(): void {
        // If we need to initialize a new record at startup, do it here
        if (this.domain && this.domain.isNewRecord()) {
            // Use a timeout to ensure the view is ready
            setTimeout(() => {
                this.record = this.domain.getNewRecord(this.userData);
                this.recordChanged(this.record);
            }, 0);
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    validationCheck() {
        if (!this.record.actionCode || !this.record.actionCode.trim()) {
            this.messageDialogBoxService.show(this.vari[0].MISSING_ACTION_CODE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#actionCode').focus();
            });
            return true;
        } else if (!this.record.actionCodeDesc || !this.record.actionCodeDesc.trim()) {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_DESCRIPTION_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#actionCodeDesc').focus();
            });
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params = {
            "actionCode": {
                ...this.record
            },
            "isNew":        this.domain.newRecord,
            "businessUnit": this.userData.businessUnit
        };

        this.actionFormViewService.saveOrUpdateActionCode(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                warningMessage = warningMessage.replace("%1%", this.vari[0].ACTION);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    $('#actionCode').focus();
                });
            } else if (data.actionCode) {
                this.codeMaintenanceFormViewComponent.updateRecordInGrid(data.actionCode, this.filterBy.bind(this));
                this.codeMaintenanceFormViewComponent.changeRecordTo(data.actionCode);
                this.domain.clearFlags();
            }
        });
    }

    
    filterBy(record: GActionCodes, item: GActionCodes) {
        return item.actionCode == record.actionCode;
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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


    recordChanged(record: any) {
        this.record = record;

        // Initialize default field values for new records if missing
        if (this.domain.isNewRecord() && objectIsEmpty(record)) {
            this.record = this.domain.getNewRecord(this.userData);
        }

        this.readOnly = 
            this.domain.isViewOnly() 
            || (objectIsEmpty(record) && !this.domain.isNewRecord())
            || (record.businessUnit && record.businessUnit != this.userData.businessUnit);
    }
}
