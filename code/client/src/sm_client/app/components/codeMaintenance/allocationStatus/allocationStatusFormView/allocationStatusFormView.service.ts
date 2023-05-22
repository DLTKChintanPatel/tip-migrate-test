// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { TCMAllocationStatusDTO } from 'src/sm_client/app/common/dataservice/dto/tcmAllocationStatusDTO.model';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { AllocationStatusReasonCodeListDTO } from '../../../../common/dataservice/dto/allocationStatusReasonCodeListDTO.model';
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})
  
export class AllocationStatusFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateAllocationStatus(params : TCMAllocationStatusDTO) {
        return this.angularDataService.saveOrUpdateAllocationStatus(params).pipe(
          map(response => response.body)
        );
    }

    saveOrUpdateReasonCode(request: AllocationStatusReasonCodeListDTO) {
        return this.angularDataService.saveOrUpdateReasonCode(request).pipe(map(response => response.body));
    }

    getReasonCodeGridColumns(self) {
        let lang = self.vari[0];
        let columns:Array<TipGridColumn> = [
            {
                "alignment":        'center',
                "dataField":        'reasonCode',
                "dataType":         'string',
                "caption":          lang["REASON_CODE"],
                "allowEditing":     true,
                "cellTemplate":     "reasonCodeViewTemplate",
                "editCellTemplate": "reasonCodeEditTemplate"
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "allowEditing":     false,
                "caption":   lang["BUSINESS_UNIT"],
            }
        ];
        return columns;
    }
}

