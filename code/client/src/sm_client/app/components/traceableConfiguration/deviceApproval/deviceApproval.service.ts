// LINT_TAG F6B0A94F401EF4EF84A24F4B758AC91E5F6CAA4CE1F575DD0A71AEA24CC13A33
'use strict';
import { Injectable } from '@angular/core';
import $log from 'hlog';
import { map } from 'rxjs/internal/operators/map';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ApproveDeviceApprovalRequestDTO } from 'src/sm_client/app/common/dataservice/dto/approveDeviceApprovalRequestDTO.model';
import { DeviceApprovalRequestDTO } from 'src/sm_client/app/common/dataservice/dto/deviceApprovalRequestDTO.model';
import { TcGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcGetRequestDTO.model';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';
@Injectable({
    providedIn: 'root' 
})
export class DeviceApprovalService {
    constructor(public angularDataService: AngularDataService) {
       
    }

   

    getCheckDeviceApproval(qryParms: DeviceApprovalRequestDTO) {
        $log.info('getCheckDeviceApproval()', qryParms);
       
       return this.angularDataService.getCheckDeviceApproval(qryParms).pipe(map(response => response.body));                   
    }

    getapproveDeviceApproval(qryParms: ApproveDeviceApprovalRequestDTO) {
        $log.info('getapproveDeviceApproval()', qryParms);
       
       return this.angularDataService.getapproveDeviceApproval(qryParms).pipe(map(response => response.body));                
    }

    getSnSetup() {
       
        return this.angularDataService.getSnSetup().pipe(map(response => response.body));                  
    }

    getSnUpperLevelHistory(params: TcGetRequestDTO) {
  
        return this.angularDataService.getSnUpperLevelHistory(params).pipe(map(response => response.body));                   
    }

    getDeviceApprHistGridColumns(lang: Map<string, string> ) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'deviceApprovalGrid1',
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType" : 'date',
                "caption":   lang['DATE_MODIFIED']
            },
            {
				"id":	'deviceApprovalGrid2',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
				"id":	'deviceApprovalGrid3',
                "alignment": 'center',
                "dataField": 'isConfigComplete',
                "caption":   lang['CONFIGURATION_COMPLETE'],
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.isConfigComplete == 'T' || data.isConfigComplete == true)? true: false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'deviceApproved',
                "caption":   lang['DEVICE_APPROVED'],
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.deviceApproved == 'T' || data.deviceApproved == true)? true: false;
                    return cellvalue;
                },
            }
        ];
        return columns;
    }
}

