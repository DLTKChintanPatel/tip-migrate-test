'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { RiFirstRcptSkipLotSampleListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riFirstRcptSkipLotSampleListRequestDTO.model';
import { RiMasterSaveUpdateDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riMasterSaveUpdateDeleteRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class RiMasterRelationFirstReceiptService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getRiFirstReceiptHistoryList(params: RiFirstRcptSkipLotSampleListRequestDTO) {
        return this.angularDataService.getRiFirstReceiptHistoryList(params)
          .pipe(map(response => response.body));
    }

    saveUpdateDeleteRiMasterRecord(params: RiMasterSaveUpdateDeleteRequestDTO) {
        return this.angularDataService.saveUpdateDeleteRiMasterRecord(params)
          .pipe(map(response => response.body));
    }

    getRiMasterRelationAuditGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                alignment: 'center',
                dataField: 'partRevision',
                caption: lang['PART_REVISION']
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang['REVISED_BY']
            },
            {
                alignment: 'center',
                dataField: 'dateModified',
                dataType: "date",
                caption: lang['DATE_REVISED']
            },
            {
                alignment: 'center',
                dataField: 'useAsFirstRcpt',
                caption: lang['RECORD_USED_IN_FIRST_RECEIPT']
            },
            {
                alignment: 'center',
                dataField: 'firstDate',
                dataType: "date",
                caption: lang['DATE_OF_FIRST_RECEIPT']
            },
            {
                alignment: 'center',
                dataField: 'forceFOnNextR',
                caption: lang['MARK_INSPECTION_TYPE_OF_FIRST_RECEIPT_ON_NEXT_RECEIPT']
            },
        ]
        return columns;
    }
}

