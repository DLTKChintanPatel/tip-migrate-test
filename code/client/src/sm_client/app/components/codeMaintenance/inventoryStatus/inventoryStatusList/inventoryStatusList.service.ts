// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TCMInventoryStatusListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcmInventoryStatusListRequestDTO.model';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class InventoryStatusListService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }
    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
            "alignment": 'center',
            "dataField": 'title',
            "caption":   'Inventory Status'
        },
        {
            "alignment": 'center',
            "dataField": 'desc',
            "caption":   'Description'
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   'Business Unit'
        },
        {
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   'Revised By'
        },
        {
            "alignment": 'center',
            "dataField": 'revisedAt',
            "caption":   'Date Reviesed'
        },
        {
            "alignment": 'center',
            "dataField": 'status',
            "caption":   'Status Type'
        },
        {
            "alignment":          'center',
            "dataField":          'alwTransAllocLabWorkOnly',
            "caption":            lang["ALLOW_TRANSACTION_ALLOCATION_FOR_LAB_WORK_ONLY"],
            "dataType":           'boolean',
            "calculateCellValue": function (data) {
                let cellvalue = (data.alwTransAllocLabWorkOnly == "T" || data.alwTransAllocLabWorkOnly == true) ? true : false;
                return cellvalue;
            }
        },
        ]
        return columns;
    }
    getAllInventoryStatusData(params: TCMInventoryStatusListRequestDTO) {
        return this.angularDataService.getAllInventoryStatusData(params).pipe(
          map(response => response.body)
        );
      }
}

