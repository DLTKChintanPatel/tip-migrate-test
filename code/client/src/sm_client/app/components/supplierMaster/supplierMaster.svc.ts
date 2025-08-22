import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { BaseSupplierRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseSupplierRequestDTO.model";
import { CodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/codeRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { MemoResponseDTO } from "src/sm_client/app/common/dataservice/dto/memoResponseDTO.model";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { SrCategoryListRequestDTO } from "src/sm_client/app/common/dataservice/dto/srCategoryListRequestDTO.model";
import { SrCategoryRequestDTO } from "src/sm_client/app/common/dataservice/dto/srCategoryRequestDTO.model";
import { SrCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/srCustomDataGetRequestDTO.model";
import { SrCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/srCustomDataSaveRequestDTO.model";
import { SupplierSiteCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierSiteCodeRequestDTO.model";
import { SupplierListResponseDTO } from "src/sm_client/app/common/dataservice/dto/supplierListResponseDTO.model";

@Injectable({
    providedIn: "root"
})
export class SupplierMasterService {
    constructor (private angularDataService: AngularDataService ) {
    }

    getSrSetup(params: SrCategoryRequestDTO) {
        return this.angularDataService.getSrSetup(params).pipe(map(result => result.body));
    }

    getSupplierSites(params: SupplierSiteCodeRequestDTO) {
        return this.angularDataService.getSupplierSites(params).pipe(map(result => result.body));
    }

    getSupplierList(params: SrCategoryListRequestDTO) {
        return this.angularDataService.getSupplierList(params).pipe(map(result => result.body));
    }

    reactivateSupplier(params: BaseSupplierRequestDTO) {
        return this.angularDataService.reactivateSupplier(params).pipe(map(result => result.body));
    }

    getDmPwAdmin(params: pwAdminRequestDTO) {
        return this.angularDataService.getDmPwAdmin(params).pipe(map(result => result.body));
    }

    deleteSmRecord(params: BaseSupplierRequestDTO) {
        return this.angularDataService.deleteSmRecord(params).pipe(map(result => result.body));
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params).pipe(map(result => result.body));
    }

    getSavedCustomElementDataForSr(params: SrCustomDataGetRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForSr(params).pipe(map(result => result.body));
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemoText(params).pipe(map(result => result.body));
    }

    getSupplierListData(query: QueryRequestDTO): Observable<SupplierListResponseDTO> {
        return this.angularDataService.getSupplierListData(query).pipe(map(result => result.body));
    }

    getSupplierStatus(query: BaseSupplierRequestDTO) {
        return this.angularDataService.getSupplierStatus(query).pipe(map(result => result.body));
    }

    getSupplierStatusList(query: CodeRequestDTO) {
        return this.angularDataService.getSupplierStatusList(query).pipe(map(result => result.body));
    }

    saveCustomElementDataForSr(query: SrCustomDataSaveRequestDTO) {
        return this.angularDataService.saveCustomElementDataForSr(query).pipe(map(result => result.body));
    }

    getMemo(params: MemoRequestDTO): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemo(params).pipe(map(response => response.body));
    }

    updateRecordsToElementsRelation(params: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(params).pipe(map(result => result.body));
    }

}