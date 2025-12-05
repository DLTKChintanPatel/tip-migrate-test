import { Component, OnInit, ChangeDetectionStrategy, Input, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DOMAIN_EVENT_TYPES } from '../../../../components/common/enums-angular';
import * as lodash from 'lodash';
import { GenericCodeMaintenanceCommonController } from '../genericCodeMaintenanceCommon.controller';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';

@Component({
    selector: 'tip-code-maintenance-form-view',
    templateUrl: './genericCodeMaintenanceFormView.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class GenericCodeMaintenanceFormViewComponent extends GenericCodeMaintenanceCommonController implements OnInit {
    @Input() domain: CodeMaintenanceDomainInterface<any, any>;
	lang = input.required<Map<string, string>>();
	record = input<any>(); // TODO: Remove - no usage
	subscribeEvents = input<boolean>(true);

    onSave = output<void>();
    recordChange = output<any>();
    
    newRecord: any;
    readOnly: boolean;

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("genericCodeMaintenanceFormView", angularDataService, navigationService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit(this.domain);

        if (this.domain.isNewRecord()) {
            this.changeRecordTo(this.domain.getNewRecord(this.userData));
        } else {
            this.changeRecordTo(this.domain.getCurrentSelectedRecord());
        }

        if(this.subscribeEvents()) {
            this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
                this.changeRecordTo(this.domain.getCurrentSelectedRecord());
            });

            this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
                this.changeRecordTo(this.domain.getNewRecord(this.userData));
            });

            this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
                this.changeRecordTo(this.domain.getCurrentSelectedRecord());
            });

            this.subscribeToEventQueueService(this.domain as any, DOMAIN_EVENT_TYPES.SAVE_CHANGES, () => {
                this.saveData();
            });
        }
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

    updateRecordInGrid(record: any, filterBy: Function) {
        this.domain.setCurrentSelectedRecord(record);
        
        let originalGridData = this.domain.getOriginalGridData();
        let index = originalGridData.findIndex((item) => filterBy(record, item));
        if (index != -1) {
            originalGridData[index] = record;
        } else {
            originalGridData.push(record);
        }
        this.domain.setOriginalGridData(originalGridData);

        let currentGridResults = this.domain.getCurrentGridResults();
        index = currentGridResults.findIndex((item) => filterBy(record, item));
        if (index != -1) {
            currentGridResults[index] = record;
        } else {
            currentGridResults.push(record);
            this.domain.setCurrentRecordIndex(currentGridResults.length-1);
        }
        this.domain.setCurrentGridResults(currentGridResults);
    }
}
