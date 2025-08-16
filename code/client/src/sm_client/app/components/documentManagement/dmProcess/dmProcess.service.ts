import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import { DmDocumentManagementRequestDTO } from "../../../common/dataservice/dto/dmDocumentManagementRequestDTO.model";
import { DmTypeListRequestDTO } from "../../../common/dataservice/dto/dmTypeListRequestDTO.model";
import { DmValidateFilesRequestDTO } from "../../../common/dataservice/dto/dmValidateFilesRequestDTO.model";
import { pwAdminRequestDTO } from "../../../common/dataservice/dto/pwAdminRequestDTO.model";
import { DocumentStoredAsType } from "./dmProcessCommon.controller";
import { DmCreateRequestDTO } from "../../../common/dataservice/dto/dmCreateRequestDTO.model";
import { DmAttachmentToRiLinkRequestDTO } from "../../../common/dataservice/dto/dmAttachmentToRiLinkRequestDTO.model";
import { DmDocumentRequestDTO } from "../../../common/dataservice/dto/dmDocumentRequestDTO.model";
import { DmLoadProcessedChildDocumentsRequestDTO } from "../../../common/dataservice/dto/dmLoadProcessedChildDocumentsRequestDTO.model";
import { DmRecordGetRequestDTO } from "../../../common/dataservice/dto/dmRecordGetRequestDTO.model";
import { RecordLockingRequestDTO } from "../../../common/dataservice/dto/recordLockingRequestDTO.model";
import { DmDocumentReverseRequestDTO } from "../../../common/dataservice/dto/dmDocumentReverseRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "../../../common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { ReassignDmRequestDTO } from "../../../common/dataservice/dto/reassignDmRequestDTO.model";
import { CustomElementGetRequestDTO } from "../../../common/dataservice/dto/customElementGetRequestDTO.model";
import { DmCustomDataGetRequestDTO } from "../../../common/dataservice/dto/dmCustomDataGetRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "../../../common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { MemoRequestDTO } from "../../../common/dataservice/dto/memoRequestDTO.model";
import { DmCustomDataSaveRequestDTO } from "../../../common/dataservice/dto/dmCustomDataSaveRequestDTO.model";
import { PortalRequestDTO } from "../../../common/dataservice/dto/portalRequestDTO.model";
import { NcBaseDTO } from "../../../common/dataservice/dto/ncBaseDTO.model";
import { Observable } from "rxjs";
import { ValidationAssignToDataResponseDTO } from "../../../common/dataservice/dto/validationAssignToDataResponseDTO.model";
import { DmDocumentNextStatusResponseDTO } from "../../../common/dataservice/dto/dmDocumentNextStatusResponseDTO.model";
import { DmDcoumentManagementResponseDTO } from "../../../common/dataservice/dto/dmDcoumentManagementResponseDTO.model";

@Injectable({
    providedIn: "root"
})
export class DmProcessService {
    constructor(private angularDataService: AngularDataService) {
    }

    getDmPwAdmin(request: pwAdminRequestDTO) {
        return this.angularDataService.getDmPwAdmin(request).pipe(map(result => result.body));
    }

    getDmTypeDocumentList(request: DmTypeListRequestDTO) {
        return this.angularDataService.getDmTypeDocumentList(request).pipe(map(result => result.body));
    }

    saveOrUpdateDmDocument(request: DmDocumentManagementRequestDTO): Observable<DmDcoumentManagementResponseDTO> {
        return this.angularDataService.saveOrUpdateDmDocument(request).pipe(map(result => result.body));
    }

    validateDocumentAttachment(request: DmValidateFilesRequestDTO) {
        return this.angularDataService.validateDocumentAttachment(request).pipe(map(result => result.body));
    }

    saveMultipleDmDocuments(request: DmCreateRequestDTO) {
        return this.angularDataService.saveMultipleDmDocuments(request).pipe(map(result => result.body));
    }

    linkDmAttachmentToRi(request: DmAttachmentToRiLinkRequestDTO) {
        return this.angularDataService.linkDmAttachmentToRi(request).pipe(map(result => result.body));
    }

    documentProcessToNextStatus(request: DmDocumentRequestDTO): Observable<DmDocumentNextStatusResponseDTO> {
        return this.angularDataService.documentProcessToNextStatus(request).pipe(map(result => result.body));
    }

    documentLoadProcessedChildDocuments(request: DmLoadProcessedChildDocumentsRequestDTO) {
        return this.angularDataService.documentLoadProcessedChildDocuments(request).pipe(map(result => result.body));
    }

    getDmRecord(request: DmRecordGetRequestDTO) {
        return this.angularDataService.getDmRecord(request).pipe(map(result => result.body));
    }

    lockRecord(request: RecordLockingRequestDTO) {
        return this.angularDataService.lockRecord(request).pipe(map(result => result.body));
    }

    recordLockStatus(request: RecordLockingRequestDTO) {
        return this.angularDataService.recordLockStatus(request).pipe(map(result => result.body));
    }
    
    updateRecordLockWithNewSession(request: RecordLockingRequestDTO) {
        return this.angularDataService.updateRecordLockWithNewSession(request).pipe(map(result => result.body));
    }

    documentReverse(request: DmDocumentReverseRequestDTO) {
        return this.angularDataService.documentReverse(request).pipe(map(result => result.body));
    }

    getSupplierDefaultContacts(request: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(request).pipe(map(result => result.body));
    }

    reassignDmDocument(request: ReassignDmRequestDTO) {
        return this.angularDataService.reassignDmDocument(request).pipe(map(result => result.body));
    }

    unlockDocument(request: DmRecordGetRequestDTO, cleanUp: boolean = false) {
        return this.angularDataService.unlockDocument(request, false).pipe(map(result => result.body));
    }

    uploadDmDocumentFileAndGetUploadedFileInfo(file: File, documentStoredAs: DocumentStoredAsType, businessUnit: string) {
        return this.angularDataService.uploadDmDocumentFileAndGetUploadedFileInfo(file, documentStoredAs, businessUnit).pipe(map(result => result.body));
    }

    getSavedCustomElementDataForDM(request: DmCustomDataGetRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForDM(request).pipe(map(result => result.body));
    }

    getAllCustomElements(request: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(request).pipe(map(result => result.body));
    }

    updateRecordsToElementsRelation(request: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(request).pipe(map(result => result.body));
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemoText(request).pipe(map(result => result.body));
    }

    saveCustomElementDataForDM(request: DmCustomDataSaveRequestDTO) {
        return this.angularDataService.saveCustomElementDataForDM(request).pipe(map(result => result.body));
    }

    validateDmDocumentReassignmentUser(request: PortalRequestDTO) {
        return this.angularDataService.validateDmDocumentReassignmentUser(request);
    }
    
    validateLoginId(request: NcBaseDTO, hideLoadPanel: boolean): Observable<ValidationAssignToDataResponseDTO> {
        return this.angularDataService.validateLoginId(request, hideLoadPanel).pipe(map(result => result.body));
    }
}