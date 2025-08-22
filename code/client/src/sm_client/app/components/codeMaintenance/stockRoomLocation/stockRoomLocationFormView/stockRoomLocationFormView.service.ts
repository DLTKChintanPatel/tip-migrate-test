// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GtStockRoomRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtStockRoomRequestDTO.model';
import { GtTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtTypeRequestDTO.model';
import { GtLocationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationRequestDTO.model';

@Injectable({
    providedIn: 'root',
})
  
export class StockRoomLocationFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    listStockRoom(params : GtStockRoomRequestDTO) {
        return this.angularDataService.listStockRoomCM(params).pipe(
            map(response => response.body)
        );
    }

    getGTTypeList(params : GtTypeRequestDTO) {
        return this.angularDataService.getGTTypeListCM(params).pipe(
            map(response => response.body)
        );
    }

    saveUpdateStockRoomLocation(params: GtLocationRequestDTO) {
        return this.angularDataService.saveUpdateStockRoomLocation(params).pipe(
            map(response => response.body)
        );
    }
}

