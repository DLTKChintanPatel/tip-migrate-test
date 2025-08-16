import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../../common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "../../../../../common/dataservice/dto/baseRequestDTO.model";
import { CustomElementGetRequestDTO } from "../../../../../common/dataservice/dto/customElementGetRequestDTO.model";
import { DmCustomDataGetRequestDTO } from "../../../../../common/dataservice/dto/dmCustomDataGetRequestDTO.model";
import { DmCustomDataSaveRequestDTO } from "../../../../../common/dataservice/dto/dmCustomDataSaveRequestDTO.model";
import { DmDocumentCheckInOutRequestDTO } from "../../../../../common/dataservice/dto/dmDocumentCheckInOutRequestDTO.model";
import { DMDocumentQueryRequestDTO } from "../../../../../common/dataservice/dto/dmDocumentQueryRequestDTO.model";
import { DocumentFamilyViewRequestDTO } from "../../../../../common/dataservice/dto/documentFamilyViewRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "../../../../../common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { FindFormProjectListRequestDTO } from "../../../../../common/dataservice/dto/findFormProjectListRequestDTO.model";
import { LocationCodeListRequestDTO } from "../../../../../common/dataservice/dto/locationCodeListRequestDTO.model";
import { MemoRequestDTO } from "../../../../../common/dataservice/dto/memoRequestDTO.model";
import { NcBaseDTO } from "../../../../../common/dataservice/dto/ncBaseDTO.model";
import { pwAdminRequestDTO } from "../../../../../common/dataservice/dto/pwAdminRequestDTO.model";

@Injectable({
    providedIn: "root"
})
export class DmParentDocumentService {
    constructor(private angularDataService: AngularDataService) {
    }

    retriveDMDocuments(request: DMDocumentQueryRequestDTO) {
        return this.angularDataService.retriveDMDocuments(request).pipe(map(result => result.body));
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemoText(request).pipe(map(result => result.body));
    }

    getSavedCustomElementDataForDM(request: DmCustomDataGetRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForDM(request).pipe(map(result => result.body));
    }

    saveCustomElementDataForDM(request: DmCustomDataSaveRequestDTO) {
        return this.angularDataService.saveCustomElementDataForDM(request).pipe(map(result => result.body));
    }

    getAllCustomElements(request: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(request).pipe(map(result => result.body));
    }

    updateRecordsToElementsRelation(request: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(request).pipe(map(result => result.body));
    }
    
    getNcPwAdmin(request: pwAdminRequestDTO) {
        return this.angularDataService.getNcPwAdmin(request).pipe(map(result => result.body));
    }
    
    getFracasIdentifierList(request: BaseRequestDTO) {
        return this.angularDataService.getFracasIdentifierList(request).pipe(map(result => result.body));
    }
    
    getProjectList(request: FindFormProjectListRequestDTO) {
        return this.angularDataService.getProjectList(request);
    }
    
    getMemo(request: MemoRequestDTO) {
        return this.angularDataService.getMemo(request).pipe(map(result => result.body));
    }
    
    checkInCheckOutDmDocument(request: DmDocumentCheckInOutRequestDTO) {
        return this.angularDataService.checkInCheckOutDmDocument(request).pipe(map(result => result.body));
    }
    
    getDMFamilyViewerList(request: DocumentFamilyViewRequestDTO) {
        return this.angularDataService.getDMFamilyViewerList(request).pipe(map(result => result.body));
    }
    
    validateLoginId(request: NcBaseDTO, hideLoadPanel: boolean) {
        return this.angularDataService.validateLoginId(request, hideLoadPanel).pipe(map(result => result.body));
    }
    
    validateAssignToData(request: NcBaseDTO, hideLoadPanel: boolean) {
        return this.angularDataService.validateAssignToData(request, hideLoadPanel);
    }

    getLocationFactoryRelList(request: LocationCodeListRequestDTO) {
        return this.angularDataService.getLocationFactoryRelList(request).pipe(map(result => result.body));
    }
}
