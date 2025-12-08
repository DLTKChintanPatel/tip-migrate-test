import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { SaveIpCommonCriteriaRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveIpCommonCriteriaRequestDTO.model";
import { ValidatePermissionToDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/validatePermissionToDeleteRequestDTO.model";
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { QueryIpCommonCriteriaRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryIpCommonCriteriaRequestDTO.model";
import { FindFormIpCommonCriteriaResponseDTO } from "src/sm_client/app/common/dataservice/dto/findFormIpCommonCriteriaResponseDTO.model";
import { Observable } from "rxjs";

@Injectable({
    providedIn : 'root'
})
export class IpCommonCriteriaService {

    constructor(private angularDataService: AngularDataService) {}

    getIpSetup(params) {
        return this.angularDataService.getIpSetup().pipe(
            map(response => response.body)
        );
    }
    
    queryIpCommonCriteria(params: QueryIpCommonCriteriaRequestDTO): Observable<FindFormIpCommonCriteriaResponseDTO> {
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

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params ).pipe(
            map(res => res.body)
        );
    }
}