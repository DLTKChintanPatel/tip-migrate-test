// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DateRangeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dateRangeRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class AcWorkDayListService {
  angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'acWorkDayListGrid1',
              alignment: 'center',
              dataField: 'calendarDate',
              dataType: 'date',
              caption:   lang['DATE_CALENDAR']
          },
          {
				"id":	'acWorkDayListGrid2',
              alignment: 'center',
              dataField: 'workDay',
              caption:   lang['WORK_DAY']
          },
          {
				"id":	'acWorkDayListGrid3',
              alignment: 'center',
              dataField: 'businessUnit',
              caption:   lang['BUSINESS_UNIT']
          }
      ];
        return columns;
    }

    getAcWorkDays(params: DateRangeRequestDTO) {
      return this.angularDataService.getAcWorkDays(params).pipe(
        map(response => response.body)
      );
    }
}

