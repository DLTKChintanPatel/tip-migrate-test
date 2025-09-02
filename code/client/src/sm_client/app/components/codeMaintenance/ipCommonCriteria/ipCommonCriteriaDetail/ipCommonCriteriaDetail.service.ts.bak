import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn : 'root'
})
export class IpCommonCriteriaDetailService {
    constructor(private angularDataService: AngularDataService) {};

    getDescriptionListsData(request) {
        return this.angularDataService.getDescriptionListsData(request).pipe(
            map(response => response.body)
        );
    }

    getAqlSampleList(request) {
        return this.angularDataService.getAqlSampleList(request).pipe(
            map(response => response.body)
        );
    }

    getMemoText(request) {
        return this.angularDataService.getMemo(request).pipe(
            map(response => response.body)
        );
    }

    getMemoHistText(request) {
        return this.angularDataService.getMemoHistText(request).pipe(
            map(response => response.body)
        );
    }

    getIpCommonCriteriaHistory(request) {
        return this.angularDataService.getIpCommonCriteriaHistory(request).pipe(
            map(response => response.body)
        );
    }

    getAllCustomElements(params) {
        return this.angularDataService.getAllCustomElements(params).pipe(
            map(response => response.body)
        )
    }

    getInspectMachineFuncResponse(url?: string, params?: any) {
        return this.angularDataService.getInspectMachineFuncResponse(url, params);
    }

    getListGridColumns ( lang ) {
        let columns:TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang.COMMON_CRITERIA_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   lang.CLASSIFICATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'firstarticle',
                "caption":   lang.FIRST_ARTICLE
            },
            {
                "alignment": 'center',
                "dataField": 'lotByLot',
                "caption":   lang.STANDARD_LOT
            },
            {
                "alignment": 'center',
                "dataField": 'engineering',
                "caption":   lang.ENGINEERING
            },
            {
                "alignment": 'center',
                "dataField": 'rework',
                "caption":   lang.REWORK
            },
            {
                "alignment": 'center',
                "dataField": 'aql',
                "caption":   lang.AQL
            },
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang.QUANTITY_OR_PERCENT
            },
            {
                "alignment": 'center',
                "dataField": 'inspectionLevel',
                "caption":   lang.INSPECTION_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'measurementReq',
                "caption":   lang.MEASUREMENT_REQURED
            },
            {
                "alignment": 'center',
                "dataField": 'minimumDecimalPrecision',
                "caption":   lang.MINIMUM_DECIMAL_PRECISION
            },
            {
                "alignment": 'center',
                "dataField": 'specMin',
                "caption":   lang.MINIMUM
            },
            {
                "alignment": 'center',
                "dataField": 'specMax',
                "caption":   lang.MAXIMUM
            },
            {
                "alignment": 'center',
                "dataField": 'target',
                "caption":   lang.TARGET
            },
            {
                "alignment": 'center',
                "dataField": 'negativeTolerance',
                "caption":   lang.NEGATIVE_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'bilateralTolerance',
                "caption":   lang.BILETERAL_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'positiveTolerance',
                "caption":   lang.POSITIVE_TOLERANCE
            },
            //{
            //    alignment: 'center',
            //    dataField: 'attribute',
            //    caption: lang.ATTRIBUTE_VARIABLE
            //},
            {
                "alignment": 'center',
                "dataField": 'toleranceType',
                "caption":   lang.TOLERANCE_CONTROL
            },
            {
                "alignment": 'center',
                "dataField": 'measurementType',
                "caption":   lang.METHOD
            },
            {
                "alignment": 'center',
                "dataField": 'units2',
                "caption":   lang.UNIT_OF_MEASURE
            },
            {
                "alignment": 'center',
                "dataField": 'gdtPrimary',
                "caption":   lang.GDT
            },
            {
                "alignment": 'center',
                "dataField": 'gdtDescription',
                "caption":   lang.GDT_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'spcCritSn',
                "caption":   lang.SPC_CRITERIA_SN
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang.DEFECT_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'referenceLocation',
                "caption":   lang.REFERENCE_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'critStatus',
                "caption":   lang.CRITERIA_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'approvedBy',
                "caption":   lang.APPROVED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  "date",
                "caption":   lang.DATE_APPROVED
            },
            {
                "alignment": 'center',
                "dataField": 'completedBy',
                "caption":   lang.COMPLETED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  "date",
                "caption":   lang.DATE_COMPLETED
            },
            //{
            //    alignment: 'center',
            //    dataField: 'preloadDataCaptureGrid',
            //    caption: lang.PRELOAD_DATA_CAPTURE_GRID
            //},
            {
                "alignment": 'center',
                "dataField": 'numberRowsPerPiece',
                "caption":   lang.NUMBER_OF_ROWS_PER_PIECE
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumbersRequired',
                "caption":   lang.REQUIRE_TOOL_NUMBER_ENTRY
            },
            {
                "alignment": 'center',
                "dataField": 'minimumNumberToolsRequired',
                "caption":   lang.MINIMUM_NUM_OF_TOOL_REQUIRED
            },
            //{
            //    alignment: 'center',
            //    dataField: 'showMeasurementLimits',
            //    caption: lang.SHOW_MEASUREMENT_LIMITS
            //},
            {
                "alignment": 'center',
                "dataField": 'requireRevision',
                "caption":   lang.REVISION_REQUIRED
            },
            {
                "alignment": 'center',
                "dataField": 'isReviewTextRevised',
                "caption":   lang.REVISION_APPR_COMMENT_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'prvntIfPriorCritIncmp',
                "caption":   lang.PREVENT_PROCESSING_PRIOR_CRIT_CODE_INCOMP
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getCustomDataCalcGridColumns(lang, retrievalMethods) {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'identifier',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.IDENTIFIER
            },
            {
                "alignment":    'center',
                "dataField":    'testName',
                "allowEditing":  true,
                "caption":       lang.TEST_NAME,
                "editCellTemplate": 'testNameEditTemplate',
                "cellTemplate": "testNameViewTemplate",

            },
            {
                "alignment":    'center',
                "dataField":    'displayOrder',
                "allowEditing":  true,
                "caption":      lang.DISPLAY_ORDER
            },
            {
                "alignment":          'center',
                "dataField":          'finalChekbox',
                "dataType":           "boolean",
                "cssClass":           'readonly',
                "allowEditing":       false,
                "caption":            lang.FINAL,
                "calculateCellValue": function (data) {
                    let cellvalue = data.finalChekbox == 'T' ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    let newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'valueDesc',
                "caption":   lang.VALUE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": "retrievalMethod",
                "caption":   lang.RETRIEVAL_METHOD,
                "lookup":    {
                    "dataSource":  retrievalMethods,
                    "valueExpr":   "method",
                    "displayExpr": "method"
                },
            },
            {
                "alignment": 'center',
                "dataField": 'deviceId',
                "caption":   lang.DEVICE_ID
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMin',
                "caption":   lang.TOLERANCE_MIN
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMax',
                "caption":   lang.TOLERANCE_MAX
            },
            {
                "alignment": 'center',
                "dataField": 'formula',
                "caption":   lang.FORMULA,
                "minWidth":  300
            }
        ];
        return columns;
    }

    getRequiredToolsGridColumns(lang) {
        let columns:TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'assetName',
                "caption":   lang.ASSET_NUMBER_ASSET_FAMILY,
                "editCellTemplate": "assetNameEditTemplate",
            },
            {
                "alignment":    'center',
                "dataField":    'assetType',
                "allowEditing": false,
                "caption":      lang.ASSET_TYPE
            } ];
        return columns;
    }

}