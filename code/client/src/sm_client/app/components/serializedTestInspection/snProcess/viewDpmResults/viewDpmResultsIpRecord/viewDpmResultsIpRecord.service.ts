import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { IpRecordsByDpmSnRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipRecordsByDpmSnRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class ViewDpmResultsIpRecordService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getInspectionRecordsList(params: IpRecordsByDpmSnRequestDTO) {
        return  this.angularDataService.getInspectionRecordsList(params).pipe(
            map(response => response.body)
        )
    }

    getListGridColumns(lang){
        let columns: Array<TipGridColumn> = [
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'drawingRev',
                caption: lang.DRAWING_REVISION
            },
          
            {
                alignment: 'center',
                dataField: 'orderDate',
                caption: lang.DATE_ORDERED,
                dataType: 'date'
            },
            {            
                alignment: 'center',
                dataField: 'dateInsp',
                caption: lang.DATE_INSPECTION_STARTED,
                dataType: 'date'
            },
            {            
                alignment: 'center',
                dataField: 'lotNumber',
                caption: lang.LOT_CODE
            },
            {            
                alignment: 'center',
                dataField: 'lotQty',
                caption: lang.ORDER_QTY
            },
            {            
                alignment: 'center',
                dataField: 'inspBy',
                caption: lang.INSPECTED_BY
            },
            {            
                alignment: 'center',
                dataField: 'ipsn',
                caption: lang.SEQUENCE_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'qtyAccepted',
                caption: lang.QUANTITY_ACCEPTED
            },
            {            
                alignment: 'center',
                dataField: 'qtyMrb',
                caption: lang.QUANTITY_NCR
            },
            {            
                alignment: 'center',
                dataField: 'qtyScrap',
                caption: lang.QUANTITY_SCRAPPED
            },
            {            
                alignment: 'center',
                dataField: 'country',
                caption: lang.COUNTRY
            },
            {            
                alignment: 'center',
                dataField: 'workOrder',
                caption: lang.WORK_ORDER
            },
            {            
                alignment: 'center',
                dataField: 'location',
                caption: lang.LOCATION_CODE
            },
            {            
                alignment: 'center',
                dataField: 'warehouse',
                caption: lang.WAREHOUSE
            },
            {            
                alignment: 'center',
                dataField: 'dueDate',
                caption: lang.DATE_DUE,
                dataType: 'date'
            },
            {            
                alignment: 'center',
                dataField: 'dateCompleted',
                caption: lang.DATE_COMPLETED,
                dataType: 'date'
            },
            {            
                alignment: 'center',
                dataField: 'factoryCode',
                caption: lang.FACTORY_CODE
            },
            {            
                alignment: 'center',
                dataField: 'iptype',
                caption: lang.INSPECTION_TYPE
            },
            {            
                alignment: 'center',
                dataField: 'project',
                caption: lang.PROJECT
            },
            {            
                alignment: 'center',
                dataField: 'operationCode',
                caption: lang.OPERATION_CODE
            },
            {            
                alignment: 'center',
                dataField: 'workCenter',
                caption: lang.WORK_CENTER
            },
            {            
                alignment: 'center',
                dataField: 'partRevision',
                caption: lang.PART_REVISION
            },
            {            
                alignment: 'center',
                dataField: 'commRefNum',
                caption: lang.PART_COMMODITY_CODE
            },
            {            
                alignment: 'center',
                dataField: 'partGroup',
                caption: lang.PART_GROUP
            },
            {            
                alignment: 'center',
                dataField: 'hostOrderNumber',
                caption: lang.HOST_ORDER_NUMBER
            },
            {            
                alignment: 'center',
                dataField: 'fromHost',
                caption: lang.FROM_HOST
            },
            {            
                alignment: 'center',
                dataField: 'origLotQty',
                caption: lang.ORIGINAL_LOT_QUANTITY
            },
            {            
                alignment: 'center',
                dataField: 'processCode',
                caption: lang.PROCESS_CODE
            },
        ];
        return columns;
    }
}