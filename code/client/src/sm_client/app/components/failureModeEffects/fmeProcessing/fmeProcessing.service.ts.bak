import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { FmeTaskPlanListRequestDTO } from "src/sm_client/app/common/dataservice/dto/fmeTaskPlanListRequestDTO.model";
import { NcBaseDTO } from "src/sm_client/app/common/dataservice/dto/ncBaseDTO.model";

@Injectable({
    providedIn: 'root'
})
export class FmeProcessingService {
    constructor(private angularDataService: AngularDataService) {}

    getFmeTaskPlanList(params: FmeTaskPlanListRequestDTO) {
        return this.angularDataService.getFmeTaskPlanList(params).pipe(
            map(res => res.body)
        );
    }

    validateAssignToData(params: NcBaseDTO) {
        return this.angularDataService.validateAssignToData(params);
    }
}