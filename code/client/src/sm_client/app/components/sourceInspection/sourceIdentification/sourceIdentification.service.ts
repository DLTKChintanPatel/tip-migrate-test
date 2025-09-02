import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { SerialNumberRangeRequestDTO } from "src/sm_client/app/common/dataservice/dto/serialNumberRangeRequestDTO.model";
import { SiIdentificationRequestDTO } from "src/sm_client/app/common/dataservice/dto/siIdentificationRequestDTO.model";
import { SiInitiateRequestDTO } from "src/sm_client/app/common/dataservice/dto/siInitiateRequestDTO.model";
import { ValidateSerialNumbersRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateSerialNumbersRequestDTO.model";

@Injectable({
    providedIn: 'root'
})
export class SourceIdentificationService {
    constructor(private angularDataService: AngularDataService) {}

    getInitiatedCritData(params){
        let userData = this.angularDataService.getUser().getUserData();
        let request: SiInitiateRequestDTO = {
            "risn": params.riRecord.risn,
            "supplier": params.riRecord.supplier,
            "siteCode": params.riRecord.siteCode,
            "businessUnit": userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit,
            "whoModified": userData.loginId,
            "poNumber": params.riRecord.poNumber,
            "poLine": params.riRecord.lineNumber,
            "releaseNum": params.riRecord.releaseNum,
            "partNumber": params.riRecord.partNumber,
            "partRevision": params.riRecord.partRevision,
            "manufacturer": params.riRecord.manufacturer,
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

    unlockSourceInspection(params: SiIdentificationRequestDTO, cleanUp) {
        return this.angularDataService.unlockSourceInspection(params, cleanUp).pipe(
            map(response => response.body)
        )
    }

    lockSourceInspection(params: SiIdentificationRequestDTO) {
        return this.angularDataService.lockSourceInspection(params).pipe(
            map(response => response.body)
        )
    }
    
    getSerialNumberRange(params: SerialNumberRangeRequestDTO) {
        return this.angularDataService.getSerialNumberRange(params).pipe(
            map(response => response.body)
        )
    }

    validateSerialNumbers(params: ValidateSerialNumbersRequestDTO) {
        return this.angularDataService.validateSerialNumbers(params).pipe(
            map(response => response.body)
        )
    }

}