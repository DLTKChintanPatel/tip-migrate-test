import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { LoginIdMassUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/loginIdMassUpdateRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class LoginIdListService {

    constructor(private angularDataService: AngularDataService) {};

    getListGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'firstname',
                "caption":   lang.FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'lastname',
                "caption":   lang.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'dfltBusinessUnit',
                "caption":   lang.DEFAULT_BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'departmentNum',
                "caption":   lang.DEPARTMENT_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'supervisor',
                "caption":   lang.SUPERVISOR
            },
            {
                "alignment": 'center',
                "dataField": 'inspStampId',
                "caption":   lang.INSPECTION_STAMP
            },
            {
                "alignment": 'center',
                "dataField": 'restrictAccessToCustomer',
                "caption":   lang.RESTRICT_ACCESS_TO_CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "caption":   lang.CUSTOMER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'lastLoggedInDate',
                "caption":   lang.DATE_LAST_LOGGED_IN,
                "dataType":  'datetime',
                "format":    "MM/dd/yyyy hh:mm a"
            },
            {
                "alignment": 'center',
                "dataField": 'failedLogins',
                "caption":   lang.FAILED_LOGIN_COUNT
            },
            {
                "alignment":          'center',
                "dataField":          'forceChangeNextLogin',
                "caption":            lang.FORCE_CHANGE_NEXT_LOGIN,
                "calculateCellValue": function (data) {
                    let cellvalue = data.forceChangeNextLogin ? 'T' : 'F';
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'partBuyer',
                "caption":   lang.PART_BUYER
            },
            {
                "alignment": 'center',
                "dataField": 'partPlanner',
                "caption":   lang.PART_PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'loginidAlias',
                "caption":   lang.LOGIN_ALIAS
            },
            {
                "alignment": 'center',
                "dataField": 'personnelId',
                "caption":   lang.PERSONNEL_ID
            },
            {
                "alignment": 'center',
                "dataField": 'showPartCost',
                "caption":   lang.SHOW_PART_COST
            },
            {
                "alignment": 'center',
                "dataField": 'printPartCost',
                "caption":   lang.PRINT_PART_COST
            },
            {
                "alignment": 'center',
                "dataField": 'rstatus',
                "caption":   lang.STATUS
            }
        ];
        return columns;
    }

    massUpdateAcIdBum(params: LoginIdMassUpdateRequestDTO) {
        return this.angularDataService.massUpdateAcIdBum(params).pipe(
            map(response => response.body)
        );
    }

}