'use strict';
import { Component, OnInit, OnDestroy, ViewChild} from '@angular/core';
import { TipSharedService } from '../../../../sharedTools/tipSharedService.service';
import {UIRouter} from '@uirouter/angular';
import { DmCategoryQueryService } from './dmCategoryQuery.service';
import {DmCategoryDomain} from '../dmCategory.domain';
import lodash from 'lodash';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceQueryComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQuery.component';
import { MESSAGE_DIALOG_BOX, CODE_MAINTENANCE_TABS } from '../../../common/enums-angular';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../../baseComponent.controller';
import { DMCategoryRequestDTO } from '../../../../common/dataservice/dto/dmCategoryRequestDTO.model';

@Component({
	selector: 'dm-category-query',
	templateUrl: './dmCategoryQuery.html',
    standalone: false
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
        uiRouter : UIRouter, tipSharedService: TipSharedService ) {
        super("dmCategoryQuery", angularDataService, uiRouter, dmCategoryDomain, tipSharedService);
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
