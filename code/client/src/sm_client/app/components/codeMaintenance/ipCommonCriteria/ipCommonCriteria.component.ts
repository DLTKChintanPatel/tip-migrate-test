import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/angular";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { IpCommonCriteriaDomain } from "./ipCommonCriteria.domain";
import { IpCommonCriteriaService } from "./ipCommonCriteria.service";
import { IpCommonCriteriaController } from "./ipCommonCriteriaController";



@Component({
	selector: 'ip-common-criteria',
    templateUrl: './ipCommonCriteria.html'
  })
export class IpCommonCriteria extends IpCommonCriteriaController implements OnInit, OnDestroy {

    ipCommonCriteriaService: IpCommonCriteriaService;
    ipCommonCriteriaDomain: IpCommonCriteriaDomain;
    tipSharedService: TipSharedService;

    constructor(ipCommonCriteriaService: IpCommonCriteriaService, dataService: DataService,
        ipCommonCriteriaDomain: IpCommonCriteriaDomain,
        uiRouter : UIRouter, tipSharedService: TipSharedService) {
        super("ipCommonCriteria",dataService, uiRouter, ipCommonCriteriaDomain, tipSharedService, ipCommonCriteriaService);
        
        this.ipCommonCriteriaService = ipCommonCriteriaService;

        this.ipCommonCriteriaDomain.requiredToolsList = [];
        this.ipCommonCriteriaDomain.requiredToolChanged = false;
        this.ipCommonCriteriaDomain.allAttachmentBarSettings = [];

        this.subscribeToEventQueueService(tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.dataService.returnLanguage();
        });

        
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

}