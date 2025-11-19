'use strict';
import { Component, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { StandardTextQueryService } from './standardTextQuery.service';
import {StandardTextDomain} from '../standardText.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import {CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX} from '../../../../components/common/enums-angular';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { StandardTextListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/standardTextListRequestDTO.model';
import { StandardTextCommonController } from '../standardTextCommon.controller';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'standard-text-query',
	templateUrl: './standardTextQuery.html',
    standalone: true,
    imports: [
        FormsModule, 
        DxCheckBoxModule, 
        GenericCodeMaintenanceComponent, 
        GenericCodeMaintenanceQueryComponent,
        GenericCodeMaintenanceQueryButtonRowComponent,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class StandardTextQuery extends StandardTextCommonController {
    standardTextQueryService: StandardTextQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: StandardTextDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;

    constructor(standardTextQueryService: StandardTextQueryService, angularDataService: AngularDataService, 
        standardTextDomain: StandardTextDomain, messageDialogBoxService: MessageDialogBoxService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("standardTextQuery", angularDataService, navigationService, standardTextDomain, tipSharedService, router);
        
        this.standardTextQueryService = standardTextQueryService;
        this.angularDataService = angularDataService;
        this.domain = standardTextDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.navigationService = navigationService;
        this.vari = this.angularDataService.languageObject;
    }

    queryData() {
        this.convertDataForQuery(this.domain.queryData);
        let params : StandardTextListRequestDTO = {
            standardText: this.domain.queryData,
            rStatus:      this.domain.queryData.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            queryLbu:     this.domain.queryData.usingChildren
        };

        this.standardTextQueryService.getStandardTextList(params).subscribe(data => {
            if (data?.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                let modifiedData = data.standardTextList.map(row => {
                    this.convertDataForUI(row);
                    return row;
                });
                this.domain.originalGridData = modifiedData;
                this.domain.currentGridResults = [];
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {};
                this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
            }
        });
    }
}
