// LINT_TAG DD134A28ECB366C3550B187EDFDE7E1926A1F0ED03D4C48FD22186C0BC818F1D
'use strict';
import { Component, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { AssetStatusQueryService } from './assetStatusQuery.service';
import {AssetStatusDomain} from '../assetStatus.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import BaseComponentController from '../../../baseComponent.controller';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import {prepareCheckboxParams, triStateCheckBoxToggled} from "../../../../utils/dxUtils/dxCheckboxUtils";
import { GetAssetStatusListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAssetStatusListRequestDTO.model";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { CommonModule } from '@angular/common';
@Component({
	selector: 'asset-status-query',
	templateUrl: './assetStatusQuery.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent
    ]
})
export class AssetStatusQuery extends BaseComponentController {
    assetStatusQueryService: AssetStatusQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: AssetStatusDomain;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(assetStatusQueryService: AssetStatusQueryService, angularDataService: AngularDataService, 
        assetStatusDomain: AssetStatusDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService) {
        super("assetStatusQuery", angularDataService, navigationService, assetStatusDomain, tipSharedService);
        
        this.assetStatusQueryService = assetStatusQueryService;
        this.angularDataService = angularDataService;
        this.domain = assetStatusDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }

    queryData() {
        let params: GetAssetStatusListRequestDTO = {
            businessUnit: this.userData.businessUnit
        };

        this.assetStatusQueryService.getAssetStatusList(params)
            .subscribe(data => {
                if (data?.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.assetStatusList || [];
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }
}
