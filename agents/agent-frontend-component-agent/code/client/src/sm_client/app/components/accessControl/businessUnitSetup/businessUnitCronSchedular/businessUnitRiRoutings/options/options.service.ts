import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { DbConnectionRequestDTO } from "src/sm_client/app/common/dataservice/dto/dbConnectionRequestDTO.model";
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";




@Injectable({
    providedIn: 'root'
})
export class OptionsService {

    constructor(private angularDataService: AngularDataService) {};

    testDbConnection(params: DbConnectionRequestDTO) {
        return this.angularDataService.testDbConnection(params).pipe(
            map(response => response.body)
        )
    }

    saveAgentsInfo(params: UpdateAgentStatusViewRequestDTO) {
        return this.angularDataService.saveAgentsInfo(params).pipe(
            map(response => response.body)
        )
    }
}