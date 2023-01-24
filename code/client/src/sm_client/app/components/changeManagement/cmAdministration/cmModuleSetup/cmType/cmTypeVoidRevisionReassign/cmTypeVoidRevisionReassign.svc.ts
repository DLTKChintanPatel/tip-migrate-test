// LINT_TAG 8317902AC9716BD721932F546016B5C559637BD7DBCF2CE064ED3D21D7A8D27B
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
export class CmTypeVoidRevisionReassignService {
    constructor (private angularDataService: AngularDataService) { }
}