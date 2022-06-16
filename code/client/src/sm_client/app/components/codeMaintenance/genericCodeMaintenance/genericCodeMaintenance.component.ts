import { Inject, Component, Input, OnDestroy, OnInit, Output, EventEmitter } from '@angular/core';
import { TabInfo } from './genericCodeMaintenance.types';
import { GenericCodeMaintenanceCommonController } from './genericCodeMaintenanceCommon.controller'
import DataService from '../../../common/dataservice/dataService';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { UIRouter } from '@uirouter/angular';
import { CODE_MAINTENANCE_TABS, DOMAIN_EVENT_TYPES } from '../../common/enums-angular';

@Component({
  selector: 'tip-code-maintenance',
  templateUrl: './genericCodeMaintenance.html'
})
export class GenericCodeMaintenanceComponent extends GenericCodeMaintenanceCommonController implements OnInit, OnDestroy {
	@Input() domain: any = {};
	@Input() lang: any;
	@Input() menuAccessKey: string;
	@Input() title: string;
	@Input() tabInfos: TabInfo[];
	@Input() buIndependent: boolean = false;
    
    @Output() onDelete = new EventEmitter();
    @Output() onReactivate = new EventEmitter();

	constructor(dataService: DataService, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, @Inject('$rootScope') rootScope: any) {
        super("codeMaintenance", dataService, messageDialogBoxService, uiRouter, rootScope);
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit(this.domain, this.tabInfos);
        this.domain.onBusinessUnitUpdated(this.userData);
        this.rootScope.$on('UPDATE_LANG', () => {
            this.vari = this.dataService.returnLanguage();
        });
        this.setAccess(this.menuAccessKey, this.buIndependent);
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
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    createNewCountryCode() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.navToTab('formView');
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.CREATE_RECORD);
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.CANCEL_CHANGES);
    }

    saveChanges() {
        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.SAVE_CHANGES);
    }
}
