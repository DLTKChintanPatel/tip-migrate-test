import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";


@Injectable({
    providedIn: 'root'
})
export class SourceIdentificationService {
    constructor(private angularDataService: AngularDataService) {}

    getInitiatedCritData(params){
        let userData = this.angularDataService.getUser().getUserData();
        let request = {
            "risn": params.riRecord.risn,
            "supplier": params.riRecord.supplier,
            "siteCode":params.riRecord.siteCode,
            "businessUnit": userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit,
            "whoModified":userData.loginId,
            "poNumber": params.riRecord.poNumber,
            "poLine": params.riRecord.lineNumber,
            "releaseNum": params.riRecord.releaseNum,
            "partNumber": params.riRecord.partNumber,
            "partRevision": params.riRecord.partRevision,
            "manufacturer":params.riRecord.manufacturer,
            "inspStatus": params.riRecord.inspStatus,
            "reinspect": params.riRecord.reinspect,
            "lotQty": params.riRecord.lotQty,
            "allowRiUseCriteriaStatus": userData.consolidatedSecurityGroup.allowRiUseCriteriaStatus,
            "serials": params.serials

        }
        return this.angularDataService.getInitiatedCritData(request).pipe(
            map(response => response.body)
        );

    }

}