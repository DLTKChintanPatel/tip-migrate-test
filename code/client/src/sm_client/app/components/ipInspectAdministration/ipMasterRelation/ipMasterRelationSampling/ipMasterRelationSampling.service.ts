// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { FindPartNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findPartNumberRequestDTO.model';
import { IpSampLevelQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipSampLevelQueryRequestDTO.model';
import { IpSampLevelSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipSampLevelSaveUpdateRequestDTO.model';
import { OperationCodeQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/operationCodeQueryRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
  
export class IpMasterRelationSamplingService {

    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getIpSampleLevelListForIpMaster(params: IpSampLevelQueryRequestDTO) {
        return this.angularDataService.getIpSampleLevelListForIpMaster(params).pipe(
          map(response => response.body)
        );
    }

    getAutoLevelsList() {
        return this.angularDataService.getAutoLevelsList().pipe(
          map(response => response.body)
        );
    }

    saveUpdateIpSampleLevelList(params: IpSampLevelSaveUpdateRequestDTO) {
        return this.angularDataService.saveUpdateIpSampleLevelList(params).pipe(
          map(response => response.body)
        );
    }

    getIpSampleLevelHistoryList(params: IpSampLevelQueryRequestDTO) {
        return this.angularDataService.getIpSampleLevelHistoryList(params).pipe(
          map(response => response.body)
        );
    }

    getPartNumberList(params: FindPartNumberRequestDTO) {
        return this.angularDataService.getPartNumberList(params);
    }

    getOperationCodeQueryResult(params: OperationCodeQueryRequestDTO) {
        return this.angularDataService.getOperationCodeQueryResult(params).pipe(
          map(response => response.body)
        );
    }

    getIpSetup() {
        return this.angularDataService.getIpSetup().pipe(
          map(response => response.body)
        );
    }

    getIPPwAdmin() {
        return this.angularDataService.getIPPwAdmin().pipe(
          map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>, self: any) {
        // Add grid columns here
        let columns : Array<TipGridColumn> = [
            {
				"id":	'ipMasterRelationSamplingGrid1',
                "alignment": 'center',
                "dataField": 'planCode',
                "caption":   lang["SAMPLE_METHOD"],
                "lookup" : {
                            "dataSource": [
                                { "key": 'AUTO', "value": 'AUTO' },
                                { "key": 'Z14', "value": 'Z14' },
                                { "key": '1916', "value": '1916' } ],
                            "valueExpr":   'key',
                            "displayExpr": 'value'
                        }
            },
            {
				"id":	'ipMasterRelationSamplingGrid2',
                "alignment":    'center',
                "dataField":    'useAsSamp',
                "caption":      lang["RECORD_USED_IN_SAMPLING"],
                "allowEditing": true,
                "lookup" : {
                                "dataSource": [
                                    { "key": 'T', "value": 'T' },
                                    { "key": 'F', "value": 'F' } ],
                                "valueExpr":   'key',
                                "displayExpr": 'value'
                            }
            },
            {
				"id":	'ipMasterRelationSamplingGrid3',
                "alignment":    'center',
                "dataField":    'currLevel',
                "caption":      lang["CURRENT_LEVEL"],
                "allowEditing": true,
                "lookup" : {
                                "dataSource": function (options) {
                                    var dataSourceConfiguration = {
                                        "store": self.gAutoLevelList
                                    };
                                    return dataSourceConfiguration;
                                },
                                "valueExpr":   'autoLevel',
                                "displayExpr": 'autoLevel'
                            }

            },
            {
                "alignment":    'center',
                "dataField":    'changeDirection',
                "caption":      lang["CHANGE_DIRECTION"],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'prevLevel',
                "caption":      lang["PREVISOUS_LEVEL"],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'changeId',
                "caption":      lang["REVISED_BY"],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'changeDate',
                "caption":      lang["DATE_REVISED"],
                "dataType":     "date",
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'changeReason',
                "caption":      lang["REASON_CHANGED"],
                "allowEditing": true

            },
            {
                "alignment":    'center',
                "dataField":    'currLvlRev',
                "caption":      lang["CURRENT_LEVEL_REVISION"],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'discontinue',
                "caption":      lang["DISCONTINUE"],
                "allowEditing": true,
                "lookup" : {
                                "dataSource": [
                                    { "key": 'T', "value": 'T' },
                                    { "key": 'F', "value": 'F' } ],
                                "valueExpr":   'key',
                                "displayExpr": 'value'
                            }

            }
        ]
        return columns;
    }
}

