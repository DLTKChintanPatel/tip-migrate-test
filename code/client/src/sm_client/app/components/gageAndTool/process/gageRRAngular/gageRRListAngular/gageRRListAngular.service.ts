import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})

export class GageRRListAngularService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>) {
        let self = this;
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "caption":   lang['CUSTOMER']
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER'],
            },
            {
                "alignment": 'center',
                "dataField": 'characteristics',
                "caption":   lang['CHARACTERISTICS']
            },
            {
                "alignment": 'center',
                "dataField": 'nominal',
                "caption":   lang['NOMINAL']
            },
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang['ASSET_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'toolFamily',
                "caption":   lang['TOOL_FAMILY']
            },
            {
                "alignment": 'center',
                "dataField": 'tolerancePlus',
                "caption":   lang['TOL_PLUS']
            },
            {
                "alignment": 'center',
                "dataField": 'toleranceMinus',
                "caption":   lang['TOL_MINUS']
            },
            {
                "alignment":          'center',
                "dataField":          'dateModified',
                "caption":            lang['DATE'],
                "calculateCellValue": data => self.angularDataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['PERFORMED_BY']
            }
        ];
        return columns;
    }
}