import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import $log from 'hlog';
import { InspectionLevelToLotQtyCommonController } from "./inspectionLevelToLotQtyCommon.controller";
import { InspectionLevelToLotQtyDomain } from "./inspectionLevelToLotQty.domain";
import { InspectionLevelToLotQtyService } from "./inspectionLevelToLotQty.service";
import lodash from "lodash";

@Component({
    selector: 'inspection-level-to-lot-qty',
    templateUrl: './inspectionLevelToLotQty.html',
    standalone: false
})

export class InspectionLevelToLotQty extends InspectionLevelToLotQtyCommonController implements OnInit, OnDestroy{
    inspectionLevelToLotQtyService: InspectionLevelToLotQtyService;
    angularDataService: AngularDataService;
    domain: InspectionLevelToLotQtyDomain;
    uiRouter: UIRouter;
    vari: any[];

    constructor(inspectionLevelToLotQtyService: InspectionLevelToLotQtyService, angularDataService: AngularDataService, inspectionLevelToLotQtyDomain: InspectionLevelToLotQtyDomain,
                uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("inspectionLevelToLotQty", angularDataService, uiRouter, inspectionLevelToLotQtyDomain, tipSharedService);
        
        this.inspectionLevelToLotQtyService = inspectionLevelToLotQtyService;
        this.angularDataService = angularDataService;
        this.domain = inspectionLevelToLotQtyDomain;
        this.uiRouter = uiRouter;
        this.vari = this.angularDataService.languageObject;
    }

    ngOnInit(): void {
        super.onInit();
        if (!this.vari) {
            this.initLanguage();
        }

        super.activate();
        let self = this;
    
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            self.vari = self.angularDataService.returnLanguage();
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