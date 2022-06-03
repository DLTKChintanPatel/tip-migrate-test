// LINT_TAG 2C68FDE0621E29228867705885432AB321CFD22C873F29906193449A5839088B
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class DefectCodeService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }
}
