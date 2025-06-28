'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../../../common/dataservice/angularDataService.service';
@Injectable({
    providedIn: 'root',
})

export class CaTypeCommentsService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    getMemoText(params) {
        return this.angularDataService.getMemo(params).pipe(map(response => response.body));
    }
}
