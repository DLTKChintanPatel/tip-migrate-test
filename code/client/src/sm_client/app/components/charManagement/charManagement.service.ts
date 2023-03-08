// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../common/dataservice/angularDataService.service';
import { BaseRequestDTO } from '../../common/dataservice/dto/baseRequestDTO.model';
import { CharManagementActivePartNumRelListRequestDTO } from '../../common/dataservice/dto/charManagementActivePartNumRelListRequestDTO.model';
import { CharManagementAllBubblesRequestDTO } from '../../common/dataservice/dto/charManagementAllBubblesRequestDTO.model';
import { CharManagementDrawingUploadRequestDTO } from '../../common/dataservice/dto/charManagementDrawingUploadRequestDTO.model';
import { CharManagementSaveRequestDTO } from '../../common/dataservice/dto/charManagementSaveRequestDTO.model';


@Injectable({
  providedIn: 'root',
})

export class CharManagementService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }
  saveOrUpdateCharManagement(params: CharManagementSaveRequestDTO) {
    return this.angularDataService.saveOrUpdateCharManagement(params).pipe(
      map(response => response.body)
    );
  }

  updateCharManagementDrawing(file, additionalAttributes: CharManagementDrawingUploadRequestDTO) {
    return this.angularDataService.updateCharManagementDrawing(file, additionalAttributes).pipe(
      map(response => response.body)
    );
  }

  getCharManagementActivePartNumRelList(params: CharManagementActivePartNumRelListRequestDTO) {
    return this.angularDataService.getCharManagementActivePartNumRelList(params).pipe(
      map(response => response.body)
    );
  }

  getCharManagementAllBubbles(params: CharManagementAllBubblesRequestDTO) {
    return this.angularDataService.getCharManagementAllBubbles(params).pipe(
      map(response => response.body)
    );
  }

}
