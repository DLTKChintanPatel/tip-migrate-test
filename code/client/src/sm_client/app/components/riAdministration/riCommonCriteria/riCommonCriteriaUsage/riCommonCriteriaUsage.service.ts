import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CriteriaBaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/criteriaBaseRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})
export class RiCommonCriteriaUsageService {
    constructor (private angularDataService: AngularDataService ) {}

    getRiCommonCriteriaUsageList(request: CriteriaBaseRequestDTO){
        return this.angularDataService.getRiCommonCriteriaUsageList(request).pipe(map(response => response.body));
    }

    getCommodityCritUsageListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] =  [
            {            
                alignment: 'center',
                dataField: 'critCode',
                caption: lang['CRITERIA_CODE']
            },
            {            
                alignment: 'center',
                dataField: 'appliesToCertified',
                caption: lang['CERTIFIED']
            },
            {
                alignment: 'center',
                dataField: 'critBusinessUnit',
                caption: lang['BUSINESS_UNIT']
            }, 
            {    
                alignment: 'center',
                dataField: 'commodityCode',
                caption: lang['COMMODITY_CODE']
            }, 
            {
                alignment: 'center',
                dataField: 'description',
                caption: lang['DESCRIPTION']
            }, 
            {
                alignment: 'center',
                dataField: 'displayOrder',
                caption: lang['DISPLAY_ORDER']
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang['ORIGINATING_BUSINESS_UNIT']
            }, 
            {
                alignment: 'center',
                dataField: 'warehouse',
                caption: lang['WAREHOUSE']
            }
        ];

        return columns
    }

    getPartGroupCritUsageListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] =  [
            {            
                alignment: 'center',
                dataField: 'critCode',
                caption: lang['CRITERIA_CODE']
            },
            {            
                alignment: 'center',
                dataField: 'appliesToCertified',
                caption: lang['CERTIFIED']
            },
            {
                alignment: 'center',
                dataField: 'critBusinessUnit',
                caption: lang['BUSINESS_UNIT']
            }, 
            {    
                alignment: 'center',
                dataField: 'partGroup',
                caption: lang['PART_GROUP']
            }, 
            {
                alignment: 'center',
                dataField: 'description',
                caption: lang['DESCRIPTION']
            }, 
            {
                alignment: 'center',
                dataField: 'displayOrder',
                caption: lang['DISPLAY_ORDER']
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang['ORIGINATING_BUSINESS_UNIT']
            }, 
            {
                alignment: 'center',
                dataField: 'warehouse',
                caption: lang['WAREHOUSE']
            }
        ];

        return columns
    }

    getClauseCodeCritUsageListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] =  [
            {            
                alignment: 'center',
                dataField: 'critCode',
                caption: lang['CRITERIA_CODE']
            },
            {            
                alignment: 'center',
                dataField: 'appliesToCertified',
                caption: lang['CERTIFIED']
            },
            {
                alignment: 'center',
                dataField: 'critBusinessUnit',
                caption: lang['BUSINESS_UNIT']
            }, 
            {    
                alignment: 'center',
                dataField: 'clauseId',
                caption: lang['CLAUSE_ID']
            }, 
            {
                alignment: 'center',
                dataField: 'description',
                caption: lang['DESCRIPTION']
            }, 
            {
                alignment: 'center',
                dataField: 'displayOrder',
                caption: lang['DISPLAY_ORDER']
            }, 
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang['ORIGINATING_BUSINESS_UNIT']
            }, 
            {
                alignment: 'center',
                dataField: 'warehouse',
                caption: lang['WAREHOUSE']
            }
        ];

        return columns
    }
}
