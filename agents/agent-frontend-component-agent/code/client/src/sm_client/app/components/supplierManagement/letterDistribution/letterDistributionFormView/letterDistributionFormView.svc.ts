// LINT_TAG B02321C5415CEE58328B8C05E21325BB21872431FF21627691BFFE3EBF868BC3
'use strict';
import { Injectable } from "@angular/core";
import { map } from 'rxjs/operators';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { SaveOrUpdateSrLetterDistributionRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveOrUpdateSrLetterDistributionRequestDTO.model";
import { SupplierLetterDistributionRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierLetterDistributionRequestDTO.model";
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";

@Injectable({
    providedIn: 'root',
})
export class LetterDistributionFormViewService {
    constructor(private angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
    
    sendReport(request: SupplierLetterDistributionRequestDTO) {
        return this.angularDataService.sendPerformanceReport(request).pipe(map(response => response.body));
    }
    
    getSupplierSites(request: SupplierNameRequestDTO) {
        return this.angularDataService.getSupplierName(request).pipe(map(response => response.body));
    }
    
    saveOrUpdateSrLetterDistribution(request: SaveOrUpdateSrLetterDistributionRequestDTO) {
        return this.angularDataService.saveOrUpdateSrLetterDistribution(request).pipe(map(response => response.body));
    }
    
    getSupplierAddressForReport(request: SupplierLetterDistributionRequestDTO) {
        return this.angularDataService.getSupplierAddressForReport(request).pipe(map(response => response.body));
    }
}