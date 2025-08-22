// LINT_TAG D9839E283AF929DA47068A0FF75B736AA8FB4ADB0E4B60ADC806E4E6AC6831A2
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CaCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/caCreateOrUpdateRequestDTO.model";
import { CalineCaCoListDTO } from "src/sm_client/app/common/dataservice/dto/calineCaCoListDTO.model";
import { CorrectiveActionRequestDTO } from "src/sm_client/app/common/dataservice/dto/correctiveActionRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { TipSharedService } from "../../../sharedTools/tipSharedService.service";

@Injectable({
    providedIn: "root"
})
export class CaClosureService {
    constructor(private angularDataService: AngularDataService, public tipSharedService: TipSharedService) {
    }

    saveCaRecord ( caRecord: CaCreateOrUpdateRequestDTO ) {
        return this.angularDataService.saveCaIdentification( caRecord ).pipe(map(result => {
            let data = result.body;
            if(data.caRecord) {
                data.caRecord.isFollowupTextRevised = 'F';
                data.caRecord.isFollowupAttachmentRevised = 'F';
                data.caRecord.isEffectTextRevised = 'F';
                data.caRecord.isEffectAttachmentRevised = 'F';
                data.caRecord.isApprovalTextRevised = 'F';
                data.caRecord.isApprovalAttachmentRevised = 'F';

            }

            return data;
        }));
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemo(request).pipe(map(result => result.body));
    }

    getSupplierDefaultContacts(request: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(request).pipe(map(result => result.body));
    }

    saveCaClosure(request: CalineCaCoListDTO) {
        return this.angularDataService.saveCaClosure(request).pipe(map(result => result.body));
    }

    getCaData(data) {
        if (data) {
            let request: CorrectiveActionRequestDTO = {
                "businessUnit": data.businessUnit,
                "casn": data.casn,
                "typeRev": data.typeRev,
                "caType": data.caType,
                "loginId": data.loginId,
            };
            return this.angularDataService.getCaRecord(request, false).pipe(map(result => result.body));
        } else {
            return;
        }
    }
}
