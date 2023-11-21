'use strict';
import { Injectable } from '@angular/core';
import $log from 'hlog';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { TcFilterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcFilterRequestDTO.model';
import { TraceableConfigurationUpdateLowerLevelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/traceableConfigurationUpdateLowerLevelRequestDTO.model';
import { TraceableIndenturedViewRequestDTO } from 'src/sm_client/app/common/dataservice/dto/traceableIndenturedViewRequestDTO.model';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';
@Injectable({
    providedIn: 'root' 
})
export class MassEntryDataService {
    constructor(public angularDataService: AngularDataService) {
       
    }

    filterTraceableConfiguration ( params: TcFilterRequestDTO ) {
       
        return this.angularDataService.filterTraceableConfiguration(params).pipe(map(response => response.body));  
    }

    getPartData ( params: ItemMasterRequestDTO ) {
       
        return this.angularDataService.getItemMaster(params).pipe(map(response => response.body));  
    }

    updateTcLowerLevel ( params: TraceableConfigurationUpdateLowerLevelRequestDTO ) {
      
       return this.angularDataService.updateTcLowerLevel(params).pipe(map(response => response.body));  
    }

    getTcManageIndentureList ( request: TraceableIndenturedViewRequestDTO ) {
      
       return this.angularDataService.getTcManageIndentureList(request).pipe(map(response => response.body));  
    }

    getLowerLevelGridColumns ( lang: Map<string, string> , userCanEdit, domain ) {
        $log.info( "getLowerLevelGridColumns: ", userCanEdit );
        let columns: Array<TipGridColumn> = [
            {
				"id":	'tcMassDataEntryGrid1',
                "alignment":    'center',
                "dataField":    'ulSerialNumber',
                "allowEditing": false,
                "caption":     lang['UPPER_LEVEL_SERIAL_NUMBER']
            },
            {
				"id":	'tcMassDataEntryGrid2',
                "alignment":    'center',
                "dataField":    'llPartNumber',
                "allowEditing": userCanEdit && domain.snPwadmin.allowLowerConfigInsert == 'T',
                "caption":     lang['LOWER_LEVEL_PART_NUMBER']
            },
            {
				"id":	'tcMassDataEntryGrid3',
                "alignment":    'center',
                "dataField":    'llSerialNumber',
                "allowEditing": userCanEdit,
                "caption":     lang['LOWER_LEVEL_SERIAL_NUMBER'],
                "lookup": {
                    dataSource: null,
                    allowClearing: true
                }
            },
            {
				"id":	'tcMassDataEntryGrid4',
                "alignment":    'center',
                "dataField":    'llRefDesignator',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "caption":     lang['REFERENCE_DESIGNATOR']
            },
            {
				"id":	'tcMassDataEntryGrid5',
                "alignment":    'center',
                "dataField":    'llQuantity',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "caption":     lang['QUANTITY']
            },
            {
				"id":	'tcMassDataEntryGrid6',
                "alignment":    'center',
                "dataField":    'llDesignRevision',
                "allowEditing": userCanEdit && domain.snPwadmin.allowEditDesignRev == 'T',
                "caption":     lang['LOWER_LEVEL_DESIGN_REVISION']
            },
            {
				"id":	'tcMassDataEntryGrid7',
                "alignment":    'center',
                "dataField":    'llPartRevision',
                "allowEditing": userCanEdit,
                "caption":     lang['LOWER_LEVEL_BUILD_REVISION']
            },
            {
				"id":	'tcMassDataEntryGrid8',
                "alignment":    'center',
                "dataField":    'allowRevDifference',
                "allowEditing": userCanEdit && domain.snPwadmin.allowEditRevDiffInConfig == 'T',
                "caption":     lang['ALLOW_REVISION_DIFFERENCE'],
                "visible":      domain.snSetup.activateRevDeffCheck == 'T'
            },
            {
				"id":	'tcMassDataEntryGrid9',
                "alignment":    'center',
                "dataField":    'lotCode',
                "allowEditing": userCanEdit,
                "caption":     lang['LOWER_LEVEL_LOT_CODE'],
                "lookup": {
                    dataSource: null,
                    allowClearing: true
                }
            },
            {
				"id":	'tcMassDataEntryGrid10',
                "alignment":    'center',
                "dataField":    'dateCode',
                "allowEditing": userCanEdit,
                "caption":     lang['LOWER_LEVEL_DATE_CODE'],
                "lookup": {
                    dataSource: null,
                    allowClearing: true
                }
            },
            {
				"id":	'tcMassDataEntryGrid11',
                "alignment":    'center',
                "dataField":    'heatCode',
                "allowEditing": userCanEdit,
                "caption":     lang['LOWER_LEVEL_HEAT_CODE'],
                "lookup": {
                    dataSource: null,
                    allowClearing: true
                }
            },
            {
				"id":	'tcMassDataEntryGrid12',
                "alignment":    'center',
                "dataField":    'traceCode',
                "allowEditing": userCanEdit,
                "caption":     lang['LOWER_LEVEL_TRACE_CODE']
            },
            {
				"id":	'tcMassDataEntryGrid13',
                "alignment":    'center',
                "dataField":    'receiverNumber',
                "allowEditing": userCanEdit,
                "caption":     lang['LOWER_LEVEL_RECEIVER_NUMBER']
            },
            {
				"id":	'tcMassDataEntryGrid14',
                "alignment":    'center',
                "dataField":    'workOrder',
                "allowEditing": userCanEdit,
                "caption":     lang['LOWER_LEVEL_WORK_ORDER']
            },
            {
				"id":	'tcMassDataEntryGrid15',
                "alignment":    'center',
                "dataField":    'traceBySerialNumber',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":     lang['TRACE_BY_SERIAL_NUMBER']
            },
            {
				"id":	'tcMassDataEntryGrid16',
                "alignment":    'center',
                "dataField":    'traceByLotCode',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":     lang['TRACE_BY_LOT_CODE']
            },
            {
				"id":	'tcMassDataEntryGrid17',
                "alignment":    'center',
                "dataField":    'traceByDateCode',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":     lang['TRACE_BY_DATE_CODE']
            },
            {
				"id":	'tcMassDataEntryGrid18',
                "alignment":    'center',
                "dataField":    'traceByHeatCode',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":     lang['TRACE_BY_HEAT_CODE']
            },
            {
				"id":	'tcMassDataEntryGrid19',
                "alignment":    'center',
                "dataField":    'traceByReceiverNumber',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":     lang['TRACE_BY_RECEIVER_NUMBER']
            },
            {
				"id":	'tcMassDataEntryGrid20',
                "alignment":    'center',
                "dataField":    'traceByWorkOrder',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":     lang['TRACE_BY_WORK_ORDER']
            },
            {
				"id":	'tcMassDataEntryGrid21',
                "alignment":    'center',
                "dataField":    'traceByTraceCode',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":     lang['TRACE_BY_TRACE_CODE']
            },
            {
				"id":	'tcMassDataEntryGrid22',
                "alignment":    'center',
                "dataField":    'traceByUid',
                "allowEditing": userCanEdit && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":     lang['TRACE_BY_UID']
            },
            {
				"id":	'tcMassDataEntryGrid23',
                "alignment":    'center',
                "dataField":    'llUlsn',
                "allowEditing": false,
                "caption":     lang['LL_ULSN']
            },
            {
				"id":	'tcMassDataEntryGrid24',
                "alignment":    'center',
                "dataField":    'llsn',
                "allowEditing": false,
                "caption":     lang['LLSN']
            },
            {
				"id":	'tcMassDataEntryGrid25',
                "alignment":    'center',
                "dataField":    'softwareRequired',
                "allowEditing": false,
                "caption":     lang['SOFTWARE_REQUIRED']
            },
            {
				"id":	'tcMassDataEntryGrid26',
                "alignment":    'center',
                "dataField":    'softwareType',
                "allowEditing": false,
                "caption":     lang['SOFTWARE_TYPE']
            },
            {
				"id":	'tcMassDataEntryGrid27',
                "alignment":    'center',
                "dataField":    'softwareCscName',
                "allowEditing": userCanEdit,
                "caption":     lang['SOFTWARE_NAME']
            },
            {
				"id":	'tcMassDataEntryGrid28',
                "alignment":    'center',
                "dataField":    'softwareVersion',
                "allowEditing": userCanEdit,
                "caption":     lang['SOFTWARE_VERSION']
            },
            {
				"id":	'tcMassDataEntryGrid29',
                "alignment":    'center',
                "dataField":    'itemType',
                "allowEditing": false,
                "caption":     lang['ITEM_TYPE']
            },
            {
				"id":	'tcMassDataEntryGrid30',
                "alignment":    'center',
                "dataField":    'ulRev',
                "allowEditing": false,
                "caption":     lang['REVISION']
            }
        ];
        for(let i = 0; i < columns.length; i++) {
            columns[i]['visibleIndex'] = i + 1;
        }
        return columns;
    }

   
}


