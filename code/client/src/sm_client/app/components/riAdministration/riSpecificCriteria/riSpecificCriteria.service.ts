'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { RiCriteriaReqToolListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCriteriaReqToolListRequestDTO.model';
import { ValidatePermissionToDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validatePermissionToDeleteRequestDTO.model';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { RiSpecCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riSpecCriteriaRequestDTO.model';
import { ValidateRiSpecCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validateRiSpecCritRequestDTO.model';
import { SaveDeleteRiSpecCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveDeleteRiSpecCritRequestDTO.model';
import { SaveMultipleRiSpecCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveMultipleRiSpecCritRequestDTO.model';
import { QIFUploadDTO } from 'src/sm_client/app/common/dataservice/dto/qIFUploadDTO.model';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';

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

    getRiSetup(params: BusinessUnitOnlyRequestDTO) {
        return this.angularDataService.getRiSetup(params)
        .pipe(map(response => response.body));
    }

    getRiPwAdmin(params: pwAdminRequestDTO) {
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

    getListGridColumns(lang:  Map<string, string>, errorVisible?: boolean) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'error',
                "caption":   lang['ERROR'],
                "visible":   errorVisible ? true : false
            },
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang['SPECIFIC_CRITERIA_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang['CRITERIA_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang['PART_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang['SUPPLIER']
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang['SITE_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang['MANUFACTURER']
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang['PO_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'poLine',
                "caption":   lang['PO_LINE_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'aql',
                "caption":   lang['AQL']
            },
            {
                "alignment": 'center',
                "dataField": 'measurementReq',
                "caption":   lang['MEASUREMENT_REQUIRED']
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
                "dataField": 'bilateralTolerance',
                "caption":   lang['BILETERAL_TOLERANCE']
            },
            {
                "alignment": 'center',
                "dataField": 'positiveTolerance',
                "caption":   lang['POSITIVE_TOLERANCE']
            },
            {
                "alignment": 'center',
                "dataField": 'measurementType',
                "caption":   lang['ATTRIBUTE_VARIABLE']
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceControl',
                "caption":   lang['TOLERANCE_CONTROL']
            },
            {
                "alignment": 'center',
                "dataField": 'units2',
                "caption":   lang['UNIT_OF_MEASURE'],
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'firstarticle',
                "caption":   lang['FIRST_ARTICLE']
            },
            {
                "alignment": 'center',
                "dataField": 'engineering',
                "caption":   lang['ENGINEERING']
            },
            {
                "alignment": 'center',
                "dataField": 'lotByLot',
                "caption":   lang['STANDARD_LOT']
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
                "dataField": 'periodicInspection',
                "caption":   lang['PERIODIC_INSPECTION'],
                "visible":   false,
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang['SKILL_LEVEL']
            },
            {
                "alignment": 'center',
                "dataField": 'critSn',
                "caption":   lang['SEQUENCE_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'method',
                "caption":   lang['METHOD']
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToCertify',
                "caption":   lang['CERTIFIED']
            },
            {
                "alignment": 'center',
                "dataField": 'sourceInsp',
                "caption":   lang['SOURCE_INSPECTION']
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
                "dataField": 'critStatus',
                "caption":   lang['CRITERIA_STATUS']
            },
            {
                "alignment": 'center',
                "dataField": 'approvedBy',
                "caption":   lang['APPROVED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  "date",
                "caption":   lang['DATE_APPROVED']
            },
            {
                "alignment": 'center',
                "dataField": 'accountability',
                "caption":   lang['ACCOUNTABILITY_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'referenceLocation',
                "caption":   lang['REFERENCE_LOCATION']
            },
            {
                "alignment": 'center',
                "dataField": 'preloadDataCaptureGrid',
                "caption":   lang['PRELOAD_DATA_CAPTURE_GRID']
            },
            {
                "alignment": 'center',
                "dataField": 'numberRowsPerPiece',
                "caption":   lang['NUMBER_OF_ROWS_PER_PIECE']
            },
            {
                "alignment":    'center',
                "dataField":    'gdtPrimary',
                "caption":      lang['GDT'],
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
                "dataField": 'showMeasurementLimits',
                "caption":   lang['SHOW_MEASUREMENT_LIMITS']
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang['CUSTOMER']
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang['DEFECT_LOCATION']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
        ];
        return columns;
    }
}