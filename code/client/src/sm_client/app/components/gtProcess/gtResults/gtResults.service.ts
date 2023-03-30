import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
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
}