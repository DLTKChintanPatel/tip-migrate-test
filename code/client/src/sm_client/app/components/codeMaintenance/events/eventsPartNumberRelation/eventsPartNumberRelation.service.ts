import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {
    GetEventPartNumberRelListRequestDTO
} from "src/sm_client/app/common/dataservice/dto/getEventPartNumberRelListRequestDTO.model";
import {GetIntervalControlRequestDTO} from "src/sm_client/app/common/dataservice/dto/getIntervalControlRequestDTO.model";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {
    SaveUpdateEventPartNumberRelRequestDTO
} from "src/sm_client/app/common/dataservice/dto/saveUpdateEventPartNumberRelRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class EventsPartNumberRelationService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getEventPartNumberRelList(params: GetEventPartNumberRelListRequestDTO) {
        return this.angularDataService.getEventPartNumberRelList(params).pipe(
            map(response => response.body)
        );
    }
    getIntervalControl(params: GetIntervalControlRequestDTO) {
        return this.angularDataService.getIntervalControl(params).pipe(
            map(response => response.body)
        );
    }
    saveUpdateEventPartNumberRel(params: SaveUpdateEventPartNumberRelRequestDTO) {
        return this.angularDataService.saveUpdateEventPartNumberRel(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>) : Array<TipGridColumn> {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'eventsPartNumberRelationGrid1',
                "alignment": 'center',
                "dataField": 'partNumber',
                "dataType":  'string',
                "caption":   lang['PART_NUMBER']
            },
            {
				"id":	'eventsPartNumberRelationGrid2',
                "alignment": 'center',
                "dataField": 'partDesc',
                "dataType":  'string',
                "caption":   lang['DESCRIPTION']
            },
            {
				"id":	'eventsPartNumberRelationGrid3',
                "alignment":          'center',
                "dataField":          'controlTypeUse',
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    return (data.controlTypeUse == 'T' || data.controlTypeUse == true);
                },
                "caption": lang['CONTROL_TYPE_USE']
            },
            {
                "alignment":          'center',
                "dataField":          'controlTypeHours',
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    return (data.controlTypeHours == 'T' || data.controlTypeHours == true);
                },
                "caption": lang['CONTROL_TYPE_HOURS']
            },
            {
                "alignment":          'center',
                "dataField":          'lifeLimitUse',
                "caption":            lang['LIFE_LIMIT_USE'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    return (data.controlTypeUse == 'T' || data.controlTypeUse == true) && (data.lifeLimitUse == 'T' || data.lifeLimitUse == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'lifeLimitHours',
                "caption":            lang['LIFE_LIMIT_HOURS'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    return (data.controlTypeHours == 'T' || data.controlTypeHours == true) && (data.lifeLimitHours == 'T' || data.lifeLimitHours == true);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "dataType":  'string',
                "caption":   lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang['DATE_REVISED']
            },
        ];
        return columns;
    }

}
