'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {ClauseCodeUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/clauseCodeUpdateRequestDTO.model";
import {MemoRequestDTO} from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { FeatureFlagService } from "src/sm_client/app/common/featureFlag/featureFlag.service";
import { FeatureFlagKeys } from "src/sm_client/app/common/featureFlag/feature-flag-keys";

@Injectable({
    providedIn: 'root',
})

export class RiClauseFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService, private featureFlagService: FeatureFlagService) {
        this.angularDataService = angularDataService;
    }

    saveOrUpdateClauseCode(params: ClauseCodeUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateClauseCode(params)
            .pipe(map(response => response.body));
    }

    getMemoText(params: MemoRequestDTO) {
        // Bug 2703807: when the flag is ON, pass hideLoadPanel = false so the load panel is shown while the
        // comments memo is fetched, giving the user clear feedback instead of an empty editor that fills in
        // silently. Flag OFF => original behavior (getMemo default hideLoadPanel = true).
        const hideLoadPanel = !this.featureFlagService.isEnabled(FeatureFlagKeys.RI_2703807);
        return this.angularDataService.getMemo(params, hideLoadPanel)
            .pipe(map(response => response.body));
    }
}

