import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { VendorReportSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/vendorReportSetupRequestDTO.model";
import { VendorReportSetupSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/vendorReportSetupSaveRequestDTO.model";

@Injectable({
    providedIn: "root"
})
export class SmReportSetupService {
    constructor ( private angularDataService: AngularDataService) {
    }

    getReportSetupRecord(params: VendorReportSetupRequestDTO) {
        return this.angularDataService.getReportSetupRecord(params).pipe(map(result => result.body));
    }

    saveReportSetupRecord(params: VendorReportSetupSaveRequestDTO) {
        return this.angularDataService.saveReportSetupRecord(params).pipe(map(result => result.body));
    }
}