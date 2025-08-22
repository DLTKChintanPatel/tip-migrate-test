import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GetInspToLotQtyListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getInspToLotQtyListRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { InspToLotQtySaveOrUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/inspToLotQtySaveOrUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class InspectionlevellotqtyrelService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getInspToLotQtyList(params: GetInspToLotQtyListRequestDTO) {
        return this.angularDataService.getInspToLotQtyList(params).pipe(map(response => response.body));
    }

    inspToLotQtySaveOrUpdate(params: InspToLotQtySaveOrUpdateRequestDTO) {
        return this.angularDataService.inspToLotQtySaveOrUpdate(params).pipe(map(response => response.body));
    }

    getLotQtyRelCurrentGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'inspectionlevellotqtyrelGrid1',
                "alignment": 'center',
                "dataField": 'codeLetter',
                "caption":   lang.LOT_QUANTITY_CODE,
                "dataType":  'string'
            },
            {
				"id":	'inspectionlevellotqtyrelGrid2',
                "alignment": 'center',
                "dataField": 'lotSize',
                "caption":   lang.LOT_QUANTITY,
                "dataType":  'number',
            },
            {
				"id":	'inspectionlevellotqtyrelGrid3',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                'allowEditing': false
            },
        ];
        return columns;
    }
}