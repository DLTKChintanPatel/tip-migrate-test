
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CharManagementDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/charManagementDataRequestDTO.model';
import { CharManagementSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/charManagementSaveRequestDTO.model';
import { DefaultListsForCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/defaultListsForCriteriaRequestDTO.model';
import { GetAQLListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getAQLListRequestDTO.model';
import { GetDefaultCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getDefaultCritRequestDTO.model';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
  
export class CharManagementFormViewService {

    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getCharManagementPartNumbers(params: CharManagementDataRequestDTO) {
        return this.angularDataService.getCharManagementPartNumbers(params).pipe(
          map(response => response.body)
        );
    }

    validateSupplier(params: SupplierNameRequestDTO) {
        return this.angularDataService.getSupplierName(params).pipe(
          map(response => response.body)
        );
    }

    getAqlSampleList(params: GetAQLListRequestDTO) {
        return this.angularDataService.getAqlSampleList(params).pipe(
          map(response => response.body)
        );
    }

    getDescriptionListsData(params: DefaultListsForCriteriaRequestDTO) {
        return this.angularDataService.getDescriptionListsData(params).pipe(
          map(response => response.body)
        );
    }

    getCharManagementBubbles(params: CharManagementDataRequestDTO) {
        return this.angularDataService.getCharManagementBubbles(params).pipe(
          map(response => response.body)
        );
    }

    completeCharManagement(params: CharManagementSaveRequestDTO) {
        return this.angularDataService.completeCharManagement(params).pipe(
          map(response => response.body)
        );
    }

    getCriteriaByCritSn(params: GetDefaultCritRequestDTO, moduleType?: string) {
        if (moduleType == 'RI') {
            return this.angularDataService.getRiDefaultCriteria(params).pipe(
                map(response => response.body)
              );
        } else {
            return this.angularDataService.getIpDefaultCriteria(params).pipe(
                map(response => response.body)
              );
        }
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(
            map(response => response.body)
        );
    }

    getCharManagementDrawingFile(params: CharManagementDataRequestDTO) {
        return this.angularDataService.getCharManagementDrawingFile(params);
    }

    getPartNumberGridColumns(lang: Map<string, string>) {
        let upperCased50Length = {
            "editorOptions": {
                "maxLength":   50,
                "elementAttr": {
                    "class": "uppercase"
                }
            },
        };

        let columns : Array<TipGridColumn> = [
            {
				"id":	'charManagementFormViewGrid1',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"],
                ...upperCased50Length
            },
            {
				"id":	'charManagementFormViewGrid2',
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang["PART_REVISION"],
                ...upperCased50Length
            },
        ]
        return columns;
    }

    getPartNumberHeaderToMapGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'charManagementFormViewGrid3',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"],
            },
        ]
        return columns;
    }

    getCritListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'charManagementFormViewGrid4',
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang["CRITERIA_CODE"],
            },
            {
				"id":	'charManagementFormViewGrid5',
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"]
            },
            {
				"id":	'charManagementFormViewGrid6',
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang["SKILL_LEVEL"]
            },
            {
				"id":	'charManagementFormViewGrid7',
                "alignment": 'center',
                "dataField": 'referenceLocation',
                "caption":   lang["REFERENCE_LOCATION"]
            },
            {
				"id":	'charManagementFormViewGrid8',
                "alignment": 'center',
                "dataField": 'completedBy',
                "caption":   lang["COMPLETED_BY"]
            },
            {
				"id":	'charManagementFormViewGrid9',
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  "datetime",
                "caption":   lang["DATE_APPROVED"]
            },
            {
				"id":	'charManagementFormViewGrid10',
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang["CRITERIA_REVISION"]
            },
            {
				"id":	'charManagementFormViewGrid11',
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  "datetime",
                "caption":   lang["DATE_COMPLETED"]
            },
            {
				"id":	'charManagementFormViewGrid12',
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang["STEP_ORDER"]
            },
            {
				"id":	'charManagementFormViewGrid13',
                "alignment": 'center',
                "dataField": 'approvedBy',
                "caption":   lang["APPROVED_BY"]
            },
            {
				"id":	'charManagementFormViewGrid14',
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang["DEFECT_LOCATION"]
            },
            {
				"id":	'charManagementFormViewGrid15',
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang["PROCESS_CODE"]
            },
            {
				"id":	'charManagementFormViewGrid16',
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang["CUSTOMER"]
            },
            {
				"id":	'charManagementFormViewGrid17',
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang["PART_REVISION"]
            },
            {
				"id":	'charManagementFormViewGrid18',
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang["SUB_STEP_ORDER"],
                "visible":   false,
            },
            {
				"id":	'charManagementFormViewGrid19',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"],
                "visible":   false,
            },
            {
				"id":	'charManagementFormViewGrid20',
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang["CRITERIA_DESC"],
                "visible":   false,
            },
            {
				"id":	'charManagementFormViewGrid21',
                "alignment": 'center',
                "dataField": 'aql',
                "caption":   lang["AQL"],
                "visible":   false,
            },
            {
				"id":	'charManagementFormViewGrid22',
                "alignment": 'center',
                "dataField": 'measurementReq',
                "caption":   lang["MEASUREMENT_REQURED"],
                "visible":   false,
            },
            {
				"id":	'charManagementFormViewGrid23',
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'datetime',
                "caption":   lang["DATE_REVISED"],
                "visible":   false,
            },
            {
				"id":	'charManagementFormViewGrid24',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["REVISED_BY"]
            },
            {
				"id":	'charManagementFormViewGrid25',
                "alignment": 'center',
                "dataField": 'minimumDecimalPrecision',
                "caption":   lang["MINIMUM_DECIMAL_PRECISION"]
            },
            {
				"id":	'charManagementFormViewGrid26',
                "alignment": 'center',
                "dataField": 'specMin',
                "caption":   lang["MINIMUM"]
            },
            {
				"id":	'charManagementFormViewGrid27',
                "alignment": 'center',
                "dataField": 'specMax',
                "caption":   lang["MAXIMUM"]
            },
            {
				"id":	'charManagementFormViewGrid28',
                "alignment": 'center',
                "dataField": 'target',
                "caption":   lang["TARGET"]
            },
            {
				"id":	'charManagementFormViewGrid29',
                "alignment": 'center',
                "dataField": 'negativeTolerance',
                "caption":   lang["NEGATIVE_TOLERANCE"]
            },
            {
				"id":	'charManagementFormViewGrid30',
                "alignment": 'center',
                "dataField": 'positiveTolerance',
                "caption":   lang["POSITIVE_TOLERANCE"]
            },
            {
				"id":	'charManagementFormViewGrid31',
                "alignment": 'center',
                "dataField": 'bilateralTolerance',
                "caption":   lang["BILETERAL_TOLERANCE"]
            },
            {
				"id":	'charManagementFormViewGrid32',
                "alignment": 'center',
                "dataField": 'firstarticle',
                "caption":   lang["FIRST_ARTICLE"]
            },
            {
				"id":	'charManagementFormViewGrid33',
                "alignment": 'center',
                "dataField": 'lotByLot',
                "caption":   lang["STANDARD_LOT"]
            },
            {
				"id":	'charManagementFormViewGrid34',
                "alignment": 'center',
                "dataField": 'rework',
                "caption":   lang["REWORK"]
            },
            {
				"id":	'charManagementFormViewGrid35',
                "alignment": 'center',
                "dataField": 'engineering',
                "caption":   lang["ENGINEERING"]
            },
            {
				"id":	'charManagementFormViewGrid36',
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   lang["CLASSIFICATION_CODE"]
            },
            {
				"id":	'charManagementFormViewGrid37',
                "alignment": 'center',
                "dataField": 'inspectionLevel',
                "caption":   lang["INSPECTION_LEVEL"]
            },
            {
				"id":	'charManagementFormViewGrid38',
                "alignment": 'center',
                "dataField": 'displayOrder',
                "caption":   lang["DISPLAY_ORDER"]
            },
            {
				"id":	'charManagementFormViewGrid39',
                "alignment": 'center',
                "dataField": 'critSn',
                "caption":   lang["SEQUENCE_NUMBER"]
            },
            {
				"id":	'charManagementFormViewGrid40',
                "alignment": 'center',
                "dataField": 'spcCritSn',
                "caption":   lang["SPC_CRITERIA_SN"]
            },
            {
				"id":	'charManagementFormViewGrid41',
                "alignment": 'center',
                "dataField": 'periodType',
                "caption":   lang["SCHEDULE_TYPE"]
            },
            {
				"id":	'charManagementFormViewGrid42',
                "alignment": 'center',
                "dataField": 'frequencyType',
                "caption":   lang["FREQUENCY_TYPE"]
            },
            {
				"id":	'charManagementFormViewGrid43',
                "alignment": 'center',
                "dataField": 'frequency',
                "caption":   lang["FREQUENCY"]
            },
            {
				"id":	'charManagementFormViewGrid44',
                "alignment": 'center',
                "dataField": 'quantityType',
                "caption":   lang["PEICES_AND_LOTS"]
            },
            {
				"id":	'charManagementFormViewGrid45',
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang["QUANTITY"]
            },
            {
				"id":	'charManagementFormViewGrid46',
                "alignment": 'center',
                "dataField": 'dateExpires',
                "dataType":  "date",
                "caption":   lang["DATE_EXPIRES"]
            },
            {
				"id":	'charManagementFormViewGrid47',
                "alignment": 'center',
                "dataField": 'accountability',
                "caption":   lang["ACCOUNTABILITY_TYPE"]
            },
            {
				"id":	'charManagementFormViewGrid48',
                "alignment": 'center',
                "dataField": 'critStatus',
                "caption":   lang["CRITERIA_STATUS"]
            },
            {
				"id":	'charManagementFormViewGrid49',
                "alignment": 'center',
                "dataField": 'numberRowsPerPiece',
                "caption":   lang["NUMBER_OF_ROWS_PER_PIECE"]
            },
            {
				"id":	'charManagementFormViewGrid50',
                "alignment":    'center',
                "dataField":    'gdtPrimary',
                "caption":      lang["GDT"],
                "cellTemplate":     "gdtPrimaryTemplate"
            },
            {
				"id":	'charManagementFormViewGrid51',
                "alignment": 'center',
                "dataField": 'gdtDescription',
                "caption":   lang["GDT_DESC"]
            },
            {
				"id":	'charManagementFormViewGrid52',
                "alignment": 'center',
                "dataField": 'toolNumbersRequired',
                "caption":   lang["REQUIRE_TOOL_NUMBER_ENTRY"]
            },
            {
				"id":	'charManagementFormViewGrid53',
                "alignment": 'center',
                "dataField": 'minimumNumberToolsRequired',
                "caption":   lang["MINIMUM_NUM_OF_TOOL_REQUIRED"]
            },
            {
				"id":	'charManagementFormViewGrid54',
                "alignment": 'center',
                "dataField": 'componentPartNumber',
                "caption":   lang["COMPONENT_PART_NUMBER"]
            },
            {
				"id":	'charManagementFormViewGrid55',
                "alignment": 'center',
                "dataField": 'requireRevision',
                "caption":   lang["REVISION_REQUIRED"]
            },
            {
				"id":	'charManagementFormViewGrid56',
                "alignment": 'center',
                "dataField": 'isReviewTextRevised',
                "caption":   lang["REVISION_APPR_COMMENT_REVISED"]
            },
            {
				"id":	'charManagementFormViewGrid57',
                "alignment": 'center',
                "dataField": 'forceCompReplacementCount',
                "caption":   lang["FORCE_COMPONENT_REPLACEMENT_VALUE"]
            },
            {
				"id":	'charManagementFormViewGrid58',
                "alignment": 'center',
                "dataField": 'prvntIfPriorCritIncmp',
                "caption":   lang["PREVENT_PROCESSING_PRIOR_CRIT_CODE_INCOMP"]
            },
            {
				"id":	'charManagementFormViewGrid59',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            }
        ]
        return columns;
    }

    getParNumPartRevGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'charManagementFormViewGrid60',
                "alignment":          'center',
                "dataField":          'isPNSelected',
                "dataType":           'boolean',
                "caption":            '',
                "allowEditing":       true,
                "calculateCellValue": function (data) {
                    let cellValue = (data.isPNSelected == true) ? true : false;
                    return cellValue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    let newValue = ( value == true ? true : false ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":    'center',
                "dataField":    'partNumPartRev',
                "caption":      lang["PART_NUMBER_PART_REVISION"],
                "allowEditing": false
            }
        ]
        return columns;
    }
}

