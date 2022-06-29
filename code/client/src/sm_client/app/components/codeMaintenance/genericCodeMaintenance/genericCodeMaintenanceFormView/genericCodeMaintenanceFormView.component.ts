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
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';

@Component({
    selector: 'tip-code-maintenance-form-view',
    templateUrl: './genericCodeMaintenanceFormView.html'
})
export class GenericCodeMaintenanceFormViewComponent extends GenericCodeMaintenanceCommonController implements OnInit {
    @Input() domain: CodeMaintenanceDomainInterface<any, any>;
	@Input() lang: Map<string, string>;
	@Input() record: any;

    @Output() onSave = new EventEmitter();
    @Output() recordChange:EventEmitter<any> = new EventEmitter<any>();
    
    dataService: DataService;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    newRecord: any;
    readOnly: boolean;

    constructor(dataService: DataService,messageDialogBoxService: MessageDialogBoxService, uiRouter: UIRouter, @Inject('$rootScope') rootScope: any) {
        super("genericCodeMaintenanceFormView", dataService, uiRouter, rootScope)

        this.dataService = dataService;

        this.uiRouter = uiRouter;
        this.messageDialogBoxService = messageDialogBoxService;

    }

    ngOnInit(): void {
        super.onInit(this.domain);

        if (!this.domain.isBuIndependent() && this.domain.getCurrentSelectedRecord() && this.userData.businessUnit != this.domain.getCurrentSelectedRecord().businessUnit) {
            this.domain.setViewOnly(true);
        }

        if (this.domain.isNewRecord()) {
            this.changeRecordTo(this.domain.getNewRecord(this.userData));
        } else {
            this.changeRecordTo(this.domain.getCurrentSelectedRecord());
        }

        this.domain.on(DOMAIN_EVENT_TYPES.RECORD_CHANGED).subscribe(() => {
            this.changeRecordTo(this.domain.getCurrentSelectedRecord());
        });

        this.domain.on(DOMAIN_EVENT_TYPES.CREATE_RECORD).subscribe(() => {
            this.changeRecordTo(this.domain.getNewRecord(this.userData));
        });

        this.domain.on(DOMAIN_EVENT_TYPES.CANCEL_CHANGES).subscribe(() => {
            this.changeRecordTo(this.domain.getCurrentSelectedRecord());
        });

        this.domain.on(DOMAIN_EVENT_TYPES.SAVE_CHANGES).subscribe(() => {
            this.saveData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    changeRecordTo(record) {
        this.record = record ? lodash.cloneDeep(record) : {};
        this.recordChange.emit(this.record);
    }

    valueChanged() {
        this.recordIsEdited();
    }

    saveData() {
        this.onSave.emit();
    }

    updateRecordInGrid(countryCodeRecord: any) {
        this.domain.setCurrentSelectedRecord(countryCodeRecord);
        
        let originalGridData = this.domain.getOriginalGridData();
        let index = originalGridData.findIndex(item => item.countryCode == countryCodeRecord.countryCode);
        if (index != -1) {
            originalGridData[index] = countryCodeRecord;
        } else {
            originalGridData.push(countryCodeRecord);
        }
        this.domain.setOriginalGridData(originalGridData);

        let currentGridResults = this.domain.getCurrentGridResults();
        index = currentGridResults.findIndex(item => item.countryCode == countryCodeRecord.countryCode);
        if (index != -1) {
            currentGridResults[index] = countryCodeRecord;
        } else {
            currentGridResults.push(countryCodeRecord);
        }
        this.domain.setCurrentGridResults(currentGridResults);
    }
}
