import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { DefaultListsForCriteriaRequestDTO } from "src/sm_client/app/common/dataservice/dto/defaultListsForCriteriaRequestDTO.model";
import { GetAQLListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAQLListRequestDTO.model";
import { IpSetupUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/ipSetupUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root'
})
export class IpGlobalParamsService {

    constructor(private angularDataService: AngularDataService) {
    }

    
    getDescriptionListsData(params: DefaultListsForCriteriaRequestDTO) {
        return this.angularDataService.getDescriptionListsData(params).pipe(
            map(response => response.body)
        );
    }

    getAqlSampleList(params: GetAQLListRequestDTO) {
        return this.angularDataService.getAqlSampleList(params).pipe(
            map(response => response.body)
        );
    }

    saveUpdateIpSetupRecord(params: IpSetupUpdateRequestDTO) {
        return this.angularDataService.saveUpdateIpSetupRecord(params).pipe(
            map(response => response.body)
        );
    }
}