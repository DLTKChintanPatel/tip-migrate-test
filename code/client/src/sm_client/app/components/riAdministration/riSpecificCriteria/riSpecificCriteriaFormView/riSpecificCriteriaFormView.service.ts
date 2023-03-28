'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { DefaultListsForCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defaultListsForCriteriaRequestDTO.model';
import { GetAQLListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAQLListRequestDTO.model';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import { RiCriteriaReqToolListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCriteriaReqToolListRequestDTO.model';
import { RiSpecificCriteriaHistoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riSpecificCriteriaHistoryRequestDTO.model';
import { SaveDeleteRiSpecCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveDeleteRiSpecCritRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class RiSpecificCriteriaFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getDescriptionListsData(params: DefaultListsForCriteriaRequestDTO) {
        return this.angularDataService.getDescriptionListsData(params)
          .pipe(map(response => response.body));
    }

    getMemoText(params : MemoRequestDTO) {
        return this.angularDataService.getMemoText(params)
            .pipe(map(response => response.body));
    }

    getMemoHistText(params : MemoRequestDTO) {
        return this.angularDataService.getMemoHistText(params)
            .pipe(map(response => response.body));
    }

    getAqlSampleList(params : GetAQLListRequestDTO) {
        return this.angularDataService.getAqlSampleList(params)
            .pipe(map(response => response.body));
    }

    getRiSpecificCriteriaHistory(params : RiSpecificCriteriaHistoryRequestDTO) {
        return this.angularDataService.getRiSpecificCriteriaHistory(params)
            .pipe(map(response => response.body));
    }

    getAllCustomElements(params : CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params)
            .pipe(map(response => response.body));
    }

    getInspectMachineFuncResponse(url: string, params : any) {
        return this.angularDataService.getInspectMachineFuncResponse(url, params);
    }

    getRiCriteriaReqToolList(params: RiCriteriaReqToolListRequestDTO) {
        return this.angularDataService.getRiCriteriaReqToolList(params)
        .pipe(map(response => response.body));
    }

    saveRiCriteriaRecord(params: SaveDeleteRiSpecCritRequestDTO) {
        return this.angularDataService.saveRiCriteriaRecord(params)
        .pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang['CRITERIA_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang['OPERATION_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang['SKILL_LEVEL']
            },
            {
                "alignment": 'center',
                "dataField": 'referenceLocation',
                "caption":   lang['REFERENCE_LOCATION']
            },
            {
                "alignment": 'center',
                "dataField": 'completedBy',
                "caption":   lang['COMPLETED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  "date",
                "caption":   lang['DATE_APPROVED']
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  "date",
                "caption":   lang['DATE_COMPLETED']
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang['STEP_ORDER']
            },
            {
                "alignment": 'center',
                "dataField": 'approvedBy',
                "caption":   lang['APPROVED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang['DEFECT_LOCATION']
            },
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang['PROCESS_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'customer',
                "caption":   lang['CUSTOMER']
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang['PART_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "caption":   lang['SUB_STEP_ORDER'],
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER'],
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang['CRITERIA_CODE'],
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang['CRITERIA_DESC'],
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'aql',
                "caption":   lang['AQL'],
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'measurementReq',
                "caption":   lang['MEASUREMENT_REQURED'],
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED'],
                "visible":   false,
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
                "alignment": 'center',
                "dataField": 'specMin',
                "caption":   lang['MINIMUM']
            },
            {
                "alignment": 'center',
                "dataField": 'specMax',
                "caption":   lang['MAXIMUM']
            },
            {
                "alignment": 'center',
                "dataField": 'target',
                "caption":   lang['TARGET']
            },
            {
                "alignment": 'center',
                "dataField": 'negativeTolerance',
                "caption":   lang['NEGATIVE_TOLERANCE']
            },
            {
                "alignment": 'center',
                "dataField": 'positiveTolerance',
                "caption":   lang['POSITIVE_TOLERANCE']
            },
            {
                "alignment": 'center',
                "dataField": 'bilateralTolerance',
                "caption":   lang['BILETERAL_TOLERANCE']
            },
            {
                "alignment": 'center',
                "dataField": 'firstarticle',
                "caption":   lang['FIRST_ARTICLE']
            },
            {
                "alignment": 'center',
                "dataField": 'lotByLot',
                "caption":   lang['STANDARD_LOT']
            },
            {
                "alignment": 'center',
                "dataField": 'rework',
                "caption":   lang['REWORK']
            },
            {
                "alignment": 'center',
                "dataField": 'engineering',
                "caption":   lang['ENGINEERING']
            },
            {
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   lang['CLASSIFICATION_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'inspectionLevel',
                "caption":   lang['INSPECTION_LEVEL']
            },
            {
                "alignment": 'center',
                "dataField": 'displayOrder',
                "caption":   lang['DISPLAY_ORDER']
            },
            {
                "alignment": 'center',
                "dataField": 'critSn',
                "caption":   lang['SEQUENCE_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'spcCritSn',
                "caption":   lang['SPC_CRITERIA_SN']
            },
            {
                "alignment": 'center',
                "dataField": 'periodType',
                "caption":   lang['SCHEDULE_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'frequencyType',
                "caption":   lang['FREQUENCY_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'frequency',
                "caption":   lang['FREQUENCY']
            },
            {
                "alignment": 'center',
                "dataField": 'quantityType',
                "caption":   lang['PEICES_AND_LOTS']
            },
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang['QUANTITY']
            },
            {
                "alignment": 'center',
                "dataField": 'dateExpires',
                "dataType":  "date",
                "caption":   lang['DATE_EXPIRES']
            },
            {
                "alignment": 'center',
                "dataField": 'accountability',
                "caption":   lang['ACCOUNTABILITY_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'critStatus',
                "caption":   lang['CRITERIA_STATUS']
            },
            {
                "alignment": 'center',
                "dataField": 'numberRowsPerPiece',
                "caption":   lang['NUMBER_OF_ROWS_PER_PIECE']
            },
            {
                "alignment":        'center',
                "dataField":        'gdtPrimary',
                "caption":          lang['GDT'],
                "cellTemplate":     "gdtPrimaryTemplate",
                "editCellTemplate": "gdtPrimaryTemplate",
            },
            {
                "alignment": 'center',
                "dataField": 'gdtDescription',
                "caption":   lang['GDT_DESC']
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
                "dataField": 'componentPartNumber',
                "caption":   lang['COMPONENT_PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'requireRevision',
                "caption":   lang['REVISION_REQUIRED']
            },
            {
                "alignment": 'center',
                "dataField": 'isReviewTextRevised',
                "caption":   lang['REVISION_APPR_COMMENT_REVISED']
            },
            {
                "alignment": 'center',
                "dataField": 'forceCompReplacementCount',
                "caption":   lang['FORCE_COMPONENT_REPLACEMENT_VALUE']
            },
            {
                "alignment": 'center',
                "dataField": 'prvntIfPriorCritIncmp',
                "caption":   lang['PREVENT_PROCESSING_PRIOR_CRIT_CODE_INCOMP']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
        ]
        return columns;
    }

    getrequiredToolsGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'assetName',
                "caption":   lang['ASSET_NUMBER_ASSET_FAMILY'],
                "cellTemplate": "requiredToolViewTemplate",
                "editCellTemplate": "requiredToolEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'assetType',
                "allowEditing": false,
                "caption":      lang['ASSET_TYPE']
            } ];
        return columns;
    }

    getCustomDataCalcGridColumns(lang: Map<string, string>, retrievalMethods: { method: string; }[]) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment":    'center',
                "dataField":    'identifier',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang['IDENTIFIER']
            },
            {
                "alignment":    'center',
                "dataField":    'testName',
                "allowEditing": true,
                "caption":      lang['TEST_NAME']
            },
            {
                "alignment":    'center',
                "dataField":    'displayOrder',
                "allowEditing": true,
                "caption":      lang['DISPLAY_ORDER']
            },
            {
                "alignment":          'center',
                "dataField":          'finalChekbox',
                "dataType":           "boolean",
                "cssClass":           'readonly',
                "allowEditing":       false,
                "caption":            lang['FINAL'],
                "calculateCellValue": function (data) {
                    let cellvalue = data.finalChekbox == 'T' ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'valueDesc',
                "caption":   lang['VALUE_DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": "retrievalMethod",
                "caption":   lang['RETRIEVAL_METHOD'],
                "lookup":    {
                    "dataSource":  retrievalMethods,
                    "valueExpr":   "method",
                    "displayExpr": "method"
                },
            },
            {
                "alignment": 'center',
                "dataField": 'deviceId',
                "caption":   lang['DEVICE_ID']
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMin',
                "caption":   lang['TOLERANCE_MIN']
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMax',
                "caption":   lang['TOLERANCE_MAX']
            },
            {
                "alignment": 'center',
                "dataField": 'formula',
                "caption":   lang['FORMULA'],
                "minWidth":  300
            }
        ];
        return columns;
    }
}

