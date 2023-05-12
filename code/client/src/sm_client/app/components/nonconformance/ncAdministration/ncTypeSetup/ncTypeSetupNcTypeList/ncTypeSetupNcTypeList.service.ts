// LINT_TAG FD4E992A19B797076C28ABCA4B0E45BF4AD91DAAA6F4A5F8C973AB58A79DA00
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';

@Injectable({
  providedIn: 'root',
})
export class NcTypeSetupNcTypeListService {
    constructor(private angularDataService: AngularDataService, 
        private tipSharedService: TipSharedService) {
    }

    getNcTypeList () {
        let userData = this.tipSharedService.angularDataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit
        };
        return this.angularDataService.getNcTypeListForCodeMaintenance(request).pipe(map(response => response.body));
    }

    getDispositionCodeListForNcType(params) {
        return this.angularDataService.getDispositionCodeListForNcType(params).pipe(map(response => response.body));
    }

    getNcTypeListGridColumns ( lang ) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'typeCode',
                "caption":   lang.NC_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "caption":   lang.REVISION,
                cellTemplate: 'downloadModuleTypeSettingsTemplate'
            },
            {
                "alignment": 'center',
                "dataField": 'typeAdmin',
                "caption":   lang.ADMINISTRATOR
            },
            {
                "alignment": 'center',
                "dataField": 'typeSrClass',
                "caption":   lang.TYPE_CLASSIFICATION
            }
        ];
        return columns;
    }
}
