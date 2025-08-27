'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class CommonCalibrationListService {
    constructor (public angularDataService: AngularDataService) {
    }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang['COMMON_CRITERIA_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang['REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang['SKILL_LEVEL']
            },
            {
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   lang['CLASSIFICATION_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'measurementReq',
                "caption":   lang['MEASUREMENT_REQURED']
            },
            {
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED']
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'minimumDecimalPrecision',
                "caption":   lang['MINIMUM_DECIMAL_PRECISION']
            },
            {
                "alignment":    'center',
                "dataField":    'specMin',
                "caption":      lang['MINIMUM']
            },
            {
                "alignment":    'center',
                "dataField":    'specMax',
                "caption":      lang['MAXIMUM']
            },
            {
                "alignment":    'center',
                "dataField":    'target',
                "caption":      lang['TARGET']
            },
            {
                "alignment":    'center',
                "dataField":    'negativeTolerance',
                "caption":      lang['NEGATIVE_TOLERANCE']
            },
            {
                "alignment":    'center',
                "dataField":    'bilateralTolerance',
                "caption":      lang['BILETERAL_TOLERANCE']
            },
            {
                "alignment":    'center',
                "dataField":    'positiveTolerance',
                "caption":      lang['POSITIVE_TOLERANCE']
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceType',
                "caption":   lang['TOLERANCE_CONTROL']
            },
            {
                "alignment": 'center',
                "dataField": 'measurementType',
                "caption":   lang['METHOD']
            },
            {
                "alignment": 'center',
                "dataField": 'units2',
                "caption":   lang['UNIT_OF_MEASURE']
            },
            {
                "alignment": 'center',
                "dataField": 'gdtPrimary',
                "caption":   lang['GDT']
            },
            {
                "alignment": 'center',
                "dataField": 'gdtDescription',
                "caption":   lang['GDT_DESC']
            },
            {
                "alignment": 'center',
                "dataField": 'spcCritSn',
                "caption":   lang['SPC_CRITERIA_SN']
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang['DEFECT_LOCATION']
            },
            {
                "alignment": 'center',
                "dataField": 'preloadQtyType',
                "caption":   lang['PRELOAD_DATA_CAPTURE_GRID']
            },
            {
                "alignment": 'center',
                "dataField": 'numberRowsPerPiece',
                "caption":   lang['NUMBER_OF_ROWS_PER_PIECE']
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumbersRequired',
                "caption":   lang['REQUIRE_TOOL_NUMBER_ENTRY']
            },
            {
                "alignment": 'center',
                "dataField": 'minimumNumberToolsRequired',
                "caption":   lang['MINIMUM_NUM_OF_TOOL_REQUIRED']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }
}