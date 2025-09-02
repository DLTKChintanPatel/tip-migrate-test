'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class ChTypePopupService {

    constructor(public angularDataService: AngularDataService) {
    }

    getPopupListData(params) {
      return this.angularDataService.getPopupListData(params).pipe(map(response => response.body));
    }
}
