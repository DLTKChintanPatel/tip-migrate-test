import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class GageRRListService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>) {
        let self = this;
        let columns: Array<TipGridColumn> = [
            {
				"id":	'gageRRListGrid1',
                "alignment": 'center',
                "dataField": 'customerName',
                "caption":   lang['CUSTOMER']
            },
            {
				"id":	'gageRRListGrid2',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER'],
            },
            {
				"id":	'gageRRListGrid3',
                "alignment": 'center',
                "dataField": 'characteristics',
                "caption":   lang['CHARACTERISTICS']
            },
            {
				"id":	'gageRRListGrid4',
                "alignment": 'center',
                "dataField": 'nominal',
                "caption":   lang['NOMINAL']
            },
            {
				"id":	'gageRRListGrid5',
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang['ASSET_NUMBER']
            },
            {
				"id":	'gageRRListGrid6',
                "alignment": 'center',
                "dataField": 'toolFamily',
                "caption":   lang['TOOL_FAMILY']
            },
            {
				"id":	'gageRRListGrid7',
                "alignment": 'center',
                "dataField": 'tolerancePlus',
                "caption":   lang['TOL_PLUS']
            },
            {
				"id":	'gageRRListGrid8',
                "alignment": 'center',
                "dataField": 'toleranceMinus',
                "caption":   lang['TOL_MINUS']
            },
            {
				"id":	'gageRRListGrid9',
                "alignment":          'center',
                "dataField":          'dateModified',
                "caption":            lang['DATE'],
                "calculateCellValue": data => self.angularDataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {
				"id":	'gageRRListGrid10',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['PERFORMED_BY']
            }
        ];
        return columns;
    }
}