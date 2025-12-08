import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { IPInspectionResponseDTO } from "src/sm_client/app/common/dataservice/dto/iPInspectionResponseDTO.model";
import { SerialDispositionRequestDTO } from "src/sm_client/app/common/dataservice/dto/serialDispositionRequestDTO.model";
import { SerialNumberRangeRequestDTO } from "src/sm_client/app/common/dataservice/dto/serialNumberRangeRequestDTO.model";
import { ValidateSerialNumbersRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateSerialNumbersRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class IpMainSerialService {

    constructor(private angularDataService: AngularDataService) {}

    validateSerialNumbers(params: ValidateSerialNumbersRequestDTO) {
        return this.angularDataService.validateSerialNumbers(params).pipe(
            map(response => response.body)
        )
    }

    getSerialColumn(lang) {
        let column: TipGridColumn[] = [
            {
                "alignment": "center",
                "dataField": 'serialNum',
                "caption":   lang.SERIAL_NUMBER
            }
        ];
        return column;
    }

    getIpMaintenanceSerialColumns(lang) {
        let column: TipGridColumn[] = [
            {
                "alignment": "center",
                "dataField": 'serialNum',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'mrpStatus',
                "caption":   lang.DISPOSITION_STATUS
            }
        ];
        return column;
    }

    saveIpIdent(params: IPInspectionResponseDTO) {
        return this.angularDataService.updateIpRecord(params).pipe(
            map(response => response.body)
        );
    }

    getSerialDispositionFail(params: SerialDispositionRequestDTO) {
        return this.angularDataService.getSerialDispositionFail(params).pipe(
            map(response => response.body)
        )
    }

    getSerialNumberRange(params: SerialNumberRangeRequestDTO) {
        return this.angularDataService.getSerialNumberRange(params).pipe(
            map(response => response.body)
        )
    }
}