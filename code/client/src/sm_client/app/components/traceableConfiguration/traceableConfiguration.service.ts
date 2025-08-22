// LINT_TAG C8E087813FD6DBBA7A78B237BCDB4C0B6A4B4C756CEC098D07C2115908C44874
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { FindFormAssetNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormAssetNumberRequestDTO.model";
import { GtAssetToStockRoomDTO } from "src/sm_client/app/common/dataservice/dto/gtAssetToStockRoomDTO.model";
import { GtLocationRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtLocationRequestDTO.model";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import { SFEClockRequestDTO } from "src/sm_client/app/common/dataservice/dto/sfeClockRequestDTO.model";
import { StockRoomValidationRequestDTO } from "src/sm_client/app/common/dataservice/dto/stockRoomValidationRequestDTO.model";
import { ToolNumLookUpRequestDTO } from "src/sm_client/app/common/dataservice/dto/toolNumLookUpRequestDTO.model";
import { TcCheckUlValidationRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcCheckUlValidationRequestDTO.model";
import { Observable } from "rxjs";
import { TcCheckUlValidationResponseDTO } from "src/sm_client/app/common/dataservice/dto/tcCheckUlValidationResponseDTO.model";

@Injectable({
    providedIn: 'root' 
  })
export class TraceableConfigurationService {
    constructor ( public angularDataService: AngularDataService ){}

    tcUlCompletionValidation ( params: TcCheckUlValidationRequestDTO ): Observable<TcCheckUlValidationResponseDTO> {
        return this.angularDataService.tcUlCompletionValidation(params).pipe(map(response => response.body));
    }

    getTcShelfLifeUpdateData(params) {
        return this.angularDataService.getTcShelfLifeUpdateData(params).pipe(map(response => response.body));
    }

    getLatestInventoryShelfLifeData(params) {
        return this.angularDataService.getLatestInventoryShelfLifeData(params).pipe(map(response => response.body));
    }

    updateInventoryFromTC(params) {
       return this.angularDataService.updateInventoryFromTC(params).pipe(map(response => response.body));
    }

    getTcmInventoryListByInventories(params) {
        return this.angularDataService.getTcmInventoryListByInventories(params).pipe(map(response => response.body));
    }

    getValidationResultForUpplorLevel (params ) {
        return this.angularDataService.getValidationResultForUpplorLevel(params).pipe(map(response => response.body));
    }

    getSnProcReportTypeList ( ) {
        return this.angularDataService.getSnProcReportTypeList().pipe(map(response => response.body));
    }

    getSnSetup () {
        return this.angularDataService.getSnSetup().pipe(map(response => response.body));
    }

    getSnPwAdmin (params: pwAdminRequestDTO) {
        return this.angularDataService.getSnPwAdmin(params).pipe(map(response => response.body));
    }

    getTcmImSetup (params: BaseRequestDTO) {
        return this.angularDataService.getTcmImSetup(params).pipe(map(response => response.body));
    }

    findAssetNumberList (params: FindFormAssetNumberRequestDTO) {
        return this.angularDataService.findAssetNumberList(params);
    }

    getAssetToStockRoomLocationRelList (params: GtAssetToStockRoomDTO) {
        return this.angularDataService.getAssetToStockRoomLocationRelList(params).pipe(map(response => response.body));
    }

    getSfeClockState (parmas?: SFEClockRequestDTO ) {
        return this.angularDataService.getSfeClockState();
    }

    toolNumLookUp (params: ToolNumLookUpRequestDTO) {
        return this.angularDataService.toolNumLookUp(params).pipe(map(response => response.body));;
    }

    validateStockRoomLocation (params: StockRoomValidationRequestDTO) {
        return this.angularDataService.validateStockRoomLocation(params).pipe(map(response => response.body));
    }

    listStockRoomLocation (params: GtLocationRequestDTO) {
        return this.angularDataService.listStockRoomLocation(params);
    }

}

