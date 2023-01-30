// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { RISetupVersionRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rISetupVersionRequestDTO.model';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
  
export class RevisionHistoryService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                alignment: 'center',
                dataField: 'risetupSn',
                caption: lang["REVISION"]
            },
            {
                alignment: 'center',
                dataField: 'revisionDate',
                dataType : 'date',
                caption: lang["DATE_REVISED"]
            },
            {
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang["REVISED_BY"]
            }
        ]
        return columns;
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params)
            .pipe(map(response => response.body));
      }
  
      getRiSetup(params: BusinessUnitOnlyRequestDTO) {
        return this.angularDataService.getRiSetup(params).pipe(
            map(response => response.body)
        );
      }
  
      getRiSetupVersion(params: RISetupVersionRequestDTO) {
        return this.angularDataService.getRiSetupVersion(params).pipe(
            map(response => response.body)
        );
      }
  
      getRiPwAdmin(params: pwAdminRequestDTO) {
        return this.angularDataService.getRiPwAdmin(params).pipe(
            map(response => response.body)
        );
      }
}

