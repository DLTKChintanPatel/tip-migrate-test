'use strict';

import {Injectable} from "@angular/core";
import {AngularDataService} from "../../../../common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {TipGridColumn} from "../../../tipBasicComponents/grid/grid.types";
import {CustomerMasterDeleteContactRequestDTO} from "../../../../common/dataservice/dto/customerMasterDeleteContactRequestDTO.model";
import {CustomerMasterSaveContactRequestDTO} from "../../../../common/dataservice/dto/customerMasterSaveContactRequestDTO.model";
import {CustomerSiteContactRequestDTO} from "../../../../common/dataservice/dto/customerSiteContactRequestDTO.model";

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
                "alignment": 'center',
                "dataField": 'institution',
                "caption":   lang['INSTITUTION']
            },
            {
                "alignment": 'center',
                "dataField": 'address1',
                "caption":   lang['ADDRESS_1']
            },
            {
                "alignment": 'center',
                "dataField": 'address2',
                "caption":   lang['ADDRESS_2']
            },
            {
                "alignment": 'center',
                "dataField": 'address3',
                "caption":   lang['ADDRESS_3']
            },
            {
                "alignment": 'center',
                "dataField": 'address4',
                "caption":   lang['ADDRESS_4']
            },
            {
                "alignment": 'center',
                "dataField": 'city',
                "caption":   lang['CITY']
            },
            {
                "alignment": 'center',
                "dataField": 'state',
                "caption":   lang['STATE']
            },
            {
                "alignment": 'center',
                "dataField": 'county',
                "caption":   lang['COUNTY']
            },
            {
                "alignment": 'center',
                "dataField": 'province',
                "caption":   lang['PROVINCE']
            },
            {
                "alignment": 'center',
                "dataField": 'country',
                "caption":   lang['COUNTRY']
            },
            {
                "alignment": 'center',
                "dataField": 'postalCode',
                "caption":   lang['ZIP_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang['LOCATION']
            },
            {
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