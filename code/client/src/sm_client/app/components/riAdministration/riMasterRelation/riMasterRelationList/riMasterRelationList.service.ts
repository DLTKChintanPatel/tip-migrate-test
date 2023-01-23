'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiMasterMassUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riMasterMassUpdateRequestDTO.model';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class RiMasterRelationListService {
    angularDataService: AngularDataService
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    riMasterMassUpdate(params: RiMasterMassUpdateRequestDTO) {
        return this.angularDataService.riMasterMassUpdate(params)
            .pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang['PART_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang['SUPPLIER']
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang['SITE_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang['MANUFACTURER']
            },
            {
                "alignment": 'center',
                "dataField": 'partFamily',
                "caption":   lang['PART_FAMILY']
            },
            {
                "alignment": 'center',
                "dataField": 'partCriticalityCode',
                "caption":   lang['PART_CRITICALITY_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'useAsSkipLot',
                "caption":   lang['USE_AS_SKIP_LOT'],

            },
            {
                "alignment": 'center',
                "dataField": 'allowSkipLotTmpl',
                "caption":   lang['ALLOW_AUTOMATIC_FROM_UPDATED_FROM_SKIP_LOT_TEMPLATE'],

            },
            {
                "alignment": 'center',
                "dataField": 'lotsSkipped',
                "caption":   lang['LOTS_SKIPPED'],

            },
            {
                "alignment": 'center',
                "dataField": 'skipFrequency',
                "caption":   lang['SKIP_LOTS'],

            },
            {
                "alignment": 'center',
                "dataField": 'lastSkipDate',
                "dataType":  "date",
                "caption":   lang['DATE_LAST_SKIPPED'],

            },
            {
                "alignment": 'center',
                "dataField": 'lastSkipSn',
                "caption":   lang['LAST_SEQUENCE_NUMBER_SKIPPED']
            },
            {
                "alignment": 'center',
                "dataField": 'skipChngReason',
                "caption":   lang['SKIP_LOT_CHANGE_REASON']
            },
            {
                "alignment": 'center',
                "dataField": 'lastInspection',
                "dataType":  "date",
                "caption":   lang['DATE_LAST_INSPECTED']
            },
            {
                "alignment": 'center',
                "dataField": 'qualLotsReq',
                "caption":   lang['QUALIFYING_LOTS_REQUESTED']
            },
            {
                "alignment": 'center',
                "dataField": 'overrideDays',
                "caption":   lang['OVERRIDE_NUMBER_OF_DAYS']
            },
            {
                "alignment": 'center',
                "dataField": 'qualLotsCompl',
                "caption":   lang['QUALIFYING_LOTS_COMPLETED']
            },
            {
                "alignment": 'center',
                "dataField": 'qualDays',
                "caption":   lang['QUALIFYING_DAYS']
            },
            {
                "alignment": 'center',
                "dataField": 'useAsFirstRcpt',
                "caption":   lang['USE_AS_FIRST_RECEIPT']
            },
            {
                "alignment": 'center',
                "dataField": 'firstDate',
                "dataType":  "date",
                "caption":   lang['DATE_OF_FIRST_RECEIPT']
            },
            {
                "alignment": 'center',
                "dataField": 'skipDateMod',
                "dataType":  "date",
                "caption":   lang['DATE_REVISED']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ]
        return columns;
    }
}

