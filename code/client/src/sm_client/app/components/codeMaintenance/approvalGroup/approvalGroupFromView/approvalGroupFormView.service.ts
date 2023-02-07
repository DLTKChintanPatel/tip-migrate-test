import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApprovalGroupSuppRelRequestDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupSuppRelRequestDTO.model";


@Injectable({
    providedIn: 'root'
})
export class ApprovalGroupFormViewService {

    constructor(private angularDataService: AngularDataService) {};


    getApprovalGroupSupplierAccessList(params: ApprovalGroupSuppRelRequestDTO) {
        return this.angularDataService
            .getApprovalGroupSupplierAccessList(params)
            .pipe(map(response => response.body));
    }

}