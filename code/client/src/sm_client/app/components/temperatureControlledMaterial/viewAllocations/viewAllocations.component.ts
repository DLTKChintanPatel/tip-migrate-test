// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../common/dataservice/dataService';

import {UIRouter} from '@uirouter/angular';
import {ViewAllocationsService} from './viewAllocations.service';
import {ViewAllocationsDomain} from './viewAllocations.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { TipDownloadFileComponent } from '../../tipBasicComponents/tip-download-file/tip-download-file.component';
import { ViewAllocationsCommonController } from './viewAllocationsCommon.controller';

@Component({
	selector: 'view-allocations',
    templateUrl: './viewAllocations.html'
  })
export class ViewAllocations extends ViewAllocationsCommonController implements OnInit, OnDestroy{
    viewAllocationsService: ViewAllocationsService;
    dataService: DataService;
    vari: any[];
    domain: ViewAllocationsDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    @ViewChild(TipDownloadFileComponent) downloadFile: TipDownloadFileComponent;

    constructor(viewAllocationsService: ViewAllocationsService, dataService: DataService,
        viewAllocationsDomain: ViewAllocationsDomain, messageDialogBoxService: MessageDialogBoxService,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("viewAllocations", dataService, uiRouter, viewAllocationsDomain, tipSharedService, viewAllocationsService);

        this.domain = viewAllocationsDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.viewAllocationsService = viewAllocationsService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.viewOnly = true;
        if (this.userData.menuAccessMap.TCMfrmViewAllocations998 && this.userData.menuAccessMap.TCMfrmViewAllocations998.accessType == 'E') {
            this.domain.viewOnly = false;
        }
        this.getPwAdmin();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
