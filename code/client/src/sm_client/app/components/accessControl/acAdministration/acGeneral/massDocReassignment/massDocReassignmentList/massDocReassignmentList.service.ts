// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MassDocumentReassignmentUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/massDocumentReassignmentUpdateRequestDTO.model';
import { TipGridColumn } from '../../../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class MassDocReassignmentListService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
              alignment: 'center',
              dataField: 'module',
              caption: lang['MODULE']
          },
          {
              alignment: 'center',
              dataField: 'sequence',
              caption: lang['SEQUENCE']
          },
          {            
              alignment: 'center',
              dataField: 'assigned',
              caption: lang['ASSIGNED_TO']
          },
          {            
              alignment: 'center',
              dataField: 'businessUnit',
              caption: lang['BUSINESS_UNIT']
          },
          {            
              alignment: 'center',
              dataField: 'author',
              caption: lang['AUTHOR']
          }
      ];
        return columns;
    }

    updateMassRecReassignment(params: MassDocumentReassignmentUpdateRequestDTO) {
        return this.angularDataService.updateMassRecReassignment(params).pipe(
            map(response => response.body)
        );
    }
}

