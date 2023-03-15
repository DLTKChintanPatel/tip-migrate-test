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

@Component({
    selector: 'logged-in-users',
    templateUrl: './loggedInUsers.html'
})

export class LoggedInUsers extends BaseComponentController implements OnInit, OnDestroy {

    loggedInUsersService: LoggedInUsersService;
    dataService: DataService;
    vari: any[];
    domain: LoggedInUsersDomain;
    messageDialogBoxService: MessageDialogBoxService;
    uiRouter: UIRouter;
    @ViewChild(GenericCodeMaintenanceHeaderButtonRowComponent) headerButtonRowComponent: GenericCodeMaintenanceHeaderButtonRowComponent;

    constructor(loggedInUsersService: LoggedInUsersService,
        dataService: DataService,
        loggedInUsersDomain: LoggedInUsersDomain,
        messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService,
        @Inject('$rootScope') rootScope: any
    ) {
        super("loggedInUsers", dataService, uiRouter, loggedInUsersDomain, tipSharedService);
        this.domain = loggedInUsersDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.loggedInUsersService = loggedInUsersService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;
        this.rootScope = rootScope;

    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    
    refresh() {
        //this.rootScope.$broadcast('LOGGED_IN_USERS_REFRESH');
        this.domain.dispatchEvent('LOGGED_IN_USERS_REFRESH');
    }
    
}
