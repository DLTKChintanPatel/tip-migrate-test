import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/codeRequestDTO.model";
import { GVendorRequestDTO } from "src/sm_client/app/common/dataservice/dto/gVendorRequestDTO.model";
import { GVendorResultDTO } from "src/sm_client/app/common/dataservice/dto/gVendorResultDTO.model";
import { SmCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/smCreateOrUpdateRequestDTO.model";
import { SrQICRanksPreviewRequestDTO } from "src/sm_client/app/common/dataservice/dto/srQICRanksPreviewRequestDTO.model";
import { SupplierListRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierListRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})
export class SmGeneralService {
    constructor ( private angularDataService: AngularDataService) {
    }

    saveSmGeneral(params: SmCreateOrUpdateRequestDTO) {
        return this.angularDataService.saveSmRecord(params).pipe(map(result => result.body));
    }

    getSupplierType(params: CodeRequestDTO) {
        return this.angularDataService.getSupplierType(params).pipe(map(result => result.body));
    }

    getSupplierSubtiers(params: SupplierListRequestDTO) {
        return this.angularDataService.getSupplierSubtiers(params).pipe(map(result => result.body));
    }

    previewSrQICRanks(params: SrQICRanksPreviewRequestDTO) {
        return this.angularDataService.previewSrQICRanks(params).pipe(map(result => result.body));
    }

    getGVendor(params: GVendorRequestDTO): Observable<GVendorResultDTO> {
        return this.angularDataService.getGVendor(params).pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'qicCode',
                "caption":      lang['QIC_CODE'],
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'qicWeight',
                "caption":      lang['QIC_WEIGHT'],
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'rank',
                "caption":      lang['QIC_RANK'],
                "dataType":     'number',
                "format":       "#,##0.##",
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'score',
                "caption":      lang['SCORE'],
                "dataType":     'number',
                "format":       "#,##0.##",
                "allowEditing": false,
            }

        ];
        return columns;
    }

}