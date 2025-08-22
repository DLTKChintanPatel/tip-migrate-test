// LINT_TAG 6A2F2C936F32438ECF82F976DA8E17930AA3E654FA3D04543C2230F1DC2BB3D4
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Injectable({
    providedIn: 'root',
})
export class AcSecurityGroupService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
    saveOrUpdateSecurityGroup(params){
        return this.angularDataService.saveOrUpdateSecurityGroup(params).pipe(map(response => response.body ));
    }
	
}

