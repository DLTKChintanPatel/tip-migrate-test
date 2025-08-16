import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { ApprovalGroupSuppRelRequestDTO } from "../../../../common/dataservice/dto/approvalGroupSuppRelRequestDTO.model";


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