'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GtStockRoomRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtStockRoomRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class StockroomService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteStockRoom(params: GtStockRoomRequestDTO) {
    return this.angularDataService.deleteStockRoom(params).pipe(
      map(response => response.body)
    );
  }

}
