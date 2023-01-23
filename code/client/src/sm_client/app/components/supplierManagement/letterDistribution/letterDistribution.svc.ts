// LINT_TAG EC95E5C8A281397F594E37344A6B71BBB7F2B8DA0FE77DFB47013B3DFB1FC1F6
'use strict';
import { Injectable } from "@angular/core";
import { map } from 'rxjs/operators';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { CodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/codeRequestDTO.model";
import { SaveOrUpdateSrLetterDistributionRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveOrUpdateSrLetterDistributionRequestDTO.model";
import { SrCategoryListRequestDTO } from "src/sm_client/app/common/dataservice/dto/srCategoryListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class LetterDistributionService {
    constructor(private angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
    
    deleteOrReactivateLetterDistributionRecord(request: SaveOrUpdateSrLetterDistributionRequestDTO) {
        return this.angularDataService.saveOrUpdateSrLetterDistribution(request).pipe(map(response => response.body));
    }

    getLetterSetupTypes(request: BaseRequestDTO) {
        return this.angularDataService.getLetterSetupList(request).pipe(map(response => response.body));
    }
    
    getSupplierTypeList(request: CodeRequestDTO) {
        return this.angularDataService.getSupplierTypeList(request).pipe(map(response => response.body));
    }
    
    getsrCategoryList(request: SrCategoryListRequestDTO) {
        return this.angularDataService.getSupplierList(request).pipe(map(response => response.body));
    }
}