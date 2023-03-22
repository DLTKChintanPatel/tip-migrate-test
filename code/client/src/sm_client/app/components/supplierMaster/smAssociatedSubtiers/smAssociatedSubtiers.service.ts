import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';
import { SubtierSupplierAddDTO } from 'src/sm_client/app/common/dataservice/dto/subtierSupplierAddDTO.model';
import { SubtierSupplierDeleteDTO } from 'src/sm_client/app/common/dataservice/dto/subtierSupplierDeleteDTO.model';
import { SubtierSupplierListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/subtierSupplierListResponseDTO.model';
import { SupplierListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierListRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
export class SmAssociatedSubtiersService {
    constructor(public angularDataService: AngularDataService) {}

    getSupplierSubtiersList(params: SupplierListRequestDTO): Observable<SubtierSupplierListResponseDTO> {
        return this.angularDataService.getSupplierSubtiersList(params).pipe(map(response => response.body));
    }

    addSupplierSubtier(params: SubtierSupplierAddDTO): Observable<SubtierSupplierListResponseDTO> {
        return this.angularDataService.addSupplierSubtier(params).pipe(map(response => response.body));
    }

    delSupplierSubtier(params: SubtierSupplierDeleteDTO): Observable<SubtierSupplierListResponseDTO> {
        return this.angularDataService.delSupplierSubtier(params).pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "caption":   lang['SM_SUPPLIER_NAME']
            },
            {
                "alignment":    'center',
                "dataField":    'tier',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang['TIER']
            },
            {
                "alignment": 'center',
                "dataField": 'subTierType',
                "caption":   lang['SM_SUBTIER_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'supplierStatus',
                "caption":   lang['SM_SUPPLIER_STATUS']
            },
            {
                "alignment": 'center',
                "dataField": 'MRPStatus',
                "caption":   lang['SM_MRP_STATUS']
            },
            {
                "alignment": 'center',
                "dataField": 'parentNumber',
                "caption":   lang['SM_PARENT_SUPPLIER']
            },
            {
                "alignment": 'center',
                "dataField": 'srCategory',
                "caption":   lang['SR_CATEGORY']
            },
            {
                "alignment": 'center',
                "dataField": 'busCode',
                "caption":   lang['SM_BUSINESS_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
            {
                "alignment": 'center',
                "dataField": 'toolMfgOnly',
                "caption":   lang['SM_SUPPLIER_LIMITED_TO_TOOL_MFG_ONLY']
            },
            {
                "alignment": 'center',
                "dataField": 'supplierNumber',
                "caption":   lang['SUPPLIER_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'supplierType',
                "caption":   lang['SUPPLIER_TYPE']
            }

        ];
        return columns;
    }

    getSmTypeListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang['SM_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang['SM_TYPE_DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'typeStyle',
                "caption":   lang['TYPE_STYLE']
            },
            {
                "alignment": 'center',
                "dataField": 'smTypeClass',
                "caption":   lang['TYPE_CLASSIFICATION']
            }
        ];
        return columns;
    }
}