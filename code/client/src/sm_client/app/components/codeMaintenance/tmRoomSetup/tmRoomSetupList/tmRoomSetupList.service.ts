// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class TmRoomSetupListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
          {
				"id":	'tmRoomSetupListGrid1',
            "alignment": 'center',
            "dataField": 'roomSetup',
            "caption":   lang['TRAINING_ROOM_SETUP']
        },
        {
				"id":	'tmRoomSetupListGrid2',
            "alignment": 'center',
            "dataField": 'roomSetupDesc',
            "caption":   lang['DESCRIPTION']
        },
        {
				"id":	'tmRoomSetupListGrid3',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT']
        },
        {
				"id":	'tmRoomSetupListGrid4',
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang['REVISED_BY']
        },
        {
				"id":	'tmRoomSetupListGrid5',
            "alignment": 'center',
            "dataType":  'date',
            "dataField": 'dateRevised',
            "format":    'MM/dd/yyyy HH:mm:ss',
            "caption":   lang['DATE_REVISED']
        }
        ]
        return columns;
    }
}

