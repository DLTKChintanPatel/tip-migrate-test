// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
// var template = require('./countryCodeFormView.html');
import { Component, Inject, Input, Output, OnInit, EventEmitter } from '@angular/core';
import DataService from '../../../../common/dataservice/dataService';
import { UIRouter } from '@uirouter/angular';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { DOMAIN_EVENT_TYPES, MESSAGE_DIALOG_BOX } from '../../../../components/common/enums-angular';
import lodash from 'lodash';
import { GenericCodeMaintenanceCommonController } from '../genericCodeMaintenanceCommon.controller';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
    selector: 'tip-code-maintenance-form-view',
    templateUrl: './genericCodeMaintenanceFormView.html'
})
export class GenericCodeMaintenanceFormViewComponent extends GenericCodeMaintenanceCommonController implements OnInit {
    @Input() domain: any = {};
	@Input() lang: any;
	@Input() record: any;

    @Output() onSave = new EventEmitter();
    @Output() recordChange:EventEmitter<String> = new EventEmitter<String>();
    
    dataService: DataService;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newRecord: any;
    vari: any[];
    readOnly: boolean;

    constructor(dataService: DataService,messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {
        super("countryCodeFormView", dataService, uiRouter, rootScope)

        this.dataService = dataService;
        this.vari = this.dataService.languageObject;

        this.uiRouter = uiRouter;
        this.messageDialogBoxService = messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit(this.domain);

        if (this.domain.newRecord) {
            this.changeRecordTo(this.domain.getNewRecord(this.userData));
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            this.changeRecordTo(this.domain.getNewRecord(this.userData));
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.SAVE_CHANGES, () => {
            this.saveData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    changeRecordTo(record) {
        this.record = record ? lodash.cloneDeep(record) : {};
        this.readOnly = objectIsEmpty(record) && !this.domain.newRecord;
        this.recordChange.emit(this.record);
    }

    valueChanged() {
        this.recordIsEdited();
    }

    validationCheck() {
        if (!this.record.countryCode) {
            let warningMessage = this.vari[0].ENTER_COUNTRY_CODE;
            this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        this.onSave.emit();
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
}
