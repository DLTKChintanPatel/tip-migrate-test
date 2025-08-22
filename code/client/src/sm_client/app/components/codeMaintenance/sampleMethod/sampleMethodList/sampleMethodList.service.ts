// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SampleMethodListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sampleMethodListRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { Observable } from 'rxjs';
import { SampleMethodListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/sampleMethodListResponseDTO.model';

@Injectable({
  providedIn: 'root',
})

export class SampleMethodListService {
  angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    getSampleMethodListForCodeMaintenance(params: SampleMethodListRequestDTO): Observable<SampleMethodListResponseDTO> {
      return this.angularDataService.getSampleMethodListForCodeMaintenance(params).pipe(
        map(response => response.body)
      );
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'sampleMethodListGrid1',
            alignment: 'center',
            dataField: 'planCode',
            caption: lang["SAMPLE_METHOD"]
        },
        {
				"id":	'sampleMethodListGrid2',
            alignment: 'center',
            dataField: 'planName',
            caption: lang["DESCRIPTION"]
        },
        {
				"id":	'sampleMethodListGrid3',
            alignment: 'center',
            dataField: 'planOrder',
            caption: lang["DISPLAY_ORDER"]
        },
        {
				"id":	'sampleMethodListGrid4',
            alignment: 'center',
            dataField: 'samplForRiTrace',
            caption: lang["APPLIES_TO_RI"],
            calculateCellValue: (data) => {
                if(data.samplForRiTrace == 'T' || data.samplForRiTrace == 'F') return data.samplForRiTrace;
                return data.samplForRiTrace ? 'T' : 'F';
            }
        },
        {
            alignment: 'center',
            dataField: 'samplForIpTrace',
            caption: lang["APPLIES_TO_IP"],
            calculateCellValue: (data) => {
                if(data.samplForIpTrace == 'T' || data.samplForIpTrace == 'F') return data.samplForIpTrace;
                return data.samplForIpTrace ? 'T' : 'F';
            }
        },
        {
            alignment: 'center',
            dataField: 'businessUnit',
            caption: lang["BUSINESS_UNIT"]
        },
        {
            alignment: 'center',
            dataField: 'revisedBy',
            caption: lang["REVISED_BY"]
        },
        {
            alignment: 'center',
            dataField: 'dateRevised',
            dataType: 'date',
            caption: lang["DATE_REVISED"]
        },
        ]
        return columns;
    }
}

