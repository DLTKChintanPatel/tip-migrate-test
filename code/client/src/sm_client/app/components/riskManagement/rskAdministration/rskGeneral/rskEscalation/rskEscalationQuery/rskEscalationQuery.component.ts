import { Component, viewChild, ChangeDetectionStrategy, OnInit, OnDestroy, signal } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { RskEscalationQueryService } from './rskEscalationQuery.service';
import {RskEscalationDomain} from '../rskEscalation.domain';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../../../components/common/enums-angular';
import BaseComponentController from '../../../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { RskType } from 'src/sm_client/app/common/dataservice/domain/rskType.model';
import { RskListForEscRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskListForEscRequestDTO.model';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';

import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';

@Component({
	selector: 'rsk-escalation-query',
	templateUrl: './rskEscalationQuery.html',
    standalone: true,
    imports: [
        TipDateFieldModule,
        FormsModule,
        CommonModule,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        TipTrimSpaceModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class RskEscalationQuery extends BaseComponentController implements OnInit, OnDestroy {
    readonly queryComponent = viewChild<GenericCodeMaintenanceQueryComponent>(GenericCodeMaintenanceQueryComponent);

    readonly rskTypeList = signal<RskType[]>([]);
    readonly allOpenStatusSelected = signal(true);
    readonly toggleBtn = signal('');

    constructor(
        readonly rskEscalationQueryService: RskEscalationQueryService,
        angularDataService: AngularDataService,
        readonly domain: RskEscalationDomain,
        navigationService: NavigationService,
        tipSharedService: TipSharedService,
        router: Router
    ) {
        super("rskEscalationQuery", angularDataService, navigationService, domain, tipSharedService, router);
        this.toggleBtn.set(this.lang().CLEAR);
        this.domain.queryData.selectedStatus = [ "NEW", "WP", "WA", "WCL" ];
        this.getRSKTypeList();
    }

    ngOnInit(): void {
        super.onInit();

        this.subscribeToEventQueueService(this.domain, "QUERY_TAB_CLEAR_CLICKED", () => {
            this.toggleBtn.set(this.lang().ALL_OPEN);
            this.allOpenStatusSelected.set(false);
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    queryDataClicked(){
        const queryData = this.domain.queryData;
        if (queryData.selectedStatus) {
            let params : RskListForEscRequestDTO = {
                selectedRSKType:     queryData.rskType ? queryData.rskType : null,
                rskNumber:           queryData.rskNumber ? queryData.rskNumber : null,
                nextEscDate:         queryData.nextEscDate ? dateToFrmtDate(queryData.nextEscDate) : null,
                businessUnit:        this.userData.businessUnit,
                selectedRSKStatus:   queryData.selectedStatus,
                supplierSiteCodeMap: this.userData.supplierSiteCodeMap
            };
            this.rskEscalationQueryService.getRskListForEscRsk(params)
                .subscribe(data => {
                    if (data?.message) {
                        this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let modifiedData = data.rskList.map(item => {
                            item.nextEscDateObject = item.nextEscDate ? new Date(item.nextEscDate) : null;
                            return item;
                        });
                        this.domain.setOriginalGridData(modifiedData);
                        this.domain.setCurrentRecordIndex(0);
                        this.domain.setCurrentSelectedRecord({} as any);
                        const queryComp = this.queryComponent();
                        if (queryComp) {
                            queryComp.navToTab(CODE_MAINTENANCE_TABS.LIST);
                        }
                    }
                });
        } else {
            this.showMessageBox('SELECT_AT_LEAST_ONE_STATUS', MESSAGE_DIALOG_BOX.OK);
        }
    }

    getRSKTypeList() {
        let TYPE_DESCRIPTION_SEPARATOR = " - ";
        let request : BaseRequestDTO = {
            businessUnit: this.userData.businessUnit
        };
        this.rskEscalationQueryService.getRskTypeListforCurrentBu(request)
            .subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    const rskTypeList = data.rskTypeList ? data.rskTypeList : [];
                    rskTypeList.forEach(rskType => {
                        if (!this.isNullOrEmptyZeroAsNotNull(rskType.typeDesc)) {
                            rskType.fullDesc = rskType.type + TYPE_DESCRIPTION_SEPARATOR + rskType.typeDesc;
                        } else {
                            rskType.fullDesc = rskType.type;
                        }
                    });
                    this.rskTypeList.set(rskTypeList);
                }
            });
    }

    selectAllOpenStatus() {
        if (!this.allOpenStatusSelected()) {
            this.domain.queryData.selectedStatus = [ "NEW", "WP", "WA", "WCL" ];
            this.allOpenStatusSelected.set(true);
            this.toggleBtn.set(this.lang().CLEAR);
        } else {
            this.domain.queryData.selectedStatus = undefined;
            this.toggleBtn.set(this.lang().ALL_OPEN);
            this.allOpenStatusSelected.set(false);
        }
    }

}
