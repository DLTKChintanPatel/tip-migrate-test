import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GtToolClassRequestDTO } from "src/sm_client/app/common/dataservice/dto/GtToolClassRequestDTO.model";
import { CopyWizardGtmasterRecordsSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/copyWizardGtmasterRecordsSaveRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { GetAssetStatusListRequestDTO } from "src/sm_client/app/common/dataservice/dto/getAssetStatusListRequestDTO.model";
import { GtAssetToStockRoomDTO } from "src/sm_client/app/common/dataservice/dto/gtAssetToStockRoomDTO.model";
import { GtCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtCustomDataGetRequestDTO.model";
import { GtCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtCustomDataSaveRequestDTO.model";
import { GtFedSupplyClassRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtFedSupplyClassRequestDTO.model";
import { GtFedSupplyCodeRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtFedSupplyCodeRequestDTO.model";
import { GtIndustrialSecClassRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtIndustrialSecClassRequestDTO.model";
import { GtLocationRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtLocationRequestDTO.model";
import { GtMasterDeleteReactivetDTO } from "src/sm_client/app/common/dataservice/dto/gtMasterDeleteReactiveDTO.model";
import { GtMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtMasterRequestDTO.model";
import { GtTypeGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtTypeGetRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { RecordLockingRequestDTO } from "src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model";

@Injectable({
    providedIn: 'root'
})
export class GtMasterService {
    constructor(private angularDataService: AngularDataService) {}

    saveCopyWizardGtMasterRecords(params: CopyWizardGtmasterRecordsSaveRequestDTO) {
        return this.angularDataService.saveCopyWizardGtMasterRecords(params).pipe(
            map(res => res.body)
        );
    }

    getGtType(params: GtTypeGetRequestDTO) {
        return this.angularDataService.getGtType(params).pipe(
            map(res => res.body)
        );
    }
    
    listAssetClassification( params: GtToolClassRequestDTO ) {
        return this.angularDataService.listAssetClassification(params);
    }
    
    getAssetStatusList( params: GetAssetStatusListRequestDTO ) {
        return this.angularDataService.getAssetStatusList(params);
    }
    
    listFederalSupplyCode( params: GtFedSupplyCodeRequestDTO ) {
        return this.angularDataService.listFederalSupplyCode(params).pipe(
            map(res => res.body)
        );
    }
    
    listFederalSupplyClassification( params: GtFedSupplyClassRequestDTO ) {
        return this.angularDataService.listFederalSupplyClassification(params).pipe(
            map(res => res.body)
        );
    }
    
    listIndustrialSecurityClassification( params: GtIndustrialSecClassRequestDTO ) {
        return this.angularDataService.listIndustrialSecurityClassification(params).pipe(
            map(res => res.body)
        );
    }
    
    deleteReactiveGtMaster(params: GtMasterDeleteReactivetDTO) {
        return this.angularDataService.deleteReactiveGtMaster(params).pipe(
            map(res => res.body)
        );
    }
    
    saveUpdateGTMaster(params: GtMasterRequestDTO) {
        return this.angularDataService.saveUpdateGTMaster(params).pipe(
            map(res => res.body)
        );
    }
    
    lockGtMaster(params: RecordLockingRequestDTO) {
        return this.angularDataService.lockGtMaster(params).pipe(
            map(res => res.body)
        );
    }
    
    unlockGtMaster(params: RecordLockingRequestDTO) {
        return this.angularDataService.unlockGtMaster(params).pipe(
            map(res => res.body)
        );
    }
    
    validateGtMaster(params: GtMasterRequestDTO) {
        return this.angularDataService.validateGtMaster(params).pipe(
            map(res => res.body)
        );
    }
    
    updateRecordsToElementsRelation(params: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(params).pipe(
            map(res => res.body)
        );
    }
    
    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params).pipe(
            map(res => res.body)
        );
    }
    
    getSavedCustomElementDataForGt(params: GtCustomDataGetRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForGt(params).pipe(
            map(res => res.body)
        );
    }
    
    getMemoText( params: MemoRequestDTO ) {
        return this.angularDataService.getMemoText(params).pipe(
            map(res => res.body)
        );
    }
    
    saveCustomElementDataForGt(params: GtCustomDataSaveRequestDTO) {
        return this.angularDataService.saveCustomElementDataForGt(params).pipe(
            map(res => res.body)
        );
    }
    
    updateRecordLockWithNewSession(params: RecordLockingRequestDTO) {
        return this.angularDataService.updateRecordLockWithNewSession(params).pipe(
            map(res => res.body)
        );
    }
    
    recordLockStatusWithValue(params: RecordLockingRequestDTO) {
        return this.angularDataService.recordLockStatusWithValue(params).pipe(
            map(res => res.body)
        );
    }
    
    listStockRoomLocation(params: GtLocationRequestDTO) {
        return this.angularDataService.listStockRoomLocation(params);
    }
    
    getAssetToStockRoomLocationRelList(params: GtAssetToStockRoomDTO) {
        return this.angularDataService.getAssetToStockRoomLocationRelList(params).pipe(
            map(res => res.body)
        );
    }
    
    getGTMasterRecord(params: GtMasterRequestDTO) {
        return this.angularDataService.getGTMasterRecord(params).pipe(
            map(res => res.body)
        );
    }


    getGtMasterListData(params: QueryRequestDTO) {
        return this.angularDataService.queryGtMaster(params).pipe(
            map(res => res.body)
        );
    }
}