'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import { IpCriteriaBaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipCriteriaBaseRequestDTO.model';
import { IpCriteriaReqToolListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipCriteriaReqToolListRequestDTO.model';
import { IpSpecificCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipSpecificCriteriaRequestDTO.model';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { QIFUploadDTO } from 'src/sm_client/app/common/dataservice/dto/qIFUploadDTO.model';
import { SaveIpCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveIpCriteriaRequestDTO.model';
import { SaveMultipleIpSpecCritRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveMultipleIpSpecCritRequestDTO.model';
import { ValidatePermissionToDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validatePermissionToDeleteRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})
export class SpecificCriteriaService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getIpCriteriaReqToolList(params: IpCriteriaReqToolListRequestDTO) {
        return this.angularDataService.getIpCriteriaReqToolList(params)
        .pipe(map(response => response.body));
    }

    getIpSetup() {
        return this.angularDataService.getIpSetup()
        .pipe(map(response => response.body));
    }

    getIPPwAdmin() {
        return this.angularDataService.getIPPwAdmin()
        .pipe(map(response => response.body));
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params)
        .pipe(map(response => response.body));
    }

    validatePermissionToDelete(params: ValidatePermissionToDeleteRequestDTO) {
        return this.angularDataService.validatePermissionToDelete(params)
        .pipe(map(response => response.body));
    }

    deleteIpCriteria(params: IpCriteriaBaseRequestDTO) {
        return this.angularDataService.deleteIpCriteria(params)
        .pipe(map(response => response.body));
    }

    getSpecificCriteriaList(params: IpSpecificCriteriaRequestDTO) {
        return this.angularDataService.getSpecificCriteriaList(params)
        .pipe(map(response => response.body));
    }

    validateIpSpecCritList(params: SaveMultipleIpSpecCritRequestDTO) {
        return this.angularDataService.validateIpSpecCritList(params)
        .pipe(map(response => response.body));
    }

    createMultipleIpCriteriaFromCopyWiz(params: SaveMultipleIpSpecCritRequestDTO) {
        return this.angularDataService.createMultipleIpCriteriaFromCopyWiz(params)
        .pipe(map(response => response.body));
    }
    
    uploadIpCriteria(params: QIFUploadDTO) {
        return this.angularDataService.uploadIpCriteria(params)
        .pipe(map(response => response.body));
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params)
        .pipe(map(response => response.body));
    }

    saveIpCriteriaRecord(params: SaveIpCriteriaRequestDTO) {
        return this.angularDataService.saveIpCriteriaRecord(params)
        .pipe(map(response => response.body));
    }

    getListGridColumns(lang:  Map<string, string>, errorVisible?: boolean, showEditableCritCode?: boolean) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'specificCriteriaGrid1',
                "alignment": 'center',
                "dataField": 'error',
                "caption":   lang['ERROR'],
                "visible":   errorVisible ? true : false
            },
            {
				"id":	'specificCriteriaGrid2',
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang['OPERATION_CODE']
            },
            {
				"id":	'specificCriteriaGrid3',
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang['SKILL_LEVEL']
            },
            {
				"id":	'specificCriteriaGrid4',
                "alignment": 'center',
                "dataField": 'referenceLocation',
                "caption":   lang['REFERENCE_LOCATION']
            },
            {
				"id":	'specificCriteriaGrid5',
                "alignment": 'center',
                "dataField": 'completedBy',
                "caption":   lang['COMPLETED_BY']
            },
            {
				"id":	'specificCriteriaGrid6',
                "alignment": 'center',
                "dataField": 'dateApproved',
                "dataType":  "datetime",
                "caption":   lang['DATE_APPROVED']
            },
            {
				"id":	'specificCriteriaGrid7',
                "alignment": 'center',
                "dataField": 'critRev',
                "caption":   lang['CRITERIA_REVISION']
            },
            {
				"id":	'specificCriteriaGrid8',
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  "datetime",
                "caption":   lang['DATE_COMPLETED']
            },
            {
				"id":	'specificCriteriaGrid9',
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang['STEP_ORDER']
            },
            {
				"id":	'specificCriteriaGrid10',
                "alignment": 'center',
                "dataField": 'approvedBy',
                "caption":   lang['APPROVED_BY']
            },
            {
				"id":	'specificCriteriaGrid11',
                "alignment": 'center',
                "dataField": 'defectLocation',
                "caption":   lang['DEFECT_LOCATION']
            },
            {
				"id":	'specificCriteriaGrid12',
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang['PROCESS_CODE']
            },
            {
				"id":	'specificCriteriaGrid13',
                "alignment": 'center',
                "dataField": 'customer',
                "caption":   lang['CUSTOMER']
            },
            {
				"id":	'specificCriteriaGrid14',
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang['PART_REVISION']
            },
            {
				"id":	'specificCriteriaGrid15',
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang['SUB_STEP_ORDER'],
                "visible":   false,
            },
            {
				"id":	'specificCriteriaGrid16',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER'],
                "visible":   false,
            },
            {
				"id":	'specificCriteriaGrid17',
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang['CRITERIA_CODE'],
                "visible":   showEditableCritCode || false,
                "allowEditing": showEditableCritCode || false,
            },
            {
				"id":	'specificCriteriaGrid18',
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang['CRITERIA_DESC'],
                "visible":   false,
            },
            {
				"id":	'specificCriteriaGrid19',
                "alignment": 'center',
                "dataField": 'aql',
                "caption":   lang['AQL'],
                "visible":   false,
            },
            {
				"id":	'specificCriteriaGrid20',
                "alignment": 'center',
                "dataField": 'measurementReq',
                "caption":   lang['MEASUREMENT_REQURED'],
                "visible":   false,
            },
            {
				"id":	'specificCriteriaGrid21',
                "alignment": 'center',
                "dataField": 'critDate',
                "dataType":  'datetime',
                "caption":   lang['DATE_REVISED'],
                "visible":   false,
            },
            {
				"id":	'specificCriteriaGrid22',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
				"id":	'specificCriteriaGrid23',
                "alignment": 'center',
                "dataField": 'minimumDecimalPrecision',
                "caption":   lang['MINIMUM_DECIMAL_PRECISION']
            },
            {
				"id":	'specificCriteriaGrid24',
                "alignment": 'center',
                "dataField": 'specMin',
                "caption":   lang['MINIMUM']
            },
            {
				"id":	'specificCriteriaGrid25',
                "alignment": 'center',
                "dataField": 'specMax',
                "caption":   lang['MAXIMUM']
            },
            {
				"id":	'specificCriteriaGrid26',
                "alignment": 'center',
                "dataField": 'target',
                "caption":   lang['TARGET']
            },
            {
				"id":	'specificCriteriaGrid27',
                "alignment": 'center',
                "dataField": 'negativeTolerance',
                "caption":   lang['NEGATIVE_TOLERANCE']
            },
            {
				"id":	'specificCriteriaGrid28',
                "alignment": 'center',
                "dataField": 'positiveTolerance',
                "caption":   lang['POSITIVE_TOLERANCE']
            },
            {
				"id":	'specificCriteriaGrid29',
                "alignment": 'center',
                "dataField": 'bilateralTolerance',
                "caption":   lang['BILETERAL_TOLERANCE']
            },
            {
				"id":	'specificCriteriaGrid30',
                "alignment": 'center',
                "dataField": 'firstarticle',
                "caption":   lang['FIRST_ARTICLE']
            },
            {
				"id":	'specificCriteriaGrid31',
                "alignment": 'center',
                "dataField": 'lotByLot',
                "caption":   lang['STANDARD_LOT']
            },
            {
				"id":	'specificCriteriaGrid32',
                "alignment": 'center',
                "dataField": 'rework',
                "caption":   lang['REWORK']
            },
            {
				"id":	'specificCriteriaGrid33',
                "alignment": 'center',
                "dataField": 'engineering',
                "caption":   lang['ENGINEERING']
            },
            {
				"id":	'specificCriteriaGrid34',
                "alignment": 'center',
                "dataField": 'classification',
                "caption":   lang['CLASSIFICATION_CODE']
            },
            {
				"id":	'specificCriteriaGrid35',
                "alignment": 'center',
                "dataField": 'inspectionLevel',
                "caption":   lang['INSPECTION_LEVEL']
            },
            {
				"id":	'specificCriteriaGrid36',
                "alignment": 'center',
                "dataField": 'displayOrder',
                "caption":   lang['DISPLAY_ORDER']
            },
            {
				"id":	'specificCriteriaGrid37',
                "alignment": 'center',
                "dataField": 'critSn',
                "caption":   lang['SEQUENCE_NUMBER']
            },
            {
				"id":	'specificCriteriaGrid38',
                "alignment": 'center',
                "dataField": 'spcCritSn',
                "caption":   lang['SPC_CRITERIA_SN']
            },
            {
				"id":	'specificCriteriaGrid39',
                "alignment": 'center',
                "dataField": 'periodType',
                "caption":   lang['SCHEDULE_TYPE']
            },
            {
				"id":	'specificCriteriaGrid40',
                "alignment": 'center',
                "dataField": 'frequencyType',
                "caption":   lang['FREQUENCY_TYPE']
            },
            {
				"id":	'specificCriteriaGrid41',
                "alignment": 'center',
                "dataField": 'frequency',
                "caption":   lang['FREQUENCY']
            },
            {
				"id":	'specificCriteriaGrid42',
                "alignment": 'center',
                "dataField": 'quantityType',
                "caption":   lang['PEICES_AND_LOTS']
            },
            {
				"id":	'specificCriteriaGrid43',
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang['QUANTITY']
            },
            {
				"id":	'specificCriteriaGrid44',
                "alignment": 'center',
                "dataField": 'dateExpires',
                "dataType":  "date",
                "caption":   lang['DATE_EXPIRES']
            },
            {
				"id":	'specificCriteriaGrid45',
                "alignment": 'center',
                "dataField": 'accountability',
                "caption":   lang['ACCOUNTABILITY_TYPE']
            },
            {
				"id":	'specificCriteriaGrid46',
                "alignment": 'center',
                "dataField": 'critStatus',
                "caption":   lang['CRITERIA_STATUS']
            },
            {
				"id":	'specificCriteriaGrid47',
                "alignment": 'center',
                "dataField": 'numberRowsPerPiece',
                "caption":   lang['NUMBER_OF_ROWS_PER_PIECE']
            },
            {
				"id":	'specificCriteriaGrid48',
                "alignment": 'center',
                "dataField": 'gdtPrimary',
                "caption":   lang['GDT']
            },
            {
				"id":	'specificCriteriaGrid49',
                "alignment": 'center',
                "dataField": 'gdtDescription',
                "caption":   lang['GDT_DESC']
            },
            {
				"id":	'specificCriteriaGrid50',
                "alignment": 'center',
                "dataField": 'toolNumbersRequired',
                "caption":   lang['REQUIRE_TOOL_NUMBER_ENTRY']
            },
            {
				"id":	'specificCriteriaGrid51',
                "alignment": 'center',
                "dataField": 'minimumNumberToolsRequired',
                "caption":   lang['MINIMUM_NUM_OF_TOOL_REQUIRED']
            },
            {
				"id":	'specificCriteriaGrid52',
                "alignment": 'center',
                "dataField": 'componentPartNumber',
                "caption":   lang['COMPONENT_PART_NUMBER']
            },
            {
				"id":	'specificCriteriaGrid53',
                "alignment": 'center',
                "dataField": 'requireRevision',
                "caption":   lang['REVISION_REQUIRED']
            },
            {
				"id":	'specificCriteriaGrid54',
                "alignment": 'center',
                "dataField": 'isReviewTextRevised',
                "caption":   lang['REVISION_APPR_COMMENT_REVISED']
            },
            {
				"id":	'specificCriteriaGrid55',
                "alignment": 'center',
                "dataField": 'forceCompReplacementCount',
                "caption":   lang['FORCE_COMPONENT_REPLACEMENT_VALUE']
            },
            {
				"id":	'specificCriteriaGrid56',
                "alignment": 'center',
                "dataField": 'prvntIfPriorCritIncmp',
                "caption":   lang['PREVENT_PROCESSING_PRIOR_CRIT_CODE_INCOMP']
            },
            {
				"id":	'specificCriteriaGrid57',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }];
        return columns;
    }
}