'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { IpSpecificCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipSpecificCriteriaRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class RiSpecificCriteriaListService {
    constructor(private angularDataService: AngularDataService) {
    }

    getSpecificCriteriaList(params: IpSpecificCriteriaRequestDTO) {
        return this.angularDataService.getSpecificCriteriaList(params)
          .pipe(map(response => response.body));
    }

    getListGridColumns(lang:  Map<string, string>, errorVisible?: boolean) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'riSpecificCriteriaListGrid1',
                "alignment": 'center',
                "dataField": 'error',
                "caption":   lang['ERROR'],
                "visible":   errorVisible ? true : false
            },
            {
				"id":	'riSpecificCriteriaListGrid2',
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang['SPECIFIC_CRITERIA_CODE']
            },
            {
				"id":	'riSpecificCriteriaListGrid3',
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
				"id":	'riSpecificCriteriaListGrid4',
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang['CRITERIA_REVISION']
            },
            {
				"id":	'riSpecificCriteriaListGrid5',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER']
            },
            {
				"id":	'riSpecificCriteriaListGrid6',
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang['PART_REVISION']
            },
            {
				"id":	'riSpecificCriteriaListGrid7',
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang['SUPPLIER']
            },
            {
				"id":	'riSpecificCriteriaListGrid8',
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang['SITE_CODE']
            },
            {
				"id":	'riSpecificCriteriaListGrid9',
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang['MANUFACTURER']
            },
            {
				"id":	'riSpecificCriteriaListGrid10',
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang['PO_NUMBER']
            },
            {
				"id":	'riSpecificCriteriaListGrid11',
                "alignment": 'center',
                "dataField": 'poLine',
                "caption":   lang['PO_LINE_NUMBER']
            },
            {
				"id":	'riSpecificCriteriaListGrid12',
                "alignment": 'center',
                "dataField": 'aql',
                "caption":   lang['AQL']
            },
            {
				"id":	'riSpecificCriteriaListGrid13',
                "alignment": 'center',
                "dataField": 'measurementReq',
                "caption":   lang['MEASUREMENT_REQUIRED']
            },
            {
				"id":	'riSpecificCriteriaListGrid14',
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED'],
                "visible":   false,
            },
            {
				"id":	'riSpecificCriteriaListGrid15',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
				"id":	'riSpecificCriteriaListGrid16',
                "alignment": 'center',
                "dataField": 'minimumDecimalPrecision',
                "caption":   lang['MINIMUM_DECIMAL_PRECISION']
            },
            {
				"id":	'riSpecificCriteriaListGrid17',
                "alignment": 'center',
                "dataField": 'specMin',
                "caption":   lang['MINIMUM']
            },
            {
				"id":	'riSpecificCriteriaListGrid18',
                "alignment": 'center',
                "dataField": 'specMax',
                "caption":   lang['MAXIMUM']
            },
            {
				"id":	'riSpecificCriteriaListGrid19',
                "alignment": 'center',
                "dataField": 'target',
                "caption":   lang['TARGET']
            },
            {
				"id":	'riSpecificCriteriaListGrid20',
                "alignment": 'center',
                "dataField": 'negativeTolerance',
                "caption":   lang['NEGATIVE_TOLERANCE']
            },
            {
				"id":	'riSpecificCriteriaListGrid21',
                "alignment": 'center',
                "dataField": 'bilateralTolerance',
                "caption":   lang['BILETERAL_TOLERANCE']
            },
            {
				"id":	'riSpecificCriteriaListGrid22',
                "alignment": 'center',
                "dataField": 'positiveTolerance',
                "caption":   lang['POSITIVE_TOLERANCE']
            },
            {
				"id":	'riSpecificCriteriaListGrid23',
                "alignment": 'center',
                "dataField": 'measurementType',
                "caption":   lang['ATTRIBUTE_VARIABLE']
            },
            {
				"id":	'riSpecificCriteriaListGrid24',
                "alignment": 'center',
                "dataField": 'toleranceControl',
                "caption":   lang['TOLERANCE_CONTROL']
            },
            {
				"id":	'riSpecificCriteriaListGrid25',
                "alignment": 'center',
                "dataField": 'units2',
                "caption":   lang['UNIT_OF_MEASURE'],
                "visible":   false,
            },
            {
				"id":	'riSpecificCriteriaListGrid26',
                "alignment": 'center',
                "dataField": 'firstarticle',
                "caption":   lang['FIRST_ARTICLE']
            },
            {
				"id":	'riSpecificCriteriaListGrid27',
                "alignment": 'center',
                "dataField": 'engineering',
                "caption":   lang['ENGINEERING']
            },
            {
				"id":	'riSpecificCriteriaListGrid28',
                "alignment": 'center',
                "dataField": 'lotByLot',
                "caption":   lang['STANDARD_LOT']
            },
            {
				"id":	'riSpecificCriteriaListGrid29',
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   lang['CLASSIFICATION_CODE']
            },
            {
				"id":	'riSpecificCriteriaListGrid30',
                "alignment": 'center',
                "dataField": 'inspectionLevel',
                "caption":   lang['INSPECTION_LEVEL']
            },
            {
				"id":	'riSpecificCriteriaListGrid31',
                "alignment": 'center',
                "dataField": 'displayOrder',
                "caption":   lang['DISPLAY_ORDER']
            },
            {
				"id":	'riSpecificCriteriaListGrid32',
                "alignment": 'center',
                "dataField": 'periodicInspection',
                "caption":   lang['PERIODIC_INSPECTION'],
                "visible":   false,
            },
            {
				"id":	'riSpecificCriteriaListGrid33',
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang['SKILL_LEVEL']
            },
            {
				"id":	'riSpecificCriteriaListGrid34',
                "alignment": 'center',
                "dataField": 'critSn',
                "caption":   lang['SEQUENCE_NUMBER']
            },
            {
				"id":	'riSpecificCriteriaListGrid35',
                "alignment": 'center',
                "dataField": 'method',
                "caption":   lang['METHOD']
            },
            {
				"id":	'riSpecificCriteriaListGrid36',
                "alignment": 'center',
                "dataField": 'appliesToCertify',
                "caption":   lang['CERTIFIED']
            },
            {
				"id":	'riSpecificCriteriaListGrid37',
                "alignment": 'center',
                "dataField": 'sourceInsp',
                "caption":   lang['SOURCE_INSPECTION']
            },
            {
				"id":	'riSpecificCriteriaListGrid38',
                "alignment": 'center',
                "dataField": 'spcCritSn',
                "caption":   lang['SPC_CRITERIA_SN']
            },
            {
				"id":	'riSpecificCriteriaListGrid39',
                "alignment": 'center',
                "dataField": 'periodType',
                "caption":   lang['SCHEDULE_TYPE']
            },
            {
				"id":	'riSpecificCriteriaListGrid40',
                "alignment": 'center',
                "dataField": 'frequencyType',
                "caption":   lang['FREQUENCY_TYPE']
            },
            {
				"id":	'riSpecificCriteriaListGrid41',
                "alignment": 'center',
                "dataField": 'frequency',
                "caption":   lang['FREQUENCY']
            },
            {
				"id":	'riSpecificCriteriaListGrid42',
                "alignment": 'center',
                "dataField": 'quantityType',
                "caption":   lang['PEICES_AND_LOTS']
            },
            {
				"id":	'riSpecificCriteriaListGrid43',
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang['QUANTITY']
            },
            {
				"id":	'riSpecificCriteriaListGrid44',
                "alignment": 'center',
                "dataField": 'dateExpires',
                "dataType":  "date",
                "caption":   lang['DATE_EXPIRES']
            },
            {
				"id":	'riSpecificCriteriaListGrid45',
                "alignment": 'center',
                "dataField": 'critStatus',
                "caption":   lang['CRITERIA_STATUS']
            },
            {
				"id":	'riSpecificCriteriaListGrid46',
                "alignment": 'center',
                "dataField": 'approvedBy',
                "caption":   lang['APPROVED_BY']
            },
            {
				"id":	'riSpecificCriteriaListGrid47',
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  "date",
                "caption":   lang['DATE_APPROVED']
            },
            {
				"id":	'riSpecificCriteriaListGrid48',
                "alignment": 'center',
                "dataField": 'accountability',
                "caption":   lang['ACCOUNTABILITY_TYPE']
            },
            {
				"id":	'riSpecificCriteriaListGrid49',
                "alignment": 'center',
                "dataField": 'referenceLocation',
                "caption":   lang['REFERENCE_LOCATION']
            },
            {
				"id":	'riSpecificCriteriaListGrid50',
                "alignment": 'center',
                "dataField": 'preloadDataCaptureGrid',
                "caption":   lang['PRELOAD_DATA_CAPTURE_GRID']
            },
            {
				"id":	'riSpecificCriteriaListGrid51',
                "alignment": 'center',
                "dataField": 'numberRowsPerPiece',
                "caption":   lang['NUMBER_OF_ROWS_PER_PIECE']
            },
            {
				"id":	'riSpecificCriteriaListGrid52',
                "alignment":        'center',
                "dataField":        'gdtPrimary',
                "caption":          lang['GDT'],
                "cellTemplate":     "gdtPrimaryTemplate",
                "editCellTemplate": "gdtPrimaryTemplate",
            },
            {
				"id":	'riSpecificCriteriaListGrid53',
                "alignment": 'center',
                "dataField": 'gdtDescription',
                "caption":   lang['GDT_DESC']
            },
            {
				"id":	'riSpecificCriteriaListGrid54',
                "alignment": 'center',
                "dataField": 'toolNumbersRequired',
                "caption":   lang['REQUIRE_TOOL_NUMBER_ENTRY']
            },
            {
				"id":	'riSpecificCriteriaListGrid55',
                "alignment": 'center',
                "dataField": 'minimumNumberToolsRequired',
                "caption":   lang['MINIMUM_NUM_OF_TOOL_REQUIRED']
            },
            {
				"id":	'riSpecificCriteriaListGrid56',
                "alignment": 'center',
                "dataField": 'componentPartNumber',
                "caption":   lang['COMPONENT_PART_NUMBER']
            },
            {
				"id":	'riSpecificCriteriaListGrid57',
                "alignment": 'center',
                "dataField": 'showMeasurementLimits',
                "caption":   lang['SHOW_MEASUREMENT_LIMITS']
            },
            {
				"id":	'riSpecificCriteriaListGrid58',
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang['CUSTOMER']
            },
            {
				"id":	'riSpecificCriteriaListGrid59',
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang['DEFECT_LOCATION']
            },
            {
				"id":	'riSpecificCriteriaListGrid60',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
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

