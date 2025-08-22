import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AmAuditToCommSaveOrDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/amAuditToCommSaveOrDeleteRequestDTO.model";
import { AmAuditToPartGroupSaveOrDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/amAuditToPartGroupSaveOrDeleteRequestDTO.model";
import { AmAuditToPartNumberSaveOrDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/amAuditToPartNumberSaveOrDeleteRequestDTO.model";
import { AmAuditToProcessCodeSaveOrDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/amAuditToProcessCodeSaveOrDeleteRequestDTO.model";
import { AmCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/amCustomDataGetRequestDTO.model";
import { AmCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/amCustomDataSaveRequestDTO.model";
import { AuditIdentificationRequestDTO } from "src/sm_client/app/common/dataservice/dto/auditIdentificationRequestDTO.model";
import { AuditInitiateRequestDTO } from "src/sm_client/app/common/dataservice/dto/auditInitiateRequestDTO.model";
import { CreateOrUpdateAuditRequestDTO } from "src/sm_client/app/common/dataservice/dto/createOrUpdateAuditRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import { PortalRequestDTO } from "src/sm_client/app/common/dataservice/dto/portalRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { FindFormProjectListRequestDTO } from './src/sm_client/app/common/dataservice/dto/findFormProjectListRequestDTO.model';
import { ReassignAuditRequestDTO } from './src/sm_client/app/common/dataservice/dto/reassignAuditRequestDTO.model';
import { SupplierDefaultContactRequestDTO } from './src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model';
import { LocationCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model";
import { Observable } from "rxjs";
import { SupplierNameResponseDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameResponseDTO.model";
import { AuditIdentificationResponseDTO } from "src/sm_client/app/common/dataservice/dto/auditIdentificationResponseDTO.model";
import { LocationFactoryRelListResponseDTO } from "src/sm_client/app/common/dataservice/dto/locationFactoryRelListResponseDTO.model";

@Injectable({
    providedIn: 'root'
})
export class AuditIdentificationService {
    constructor(private angularDataService: AngularDataService) {}
    
    createOrUpdateAudit(params: CreateOrUpdateAuditRequestDTO): Observable<CreateOrUpdateAuditRequestDTO> {
        return this.angularDataService.createOrUpdateAudit(params).pipe(
            map(res => res.body)
        );
    }

    getAuditIdentificationData(params: AuditIdentificationRequestDTO): Observable<AuditIdentificationResponseDTO> {
        return this.angularDataService.getAuditIdentificationData(params).pipe(
            map(res => res.body)
        );
    }

    validateSupplier(params: SupplierNameRequestDTO): Observable<SupplierNameResponseDTO> {
        return this.angularDataService.getSupplierName(params).pipe(
            map(res => res.body)
        );
    }

    saveAmAuditToCommodity(params: AmAuditToCommSaveOrDeleteRequestDTO) {
        return this.angularDataService.saveAmAuditToCommodity(params).pipe(
            map(res => res.body)
        );
    }

    deleteAmAuditToCommodity(params: AmAuditToCommSaveOrDeleteRequestDTO) {
        return this.angularDataService.deleteAmAuditToCommodity(params).pipe(
            map(res => res.body)
        );
    }

    saveAmAuditToPartNumber(params: AmAuditToPartNumberSaveOrDeleteRequestDTO) {
        return this.angularDataService.saveAmAuditToPartNumber(params).pipe(
            map(res => res.body)
        );
    }

    deleteAmAuditToPartNumber(params: AmAuditToPartNumberSaveOrDeleteRequestDTO) {
        return this.angularDataService.deleteAmAuditToPartNumber(params).pipe(
            map(res => res.body)
        );
    }

    savePartGroupList(params: AmAuditToPartGroupSaveOrDeleteRequestDTO) {
        return this.angularDataService.savePartGroupList(params).pipe(
            map(res => res.body)
        );
    }

    deletePartGroupList(params: AmAuditToPartGroupSaveOrDeleteRequestDTO) {
        return this.angularDataService.deletePartGroupList(params).pipe(
            map(res => res.body)
        );
    }

    saveProcessCodeList(params: AmAuditToProcessCodeSaveOrDeleteRequestDTO) {
        return this.angularDataService.saveProcessCodeList(params).pipe(
            map(res => res.body)
        );
    }

    deleteProcessCodeList(params: AmAuditToProcessCodeSaveOrDeleteRequestDTO) {
        return this.angularDataService.deleteProcessCodeList(params).pipe(
            map(res => res.body)
        );
    }

    auditInitiate(params: AuditInitiateRequestDTO): Observable<CreateOrUpdateAuditRequestDTO> {
        return this.angularDataService.auditInitiate(params).pipe(
            map(res => res.body)
        );
    }

    getSavedCustomElementDataForAm(params: AmCustomDataGetRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForAm(params ).pipe(
            map(res => res.body)
        );
    }

    saveCustomElementDataForAm(params: AmCustomDataSaveRequestDTO) {
        return this.angularDataService.saveCustomElementDataForAm(params ).pipe(
            map(res => res.body)
        );
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params ).pipe(
            map(res => res.body)
        );
    }

    updateRecordsToElementsRelation(params: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(params ).pipe(
            map(res => res.body)
        );
    }

    getSupplierDefaultContacts(params: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(params).pipe(
            map(res => res.body)
        );
    }

    reassignAudit(params: ReassignAuditRequestDTO) {
        return this.angularDataService.reassignAudit(params).pipe(
            map(res => res.body)
        );
    }

    getProjectList(params: FindFormProjectListRequestDTO) {
        return this.angularDataService.getProjectList(params);
    }

    validateDocumentReassignmentUser(request: PortalRequestDTO) {
        return this.angularDataService.validateDocumentReassignmentUser(request);
    }

    getLocationFactoryRelList(params: LocationCodeListRequestDTO): Observable<LocationFactoryRelListResponseDTO> {
        return this.angularDataService.getLocationFactoryRelList(params).pipe(map(result => result.body));
    }

    getProcessCodeListGridColumns(lang): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang.PROCESS_CODE
            }, {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.PROCESS_CODE_DESCRIPTION
            }, {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "cellTemplate": 'revisedByViewTemplate'
            }, {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'
            }, {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }, {
                "alignment": 'center',
                "dataField": 'origBusinessUnit',
                "caption":   lang.ORIGINATING_BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getCommodityCodeListGridColumns(lang): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang.COMMODITY_CODE
            }, {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.COMMODITY_CODE_DESCRIPTION
            }, {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "cellTemplate": 'revisedByViewTemplate'
            }, {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'
            }, {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }, {
                "alignment": 'center',
                "dataField": 'origBusinessUnit',
                "caption":   lang.ORIGINATING_BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getPartGroupListGridColumns(lang): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'partGroup',
                "caption":   lang.PART_GROUP
            }, {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.PART_GROUP_DESCRIPTION
            }, {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "cellTemplate": 'revisedByViewTemplate'
            }, {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'
            }, {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }, {
                "alignment": 'center',
                "dataField": 'origBusinessUnit',
                "caption":   lang.ORIGINATING_BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getPartNumberListGridColumns(lang): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            }, {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.PART_NUMBER_DESCRIPTION
            }, {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "cellTemplate": 'revisedByViewTemplate'
            }, {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'
            }, {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }, {
                "alignment": 'center',
                "dataField": 'origBusinessUnit',
                "caption":   lang.ORIGINATING_BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getCriteriaColumns(lang): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'amResult.critCode',
                "caption":      lang.CRITERIA_CODE
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'critDesc',
                "caption":      lang.DESCRIPTION
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'minScore',
                "caption":      lang.MINIMUM
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'maxScore',
                "caption":      lang.MAXIMUM
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'weight',
                "caption":      lang.WEIGHT
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'amResult.score',
                "caption":      lang.SCORE
            },
            {
                "allowEditing":       false,
                "alignment":          'center',
                "dataField":          'weightedScore',
                "caption":            lang.WEIGHTED_SCORE,
                "calculateCellValue": (row) => {
                    let maxScore = row.maxScore || row.maxScore == 0 ? row.maxScore : 1;
                    let minScore = row.minScore || row.minScore == 0 ? row.minScore : 0;
                    let weight = row.weight || row.weight == 0 ? row.weight : 1;
                    let score = row.amResult.score ? row.amResult.score : 0;
                    return score * weight;
                }
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'amResult.pfCode',
                "caption":      lang.PASS_OR_FAIL
            },
            {
                "allowEditing":       false,
                "alignment":          'center',
                "dataField":          'amResult.caRequired',
                "caption":            lang.CA_REQUIRED,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.amResult.caRequired == 'T' || data.amResult.caRequired == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'amResult.operationStatus',
                "caption":      lang.CRITERIA_STATUS
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.caNumber',
                "caption":      lang.CA_NUMBER
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.skillLevel',
                "caption":      lang.SKILL_LEVEL
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'amResult.critRev',
                "caption":      lang.CRITERIA_REV
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'amResult.critType',
                "caption":      lang.CRITERIA_TYPE
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'amResult.revision',
                "caption":      lang.REVISION
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'amResult.whoModified',
                "caption":      lang.REVISED_BY
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'amResult.revisionDate',
                "caption":      lang.DATE_REVISED,
                "dataType":     'date'
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'amResult.businessUnit',
                "caption":      lang.BUSINESS_UNIT
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'amResult.origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'processCode',
                "caption":      lang.PROCESS_CODE
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'rowOrder',
                "caption":      lang.ROW_ORDER
            },
        ];
        return columns;
    }
}