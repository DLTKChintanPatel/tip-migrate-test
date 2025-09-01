'use strict';
import { Injectable } from '@angular/core';
import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { OpCriteriaReqToolListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/opCriteriaReqToolListRequestDTO.model';
import { OpenWOWaitingOperationRoutingRecordAndRouteCodeTemplateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/openWOWaitingOperationRoutingRecordAndRouteCodeTemplateRequestDTO.model';
import { OpenWOWithWaitingOperationRoutingRecordsUpdateDTO } from 'src/sm_client/app/common/dataservice/dto/openWOWithWaitingOperationRoutingRecordsUpdateDTO.model';
import { RouteCodeTemplateListUpdateDTO } from 'src/sm_client/app/common/dataservice/dto/routeCodeTemplateListUpdateDTO.model';
import { SaveOperationCodeDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveOperationCodeDataRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class OperationCodeDetailsService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateOperationCodeData(params : SaveOperationCodeDataRequestDTO) {
        return this.angularDataService.saveOrUpdateOperationCodeData(params).pipe(map(response => response.body ));
    }

    getRouteCodeRemplateAndOpenWOWaitingOperationRouting(params : OpenWOWaitingOperationRoutingRecordAndRouteCodeTemplateRequestDTO) {
        return this.angularDataService.getRouteCodeRemplateAndOpenWOWaitingOperationRouting(params).pipe(map(response => response.body ));
    }

    updateRouteCodeTemplateList(params : RouteCodeTemplateListUpdateDTO) {
        return this.angularDataService.updateRouteCodeTemplateList(params).pipe(map(response => response.body ));
    }

    updateOpenWOWithOperationRoutingRecords(params : OpenWOWithWaitingOperationRoutingRecordsUpdateDTO) {
        return this.angularDataService.updateOpenWOWithOperationRoutingRecords(params).pipe(map(response => response.body ));
    }

    getrequiredToolsGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'operationCodeDetailsGrid1',
                "alignment": 'center',
                "dataField": 'assetName',
                "caption":   lang["ASSET_NUMBER_ASSET_FAMILY"],
                "allowEditing": true,
                "cellTemplate": 'assetNameViewTemplate',
                "editCellTemplate": 'assetNameEditTemplate' 
            },
            {
				"id":	'operationCodeDetailsGrid2',
                "alignment":    'center',
                "dataField":    'assetType',
                "allowEditing": false,
                "caption":      lang["ASSET_TYPE"]
            } ];
        return columns;
    }

    getOpRequiredToolsGridList(params : OpCriteriaReqToolListRequestDTO) {
        return this.angularDataService.getOpCriteriaReqToolList(params).pipe(map(response => response.body ));
    }
   
}

