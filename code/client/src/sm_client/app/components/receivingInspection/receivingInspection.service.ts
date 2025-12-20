// LINT_TAG FCD26CB87D6AB5F6A69422C04D475CC979740B722262B29B6625B0AD847583D
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { InspectionMemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/inspectionMemoRequestDTO.model";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { PartStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/partStatusRequestDTO.model";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import { RecordLockingRequestDTO } from "src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model";
import { RICriteriaAuxRequestDTO } from "src/sm_client/app/common/dataservice/dto/rICriteriaAuxRequestDTO.model";
import { RICriteriaRequestDTO } from "src/sm_client/app/common/dataservice/dto/rICriteriaRequestDTO.model";
import { RiCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/riCustomDataGetRequestDTO.model";
import { RiCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/riCustomDataSaveRequestDTO.model";
import { RIFirstArticleResponseDTO } from "src/sm_client/app/common/dataservice/dto/rIFirstArticleResponseDTO.model";
import { RIIdentificationRecordDTO } from "src/sm_client/app/common/dataservice/dto/rIIdentificationRecordDTO.model";
import { RIIdentificationRequestDTO } from "src/sm_client/app/common/dataservice/dto/rIIdentificationRequestDTO.model";
import { RIInspectSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/rIInspectSaveRequestDTO.model";
import { RiMasterSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/riMasterSaveRequestDTO.model";
import { RiSkipLotRequestDTO } from "src/sm_client/app/common/dataservice/dto/riSkipLotRequestDTO.model";
import { RITransactListRequestDTO } from "src/sm_client/app/common/dataservice/dto/rITransactListRequestDTO.model";
import { SiCreateBeginRequestDTO } from "src/sm_client/app/common/dataservice/dto/siCreateBeginRequestDTO.model";
import { SpcCriteriaListRequestDTO } from "src/sm_client/app/common/dataservice/dto/spcCriteriaListRequestDTO.model";
import { SpcNumResultsRegisterRequestDTO } from "src/sm_client/app/common/dataservice/dto/spcNumResultsRegisterRequestDTO.model";
import { SpcSessionUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/spcSessionUpdateRequestDTO.model";
import { SpcSetupListRequestDTO } from "src/sm_client/app/common/dataservice/dto/spcSetupListRequestDTO.model";
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import { UpdateAssociatedInventoriesRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAssociatedInventoriesRequestDTO.model";
import { UpdateSiRecordTotalQtyRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateSiRecordTotalQtyRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { RiResultSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/riResultSaveRequestDTO.model";
import { AgentsInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsInfoRequestDTO.model";
import { LocationCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model";
import { GetTotalNcQtyForLinkedNCRequestDTO } from "src/sm_client/app/common/dataservice/dto/getTotalNcQtyForLinkedNCRequestDTO.model";
import { AllCombineAttachmentRequestDTO } from "src/sm_client/app/common/dataservice/dto/allCombineAttachmentRequestDTO.model";
import { Observable } from "rxjs";
import { RiCustomDataGetResponseDTO } from "../../common/dataservice/dto/riCustomDataGetResponseDTO.model";
import { MemoResponseDTO } from "../../common/dataservice/dto/memoResponseDTO.model";
import { CombineAttachmentResponseDTO } from "../../common/dataservice/dto/combineAttachmentResponseDTO.model";
import { SiPwAdminResponseDTO } from "../../common/dataservice/dto/siPwAdminResponseDTO.model";
import { RiPwadminResponseDTO } from "../../common/dataservice/dto/riPwadminResponseDTO.model";

@Injectable({
    providedIn: 'root',
  })
export class ReceivingInspectionService {
    constructor(public angularDataService: AngularDataService) {}

    updateRiIdentificationRecord(params: RIIdentificationRecordDTO) {

       return this.angularDataService.updateRiIdentificationRecord(params).pipe(map(response => response.body));
    }

    saveRITransactList(params: RITransactListRequestDTO) {

        return this.angularDataService.saveRITransactList(params).pipe(map(response => response.body));
    }

    getRiCriteriaList(params: RICriteriaRequestDTO) {

       return this.angularDataService.getRiCriteriaList(params).pipe(map(response => response.body));
    }

    getMemoText(params: MemoRequestDTO): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemoText(params).pipe(map(response => response.body));
    }

    getRiInstructionMemoText(params: InspectionMemoRequestDTO ) {

        return this.angularDataService.getRiInstructionMemoText(params).pipe(map(response => response.body));
    }

    getRIIdent(params: RIIdentificationRequestDTO): Observable<RIIdentificationRecordDTO> {
        return this.angularDataService.getRIIdent(params).pipe(map(response => response.body));
    }

    riGetRiFirstArticle(params: RICriteriaAuxRequestDTO) {

        return this.angularDataService.riGetRiFirstArticle(params).pipe(map(response => response.body));
    }

    riSaveRiFirstArticle(params: RIFirstArticleResponseDTO) {

        return this.angularDataService.riSaveRiFirstArticle(params).pipe(map(response => response.body));
    }

    saveRiResult(params: RiResultSaveRequestDTO) {
        return this.angularDataService.saveRiResult(params).pipe(map(response => response.body));
    }

    saveRiMaster(params: RiMasterSaveRequestDTO) {

        return this.angularDataService.saveRiMaster(params).pipe(map(response => response.body));
    }

    riGetPurchasingDetail(params: RICriteriaAuxRequestDTO) {

        return this.angularDataService.riGetPurchasingDetail(params).pipe(map(response => response.body));
    }

    riReverseRiRecord(params: RIIdentificationRequestDTO) {

       return this.angularDataService.riReverseRiRecord(params).pipe(map(response => response.body));
    }

    saveOrUpdateSpcSession(request: SpcSessionUpdateRequestDTO) {

        return this.angularDataService.saveOrUpdateSpcSession(request).pipe(map(response => response.body));
    }

    registerSpcNumResults(request: SpcNumResultsRegisterRequestDTO) {

        return this.angularDataService.registerSpcNumResults(request).pipe(map(response => response.body));
    }

    getSpcSetup(request: SpcSetupListRequestDTO) {
        return this.angularDataService.getSpcSetup(request).pipe(map(response => response.body));
    }

    listSpcCriteria(request: SpcCriteriaListRequestDTO) {

        return this.angularDataService.listSpcCriteria(request).pipe(map(response => response.body));
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {

       return this.angularDataService.getAllCustomElements(params).pipe(map(response => response.body));
    }

    updateRecordsToElementsRelation ( params: EnableCustomDataCaptureRequestDTO ) {

        return this.angularDataService.updateRecordsToElementsRelation(params).pipe(map(response => response.body));
    }

    getSavedCustomElementDataForRi (params: RiCustomDataGetRequestDTO): Observable<RiCustomDataGetResponseDTO> {
       return this.angularDataService.getSavedCustomElementDataForRi(params).pipe(map(response => response.body));
    }

    saveCustomElementDataForRi (params: RiCustomDataSaveRequestDTO) {

        return this.angularDataService.saveCustomElementDataForRi(params).pipe(map(response => response.body));
    }

    validateInspectionCompleteForInventoryList (params) {

       return this.angularDataService.validateInspectionCompleteForInventoryList(params).pipe(map(response => response.body));
    }

    getRiPwAdmin (params: pwAdminRequestDTO): Observable<RiPwadminResponseDTO> {
        return this.angularDataService.getRiPwAdmin(params).pipe(map(response => response.body));
    }

    getItemMaster(params: ItemMasterRequestDTO) {

        return this.angularDataService.getItemMaster(params).pipe(map(response => response.body));
    }

    getSupplierName(params: SupplierNameRequestDTO) {
      return this.angularDataService.getSupplierName(params).pipe(map(response => response.body));
    }

    getPartStatusRecord(params: PartStatusRequestDTO) {
        return this.angularDataService.getPartStatusRecord(params).pipe(map(response => response.body));
    }

    unLockRecord(params: RecordLockingRequestDTO, sync: boolean) {
        return this.angularDataService.unLockRecord(params, sync).pipe(map(response => response.body));
    }

    updateRecordLockWithNewSession(params: RecordLockingRequestDTO) {
        return this.angularDataService.updateRecordLockWithNewSession(params).pipe(map(response => response.body));
    }

    getCurrentDBTime() {
        return this.angularDataService.getCurrentDBTime();
    }

    getSIConfig(params: SiCreateBeginRequestDTO) {
        return this.angularDataService.getSIConfig(params).pipe(map(response => response.body));
    }

    getSiPwAdmin(params: pwAdminRequestDTO): Observable<SiPwAdminResponseDTO> {
        return this.angularDataService.getSiPwAdmin(params).pipe(map(response => response.body));
    }

    lockRecord(params: RecordLockingRequestDTO) {
        return this.angularDataService.lockRecord(params).pipe(map(response => response.body));
    }

    recordLockStatus(params: RecordLockingRequestDTO) {
        return this.angularDataService.recordLockStatus(params).pipe(map(response => response.body));
    }

    updateAssociatedInventories(params: UpdateAssociatedInventoriesRequestDTO) {
        return this.angularDataService.updateAssociatedInventories(params).pipe(map(response => response.body));
    }

    updateSiRecordTotalQty(params: UpdateSiRecordTotalQtyRequestDTO) {
        return this.angularDataService.updateSiRecordTotalQty(params).pipe(map(response => response.body));
    }

    riSaveRiCriteriaList(params: RIInspectSaveRequestDTO) {
        return this.angularDataService.riSaveRiCriteriaList(params).pipe(map(response => response.body));
    }

    skipRiInspect(params: RiSkipLotRequestDTO) {
        return this.angularDataService.skipRiInspect(params).pipe(map(response => response.body));
    }

    getSnSetup() {
        return this.angularDataService.getSnSetup().pipe(map(response => response.body));
    }

    getAgentInfo(params: AgentsInfoRequestDTO) {
        return this.angularDataService.getAgentsInfo(params).pipe(map(response => response.body));
    }

    getLocationFactoryRelList(params: LocationCodeListRequestDTO) {
        return this.angularDataService.getLocationFactoryRelList(params).pipe(map(response => response.body));
    }

    getLinkedNCCount ( params: GetTotalNcQtyForLinkedNCRequestDTO ) {
        return this.angularDataService.getLinkedNCCount(params).pipe(
            map(response => response.body)
        );
    }

    getCombinedAttachmentGrp(params: AllCombineAttachmentRequestDTO): Observable<CombineAttachmentResponseDTO> {
        return this.angularDataService.getCombinedAttachmentGrp(params).pipe(map(response => response.body))
    }

    getPurchasingDetailsColumns(lang: Map<string, string> ) {
        let columns: Array<TipGridColumn> = [ {
            "alignment": 'center',
            "dataField": 'clauseCode',
            "caption":   lang['CLAUSE_ID']
        },
        {
				"id":	'receivingInspectionGrid1',
            "alignment": 'center',
            "dataField": 'clauseDesc',
            "caption":   lang['DESCRIPTION']
        },
        ];
        return columns;
    }

    getModifyKeyDataColumns(lang: Map<string, string> ) {
        let columns: Array<TipGridColumn> = [ {
            "alignment":        "center",
            "dataField":        "beginningSn",
            "caption":          lang['SERIAL_NUMBER'],
            "allowEditing":     true,
            "editCellTemplate": "keyDataSerialNumberEditTemplate"
        },
        {
				"id":	'receivingInspectionGrid2',
            "alignment":        "center",
            "dataField":        "dateCode",
            "caption":          lang['DATE_CODE'],
            "allowEditing":     true,
            "editCellTemplate": "keyDataDateCodeEditTemplate"
        },
        {
				"id":	'receivingInspectionGrid3',
            "alignment":        "center",
            "dataField":        "lotCode",
            "caption":          lang['LOT_CODE'],
            "allowEditing":     true,
            "editCellTemplate": "keyDataLotCodeEditTemplate"
        },
        {
				"id":	'receivingInspectionGrid4',
            "alignment":        "center",
            "dataField":        "heatCode",
            "caption":          lang['HEAT_CODE'],
            "allowEditing":     true,
            "editCellTemplate": "keyDataHeatCodeEditTemplate"
        },
        {
				"id":	'receivingInspectionGrid5',
            "alignment":        "center",
            "dataField":        "manufacturer",
            "caption":          lang['MANUFACTURER'],
            "allowEditing":     true,
            "cellTemplate":     "manufacturerViewTemplate",
            "editCellTemplate": "keyDataManufacturerEditTemplate"
        },
        {
				"id":	'receivingInspectionGrid6',
            "alignment":    "center",
            "dataField":    "manufacturerDesc",
            "caption":      lang['MANUFACTURER_DESCRIPTION'],
            "allowEditing": false
        }];
        return columns;
    }

    getRiInventoryGridColumns(lang: Map<string, string> ) {
        let columns: Array<TipGridColumn> = [ {
            "alignment": 'center',
            "dataField": 'inventoryItemNumber',
            "caption":   lang['INVENTORY_ITEM_NUMBER']
        }, {
            "alignment": 'center',
            "dataField": 'shelfLifeExpirationDate',
            "caption":   lang['SHELF_LIFE_EXPIRATION_DATE']
        }, {
            "alignment": 'center',
            "dataField": 'lotCode',
            "caption":   lang['LOT_CODE']
        }, {
            "alignment": 'center',
            "dataField": 'receiverNum',
            "caption":   lang['RECEIVER_NUMBER']
        }, {
            "alignment": 'center',
            "dataField": 'receiverShelfLife',
            "caption":   lang['SHELF_LIFE_EXPIRATION_DATE']
        }];
        return columns;
    }

}

