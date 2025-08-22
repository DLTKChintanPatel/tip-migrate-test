// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TCMInventoryStatusListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcmInventoryStatusListRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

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
				"id":	'inventoryStatusListGrid1',
            "alignment": 'center',
            "dataField": 'title',
            "caption":   'Inventory Status'
        },
        {
				"id":	'inventoryStatusListGrid2',
            "alignment": 'center',
            "dataField": 'desc',
            "caption":   'Description'
        },
        {
				"id":	'inventoryStatusListGrid3',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   'Business Unit'
        },
        {
				"id":	'inventoryStatusListGrid4',
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   'Revised By'
        },
        {
				"id":	'inventoryStatusListGrid5',
            "alignment": 'center',
            "dataField": 'revisedAt',
            "caption":   'Date Reviesed'
        },
        {
				"id":	'inventoryStatusListGrid6',
            "alignment": 'center',
            "dataField": 'status',
            "caption":   'Status Type'
        },
        {
				"id":	'inventoryStatusListGrid7',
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

