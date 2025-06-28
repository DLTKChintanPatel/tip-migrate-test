import {map} from "rxjs/operators";
import {AngularDataService} from "../../../../../common/dataservice/angularDataService.service";
import {SecurityGroupSaveRequestDTO} from "../../../../../common/dataservice/dto/securityGroupSaveRequestDTO.model";
import {Injectable} from "@angular/core";
import {GSetupDTO} from "../../../../../common/dataservice/dto/gSetupDTO.model";

@Injectable({
    providedIn: 'root',
})

export class GlobalProductParametersService {
    constructor(private angularDataService: AngularDataService) {
    }

    saveOrUpdateSecurityGroup(params: SecurityGroupSaveRequestDTO) {
        return this.angularDataService.saveOrUpdateSecurityGroup(params).pipe(
            map(response => response.body)
        );
    }

    updateGSetup(params: GSetupDTO) {
        return this.angularDataService.updateGSetup(params).pipe(
            map(response => response.body)
        );
    }
}