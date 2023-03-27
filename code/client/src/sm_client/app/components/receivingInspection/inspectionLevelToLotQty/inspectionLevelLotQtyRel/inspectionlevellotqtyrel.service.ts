import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GetInspToLotQtyListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getInspToLotQtyListRequestDTO.model';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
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
                "alignment": 'center',
                "dataField": 'codeLetter',
                "caption":   lang.LOT_QUANTITY_CODE,
                //"maxLength": '1', //TODO
                "dataType":  'string'
            },
            {
                "alignment": 'center',
                "dataField": 'lotSize',
                "caption":   lang.LOT_QUANTITY,
                "dataType":  'number',
                //"maxLength": '10' //TODO
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                'allowEditing': false
            },
        ];
        return columns;
    }
}