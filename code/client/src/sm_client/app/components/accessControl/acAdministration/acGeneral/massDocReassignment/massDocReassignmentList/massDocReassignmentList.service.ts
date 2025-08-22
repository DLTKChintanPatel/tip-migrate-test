// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MassDocumentReassignmentUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/massDocumentReassignmentUpdateRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class MassDocReassignmentListService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns: Array<TipGridColumn> = [
            {
                "id": 'massDocReassignmentListGrid1',
                alignment: 'center',
                dataField: 'module',
                caption: lang['MODULE']
            },
            {
                "id": 'massDocReassignmentListGrid2',
                alignment: 'center',
                dataField: 'sequence',
                caption: lang['SEQUENCE']
            },
            {
                "id": 'massDocReassignmentListGrid3',
                alignment: 'center',
                dataField: 'assigned',
                caption: lang['ASSIGNED_TO']
            },
            {
                "id": 'massDocReassignmentListGrid4',
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang['BUSINESS_UNIT']
            },
            {
                "id": 'massDocReassignmentListGrid5',
                alignment: 'center',
                dataField: 'author',
                caption: lang['AUTHOR']
            },
            {
                "id": 'massDocReassignmentListGrid6',
                alignment: 'center',
                dataField: 'loginId',
                caption: lang['LOGIN_ID']
            },
            {
                "id": 'massDocReassignmentListGrid7',
                alignment: 'center',
                dataField: 'supervisor',
                caption: lang['SUPERVISOR']
            },
        ];
        return columns;
    }

    updateMassRecReassignment(params: MassDocumentReassignmentUpdateRequestDTO) {
        return this.angularDataService.updateMassRecReassignment(params).pipe(
            map(response => response.body)
        );
    }
}

