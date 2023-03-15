// LINT_TAG 30530B5EE6757E93D30757F191DC6EBE568EE7DFC6A74784CC75A16249B10F1B
'use strict';
import { Injectable } from '@angular/core';
import $log from 'hlog';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class SpecificCalibrationListService {
    constructor (private angularDataService: AngularDataService) {

    }

    getCommodityListGridColumns(): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   'Commodity Code'
            },
            {
                "alignment": 'center',
                "dataField": 'commDesc',
                "caption":   'Description'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   'Business Unit'
            }
        ];
        return columns;
    }

    getListGridColumns ( lang: Map<string, string> ): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang["ASSET_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang["SPECIFIC_CRIT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang["REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'critCodeOrder',
                "caption":   lang["DISPLAY_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'measurementReq',
                "caption":   lang["MEASUREMENT_REQURED"]
            },
            {
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'date',
                "caption":   lang["DATE_REVISED"]
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["REVISED_BY"]
            },

            {
                "alignment": 'center',
                "dataField": 'minimumDecimalPrecision',
                "caption":   lang["MINIMUM_DECIMAL_PRECISION"]
            },
            {
                "alignment":    'center',
                "dataField":    'specMin',
                "caption":      lang["MINIMUM"],
                "cellTemplate": ( container, options ) => {
                    let convertedContainer = $(container);
                    if (options.data.specMin != null && options.data.minimumDecimalPrecision != null) {
                        convertedContainer[0].innerText = Number(options.data.specMin).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        convertedContainer[0].innerText = options.data.specMin;
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'specMax',
                "caption":      lang["MAXIMUM"],
                "cellTemplate": ( container, options ) => {
                    let convertedContainer = $(container);
                    if (options.data.specMax != null && options.data.minimumDecimalPrecision != null) {
                        convertedContainer[0].innerText = Number(options.data.specMax).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        convertedContainer[0].innerText = options.data.specMax;
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'target',
                "caption":      lang["TARGET"],
                "cellTemplate": ( container, options ) => {
                    let convertedContainer = $(container);
                    if (options.data.target != null && options.data.minimumDecimalPrecision != null) {
                        convertedContainer[0].innerText = Number(options.data.target).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        convertedContainer[0].innerText = options.data.target;
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'negativeTolerance',
                "caption":      lang["NEGATIVE_TOLERANCE"],
                "cellTemplate": ( container, options ) => {
                    let convertedContainer = $(container);
                    if (options.data.target != null && options.data.minimumDecimalPrecision != null) {
                        convertedContainer[0].innerText = Number(options.data.negativeTolerance).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        convertedContainer[0].innerText = options.data.negativeTolerance;
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'bilateralTolerance',
                "caption":      lang["BILETERAL_TOLERANCE"],
                "cellTemplate": ( container, options ) => {
                    let convertedContainer = $(container);
                    if (options.data.target != null && options.data.minimumDecimalPrecision != null) {
                        convertedContainer[0].innerText = Number(options.data.bilateralTolerance).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        convertedContainer[0].innerText = options.data.bilateralTolerance;
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'positiveTolerance',
                "caption":      lang["POSITIVE_TOLERANCE"],
                "cellTemplate": ( container, options ) => {
                    let convertedContainer = $(container);
                    if (options.data.target != null && options.data.minimumDecimalPrecision != null) {
                        convertedContainer[0].innerText = Number(options.data.positiveTolerance).toFixed(options.data.minimumDecimalPrecision);
                    } else {
                        convertedContainer[0].innerText = options.data.positiveTolerance;
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'measurementType',
                "caption":   lang["ATTRIBUTE_VARIABLE"]
            },
            {
                "alignment": 'center',
                "dataField": 'units2',
                "caption":   lang["UNIT_OF_MEASURE"]
            },
            {
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   lang["CLASSIFICATION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'passFailRequired',
                "caption":   lang["PASS_OR_FAIL_REQUIRED"]
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang["SKILL_LEVEL"]
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceType',
                "caption":   lang["TOLERANCE_CONTROL"]
            },
            {
                "alignment": 'center',
                "dataField": 'preloadQtyType',
                "caption":   lang["PRELOAD_DATA_CAPTURE_GRID"]
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumbersRequired',
                "caption":   lang["REQUIRE_TOOL_NUMBER_ENTRY"]
            },
            {
                "alignment": 'center',
                "dataField": 'minimumNumberToolsRequired',
                "caption":   lang["MINIMUM_NUM_OF_TOOL_REQUIRED"]
            },
            {
                "alignment": 'center',
                "dataField": 'showMeasurementLimits',
                "caption":   lang["SHOW_MEASUREMENT_LIMITS"]
            },
            {
                "alignment": 'center',
                "dataField": 'gdtPrimary',
                "caption":   lang["GDT"]
            },
            {
                "alignment": 'center',
                "dataField": 'gdtDescription',
                "caption":   lang["GDT_DESC"]
            }
        ];
        return columns;
    }
}
