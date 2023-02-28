import DataService from "src/sm_client/app/common/dataservice/dataService";
import $log from 'hlog';
import { UIRouter } from "@uirouter/core";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { PurchasingDetailDomain } from "./purchasingDetail.domain";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { PurchasingDetailService } from "./purchasingDetail.service";
import lodash from "lodash";
import { map } from "rxjs/operators";

export class PurchasingDetailCommonController extends BaseComponentController {
    domain: PurchasingDetailDomain;
    purchasingDetailService: PurchasingDetailService;
    constructor(name: string, dataService: DataService, uiRouter: UIRouter, purchasingDetailDomain: PurchasingDetailDomain, tipSharedService: TipSharedService, purchasingDetailService: PurchasingDetailService) {
        super(name, dataService, uiRouter, purchasingDetailDomain, tipSharedService);
        this.domain = purchasingDetailDomain;
        this.purchasingDetailService = purchasingDetailService;
    }

    navToTab(tabName: string) {
        let tab = this.domain.getTabInfoList().find((tab: TabInfo) => tab.name == tabName);
        if (tab) {
            this.uiRouter.stateService.go(tab.url);
        }
    }

    selectPOLine(rowData) {
        if(rowData) {
            this.purchasingDetailService.origPoLine = lodash.cloneDeep(rowData);
            this.purchasingDetailService.purchaseData.poNumber = rowData.poNumber;
            this.purchasingDetailService.purchaseData.releaseNumber = rowData.releaseNumber;
            this.purchasingDetailService.purchaseData.poLine = rowData.poLine;
            this.purchasingDetailService.purchaseData.businessUnit = rowData.businessUnit;
            this.getPurchaseLineData(rowData);
        }
    }

    getPurchaseLineData(rowData) {
        this.purchasingDetailService.getPurchaseLineData(rowData).subscribe(() => {
            if (rowData.businessUnit != this.userData.businessUnit) {
                this.getMenuItemAccessMap(rowData).subscribe(() => {
                    this.setUserCanEditWithCBUMenuAccess(rowData);
                    //this.pdService.scope.$broadcast('PO_RECORD_CHANGED');
                    this.domain.dispatchEvent('PO_RECORD_CHANGED');
                });
            } else {
                this.purchasingDetailService.userCanEdit = this.userData.menuAccessMap.RIfrmRiPoLineItem2.accessType == "E";
                this.purchasingDetailService.canDelete = this.purchasingDetailService.userCanEdit; //TODO
                //this.pdService.scope.$broadcast('PO_RECORD_CHANGED');
                this.domain.dispatchEvent('PO_RECORD_CHANGED');
            }
        });
    }

    getMenuItemAccessMap(rowData) {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": rowData.businessUnit
        };
        return this.purchasingDetailService.getMenuItemAccessMap(params).pipe(map(data => {
            this.domain.businessUnitToMenuItemAcessMap[rowData.businessUnit] = data.menuAccessMap; //TODO
            this.setUserCanEditWithCBUMenuAccess(rowData);
            //this.pdService.scope.$broadcast('PO_RECORD_CHANGED');
            this.domain.dispatchEvent('PO_RECORD_CHANGED');
        }));
    }

    setUserCanEditWithCBUMenuAccess(rowData) {
        let menuAccessMap = this.domain.businessUnitToMenuItemAcessMap[rowData.businessUnit];
        this.purchasingDetailService.userCanEdit = this.userData.menuAccessMap.RIfrmRiPoLineItem2.accessType == "E" && lodash.get(menuAccessMap, "RIfrmRiPoLineItem2.accessType", "N") == "E";
    }

    needUpdate(source) {
        $log.info('needUpdate: ' + source);
        if ( this.purchasingDetailService.userCanEdit ) {
            this.purchasingDetailService.canSave = true;
        } else {
            this.purchasingDetailService.canSave = false;
        }
        $log.info("canSave: " + this.purchasingDetailService.canSave);
    }

    // inspReqClick() {
    //     if (this.pdService.riSetupData.poInspRequiredValidate == 'M') {
    //         this.warningMessage = this.vari[0].CONFIRM_INSP_REQUIRED;
    //         angular.element("#warnPoInspRequired").modal("show");
    //     }
    // }
}