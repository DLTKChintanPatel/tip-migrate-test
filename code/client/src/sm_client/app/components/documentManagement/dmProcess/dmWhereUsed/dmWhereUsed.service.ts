import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DmDocumentManagementRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentManagementRequestDTO.model';
import { DmWhereUsedResponseDTO } from 'src/sm_client/app/common/dataservice/dto/dmWhereUsedResponseDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class DmWhereUsedService {
    
    constructor (public angularDataService: AngularDataService) {}

    getDmWhereUsedList(params: DmDocumentManagementRequestDTO): Observable<DmWhereUsedResponseDTO> {
        return this.angularDataService.getDmWhereUsedList(params).pipe(map(response => response.body));
    }

    getDmWhereUsedGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
				"id":	     'dmWhereUsedGrid1',
                "alignment": 'center',
                "dataField": 'seqSuppNum',
                "caption":   lang['SEQ_SUPP_NUM']
            },
            {
				"id":	     'dmWhereUsedGrid2',
                "alignment": 'center',
                "dataField": 'whereUsedModule',
                "caption":   lang['MODULE_CODE']
            },
            {
				"id":	     'dmWhereUsedGrid3',
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   lang['DATE_REVISED']
            },
            {
				"id":	     'dmWhereUsedGrid4',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang['REVISED_BY'],
                "cellTemplate": "revisedByViewTemplate",
            },
            {
				"id":	     'dmWhereUsedGrid5',
                "alignment": 'center',
                "dataField": 'planNumber',
                "caption":   lang['PLAN_NUMBER']
            },
            {
				"id":	     'dmWhereUsedGrid6',
                "alignment": 'center',
                "dataField": 'planRevision',
                "caption":   lang['PLAN_REVISION']
            },
            {
				"id":	     'dmWhereUsedGrid7',
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang['OPERATION_CODE']
            },
            {
				"id":	     'dmWhereUsedGrid8',
                "alignment": 'center',
                "dataField": 'linked',
                "caption":   lang['LINKED']
            },
            {
				"id":	     'dmWhereUsedGrid9',
                "alignment": 'center',
                "dataField": 'partAssetNum',
                "caption":   lang['PART_ASSET_NUM']
            },
            {
				"id":	     'dmWhereUsedGrid10',
                "alignment": 'center',
                "dataField": 'critTaskSerial',
                "caption":   lang['CRIT_TASK_SERIAL']
            },
            {
				"id":	     'dmWhereUsedGrid11',
                "alignment": 'center',
                "dataField": 'paramTypeCode',
                "caption":   lang['PARAMETER_TYPE_CODE']
            },
            {
				"id":	     'dmWhereUsedGrid12',
                "alignment": 'center',
                "dataField": 'attachBarName',
                "caption":   lang['ATTACH_BAR_NAME']
            },
            {
				"id":        'dmWhereUsedGrid13',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
            {
				"id":        'dmWhereUsedGrid14',
                "alignment": 'center',
                "dataField": 'originatingBusinessUnit',
                "caption":   lang['ORIGINATING_BUSINESS_UNIT']
            }
        ];
        return columns;
    }
}