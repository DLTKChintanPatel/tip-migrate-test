import { Injectable } from "@angular/core"
import { map } from "rxjs/operators"
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service"
import { AgentServersResponseDTO } from "../../../../common/dataservice/dto/agentServersResponseDTO.model"
import { MemoRequestDTO } from "../../../../common/dataservice/dto/memoRequestDTO.model"



@Injectable({
    providedIn: 'root'
})
export class BusinessUnitSetupDetailsService {
    constructor(private angularDataService: AngularDataService) {};


    getAllTimeZoneList() {
        return this.angularDataService.getAllTimeZoneList().pipe(
            map(response => response.body)
        )
    }

    refreshAgentServers() {
        return this.angularDataService.refreshAgentServers().pipe(
            map(response => response.body)
        )
    }

    removeAgentServers(params: AgentServersResponseDTO) {
        return this.angularDataService.removeAgentServers(params).pipe(
            map(response => response.body)
        )
    }

    getMemo(params: MemoRequestDTO) {
        return this.angularDataService.getMemoText(params).pipe(
            map(response => response.body)
        )
    }
}