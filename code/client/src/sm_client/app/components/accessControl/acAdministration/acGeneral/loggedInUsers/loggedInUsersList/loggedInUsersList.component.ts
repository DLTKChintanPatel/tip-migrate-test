// LINT_TAG DEC3DD27AD463822A1543873732AA8188B3607533B708F54938366988F787AD1
'use strict';

import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { TempEmptyModel } from "src/sm_client/app/common/dataservice/domain/tempEmptyModel.model";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { CodeMaintenanceGridInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { GenericCodeMaintenanceUtils } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import { GenericCodeMaintenanceListComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { LoggedInUsersDomain, LoggedInUsersDomainEventTypes } from "../loggedInUsers.domain";
import { LoggedInUsersListService } from "./loggedInUsersList.service";


@Component({
    selector: 'logged-in-users-list',
    templateUrl: './loggedInUsersList.html'
})

export class LoggedInUsersList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {

    loggedInUsersListService: LoggedInUsersListService;
    domain: LoggedInUsersDomain;
    dataService: DataService;
    vari: any[];
    messageDialogBoxService: MessageDialogBoxService;

    currentAvg:any;
    currentPeak:any;
    weekAvg:any;
    weekPeak:any;
    monthAvg:any;
    monthPeak:any;
    totalUserCount: number;
    firstLoad : boolean;

    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(loggedInUsersListService: LoggedInUsersListService,
        dataService: DataService,
        loggedInUsersDomain: LoggedInUsersDomain,
        uiRouter: UIRouter,
        tipSharedService: TipSharedService, 
        messageDialogBoxService: MessageDialogBoxService
        ) {
        super("loggedInUsersList", dataService, uiRouter, loggedInUsersDomain, tipSharedService);
        
        this.loggedInUsersListService = loggedInUsersListService;
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOGGED_IN_USERS_GRID_CONTAINER; // todo: 've to change 
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOGGED_IN_USERS_GRID_GENERIC_NAME; // todo: 've to change
        
        this.domain = loggedInUsersDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        
        this.vari = this.dataService.languageObject;
        this.loadModuleLicenseUsageData();
        this.loadData();
    }

    ngOnInit(): void {
        super.onInit();
        this.subscribeToEventQueueService(this.domain, "LOGGED_IN_USERS_REFRESH", () => {
            this.refreshLoggedInUsersList();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TempEmptyModel, LoggedInUsersDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.loggedInUsersListService.getLoggedInUsersColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    refresh() {
          
    }
    
    loadData() {
        let params = {
            "loginId": this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "showAllBu": this.domain.showAllBu,
        };
        this.loggedInUsersListService.getLoggedInUsersList(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.loggedInUsersList) {
                    this.domain.originalGridData = data.loggedInUsersList;
                } else {
                    this.domain.originalGridData = [];
                }
                this.totalUserCount = this.domain.originalGridData.length;
                this.firstLoad = true;
            }
        });
    }

    refreshLoggedInUsersList() {
        this.loadData();
        this.loadModuleLicenseUsageData();
    }

    
   
    loadModuleLicenseUsageData() {
        this.loggedInUsersListService.getModuleLicenseUsageData().subscribe(data => {
            if (data["message"]) {
                this.warningMessage = data["message"];
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.currentAvg = data["currentAvg"];
                this.currentPeak = data["currentPeak"];
                this.weekAvg = data["weekAvg"];
                this.weekPeak = data["weekPeak"];
                this.monthAvg = data["monthAvg"];
                this.monthPeak = data["monthPeak"];
            }
        });
    }
    


}

