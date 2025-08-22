import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { GtTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtTypeRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class GtTypeHistoryService {
    constructor (private angularDataService: AngularDataService) {
    }

    gtTypeHistoryList(request: GtTypeRequestDTO){
        return this.angularDataService.gtTypeHistoryList(request).pipe(
            map(response => response.body)
        )
    }

    getMemo ( request: MemoRequestDTO ) {
        return this.angularDataService.getMemo( request ).pipe(
            map(response => response.body)
        );
    }

    getGTTypeHistoryListGridColumns(lang){
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'gtype',
                "caption":   lang['TOOL_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'gtypeDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "caption":   lang['REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'revDate',
                "caption":   lang['DATE_REVISED']
            },
            {
                "alignment": 'center',
                "dataField": 'maintScreen',
                "caption":   lang['MAINTENANCE_SCREEN']
            },
            {
                "alignment": 'center',
                "dataField": 'typeOrder',
                "caption":   lang['ORDER_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'locValidate',
                "caption":   lang['LOCATION_VALIDATION']
            },
            {
                "alignment": 'center',
                "dataField": 'categoryValidate',
                "caption":   lang['CATEGORY_VALIDATION']
            },
            {
                "alignment": 'center',
                "dataField": 'repairValidate',
                "caption":   lang['REPAIR_VALIDATION']
            },
            {
                "alignment": 'center',
                "dataField": 'employeeValidate',
                "caption":   lang['EMPLOYEE_VALIDATION']
            },
            {
                "alignment": 'center',
                "dataField": 'lockNextCalDate',
                "caption":   lang['DATE_NEXT_CALIBRATION_DUE']
            },
            {
                "alignment": 'center',
                "dataField": 'lockNextCalDate',
                "caption":   lang['DATE_CALIBRATION_EDITED']
            },
            {
                "alignment": 'center',
                "dataField": 'calLabelPrint',
                "caption":   lang['CALIBRATION_LABEL_COMMAND']
            },
            {
                "alignment": 'center',
                "dataField": 'usingNcTrace',
                "caption":   lang['NC_USAGE']
            },
            {
                "alignment": 'center',
                "dataField": 'calDueOnCkIn',
                "caption":   lang['CALIBRATION_MESSAGE_BEFORE_CHECK_IN']
            },
            {
                "alignment": 'center',
                "dataField": 'calDueBfCkOut',
                "caption":   lang['CALIBRATION_MESSAGE_BEFORE_CHECK_OUT']
            },
            {
                "alignment": 'center',
                "dataField": 'dfltNumDysCkO',
                "caption":   lang['NO_OF_DAYS_CHECK_OUT']
            },
            {
                "alignment": 'center',
                "dataField": 'woValidate',
                "caption":   lang['WORK_ORDER_VALIDATION']
            },
            {
                "alignment": 'center',
                "dataField": 'editCalEmployee',
                "caption":   lang['EDIT_CAL_EMPLOYEE']
            },

            {
                "alignment": 'center',
                "dataField": 'supValidate',
                "caption":   lang['SUPPLIER_VALIDATION']
            },

            {
                "alignment": 'center',
                "dataField": 'poValidate',
                "caption":   lang['PO_NUMBER_VALIDATION']
            },
            {
                "alignment": 'center',
                "dataField": 'reqPassFail', /* modify datafield*/
                "caption":   lang['VERIFY_QUANTITY_ON_HAND']
            },
            {
                "alignment": 'center',
                "dataField": 'defaultStockRoom',
                "caption":   lang['DEFAULT_STOCK_ROOM']
            },
            {
                "alignment": 'center',
                "dataField": 'allowModDtTaken',
                "caption":   lang['ALW_MOD_CAL_DATE']
            },
            {
                "alignment": 'center',
                "dataField": 'projectValidate', /* modify datafield*/
                "caption":   lang['ALW_MOD_CAL_DUE']
            },
            {
                "alignment": 'center',
                "dataField": 'calStdValidate',
                "caption":   lang['CALIBRATION_DATE_VALIDATION']
            },
            {
                "alignment": 'center',
                "dataField": 'certificateReq',
                "caption":   lang['CERTIFICATION_VALIDATION']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
            {
                "alignment": 'center',
                "dataField": 'sendWarnDirectToEscid',
                "caption":   lang['SEND_WARNING_EMAIL_DIRECTLY_TO_THE_ESCALATION_ID_IF_THERE_IS_NO_WARN_USER_SETUP']
            },
            {
                "alignment": 'center',
                "dataField": 'chkOutIfCalFail',
                "caption":   lang['CALIB_FAILED_MSG_BEFORE_CHECK_OUT']
            },
            {
                "alignment": 'center',
                "dataField": 'chkOutVIfCalFail',
                "caption":   lang['CALIB_FAILED_MSG_BEFORE_SUP_CHECK_OUT']
            },
            {
                "alignment": 'center',
                "dataField": 'transOutIfCalFail',
                "caption":   lang['CALIB_FAILED_MSG_BEFORE_TRANSFER_OUT']
            },
            {
                "alignment": 'center',
                "dataField": 'alwRecToolIfCalFail',
                "caption":   lang['ALLOW_RECORD_TOOL_USE_IF_A_FAILED']
            },
            {
                "alignment": 'center',
                "dataField": 'projectValidate',
                "caption":   lang['PROJECT_VALIDATION']
            },

            {
                "alignment": 'center',
                "dataField": 'contractValidate',
                "caption":   lang['CONTRACT_VALIDATION']
            },
            {
                "alignment": 'center',
                "dataField": 'editProject',
                "caption":   lang['ALLOW_EDIT_OF_PROJECT']
            },

            {
                "alignment": 'center',
                "dataField": 'editContract',
                "caption":   lang['ALLOW_EDIT_OF_CONTRACT']
            },
            {
                "alignment": 'center',
                "dataField": 'useProjectToProgram',
                "caption":   lang['USE_PROJECT_TO_PROGRAM_CODE_RELATION']
            },
            {
                "alignment": 'center',
                "dataField": 'ccPrimaryLocationContact',
                "caption":   lang['CC_PRIMARY_LOCATION_CONTACT']
            },
            {
                "alignment": 'center',
                "dataField": 'ccSecondaryLocationContact',
                "caption":   lang['CC_SECONDARY_LOCATION_CONTACT']
            },
            {
                "alignment": 'center',
                "dataField": 'ccAlternateLocationContact',
                "caption":   lang['CC_ALTER_LOCATION_CONTACT']
            },
            {
                "alignment": 'center',
                "dataField": 'requireToolClass',
                "caption":   lang['ASSET_CLASSIFICATION_REQUIRED']
            }
        ];
        return columns;
    }
}