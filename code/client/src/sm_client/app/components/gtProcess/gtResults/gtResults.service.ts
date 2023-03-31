import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GtCalResultRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtCalResultRequestDTO.model";
import { GtCalResultResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtCalResultResponseDTO.model";
import { GtProcCalibPmResultsRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtProcCalibPmResultsRequestDTO.model";
import { StandardToolUsedResponseList } from "src/sm_client/app/common/dataservice/dto/standardToolUsedResponseList.model";
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import { SupplierNameResponseDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameResponseDTO.model";

@Injectable({
    providedIn: 'root',
})

export class GtResultsService {

    constructor(private angularDataService: AngularDataService) {

    }

    getSupplierName(params: SupplierNameRequestDTO): Observable<SupplierNameResponseDTO> {
        return this.angularDataService.getSupplierName(params)
            .pipe(map(response => response.body));
    }

    getGtStdToolsUsed(request: GtProcCalibPmResultsRequestDTO): Observable<StandardToolUsedResponseList> {
        return this.angularDataService.getGtStdToolsUsed(request)
            .pipe(map(response => response.body));
    }

    getGtCalResultList(request: GtCalResultRequestDTO): Observable<GtCalResultResponseDTO> {
        return this.angularDataService.getGtCalResultList(request)
            .pipe(map(response => response.body));
    }
}