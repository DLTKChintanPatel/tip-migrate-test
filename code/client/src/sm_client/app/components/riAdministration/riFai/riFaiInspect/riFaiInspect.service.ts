import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { RiFaiSaveUpdateDTO } from 'src/sm_client/app/common/dataservice/dto/riFaiSaveUpdateDTO.model';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root'
})
export class RiFaiInspectService {
    constructor (private angularDataService: AngularDataService ) {}

    getMemoText ( request: MemoRequestDTO ) {
        return this.angularDataService.getMemo( request ).pipe(map(result => result.body));
    }

    riFaiSaveUpdate( params: RiFaiSaveUpdateDTO ) {
        return this.angularDataService.riFaiSaveUpdate( params ).pipe(map(result => result.body));
    }

    getCurrentDBTime() {
        return this.angularDataService.getCurrentDBTime();
    }

    getFaiTraceListColumns ( lang: Map<string, string> ): TipGridColumn[] {
        return [
            {
                "alignment": "center",
                "dataField": 'serialNum',
                "caption":   lang['SERIAL_NUMBER']
            },
            {
                "alignment": "center",
                "dataField": 'qtySn',
                "caption":   lang['QUANTITY']
            },
            {
                "alignment": "center",
                "dataField": 'dateCode',
                "caption":   lang['DATE_CODE']
            },
            {
                "alignment": "center",
                "dataField": 'heatCode',
                "caption":   lang['HEAT_CODE']
            },
            {
                "alignment": "center",
                "dataField": 'lotCode',
                "caption":   lang['LOT_CODE']
            },
            {
                "alignment": "center",
                "dataField": 'traceCode',
                "caption":   lang['TRACE_CODE']
            },
            {
                "alignment": "center",
                "dataField": 'storedUid',
                "caption":   lang['STORED_UID']
            },
            {
                "alignment": "center",
                "dataField": 'concatenatedUid',
                "caption":   lang['CONCATENATED_UID'],
            },
        ];
    }

}

