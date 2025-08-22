'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TCMWORelationsRequestDTO } from './src/sm_client/app/common/dataservice/dto/tCMWORelationsRequestDTO.model';
import { TipGridColumn } from './src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root',
})
export class TcmWorkOrderRelationListService {
    constructor (private angularDataService: AngularDataService) {}

    getTcmWorkOrderRelationList(params: TCMWORelationsRequestDTO) {
        return this.angularDataService.getTcmWorkOrderRelationList(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [{
                alignment:    'center',
                dataField:    'parentWorkOrder',
                caption:      lang["PARENT_WORK_ORDER"],
                allowEditing: false
            },
            {
                alignment: 'center',
                dataField: 'childWorkOrder',
                caption:   lang["CHILD_WORK_ORDER"]
            },
            {
                alignment: 'center',
                dataField: 'desc',
                caption:   lang["DESCRIPTION"]
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption:   lang["PART_NUMBER"]
            },
            {
                alignment: 'center',
                dataField: 'orderQuantity',
                caption:   lang["ORDER_QUANTITY"]
            },
            {
                alignment: 'center',
                dataField: 'dateReleased',
                dataType:  'date',
                caption:   lang["DATE_RELEASED"]
            },
            {
                alignment: 'center',
                dataType:  'date',
                dataField: 'dateScheduled',
                caption:   lang["DATE_SCHEDULED"]
            },
            {
                alignment: 'center',
                dataField: 'revisedAt',
                caption:   lang["DATE_REVISED"],
                dataType:  'date'
            },
            {
                alignment:  'center',
                dataField: 'revisedBy',
                caption:   lang["REVISED_BY"]
            }
        ];
        return columns;
    }
}