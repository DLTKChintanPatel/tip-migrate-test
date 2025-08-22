// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { FindFormSkillLevelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormSkillLevelRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { TmParametersRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tmParametersRequestDTO.model';
import { TmSkillLevelSaveUpdateDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tmSkillLevelSaveUpdateDeleteRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
  providedIn: 'root',
})

export class TmSkillLevelService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getTmParameters(params: TmParametersRequestDTO) {
    return this.angularDataService.getTmParameters(params).pipe(map(response => response.body));
  }
  
  getMemo(params: MemoRequestDTO) {
      return this.angularDataService.getMemo(params).pipe(map(result => result.body));
  }

  saveUpdateDeleteSkillLevelRecord(params: TmSkillLevelSaveUpdateDeleteRequestDTO) {
    return this.angularDataService.saveUpdateDeleteSkillLevelRecord(params).pipe(map(response => response.body));
  }

  getSkillLevelHistoryList(params: FindFormSkillLevelRequestDTO) {
    return this.angularDataService.getSkillLevelHistoryList(params).pipe(map(response => response.body));
  }

  getSkillLevelHistoryListGridColumns(lang: Map<string, string>): TipGridColumn[] {
    let columns: TipGridColumn[] = [
        {
            "alignment": 'center',
            "dataField": 'skillLevel',
            "caption":   lang["SKILL_LEVEL"]
        },
        {
            "alignment": 'center',
            "dataField": 'skillDesc',
            "caption":   lang["SKILL_DESC"]
        },
        {
            "alignment": 'center',
            "dataField": 'revision',
            "caption":   lang["SKILL_DESC"]
        },
        {
            "alignment":          'center',
            "dataField":          'appliesToAm',
            "caption":            lang["APPLIES_TO_AM"],
            "dataType":           "boolean",
            "calculateCellValue": ( data ) => {
                let cellvalue = ( data.appliesToAm == 'T' || data.appliesToAm == true ) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'appliesToCa',
            "caption":            lang["APPLIES_TO_CA"],
            "dataType":           "boolean",
            "calculateCellValue": ( data ) => {
                let cellvalue = ( data.appliesToCa == 'T' || data.appliesToCa == true ) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'appliesToGt',
            "caption":            lang["APPLIES_TO_GT"],
            "dataType":           "boolean",
            "calculateCellValue": ( data ) => {
                let cellvalue = ( data.appliesToGt == 'T' || data.appliesToGt == true ) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'appliesToIp',
            "caption":            lang["APPLIES_TO_IP"],
            "dataType":           "boolean",
            "calculateCellValue": ( data ) => {
                let cellvalue = ( data.appliesToIp == 'T' || data.appliesToIp == true ) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'appliesToNc',
            "caption":            lang["APPLIES_TO_NC"],
            "dataType":           "boolean",
            "calculateCellValue": ( data ) => {
                let cellvalue = ( data.appliesToNc == 'T' || data.appliesToNc == true ) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'appliesToRi',
            "caption":            lang["APPLIES_TO_RI"],
            "dataType":           "boolean",
            "calculateCellValue": ( data ) => {
                let cellvalue = ( data.appliesToRi == 'T' || data.appliesToRi == true ) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'appliesToSn',
            "caption":            lang["APPLIES_TO_SN"],
            "dataType":           "boolean",
            "calculateCellValue": ( data ) => {
                let cellvalue = ( data.appliesToSn == 'T' || data.appliesToSn == true ) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment":          'center',
            "dataField":          'appliesToTm',
            "caption":            lang["APPLIES_TO_TM"],
            "dataType":           "boolean",
            "calculateCellValue": ( data ) => {
                let cellvalue = ( data.appliesToTm == 'T' || data.appliesToTm == true ) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment": 'center',
            "dataField": 'skillSortCode',
            "caption":   lang["SKILL_SORT_CODE"],

        },
        {
            "alignment":          'center',
            "dataField":          'certificateReq',
            "caption":            lang["CERTIFICATE_REQ"],
            "dataType":           "boolean",
            "calculateCellValue": ( data ) => {
                let cellvalue = ( data.certificateReq == 'T' || data.certificateReq == true ) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment": 'center',
            "dataField": 'gradeParams',
            "caption":   lang["GRADE_PARAMS"]
        },
        {
            "alignment":          'center',
            "dataField":          'gradeReq',
            "caption":            lang["GRADE_REQUIRED"],
            "dataType":           "boolean",
            "calculateCellValue": ( data ) => {
                let cellvalue = ( data.gradeReq == 'T' || data.gradeReq == true ) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment": 'center',
            "dataField": 'refreshReq',
            "caption":   lang["REFRESH_REQUIRED"]
        },
        {
            "alignment":          'center',
            "dataField":          'testingReq',
            "caption":            lang["TESTING_REQUIRED"],
            "dataType":           "boolean",
            "calculateCellValue": ( data ) => {
                let cellvalue = ( data.testingReq == 'T' || data.testingReq == true ) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment": 'center',
            "dataField": 'trainingType',
            "caption":   lang["TRAINING_TYPE"]
        },
        {
            "alignment": 'center',
            "dataField": 'trainingTypeCode',
            "caption":   lang["TRAINING_TYPE_CODE"]
        },
        {
            "alignment": 'center',
            "dataField": 'businessUnit',
            "caption":   lang["BUSINESS_UNIT"]
        },
        {
            "alignment": 'center',
            "dataField": 'skillClass',
            "caption":   lang["SKILL_CLASSIFICATION"]
        }
    ];
    return columns;
}

}
