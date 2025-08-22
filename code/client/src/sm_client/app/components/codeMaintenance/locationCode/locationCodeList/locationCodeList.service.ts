// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class LocationCodeListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
          {
				"id":	'locationCodeListGrid1',
            "alignment": 'center',
            "dataField": 'locateCode',
            "caption":   lang['LOCATION_CODE']
        },
        {
				"id":	'locationCodeListGrid2',
            "alignment": 'center',
            "dataField": 'locateCodeDesc',
            "caption":   lang['DESCRIPTION']
        },
        {
				"id":	'locationCodeListGrid3',
            "alignment": 'center',
            "dataField": 'appliesToAm',
            "caption":   lang['APPLIES_TO_AM']
        },
        {
				"id":	'locationCodeListGrid4',
            "alignment": 'center',
            "dataField": 'appliesToCa',
            "caption":   lang['APPLIES_TO_CA']
        },
        {
				"id":	'locationCodeListGrid5',
            "alignment": 'center',
            "dataField": 'appliesToCh',
            "caption":   lang['APPLIES_TO_CH']
        },
        {
				"id":	'locationCodeListGrid6',
            "alignment": 'center',
            "dataField": 'appliesToDm',
            "caption":   lang['APPLIES_TO_DM']
        },
        {
				"id":	'locationCodeListGrid7',
            "alignment": 'center',
            "dataField": 'appliesToGt',
            "caption":   lang['APPLIES_TO_GT']
        },
        {
				"id":	'locationCodeListGrid8',
            "alignment": 'center',
            "dataField": 'appliesToIp',
            "caption":   lang['APPLIES_TO_IP']
        },
        {
				"id":	'locationCodeListGrid9',
            "alignment": 'center',
            "dataField": 'appliesToNc',
            "caption":   lang['APPLIES_TO_NC']
        },
        {
				"id":	'locationCodeListGrid10',
            "alignment": 'center',
            "dataField": 'appliesToRi',
            "caption":   lang['APPLIES_TO_RI']
        },
        {
				"id":	'locationCodeListGrid11',
            "alignment": 'center',
            "dataField": 'appliesToSn',
            "caption":   lang['APPLIES_TO_SN']
        },
        {
				"id":	'locationCodeListGrid12',
            "alignment": 'center',
            "dataField": 'appliesToTm',
            "caption":   lang['APPLIES_TO_TM']
        },
        {
				"id":	'locationCodeListGrid13',
            "alignment": 'center',
            "dataField": 'appliesToIm',
            "caption":   lang['APPLIES_TO_TCM']
        },
        {
				"id":	'locationCodeListGrid14',
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT']
        },
        {
				"id":	'locationCodeListGrid15',
            "alignment": 'center',
            "dataField": 'useLocToBinLocRel',
            "caption":   lang['USE_LOCATION_TO_BIN_LOCATION']
        },
        {
				"id":	'locationCodeListGrid16',
            "alignment": 'center',
            "dataField": 'primaryLocationContact',
            "caption":   lang['PRIMARY_LOCATION']
        },
        {
				"id":	'locationCodeListGrid17',
            "alignment": 'center',
            "dataField": 'secondaryLocationContact',
            "caption":   lang['SECONDARY_LOCATION']
        },
        {
				"id":	'locationCodeListGrid18',
            "alignment": 'center',
            "dataField": 'alternateLocationContact',
            "caption":   lang['ALTERNATE_CONTRACT']
        },
        {
				"id":	'locationCodeListGrid19',
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang['REVISED_BY']
        },
        {
				"id":	'locationCodeListGrid20',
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

