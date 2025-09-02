import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { CodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/codeRequestDTO.model';
import { CommCodeListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/commCodeListResponseDTO.model';
import { SrCommodityStatusListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/srCommodityStatusListResponseDTO.model';
import { SrCommodityStatusMassUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srCommodityStatusMassUpdateRequestDTO.model';
import { SrCommodityStatusMassUpdateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/srCommodityStatusMassUpdateResponseDTO.model';
import { SrCommodityStatusRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srCommodityStatusRequestDTO.model';
import { SrCommodityStatusSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srCommodityStatusSaveRequestDTO.model';
import { SrCommodityStatusSaveResponseDTO } from 'src/sm_client/app/common/dataservice/dto/srCommodityStatusSaveResponseDTO.model';
import { SupplierStatusCodesListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/supplierStatusCodesListResponseDTO.model';
import { SmCommodityComponent } from './smCommodity.component';
import { ColumnCellTemplateData } from 'devextreme/ui/data_grid';
import { SrCommodityStatusResponseDTO } from 'src/sm_client/app/common/dataservice/dto/srCommodityStatusResponseDTO.model';

@Injectable({
    providedIn: 'root',
})
export class SmCommodityService {
    constructor(public angularDataService: AngularDataService) {}

    getCommCodeList(params: CodeRequestDTO): Observable<CommCodeListResponseDTO> {
        return this.angularDataService.getCommCodeList(params).pipe(map(response => response.body));
    }

    getSupplierStatusList(params: CodeRequestDTO): Observable<SupplierStatusCodesListResponseDTO> {
        return this.angularDataService.getSupplierStatusList(params).pipe(map(response => response.body));
    }

    getCommodityStatusList(params: SrCommodityStatusRequestDTO): Observable<SrCommodityStatusListResponseDTO> {
        return this.angularDataService.getCommodityStatusList(params).pipe(map(response => response.body));
    }

    deleteCommodityStatus(params: SrCommodityStatusSaveRequestDTO): Observable<boolean> {
        return this.angularDataService.deleteCommodityStatus(params).pipe(map(response => response.body));
    }

    saveCommodityStatus(params: SrCommodityStatusSaveRequestDTO): Observable<SrCommodityStatusSaveResponseDTO> {
        return this.angularDataService.saveCommodityStatus(params).pipe(map(response => response.body));
    }

    processCommodityStatusMassUpdate(params: SrCommodityStatusMassUpdateRequestDTO): Observable<SrCommodityStatusMassUpdateResponseDTO> {
        return this.angularDataService.processCommodityStatusMassUpdate(params).pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>, self: SmCommodityComponent): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'commRefNum',
                "caption":      lang['COMMODITY_CODE'],
                "cellTemplate": (container, options: ColumnCellTemplateData<SrCommodityStatusResponseDTO, SrCommodityStatusResponseDTO>) => {
                    $(container)[0].innerText = options.data.commRefNum ? options.data.commRefNum : "";
                },
                "lookup": {
                    "dataSource":  self.commodityCodeList,
                    "valueExpr":   'commRefNum',
                    "displayExpr": 'commRefNum'
                },
                "validationRules": [
                    {
                        "type":               "custom",
                        "validationCallback": self.checkDupCommCode
                    }
                ]
            },
            {
                "alignment":         'center',
                "dataField":         'commDesc',
                "allowEditing":      false,
                "caption":            lang['DESCRIPTION'],
                "calculateCellValue": (data: SrCommodityStatusResponseDTO) => {
                    for (let comodityCode of  self.commodityCodeList) {
                        if (comodityCode.commRefNum == data.commRefNum) {
                            return comodityCode.commDesc;
                        }
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    'supplierStatus',
                "caption":      lang['SM_SUPPLIER_STATUS'],
                "cellTemplate": (container, options: ColumnCellTemplateData<SrCommodityStatusResponseDTO; SrCommodityStatusResponseDTO>) => {
                    $(container)[0].innerText = options.data.supplierStatus ? options.data.supplierStatus : "";
                },
                "lookup": {
                    "dataSource":  self.supplierStatusCodeList,
                    "valueExpr":   'supplierStatus',
                    "displayExpr": 'supplierStatus'
                }
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cellTemplate": 'whoModifiedViewTemplate'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'datetime',
                "caption":      lang['DATE_REVISED'],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "allowEditing": false
            }
        ];
        return columns;
    }
}