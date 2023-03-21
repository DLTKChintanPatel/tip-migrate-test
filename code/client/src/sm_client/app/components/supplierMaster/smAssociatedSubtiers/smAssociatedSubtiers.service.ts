import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { SupplierNameResponseDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameResponseDTO.model';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class SmAssociatedSubtiersService {
    constructor(public angularDataService: AngularDataService) {}

    validateSupplier(params: SupplierNameRequestDTO): Observable<SupplierNameResponseDTO> {
        return this.angularDataService.getSupplierName(params).pipe(map(response => response.body));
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