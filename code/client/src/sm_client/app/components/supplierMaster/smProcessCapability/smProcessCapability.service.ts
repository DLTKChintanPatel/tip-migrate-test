import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { MemoResponseDTO } from 'src/sm_client/app/common/dataservice/dto/memoResponseDTO.model';
import { BaseSupplierRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseSupplierRequestDTO.model';
import { CapabilityCodesListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/capabilityCodesListResponseDTO.model';
import { CodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/codeRequestDTO.model';
import { ProcessCapabilityUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/processCapabilityUpdateRequestDTO.model';
import { ProcessCapabilityUpdateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/processCapabilityUpdateResponseDTO.model';
import { ProcessCodeListDTO } from 'src/sm_client/app/common/dataservice/dto/processCodeListDTO.model';
import { SupplierProcessCapabilityListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/supplierProcessCapabilityListResponseDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { SrPCodeStatus } from 'src/sm_client/app/common/dataservice/domain/srPCodeStatus.model';

@Injectable({
    providedIn: 'root',
})
export class SmProcessCapabilityService {
    constructor(public angularDataService: AngularDataService) {}

    getMemoText(params: MemoRequestDTO): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemo(params).pipe(map(response => response.body));
    }

    loadProcessCapabilities(params: BaseSupplierRequestDTO): Observable<SupplierProcessCapabilityListResponseDTO> {
        return this.angularDataService.getProcessCapabilities(params).pipe(map(response => response.body));
    }

    getCapabilities(params: CodeRequestDTO): Observable<CapabilityCodesListResponseDTO> {
        return this.angularDataService.getCapabilities(params).pipe(map(response => response.body));
    }

    getProcessCodes(): Observable<ProcessCodeListDTO> {
        return this.angularDataService.getSrProcessCodes().pipe(map(response => response.body));
    }

    saveProcessCapability(params: ProcessCapabilityUpdateRequestDTO, hideLoadPanel: boolean): Observable<ProcessCapabilityUpdateResponseDTO> {
        return this.angularDataService.updateProcessCapabilities(params, hideLoadPanel).pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>, capabilityCodes: SrPCodeStatus[]): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'processCode',
                "caption":      lang['PROCESS_CODE']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'processDescription',
                "caption":      lang['PROCESS_DESC']
            },
            {
                "alignment":    'center',
                "dataField":    'status',
                "caption":      lang['CAPABILITY'],
                "cellTemplate": (container, options) => {
                    $(container)[0].innerText = options.data.status ? options.data.status : "";
                },
                "lookup": {
                    "dataSource":  capabilityCodes,
                    "valueExpr":   'statusCode',
                    "displayExpr": 'statusCode'
                }
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'statusDescription',
                "caption":      lang['CAPABILITY_DESCRIPTION']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'processSpec',
                "caption":      lang['PROCESS_SPECIFICATION']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'processSRev',
                "caption":      lang['PROCESS_REVISION']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'processCategory',
                "caption":      lang['PROCESS_CATEGORY_CODE']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'processIntS',
                "caption":      lang['PROCESS_INTERNAL_SPECIFICATION']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'processIntSRev',
                "caption":      lang['PROCESS_INTERNAL_SPECIFICATION_REV']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'loginId',
                "caption":      lang['REVISED_BY']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'addDate',
                "dataType":     'date',
                "caption":      lang['DATE_REVISED']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang['ORIGINATING_BUSINESS_UNIT']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'hostOrganization',
                "caption":      lang['HOST_ORGANIZATION']
            }
        ];
        return columns;
    }

    getProcessCodesSelectGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang['SUPPLIER']
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang['SITE_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang['PROCESS_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'processDesc',
                "caption":   lang['PROCESS_DESC']
            },
            {
                "alignment": 'center',
                "dataField": 'processSpec',
                "caption":   lang['PROCESS_SPECIFICATION']
            },
            {
                "alignment": 'center',
                "dataField": 'processSRev',
                "caption":   lang['PROCESS_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'processCategory',
                "caption":   lang['PROCESS_CATEGORY_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'processIntS',
                "caption":   lang['PROCESS_INTERNAL_SPECIFICATION']
            },
            {
                "alignment": 'center',
                "dataField": 'processIntSRev',
                "caption":   lang['PROCESS_INTERNAL_SPECIFICATION_REV']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }
}