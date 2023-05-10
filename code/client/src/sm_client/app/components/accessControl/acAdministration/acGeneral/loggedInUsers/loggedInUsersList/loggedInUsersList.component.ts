// LINT_TAG DEC3DD27AD463822A1543873732AA8188B3607533B708F54938366988F787AD1
'use strict';

import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import lodash from "lodash";
import { LoggedInUsersList } from "src/sm_client/app/common/dataservice/domain/loggedInUsersList.model";
import { LoggedInUsersRequestDTO } from "src/sm_client/app/common/dataservice/dto/loggedInUsersRequestDTO.model";
import { CodeMaintenanceGridInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { GenericCodeMaintenanceUtils } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import { GenericCodeMaintenanceListComponent } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component";
import { GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { LoggedInUsersDomain, LoggedInUsersDomainEventTypes } from "../loggedInUsers.domain";
import { LoggedInUsersCommonController } from "../loggedInUsersCommon.controller";
import { LoggedInUsersListService } from "./loggedInUsersList.service";


@Component({
    selector: 'logged-in-users-list',
    templateUrl: './loggedInUsersList.html'
})

export class LoggedInUsersListComponent extends LoggedInUsersCommonController implements OnInit, OnDestroy, AfterViewInit {

    loggedInUsersListService: LoggedInUsersListService;
    domain: LoggedInUsersDomain;
    vari: any[];

    currentAvg:number;
    currentPeak:number;
    weekAvg:number;
    weekPeak:number;
    monthAvg:number;
    monthPeak:number;
    totalUserCount: number;
    firstLoad : boolean;

    gridInfo: CodeMaintenanceGridInfo<LoggedInUsersList> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(loggedInUsersListService: LoggedInUsersListService,
        loggedInUsersDomain: LoggedInUsersDomain,
        tipSharedService: TipSharedService) {

        super("loggedInUsersList",  loggedInUsersDomain, tipSharedService);
        
        this.loggedInUsersListService = loggedInUsersListService;
        this.domain = loggedInUsersDomain;
        this.vari = this.tipSharedService.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOGGED_IN_USERS_GRID_CONTAINER; 
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOGGED_IN_USERS_GRID_GENERIC_NAME; 
        this.loadModuleLicenseUsageData();
        this.loadData();
        this.subscribeToEventQueueService(this.domain, "LOGGED_IN_USERS_REFRESH", () => {
            this.refreshLoggedInUsersList();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<LoggedInUsersList, LoggedInUsersDomainEventTypes>(this.gridInfo, this.angularDataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.loggedInUsersListService.getLoggedInUsersColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    loadData(): void {
        let params : LoggedInUsersRequestDTO = {
            "loginId": this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "showAllBu": this.domain.showAllBu,
        };
        this.loggedInUsersListService.getLoggedInUsersList(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.showWarningMessage(this.warningMessage);
            } else {
                if (data.loggedInUsersList) {
                    this.domain.originalGridData = data.loggedInUsersList;
                    this.domain.currentGridResults = lodash.cloneDeep(data.loggedInUsersList);
                } else {
                    this.domain.originalGridData = [];
                    this.domain.currentGridResults = [];
                }
                this.totalUserCount = this.domain.originalGridData.length;
                this.firstLoad = true;
            }
        });
    }

    refreshLoggedInUsersList(): void {
        this.loadData();
        this.loadModuleLicenseUsageData();
    }

    loadModuleLicenseUsageData(): void {
        this.loggedInUsersListService.getModuleLicenseUsageData().subscribe(data => {
            if (data["message"]) {
                this.warningMessage = data["message"];
                this.showWarningMessage(this.warningMessage);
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

