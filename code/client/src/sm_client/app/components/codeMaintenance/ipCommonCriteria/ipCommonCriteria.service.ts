import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { SaveIpCommonCriteriaRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveIpCommonCriteriaRequestDTO.model";
import { ValidatePermissionToDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/validatePermissionToDeleteRequestDTO.model";
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';

@Injectable({
    providedIn : 'root'
})
export class IpCommonCriteriaService {

    constructor(private angularDataService: AngularDataService) {}

    getIpSetup(params) {
        return this.angularDataService.getIpSetup(params).pipe(
            map(response => response.body)
        );
    }

    queryIpCommonCriteria(params) {
        return this.angularDataService.queryIpCommonCriteria(params).pipe(
            map(response => response.body)
        );
    }

    saveIpCommonCriteria(params: SaveIpCommonCriteriaRequestDTO) {
        return this.angularDataService.saveIpCommonCriteria(params).pipe(
            map(response => response.body)
        );
    }

    deleteIpCommonCriteria(params) {
        return this.angularDataService.deleteIpCommonCriteria(params).pipe(
            map(response => response.body)
        );
    }

    getRequiredToolsGridList(params) {
        return this.angularDataService.getIpCriteriaReqToolList(params).pipe(
            map(response => response.body)
        );
    }

    validatePermissionToDelete(params: ValidatePermissionToDeleteRequestDTO) {
        return this.angularDataService.validatePermissionToDelete(params).pipe(
            map(response => response.body)
        );
    }

}