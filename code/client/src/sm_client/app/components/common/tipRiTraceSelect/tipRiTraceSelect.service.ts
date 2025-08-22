import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riRecordRequestDTO.model';
import { map } from 'rxjs/operators';
import { GetRiTransactListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getRiTransactListRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root'
})
export class TipRiTraceSelectService {
  angularDataService: AngularDataService
  
  constructor(angularDataService: AngularDataService) { 
    this.angularDataService = angularDataService;
  }

  getRiRecord(params: RiRecordRequestDTO) {
    return this.angularDataService.getRiRecord(params).pipe(
        map(response => response.body)
    );
  }

  getRiTransactList(params: GetRiTransactListRequestDTO) {
    return this.angularDataService.getRiTransactList(params).pipe(
        map(response => response.body)
    );
  }

  getRiTraceListGridColumns(lang) {
    let columns:Array<TipGridColumn> = [
        {
            "alignment": 'center',
            "dataField": 'receiverNum',
            "dataType":  'string',
            "caption":   lang.RECEIVER_NUMBER
        },
        {
            "alignment": 'center',
            "dataField": 'beginningSn',
            "dataType":  'string',
            "caption":   lang.SERIAL_NUMBER
        },
        {
            "alignment": 'center',
            "dataField": 'lotCode',
            "dataType":  'string',
            "caption":   lang.LOT_CODE
        },
        {
            "alignment": 'center',
            "dataField": 'dateCode',
            "dataType":  'string',
            "caption":   lang.DATE_CODE
        },
        {
            "alignment": 'center',
            "dataField": 'heatCode',
            "dataType":  'string',
            "caption":   lang.HEAT_CODE
        },
        {
            "alignment": 'center',
            "dataField": 'traceCode',
            "dataType":  'string',
            "caption":   lang.TRACE_CODE
        },
        {
            "alignment": 'center',
            "dataField": 'inventoryItemNumber',
            "dataType":  'string',
            "caption":   lang.INVENTORY_ITEM_NUMBER
        },
        {
            "alignment": 'center',
            "dataField": 'container',
            "dataType":  'string',
            "caption":   lang.CONTAINER
        },
        {
            "alignment": 'center',
            "dataField": 'shelfLifeExpire',
            "dataType":  'date',
            "caption":   lang.SHELF_LIFE_EXPIRATION,
        },
        {
            "alignment": 'center',
            "dataField": 'qtySn',
            "dataType":  'number',
            "caption":   lang.QUANTITY,
        },
    ];
    return columns;
  }
}
