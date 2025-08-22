'use strict';
import { Injectable } from '@angular/core';
import { MassUpdateEndUsePartModelLoginRelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/massUpdateEndUsePartModelLoginRelRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})

export class EndUsePartModelListService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getListGridColumns(lang) {
      let columns:TipGridColumn[] = [
        {
            "alignment": 'center',
            "dataField": 'modelNumber',
            "caption":   lang.END_USE_PART_MODEL
        },
        {
            "alignment": 'center',
            "dataField": 'modelDesc',
            "caption":   lang.DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang.BUSINESS_UNIT
        },
        {
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang.REVISED_BY
        },
        {
            "alignment": 'center',
            "dataField": 'dateRevised',
            "dataType":  'datetime',
            "caption":   lang.DATE_REVISED
        },
      ];
      return columns;
  }

  massUpdateEndUsePartModelLoginIdRel(params : MassUpdateEndUsePartModelLoginRelRequestDTO) {
    return this.angularDataService.massUpdateEndUsePartModelLoginIdRel(params).pipe(
      map(response => response.body)
    );
  }
}
