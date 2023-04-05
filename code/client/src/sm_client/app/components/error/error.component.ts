import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/angular";
import DataService from "../../common/dataservice/dataService";
import { TipSharedService } from "../../sharedTools/tipSharedService.service";
import BaseComponentController from "../baseComponent.controller";


@Component({
	selector: 'error',
    templateUrl: './error.html'
  })
export class ErrorComponent extends BaseComponentController implements OnInit, OnDestroy {

    error: string;

    constructor(dataService: DataService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super('error', dataService, uiRouter, null, tipSharedService);

        this.subscribeToEventQueueService(tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.dataService.returnLanguage();
        });
    }


    ngOnInit() : void {
        super.onInit();
        super.activate();

    }

    ngOnDestroy() : void {
        super.onDestroy();
    }

}