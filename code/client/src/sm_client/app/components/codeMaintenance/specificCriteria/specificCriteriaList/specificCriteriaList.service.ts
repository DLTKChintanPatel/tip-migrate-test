'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { IpSpecificCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipSpecificCriteriaRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class SpecificCriteriaListService {
    constructor(private angularDataService: AngularDataService) {
    }

    getSpecificCriteriaList(params: IpSpecificCriteriaRequestDTO) {
        return this.angularDataService.getSpecificCriteriaList(params)
          .pipe(map(response => response.body));
    }

    getListGridColumns(lang:  Map<string, string>, errorVisible?: boolean) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'specificCriteriaListGrid1',
                "alignment": 'center',
                "dataField": 'error',
                "caption":   lang['ERROR'],
                "visible":   errorVisible ? true : false
            },
            {
				"id":	'specificCriteriaListGrid2',
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang['OPERATION_CODE']
            },
            {
				"id":	'specificCriteriaListGrid3',
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang['SKILL_LEVEL']
            },
            {
				"id":	'specificCriteriaListGrid4',
                "alignment": 'center',
                "dataField": 'referenceLocation',
                "caption":   lang['REFERENCE_LOCATION']
            },
            {
				"id":	'specificCriteriaListGrid5',
                "alignment": 'center',
                "dataField": 'completedBy',
                "caption":   lang['COMPLETED_BY']
            },
            {
				"id":	'specificCriteriaListGrid6',
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  "datetime",
                "caption":   lang['DATE_APPROVED']
            },
            {
				"id":	'specificCriteriaListGrid7',
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang['CRITERIA_REVISION']
            },
            {
				"id":	'specificCriteriaListGrid8',
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  "datetime",
                "caption":   lang['DATE_COMPLETED']
            },
            {
				"id":	'specificCriteriaListGrid9',
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang['STEP_ORDER']
            },
            {
				"id":	'specificCriteriaListGrid10',
                "alignment": 'center',
                "dataField": 'approvedBy',
                "caption":   lang['APPROVED_BY']
            },
            {
				"id":	'specificCriteriaListGrid11',
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang['DEFECT_LOCATION']
            },
            {
				"id":	'specificCriteriaListGrid12',
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang['PROCESS_CODE']
            },
            {
				"id":	'specificCriteriaListGrid13',
                "alignment": 'center',
                "dataField": 'customer',
                "caption":   lang['CUSTOMER']
            },
            {
				"id":	'specificCriteriaListGrid14',
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang['PART_REVISION']
            },
            {
				"id":	'specificCriteriaListGrid15',
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang['SUB_STEP_ORDER'],
                "visible":   false,
            },
            {
				"id":	'specificCriteriaListGrid16',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER'],
                "visible":   false,
            },
            {
				"id":	'specificCriteriaListGrid17',
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang['CRITERIA_CODE'],
                "visible":   false,
            },
            {
				"id":	'specificCriteriaListGrid18',
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang['CRITERIA_DESC'],
                "visible":   false,
            },
            {
				"id":	'specificCriteriaListGrid19',
                "alignment": 'center',
                "dataField": 'aql',
                "caption":   lang['AQL'],
                "visible":   false,
            },
            {
				"id":	'specificCriteriaListGrid20',
                "alignment": 'center',
                "dataField": 'measurementReq',
                "caption":   lang['MEASUREMENT_REQURED'],
                "visible":   false,
            },
            {
				"id":	'specificCriteriaListGrid21',
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'datetime',
                "caption":   lang['DATE_REVISED'],
                "visible":   false,
            },
            {
				"id":	'specificCriteriaListGrid22',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
				"id":	'specificCriteriaListGrid23',
                "alignment": 'center',
                "dataField": 'minimumDecimalPrecision',
                "caption":   lang['MINIMUM_DECIMAL_PRECISION']
            },
            {
				"id":	'specificCriteriaListGrid24',
                "alignment": 'center',
                "dataField": 'specMin',
                "caption":   lang['MINIMUM']
            },
            {
				"id":	'specificCriteriaListGrid25',
                "alignment": 'center',
                "dataField": 'specMax',
                "caption":   lang['MAXIMUM']
            },
            {
				"id":	'specificCriteriaListGrid26',
                "alignment": 'center',
                "dataField": 'target',
                "caption":   lang['TARGET']
            },
            {
				"id":	'specificCriteriaListGrid27',
                "alignment": 'center',
                "dataField": 'negativeTolerance',
                "caption":   lang['NEGATIVE_TOLERANCE']
            },
            {
				"id":	'specificCriteriaListGrid28',
                "alignment": 'center',
                "dataField": 'positiveTolerance',
                "caption":   lang['POSITIVE_TOLERANCE']
            },
            {
				"id":	'specificCriteriaListGrid29',
                "alignment": 'center',
                "dataField": 'bilateralTolerance',
                "caption":   lang['BILETERAL_TOLERANCE']
            },
            {
				"id":	'specificCriteriaListGrid30',
                "alignment": 'center',
                "dataField": 'firstarticle',
                "caption":   lang['FIRST_ARTICLE']
            },
            {
				"id":	'specificCriteriaListGrid31',
                "alignment": 'center',
                "dataField": 'lotByLot',
                "caption":   lang['STANDARD_LOT']
            },
            {
				"id":	'specificCriteriaListGrid32',
                "alignment": 'center',
                "dataField": 'rework',
                "caption":   lang['REWORK']
            },
            {
				"id":	'specificCriteriaListGrid33',
                "alignment": 'center',
                "dataField": 'engineering',
                "caption":   lang['ENGINEERING']
            },
            {
				"id":	'specificCriteriaListGrid34',
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   lang['CLASSIFICATION_CODE']
            },
            {
				"id":	'specificCriteriaListGrid35',
                "alignment": 'center',
                "dataField": 'inspectionLevel',
                "caption":   lang['INSPECTION_LEVEL']
            },
            {
				"id":	'specificCriteriaListGrid36',
                "alignment": 'center',
                "dataField": 'displayOrder',
                "caption":   lang['DISPLAY_ORDER']
            },
            {
				"id":	'specificCriteriaListGrid37',
                "alignment": 'center',
                "dataField": 'critSn',
                "caption":   lang['SEQUENCE_NUMBER']
            },
            {
				"id":	'specificCriteriaListGrid38',
                "alignment": 'center',
                "dataField": 'spcCritSn',
                "caption":   lang['SPC_CRITERIA_SN']
            },
            {
				"id":	'specificCriteriaListGrid39',
                "alignment": 'center',
                "dataField": 'periodType',
                "caption":   lang['SCHEDULE_TYPE']
            },
            {
				"id":	'specificCriteriaListGrid40',
                "alignment": 'center',
                "dataField": 'frequencyType',
                "caption":   lang['FREQUENCY_TYPE']
            },
            {
				"id":	'specificCriteriaListGrid41',
                "alignment": 'center',
                "dataField": 'frequency',
                "caption":   lang['FREQUENCY']
            },
            {
				"id":	'specificCriteriaListGrid42',
                "alignment": 'center',
                "dataField": 'quantityType',
                "caption":   lang['PEICES_AND_LOTS']
            },
            {
				"id":	'specificCriteriaListGrid43',
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang['QUANTITY']
            },
            {
				"id":	'specificCriteriaListGrid44',
                "alignment": 'center',
                "dataField": 'dateExpires',
                "dataType":  "date",
                "caption":   lang['DATE_EXPIRES']
            },
            {
				"id":	'specificCriteriaListGrid45',
                "alignment": 'center',
                "dataField": 'accountability',
                "caption":   lang['ACCOUNTABILITY_TYPE']
            },
            {
				"id":	'specificCriteriaListGrid46',
                "alignment": 'center',
                "dataField": 'critStatus',
                "caption":   lang['CRITERIA_STATUS']
            },
            {
				"id":	'specificCriteriaListGrid47',
                "alignment": 'center',
                "dataField": 'numberRowsPerPiece',
                "caption":   lang['NUMBER_OF_ROWS_PER_PIECE']
            },
            {
				"id":	'specificCriteriaListGrid48',
                "alignment": 'center',
                "dataField": 'gdtPrimary',
                "caption":   lang['GDT']
            },
            {
				"id":	'specificCriteriaListGrid49',
                "alignment": 'center',
                "dataField": 'gdtDescription',
                "caption":   lang['GDT_DESC']
            },
            {
				"id":	'specificCriteriaListGrid50',
                "alignment": 'center',
                "dataField": 'toolNumbersRequired',
                "caption":   lang['REQUIRE_TOOL_NUMBER_ENTRY']
            },
            {
				"id":	'specificCriteriaListGrid51',
                "alignment": 'center',
                "dataField": 'minimumNumberToolsRequired',
                "caption":   lang['MINIMUM_NUM_OF_TOOL_REQUIRED']
            },
            {
				"id":	'specificCriteriaListGrid52',
                "alignment": 'center',
                "dataField": 'componentPartNumber',
                "caption":   lang['COMPONENT_PART_NUMBER']
            },
            {
				"id":	'specificCriteriaListGrid53',
                "alignment": 'center',
                "dataField": 'requireRevision',
                "caption":   lang['REVISION_REQUIRED']
            },
            {
				"id":	'specificCriteriaListGrid54',
                "alignment": 'center',
                "dataField": 'isReviewTextRevised',
                "caption":   lang['REVISION_APPR_COMMENT_REVISED']
            },
            {
				"id":	'specificCriteriaListGrid55',
                "alignment": 'center',
                "dataField": 'forceCompReplacementCount',
                "caption":   lang['FORCE_COMPONENT_REPLACEMENT_VALUE']
            },
            {
				"id":	'specificCriteriaListGrid56',
                "alignment": 'center',
                "dataField": 'prvntIfPriorCritIncmp',
                "caption":   lang['PREVENT_PROCESSING_PRIOR_CRIT_CODE_INCOMP']
            },
            {
				"id":	'specificCriteriaListGrid57',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
			{
				"id":	'specificCriteriaListGridMethod',
                "alignment": 'center',
                "dataField": 'method',
                "caption":   lang['METHOD']
            },
			{
				"id":	'specificCriteriaListGridPercentQty',
                "alignment": 'center',
                "dataField": 'percentQty',
                "caption":   lang['QUANTITY_OR_PERCENTAGE']
            },
        ];
        return columns;
    }
}

