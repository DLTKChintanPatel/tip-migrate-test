// LINT_TAG 4A0EF17EFB6B72075A24638BE0BB020ADFE1403DC6D5225E246ACADCEB67053C
'use strict';
import { Injectable } from "@angular/core";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { UnlockRecordLockRequestDTO } from "src/sm_client/app/common/dataservice/dto/unlockRecordLockRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class RecordLockListService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'recordLockListGrid1',
                alignment: 'center',
                dataField: 'lockSn',
                caption:   lang['SEQUENCE_NUMBER']
            },
            {
				"id":	'recordLockListGrid2',
                alignment: 'center',
                dataField: 'lockValue',
                caption:   lang['LOCK_VALUE']
            },
            {
				"id":	'recordLockListGrid3',
                alignment: 'center',
                dataField: 'lockBy',
                caption:   lang['LOCKED_BY']
            },
            {
				"id":	'recordLockListGrid4',
                alignment: 'center',
                dataField: 'lockDateValue',
                dataType:  'datetime',
                format:    "MM/dd/yyyy hh:mm:ss a",
                caption:   lang['DATE_LOCKED']
            },
            {
				"id":	'recordLockListGrid5',
                alignment: 'center',
                dataField: 'moduleCode',
                caption:   lang['MODULE']
            },
            {
				"id":	'recordLockListGrid6',
                alignment: 'center',
                dataField: 'recordLocked',
                caption:   lang['LOCK_STATUS']
            },
            {
				"id":	'recordLockListGrid7',
                alignment: 'center',
                dataField: 'businessUnit',
                caption:   lang['BUSINESS_UNIT']
            },
            {
				"id":	'recordLockListGrid8',
                alignment: 'center',
                dataField: 'lockedForOffline',
                caption:   lang['LOCKED_FOR_OFFLINE']
            },

        ];
        return columns;
    }

    unlockRecordLocks(params: UnlockRecordLockRequestDTO) {
        return this.angularDataService.unlockRecordLocks(params).pipe(
            map(response => response.body))
    }
}
