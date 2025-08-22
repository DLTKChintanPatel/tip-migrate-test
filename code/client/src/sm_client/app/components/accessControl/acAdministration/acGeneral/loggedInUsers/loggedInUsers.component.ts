// LINT_TAG 3B0AB3091FC899C66E76BC1A9D8B72FA658D950FD03B55FC564F4371074FD864
'use strict';

import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { GenericCodeMaintenanceHeaderButtonRowComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { LoggedInUsersDomain } from "./loggedInUsers.domain";
import { LoggedInUsersService } from "./loggedInUsers.service";
import { LoggedInUsersCommonController } from "./loggedInUsersCommon.controller";
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { GenericCodeMaintenanceTabsComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.component';
import { TipCodeMaintenanceModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenance/tipCodeMaintenance.module';
import { TipCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceTabs/tipCodeMaintenanceTabs.module';
import { TipCodeMaintenanceHeaderButtonRowModule } from 'src/sm_client/app/components/codeMaintenance/tipCodeMaintenanceHeaderButtonRow/tipCodeMaintenanceHeaderButtonRow.module';

@Component({
    selector: 'logged-in-users',
    templateUrl: './loggedInUsers.html',
    standalone: true,
    imports: [GenericCodeMaintenanceComponent,
        GenericCodeMaintenanceHeaderButtonRowComponent,
        GenericCodeMaintenanceTabsComponent,
        TipCodeMaintenanceModule,
        TipCodeMaintenanceTabsModule,
        TipCodeMaintenanceHeaderButtonRowModule
    ],
    
})

export class LoggedInUsersComponent extends LoggedInUsersCommonController implements OnInit, OnDestroy {

    loggedInUsersService: LoggedInUsersService;
    vari: any[];
    domain: LoggedInUsersDomain;
    messageDialogBoxService: MessageDialogBoxService;

    @ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(loggedInUsersService: LoggedInUsersService,
        loggedInUsersDomain: LoggedInUsersDomain,tipSharedService: TipSharedService
        
    ) {
        super("loggedInUsers", loggedInUsersDomain, tipSharedService);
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
