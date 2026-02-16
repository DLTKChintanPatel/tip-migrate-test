'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class FmeTypeListService {
    constructor (private angularDataService: AngularDataService) {}

    getFmeTypeList(params: BaseRequestDTO) {  
        return this.angularDataService.getFmeTypeList(params).pipe(
            map(response => response.body)
        );
    }

    getFmeTypeListCurrentGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [{
                alignment: 'center',
                dataField: 'type',
                caption:   lang["FME_TYPE"]
            },
            {
                alignment: 'center',
                dataField: 'typeDesc',
                caption:   lang["DESCRIPTION"]
            },
            {
                alignment: 'center',
                dataField: 'fmeStyle',
                caption:   lang["FME_STYLE"]
            },
            {
                alignment: 'center',
                dataField: 'typeOrder',
                caption:   lang["DISPLAY_ORDER"]
            },
            {
                alignment: 'center',
                dataField: 'typeRev',
                caption:   lang["REVISION"],
                cellTemplate: 'downloadModuleTypeSettingsTemplate'
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption:   lang["REVISED_BY"]
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                dataType:  'string',
                caption:   lang["DATE_REVISED"]
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }
}