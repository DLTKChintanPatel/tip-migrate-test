import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { WoPickListRequestDTO } from "src/sm_client/app/common/dataservice/dto/woPickListRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class WOPickListService {

    constructor(private angularDataService: AngularDataService) {};

    getWoPickList(params: WoPickListRequestDTO){
        return this.angularDataService.getWoPickList(params).pipe(
            map(response => response.body)
        );
    }
    
    getListGridColumns(lang){
        let columns: TipGridColumn[] = [
            {
                alignment: 'center';
                dataField: 'workOrder';
                caption: lang.WORK_ORDER
            },
            {
                alignment: 'center';
                dataField: 'picklistSeqNo';
                caption: lang.SEQUENCE_NUMBER
            },
            {
                alignment: 'center';
                dataField: 'component';
                caption: lang.COMPONENT
            },
            {
                alignment: 'center';
                dataField: 'componentDesc';
                caption: lang.COMPONENT_DESC
            },
            {
                alignment: 'center';
                dataField: 'warehouse';
                caption: lang.WAREHOUSE
            },
            {
                alignment: 'center';
                dataField: 'operation';
                caption: lang.OPERATION
            },
            {
                alignment: 'center';
                dataField: 'floorStockCode';
                caption: lang.FLOOR_STOCK_CODE
            },
            {
                alignment: 'center';
                dataField: 'stockLocation';
                caption: lang.STOCK_LOCATION
            },
            {
                alignment: 'center';
                dataField: 'qtyRequired';
                caption: lang.REQ_QTY
            },
            {
                alignment: 'center';
                dataField: 'qtyIssued';
                caption: lang.ISSUED_QUANTITY
            },
            {
                alignment: 'center';
                dataField: 'batchLotCode';
                caption: lang.BATCH_LOT_CODE
            },
            {
                alignment: 'center';
                dataField: 'dateCode';
                caption: lang.DATE_CODE
            },
            {
                alignment: 'center';
                dataField: 'receiverNumber';
                caption: lang.RECEIVER_NUMBER
            },
            {
                alignment: 'center';
                dataField: 'serialNumber';
                caption: lang.SERIAL_NUMBER
            },
            {
                alignment: 'center';
                dataField: 'whoModified';
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center';
                dataField: 'dateModified';
                dataType: "date";
                caption: lang.REVISED_DATE
            },
            {
                alignment: 'center';
                dataField: 'heatCode';
                caption: lang.HEAT_CODE
            },
            {
                alignment: 'center';
                dataField: 'lowerWorkOrder';
                caption: lang.LOWER_LEVEL_WORK_ORDER
            }
       ];
       return columns;
   }

}