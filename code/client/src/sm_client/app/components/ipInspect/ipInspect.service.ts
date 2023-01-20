// LINT_TAG 16D77A8571BB2B4BB0474547CE339BA2CF4D8D931A6EE13D0783857C0E5AC733
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';
import { IpRecordDeleteRequestDTO } from '../../common/dataservice/dto/ipRecordDeleteRequestDTO.model';
import { GetGWorkOrderOperationStepsListRequestDTO } from '../../common/dataservice/dto/getGWorkOrderOperationStepsListRequestDTO.model';
import { IpCheckSkipLotRecordRequestDTO } from '../../common/dataservice/dto/ipCheckSkipLotRecordRequestDTO.model';
import { GProcessCodeByOperationRequestDTO } from '../../common/dataservice/dto/gProcessCodeByOperationRequestDTO.model';


@Injectable({
    providedIn: "root"
})
export class IpInspectService {
    constructor(private angularDataService: AngularDataService) {
    }

    deleteIpRecord(params: IpRecordDeleteRequestDTO) {
        return this.angularDataService.deleteIpRecord(params).pipe(map(result => result.body));
    }

    findWorkOrderOperationStepsList(params: GetGWorkOrderOperationStepsListRequestDTO) {
        return this.angularDataService.findWorkOrderOperationStepsList(params).pipe(map(result => result.body));
    }

    ipCheckSkipLotRecord(params: IpCheckSkipLotRecordRequestDTO) {
        return this.angularDataService.ipCheckSkipLotRecord(params).pipe(map(result => result.body));
    }

    getProcessCodeByOperationStep(params: GProcessCodeByOperationRequestDTO) {
        return this.angularDataService.getProcessCodeByOperationStep(params).pipe(map(result => result.body));
    }

    getModifyKeyDataColumns(lang: any) {
        let columns: TipGridColumn[] = [ {
            "alignment":    "center",
            "dataField":    "serialNum",
            "caption":      lang.SERIAL_NUMBER,
            "allowEditing": true
        },
        {
            "alignment":     "center",
            "dataField":     "dateCode",
            "caption":       lang.DATE_CODE,
            "allowEditing":  true,
            "customizeText": function (cell) {
                return cell.valueText.toUpperCase();
            }
        },
        {
            "alignment":     "center",
            "dataField":     "lotCode",
            "caption":       lang.LOT_CODE,
            "allowEditing":  true,
            "customizeText": function (cell) {
                return cell.valueText.toUpperCase();
            }
        },
        {
            "alignment":     "center",
            "dataField":     "heatCode",
            "caption":       lang.HEAT_CODE,
            "allowEditing":  true,
            "customizeText": function (cell) {
                return cell.valueText.toUpperCase();
            }
        }
        ];

        return columns;
    }
}
