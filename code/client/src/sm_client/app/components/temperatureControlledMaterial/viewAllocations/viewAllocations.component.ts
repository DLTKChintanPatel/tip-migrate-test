// LINT_TAG 1B6D4FABD525FDD847D2564C228297CB21D298A2B0D16345F977231F75F1989A
'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

// MIGRATION: Replaced NavigationService with NavigationService
// // MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {ViewAllocationsService} from './viewAllocations.service';
import {ViewAllocationsDomain} from './viewAllocations.domain';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import BaseComponentController from '../../baseComponent.controller';
import { GenericCodeMaintenanceHeaderButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component';
import { CODE_MAINTENANCE_TABS, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { ViewAllocationsCommonController } from './viewAllocationsCommon.controller';

@Component({
	selector: 'view-allocations',
    templateUrl: './viewAllocations.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],    
  })
export class ViewAllocations extends ViewAllocationsCommonController implements OnInit, OnDestroy{
    viewAllocationsService: ViewAllocationsService;
    domain: ViewAllocationsDomain;
    messageDialogBoxService: MessageDialogBoxService;
	@ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;
    @ViewChild(TipDownloadFileComponent) downloadFile: TipDownloadFileComponent;

    constructor(viewAllocationsService: ViewAllocationsService,
        viewAllocationsDomain: ViewAllocationsDomain, tipSharedService: TipSharedService) {
        super("viewAllocations", viewAllocationsDomain, tipSharedService, viewAllocationsService);

        this.domain = viewAllocationsDomain;
        this.viewAllocationsService = viewAllocationsService;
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
