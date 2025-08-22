'use strict';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from "rxjs/operators";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { EventAuditAtRevisionRequestDTO } from "src/sm_client/app/common/dataservice/dto/eventAuditAtRevisionRequestDTO.model";
import { EventListRequestDTO } from "src/sm_client/app/common/dataservice/dto/eventListRequestDTO.model";
import { Observable } from "rxjs";
import { EventAuditAtRevisionResponseDTO } from "src/sm_client/app/common/dataservice/dto/eventAuditAtRevisionResponseDTO.model";
import { EventListResponseDTO } from "src/sm_client/app/common/dataservice/dto/eventListResponseDTO.model";

@Injectable({
    providedIn: 'root',
})
export class TcManageIndentureEventHistoryService {

    constructor(public angularDataService: AngularDataService) {}

    getEventAuditAtRevision(params: EventAuditAtRevisionRequestDTO): Observable<EventAuditAtRevisionResponseDTO> {
        return this.angularDataService.getEventAuditAtRevision(params)
            .pipe(map(response => response.body));
    }

    getEventList(params: EventListRequestDTO): Observable<EventListResponseDTO> {
        return this.angularDataService.getEventList(params)
            .pipe(map(response => response.body));
    }

    getEventTypeListGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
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
