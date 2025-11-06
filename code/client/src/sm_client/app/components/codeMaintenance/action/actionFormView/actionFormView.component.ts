import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ActionFormViewService } from './actionFormView.service';
import { ActionDomain } from '../action.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import BaseComponentController from '../../../baseComponent.controller';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { GActionCodes } from 'src/sm_client/app/common/dataservice/domain/gActionCodes.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
    selector: 'action-form-view',
    templateUrl: './actionFormView.html',
    standalone: true,
    imports: [
        GenericCodeMaintenanceFormViewComponent,
        TipAttributeDirectivesModule,
        TipTrimSpaceModule,
        FormsModule
    ]
})
export class ActionFormView extends BaseComponentController implements OnInit, OnDestroy {
    actionFormViewService: ActionFormViewService;
    angularDataService: AngularDataService;
    domain: ActionDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    newActionRecord: any;
    record: any;
    vari: any[];
    readOnly: boolean;

    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;

    constructor(actionFormViewService: ActionFormViewService, actionDomain: ActionDomain, navigationService: NavigationService,
        tipSharedService: TipSharedService, router: Router) {
        super("actionFormView", tipSharedService.angularDataService, navigationService, actionDomain, tipSharedService, router);

        this.actionFormViewService = actionFormViewService;
        this.domain = actionDomain;
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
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
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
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
        this.readOnly = 
            this.domain.isViewOnly() 
            || (objectIsEmpty(record) && !this.domain.isNewRecord())
            || record.businessUnit != this.userData.businessUnit;
    }
}
