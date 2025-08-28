// LINT_TAG 810ED18D6F5877D09D3DF44889A751752C998FA5FE4D548C965C212BECC7C593
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// TODO: Fix hlog import - import $log from "hlog";
import { DxChartModule } from 'devextreme-angular/ui/chart';
import { DxChartComponent } from 'devextreme-angular';
import { TipSharedService } from '../../../../../sharedTools/tipSharedService.service';
import { SpcPastResultsDomain } from '../spcPastResults.domain';
import { SpcPastResultsDetailsComponent } from './spcPastResultsDetails.component';
import { SpcPastResultsDetailsService } from './spcPastResultsDetails.service';
import { NavigationService } from '../../../../../services/navigation.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Component({
    selector: 'spc-past-results-details-non-standalone',
    templateUrl: './spcPastResultsDetails.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxChartModule
    ]
})
export class SpcPastResultsDetailsNonStandaloneComponent extends SpcPastResultsDetailsComponent implements OnInit, OnDestroy {
    
    constructor(spcPastResultsDetailsService: SpcPastResultsDetailsService, angularDataService: AngularDataService, spcPastResultsDomain: SpcPastResultsDomain, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super(spcPastResultsDetailsService, angularDataService, spcPastResultsDomain, navigationService, tipSharedService);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
    }
}
