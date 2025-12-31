import { Component, OnInit, OnDestroy, viewChild, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { RskVoidQueryService } from './rskVoidQuery.service';
import {RskVoidDomain} from '../rskVoid.domain';
import { TipQaUiSignalComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { RskVoidDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskVoidDataRequestDTO.model';
import { BasicDropdownElement } from 'src/sm_client/app/types/tipBasicTypes';
import { CODE_MAINTENANCE_TABS } from '../../../common/enums-angular';

@Component({
	selector: 'rsk-void-query',
	templateUrl: './rskVoidQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        TipQaUiSignalComponent,
        PartNumberFindFormComponent,
        GenericCodeMaintenanceQueryComponent,
        TipTrimSpaceModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class RskVoidQuery extends BaseComponentController implements OnInit, OnDestroy {
    readonly queryComponent = viewChild<GenericCodeMaintenanceQueryComponent>(GenericCodeMaintenanceQueryComponent);
    readonly partNumberFindFormComponent = viewChild<PartNumberFindFormComponent>(PartNumberFindFormComponent);
    readonly queryData = signal<RskVoidDataRequestDTO>({});

    // Computed signal that rebuilds when lang() changes
    readonly statusList = computed<BasicDropdownElement[]>(() => [
        { id: "NEW", name: this.getVariMessage('NEW') },
        { id: "WP", name: this.getVariMessage('WP') },
        { id: "WA", name: this.getVariMessage('WA') },
        { id: "WCL", name: this.getVariMessage('WCL') },
        { id: "CLS", name: this.getVariMessage('CLS') }
    ]);

    readonly criticalView = computed<TipQaUiElement[]>(() => {
        const queryData = this.queryData();
        const statusList = this.statusList();

        return this.rskVoidQueryService.getQueryFields(queryData, statusList, {
            allOpenEvent: this.allOpenRSKStatus.bind(this),
            clearEvent: this.clearRSKStatus.bind(this),
            insertPartNumber: this.insertPartNumber.bind(this)
        });
    });

    constructor(
        readonly rskVoidQueryService: RskVoidQueryService,
        readonly domain: RskVoidDomain,
        angularDataService: AngularDataService,
        navigationService: NavigationService,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super("rskVoidQuery", angularDataService, navigationService, domain, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.clearQuery();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    clearQuery() {
        const statusList = this.statusList();
        this.queryData.set({
            rskStatus: statusList.map(item => item.id)
        });
    }

    insertPartNumber() {
        const partNumberFindForm = this.partNumberFindFormComponent();
        if (partNumberFindForm) {
            partNumberFindForm.showFindForm();
        }
    }

    clickPartNumberOkFunction(selectedRows: PartNumberFindFormEvent) {
        this.updateQueryField('partNumber', selectedRows[0].partNumber);
    }

    allOpenRSKStatus(): void {
        const statusList = this.statusList();
        const rskStatus = statusList.map(item => item.id);
        const index = rskStatus.indexOf('CLS');
        rskStatus.splice(index, 1);
        this.updateQueryField('rskStatus', rskStatus);
    }

    clearRSKStatus(): void {
        this.updateQueryField('rskStatus', []);
    }

    updateQueryField<K extends keyof RskVoidDataRequestDTO>(field: K, value: RskVoidDataRequestDTO[K]): void {
        this.queryData.update(query => ({...query, [field]: value}));
    }

    runQuery() {
        const query = this.queryData();
        if (!query.rskStatus?.length) {
            this.showMessageBox('MUST_SELECT_STATUS', this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        const params: RskVoidDataRequestDTO = { 
            ...query,
            supplierSiteCodeMap: this.userData.supplierSiteCodeMap
        };

        this.rskVoidQueryService.runQuery(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.setOriginalGridData(data.list);
                if (data.list.length > 0) {
                    this.domain.setCurrentRecordIndex(0);
                    this.domain.setCurrentSelectedRecord(data.list[0]);
                } else {
                    this.domain.setCurrentRecordIndex(-1);
                    this.domain.setCurrentSelectedRecord(null);
                }
                this.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }

    navToTab(tabName: string): void {
        let tab = this.domain.getTabInfoList().find((tab) => tab.name == tabName);
        if (tab) {
            this.navigate([tab.url]);
        }
    }
}
