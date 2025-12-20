import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import {TipSharedService} from "src/sm_client/app/sharedTools/tipSharedService.service";
import {AssetTransactionDomain} from "./assetTransaction.domain";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from 'rxjs/operators';
import { NavigationService } from "src/sm_client/app/services/navigation.service";
import { Router } from "@angular/router";

export class AssetTransactionCommonController extends BaseComponentController {
    domain: AssetTransactionDomain;    

    constructor(name: string, angularDataService: AngularDataService, navigationService: NavigationService, assetTransactionDomain: AssetTransactionDomain, tipSharedService: TipSharedService, protected router: Router) {
        super(name, angularDataService, navigationService, assetTransactionDomain, tipSharedService, router);
        this.domain = assetTransactionDomain;
    }

    navToListTab() {
        this.navigate(['/app/assettransaction/assettransactiongridview']);
    }

    navToQueryTab() {
        this.navigate(['/app/assettransaction/assettransactionquery']);
    }

    navToFormViewTab() {
        this.navigate(['/app/assettransaction/assettransactionformview']);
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