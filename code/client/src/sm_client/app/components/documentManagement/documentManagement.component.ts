import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import DataService from "../../common/dataservice/dataService";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { DocumentManagementController } from "./documentManagement.controller";
import { DocumentManagementDomain } from "./documentManagement.domain";
import { DocumentManagementService } from "./documentManagement.service";


@Component({
	selector: 'document-management',
    templateUrl: './documentManagement.html'
  })
export class DocumentManagement extends DocumentManagementController implements OnInit, OnDestroy {

    constructor(dataService: DataService,private domain: DocumentManagementDomain,private documentManagementService: DocumentManagementService, uiRouter: UIRouter, tipSharedService: TipSharedService ) {
        super('documentManagement', dataService, uiRouter, tipSharedService);

        this.subscribeToEventQueueService(tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.dataService.returnLanguage();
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