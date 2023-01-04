// LINT_TAG 7D2CFFAB7C44DA7F66957C101D21DC5BFCF2474649BD8EAEEAE38175696053C1
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class ApqTypeCommentsService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    getMemoText(params) {
      return this.angularDataService.getMemo(params).pipe(map(response => response.body));
  }
}
