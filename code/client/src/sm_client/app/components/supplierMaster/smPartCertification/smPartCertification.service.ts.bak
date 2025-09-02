import * as lodash from 'lodash';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { MemoResponseDTO } from 'src/sm_client/app/common/dataservice/dto/memoResponseDTO.model';
import { BaseSupplierRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseSupplierRequestDTO.model';
import { FindPartNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findPartNumberRequestDTO.model';
import { FindPartNumberResponseDTO } from 'src/sm_client/app/common/dataservice/dto/findPartNumberResponseDTO.model';
import { PartValidateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/partValidateRequestDTO.model';
import { SrCategoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/srCategoryRequestDTO.model';
import { SrPnCertListDTO } from 'src/sm_client/app/common/dataservice/dto/srPnCertListDTO.model';
import { SrPnCertParamsResponseDTO } from 'src/sm_client/app/common/dataservice/dto/srPnCertParamsResponseDTO.model';
import { SupplierPartCertificationListDTO } from 'src/sm_client/app/common/dataservice/dto/supplierPartCertificationListDTO.model';
import { ResultAndMessage } from 'src/sm_client/app/common/dataservice/util/resultAndMessage.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { CodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/codeRequestDTO.model';
import { GBusinessUnitResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gBusinessUnitResponseDTO.model';

@Injectable({
    providedIn: 'root',
})
export class SmPartCertificationService {
    constructor(public angularDataService: AngularDataService) {}

    getMemoText(params: MemoRequestDTO): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemo(params).pipe(map(response => response.body));
    }

    getSMPartCertificationData(params: BaseSupplierRequestDTO): Observable<SrPnCertListDTO> {
        return this.angularDataService.getSMPartCertification(params).pipe(map(response => response.body));
    }

    savePartCertification(params: SupplierPartCertificationListDTO, hideLoadPanel: boolean): Observable<SrPnCertListDTO> {
        return this.angularDataService.updatePartCertification(params, hideLoadPanel).pipe(map(response => response.body));
    }

    getPartNumberList(params: FindPartNumberRequestDTO): Observable<FindPartNumberResponseDTO> {
        return this.angularDataService.getPartNumberList(params);
    }

    validatePartNumber(params: PartValidateRequestDTO, hideLoadPanel: boolean): Observable<ResultAndMessage> {
        return this.angularDataService.validatePartAndMfgPart(params, hideLoadPanel).pipe(map(response => response.body));
    }

    getPnCertParams(params: SrCategoryRequestDTO, hideLoadPanel?: boolean): Observable<SrPnCertParamsResponseDTO> {
        return this.angularDataService.getPnCertParams(params, hideLoadPanel).pipe(map(response => response.body));
    }

    getHostOrganizationList(params: CodeRequestDTO): Observable<GBusinessUnitResponseDTO> {
        return this.angularDataService.getHostOrganizationList(params).pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>, hostOrganizationList: any): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'siteCode',
                "caption":      lang['SITE_CODE']
            },
            {
                "alignment":    'center',
                "dataField":    'partNumber',
                "caption":      lang['PART_NUMBER'],
                "setCellValue": function (rowData, value, currentRowData) {
                    let newValue = value ? lodash.toUpper(value) : "";
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'partDescription',
                "caption":      lang['PART_NUMBER_DESCRIPTION']
            },
            {
                "alignment":    'center',
                "dataField":    'mfgPartNumber',
                "caption":      lang['MFG_PART_NUMBER'],
                "setCellValue": function (rowData, value, currentRowData) {
                    let newValue = value ? lodash.toUpper(value) : "";
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'certificationFlag',
                "caption":            lang['CERTIFIED'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.certificationFlag == 'T' || data.certificationFlag == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value, currentRowData) {
                    let newValue = (value == true ? 'T' : "F") ;
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'pnCertRevCode',
                "caption":      lang['CERT_REV_CODE'],
                "setCellValue": function (rowData, value, currentRowData) {
                    let newValue = value ? lodash.toUpper(value) : "";
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            }, {
                "alignment":          'center',
                "dataField":          'skipLotApproved',
                "caption":            lang['SKIP_LOT_APPROVED'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.skipLotApproved == 'T' || data.skipLotApproved == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value, currentRowData) {
                    let newValue = (value == true ? 'T' : "F") ;
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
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
                "dataField":    'changeDate',
                "dataType":     'date',
                "caption":      lang['DATE_REVISED']
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang['HOST_ORGANIZATION'],
                "lookup": {
                    "dataSource":  hostOrganizationList,
                    "valueExpr":   'name',
                    "displayExpr": 'name'
                }
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }

    getPartListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang['PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang['COMMODITY_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'partBuyer',
                "caption":   lang['BUYER']
            },
            {
                "alignment": 'center',
                "dataField": 'routeCodeSn',
                "caption":   lang['ROUTE_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   lang['PART_GROUP']
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang['PART_REVISION']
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