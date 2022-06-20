// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';

import { Component, OnInit, OnDestroy, Inject, Input, Output, EventEmitter} from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import {UIRouter} from '@uirouter/angular';
import { GenericCodeMaintenanceCommonController } from '../genericCodeMaintenanceCommon.controller';
import { CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES } from '../../../common/enums-angular';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';

@Component({
	selector: 'tip-code-maintenance-header-button-row',
	templateUrl: './genericCodeMaintenanceHeaderButtonRow.html'
  })
export class GenericCodeMaintenanceHeaderButtonRowComponent extends GenericCodeMaintenanceCommonController implements OnInit {
    @Input() domain: any = {};
	@Input() lang: any;
    
    @Output() onDelete = new EventEmitter();
    @Output() onReactivate = new EventEmitter();

    dataService: DataService;
    uiRouter: UIRouter;
    messageDialogBoxService: MessageDialogBoxService;

    constructor(dataService: DataService, uiRouter : UIRouter, messageDialogBoxService: MessageDialogBoxService, @Inject('$rootScope') rootScope: any) {
        super("codeMaintenanceHeaderButtonRow", dataService, uiRouter, rootScope);
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit(this.domain);
    }

	prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    allowPrev() {
        return this.domain && !this.domain.recordEdited && this.domain.currentGridResults && this.domain.currentRecordIndex > 0;
    }

    allowNext() {
        return this.domain && !this.domain.recordEdited && this.domain.currentGridResults 
            && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1;
    }

    deleteClicked() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.onDelete.emit();
                }
            });
    }

    reactivateSelectedRecord() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].COUNTRY_CODE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.onReactivate.emit();
                }
            });
    }

    removeFromGrid() {
        this.domain.currentGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter((item) => item !== this.domain.currentSelectedRecord);
        if (this.domain.currentGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
            this.navToTab(CODE_MAINTENANCE_TABS.LIST);
        } else if (this.domain.currentRecordIndex == this.domain.currentGridResults.length) {
            this.domain.currentRecordIndex--;
        }
        this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
    }

    createNewCountryCode() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.navToTab('formView');
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.CREATE_RECORD);
    }

    cancelChanges() {
        this.domain.clearFlags();
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.CANCEL_CHANGES);
    }

    saveChanges() {
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.SAVE_CHANGES);
    }
}
