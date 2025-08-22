// LINT_TAG 5E207DFFFD2E8AED530541E6D74CC1F784939B0AB8C7C77CCDAD4F24A4FD0388
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {Injectable} from "@angular/core";
import {RiPartGroupQueryRequestDTO} from "src/sm_client/app/common/dataservice/dto/riPartGroupQueryRequestDTO.model";
import {map} from "rxjs/operators";
import {
    RiPgrpToComCritRequestDTO
} from "src/sm_client/app/common/dataservice/dto/riPgrpToComCritRequestDTO.model";
import {RiPgrpToComCritDTO} from "src/sm_client/app/common/dataservice/dto/riPgrpToComCritDTO.model";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {RiPartGrpToCritSaveOrUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/RiPartGrpToCritSaveOrUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class RiPartGroupToCommonCritService {
    constructor(public angularDataService: AngularDataService) {
    }

    getPartGroupToCommonCritListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn>  = [
            {
				"id":	'riPartGroupToCommonCritGrid1',
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang["COMMON_CRITERIA_CODE"],
                "cellTemplate": "critCodeViewTemplate",
                "editCellTemplate": "criteCodeEditTemplate",
            },
            {
				"id":	'riPartGroupToCommonCritGrid2',
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang["DESCRIPTION"],
                "cssClass":  'readonly',
            },
            {
				"id":	'riPartGroupToCommonCritGrid3',
                "alignment":    'center',
                "dataField":    'critCodeOrder',
                "caption":      lang["DISPLAY_ORDER"],
                "sortOrder":    'asc',
                "visible":      false,
                "allowEditing": true,
                "dataType":     'number'
            },
            {
				"id":	'riPartGroupToCommonCritGrid4',
                "alignment": 'center',
                "dataField": 'warehouse',
                "caption":   lang["WAREHOUSE"],
                "cellTemplate": "warehouseViewTemplate",
                "editCellTemplate": "warehouseEditTemplate",

            },
            {
				"id":	'riPartGroupToCommonCritGrid5',
                "alignment": 'center',
                "dataField": 'origBusinessUnit',
                "caption":   lang["ORIGINATING_BUSINESS_UNIT"],
                "cssClass":  'readonly',
            },
            {
				"id":	'riPartGroupToCommonCritGrid6',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"],
                "cssClass":  'readonly',
            },
            {
				"id":	'riPartGroupToCommonCritGrid7',
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   lang["DATE_REVISED"],
                "dataType":  'date',
                "format":    'M/d/yyyy',
                "cssClass":  'readonly',
            },
            {
				"id":	'riPartGroupToCommonCritGrid8',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang["REVISED_BY"],
                "cssClass":  'readonly',
            }
        ];
        return columns;
    }

    saveRIPartGroupToCommonCritData(params: RiPartGrpToCritSaveOrUpdateRequestDTO) {
        return this.angularDataService.riPartGrpToCommonCritSaveOrUpdate(params).pipe(
            map(response => response.body)
        );
    }

    getRIPartGroupToCommonCriteriaList(params: RiPgrpToComCritRequestDTO) {
        return this.angularDataService.getRiPartGrpToCommonCritRelList(params).pipe(
            map(response => response.body)
        );
    }

}

