import { NavigationService } from "../../../../services/navigation.service";
import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { SrCategoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srCategoryListRequestDTO.model';
import { CodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/codeRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class VmrQueryBuildService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getSupplierList(params: SrCategoryListRequestDTO){
        return this.angularDataService.getSupplierList(params).pipe(
            map(response => response.body)
        );
    }
    
    getSupplierTypeList(params: CodeRequestDTO){
        return this.angularDataService.getSupplierTypeList(params).pipe(
            map(response => response.body)
        );
    }
}