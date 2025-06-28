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
				"id":	'viewDpmResultsIpRecordGrid1',
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {
				"id":	'viewDpmResultsIpRecordGrid2',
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
				"id":	'viewDpmResultsIpRecordGrid3',
                alignment: 'center',
                dataField: 'dateInsp',
                caption: lang.DATE_INSPECTION_STARTED,
                dataType: 'date'
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid4',
                alignment: 'center',
                dataField: 'lotNumber',
                caption: lang.LOT_CODE
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid5',
                alignment: 'center',
                dataField: 'lotQty',
                caption: lang.ORDER_QTY
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid6',
                alignment: 'center',
                dataField: 'inspBy',
                caption: lang.INSPECTED_BY
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid7',
                alignment: 'center',
                dataField: 'ipsn',
                caption: lang.SEQUENCE_NUMBER
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid8',
                alignment: 'center',
                dataField: 'qtyAccepted',
                caption: lang.QUANTITY_ACCEPTED
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid9',
                alignment: 'center',
                dataField: 'qtyMrb',
                caption: lang.QUANTITY_NCR
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid10',
                alignment: 'center',
                dataField: 'qtyScrap',
                caption: lang.QUANTITY_SCRAPPED
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid11',
                alignment: 'center',
                dataField: 'country',
                caption: lang.COUNTRY
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid12',
                alignment: 'center',
                dataField: 'workOrder',
                caption: lang.WORK_ORDER
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid13',
                alignment: 'center',
                dataField: 'location',
                caption: lang.LOCATION_CODE
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid14',
                alignment: 'center',
                dataField: 'warehouse',
                caption: lang.WAREHOUSE
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid15',
                alignment: 'center',
                dataField: 'dueDate',
                caption: lang.DATE_DUE,
                dataType: 'date'
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid16',
                alignment: 'center',
                dataField: 'dateCompleted',
                caption: lang.DATE_COMPLETED,
                dataType: 'date'
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid17',
                alignment: 'center',
                dataField: 'factoryCode',
                caption: lang.FACTORY_CODE
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid18',
                alignment: 'center',
                dataField: 'iptype',
                caption: lang.INSPECTION_TYPE
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid19',
                alignment: 'center',
                dataField: 'project',
                caption: lang.PROJECT
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid20',
                alignment: 'center',
                dataField: 'operationCode',
                caption: lang.OPERATION_CODE
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid21',
                alignment: 'center',
                dataField: 'workCenter',
                caption: lang.WORK_CENTER
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid22',
                alignment: 'center',
                dataField: 'partRevision',
                caption: lang.PART_REVISION
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid23',
                alignment: 'center',
                dataField: 'commRefNum',
                caption: lang.PART_COMMODITY_CODE
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid24',
                alignment: 'center',
                dataField: 'partGroup',
                caption: lang.PART_GROUP
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid25',
                alignment: 'center',
                dataField: 'hostOrderNumber',
                caption: lang.HOST_ORDER_NUMBER
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid26',
                alignment: 'center',
                dataField: 'fromHost',
                caption: lang.FROM_HOST
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid27',
                alignment: 'center',
                dataField: 'origLotQty',
                caption: lang.ORIGINAL_LOT_QUANTITY
            },
            {            
				"id":	'viewDpmResultsIpRecordGrid28',
                alignment: 'center',
                dataField: 'processCode',
                caption: lang.PROCESS_CODE
            },
        ];
        return columns;
    }
}