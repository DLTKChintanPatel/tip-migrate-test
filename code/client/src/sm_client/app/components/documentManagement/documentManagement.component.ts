import { Router, RouterModule } from '@angular/router';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from '../../services/navigation.service';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import { DocumentManagementController } from "./documentManagement.controller";
import { DocumentManagementDomain } from "./documentManagement.domain";
import { DocumentManagementService } from "./documentManagement.service";

@Component({
	selector: 'document-management',
    templateUrl: './documentManagement.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        FormsModule
    ],  })
export class DocumentManagement extends DocumentManagementController implements OnInit, OnDestroy {

    constructor(angularDataService: AngularDataService,private domain: DocumentManagementDomain,private documentManagementService: DocumentManagementService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router ) {
        super('documentManagement', angularDataService, navigationService, tipSharedService, router);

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
