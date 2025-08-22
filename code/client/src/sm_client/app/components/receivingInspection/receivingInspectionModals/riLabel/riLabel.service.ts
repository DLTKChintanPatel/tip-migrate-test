// LINT_TAG 39D48271D19169C1A5EC479E12E3ED788C4AC8FCF5774CB72850D49321C35498
'use strict';

import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { SaveLabelDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLabelDataRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { Injectable } from "@angular/core";

@Injectable()
export class RiLabelService {
    
    constructor(public angularDataService: AngularDataService) {}

    downloadRiLabel( params ) {
        //return this.angularDataService.downloadRiLabel(params);
        return this.angularDataService.getRiRecordAuditList(params).pipe(map(response => response.body));
    }

    saveLabelData( params: SaveLabelDataRequestDTO ) {
        return this.angularDataService.saveLabelData(params).pipe(map(response => response.body));
    }

    getSeiralListColumns(lang: Map<string, string> ) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'riLabelGrid1',
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang['SERIAL_NUMBER']
            },
            {
				"id":	'riLabelGrid2',
                "alignment": 'center',
                "dataField": 'dispCode',
                "caption":   lang['DISPOSITION_CODE']
            }
        ];
        return columns;
    }
}

