'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { RiCriteriaReqToolListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCriteriaReqToolListRequestDTO.model';
import { ValidatePermissionToDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validatePermissionToDeleteRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { RiSpecCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riSpecCriteriaRequestDTO.model';
import { ValidateRiSpecCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validateRiSpecCritRequestDTO.model';
import { SaveDeleteRiSpecCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveDeleteRiSpecCritRequestDTO.model';
import { SaveMultipleRiSpecCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveMultipleRiSpecCritRequestDTO.model';
import { QIFUploadDTO } from 'src/sm_client/app/common/dataservice/dto/qIFUploadDTO.model';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import { Observable } from 'rxjs';
import { RiSetupResponseDTO } from 'src/sm_client/app/common/dataservice/dto/riSetupResponseDTO.model';
import { RiPwadminResponseDTO } from 'src/sm_client/app/common/dataservice/dto/riPwadminResponseDTO.model';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { ItemMasterResponseDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterResponseDTO.model';

@Injectable({
  providedIn: 'root',
})
export class RiSpecificCriteriaService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getSupplierName(params: SupplierNameRequestDTO) {
        return this.angularDataService.getSupplierName(params)
        .pipe(map(response => response.body));
    }

    getRiSetup(params: BusinessUnitOnlyRequestDTO): Observable<RiSetupResponseDTO> {
        return this.angularDataService.getRiSetup(params)
        .pipe(map(response => response.body));
    }

    getRiPwAdmin(params: pwAdminRequestDTO): Observable<RiPwadminResponseDTO> {
        return this.angularDataService.getRiPwAdmin(params)
        .pipe(map(response => response.body));
    }

    validatePermissionToDelete(params: ValidatePermissionToDeleteRequestDTO) {
        return this.angularDataService.validatePermissionToDelete(params)
        .pipe(map(response => response.body));
    }

    getRiCriteriaReqToolList(params: RiCriteriaReqToolListRequestDTO) {
    return this.angularDataService.getRiCriteriaReqToolList(params)
        .pipe(map(response => response.body));
    }

    getRiSpecCriteriaList(params: RiSpecCriteriaRequestDTO) {
        return this.angularDataService.getRiSpecCriteriaList(params)
        .pipe(map(response => response.body));
    }

    validateRiSpecCritList(params: ValidateRiSpecCritRequestDTO) {
        return this.angularDataService.validateRiSpecCritList(params)
        .pipe(map(response => response.body));
    }

    createMultipleRiCriteriaFromCopyWiz(params: SaveMultipleRiSpecCritRequestDTO) {
        return this.angularDataService.createMultipleRiCriteriaFromCopyWiz(params)
        .pipe(map(response => response.body));
    }
    
    uploadRiCriteria(params: QIFUploadDTO) {
        return this.angularDataService.uploadRiCriteria(params)
        .pipe(map(response => response.body));
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params)
        .pipe(map(response => response.body));
    }

    saveRiCriteriaRecord(params: SaveDeleteRiSpecCritRequestDTO) {
        return this.angularDataService.saveRiCriteriaRecord(params)
        .pipe(map(response => response.body));
    }

    getItemMaster(params: ItemMasterRequestDTO): Observable<ItemMasterResponseDTO> {
        return this.angularDataService.getItemMaster(params).pipe(map(response => response.body));
    }

    getListGridColumns(lang:  Map<string, string>, errorVisible?: boolean, showEditableCritCode?: boolean) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'riSpecificCriteriaGrid1',
                "alignment": 'center',
                "dataField": 'error',
                "caption":   lang['ERROR'],
                "visible":   errorVisible ? true : false
            },
            {
				"id":	'riSpecificCriteriaGrid2',
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang['SPECIFIC_CRITERIA_CODE'],
                "allowEditing": showEditableCritCode || false
            },
            {
				"id":	'riSpecificCriteriaGrid3',
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
				"id":	'riSpecificCriteriaGrid4',
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang['CRITERIA_REVISION']
            },
            {
				"id":	'riSpecificCriteriaGrid5',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER']
            },
            {
				"id":	'riSpecificCriteriaGrid6',
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang['PART_REVISION']
            },
            {
				"id":	'riSpecificCriteriaGrid7',
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang['SUPPLIER']
            },
            {
				"id":	'riSpecificCriteriaGrid8',
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang['SITE_CODE']
            },
            {
				"id":	'riSpecificCriteriaGrid9',
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang['MANUFACTURER']
            },
            {
				"id":	'riSpecificCriteriaGrid10',
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang['PO_NUMBER']
            },
            {
				"id":	'riSpecificCriteriaGrid11',
                "alignment": 'center',
                "dataField": 'poLine',
                "caption":   lang['PO_LINE_NUMBER']
            },
            {
				"id":	'riSpecificCriteriaGrid12',
                "alignment": 'center',
                "dataField": 'aql',
                "caption":   lang['AQL']
            },
            {
				"id":	'riSpecificCriteriaGrid13',
                "alignment": 'center',
                "dataField": 'measurementReq',
                "caption":   lang['MEASUREMENT_REQUIRED']
            },
            {
				"id":	'riSpecificCriteriaGrid14',
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED'],
                "visible":   false,
            },
            {
				"id":	'riSpecificCriteriaGrid15',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
				"id":	'riSpecificCriteriaGrid16',
                "alignment": 'center',
                "dataField": 'minimumDecimalPrecision',
                "caption":   lang['MINIMUM_DECIMAL_PRECISION']
            },
            {
				"id":	'riSpecificCriteriaGrid17',
                "alignment": 'center',
                "dataField": 'specMin',
                "caption":   lang['MINIMUM']
            },
            {
				"id":	'riSpecificCriteriaGrid18',
                "alignment": 'center',
                "dataField": 'specMax',
                "caption":   lang['MAXIMUM']
            },
            {
				"id":	'riSpecificCriteriaGrid19',
                "alignment": 'center',
                "dataField": 'target',
                "caption":   lang['TARGET']
            },
            {
				"id":	'riSpecificCriteriaGrid20',
                "alignment": 'center',
                "dataField": 'negativeTolerance',
                "caption":   lang['NEGATIVE_TOLERANCE']
            },
            {
				"id":	'riSpecificCriteriaGrid21',
                "alignment": 'center',
                "dataField": 'bilateralTolerance',
                "caption":   lang['BILETERAL_TOLERANCE']
            },
            {
				"id":	'riSpecificCriteriaGrid22',
                "alignment": 'center',
                "dataField": 'positiveTolerance',
                "caption":   lang['POSITIVE_TOLERANCE']
            },
            {
				"id":	'riSpecificCriteriaGrid23',
                "alignment": 'center',
                "dataField": 'measurementType',
                "caption":   lang['ATTRIBUTE_VARIABLE']
            },
            {
				"id":	'riSpecificCriteriaGrid24',
                "alignment": 'center',
                "dataField": 'toleranceControl',
                "caption":   lang['TOLERANCE_CONTROL']
            },
            {
				"id":	'riSpecificCriteriaGrid25',
                "alignment": 'center',
                "dataField": 'units2',
                "caption":   lang['UNIT_OF_MEASURE'],
                "visible":   false,
            },
            {
				"id":	'riSpecificCriteriaGrid26',
                "alignment": 'center',
                "dataField": 'firstarticle',
                "caption":   lang['FIRST_ARTICLE']
            },
            {
				"id":	'riSpecificCriteriaGrid27',
                "alignment": 'center',
                "dataField": 'engineering',
                "caption":   lang['ENGINEERING']
            },
            {
				"id":	'riSpecificCriteriaGrid28',
                "alignment": 'center',
                "dataField": 'lotByLot',
                "caption":   lang['STANDARD_LOT']
            },
            {
				"id":	'riSpecificCriteriaGrid29',
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   lang['CLASSIFICATION_CODE']
            },
            {
				"id":	'riSpecificCriteriaGrid30',
                "alignment": 'center',
                "dataField": 'inspectionLevel',
                "caption":   lang['INSPECTION_LEVEL']
            },
            {
				"id":	'riSpecificCriteriaGrid31',
                "alignment": 'center',
                "dataField": 'displayOrder',
                "caption":   lang['DISPLAY_ORDER']
            },
            {
				"id":	'riSpecificCriteriaGrid32',
                "alignment": 'center',
                "dataField": 'periodicInspection',
                "caption":   lang['PERIODIC_INSPECTION'],
                "visible":   false,
            },
            {
				"id":	'riSpecificCriteriaGrid33',
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang['SKILL_LEVEL']
            },
            {
				"id":	'riSpecificCriteriaGrid34',
                "alignment": 'center',
                "dataField": 'critSn',
                "caption":   lang['SEQUENCE_NUMBER']
            },
            {
				"id":	'riSpecificCriteriaGrid35',
                "alignment": 'center',
                "dataField": 'method',
                "caption":   lang['METHOD']
            },
            {
				"id":	'riSpecificCriteriaGrid36',
                "alignment": 'center',
                "dataField": 'appliesToCertify',
                "caption":   lang['CERTIFIED']
            },
            {
				"id":	'riSpecificCriteriaGrid37',
                "alignment": 'center',
                "dataField": 'sourceInsp',
                "caption":   lang['SOURCE_INSPECTION']
            },
            {
				"id":	'riSpecificCriteriaGrid38',
                "alignment": 'center',
                "dataField": 'spcCritSn',
                "caption":   lang['SPC_CRITERIA_SN']
            },
            {
				"id":	'riSpecificCriteriaGrid39',
                "alignment": 'center',
                "dataField": 'periodType',
                "caption":   lang['SCHEDULE_TYPE']
            },
            {
				"id":	'riSpecificCriteriaGrid40',
                "alignment": 'center',
                "dataField": 'frequencyType',
                "caption":   lang['FREQUENCY_TYPE']
            },
            {
				"id":	'riSpecificCriteriaGrid41',
                "alignment": 'center',
                "dataField": 'frequency',
                "caption":   lang['FREQUENCY']
            },
            {
				"id":	'riSpecificCriteriaGrid42',
                "alignment": 'center',
                "dataField": 'quantityType',
                "caption":   lang['PEICES_AND_LOTS']
            },
            {
				"id":	'riSpecificCriteriaGrid43',
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang['QUANTITY']
            },
            {
				"id":	'riSpecificCriteriaGrid44',
                "alignment": 'center',
                "dataField": 'dateExpires',
                "dataType":  "date",
                "caption":   lang['DATE_EXPIRES']
            },
            {
				"id":	'riSpecificCriteriaGrid45',
                "alignment": 'center',
                "dataField": 'critStatus',
                "caption":   lang['CRITERIA_STATUS']
            },
            {
				"id":	'riSpecificCriteriaGrid46',
                "alignment": 'center',
                "dataField": 'approvedBy',
                "caption":   lang['APPROVED_BY']
            },
            {
				"id":	'riSpecificCriteriaGrid47',
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  "date",
                "caption":   lang['DATE_APPROVED']
            },
            {
				"id":	'riSpecificCriteriaGrid48',
                "alignment": 'center',
                "dataField": 'accountability',
                "caption":   lang['ACCOUNTABILITY_TYPE']
            },
            {
				"id":	'riSpecificCriteriaGrid49',
                "alignment": 'center',
                "dataField": 'referenceLocation',
                "caption":   lang['REFERENCE_LOCATION']
            },
            {
				"id":	'riSpecificCriteriaGrid50',
                "alignment": 'center',
                "dataField": 'preloadDataCaptureGrid',
                "caption":   lang['PRELOAD_DATA_CAPTURE_GRID']
            },
            {
				"id":	'riSpecificCriteriaGrid51',
                "alignment": 'center',
                "dataField": 'numberRowsPerPiece',
                "caption":   lang['NUMBER_OF_ROWS_PER_PIECE']
            },
            {
				"id":	'riSpecificCriteriaGrid52',
                "alignment":    'center',
                "dataField":    'gdtPrimary',
                "caption":      lang['GDT'],
                "cellTemplate":     "gdtPrimaryTemplate",
                "editCellTemplate": "gdtPrimaryTemplate",
            },
            {
				"id":	'riSpecificCriteriaGrid53',
                "alignment": 'center',
                "dataField": 'gdtDescription',
                "caption":   lang['GDT_DESC']
            },
            {
				"id":	'riSpecificCriteriaGrid54',
                "alignment": 'center',
                "dataField": 'toolNumbersRequired',
                "caption":   lang['REQUIRE_TOOL_NUMBER_ENTRY']
            },
            {
				"id":	'riSpecificCriteriaGrid55',
                "alignment": 'center',
                "dataField": 'minimumNumberToolsRequired',
                "caption":   lang['MINIMUM_NUM_OF_TOOL_REQUIRED']
            },
            {
				"id":	'riSpecificCriteriaGrid56',
                "alignment": 'center',
                "dataField": 'componentPartNumber',
                "caption":   lang['COMPONENT_PART_NUMBER']
            },
            {
				"id":	'riSpecificCriteriaGrid57',
                "alignment": 'center',
                "dataField": 'showMeasurementLimits',
                "caption":   lang['SHOW_MEASUREMENT_LIMITS']
            },
            {
				"id":	'riSpecificCriteriaGrid58',
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang['CUSTOMER']
            },
            {
				"id":	'riSpecificCriteriaGrid59',
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang['DEFECT_LOCATION']
            },
            {
				"id":	'riSpecificCriteriaGrid60',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }];
        return columns;
    }
}