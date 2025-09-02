'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TCMAllocationStatusListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcmAllocationStatusListRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class AllocationStatusListService {
  angularDataService: AngularDataService;
  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'allocationStatusListGrid1',
            "alignment": 'center',
            "dataField": 'allocStatus',
            "caption":   lang["ALLOCATION_STATUS"]
        },
        {
				"id":	'allocationStatusListGrid2',
            "alignment": 'center',
            "dataField": 'description',
            "caption":   lang["DESCRIPTION"]
        },
        {
				"id":	'allocationStatusListGrid3',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang["BUSINESS_UNIT"]
        },
        {
				"id":	'allocationStatusListGrid4',
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang["REVISED_BY"]
        },
        {
				"id":	'allocationStatusListGrid5',
            "alignment": 'center',
            "dataField": 'revisedAt',
            "dataType":  'date',
            "caption":   lang["DATE_REVISED"],
            "format":    'MM/dd/yyyy HH:mm:ss',
        }
        ]
        return columns;
    }

    getAllocationStatusList(params: TCMAllocationStatusListRequestDTO) {
      return this.angularDataService.getAllocationStatusList(params).pipe(
        map(response => response.body)
      );
    }
}

