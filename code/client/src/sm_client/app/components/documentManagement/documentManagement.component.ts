import { Component, OnDestroy, OnInit } from "@angular/core";
// MIGRATION: Replacing UI-Router with NavigationService
// import { UIRouter } from "@uirouter/core";
import { NavigationService } from "../../../../../services/navigation.service";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { DocumentManagementController } from "./documentManagement.controller";
import { DocumentManagementDomain } from "./documentManagement.domain";
import { DocumentManagementService } from "./documentManagement.service";


@Component({
	selector: 'document-management',
    templateUrl: './documentManagement.html'
  })
export class DocumentManagement extends DocumentManagementController implements OnInit, OnDestroy {

    constructor(angularDataService: AngularDataService,private domain: DocumentManagementDomain,private documentManagementService: DocumentManagementService, navigationService: NavigationService, tipSharedService: TipSharedService ) {
        super('documentManagement', angularDataService, navigationService, tipSharedService);

        this.subscribeToEventQueueService(tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

}
