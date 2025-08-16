import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import { CodeRequestDTO } from "../../../common/dataservice/dto/codeRequestDTO.model";
import { GVendorRequestDTO } from "../../../common/dataservice/dto/gVendorRequestDTO.model";
import { GVendorResultDTO } from "../../../common/dataservice/dto/gVendorResultDTO.model";
import { SmCreateOrUpdateRequestDTO } from "../../../common/dataservice/dto/smCreateOrUpdateRequestDTO.model";
import { SrQICRanksPreviewRequestDTO } from "../../../common/dataservice/dto/srQICRanksPreviewRequestDTO.model";
import { SupplierListRequestDTO } from "../../../common/dataservice/dto/supplierListRequestDTO.model";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";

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