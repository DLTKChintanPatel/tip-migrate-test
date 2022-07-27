'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import { DmCategoryQueryService } from './dmCategoryQuery.service';
import {DmCategoryDomain} from '../dmCategory.domain';
import lodash from 'lodash';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { GenericCodeMaintenanceQueryComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { MESSAGE_DIALOG_BOX, CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { ProgramFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { DMCategoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmCategoryRequestDTO.model';

@Component({
	selector: 'program-to-plan-approval-relation-query',
	templateUrl: './dmCategoryQuery.html'
  })
export class DmCategoryQuery extends BaseComponentController implements OnInit, OnDestroy {
    dmCategoryQueryService: DmCategoryQueryService;
    dataService: DataService;
    vari: any[];
    domain: DmCategoryDomain;
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceQueryComponent) queryComponent: GenericCodeMaintenanceQueryComponent;
    @ViewChild(ProgramFindFormComponent) programFindFormComponent: ProgramFindFormComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;

    constructor(dmCategoryQueryService: DmCategoryQueryService, dataService: DataService, 
        dmCategoryDomain: DmCategoryDomain, messageDialogBoxService: MessageDialogBoxService, 
        uiRouter : UIRouter, tipSharedService: TipSharedService ) {
        super("dmCategoryQuery", dataService, uiRouter, dmCategoryDomain, tipSharedService);
        this.dmCategoryQueryService = dmCategoryQueryService;
        this.dataService = dataService;
        this.domain = dmCategoryDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.languageObject;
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
