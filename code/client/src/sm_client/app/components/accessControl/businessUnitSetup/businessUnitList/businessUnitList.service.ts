import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { TipTreeListColumn } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types";

@Injectable({
    providedIn: 'root'
})
export class BusinessUnitListService {
    constructor(private angularDataService: AngularDataService) {};

    getBusinessUnitListColumns(lang) {
        let columns: TipTreeListColumn[] = [
            {
                id:        'businessUnit',
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT,
                allowReordering: false
            },
            {
                id:        'parentBu',
                alignment: 'center',
                dataField: 'parentBu',
                caption: lang.PARENT_BUSINESS_UNIT
            },
            {
                id:        'businessUnitRev',
                alignment: 'center',
                dataField: 'businessUnitRev',
                caption: lang.REVISION,
                cellTemplate: 'downloadModuleTypeSettingsTemplate'
            },
            {
                id:        'businessUnitDesc',
                alignment: 'center',
                dataField: 'businessUnitDesc',
                caption: lang.DESCRIPTION
            },
            {
                id:        'administrator',
                alignment: 'center',
                dataField: 'administrator',
                caption: lang.ADMINISTRATOR
            },
            {
                id:        'revisedBy',
                alignment: 'center',
                dataField: 'revisedBy',
                caption: lang.REVISED_BY
            },
            {
                id:        'dateRevised',
                alignment: 'center',
                dataField: 'dateRevised',
                caption: lang.DATE_REVISED,
                dataType: 'date'
            },
            {
                id:        'buIsMasterBu',
                alignment: 'center',
                dataField: 'buIsMasterBu',
                caption: lang.MASTER_BUSINESS_UNIT,
                dataType: 'boolean',
                "calculateCellValue": function ( data ) {
                     let cellvalue = ( data.buIsMasterBu == 'T' || data.buIsMasterBu == true ) ? true : false;
                     return cellvalue;
                 },
            },
        ];
        return columns;
    }

    getAllBusinessUnitList(){
        return this.angularDataService.getAllBusinessUnitList().pipe(
            map(response => response.body)
        );
    }

}