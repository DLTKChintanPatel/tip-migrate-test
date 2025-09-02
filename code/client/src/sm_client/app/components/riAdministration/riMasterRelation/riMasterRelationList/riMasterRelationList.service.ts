'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiMasterMassUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riMasterMassUpdateRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class RiMasterRelationListService {
    angularDataService: AngularDataService
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    riMasterMassUpdate(params: RiMasterMassUpdateRequestDTO) {
        return this.angularDataService.riMasterMassUpdate(params);
            .pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'riMasterRelationListGrid1',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER']
            },
            {
				"id":	'riMasterRelationListGrid2',
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang['PART_REVISION']
            },
            {
				"id":	'riMasterRelationListGrid3',
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang['SUPPLIER']
            },
            {
				"id":	'riMasterRelationListGrid4',
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang['SITE_CODE']
            },
            {
				"id":	'riMasterRelationListGrid5',
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang['MANUFACTURER']
            },
            {
				"id":	'riMasterRelationListGrid6',
                "alignment": 'center',
                "dataField": 'partFamily',
                "caption":   lang['PART_FAMILY']
            },
            {
				"id":	'riMasterRelationListGrid7',
                "alignment": 'center',
                "dataField": 'partCriticalityCode',
                "caption":   lang['PART_CRITICALITY_CODE']
            },
            {
				"id":	'riMasterRelationListGrid8',
                "alignment": 'center',
                "dataField": 'useAsSkipLot',
                "caption":   lang['USE_AS_SKIP_LOT'],

            },
            {
				"id":	'riMasterRelationListGrid9',
                "alignment": 'center',
                "dataField": 'allowSkipLotTmpl',
                "caption":   lang['ALLOW_AUTOMATIC_FROM_UPDATED_FROM_SKIP_LOT_TEMPLATE'],

            },
            {
				"id":	'riMasterRelationListGrid10',
                "alignment": 'center',
                "dataField": 'lotsSkipped',
                "caption":   lang['LOTS_SKIPPED'],

            },
            {
				"id":	'riMasterRelationListGrid11',
                "alignment": 'center',
                "dataField": 'skipFrequency',
                "caption":   lang['SKIP_LOTS'],

            },
            {
				"id":	'riMasterRelationListGrid12',
                "alignment": 'center',
                "dataField": 'lastSkipDate',
                "dataType":  "date",
                "caption":   lang['DATE_LAST_SKIPPED'],

            },
            {
				"id":	'riMasterRelationListGrid13',
                "alignment": 'center',
                "dataField": 'lastSkipSn',
                "caption":   lang['LAST_SEQUENCE_NUMBER_SKIPPED']
            },
            {
				"id":	'riMasterRelationListGrid14',
                "alignment": 'center',
                "dataField": 'skipChngReason',
                "caption":   lang['SKIP_LOT_CHANGE_REASON']
            },
            {
				"id":	'riMasterRelationListGrid15',
                "alignment": 'center',
                "dataField": 'lastInspection',
                "dataType":  "date",
                "caption":   lang['DATE_LAST_INSPECTED']
            },
            {
				"id":	'riMasterRelationListGrid16',
                "alignment": 'center',
                "dataField": 'qualLotsReq',
                "caption":   lang['QUALIFYING_LOTS_REQUESTED']
            },
            {
				"id":	'riMasterRelationListGrid17',
                "alignment": 'center',
                "dataField": 'overrideDays',
                "caption":   lang['OVERRIDE_NUMBER_OF_DAYS']
            },
            {
				"id":	'riMasterRelationListGrid18',
                "alignment": 'center',
                "dataField": 'qualLotsCompl',
                "caption":   lang['QUALIFYING_LOTS_COMPLETED']
            },
            {
				"id":	'riMasterRelationListGrid19',
                "alignment": 'center',
                "dataField": 'qualDays',
                "caption":   lang['QUALIFYING_DAYS']
            },
            {
				"id":	'riMasterRelationListGrid20',
                "alignment": 'center',
                "dataField": 'useAsFirstRcpt',
                "caption":   lang['USE_AS_FIRST_RECEIPT']
            },
            {
				"id":	'riMasterRelationListGrid21',
                "alignment": 'center',
                "dataField": 'firstDate',
                "dataType":  "date",
                "caption":   lang['DATE_OF_FIRST_RECEIPT']
            },
            {
				"id":	'riMasterRelationListGrid22',
                "alignment": 'center',
                "dataField": 'skipDateMod',
                "dataType":  "date",
                "caption":   lang['DATE_REVISED']
            },
            {
				"id":	'riMasterRelationListGrid23',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ]
        return columns;
    }
}

