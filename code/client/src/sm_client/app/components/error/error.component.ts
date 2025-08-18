import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/angular";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";


@Component({
	selector: 'error',
    templateUrl: './error.html'
  })
export class ErrorComponent extends BaseComponentController implements OnInit, OnDestroy {

    error: string;

    constructor(angularDataService: AngularDataService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super('error', angularDataService, navigationService, null, tipSharedService);

        this.subscribeToEventQueueService(tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
    }


    ngOnInit() : void {
        super.onInit();
        super.activate();
        this.error = this.tipSharedService.uiRouter.globals.params.data;
    }

    ngOnDestroy() : void {
        super.onDestroy();
    }

}
