import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { DMDocumentQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmDocumentQueryRequestDTO.model";
import { DmTypeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmTypeListRequestDTO.model";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
  })
export class DocumentViewerQueryService {
    constructor (private angularDataService: AngularDataService) {
    }

    retriveDMDocuments(params: DMDocumentQueryRequestDTO) {
        return this.angularDataService.retriveDMDocuments(params).pipe(map(result => result.body));
    }

    getDmViewerBusinessUnitObjList(params: DMDocumentQueryRequestDTO) {
        return this.angularDataService.getDmViewerBusinessUnitObjList(params).pipe(map(result => result.body));
    }

    getDmTypeList(params: DmTypeListRequestDTO) {
        return this.angularDataService.getDmTypeList(params).pipe(map(result => result.body));
    }

    getBusinessUnitListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[]  = [
            {
                "alignment":       'center',
                "dataField":       'businessUnit',
                "caption":         lang["BUSINESS_UNIT"],
                "allowReordering": false
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnitDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
                "alignment":          'center',
                "dataField":          'buIsMasterBu',
                "caption":            lang["MASTER_BUSINESS_UNIT"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.buIsMasterBu == 'T' || data.buIsMasterBu == true) ? true : false;
                    return cellvalue;
                },
            },
        ];
        return columns;
    }
}
