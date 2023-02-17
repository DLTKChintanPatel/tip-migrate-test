import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { RiCommonCritQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/riCommonCritQueryRequestDTO.model";


@Injectable({
    providedIn: 'root'
})
export class RiCommonCriteriaQueryService {
    constructor (private angularDataService: AngularDataService ) {}

    getRiCommonCriteriaList(request: RiCommonCritQueryRequestDTO){
        return this.angularDataService.getRiCommonCriteriaList(request);
    }

}

