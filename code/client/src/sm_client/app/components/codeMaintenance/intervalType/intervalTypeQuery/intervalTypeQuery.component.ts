// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';
import { Component, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { IntervalTypeQueryService } from './intervalTypeQuery.service';
import {IntervalTypeDomain} from '../intervalType.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { GtIntervalRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtIntervalRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import $log from 'hlog'
@Component({
	selector: 'interval-type-query',
	templateUrl: './intervalTypeQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, DxCheckBoxModule, GenericCodeMaintenanceQueryComponent, GenericCodeMaintenanceQueryButtonRowComponent]
})
export class IntervalTypeQuery extends BaseComponentController {
    intervalTypeQueryService: IntervalTypeQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: IntervalTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(intervalTypeQueryService: IntervalTypeQueryService, angularDataService: AngularDataService, 
        intervalTypeDomain: IntervalTypeDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("intervalTypeQuery", angularDataService, navigationService, intervalTypeDomain, tipSharedService);
        
        this.intervalTypeQueryService = intervalTypeQueryService;
        this.angularDataService = angularDataService;
        this.domain = intervalTypeDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    queryData() {
        let params: GtIntervalRequestDTO = {
            businessUnit: this.userData.businessUnit
        };

        this.intervalTypeQueryService.listIntervalType(params)
            .subscribe(data => {
                if (data?.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.intervalTypeList || [];
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }
}
