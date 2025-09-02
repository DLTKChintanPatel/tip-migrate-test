'use strict';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})  
export class RiskAssessmentLevelListService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'riskAssessmentLevelListGrid1',
                "alignment": 'center',
                "dataField": 'riskAssessmentLevel',
                "caption":   lang["RISK_ASSESSMENT_LEVEL"]
            },
            {
				"id":	'riskAssessmentLevelListGrid2',
                "alignment": 'center',
                "dataField": 'riskAssessmentDescription',
                "caption":   lang["DESCRIPTION"]
            },
            {
				"id":	'riskAssessmentLevelListGrid3',
                "alignment": 'center',
                "dataField": 'displayOrder',
                "caption":   lang["DISPLAY_ORDER"]
            },
            {
				"id":	'riskAssessmentLevelListGrid4',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
				"id":	'riskAssessmentLevelListGrid5',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang["REVISED_BY"]
            },
            {
				"id":	'riskAssessmentLevelListGrid6',
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang["DATE_REVISED"]
            }
        ];
        return columns;
    }
}