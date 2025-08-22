import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AuditIdentificationRequestDTO } from "src/sm_client/app/common/dataservice/dto/auditIdentificationRequestDTO.model";
import { FindFormPoListRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormPoListRequestDTO.model";
import { PartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/partNumberRequestDTO.model";
import { PoClauseDetailRequestDTO } from "src/sm_client/app/common/dataservice/dto/poClauseDetailRequestDTO.model";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import { SaveAuditRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveAuditRequestDTO.model";
import { SiCreateBeginRequestDTO } from "src/sm_client/app/common/dataservice/dto/siCreateBeginRequestDTO.model";
import { SiCreateRequestDTO } from "src/sm_client/app/common/dataservice/dto/siCreateRequestDTO.model";
import { SiIdentificationRequestDTO } from "src/sm_client/app/common/dataservice/dto/siIdentificationRequestDTO.model";
import { SiRecordsRequestDTO } from "src/sm_client/app/common/dataservice/dto/siRecordsRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class SourceInspectionService {

    constructor(private angularDataService: AngularDataService) {};

    setSICreateData(params) {
        let userData = this.angularDataService.getUser().getUserData();
        let request: SiCreateRequestDTO = {
            "supplier":     params.supplier,
            "businessUnit": userData.businessUnit,
            "siteCode":     params.siteCode,
            "whoModified":  userData.loginId,
            "inspOrigin":   "S",
            "poNumber":     params.poNumber,
            "dueDate":      params.dueDate,
            "lineNumber":   params.lineNumber,
            "partNumber":   params.partNumber,
            "partRevision": params.partRevision,
            "lotQty":       params.lotQty,
            "manufacturer": params.manufacturer,
            "isSerialized": params.isSerialized,
            "whoResp":      params.whoResp,
            "releaseNum":   params.releaseNum,
            "overrideWarn": params.overrideWarn
        };

        return this.angularDataService.setSICreate(request).pipe(
            map(response => response.body)
        );
    }

    getSiIdentificationData(params, lockRecord) {
        let userData = this.angularDataService.getUser().getUserData();
        let request: SiIdentificationRequestDTO = {
            "risn":                     params.risn,
            "supplier":                 params.supplier,
            "siteCode":                 params.siteCode,
            "businessUnit":             userData.businessUnit,
            "masterBusinessUnit":       userData.masterBusinessUnit,
            "lotQty":                   params.lotQty,
            "whoModified":              userData.loginId,
            "poNumber":                 params.poNumber,
            "poLine":                   params.lineNumber,
            "partNumber":               params.partNumber,
            //"partRevision": params.partRevision,
            "manufacturer":             params.manufacturer,
            "inspStatus":               params.inspStatus,
            "allowRiUseCriteriaStatus": userData.consolidatedSecurityGroup.allowRiUseCriteriaStatus,
            "securityGroups":           userData.securityGroups,
            "lockRecord":               lockRecord
            //"serials":  ["AK2001","AK2002"] //TODO Need to update

        };

        return this.angularDataService.getSiIdentiData(request).pipe(
            map(response => response.body)
        );
    }

    getPoNumberList(params: FindFormPoListRequestDTO) {
        return this.angularDataService.getPoNumberList(params);
    }

    getSiIdentiData(params: SiIdentificationRequestDTO) {
        return this.angularDataService.getSiIdentiData(params).pipe(
            map(response => response.body)
        )
    }

    getSIRecordData(requestData) {
        let userData = this.angularDataService.getUser().getUserData();
        let request: SiRecordsRequestDTO = {
            "supplier":           requestData.supplier,
            "businessUnit":       userData.businessUnit,
            "masterBusinessUnit": userData.masterBusinessUnit,
            "poNumber":           requestData.poNumber,
            "poLine":             requestData.poLineNumber,
            "releaseNum":         requestData.releaseNum,
            "siteCode":           requestData.siteCode,
            "reqPoLineNumSi":     requestData.reqPoLineNumSi
        };

        return this.angularDataService.getSIRecord(request).pipe(
            map(response => response.body)
        );
    }

    validateSupplier(params: SupplierNameRequestDTO) {
        return this.angularDataService.getSupplierName(params).pipe(
            map(response => response.body)
        );
    }

    validatePO ( params: PartNumberRequestDTO ) {
        return this.angularDataService.validatePO( params ).pipe(
            map(response => response.body)
        );
    }

    lockAudit(request: AuditIdentificationRequestDTO) {
        return this.angularDataService.lockAudit(request).pipe(
            map(response => response.body)
        );
    }

    unlockAudit(request:  AuditIdentificationRequestDTO | SaveAuditRequestDTO) {
        return this.angularDataService.unlockAudit(request, false).pipe(
            // map(response => response.body)
        );
    }

    getSIConfig(params: SiCreateBeginRequestDTO) {
        return this.angularDataService.getSIConfig(params).pipe(
            map(response => response.body)
        )
    }

    getSiPwAdmin(params: pwAdminRequestDTO) {
        return this.angularDataService.getSiPwAdmin(params).pipe(
            map(response => response.body)
        )
    }

    getSupplierDefaultContacts(params: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(params).pipe(
            map(response => response.body)
        )
    }

    getPoClauseDetailData(params: PoClauseDetailRequestDTO) {
        return this.angularDataService.getPoClauseDetailData(params).pipe(
            map(response => response.body)
        )
    }

    getPoDetailGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'clauseCode',
                "caption":   lang.CLAUSE_ID
            },
            {
                "alignment": 'center',
                "dataField": 'clauseDesc',
                "caption":   lang.DESCRIPTION
            },
        ];
        return columns;
    }
}