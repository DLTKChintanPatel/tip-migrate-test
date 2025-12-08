import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { Correct } from "src/sm_client/app/common/dataservice/domain/correct.model";
import { CaCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/caCreateOrUpdateRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { StandardTextListRequestDTO } from "src/sm_client/app/common/dataservice/dto/standardTextListRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { Observable } from "rxjs";
import { StandardTextListResponseDTO } from "src/sm_client/app/common/dataservice/dto/standardTextListResponseDTO.model";

@Injectable({
    providedIn: "root"
})
export class CaFollowUpService {
    constructor(private angularDataService: AngularDataService, public tipSharedService: TipSharedService) {
    }

    saveCaRecord ( caRecord: CaCreateOrUpdateRequestDTO ) {
        return this.angularDataService.saveCaIdentification( caRecord ).pipe(map(result => result.body));
    }

    isTaskPlansCompleted (request: Correct) {
        return this.angularDataService.isTaskPlansCompleted( request ).pipe(map(result => result.body));
    }

    getStandardTextList(request: StandardTextListRequestDTO): Observable<StandardTextListResponseDTO> {
        return this.angularDataService.getStandardTextList(request).pipe(map(result => result.body));
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemo(request).pipe(map(result => result.body));
    }

    getSupplierDefaultContacts(request: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(request).pipe(map(result => result.body));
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
