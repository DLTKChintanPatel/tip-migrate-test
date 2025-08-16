import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../../../common/dataservice/angularDataService.service";
import { UpdateAgentStatusViewRequestDTO } from "../../../../../../common/dataservice/dto/updateAgentStatusViewRequestDTO.model";


@Injectable({
    providedIn: 'root'
})
export class OptionsService {
    constructor(private angularDataService: AngularDataService) {};

    saveAgentsInfo(params: UpdateAgentStatusViewRequestDTO) {
        return this.angularDataService.saveAgentsInfo(params).pipe(
            map(response => response.body)
        )
    }

}