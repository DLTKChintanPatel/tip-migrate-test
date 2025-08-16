import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../../../common/dataservice/angularDataService.service";
import { FindSupplierRequestDTO } from "../../../../../../common/dataservice/dto/findSupplierRequestDTO.model";
import { SrCategoryListRequestDTO } from "../../../../../../common/dataservice/dto/srCategoryListRequestDTO.model";
import { UpdateAgentStatusViewRequestDTO } from "../../../../../../common/dataservice/dto/updateAgentStatusViewRequestDTO.model";


@Injectable({
    providedIn: 'root'
})
export class CalculateSrService {
    constructor(private angularDataService: AngularDataService) {};

    getSupplierList(params: SrCategoryListRequestDTO) {
        return this.angularDataService.getSupplierList(params).pipe(
            map(response => response.body)
        )
    }

    saveAgentsInfo(params: UpdateAgentStatusViewRequestDTO) {
        return this.angularDataService.saveAgentsInfo(params).pipe(
            map(response => response.body)
        )
    }

    findSupplierList(params: FindSupplierRequestDTO) {
        return this.angularDataService.findSupplierList(params)
    }
}