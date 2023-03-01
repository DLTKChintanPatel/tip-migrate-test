import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GtTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtTypeRequestDTO.model";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})
export class GtTypeListService {
    constructor (private angularDataService: AngularDataService) {
    }

    getGTTypeList (params: GtTypeRequestDTO) {
        return this.angularDataService.getGTTypeList( params );
    }

    // getDispositionCodeListForGTType(params: NcTypeRequestDTO) {
    //     // getDispositionCodeListForGTType()  method is missing in dataService. 
    // 	return this.angularDataService.getDispositionCodeListForNcType(params).pipe(map(result => result.body));
  	// }

    getGTTypeListGridColumns ( lang ): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'gtype',
                "caption":   lang['GT_TYPE']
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
                "dataField": 'maintScreen',
                "caption":   lang['MAINTENANCE_SCREEN']
            },
            {
                "alignment": 'center',
                "dataField": 'typeOrder',
                "caption":   lang['DISPLAY_ORDER']
            },
            {
                "alignment": 'center',
                "dataField": 'typeOrder',
                "caption":   lang['ACTIVE_CALIBRATION']
            },
            {
                "alignment": 'center',
                "dataField": 'typeOrder',
                "caption":   lang['ACTIVE_INVENTORY_CONSUMABLE']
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
                "dataField": 'poValidate',
                "caption":   lang['VERIFY_QUANTITY_ON_HAND']
            },
            {
                "alignment": 'center',
                "dataField": 'defaultStockRoom',
                "caption":   lang['DEFAULT_STOCK_ROOM']
            },
            {
                "alignment": 'center',
                "dataField": 'revDate',
                "caption":   lang['DATE_REVISED']
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }

}