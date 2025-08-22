import { TipGridColumn } from './src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { Injectable } from '@angular/core';
import { AngularDataService } from './src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { ValidatePermissionToDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validatePermissionToDeleteRequestDTO.model';
import { SaveDeleteRiCommonCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveDeleteRiCommonCritRequestDTO.model';
import { RiCriteriaReqToolListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCriteriaReqToolListRequestDTO.model';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import { RiCommonCritQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riCommonCritQueryRequestDTO.model';

@Injectable({
    providedIn: "root"
})

export class RiCommonCriteriaService {
    constructor (private angularDataService: AngularDataService ) {}

    getRiSetup(params: BusinessUnitOnlyRequestDTO) {
        return this.angularDataService.getRiSetup(params).pipe(map(response => response.body));
    }

    validatePermissionToDelete(params: ValidatePermissionToDeleteRequestDTO) {
        return this.angularDataService.validatePermissionToDelete(params).pipe(map(response => response.body));
    }

    saveUpdateDeleteRiCommonCriteriaRecord(params: SaveDeleteRiCommonCritRequestDTO) {
        return this.angularDataService.saveUpdateDeleteRiCommonCriteriaRecord(params).pipe(map(response => response.body));
    }

    getRiCriteriaReqToolList(params: RiCriteriaReqToolListRequestDTO) {
        return this.angularDataService.getRiCriteriaReqToolList(params).pipe(map(response => response.body));
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params).pipe(map(response => response.body));
    }

    getRiCommonCriteriaList(request: RiCommonCritQueryRequestDTO){
        return this.angularDataService.getRiCommonCriteriaList(request);
    }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang['CRITERIA_REVISION']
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
                "dataField": 'dateApproved',
                "dataType":  "date",
                "caption":   lang['DATE_APPROVED']
            },
            {
                "alignment": 'center',
                "dataField": 'approvedBy',
                "caption":   lang['APPROVED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'critStatus',
                "caption":   lang['CRITERIA_STATUS']
            },
            {
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang['DEFECT_LOCATION']
            },
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang['COMMON_CRITERIA_CODE'],

            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang['CRITERIA_DESC'],

            },
            {
                "alignment": 'center',
                "dataField": 'aql',
                "caption":   lang['AQL'],

            },
            {
                "alignment": 'center',
                "dataField": 'measurementReq',
                "caption":   lang['MEASUREMENT_REQURED'],

            },
            {
                "alignment": 'center',
                "dataField": 'critDate',
                "caption":   lang['DATE_REVISED'],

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
                "dataField": 'appliesToCertified',
                "caption":   lang['CERTIFIED']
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
                "dataField": 'spcCritSn',
                "caption":   lang['SPC_CRITERIA_SN']
            },
            {
                "alignment": 'center',
                "dataField": 'accountability',
                "caption":   lang['ACCOUNTABILITY_TYPE']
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
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
            {
                "alignment": 'center',
                "dataField": 'measurementType',
                "caption":   lang['ATTRIBUTE_VARIABLE']
            },
        ];
        return columns;
    }
}
