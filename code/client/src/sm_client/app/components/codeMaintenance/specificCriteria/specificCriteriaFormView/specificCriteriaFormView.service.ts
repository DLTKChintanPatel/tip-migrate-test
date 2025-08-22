'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DefaultListsForCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defaultListsForCriteriaRequestDTO.model';
import { GetAQLListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAQLListRequestDTO.model';
import { IpCriteriaBaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipCriteriaBaseRequestDTO.model';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import { IpCriteriaReqToolListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipCriteriaReqToolListRequestDTO.model';
import { SaveIpCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveIpCriteriaRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class SpecificCriteriaFormViewService {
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

    getIpCriteriaHistory(params : IpCriteriaBaseRequestDTO) {
        return this.angularDataService.getIpCriteriaHistory(params)
            .pipe(map(response => response.body));
    }

    getAllCustomElements(params : CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params)
            .pipe(map(response => response.body));
    }

    getInspectMachineFuncResponse(url: string, params : any) {
        return this.angularDataService.getInspectMachineFuncResponse(url, params);
    }

    getIpCriteriaReqToolList(params: IpCriteriaReqToolListRequestDTO) {
        return this.angularDataService.getIpCriteriaReqToolList(params)
        .pipe(map(response => response.body));
    }

    saveIpCriteriaRecord(params: SaveIpCriteriaRequestDTO) {
        return this.angularDataService.saveIpCriteriaRecord(params)
        .pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'specificCriteriaFormViewGrid1',
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang['OPERATION_CODE']
            },
            {
				"id":	'specificCriteriaFormViewGrid2',
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang['SKILL_LEVEL']
            },
            {
				"id":	'specificCriteriaFormViewGrid3',
                "alignment": 'center',
                "dataField": 'referenceLocation',
                "caption":   lang['REFERENCE_LOCATION']
            },
            {
				"id":	'specificCriteriaFormViewGrid4',
                "alignment": 'center',
                "dataField": 'completedBy',
                "caption":   lang['COMPLETED_BY']
            },
            {
				"id":	'specificCriteriaFormViewGrid5',
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  "date",
                "caption":   lang['DATE_APPROVED']
            },
            {
				"id":	'specificCriteriaFormViewGrid6',
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang['CRITERIA_REVISION']
            },
            {
				"id":	'specificCriteriaFormViewGrid7',
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  "date",
                "caption":   lang['DATE_COMPLETED']
            },
            {
				"id":	'specificCriteriaFormViewGrid8',
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang['STEP_ORDER']
            },
            {
				"id":	'specificCriteriaFormViewGrid9',
                "alignment": 'center',
                "dataField": 'approvedBy',
                "caption":   lang['APPROVED_BY']
            },
            {
				"id":	'specificCriteriaFormViewGrid10',
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang['DEFECT_LOCATION']
            },
            {
				"id":	'specificCriteriaFormViewGrid11',
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang['PROCESS_CODE']
            },
            {
				"id":	'specificCriteriaFormViewGrid12',
                "alignment": 'center',
                "dataField": 'customer',
                "caption":   lang['CUSTOMER']
            },
            {
				"id":	'specificCriteriaFormViewGrid13',
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang['PART_REVISION']
            },
            {
				"id":	'specificCriteriaFormViewGrid14',
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "caption":   lang['SUB_STEP_ORDER'],
                "visible":   false,
            },
            {
				"id":	'specificCriteriaFormViewGrid15',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER'],
                "visible":   false,
            },
            {
				"id":	'specificCriteriaFormViewGrid16',
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang['CRITERIA_CODE'],
                "visible":   false,
            },
            {
				"id":	'specificCriteriaFormViewGrid17',
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang['CRITERIA_DESC'],
                "visible":   false,
            },
            {
				"id":	'specificCriteriaFormViewGrid18',
                "alignment": 'center',
                "dataField": 'aql',
                "caption":   lang['AQL'],
                "visible":   false,
            },
            {
				"id":	'specificCriteriaFormViewGrid19',
                "alignment": 'center',
                "dataField": 'measurementReq',
                "caption":   lang['MEASUREMENT_REQURED'],
                "visible":   false,
            },
            {
				"id":	'specificCriteriaFormViewGrid20',
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED'],
                "visible":   false,
            },
            {
				"id":	'specificCriteriaFormViewGrid21',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
				"id":	'specificCriteriaFormViewGrid22',
                "alignment": 'center',
                "dataField": 'minimumDecimalPrecision',
                "caption":   lang['MINIMUM_DECIMAL_PRECISION']
            },
            {
				"id":	'specificCriteriaFormViewGrid23',
                "alignment": 'center',
                "dataField": 'specMin',
                "caption":   lang['MINIMUM']
            },
            {
				"id":	'specificCriteriaFormViewGrid24',
                "alignment": 'center',
                "dataField": 'specMax',
                "caption":   lang['MAXIMUM']
            },
            {
				"id":	'specificCriteriaFormViewGrid25',
                "alignment": 'center',
                "dataField": 'target',
                "caption":   lang['TARGET']
            },
            {
				"id":	'specificCriteriaFormViewGrid26',
                "alignment": 'center',
                "dataField": 'negativeTolerance',
                "caption":   lang['NEGATIVE_TOLERANCE']
            },
            {
				"id":	'specificCriteriaFormViewGrid27',
                "alignment": 'center',
                "dataField": 'positiveTolerance',
                "caption":   lang['POSITIVE_TOLERANCE']
            },
            {
				"id":	'specificCriteriaFormViewGrid28',
                "alignment": 'center',
                "dataField": 'bilateralTolerance',
                "caption":   lang['BILETERAL_TOLERANCE']
            },
            {
				"id":	'specificCriteriaFormViewGrid29',
                "alignment": 'center',
                "dataField": 'firstarticle',
                "caption":   lang['FIRST_ARTICLE']
            },
            {
				"id":	'specificCriteriaFormViewGrid30',
                "alignment": 'center',
                "dataField": 'lotByLot',
                "caption":   lang['STANDARD_LOT']
            },
            {
				"id":	'specificCriteriaFormViewGrid31',
                "alignment": 'center',
                "dataField": 'rework',
                "caption":   lang['REWORK']
            },
            {
				"id":	'specificCriteriaFormViewGrid32',
                "alignment": 'center',
                "dataField": 'engineering',
                "caption":   lang['ENGINEERING']
            },
            {
				"id":	'specificCriteriaFormViewGrid33',
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   lang['CLASSIFICATION_CODE']
            },
            {
				"id":	'specificCriteriaFormViewGrid34',
                "alignment": 'center',
                "dataField": 'inspectionLevel',
                "caption":   lang['INSPECTION_LEVEL']
            },
            {
				"id":	'specificCriteriaFormViewGrid35',
                "alignment": 'center',
                "dataField": 'displayOrder',
                "caption":   lang['DISPLAY_ORDER']
            },
            {
				"id":	'specificCriteriaFormViewGrid36',
                "alignment": 'center',
                "dataField": 'critSn',
                "caption":   lang['SEQUENCE_NUMBER']
            },
            {
				"id":	'specificCriteriaFormViewGrid37',
                "alignment": 'center',
                "dataField": 'spcCritSn',
                "caption":   lang['SPC_CRITERIA_SN']
            },
            {
				"id":	'specificCriteriaFormViewGrid38',
                "alignment": 'center',
                "dataField": 'periodType',
                "caption":   lang['SCHEDULE_TYPE']
            },
            {
				"id":	'specificCriteriaFormViewGrid39',
                "alignment": 'center',
                "dataField": 'frequencyType',
                "caption":   lang['FREQUENCY_TYPE']
            },
            {
				"id":	'specificCriteriaFormViewGrid40',
                "alignment": 'center',
                "dataField": 'frequency',
                "caption":   lang['FREQUENCY']
            },
            {
				"id":	'specificCriteriaFormViewGrid41',
                "alignment": 'center',
                "dataField": 'quantityType',
                "caption":   lang['PEICES_AND_LOTS']
            },
            {
				"id":	'specificCriteriaFormViewGrid42',
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang['QUANTITY']
            },
            {
				"id":	'specificCriteriaFormViewGrid43',
                "alignment": 'center',
                "dataField": 'dateExpires',
                "dataType":  "date",
                "caption":   lang['DATE_EXPIRES']
            },
            {
				"id":	'specificCriteriaFormViewGrid44',
                "alignment": 'center',
                "dataField": 'accountability',
                "caption":   lang['ACCOUNTABILITY_TYPE']
            },
            {
				"id":	'specificCriteriaFormViewGrid45',
                "alignment": 'center',
                "dataField": 'critStatus',
                "caption":   lang['CRITERIA_STATUS']
            },
            {
				"id":	'specificCriteriaFormViewGrid46',
                "alignment": 'center',
                "dataField": 'numberRowsPerPiece',
                "caption":   lang['NUMBER_OF_ROWS_PER_PIECE']
            },
            {
				"id":	'specificCriteriaFormViewGrid47',
                "alignment": 'center',
                "dataField": 'gdtPrimary',
                "caption":   lang['GDT']
            },
            {
				"id":	'specificCriteriaFormViewGrid48',
                "alignment": 'center',
                "dataField": 'gdtDescription',
                "caption":   lang['GDT_DESC']
            },
            {
				"id":	'specificCriteriaFormViewGrid49',
                "alignment": 'center',
                "dataField": 'toolNumbersRequired',
                "caption":   lang['REQUIRE_TOOL_NUMBER_ENTRY']
            },
            {
				"id":	'specificCriteriaFormViewGrid50',
                "alignment": 'center',
                "dataField": 'minimumNumberToolsRequired',
                "caption":   lang['MINIMUM_NUM_OF_TOOL_REQUIRED']
            },
            {
				"id":	'specificCriteriaFormViewGrid51',
                "alignment": 'center',
                "dataField": 'componentPartNumber',
                "caption":   lang['COMPONENT_PART_NUMBER']
            },
            {
				"id":	'specificCriteriaFormViewGrid52',
                "alignment": 'center',
                "dataField": 'requireRevision',
                "caption":   lang['REVISION_REQUIRED']
            },
            {
				"id":	'specificCriteriaFormViewGrid53',
                "alignment": 'center',
                "dataField": 'isReviewTextRevised',
                "caption":   lang['REVISION_APPR_COMMENT_REVISED']
            },
            {
				"id":	'specificCriteriaFormViewGrid54',
                "alignment": 'center',
                "dataField": 'forceCompReplacementCount',
                "caption":   lang['FORCE_COMPONENT_REPLACEMENT_VALUE']
            },
            {
				"id":	'specificCriteriaFormViewGrid55',
                "alignment": 'center',
                "dataField": 'prvntIfPriorCritIncmp',
                "caption":   lang['PREVENT_PROCESSING_PRIOR_CRIT_CODE_INCOMP']
            },
            {
				"id":	'specificCriteriaFormViewGrid56',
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
				"id":	'specificCriteriaFormViewGrid57',
                "alignment": 'center',
                "dataField": 'assetName',
                "caption":   lang['ASSET_NUMBER_ASSET_FAMILY'],
                "cellTemplate": "requiredToolViewTemplate",
                "editCellTemplate": "requiredToolEditTemplate"
            },
            {
				"id":	'specificCriteriaFormViewGrid58',
                "alignment":    'center',
                "dataField":    'assetType',
                "allowEditing": false,
                "caption":      lang['ASSET_TYPE']
            } ];
        return columns;
    }

    getCustomDataCalcGridColumns(lang: Map<string, string>, retrievalMethods) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'specificCriteriaFormViewGrid59',
                "alignment":    'center',
                "dataField":    'identifier',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang['IDENTIFIER']
            },
            {
				"id":	'specificCriteriaFormViewGrid60',
                "alignment":    'center',
                "dataField":    'testName',
                "allowEditing": true,
                "caption":      lang['TEST_NAME'],
                "calculateCellValue": function (data) {
                    let cellvalue = data.testName.toUpperCase();
                    return cellvalue;
                },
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
                }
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

