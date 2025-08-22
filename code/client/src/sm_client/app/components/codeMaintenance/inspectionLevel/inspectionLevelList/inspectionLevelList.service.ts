// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { InspectionLevelListRequestDTO } from 'src/sm_client/app/common/dataservice/domain/inspectionLevelListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class InspectionLevelListService {
  angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'inspectionLevelListGrid1',
              alignment: 'center',
              dataField: 'inspectionLevel',
              caption: lang['INSPECTION_LEVEL']
          },
          {
				"id":	'inspectionLevelListGrid2',
              alignment: 'center',
              dataField: 'inspLevelName',
              caption: lang['DESCRIPTION']
          },
          {
				"id":	'inspectionLevelListGrid3',
              alignment: 'center',
              dataField: 'businessUnit',
              caption: lang['BUSINESS_UNIT']
          },
          {
				"id":	'inspectionLevelListGrid4',
              alignment: 'center',
              dataField: 'revisedBy',
              caption: lang['REVISED_BY']
          },
          {
				"id":	'inspectionLevelListGrid5',
              alignment: 'center',
              dataField: 'dateRevised',
              dataType: 'date',
              caption: lang['DATE_REVISED']
          },

      ]
        return columns;
    }
    
    getInspectionLevel(params: InspectionLevelListRequestDTO) {
      return this.angularDataService.getInspectionLevelListForCodeMaintenance(params).pipe(
          map(response => response.body)
        );
    }
}

