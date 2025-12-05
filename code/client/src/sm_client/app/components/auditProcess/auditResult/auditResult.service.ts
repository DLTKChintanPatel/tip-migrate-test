import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { map } from "rxjs/operators";
import { AmApprovalRequestDTO } from "src/sm_client/app/common/dataservice/dto/amApprovalRequestDTO.model";
import { AmCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/amCustomDataGetRequestDTO.model";
import { AmCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/amCustomDataSaveRequestDTO.model";
import { AuditIdentificationRequestDTO } from "src/sm_client/app/common/dataservice/dto/auditIdentificationRequestDTO.model";
import { AuditResultAddRequestDTO } from "src/sm_client/app/common/dataservice/dto/auditResultAddRequestDTO.model";
import { CreateLinkedCAFromAMRequestDTO } from "src/sm_client/app/common/dataservice/dto/createLinkedCAFromAMRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { DeleteBlankResultRequestDTO } from "src/sm_client/app/common/dataservice/dto/deleteBlankResultRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { FindFormCommonCriteriaRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormCommonCriteriaRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { ReassignAuditRequestDTO } from "src/sm_client/app/common/dataservice/dto/reassignAuditRequestDTO.model";
import { SavedCriteriaListRequestDTO } from "src/sm_client/app/common/dataservice/dto/savedCriteriaListRequestDTO.model";
import { UpdateBlankResultRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateBlankResultRequestDTO.model";
import { UpdateCriteriaRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateCriteriaRequestDTO.model";
import { SaveAuditRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveAuditRequestDTO.model";
import { CreateOrUpdateAuditRequestDTO } from "src/sm_client/app/common/dataservice/dto/createOrUpdateAuditRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { PortalRequestDTO } from "src/sm_client/app/common/dataservice/dto/portalRequestDTO.model";
import { AllCombineAttachmentRequestDTO } from "src/sm_client/app/common/dataservice/dto/allCombineAttachmentRequestDTO.model";
import { Observable } from "rxjs";
import { CaTypesResponseDTO } from "src/sm_client/app/common/dataservice/dto/caTypesResponseDTO.model";
import { CaTypesRequestDTO } from "src/sm_client/app/common/dataservice/dto/caTypesRequestDTO.model";

@Injectable({
    providedIn: "root"
})
export class AuditResultService {
    constructor(private angularDataService: AngularDataService){}

    setAuditApproval(request: AmApprovalRequestDTO) {
        return this.angularDataService.setAuditApproval(request).pipe(
            map(res => res.body)
        );
    }

    getCriteria(request: SavedCriteriaListRequestDTO) {
        return this.angularDataService.getAuditCriteria(request).pipe(
            map(res => res.body)
        );
    }

    addAuditResult(request: AuditResultAddRequestDTO) {
        return this.angularDataService.addAuditResult(request).pipe(
            map(res => res.body)
        );
    }

    updateBlankResult(request: UpdateBlankResultRequestDTO) {
        return this.angularDataService.updateBlankResult(request).pipe(
            map(res => res.body)
        );
    }

    deleteBlankResult(request: DeleteBlankResultRequestDTO) {
        return this.angularDataService.deleteBlankResult(request).pipe(
            map(res => res.body)
        );
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getAmMemoText(request).pipe(
            map(res => res.body)
        );
    }

    getAuditIdentificationData(request: AuditIdentificationRequestDTO) {
        return this.angularDataService.getAuditIdentificationData(request).pipe(
            map(res => res.body)
        );
    }

    saveCriteriaRow(request: UpdateCriteriaRequestDTO, hideLoadPanel: any) {
        return this.angularDataService.saveAuditCriteriaRow(request, hideLoadPanel).pipe(
            map(res => res.body)
        );
    }

    findCommonCriteriaAmList(request: FindFormCommonCriteriaRequestDTO) {
        return this.angularDataService.findCommonCriteriaAmList(request);
    }

    reassignAudit(request: ReassignAuditRequestDTO) {
        return this.angularDataService.reassignAudit(request).pipe(
            map(res => res.body)
        );
    }

    createLinkedCA(request: CreateLinkedCAFromAMRequestDTO) {
        return this.angularDataService.createLinkedCA(request).pipe(
            map(res => res.body)
        );
    }

    getCaTypesToGenerateCa(request: CaTypesRequestDTO): Observable<CaTypesResponseDTO> {
        return this.angularDataService.getCaTypesToGenerateCa(request).pipe(map(res => res.body));
    }

    getSavedCustomElementDataForAm(request: AmCustomDataGetRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForAm(request).pipe(
            map(res => res.body)
        );
    }

    saveCustomElementDataForAm(request: AmCustomDataSaveRequestDTO) {
        return this.angularDataService.saveCustomElementDataForAm(request).pipe(
            map(res => res.body)
        );
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements( params ).pipe(
            map(res => res.body)
        );
    }

    updateRecordsToElementsRelation(params: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation( params ).pipe(
            map(res => res.body)
        );
    }

    saveAuditRecord(request: SaveAuditRequestDTO) {
        return this.angularDataService.saveAuditRecord(request).pipe(
            map(res => res.body)
        );
    }

    saveAuditRecordAndCleanup(request: SaveAuditRequestDTO, cleanup: boolean) {
        return this.angularDataService.saveAuditRecord(request, cleanup).pipe(
            map(res => res.body)
        );
    }

    getMemoHistText(params: MemoRequestDTO) {
        return this.angularDataService.getMemoHistText(params).pipe(
            map(res => res.body)
        );
    }

    createOrUpdateAudit(params: CreateOrUpdateAuditRequestDTO) {
        return this.angularDataService.createOrUpdateAudit(params).pipe(
            map(res => res.body)
        );
    }

    getSupplierDefaultContacts(params: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(params).pipe(
            map(res => res.body)
        );
    }

    validateDocumentReassignmentUser(request: PortalRequestDTO) {
        return this.angularDataService.validateDocumentReassignmentUser(request);
    }

    getCombinedAttachmentGrp(params: AllCombineAttachmentRequestDTO) {
        return this.angularDataService.getCombinedAttachmentGrp(params).pipe(map(response => response.body))
    }

    getAuditResultGridColumns(lang, thisScope, auditCriteriaAndDetails): TipGridColumn[] {
        // Check if audit is completed with editCompletedAudit set to false
        let isCompletedNotEditable = auditCriteriaAndDetails?.auditRecord?.auditStatus == "C" &&
                                      (!thisScope.domain?.getAmPwadmin() || thisScope.domain?.getAmPwadmin()?.editCompletedAudit == 'F');
        let columns: TipGridColumn[] = [
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.critCode',
                "caption":      lang.CRITERIA_CODE
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'critDesc',
                "caption":      lang.DESCRIPTION                
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'minScore',
                "caption":      lang.MINIMUM
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'maxScore',
                "caption":      lang.MAXIMUM
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'weight',
                "caption":      lang.WEIGHT
            },
            {
                "allowEditing": !isCompletedNotEditable && thisScope.params?.auditApproved == 'F' ? true : false,
                "alignment": 'center',
                "dataField": 'amResult.score',
                "editCellTemplate": 'scoreEditTemplate',
                "cellTemplate": 'scoreViewTemplate',
                "caption":   lang.SCORE
            },
            {
                "allowEditing":       false,
                "cssClass":           'readonly',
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
                "allowEditing": !isCompletedNotEditable && thisScope.params?.auditApproved == 'F' ? true : false,
                "alignment":    'center',
                "dataField":    'amResult.pfCode',
                "caption":      lang.PASS_OR_FAIL,
                "cellTemplate": 'passFailViewTemplate',
                "lookup": {
                    "dataSource": () => {
                        let dataSourceConfiguration = {
                            "store": auditCriteriaAndDetails.passFailCodesListDTO
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'pfCode',
                    "displayExpr": 'pfCode'
                }
            },
            {
                "allowEditing":  !isCompletedNotEditable && thisScope.params?.auditApproved == 'F' ? true : false,
                "alignment":          'center',
                "dataField":          'amResult.caRequired',
                "caption":            lang.CA_REQUIRED,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.amResult.caRequired == 'T' || data.amResult.caRequired == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    let newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                    setTimeout(() => {
                        thisScope.checkForCaRequired();
                    }, 0);
                }
            },
            {
                "allowEditing": !isCompletedNotEditable && thisScope.params?.auditApproved == 'F' ? true : false,
                "alignment": 'center',
                "dataField": 'amResult.operationStatus',
                "caption":   lang.CRITERIA_STATUS,
                "lookup": {
                    "dataSource": () => {
                        let dataSourceConfiguration = {
                            "store": auditCriteriaAndDetails.gOperationStatusList
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'statusCode',
                    "displayExpr": 'statusCode'
                }
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.caNumber',
                "caption":      lang.CA_NUMBER,
                "cellTemplate": 'caNumberViewTemplate',
                "validationRules": [
                    {
                        "type":    "required",
                        "message": lang.ENTER_VALID_CA_NUMBER
                    }
                ]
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
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.critRev',
                "caption":      lang.CRITERIA_REV
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.critType',
                "caption":      lang.CRITERIA_TYPE
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.revision',
                "caption":      lang.REVISION
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.whoModified',
                "caption":      lang.REVISED_BY,
                "cellTemplate": 'revisedByViewTemplate'
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.revisionDate',
                "caption":      lang.DATE_REVISED,
                "dataType":     'date'
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.businessUnit',
                "caption":      lang.BUSINESS_UNIT
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.processCode',
                "caption":      lang.PROCESS_CODE
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'rowOrder',
                "caption":      lang.ROW_ORDER
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.partGroup',
                "caption":      lang.PART_GROUP
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'amResult.commCode',
                "caption":      lang.COMMODITY_CODE,
            }
        ];
        return columns;
    }

    getGeneratingCaSelectGridColumns(lang): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'amResult.critCode',
                "caption":   lang.CRITERIA_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'critDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'amResult.critRev',
                "caption":   lang.CRITERIA_REVISION
            }
        ];
        return columns;
    }

    getCaTypeListGridColumns(lang): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang.CA_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.CA_TYPE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeStyle',
                "caption":   lang.TYPE_STYLE
            },
            {
                "alignment": 'center',
                "dataField": 'caTypeClass',
                "caption":   lang.TYPE_CLASSIFICATION
            }
        ];
        return columns;
    }

    getAuditToCaListGridColumns(lang):TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'canumber',
                "caption":   lang.CA_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'caStatus',
                "caption":   lang.CA_STATUS
            }
        ];
        return columns;
    }
}