// LINT_TAG 810ED18D6F5877D09D3DF44889A751752C998FA5FE4D548C965C212BECC7C593
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import $log from 'hlog';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../../sharedTools/tipSharedService.service';
import { SpcPastResultsDomain } from '../spcPastResults.domain';
import { SpcPastResultsDetailsComponent } from './spcPastResultsDetails.component';
import { SpcPastResultsDetailsService } from './spcPastResultsDetails.service';

// @Component({
//     selector: 'spc-past-results-details-non-standalone',
//     templateUrl: './spcPastResultsDetails.html',
// })
// export class SpcPastResultsDetailsNonStandaloneComponent extends SpcPastResultsDetailsComponent implements OnInit, OnDestroy {
    
//     constructor(spcPastResultsDetailsService : SpcPastResultsDetailsService, angularDataService: AngularDataService, spcPastResultsDomain: SpcPastResultsDomain, uiRouter: UIRouter, tipSharedService: TipSharedService, angularDataService: AngularDataService){
//         super(spcPastResultsDetailsService, angularDataService, spcPastResultsDomain, uiRouter,  tipSharedService, angularDataService);
    
//     }

//     ngOnDestroy(): void {
//         super.onDestroy();
//     }

//     ngOnInit(): void {
//         super.onInit();
//     }
// }

