'use strict';

import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { GenericCodeMaintenanceHeaderButtonRowComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';
import { LoggedInUsersDomain } from "./loggedInUsers.domain";
import { LoggedInUsersService } from "./loggedInUsers.service";
import { LoggedInUsersCommonController } from "./loggedInUsersCommon.controller";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
@Component({
    selector: 'logged-in-users',
    templateUrl: './loggedInUsers.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceComponent,
    GenericCodeMaintenanceHeaderButtonRowComponent,
    GenericCodeMaintenanceTabsComponent
  ]
    
})

export class LoggedInUsersComponent extends LoggedInUsersCommonController implements OnInit, OnDestroy {

    loggedInUsersService: LoggedInUsersService;
    vari: any[];
    domain: LoggedInUsersDomain;
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(loggedInUsersService: LoggedInUsersService,
        loggedInUsersDomain: LoggedInUsersDomain,tipSharedService: TipSharedService, router: Router
        
    ) {
        super("loggedInUsers", loggedInUsersDomain, tipSharedService, router);
        this.domain = loggedInUsersDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.loggedInUsersService = loggedInUsersService;
        this.vari = this.tipSharedService.angularDataService.returnLanguage();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    refresh(): void  {
        this.domain.dispatchEvent('LOGGED_IN_USERS_REFRESH');
    }
    
}
