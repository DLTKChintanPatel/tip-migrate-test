'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GtLocationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtLocationRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class StockRoomLocationService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteStockRoomLocation(params: GtLocationRequestDTO) {
    return this.angularDataService.deleteStockRoomLocation(params).pipe(
      map(response => response.body)
    );
  }

}
