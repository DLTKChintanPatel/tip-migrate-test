import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { WoBOMRequestDTO } from "src/sm_client/app/common/dataservice/dto/woBOMRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class WOBomService {

    constructor(private angularDataService: AngularDataService) {};

    getWoBOM(params: WoBOMRequestDTO) {
        return this.angularDataService.getWoBOM(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'llPartNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'llPnRev',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'llOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'llCustCode',
                "caption":   lang.CUSTOMER_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'llRefDesignator',
                "caption":   lang.REFERENCE_DESIGNATOR
            },
            {
                "alignment": 'center',
                "dataField": 'llQuantity',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'llQtyType',
                "caption":   lang.QUANTITY_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'traceBySerialNumber',
                "caption":   lang.TRACE_BY_SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'traceByLotCode',
                "caption":   lang.TRACE_BY_LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceByDateCode',
                "caption":   lang.TRACE_BY_DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceByReceiverNumber',
                "caption":   lang.TRACE_BY_RECEIVER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'traceByHeatCode',
                "caption":   lang.TRACE_BY_HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceByTraceCode',
                "caption":   lang.TRACE_BY_TRACE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceByUid',
                "caption":   lang.TRACE_BY_UID
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentFindNumber',
                "caption":   lang.COMPONENT_FIND_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentLnNumber',
                "caption":   lang.COMPONENT_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentType',
                "caption":   lang.COMPONENT_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentRelease',
                "caption":   lang.COMPONENT_RELEASED
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentReleaseDate',
                "dataType":  "date",
                "caption":   lang.COMPONENT_RELEASE_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentBomConfigId',
                "caption":   lang.BOM_CONFIGURATION_ID
            },
            {
                "alignment": 'center',
                "dataField": 'llMakeBuy',
                "caption":   lang.MAKE_OR_BUY
            },
            {
                "alignment": 'center',
                "dataField": 'llEffectStartDate',
                "dataType":  "date",
                "caption":   lang.COMPONENT_EFFECTIVE_START_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'llEffectEndDate',
                "dataType":  "date",
                "caption":   lang.COMPONENT_EFFECTIVE_END_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang.STORED_UID
            },
            {
                "alignment": 'center',
                "dataField": 'traceByShelfLife',
                "caption":   lang.TRACE_BY_SHELF_LIFE
            },
            {
                "alignment":    'center',
                "dataField":    'llSupplyType',
                "caption":      lang.SUPPLY_TYPE,
                "allowEditing": false
            }
        ];
        return columns;
    }
    
}