import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import { ApprGroupsRequestDTO } from "../../../common/dataservice/dto/apprGroupsRequestDTO.model";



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