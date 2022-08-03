// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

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
            "alignment": 'center',
            "dataField": 'locateCode',
            "caption":   lang['LOCATION_CODE']
        },
        {
            "alignment": 'center',
            "dataField": 'locateCodeDesc',
            "caption":   lang['DESCRIPTION']
        },
        {
            "alignment": 'center',
            "dataField": 'appliesToAm',
            "caption":   lang['APPLIES_TO_AM']
        },
        {
            "alignment": 'center',
            "dataField": 'appliesToCa',
            "caption":   lang['APPLIES_TO_CA']
        },
        {
            "alignment": 'center',
            "dataField": 'appliesToCh',
            "caption":   lang['APPLIES_TO_CH']
        },
        {
            "alignment": 'center',
            "dataField": 'appliesToDm',
            "caption":   lang['APPLIES_TO_DM']
        },
        {
            "alignment": 'center',
            "dataField": 'appliesToGt',
            "caption":   lang['APPLIES_TO_GT']
        },
        {
            "alignment": 'center',
            "dataField": 'appliesToIp',
            "caption":   lang['APPLIES_TO_IP']
        },
        {
            "alignment": 'center',
            "dataField": 'appliesToNc',
            "caption":   lang['APPLIES_TO_NC']
        },
        {
            "alignment": 'center',
            "dataField": 'appliesToRi',
            "caption":   lang['APPLIES_TO_RI']
        },
        {
            "alignment": 'center',
            "dataField": 'appliesToSn',
            "caption":   lang['APPLIES_TO_SN']
        },
        {
            "alignment": 'center',
            "dataField": 'appliesToTm',
            "caption":   lang['APPLIES_TO_TM']
        },
        {
            "alignment": 'center',
            "dataField": 'appliesToIm',
            "caption":   lang['APPLIES_TO_TCM']
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang['BUSINESS_UNIT']
        },
        {
            "alignment": 'center',
            "dataField": 'useLocToBinLocRel',
            "caption":   lang['USE_LOCATION_TO_BIN_LOCATION']
        },
        {
            "alignment": 'center',
            "dataField": 'primaryLocationContact',
            "caption":   lang['PRIMARY_LOCATION']
        },
        {
            "alignment": 'center',
            "dataField": 'secondaryLocationContact',
            "caption":   lang['SECONDARY_LOCATION']
        },
        {
            "alignment": 'center',
            "dataField": 'alternateLocationContact',
            "caption":   lang['ALTERNATE_CONTRACT']
        },
        {
            "alignment": 'center',
            "dataField": 'revisedBy',
            "caption":   lang['REVISED_BY']
        },
        {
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

