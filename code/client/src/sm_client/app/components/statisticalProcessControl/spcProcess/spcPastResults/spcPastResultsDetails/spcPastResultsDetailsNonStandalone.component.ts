'use strict';
import { Component, OnDestroy, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import { DxChartModule } from 'devextreme-angular/ui/chart';
import { DxChartComponent } from 'devextreme-angular';
import { TipSharedService } from '../../../../../sharedTools/tipSharedService.service';
import { SpcPastResultsDomain } from '../spcPastResults.domain';
import { SpcPastResultsDetailsComponent } from './spcPastResultsDetails.component';
import { SpcPastResultsDetailsService } from './spcPastResultsDetails.service';
import { NavigationService } from '../../../../../services/navigation.service';
import { Router } from '@angular/router';import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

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
    
    constructor(spcPastResultsDetailsService: SpcPastResultsDetailsService, angularDataService: AngularDataService, spcPastResultsDomain: SpcPastResultsDomain, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router, cdr: ChangeDetectorRef) {
        super(spcPastResultsDetailsService, angularDataService, spcPastResultsDomain, navigationService, tipSharedService, router, cdr);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
    }
}
