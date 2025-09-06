import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed, using Angular Router
import { Router, ActivatedRoute } from '@angular/router';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";
import { NavigationService } from '../../services/navigation.service';

@Component({
	selector: 'error',
    templateUrl: './error.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],  })
export class ErrorComponent extends BaseComponentController implements OnInit, OnDestroy {

    error: string;

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService, protected router: Router, private activatedRoute: ActivatedRoute) {
        super('error', angularDataService, navigationService, null, tipSharedService, router);

        this.subscribeToEventQueueService(tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
    }

    ngOnInit() : void {
        super.onInit();
        super.activate();
        // MIGRATION: Replace UI-Router params with Angular Router
        this.error = this.activatedRoute.snapshot.queryParams['data'] || this.activatedRoute.snapshot.params['data'];
    }

    ngOnDestroy() : void {
        super.onDestroy();
    }

}
