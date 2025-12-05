'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class GenericHistoryService {

    constructor(public angularDataService: AngularDataService) {
    }

    getMemo(request) {
      return this.angularDataService.getMemo(request).pipe(map(response => response.body));
  }

}
