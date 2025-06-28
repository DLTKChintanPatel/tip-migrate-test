// LINT_TAG 96B3639477B7E39E43375F2A12014BDE16186ED8AA407BB4EEAFE60DD5108875
'use strict';

import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseCursorRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseCursorRequestDTO.model";
import { ExportImportLogsResponseDTO } from "src/sm_client/app/common/dataservice/dto/exportImportLogsResponseDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})
export class ExportImportLogService {
    constructor (private angularDataService: AngularDataService) {

    }

    getLogGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "id":             'iebulogDate',
                "alignment":      'left',
                "dataField":      'logDate',
                "caption":        lang['LOG_DATE'],
                "dataType":       'datetime',
                "format":         "MM/dd/yyyy hh:mm:ss a",
                "width":          100,
                "allowSorting":   false,
                "allowFiltering": false,
            },
            {
                "id":             'iebulogTrace',
                "alignment":      'left',
                "dataField":      'logTrace',
                "caption":        lang['LOG_TRACE'],
                "allowSorting":   false,
                "allowFiltering": false,
            },
        ];
        return columns;
    }

    getExportImportLogs(params: BaseCursorRequestDTO): Observable<ExportImportLogsResponseDTO> {
        return this.angularDataService.getExportImportLogs(params)
            .pipe(map(response => response.body));
    }
}
