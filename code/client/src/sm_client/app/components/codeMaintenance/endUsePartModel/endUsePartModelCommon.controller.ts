import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

import { EndUsePartModelDomain } from './endUsePartModel.domain';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';

export class EndUsePartModelCommonController extends BaseComponentController {
    domain: EndUsePartModelDomain;
    recordChanging: boolean;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(name: string, angularDataService: AngularDataService, navigationService : NavigationService, endUsePartModelDomain: EndUsePartModelDomain, tipSharedService: TipSharedService, messageDialogBoxService: MessageDialogBoxService, router: Router) {
        super(name, angularDataService, navigationService, endUsePartModelDomain, tipSharedService, router);

        this.domain = endUsePartModelDomain;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    createNewEndUsePartModel() {
        this.domain.newRecord = true;
        this.router.navigate(['/app/codemaintenance/endusepartmodel/endusepartmodelformview']);
        this.domain.dispatchEvent('CREATE_END_USE_PART_MODEL_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.domain.dispatchEvent('CANCEL_END_USE_PART_MODEL_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        this.domain.dispatchEvent('SAVE_END_USE_PART_MODEL_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    showWarningMessage(msgKey, modalMode) {
        return this.messageDialogBoxService.show(this.getVariMessage(msgKey), modalMode);
    }

    isHideReactiveButton(): boolean {
        return !this.domain.currentSelectedRecord.rstatus || this.domain.currentSelectedRecord.rstatus != 'I'
    }
}