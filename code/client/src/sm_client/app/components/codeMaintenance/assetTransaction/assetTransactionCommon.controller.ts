import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import {TipSharedService} from "src/sm_client/app/sharedTools/tipSharedService.service";
import {AssetTransactionDomain} from "./assetTransaction.domain";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import { UIRouter} from "@uirouter/core";
import { map } from 'rxjs/operators';

export class AssetTransactionCommonController extends BaseComponentController {
    domain: AssetTransactionDomain;    

    constructor(name: string, angularDataService: AngularDataService, uiRouter: UIRouter, assetTransactionDomain: AssetTransactionDomain, tipSharedService: TipSharedService) {
        super(name, angularDataService, uiRouter, assetTransactionDomain, tipSharedService);
        this.domain = assetTransactionDomain;
    }

    navToListTab() {
        this.uiRouter.stateService.go('app.assettransaction.assettransactiongridview');
    }

    navToQueryTab() {
        this.uiRouter.stateService.go('app.assettransaction.assettransactionquery');
    }

    navToFormViewTab() {
        this.uiRouter.stateService.go('app.assettransaction.assettransactionformview');
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.currentRecordIndex = this.domain.gridStateInfo.selectedHeaderRowIndex;
        this.domain.dispatchEvent('RECORD_CHANGED');
    }

    queryGtAssetTrans( params ) {
       return  this.angularDataService.queryGtAssetTrans(params).pipe(map(response => response.body ))
    }
}