// LINT_TAG 3B0AB3091FC899C66E76BC1A9D8B72FA658D950FD03B55FC564F4371074FD864
'use strict';

import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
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
        uiRouter: UIRouter, tipSharedService: TipSharedService
    ) {
        super("loggedInUsers", dataService, uiRouter, loggedInUsersDomain, tipSharedService);
        this.domain = loggedInUsersDomain;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.loggedInUsersService = loggedInUsersService;
        this.vari = this.dataService.returnLanguage();
        this.uiRouter = uiRouter;

    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    /*
    constructor(name, dataService, loggedInUsersDomain, loggedInUsersService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);

        this.dataService = dataService;
        this.loggedInUsersService = loggedInUsersService;
        this.scope = $scope;
        this.domain = loggedInUsersDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.timeout = $timeout;
        this.$state = $state;
        this.$stateParams = $stateParams;

        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();

        if (this.userData.menuAccessMap.ACfrmGMotd326.accessType == 'E') {
            this.domain.accessType = 'E';
        } else {
            this.domain.accessType = 'V';
        }

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "auditident tip:logout", event );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );
    }
    */


    /*
    // navigation
    allowPrev() {
        return ((this.domain.currentRecordIndex > 0) ? true : false);
    }

    allowNext() {
        if (this.domain.loggedInUsersListGridData) {
            return (this.domain.currentRecordIndex < (this.domain.currentGridResults.length - 1));
        }
        return false;
    }

    //navigation
    previous() {
        if (this.domain.loggedInUsersListGridData && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.changeRecord();
        }
    }

    next() {
        if (this.domain.loggedInUsersListGridData && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.changeRecord();
        }
    }

    first() {
        if (this.domain.loggedInUsersListGridData && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.changeRecord();
        }
    }

    last() {
        if (this.domain.loggedInUsersListGridData && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.changeRecord();
        }
    }

    changeRecord() {
        this.domain.selectedRow = this.domain.currentGridResults[this.domain.currentRecordIndex];
        this.domain.origRow = angular.copy(this.domain.selectedRow);
        this.scope.$broadcast('LOGGED_IN_USERS_CHANGED');
    }

    refresh() {
        this.scope.$broadcast('LOGGED_IN_USERS_REFRESH');
    }

    */

}
