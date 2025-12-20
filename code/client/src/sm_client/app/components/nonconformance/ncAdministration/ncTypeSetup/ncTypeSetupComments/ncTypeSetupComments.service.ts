'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class NcTypeSetupCommentsService {

    constructor(public angularDataService: AngularDataService) {
    }

    getMemo(params) {
      return this.angularDataService.getMemo(params).pipe(map(response => response.body));
    }
}
