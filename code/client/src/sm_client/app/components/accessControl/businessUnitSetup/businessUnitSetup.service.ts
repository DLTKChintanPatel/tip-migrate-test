import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { SaveOrUpdateBusinessUnitRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveOrUpdateBusinessUnitRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class BusinessUnitSetupService {

    constructor(private angularDataService: AngularDataService) {};

    getGtGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'gtype',
                "caption":   lang.TOOL_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'gtypeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'maintScreen',
                "caption":   lang.MAINTENANCE_SCREEN
            },
            {
                "alignment": 'center',
                "dataField": 'typeOrder',
                "caption":   lang.ORDER_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'locValidate',
                "caption":   lang.LOCATION_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'categoryValidate',
                "caption":   lang.CATEGORY_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'repairValidate',
                "caption":   lang.REPAIR_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'employeeValidate',
                "caption":   lang.EMPLOYEE_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'calDueConfig',
                "caption":   lang.DATE_NEXT_CALIBRATION_DUE,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'dfltNumInvTrans',
                "caption":   lang.DFLT_NUM_INV_TRANS
            },
            {
                "alignment": 'center',
                "dataField": 'calLabelPrint',
                "caption":   lang.CALIBRATION_LABEL_COMMAND
            },
            {
                "alignment": 'center',
                "dataField": 'usingNcTrace',
                "caption":   lang.NC_USAGE
            },
            {
                "alignment": 'center',
                "dataField": 'calDueOnCkIn',
                "caption":   lang.CALIBRATION_MESSAGE_BEFORE_CHECK_IN
            },
            {
                "alignment": 'center',
                "dataField": 'calDueBfCkOut',
                "caption":   lang.CALIBRATION_MESSAGE_BEFORE_CHECK_OUT
            },
            {
                "alignment": 'center',
                "dataField": 'woValidate',
                "caption":   lang.WORK_ORDER_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'editCalEmployee',
                "caption":   lang.EDIT_CAL_EMPLOYEE
            },
            {
                "alignment": 'center',
                "dataField": 'supValidate',
                "caption":   lang.SUPPLIER_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'poValidate',
                "caption":   lang.PO_NUMBER_VALIDATION
            },
            {
                "alignment": 'center',
                "dataField": 'escOverduePm',
                "caption":   lang.VERIFY_QUANTITY_ON_HAND
            },
            {
                "alignment": 'center',
                "dataField": 'defaultStockRoom',
                "caption":   lang.DEFAULT_STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'revDate',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'sendWarnDirectToEscid',
                "caption":   lang.SEND_WARNING_EMAIL_DIRECTLY_TO_THE_ESCALATION_ID_IF_THERE_IS_NO_WARN_USER_SETUP
            },
        ];
        return columns;
    }

    getBusinessUnitHistory(params: BaseRequestDTO) {
        return this.angularDataService.getBusinessUnitHistory(params).pipe(
            map(response => response.body)
        );
    }

    getAllBusinessUnitList() {
        return this.angularDataService.getAllBusinessUnitList().pipe(
            map(response => response.body)
        );;
    }

    getAllTimeZoneList() {
        return this.angularDataService.getAllTimeZoneList().pipe(
            map(response => response.body)
        );;
    }

    getAgentServers() {
        return this.angularDataService.getAgentServers().pipe(
            map(response => response.body)
        );;
    }

    saveOrUpdateBusinessUnit(params: SaveOrUpdateBusinessUnitRequestDTO) {
        return this.angularDataService.saveOrUpdateBusinessUnit(params).pipe(
            map(response => response.body)
        );;
    }

    getToolForBuCreate(params: BaseRequestDTO) {
        return this.angularDataService.getToolForBuCreate(params).pipe(
            map(response => response.body)
        );;
    }

}