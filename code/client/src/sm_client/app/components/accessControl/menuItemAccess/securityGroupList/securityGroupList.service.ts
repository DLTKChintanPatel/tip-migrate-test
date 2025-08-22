// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SecurityGroupListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/securityGroupListRequestDTO.model';
import { CopyMenuItemAccessRequestDTO } from 'src/sm_client/app/common/dataservice/dto/copyMenuItemAccessRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class SecurityGroupListService {
    constructor(private angularDataService: AngularDataService) {
    }

    getListGridColumns(lang) {
        let columns: TipGridColumn[] = [ {
            "alignment": 'center',
            "dataField": 'securityGroup',
            "cellTemplate": 'downloadModuleTypeSettingsTemplate',
            "caption":   lang.SECURITY_GROUP
        },
        {
            "alignment": 'center',
            "dataField": 'securityDesc',
            "caption":   lang.DESCRIPTION
        },
        ];
        return columns;
    }

    getSecurityGroupList(params: SecurityGroupListRequestDTO) {
        return this.angularDataService.getSecurityGroupList(params).pipe(
            map(response => response.body));
    }

    copyMenuItemAccess(params: CopyMenuItemAccessRequestDTO) {
        return this.angularDataService.copyMenuItemAccess(params).pipe(
            map(response => response.body));
    }
}

