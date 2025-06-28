import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { Observable } from "rxjs";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { FindFormProjectListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormProjectListRequestDTO.model";
import { PartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/partNumberRequestDTO.model";
import { PartNumberResponseDTO } from "src/sm_client/app/common/dataservice/dto/partNumberResponseDTO.model";
import { FindFormProjectListResponseDTO } from "src/sm_client/app/common/dataservice/dto/findFormProjectListResponseDTO.model";

@Injectable({
    providedIn: "root"
})
export class RskIdentificationService1 {
    constructor ( private angularDataService: AngularDataService) {
    }

    getProjectList(params: FindFormProjectListRequestDTO) : Observable<FindFormProjectListResponseDTO> {
        return this.angularDataService.getProjectList(params);
    }

    validatePO(params: PartNumberRequestDTO) : Observable<PartNumberResponseDTO> {
        return this.angularDataService.validatePO(params).pipe(
            map(res => res.body)
        );
    }

}