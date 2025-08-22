import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { map } from "rxjs/operators";
import { DmTypeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/dmTypeListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class DmTypeListService {
    constructor (private angularDataService: AngularDataService) {
    }

    getDMTypeList (params: DmTypeListRequestDTO) {
        return this.angularDataService.getDmTypeDocumentList( params ).pipe(
            map(response => response.body)
        )
    }

    getDMTypeListGridColumns ( lang ): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'dmTypeCode',
                "caption":   lang.DM_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang['REVISION'],               
                "cellTemplate": 'downloadModuleTypeSettingsTemplate'
            },
        ];
        return columns;
    }

}