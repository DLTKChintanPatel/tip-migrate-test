// LINT_TAG 5E207DFFFD2E8AED530541E6D74CC1F784939B0AB8C7C77CCDAD4F24A4FD0388
'use strict';
import $log from 'hlog';
import {AngularDataService} from "../../../../common/dataservice/angularDataService.service";
import {Injectable} from "@angular/core";
import {RiPartGroupQueryRequestDTO} from "../../../../common/dataservice/dto/riPartGroupQueryRequestDTO.model";
import {map} from "rxjs/operators";
import {
    RiPgrpToComCritRequestDTO
} from "../../../../common/dataservice/dto/riPgrpToComCritRequestDTO.model.ts.model";
import {RiPgrpToComCritDTO} from "../../../../common/dataservice/dto/riPgrpToComCritDTO.model";
import {TipGridColumn} from "../../../tipBasicComponents/grid/grid.types";
import {RiPartGrpToCritSaveOrUpdateRequestDTO} from "../../../../common/dataservice/dto/RiPartGrpToCritSaveOrUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class RiPartGroupToCommonCritService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getPartGroupToCommonCritListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn>  = [
            {
                "alignment": 'center',
                "dataField": 'critCode',
                "caption":   lang["COMMON_CRITERIA_CODE"],
                "cellTemplate": "critCodeViewTemplate",
                "editCellTemplate": "criteCodeEditTemplate",
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang["DESCRIPTION"],
                "cssClass":  'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'critCodeOrder',
                "caption":      lang["DISPLAY_ORDER"],
                "sortOrder":    'asc',
                "visible":      false,
                "allowEditing": true,
                "dataType":     'number'
            },
            {
                "alignment": 'center',
                "dataField": 'warehouse',
                "caption":   lang["WAREHOUSE"],
                "cellTemplate": "warehouseViewTemplate",
                "editCellTemplate": "warehouseEditTemplate",

            },
            {
                "alignment": 'center',
                "dataField": 'origBusinessUnit',
                "caption":   lang["ORIGINATING_BUSINESS_UNIT"],
                "cssClass":  'readonly',
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"],
                "cssClass":  'readonly',
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   lang["DATE_REVISED"],
                "dataType":  'date',
                "format":    'M/d/yyyy',
                "cssClass":  'readonly',
            },
            {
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

    // saveRIPartGroupToCommonCritData(request) {
    //     return this.dataService.riPartGrpToCommonCritSaveOrUpdate(request).then(result => result.data);
    // }
    //
    // getRIPartGroupToCommonCriteriaList(request) {
    //     return this.dataService.getRiPartGrpToCommonCritRelList(request).then(result => result.data);
    // }

}

