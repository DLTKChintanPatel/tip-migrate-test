import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GetWarehouseItemRelationListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getWarehouseItemRelationListRequestDTO.model';
import { WarehouseMassUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/warehouseMassUpdateRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class WarehousePartNumberService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getWareHousePartNumberRelation(params: GetWarehouseItemRelationListRequestDTO) {
        return this.angularDataService.getWarehouseItemRelationList(params).pipe(
            map(response => response.body)
        );
    }

    updateWarehouseItemRelations(params: WarehouseMassUpdateRequestDTO) {
        return this.angularDataService.updateWarehouseItemRelations(params).pipe(
            map(response => response.body)
        );
    }

    getCurrentDBTime() {
        return this.angularDataService.getCurrentDBTime();
    }

    getListGridColumns(lang) {
        let columns: Array<TipGridColumn> = [ {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
				"id":	'warehousePartNumberGrid1',
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.DESCRIPTION
            },
            {
				"id":	'warehousePartNumberGrid2',
                "alignment":          'center',
                "dataField":          'traceBySerialNumber',
                "caption":            lang.TRACE_BY_SERIAL_NUMBER,
                "calculateCellValue": function (data) {
                    let cellValue = (data.traceBySerialNumber == 'T' || data.traceBySerialNumber == true) ? true : false;
                    return cellValue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'traceByLotCode',
                "caption":            lang.TRACE_BY_LOT_CODE,
                "calculateCellValue": function (data) {
                    let cellValue = (data.traceByLotCode == 'T' || data.traceByLotCode == true) ? true : false;
                    return cellValue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'traceByShelfLife',
                "caption":            lang.TRACE_BY_SHELF_LIFE,
                "calculateCellValue": function (data) {
                    let cellValue = (data.traceByShelfLife == 'T' || data.traceByShelfLife == true) ? true : false;
                    return cellValue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLife',
                "caption":   lang.SHELF_LIFE
            },
            {
                "alignment":          'center',
                "dataField":          'traceByHeatCode',
                "caption":            lang.TRACE_BY_HEAT_CODE,
                "calculateCellValue": function (data) {
                    let cellValue = (data.traceByHeatCode == 'T' || data.traceByHeatCode == true) ? true : false;
                    return cellValue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'traceByTraceCode',
                "caption":            lang.TRACE_BY_TRACE_CODE,
                "calculateCellValue": function (data) {
                    let cellValue = (data.traceByTraceCode == 'T' || data.traceByTraceCode == true) ? true : false;
                    return cellValue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'traceByDateCode',
                "caption":            lang.TRACE_BY_DATE_CODE,
                "calculateCellValue": function (data) {
                    let cellValue = (data.traceByDateCode == 'T' || data.traceByDateCode == true) ? true : false;
                    return cellValue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'itemType',
                "caption":   lang.ITEM_TYPE,
                "lookup":    {
                    "dataSource": {
                        "store": {
                            "type": 'array',
                            "data": [
                                { "id": 'M', "name": lang.MANUFACTURING },
                                { "id": 'E', "name": lang.ENGINEERING },
                                { "id": 'R', "name": lang.REPAIR },
                            ],
                            "key": "id"
                        },
                        "pageSize": 10,
                        "paginate": true
                    },
                    "valueExpr":   'id',
                    "displayExpr": 'name'
                }
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }
    
    //The method has no use, taken from old JS code.
    dateToFrmtDateDetailed(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring(0, pad.length - str.length) + str;
            let amOrPm = Number(hours) >= 12 ? ' pm' : ' am';

            let frmtDate = (month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
            return frmtDate;
        } else {
            return null;
        }
    }
}