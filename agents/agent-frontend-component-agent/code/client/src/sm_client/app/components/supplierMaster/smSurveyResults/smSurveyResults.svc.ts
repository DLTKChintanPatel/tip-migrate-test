import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { FindFormSurveyApprovalListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormSurveyApprovalListRequestDTO.model";
import { VendorSurveyCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/vendorSurveyCreateOrUpdateRequestDTO.model";
import { VendorSurveyRequestDTO } from "src/sm_client/app/common/dataservice/dto/vendorSurveyRequestDTO.model";


@Injectable({
    providedIn: "root"
})
export class SmSurveyResultsService {
    constructor ( private angularDataService: AngularDataService) {
    }

    getSurveyRecord(params: VendorSurveyRequestDTO) {
        return this.angularDataService.getSurveyRecord(params).pipe(map(result => result.body));
    }

    saveSurveyRecord(params: VendorSurveyCreateOrUpdateRequestDTO) {
        return this.angularDataService.saveSurveyRecord(params).pipe(map(result => result.body));
    }

    findSurveyApprovalList(params: FindFormSurveyApprovalListRequestDTO) {
        return this.angularDataService.findSurveyApprovalList(params);
    }
}