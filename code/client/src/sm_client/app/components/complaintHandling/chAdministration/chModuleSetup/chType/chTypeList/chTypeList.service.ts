// LINT_TAG 3E9AB415C66E31E4AFBCF54468C1D49C4A1496DC0F84935788FD40AC5FA412AC
'use strict';
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ChTypeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/chTypeListRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})
export class ChTypeListService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getChTypeCurrentList(params: ChTypeListRequestDTO) {
        return this.angularDataService.getChTypes(params)
            .pipe(map(response => response.body));
    }

    getChTypeListCurrentGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
                alignment: 'center',
                dataField: 'chType',
                caption: lang['CH_TYPE']
            },
            {
                alignment: 'center',
                dataField: 'typeDesc',
                caption: lang['DESCRIPTION']
            },
            {
                alignment: 'center',
                dataField: 'typeRev',
                caption: lang['REVISION']
            },
            {
                alignment: 'center',
                dataField: 'typeAdmin',
                caption: lang['ADMINISTRATOR']
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang['BUSINESS_UNIT']
            }
        ]
        return columns;
    }
}
