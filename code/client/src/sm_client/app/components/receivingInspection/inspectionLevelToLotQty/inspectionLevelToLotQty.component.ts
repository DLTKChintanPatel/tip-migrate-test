import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { InspectionLevelToLotQtyCommonController } from "./inspectionLevelToLotQtyCommon.controller";
import { InspectionLevelToLotQtyDomain } from "./inspectionLevelToLotQty.domain";
import { InspectionLevelToLotQtyService } from "./inspectionLevelToLotQty.service";
import lodash from "lodash";

@Component({
    selector: 'inspection-level-to-lot-qty',
    templateUrl: './inspectionLevelToLotQty.html',
})

export class InspectionLevelToLotQty extends InspectionLevelToLotQtyCommonController implements OnInit, OnDestroy{
    inspectionLevelToLotQtyService: InspectionLevelToLotQtyService;
    dataService: DataService;
    domain: InspectionLevelToLotQtyDomain;
    uiRouter: UIRouter;
    vari: any[];

    constructor(inspectionLevelToLotQtyService: InspectionLevelToLotQtyService, dataService: DataService, inspectionLevelToLotQtyDomain: InspectionLevelToLotQtyDomain,
                uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("inspectionLevelToLotQty", dataService, uiRouter, inspectionLevelToLotQtyDomain, tipSharedService);
        
        this.inspectionLevelToLotQtyService = inspectionLevelToLotQtyService;
        this.dataService = dataService;
        this.domain = inspectionLevelToLotQtyDomain;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        if (!this.vari) {
            this.initLanguage();
        }

        super.activate();
        let self = this;
    
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.dataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, 'tip:logout', (event) => {
            $log.info("InspectionLevelToLotQty tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (lodash.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
        this.validateUnAuthorizedAccess("MDfrmInspLevelToLotQty953", "NOT_AUTHORIZED");
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}