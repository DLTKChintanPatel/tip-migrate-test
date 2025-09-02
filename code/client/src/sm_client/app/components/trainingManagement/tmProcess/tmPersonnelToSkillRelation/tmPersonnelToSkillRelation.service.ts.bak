import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";

@Injectable({
    providedIn: 'root'
})
export class TmPersonnelToSkillRelationService {
    constructor(private angularDataService: AngularDataService) {}

    getTmPwadmin(params: BaseRequestDTO) {
        return this.angularDataService.getTmPwadmin(params).pipe(
            map(res => res.body)
        );
    }
}