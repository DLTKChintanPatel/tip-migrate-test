import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "../../../../common/dataservice/dto/baseRequestDTO.model";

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