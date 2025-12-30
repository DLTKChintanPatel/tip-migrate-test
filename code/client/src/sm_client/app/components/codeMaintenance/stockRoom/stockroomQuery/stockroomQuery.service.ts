'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GtStockRoomRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtStockRoomRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class StockroomQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  listStockRoomCM(params: GtStockRoomRequestDTO) {
    return this.angularDataService.listStockRoomCM(params).pipe(
      map(response => response.body)
    );
  }

}
