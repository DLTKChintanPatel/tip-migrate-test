
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import { EndUsePartModelDomain } from './endUsePartModel.domain';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';


export class EndUsePartModelCommonController extends BaseComponentController {
    domain: EndUsePartModelDomain;
    recordChanging: boolean;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(name: string, dataService: DataService, uiRouter : UIRouter, endUsePartModelDomain: EndUsePartModelDomain, 
            rootScope: any, messageDialogBoxService: MessageDialogBoxService) {
        super(name, dataService, uiRouter, endUsePartModelDomain, rootScope);

        this.domain = endUsePartModelDomain;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    createNewEndUsePartModel() {
        this.domain.newRecord = true;
        this.uiRouter.stateService.go('app.codemaintenance.endusepartmodel.endusepartmodelformview');
        this.domain.dispatchEvent('CREATE_END_USE_PART_MODEL_RECORD');
    }

    cancelChanges() {
        // cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
        //     this.clearDomainFlags();
        //     this.domain.dispatchEvent('SAVE_END_USE_PART_MODEL_CHANGES');
        // });
        this.clearDomainFlags();
        this.domain.dispatchEvent('CANCEL_END_USE_PART_MODEL_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.saveDataDisable = true;
    }

    saveChanges() {
        // saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
        //     this.domain.dispatchEvent('SAVE_END_USE_PART_MODEL_CHANGES');
        // });
        this.domain.dispatchEvent('SAVE_END_USE_PART_MODEL_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
        this.domain.saveDataDisable = false;
    }

    showWarningMessage(msgKey, modalMode) {
        return this.messageDialogBoxService.show(this.getVariMessage(msgKey), modalMode);
    }

    setAccess() {
        this.validateUnAuthorizedAccess("MDfrmGModelNumber953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmGModelNumber953 && this.userData.menuAccessMap.MDfrmGModelNumber953.accessType == 'E' && this.domain.currentSelectedRecord && this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
            this.domain.screenReadOnly = false;
        } else {
            this.domain.screenReadOnly = true;
        }
    }
}