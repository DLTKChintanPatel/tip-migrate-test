// LINT_TAG 6EBAAC4D613EED9B71680ED05F74B2304C20F4351BEC0CC6552B899288E2AA4C
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class IpTypeParamsListService {
    constructor(private angularDataService: AngularDataService) {
    }
    
    getIPTypeList() {
        return this.angularDataService.getIPTypeList()
            .pipe(map(response => response.body));
    }

    getIpTypeListGridColumns(lang){
        let columns: TipGridColumn[] = [
            {            
                alignment: 'center',
                dataField: 'typeCode',
                caption: lang.INSPECTION_TYPE
            },
            {            
                alignment: 'center',
                dataField: 'typeDesc',
                caption: lang.DESCRIPTION
            },
            {            
                alignment: 'center',
                dataField: 'revisionDate',
                dataType : 'datetime',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'typeRev',
                caption: lang.REVISION,
                cellTemplate: 'downloadModuleTypeSettingsTemplate'
            }, 
            {
                alignment: 'center',
                dataField: 'typeAdmin',
                caption: lang.ADMINISTRATOR
            }, 
        ];

        return columns
    }
}
