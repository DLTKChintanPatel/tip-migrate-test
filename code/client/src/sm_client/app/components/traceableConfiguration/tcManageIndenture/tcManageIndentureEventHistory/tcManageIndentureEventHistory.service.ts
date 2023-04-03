'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "../../../../common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {TipGridColumn} from "../../../tipBasicComponents/grid/grid.types";
import {EventAuditAtRevisionRequestDTO} from "../../../../common/dataservice/dto/eventAuditAtRevisionRequestDTO.model";
import {EventListRequestDTO} from "../../../../common/dataservice/dto/eventListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class TcManageIndentureEventHistoryService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getEventAuditAtRevision(params: EventAuditAtRevisionRequestDTO) {
        return this.angularDataService.getEventAuditAtRevision(params)
            .pipe(map(response => response.body));
    }

    getEventList(params: EventListRequestDTO) {
        return this.angularDataService.getEventList(params)
            .pipe(map(response => response.body));
    }

    getEventTypeListGridColumns(lang : Map<string, string>) : Array<TipGridColumn> {
        return [
            {
                "alignment": 'center',
                "dataField": 'eventType',
                "dataType":  'string',
                "caption":   lang['EVENT_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "dataType":  'string',
                "caption":   lang['DESCRIPTION']
            },
        ];
    }
}
