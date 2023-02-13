import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { SrCategoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srCategoryListRequestDTO.model';
import { CodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/codeRequestDTO.model';
import { ViewMonthlyResultsService } from '../viewMonthlyResults.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { MessageDialogBoxAngularService } from 'src/sm_client/app/components/messageDialogBoxAngular/messageDialogBoxAngular.service';

@Injectable({
    providedIn: 'root',
})

export class VmrQueryBuildService {
    angularDataService: AngularDataService;
    dataService: DataService
    messageDialogBoxAngularService: MessageDialogBoxAngularService;

    
    constructor(angularDataService: AngularDataService, dataService: DataService, messageDialogBoxAngularService: MessageDialogBoxAngularService) {
        this.angularDataService = angularDataService;
    }

    //response SrCategoryListResponseDTO
    getSupplierList(params: SrCategoryListRequestDTO){
        return this.angularDataService.getSupplierList(params).pipe(
            map(response => response.body)
        );
    }
    
    //response SupplierTypeListingResponseDTO
    getSupplierTypeList(params: CodeRequestDTO){
        return this.angularDataService.getSupplierTypeList(params).pipe(
            map(response => response.body)
        );
    }
}