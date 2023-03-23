// LINT_TAG 3B0AB3091FC899C66E76BC1A9D8B72FA658D950FD03B55FC564F4371074FD864
'use strict';

import { Component, Inject, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { GenericCodeMaintenanceHeaderButtonRowComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.component";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { LoggedInUsersDomain } from "./loggedInUsers.domain";
import { LoggedInUsersService } from "./loggedInUsers.service";
import { LoggedInUsersCommonController } from "./loggedInUsersCommon.controller";

@Component({
    selector: 'logged-in-users',
    templateUrl: './loggedInUsers.html'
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
        this.userData = this.tipSharedService.dataService.getUser().getUserData();
        this.loggedInUsersService = loggedInUsersService;
        this.vari = this.tipSharedService.dataService.returnLanguage();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    
    refresh(): void  {
        //this.rootScope.$broadcast('LOGGED_IN_USERS_REFRESH');
        this.domain.dispatchEvent('LOGGED_IN_USERS_REFRESH');
    }
    
}
