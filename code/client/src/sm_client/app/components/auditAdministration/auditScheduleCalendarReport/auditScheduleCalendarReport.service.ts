import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AmTypeToCommCritAuditListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/amTypeToCommCritAuditListRequestDTO.model';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class AuditScheduleCalendarReportService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    AmTypeToCommCritAuditList(params: AmTypeToCommCritAuditListRequestDTO){
        return this.angularDataService.AmTypeToCommCritAuditList(params).pipe(
            map(response => response.body)
        );
    }

    getSupplierName(params: SupplierNameRequestDTO) {
        return this.angularDataService.getSupplierName(params).pipe(
            map(response => response.body)
        );
    }
}