'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class DocumentViewerService {

  constructor(private angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getDmPwAdmin(params: pwAdminRequestDTO) {
    return this.angularDataService.getDmPwAdmin(params).pipe(map(result => result.body));
  }
}
