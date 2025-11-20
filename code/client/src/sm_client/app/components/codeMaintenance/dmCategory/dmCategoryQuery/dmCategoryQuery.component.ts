'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { DmCategoryQueryService } from './dmCategoryQuery.service';
import {DmCategoryDomain} from '../dmCategory.domain';
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { MESSAGE_DIALOG_BOX, CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { DMCategoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmCategoryRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { FormsModule } from '@angular/forms';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
@Component({
	selector: 'dm-category-query',
	templateUrl: './dmCategoryQuery.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent, FormsModule, GenericCodeMaintenanceQueryComponent, GenericCodeMaintenanceQueryButtonRowComponent, TipAttributeDirectivesModule]
})
export class DmCategoryQuery extends BaseComponentController implements OnInit, OnDestroy {
    dmCategoryQueryService: DmCategoryQueryService;
    angularDataService: AngularDataService;
    vari: any[];
    domain: DmCategoryDomain;
    messageDialogBoxService: MessageDialogBoxService;
    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    constructor(dmCategoryQueryService: DmCategoryQueryService, angularDataService: AngularDataService, 
        dmCategoryDomain: DmCategoryDomain, messageDialogBoxService: MessageDialogBoxService, 
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router ) {
        super("dmCategoryQuery", angularDataService, navigationService, dmCategoryDomain, tipSharedService, router);
        this.dmCategoryQueryService = dmCategoryQueryService;
        this.angularDataService = angularDataService;
        this.domain = dmCategoryDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.angularDataService.languageObject;
    }
    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
        super.onDestroy();
    }
    getQueryData() {
        let params: DMCategoryRequestDTO = {
            "dmCategory":     this.domain.queryData.dmCategory,
            "dmCategoryDesc": this.domain.queryData.dmCategoryDesc,
            "rstatus":        this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":   this.userData.businessUnit,
            "queryLbu":       this.domain.queryData.usingChildren
        };
        this.dmCategoryQueryService.getDmCategoryList(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = lodash.get(data, 'dmCategoryList', []);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.queryComponent.navToTab(CODE_MAINTENANCE_TABS.LIST);
                }
            });
    }
}
