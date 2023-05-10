// LINT_TAG 7A6A26460A0047750624E786E091DF4C72D6FB3418EA86BB0EA9C8AF9FB5CC5
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class CmTypeListService {
    constructor(public angularDataService: AngularDataService) { }

    getCmTypeList(params: BaseRequestDTO) {
        return this.angularDataService.getCmTypeList(params).pipe(map(response => response.body));
    }

    getCmTypeListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang['CM_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'typeOrder',
                "caption":   lang['DISPLAY_ORDER']
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "caption":   lang['REVISION'],
                "cellTemplate": 'downloadModuleTypeSettingsTemplate'
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'string',
                "caption":   lang['DATE_REVISED']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }
}