import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { ValidatePartNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validatePartNumberRequestDTO.model';
import { ValidatePartNumberResponseDTO } from 'src/sm_client/app/common/dataservice/dto/validatePartNumberResponseDTO.model';
import { CodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/codeRequestDTO.model';
import { GBusinessUnitResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gBusinessUnitResponseDTO.model';
import { GVendorRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gVendorRequestDTO.model';
import { GVendorResultDTO } from 'src/sm_client/app/common/dataservice/dto/gVendorResultDTO.model';
import { PartStatusListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/partStatusListResponseDTO.model';
import { PartStatusMassUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partStatusMassUpdateRequestDTO.model';
import { PartStatusMassUpdateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/partStatusMassUpdateResponseDTO.model';
import { PartStatusRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partStatusRequestDTO.model';
import { PartStatusSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partStatusSaveRequestDTO.model';
import { SupplierStatusCodesListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/supplierStatusCodesListResponseDTO.model';
import { SmPartStatusComponent } from './smPartStatus.component';
import { DmDocumentListResultDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentListResultDTO.model';
import { DmVendorRelValidationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmVendorRelValidationRequestDTO.model';
import { GDmVendorRelRequestFromSmDTO } from 'src/sm_client/app/common/dataservice/dto/GDmVendorRelRequestFromSmDTO.model';
import { PartStatusResponseDTO } from 'src/sm_client/app/common/dataservice/dto/partStatusResponseDTO.model';
import { ColumnCellTemplateData } from 'devextreme/ui/data_grid';
import { GDmVendorRelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDmVendorRelRequestDTO.model';
import { ResultDTO } from 'src/sm_client/app/common/dataservice/dto/resultDTO.model';

@Injectable({
    providedIn: 'root',
})
export class SmPartStatusService {
    constructor(public angularDataService: AngularDataService) {}

    validatePartNumber(params: ValidatePartNumberRequestDTO): Observable<ValidatePartNumberResponseDTO> {
        return this.angularDataService.validatePartNum(params).pipe(map(response => response.body));
    }

    getGVendor(params: GVendorRequestDTO): Observable<GVendorResultDTO> {
        return this.angularDataService.getGVendor(params).pipe(map(response => response.body));
    }

    getSupplierStatusList(params: CodeRequestDTO): Observable<SupplierStatusCodesListResponseDTO> {
        return this.angularDataService.getSupplierStatusList(params).pipe(map(response => response.body));
    }

    getHostOrganizationList(params: CodeRequestDTO): Observable<GBusinessUnitResponseDTO> {
        return this.angularDataService.getHostOrganizationList(params).pipe(map(response => response.body));
    }

    getPartStatusList(params: PartStatusRequestDTO): Observable<PartStatusListResponseDTO> {
        return this.angularDataService.getPartStatusList(params).pipe(map(response => response.body));
    }

    deletePartStatus(params: PartStatusSaveRequestDTO): Observable<boolean> {
        return this.angularDataService.deletePartStatus(params).pipe(map(response => response.body));
    }

    processPartStatusMassUpdate(params: PartStatusMassUpdateRequestDTO): Observable<PartStatusMassUpdateResponseDTO> {
        return this.angularDataService.processPartStatusMassUpdate(params).pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>, self: SmPartStatusComponent): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'siteCode',
                "caption":      lang['SITE_CODE']
            },
            {
                "alignment":    'center',
                "allowEditing": false,
                "dataField":    'partNumber',
                "caption":      lang['PART_NUMBER']
            },
            {
                "alignment":    'center',
                "dataField":    'partDesc',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang['DESCRIPTION']
            },
            {
                "alignment":    'center',
                "dataField":    'commRefNum',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang['COMMODITY_CODE']
            },
            {
                "alignment":    'center',
                "dataField":    'supplierStatus',
                "caption":      lang['PART_SUPPLIER_STATUS'],
                "cellTemplate": (container, options: ColumnCellTemplateData<PartStatusResponseDTO, PartStatusResponseDTO>) => {
                    $(container)[0].innerText = this.getSupplierStatusCellValue(options.data);
                },
                "lookup": {
                    "dataSource":  self.supplierStatusList,
                    "valueExpr":   'supplierStatus',
                    "displayExpr": 'supplierStatus'
                },
                "calculateCellValue": (data: PartStatusResponseDTO) => this.getSupplierStatusCellValue(data)
            },
            {
                "alignment":    'center',
                "dataField":    'effectiveFrom',
                "dataType":     'date',
                "allowEditing": self.srSetup.partStatusEffectiveFrom  == "F" ? true : false,
                "caption":      lang['PART_STATUS_EFFECTIVE_FROM']
            },
            {
                "alignment":    'center',
                "dataField":    'effectiveTo',
                "dataType":     'date',
                "allowEditing": self.srSetup.partStatusEffectiveTo == "F" ? true : false,
                "caption":      lang['PART_STATUS_EFFECTIVE_TO']
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly',
                "cellTemplate": 'whoModifiedViewTemplate'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'date',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":       lang['DATE_REVISED']
            },
            {
                "alignment":    'center',
                "dataField":    'hostOrganization',
                "caption":      lang['HOST_ORGANIZATION'],
                "cellTemplate": (container, options) => {
                    $(container)[0].innerText = options.data.hostOrganization ? options.data.hostOrganization : "";
                },
                "lookup": {
                    "dataSource":  self.hostOrganizationList,
                    "valueExpr":   'name',
                    "displayExpr": 'name'
                }
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang['BU']
            },
            {
                "alignment":          'center',
                "dataField":          'usesSubTierSuppliers',
                "dataType":           'boolean',
                "caption":            lang['USES_SUB_TIER_SUPPLIERS'],
                "calculateCellValue": (data) => {
                    let cellvalue = data.usesSubTierSuppliers == 'T' ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value, currentRowData) {
                    let newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
            }

        ];
        return columns;
    }

    getSupplierStatusCellValue(data: PartStatusResponseDTO): string {
        const cellValue = data.supplierStatus ?? '';
        if (data.hostMrpType != 'DELTEK') {
            return cellValue;
        } else if (cellValue == 'Y') {
            return 'Approved';
        } else if (cellValue == 'N') {
            return 'Not Approved';
        } else if (cellValue == 'P') {
            return 'Preferred';
        }
        return cellValue;
    }

    getDmDocumentModalListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment"     : 'center',
                "allowEditing"  : false,
                "cssClass"      : 'readonly',
                "dataField"     : 'dmsn',
                "dataType"      : 'number',
                "caption"       : lang['DM_NUMBER']
            },
            {
                "allowEditing"  : false,
                "cssClass"      : 'readonly',
                "alignment"     : 'center',
                "dataField"     : 'docTitle',
                "dataType"      : 'string',
                "caption"       : lang['TITLE']
            },
            {
                "allowEditing"  : false,
                "cssClass"      : 'readonly',
                "alignment"     : 'center',
                "dataField"     : 'documentIdentifier',
                "dataType"      : 'string',
                "caption"       : lang['IDENTIFIER']
            },
            {
                "allowEditing"  : false,
                "cssClass"      : 'readonly',
                "alignment"     : 'center',
                "dataField"     : 'docRev',
                "dataType"      : 'string',
                "caption"       : lang['DM_REVISION']
            },
            {
                "allowEditing"  : false,
                "cssClass"      : 'readonly',
                "alignment"     : 'center',
                "dataField"     : 'dmStatus',
                "dataType"      : 'string',
                "caption"       : lang['DM_STATUS']
            },
            {
                "allowEditing"  : false,
                "cssClass"      : 'readonly',
                "alignment"     : 'center',
                "dataField"     : 'dmTypeCode',
                "dataType"      : 'string',
                "caption"       : lang['DM_TYPE']
            },
            {
                "allowEditing"  : false,
                "cssClass"      : 'readonly',
                "alignment"     : 'center',
                "dataField"     : 'dmCategory',
                "dataType"      : 'string',
                "caption"       : lang['DM_CATEGORY']
            },
            {
                "allowEditing"  : false,
                "cssClass"      : 'readonly',
                "alignment"     : 'center',
                "dataField"     : 'dmReferenceDoc',
                "dataType"      : 'string',
                "caption"       : lang['REFERENCE_DOCUMENT']
            },
            {
                "allowEditing"  : false,
                "cssClass"      : 'readonly',
                "alignment"     : 'center',
                "dataField"     : 'owner',
                "dataType"      : 'string',
                "caption"       : lang['OWNER']
            },
        ];

        return columns;
    }

    validateRelationWithDmAndSmUsingPn(params: DmVendorRelValidationRequestDTO): Observable<DmDocumentListResultDTO> {
        return this.angularDataService.validateRelationWithDmAndSmUsingPn(params).pipe(map(response => response.body));
    }

    saveSupplierDMRelRecord(params: GDmVendorRelRequestFromSmDTO) {
        return this.angularDataService.saveDmAssociateRecordFromSm(params)
            .pipe(map(response => response.body));
    }

    deleteAssociateSuplRecord(params: GDmVendorRelRequestDTO): Observable<ResultDTO> {
        return this.angularDataService.deleteAssociateSuplRecord(params).pipe(map(response => response.body));
    }
}