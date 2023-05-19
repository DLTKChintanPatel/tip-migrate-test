import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GetTraceStatusInternCustSnRelHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getTraceStatusInternCustSnRelHistRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { TraceElementStatusQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/traceElementStatusQueryRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class SerialNumAssignmentsFormViewService {
    
    constructor(private angularDataService: AngularDataService) {
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemoText(params).pipe(map(response => response.body ));
    }

    getGSerialAssignHistList(params: GetTraceStatusInternCustSnRelHistRequestDTO) {
        return this.angularDataService.getGSerialAssignHistList(params).pipe(map(response => response.body ));
    }

    getTraceElementStatusQueryResult(params: TraceElementStatusQueryRequestDTO) {
        return this.angularDataService.getTraceElementStatusQueryResult(params).pipe(map(response => response.body ));
    }

    getHistoryListGridColumns(lang: Map<string, string>): TipGridColumn[]{
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'operator',
                caption: lang["OPERATOR"]
            },
            {
                alignment: 'center',
                dataField: 'operatorName',
                caption: lang["OPERATOR_NAME"]
            },
            {
                alignment: 'center',
                dataField: 'revision',
                caption: lang["REVISION"],
            },
            {
                alignment: 'center',
                dataField: 'serialnum',
                caption: lang["INTERNAL_SERIAL_NUMBER"],
            },
            {            
                alignment: 'center',
                dataField: 'assignRevision',
                caption: lang["ASSIGN_REVISION"]
            },
            {            
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang["PART_NUMBER"]
            },
            {            
                alignment: 'center',
                dataField: 'modelNumber',
                caption: lang["MODEL_NUMBER"]
            },
            {            
                alignment: 'center',
                dataField: 'workOrder',
                caption: lang["WORK_ORDER"]
            },
            {            
                alignment: 'center',
                dataField: 'custSerialNumber',
                caption: lang["CUSTOMER_SERIAL_NUMBER"]
            },
            {            
                alignment: 'center',
                dataField: 'assetId',
                caption: lang["ASSET_ID"]
            },
            {            
                alignment: 'center',
                dataField: 'salesOrderNum',
                caption: lang["SALES_ORDER_NUMBER"]
            },
            {            
                alignment: 'center',
                dataField: 'assetNumber',
                caption: lang["ASSET_NUMBER"]
            },
            {            
                alignment: 'center',
                dataField: 'project',
                caption: lang["PROJECT"]
            },
            {            
                alignment: 'center',
                dataField: 'contract',
                caption: lang["CONTRACT"]
            },
             {            
                alignment: 'center',
                dataField: 'contractLine',
                caption: lang["CONTRACT_LINE"]
            },
            {            
                alignment: 'center',
                dataField: 'customerNumber',
                caption: lang["CUSTOMER_NUMBER"]
            },
            {            
                alignment: 'center',
                dataField: 'lastOperation',
                caption: lang["LAST_OPERATION"]
            },
            {            
                alignment: 'center',
                dataField: 'locateCode',
                caption: lang["LOCATION_CODE"]
            }
        ];
            
        return columns;
    }
}
