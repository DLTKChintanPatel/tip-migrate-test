'use strict';

import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {CustomerMasterDeleteContactRequestDTO} from "src/sm_client/app/common/dataservice/dto/customerMasterDeleteContactRequestDTO.model";
import {CustomerMasterSaveContactRequestDTO} from "src/sm_client/app/common/dataservice/dto/customerMasterSaveContactRequestDTO.model";
import {CustomerSiteContactRequestDTO} from "src/sm_client/app/common/dataservice/dto/customerSiteContactRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class CustomerMasterContactService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'customerMasterContactGrid1',
                "alignment": 'center',
                "dataField": 'institution',
                "caption":   lang['INSTITUTION']
            },
            {
				"id":	'customerMasterContactGrid2',
                "alignment": 'center',
                "dataField": 'address1',
                "caption":   lang['ADDRESS_1']
            },
            {
				"id":	'customerMasterContactGrid3',
                "alignment": 'center',
                "dataField": 'address2',
                "caption":   lang['ADDRESS_2']
            },
            {
				"id":	'customerMasterContactGrid4',
                "alignment": 'center',
                "dataField": 'address3',
                "caption":   lang['ADDRESS_3']
            },
            {
				"id":	'customerMasterContactGrid5',
                "alignment": 'center',
                "dataField": 'address4',
                "caption":   lang['ADDRESS_4']
            },
            {
				"id":	'customerMasterContactGrid6',
                "alignment": 'center',
                "dataField": 'city',
                "caption":   lang['CITY']
            },
            {
				"id":	'customerMasterContactGrid7',
                "alignment": 'center',
                "dataField": 'state',
                "caption":   lang['STATE']
            },
            {
				"id":	'customerMasterContactGrid8',
                "alignment": 'center',
                "dataField": 'county',
                "caption":   lang['COUNTY']
            },
            {
				"id":	'customerMasterContactGrid9',
                "alignment": 'center',
                "dataField": 'province',
                "caption":   lang['PROVINCE']
            },
            {
				"id":	'customerMasterContactGrid10',
                "alignment": 'center',
                "dataField": 'country',
                "caption":   lang['COUNTRY']
            },
            {
				"id":	'customerMasterContactGrid11',
                "alignment": 'center',
                "dataField": 'postalCode',
                "caption":   lang['ZIP_CODE']
            },
            {
				"id":	'customerMasterContactGrid12',
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang['LOCATION']
            },
            {
				"id":	'customerMasterContactGrid13',
                "alignment": 'center',
                "dataField": 'hostAddressId',
                "caption":   lang['HOST_ADDRESS_ID']
            }
        ];
        return columns;
    }

    deleteCustomerContact(params: CustomerMasterDeleteContactRequestDTO) {
        return this.angularDataService.deleteCustomerContact(params).pipe(
            map(response => response.body)
        );
    }

    saveUpdateCustomerContact(params: CustomerMasterSaveContactRequestDTO) {
        return this.angularDataService.saveUpdateCustomerContact(params).pipe(
            map(response => response.body)
        );
    }

    getCustomerSiteContactData(params: CustomerSiteContactRequestDTO) {
        return this.angularDataService.getCustomerSiteContactData(params).pipe(
            map(response => response.body)
        );
    }

}