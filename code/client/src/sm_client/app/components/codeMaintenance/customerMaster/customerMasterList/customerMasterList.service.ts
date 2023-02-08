import {Injectable} from "@angular/core";
import {TipGridColumn} from "../../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class CustomerMasterListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang['CUSTOMER']
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "caption":   lang['CUSTOMER_NAME']
            },
            {
                "alignment": 'center',
                "dataField": 'enterpriseIdentifier',
                "caption":   lang['ENTERPRISE_IDENTIFIER']
            },
            {
                "alignment": 'center',
                "dataField": 'hostCustomerId',
                "caption":   lang['HOST_CUSTOMER_ID']
            },
            {
                "alignment": 'center',
                "dataField": 'appliesToFracas',
                "caption":   lang['APPLIES_TO_FRACAS']
            },
            {
                "alignment": 'center',
                "dataField": 'dateLastLogin',
                "caption":   lang['LAST_CUSTOMER_LOGIN_DATE'],
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'issuingAgencyCode',
                "caption":   lang['ISSUING_AGENCY_CODE']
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