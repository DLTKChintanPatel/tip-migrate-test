import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { ApprGroupsRequestDTO } from "../../../../common/dataservice/dto/apprGroupsRequestDTO.model";







@Injectable({
    providedIn: 'root'
})
export class ApprovalGroupQueryService {

    constructor(private angularDataService: AngularDataService) {};

    findApprovalGroup(params: ApprGroupsRequestDTO) {
        return this.angularDataService.findApprovalGroup(params).pipe(
            map(response => response.body)
        );
    }


}