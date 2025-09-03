import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { DocumentManagementController } from "./documentManagement.controller";
import { DocumentManagementDomain } from "./documentManagement.domain";
import { DocumentManagementService } from "./documentManagement.service";


@Component({
    selector: 'document-management',
    templateUrl: './documentManagement.html',
    standalone: false
})
export class DocumentManagement extends DocumentManagementController implements OnInit, OnDestroy {

    constructor(angularDataService: AngularDataService,private domain: DocumentManagementDomain,private documentManagementService: DocumentManagementService, uiRouter: UIRouter, tipSharedService: TipSharedService ) {
        super('documentManagement', angularDataService, uiRouter, tipSharedService);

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
