// LINT_TAG D9839E283AF929DA47068A0FF75B736AA8FB4ADB0E4B60ADC806E4E6AC6831A2
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CaClsLetterRequestDTO } from "src/sm_client/app/common/dataservice/dto/caClsLetterRequestDTO.model";
import { CalineDListDTO } from "src/sm_client/app/common/dataservice/dto/calineDListDTO.model";
import { CaProcessRequestDTO } from "src/sm_client/app/common/dataservice/dto/caProcessRequestDTO.model";
import { CaStdLinesRequestDTO } from "src/sm_client/app/common/dataservice/dto/caStdLinesRequestDTO.model";
import { DateRequestDTO } from "src/sm_client/app/common/dataservice/dto/dateRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { StandardTextListRequestDTO } from "src/sm_client/app/common/dataservice/dto/standardTextListRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})
export class CaDiscrepancyService {
    constructor(private angularDataService: AngularDataService, public tipSharedService: TipSharedService) {
    }

    getSupplierDefaultContacts(request: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(request).pipe(map(result => result.body));
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemo(request).pipe(map(result => result.body));
    }

    saveCaDiscrepancy(request: CalineDListDTO) {
        return this.angularDataService.saveCaDiscrepancy(request).pipe(map(result => result.body));
    }

    getNextDateInRange(request: DateRequestDTO) {
        return this.angularDataService.getNextDateInRange(request).pipe(map(result => result.body));
    }

    getStandardText(request: CaStdLinesRequestDTO) {
        return this.angularDataService.getStandardText(request).pipe(map(result => result.body));
    }

    getStandardTextList(request: StandardTextListRequestDTO) {
        return this.angularDataService.getStandardTextList(request).pipe(map(result => result.body));
    }

    processCa(params: CaProcessRequestDTO) {
        return this.angularDataService.processCa(params).pipe(map(result => result.body));
    }

    getCaTypeCurrentList (useRisk) {
        let userData = this.tipSharedService.angularDataService.getUser().getUserData();
        let params = {
            "useRisk":      useRisk,
            "businessUnit": userData.businessUnit
        };
        return this.angularDataService.getCaTypeCurrentList(params).pipe(map(result => result.body));
    }

    getCaClsLetter(params: CaClsLetterRequestDTO) {
        return this.angularDataService.getCaClsLetter(params).pipe(map(result => result.body));
    }

    getStandardTextGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'messagenum',
                "dataType":  'string',
                "caption":   lang["STANDARD_TEXT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }


}
