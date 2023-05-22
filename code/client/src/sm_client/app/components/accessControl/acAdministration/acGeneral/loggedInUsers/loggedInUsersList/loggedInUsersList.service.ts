// LINT_TAG 2DB732B773F62B7B06958B42122BB9E1A1793B4C33A5559416C0A8CBE116DF61
'use strict';

import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, mapTo } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { LoggedInUsersRequestDTO } from 'src/sm_client/app/common/dataservice/dto/loggedInUsersRequestDTO.model';
import { LoggedInUsersResponseDTO } from 'src/sm_client/app/common/dataservice/dto/loggedInUsersResponseDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})



export class LoggedInUsersListService {

    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
    
    getLoggedInUsersList(params: LoggedInUsersRequestDTO): Observable<LoggedInUsersResponseDTO> {
        return this.angularDataService.getLoggedInUsersList(params).pipe(
            map(response => response.body)
        );
    }

    getModuleLicenseUsageData(): Observable<LoggedInUsersResponseDTO> {
        return this.angularDataService.getModuleLicenseUsageData().pipe(
            map(response => response.body)
        );
    }

    getLoggedInUsersColumns(lang: Map<string, string>): Array<TipGridColumn>  {
        let columns:  Array<TipGridColumn> = [
            {
                "alignment": "center",
                "dataField": 'loginId',
                "caption": lang["LOGIN_ID"]
            },
            {
                "alignment": "center",
                "dataField": 'firstName',
                "caption": lang["FIRST_NAME"]
            },
            {
                "alignment": "center",
                "dataField": 'lastName',
                "caption": lang["LAST_NAME"]
            },
            {
                "alignment": "center",
                "dataField": 'machine',
                "caption": lang["MACHINE"]
            },
            {
                "alignment": "center",
                "dataField": "workflow",
                "caption": lang["WORKFLOW"]
            },
            {
                "alignment": "center",
                "dataField": "readOnly",
                "caption": lang["READ_ONLY"]
            },
            {
                "alignment": "center",
                "dataField": "businessUnit",
                "caption": lang["BUSINESS_UNIT"]
            },
            {
                "alignment": "center",
                "dataField": 'connectTime',
                "dataType": "date",
                "format": "MM/dd/yyyy HH:mm:ss",
                "caption": lang["CONNECT_TIME"]
            },
            {
                "alignment": "center",
                "dataField": "lastActive",
                "dataType": "date",
                "format": "MM/dd/yyyy HH:mm:ss",
                "caption": lang["LAST_ACTIVE"]
            }
        ];
        return columns
    }


}