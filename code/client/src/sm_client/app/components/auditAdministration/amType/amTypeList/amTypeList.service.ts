'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from './src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class AmTypeListService {
    constructor (private angularDataService: AngularDataService) {}

    getAmTypeListCurrentGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [{
                alignment: 'center',
                dataField: 'auditTypeCode',
                caption:   lang["AM_TYPE"]
            },
            {
                alignment: 'center',
                dataField: 'typeDesc',
                caption:   lang["DESCRIPTION"]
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
                dataField: 'revDate',
                caption:   lang["DATE_REVISED"],
                dataType:  'date'
            },
            {
                alignment: 'center',
                dataField: 'typeAdmin',
                caption:   lang["ADMINISTRATOR"]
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