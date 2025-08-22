'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { PartGroupToCommonCriteriaRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partGroupToCommonCriteriaRequestDTO.model';
import { PartGroupToCommonCriteriaListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partGroupToCommonCriteriaListRequestDTO.model';
import { AngularDataService } from './src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from './src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class PartGroupToCommonCriteriaService{
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getPartGroupToCommonCriteriaList ( params : PartGroupToCommonCriteriaRequestDTO) {
        return this.angularDataService.getPartGroupToCommonCriteriaList( params ).pipe(map(response => response.body ));
    }

    getPartGroupToCommonCriteria ( params : PartGroupToCommonCriteriaRequestDTO) {
        return this.angularDataService.getPartGroupToCommonCriteria( params ).pipe(map(response => response.body ));
    }

    saveOrUpdatePartGroupToCommonCriteria ( params : PartGroupToCommonCriteriaRequestDTO) {
        return this.angularDataService.saveOrUpdatePartGroupToCommonCriteria( params ).pipe(map(response => response.body ));
    }

    saveMultiplePartGroupToCommonCriteria  ( params : PartGroupToCommonCriteriaListRequestDTO) {
        return this.angularDataService.saveMultiplePartGroupToCommonCriteria( params ).pipe(map(response => response.body ));
    }

    deletePartGroupToCommonCriteria ( params : PartGroupToCommonCriteriaRequestDTO) {
        return this.angularDataService.deletePartGroupToCommonCriteria( params ).pipe(map(response => response.body ));
    }

    getCriteriaGridColumns ( lang ) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'partGroupToCommonCriteriaGrid1',
                "alignment": 'center',
                "dataField": 'criteriaCode',
                // "allowEditing": false,
                "caption":   lang["COMMON_CRITERIA_CODE"],
                "cellTemplate": "commCritViewTemplate",
                "editCellTemplate": "commCritEditTemplate",
                // "cellTemplate": (container, options) => {
                //     container.addClass('uppercase');
                //     container[0].innerText = options.data.criteriaCode ? options.data.criteriaCode.toUpperCase() : options.data.criteriaCode;
                // },
            },
            {
				"id":	'partGroupToCommonCriteriaGrid2',
                "alignment":    'center',
                "dataField":    'description',
                "caption":      lang["DESCRIPTION"],
                "cssClass":     'readonly',
                "allowEditing": false
            },
            {
				"id":	'partGroupToCommonCriteriaGrid3',
                "alignment": 'center',
                "dataField": 'critCodeOrder',
                "caption":   lang["DISPLAY_ORDER"]
            },
            {
				"id":	'partGroupToCommonCriteriaGrid4',
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"],
                "cellTemplate": "operationCodeViewTemplate",
                "editCellTemplate": "operationCodeEditTemplate",
            },
            {
				"id":	'partGroupToCommonCriteriaGrid5',
                "alignment":    'center',
                "dataField":    'warehouse',
                "allowEditing": true,
                "caption":      lang["WAREHOUSE"],
                "cellTemplate": "warehouseViewTemplate",
                "editCellTemplate": "warehouseEditTemplate",
            },
            {
				"id":	'partGroupToCommonCriteriaGrid6',
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang["REVISED_BY"],
                "cssClass":     'readonly',
                "allowEditing": false
            },
            {
				"id":	'partGroupToCommonCriteriaGrid7',
                "alignment":    'center',
                "dataField":    'dateRevised',
                "dataType":     'date',
                "caption":      lang["DATE_REVISED"],
                "cssClass":     'readonly',
                "allowEditing": false
            },
            {
				"id":	'partGroupToCommonCriteriaGrid8',
                "alignment":    'center',
                "dataField":    'originatingBusinessUnit',
                "caption":      lang["ORIGINATING_BUSINESS_UNIT"],
                "cssClass":     'readonly',
                "allowEditing": false
            },
            {
				"id":	'partGroupToCommonCriteriaGrid9',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang["BUSINESS_UNIT"],
                "cssClass":     'readonly',
                "allowEditing": false
            },
        ];
        return columns;
    }
}