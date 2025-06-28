// LINT_TAG 7D2784D99CBF0BE40B77F2788CA753C984D2D9F9471D101DF68F051F6E903DF8
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../../../tipBasicComponents/grid/grid.types';
import { FactoryListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryListRequestDTO.model';
import { FactoryDispCommentlRelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryDispCommentlRelDeleteRequestDTO.model';
import { FactoryDispositionCommentRelSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/factoryDispositionCommentRelSaveRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class FactoryToDispositionRelationResultService {
    angularDataService: AngularDataService;

    constructor (angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment":        'center',
                "dataField":        'shortDesc',
                "caption":          lang['STANDARD_DISP_TEXT'],
                "customizeText":    (e) => e.value ? e.value.toString() : '',
                "cellTemplate":     "standardDispositionViewTemplate",
                "editCellTemplate": "standardDispositionEditTemplate",
                "validationRules" : [
                    {
                        "type":    "required",
                        "message": lang["ENTER_VALID_DISP_COMMENT"]
                    }
                ],
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified' ? 'whoModified' : null,
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified' ? 'dateModified' : null,
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang['ORIGINATING_BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    getFactoryDispCommentsData(params: FactoryListRequestDTO) {
        return this.angularDataService.getFactoryDispCommentsData(params).pipe(
            map(response => response.body)
        );
    }

    deleteFactoryToDispositionComment(params: FactoryDispCommentlRelDeleteRequestDTO) {
        return this.angularDataService.deleteFactoryToDispositionComment(params).pipe(
            map(response => response.body)
        );
    }

    saveFactoryToDispComment(params: FactoryDispositionCommentRelSaveRequestDTO) {
        return this.angularDataService.saveFactoryToDispComment(params).pipe(
            map(response => response.body)
        );
    }
}