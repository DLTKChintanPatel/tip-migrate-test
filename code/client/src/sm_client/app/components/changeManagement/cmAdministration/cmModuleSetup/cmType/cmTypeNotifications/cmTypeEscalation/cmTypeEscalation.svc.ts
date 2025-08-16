// LINT_TAG 2E7C2E8E4B3AE72CD00DF09B24BB2770DE20BC68A5904C80C4B94023B1E66583
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../../../../common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class CmTypeEscalationService {
    constructor(public angularDataService: AngularDataService) { }
}