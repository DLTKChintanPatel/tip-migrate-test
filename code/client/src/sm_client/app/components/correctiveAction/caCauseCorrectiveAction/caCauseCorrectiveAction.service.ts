// LINT_TAG D9839E283AF929DA47068A0FF75B736AA8FB4ADB0E4B60ADC806E4E6AC6831A2
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CalineCaCoListDTO } from "src/sm_client/app/common/dataservice/dto/calineCaCoListDTO.model";
import { CaTaskPlanUpdateDTO } from "src/sm_client/app/common/dataservice/dto/caTaskPlanUpdateDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { StandardTextListRequestDTO } from "src/sm_client/app/common/dataservice/dto/standardTextListRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})
export class CaCauseCorrectiveActionService {
    constructor(private angularDataService: AngularDataService, public tipSharedService: TipSharedService) {
    }

    getSupplierDefaultContacts(request: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(request).pipe(map(result => result.body));
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemo(request).pipe(map(result => result.body));
    }

    saveCauseCorrectiveAction(request: CalineCaCoListDTO) {
        return this.angularDataService.saveCauseCorrectiveAction(request).pipe(map(result => result.body));
    }

    saveTaskPlans(request: CaTaskPlanUpdateDTO) {
        return this.angularDataService.saveTaskPlans(request).pipe(map(result => result.body));
    }

    getStandardTextList(request: StandardTextListRequestDTO) {
        return this.angularDataService.getStandardTextList(request).pipe(map(result => result.body));
    }

    getStandardTextGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'shortDesc',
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
