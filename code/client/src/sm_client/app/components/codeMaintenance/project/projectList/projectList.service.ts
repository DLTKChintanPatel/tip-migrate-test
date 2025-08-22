import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { dateToFrmtDateDetailed } from '../../../../utils/dateUtils';

@Injectable({
    providedIn: 'root',
  })
  export class ProjectListService {
 
    constructor() {
    }
  
    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'projectListGrid1',
                alignment: 'center',
                dataField: 'project',
                caption: lang["PROJECT"]
            },
            {
				"id":	'projectListGrid2',
                alignment: 'center',
                dataField: 'projectDesc',
                caption: lang["PROJECT_DESCRIPTION"]
            },
            {
				"id":	'projectListGrid3',
                alignment: 'center',
                dataField: 'contract',
                caption: lang["CONTRACT"]
            },
            {
				"id":	'projectListGrid4',
                alignment: 'center',
                dataField: 'priorityRating',
                caption: lang["PRIORITY_RATING"]
            },
            {
				"id":	'projectListGrid5',
                alignment: 'center',
                dataField: 'contractType',
                caption: lang["CONTRACT_TYPE"]
            },
            {
				"id":	'projectListGrid6',
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang["BUSINESS_UNIT"]
            },
            {
				"id":	'projectListGrid7',
                alignment: 'center',
                dataField: 'useProjMrbAppr',
                caption: lang["USE_PROJECT_TO_NCR_OR_PLAN_RELATION_FOR_APPROVING_THIS_PROJECT"],
                calculateCellValue: (data) => {
                    if(data.useProjMrbAppr == 'T' || data.useProjMrbAppr == 'F') return data.useProjMrbAppr;
                    return data.useProjMrbAppr ? 'T' : 'F';
                }
            },
            {
                alignment: 'center',
                dataField: 'appliesToFracas',
                caption: lang["APPLIES_TO_FRACAS"],
                calculateCellValue: (data) => {
                    if(data.appliesToFracas == 'T' || data.appliesToFracas == 'F') return data.appliesToFracas;
                    return data.appliesToFracas ? 'T' : 'F';
                }
            },
            {
                alignment: 'center',
                dataField: 'hostOrganization',
                caption: lang["HOST_ORGANIZATION"]
            },
            {
                alignment: 'center',
                dataField: 'hostLastImportDate',
                caption: lang["HOST_LAST_IMPORT_DATE"],
                calculateCellValue: (data) => {
                    let cellValue = (data) ? dateToFrmtDateDetailed(data.hostLastImportDate) : '';
                    return cellValue;
                },
            },
            {
                alignment: 'center',
                dataField: 'hostMrpType',
                caption: lang["HOST_MRP_TYPE"]
            },
        ];
        return columns;
    }
}
