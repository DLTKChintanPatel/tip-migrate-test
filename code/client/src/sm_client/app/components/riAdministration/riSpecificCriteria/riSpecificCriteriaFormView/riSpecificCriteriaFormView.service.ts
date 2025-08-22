'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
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
				"id":	'riSpecificCriteriaFormViewGrid1',
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang['CRITERIA_REVISION']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid2',
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang['OPERATION_CODE']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid3',
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang['SKILL_LEVEL']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid4',
                "alignment": 'center',
                "dataField": 'referenceLocation',
                "caption":   lang['REFERENCE_LOCATION']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid5',
                "alignment": 'center',
                "dataField": 'completedBy',
                "caption":   lang['COMPLETED_BY']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid6',
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  "date",
                "caption":   lang['DATE_APPROVED']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid7',
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  "date",
                "caption":   lang['DATE_COMPLETED']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid8',
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang['STEP_ORDER']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid9',
                "alignment": 'center',
                "dataField": 'approvedBy',
                "caption":   lang['APPROVED_BY']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid10',
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang['DEFECT_LOCATION']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid11',
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang['PROCESS_CODE']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid12',
                "alignment": 'center',
                "dataField": 'customer',
                "caption":   lang['CUSTOMER']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid13',
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang['PART_REVISION']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid14',
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "caption":   lang['SUB_STEP_ORDER'],
                "visible":   false,
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid15',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER'],
                "visible":   false,
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid16',
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang['CRITERIA_CODE'],
                "visible":   false,
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid17',
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang['CRITERIA_DESC'],
                "visible":   false,
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid18',
                "alignment": 'center',
                "dataField": 'aql',
                "caption":   lang['AQL'],
                "visible":   false,
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid19',
                "alignment": 'center',
                "dataField": 'measurementReq',
                "caption":   lang['MEASUREMENT_REQURED'],
                "visible":   false,
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid20',
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED'],
                "visible":   false,
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid21',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid22',
                "alignment": 'center',
                "dataField": 'minimumDecimalPrecision',
                "caption":   lang['MINIMUM_DECIMAL_PRECISION']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid23',
                "alignment": 'center',
                "dataField": 'specMin',
                "caption":   lang['MINIMUM']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid24',
                "alignment": 'center',
                "dataField": 'specMax',
                "caption":   lang['MAXIMUM']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid25',
                "alignment": 'center',
                "dataField": 'target',
                "caption":   lang['TARGET']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid26',
                "alignment": 'center',
                "dataField": 'negativeTolerance',
                "caption":   lang['NEGATIVE_TOLERANCE']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid27',
                "alignment": 'center',
                "dataField": 'positiveTolerance',
                "caption":   lang['POSITIVE_TOLERANCE']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid28',
                "alignment": 'center',
                "dataField": 'bilateralTolerance',
                "caption":   lang['BILETERAL_TOLERANCE']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid29',
                "alignment": 'center',
                "dataField": 'firstarticle',
                "caption":   lang['FIRST_ARTICLE']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid30',
                "alignment": 'center',
                "dataField": 'lotByLot',
                "caption":   lang['STANDARD_LOT']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid31',
                "alignment": 'center',
                "dataField": 'rework',
                "caption":   lang['REWORK']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid32',
                "alignment": 'center',
                "dataField": 'engineering',
                "caption":   lang['ENGINEERING']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid33',
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   lang['CLASSIFICATION_CODE']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid34',
                "alignment": 'center',
                "dataField": 'inspectionLevel',
                "caption":   lang['INSPECTION_LEVEL']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid35',
                "alignment": 'center',
                "dataField": 'displayOrder',
                "caption":   lang['DISPLAY_ORDER']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid36',
                "alignment": 'center',
                "dataField": 'critSn',
                "caption":   lang['SEQUENCE_NUMBER']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid37',
                "alignment": 'center',
                "dataField": 'spcCritSn',
                "caption":   lang['SPC_CRITERIA_SN']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid38',
                "alignment": 'center',
                "dataField": 'periodType',
                "caption":   lang['SCHEDULE_TYPE']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid39',
                "alignment": 'center',
                "dataField": 'frequencyType',
                "caption":   lang['FREQUENCY_TYPE']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid40',
                "alignment": 'center',
                "dataField": 'frequency',
                "caption":   lang['FREQUENCY']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid41',
                "alignment": 'center',
                "dataField": 'quantityType',
                "caption":   lang['PEICES_AND_LOTS']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid42',
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang['QUANTITY']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid43',
                "alignment": 'center',
                "dataField": 'dateExpires',
                "dataType":  "date",
                "caption":   lang['DATE_EXPIRES']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid44',
                "alignment": 'center',
                "dataField": 'accountability',
                "caption":   lang['ACCOUNTABILITY_TYPE']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid45',
                "alignment": 'center',
                "dataField": 'critStatus',
                "caption":   lang['CRITERIA_STATUS']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid46',
                "alignment": 'center',
                "dataField": 'numberRowsPerPiece',
                "caption":   lang['NUMBER_OF_ROWS_PER_PIECE']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid47',
                "alignment":        'center',
                "dataField":        'gdtPrimary',
                "caption":          lang['GDT'],
                "cellTemplate":     "gdtPrimaryTemplate",
                "editCellTemplate": "gdtPrimaryTemplate",
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid48',
                "alignment": 'center',
                "dataField": 'gdtDescription',
                "caption":   lang['GDT_DESC']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid49',
                "alignment": 'center',
                "dataField": 'toolNumbersRequired',
                "caption":   lang['REQUIRE_TOOL_NUMBER_ENTRY']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid50',
                "alignment": 'center',
                "dataField": 'minimumNumberToolsRequired',
                "caption":   lang['MINIMUM_NUM_OF_TOOL_REQUIRED']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid51',
                "alignment": 'center',
                "dataField": 'componentPartNumber',
                "caption":   lang['COMPONENT_PART_NUMBER']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid52',
                "alignment": 'center',
                "dataField": 'requireRevision',
                "caption":   lang['REVISION_REQUIRED']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid53',
                "alignment": 'center',
                "dataField": 'isReviewTextRevised',
                "caption":   lang['REVISION_APPR_COMMENT_REVISED']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid54',
                "alignment": 'center',
                "dataField": 'forceCompReplacementCount',
                "caption":   lang['FORCE_COMPONENT_REPLACEMENT_VALUE']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid55',
                "alignment": 'center',
                "dataField": 'prvntIfPriorCritIncmp',
                "caption":   lang['PREVENT_PROCESSING_PRIOR_CRIT_CODE_INCOMP']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid56',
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
				"id":	'riSpecificCriteriaFormViewGrid57',
                "alignment": 'center',
                "dataField": 'assetName',
                "caption":   lang['ASSET_NUMBER_ASSET_FAMILY'],
                "cellTemplate": "requiredToolViewTemplate",
                "editCellTemplate": "requiredToolEditTemplate"
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid58',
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
				"id":	'riSpecificCriteriaFormViewGrid59',
                "alignment":    'center',
                "dataField":    'identifier',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang['IDENTIFIER']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid60',
                "alignment":    'center',
                "dataField":    'testName',
                "allowEditing": true,
                "caption":      lang['TEST_NAME']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid61',
                "alignment":    'center',
                "dataField":    'displayOrder',
                "allowEditing": true,
                "caption":      lang['DISPLAY_ORDER']
            },
            {
				"id":	'riSpecificCriteriaFormViewGrid62',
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

