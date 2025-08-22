// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
"use strict";
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AuditCommonCriteriaUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/auditCommonCriteriaUpdateRequestDTO.model";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GetAuditCommonCriteriaListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAuditCommonCriteriaListRequestDTO.model";

@Injectable({
    providedIn: "root",
})
export class AmCommonCriteriaService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    deleteAmCommonCriteria(params: AuditCommonCriteriaUpdateRequestDTO) {
        return this.angularDataService
            .updateAmCommonCriteria(params)
            .pipe(map((response) => response.body));
    }

    getAmCommonCriteriaList(params: GetAuditCommonCriteriaListRequestDTO) {
        return this.angularDataService
            .findCommonCritForAudit(params)
            .pipe(map((response) => response.body));
    }
}
