// src/sm_client/app/common/dataservice/angular-data-service.interface.ts

import { Observable } from "rxjs";
import { CorrectiveActionRequestDTO } from "./dto/correctiveActionRequestDTO.model";
import { CaCreateOrUpdateRequestDTO } from "./dto/caCreateOrUpdateRequestDTO.model";
import { NonconformanceGetRequestDTO } from "./dto/nonconformanceGetRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "./dto/supplierDefaultContactRequestDTO.model";
import { SupplierNameRequestDTO } from "./dto/supplierNameRequestDTO.model";
import { PartNumberRequestDTO } from "./dto/partNumberRequestDTO.model";
import { ItemMasterRequestDTO } from "./dto/itemMasterRequestDTO.model";
import { WorkOrderRequestDTO } from "./dto/workOrderRequestDTO.model";
import { WorkCenterListRequestDTO } from "./dto/workCenterListRequestDTO.model";
import { CaLinkedDocumentListRequestDTO } from "./dto/caLinkedDocumentListRequestDTO.model";
import { LocationCodeRequestDTO } from "./dto/locationCodeRequestDTO.model";
import { CaFactoryCodeRequestDTO } from "./dto/caFactoryCodeRequestDTO.model";
import { CaAssociatedPartsListRequestDTO } from "./dto/caAssociatedPartsListRequestDTO.model";
import { CaAssociatedPartsRequestDTO } from "./dto/caAssociatedPartsRequestDTO.model";
import { BaseRequestDTO } from "./dto/baseRequestDTO.model";
import { PartCriticalityCodeListRequestDTO } from "./dto/partCriticalityCodeListRequestDTO.model";
import { NclineListDTO } from "./dto/nclineListDTO.model";
import { ChProductComplaintListDTO } from "./dto/chProductComplaintListDTO.model";
import { FmeTaskPlanSaveRequestDTO } from "./dto/fmeTaskPlanSaveRequestDTO.model";
import { RskTaskPlanSaveRequestDTO } from "./dto/rskTaskPlanSaveRequestDTO.model";
import { CmCreateOrUpdateRequestDTO } from "./dto/cmCreateOrUpdateRequestDTO.model";
import { LocationCodeListRequestDTO } from "./dto/locationCodeListRequestDTO.model";
import { DmWhereUsedRequestDTO } from "./dto/dmWhereUsedRequestDTO.model";

export interface IAngularDataService {
	saveCaIdentification(params: CaCreateOrUpdateRequestDTO): Observable<any>;
	getNcRecord(request: NonconformanceGetRequestDTO, hideLoadPanel: boolean): Observable<any>;
	getSupplierDefaultContacts(request: SupplierDefaultContactRequestDTO): Observable<any>;
	getSupplierName(params: SupplierNameRequestDTO): Observable<any>;
	validatePO(params: PartNumberRequestDTO): Observable<any>;
	getItemMaster(params: ItemMasterRequestDTO): Observable<any>;
	getWorkOrder(params: WorkOrderRequestDTO): Observable<any>;
	findWorkCenterList(request: WorkCenterListRequestDTO): Observable<any>;
	getCaLinkedDocumentList(params: CaLinkedDocumentListRequestDTO): Observable<any>;
	getLocationCodeList(params: LocationCodeRequestDTO): Observable<any>;
	getCaFactoryCodes(params: CaFactoryCodeRequestDTO): Observable<any>;
	getCaAssociatedPartNumbersList(params: CaAssociatedPartsListRequestDTO): Observable<any>;
	saveCaAssociatedPartNumber(params: any): Observable<any>;
	deleteCaAssociatedPartNumber(params: CaAssociatedPartsRequestDTO): Observable<any>;
	getFracasIdentifierList(request: BaseRequestDTO): Observable<any>;
	listPartCriticalities(params: PartCriticalityCodeListRequestDTO): Observable<any>;
	saveCaDiscrepancy(params: PartCriticalityCodeListRequestDTO): Observable<any>;
	saveNcDiscrepancy(request: NclineListDTO): Observable<any>;
	saveChProductComplaint(params: ChProductComplaintListDTO): Observable<any>;
	saveFmeTaskPlans(request: FmeTaskPlanSaveRequestDTO): Observable<any>;
	saveRskTaskPlans(params: RskTaskPlanSaveRequestDTO): Observable<any>;
	saveOrUpdateCmRecord(params: CmCreateOrUpdateRequestDTO): Observable<any>;
	getLocationFactoryRelList(params: LocationCodeListRequestDTO): Observable<any>;
	getLocationWorkCenterRelList(params: LocationCodeListRequestDTO): Observable<any>;
	updateDmWhereUsedList(params: DmWhereUsedRequestDTO): Observable<any>;
    getCaRecord(params: CorrectiveActionRequestDTO, hideLoadPanel?: boolean): Observable<any>; // Replace `any` with your real types
}
