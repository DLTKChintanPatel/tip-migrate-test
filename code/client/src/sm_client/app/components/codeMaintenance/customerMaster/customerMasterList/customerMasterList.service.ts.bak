import {Injectable} from "@angular/core";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})

export class CustomerMasterListService {
    constructor() {
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'customerMasterListGrid1',
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang['CUSTOMER']
            },
            {
				"id":	'customerMasterListGrid2',
                "alignment": 'center',
                "dataField": 'customerName',
                "caption":   lang['CUSTOMER_NAME']
            },
            {
				"id":	'customerMasterListGrid3',
                "alignment": 'center',
                "dataField": 'enterpriseIdentifier',
                "caption":   lang['ENTERPRISE_IDENTIFIER']
            },
            {
				"id":	'customerMasterListGrid4',
                "alignment": 'center',
                "dataField": 'hostCustomerId',
                "caption":   lang['HOST_CUSTOMER_ID']
            },
            {
				"id":	'customerMasterListGrid5',
                "alignment": 'center',
                "dataField": 'appliesToFracas',
                "caption":   lang['APPLIES_TO_FRACAS']
            },
            {
				"id":	'customerMasterListGrid6',
                "alignment": 'center',
                "dataField": 'dateLastLogin',
                "caption":   lang['LAST_CUSTOMER_LOGIN_DATE'],
                "dataType":  'date'
            },
            {
				"id":	'customerMasterListGrid7',
                "alignment": 'center',
                "dataField": 'issuingAgencyCode',
                "caption":   lang['ISSUING_AGENCY_CODE']
            },
            {
				"id":	'customerMasterListGrid8',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }
}