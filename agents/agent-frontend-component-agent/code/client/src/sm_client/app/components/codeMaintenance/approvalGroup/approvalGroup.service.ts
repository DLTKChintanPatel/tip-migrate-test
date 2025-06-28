import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApprGroupsRequestDTO } from "src/sm_client/app/common/dataservice/dto/apprGroupsRequestDTO.model";



@Injectable({
    providedIn: 'root'
})
export class ApprovalGroupService {
    constructor(private angularDataService: AngularDataService) {}

    updateApprovalGroup(params: ApprGroupsRequestDTO) {
        return this.angularDataService.updateApprovalGroup(params).pipe(
            map(response => response.body)
        )
    }
}