import { TipBooleanType } from "src/sm_client/app/types/tipBasicTypes";
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})
export class SerialNumAssignmentsListService {
    constructor(private angularDataService: AngularDataService) {
    }


    getListGridColumns(lang: Map<string, string>, allowSecControlData: string): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                alignment: 'center',
                dataField: 'operator',
                caption: lang['OPERATOR']
            },
          
            {
                alignment: 'center',
                dataField: 'serialnum',
                caption: lang['INTERNAL_SERIAL_NUMBER'],
            },
            {            
                alignment: 'center',
                dataField: 'assignRevision',
                caption: lang['ASSIGN_REVISION']
            },
            {            
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang['PART_NUMBER']
            },
            {            
                alignment: 'center',
                dataField: 'modelNumber',
                caption: lang['MODEL_NUMBER']
            },
            {            
                alignment: 'center',
                dataField: 'itemType',
                caption: lang['ITEM_TYPE'],
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.itemType == 'E') ? lang['ENGINEERING'] : data.itemType == 'M' ? lang['MANUFACTURING'] : lang['PHANTOM'];
                    return cellvalue;
                },
            },
            {            
                alignment: 'center',
                dataField: 'workOrder',
                caption: lang['WORK_ORDER']
            },
            {            
                alignment: 'center',
                dataField: 'custSerialNumber',
                caption: lang['CUSTOMER_SERIAL_NUMBER']
            },
            {            
                alignment: 'center',
                dataField: 'assetId',
                caption: lang['ASSET_ID']
            },
            {            
                alignment: 'center',
                dataField: 'salesOrderNum',
                caption: lang['SALES_ORDER_NUMBER']
            },
            {            
                alignment: 'center',
                dataField: 'assetNumber',
                caption: lang['ASSET_NUMBER']
            }
        ];
        if(allowSecControlData == "T"){
            columns.push(  {            
                alignment: 'center',
                dataField: 'project',
                caption: lang['PROJECT']
            })
            columns.push({            
                alignment: 'center',
                dataField: 'contract',
                caption: lang['CONTRACT']
            })
            columns.push( {            
                alignment: 'center',
                dataField: 'contractLine',
                caption: lang['CONTRACT_LINE']
            })
            columns.push({            
                alignment: 'center',
                dataField: 'customerNumber',
                caption: lang['CUSTOMER_NUMBER']
            })
            columns.push({            
                alignment: 'center',
                dataField: 'lastOperation',
                caption: lang['LAST_OPERATION']
            })
            columns.push({            
                alignment: 'center',
                dataField: 'locateCode',
                caption: lang['LOCATION_CODE']
            })
        }
        return columns;
    }
}

