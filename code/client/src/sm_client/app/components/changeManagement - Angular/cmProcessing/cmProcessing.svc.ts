'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CmEngChngReqRelListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmEngChngReqRelListRequestDTO.model';
import { CmEngChngReqRelSaveDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmEngChngReqRelSaveDeleteRequestDTO.model';
import { CmTaskPlanListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTaskPlanListRequestDTO.model';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class CmProcessingService {
    constructor(public angularDataService: AngularDataService) { }

    getCmTaskPlanList(params: CmTaskPlanListRequestDTO) {
        return this.angularDataService.getCmTaskPlanList(params).pipe(map(response => response.body));
    }

    getCmProcessingGridList(params: CmEngChngReqRelListRequestDTO) {
        return this.angularDataService.getCmProcessingGridList(params).pipe(map(response => response.body));
    }

    saveDeleteCmEngChngReqRel(params: CmEngChngReqRelSaveDeleteRequestDTO) {
        return this.angularDataService.saveDeleteCmEngChngReqRel(params).pipe(map(response => response.body));
    }
    
    getCmProcessingGridColumns(self, lang: Map<string, string>): TipGridColumn[] {
        return [
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'partNumber',
                "caption":      lang['PART_NUMBER'],
                "allowEditing": false,
                "cellTemplate": "partNumberTemplate",
            },
            {
                "alignment": 'center',
                "minWidth":  120,
                "dataType":  'string',
                "dataField": 'oldRev',
                "caption":   lang['OLD_REVISION'],
            },
            {
                "alignment": 'center',
                "minWidth":  120,
                "dataType":  'string',
                "dataField": 'newRev',
                "caption":   lang['NEW_REVISION'],
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'dmNum',
                "caption":      lang['DM_NUMBER'],
                "allowEditing": false,
                "cellTemplate": "dmNumberTemplate",
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'dmStatus',
                "caption":      lang['DM_STATUS'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'docRev',
                "caption":      lang['DM_REVISION'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    "dmCategoryCode",
                "caption":      lang['DM_CATEGORY_CODE'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    "changeClassification",
                "caption":      lang['CHANGE_CLASSIFICATION'],
                "lookup":       {
                    "dataSource":  self.cmRecord.changeClassificationList,
                    "valueExpr":   "id",
                    "displayExpr": "name"
                },
                "cellTemplate": "changeClassificationTemplate",
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    "category",
                "caption":      lang['CATEGORY_CODE'],
                "lookup":       {
                    "dataSource":  self.cmRecord.categoryList,
                    "valueExpr":   "id",
                    "displayExpr": "name"
                },
                "cellTemplate": "categoryTemplate",
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    "changeDisposition",
                "caption":      lang['CHANGE_DISPOSITION'],
                "lookup":        {
                    "dataSource":  self.cmRecord.changeDispositionList,
                    "valueExpr":   "id",
                    "displayExpr": "name"
                },
                "cellTemplate": "changeDispositionTemplate",
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataType":     'string',
                "dataField":    'changeEffectivity',
                "caption":      lang['CHANGE_EFFECTIVITY'],
                "cellTemplate": "changeEffectivityTemplate",
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'ncNum',
                "caption":      lang['NC_NUMBER'],
                "allowEditing": false,
                "cellTemplate": "ncNumberTemplate",
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'ncStatus',
                "caption":      lang['NC_STATUS'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'caNum',
                "caption":      lang['CA_NUMBER'],
                "allowEditing": false,
                "cellTemplate": "caNumberTemplate",
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'caStatus',
                "caption":      lang['CA_STATUS'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'chNum',
                "caption":      lang['CH_NUMBER'],
                "allowEditing": false,
                "cellTemplate": "chNumberTemplate",
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'chStatus',
                "caption":      lang['CH_STATUS'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'cmNum',
                "caption":      lang['CM_NUMBER'],
                "allowEditing": false,
                "cellTemplate": "cmNumberTemplate",
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'cmStatus',
                "caption":      lang['CM_STATUS'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'dateModified',
                "caption":      lang['DATE_REVISED'],
                "dataType":     'date',
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "minWidth":     120,
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
    }
}