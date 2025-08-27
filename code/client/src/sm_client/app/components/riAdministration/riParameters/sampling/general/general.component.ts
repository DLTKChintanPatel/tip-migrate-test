// LINT_TAG 73044CD61BB74194453CFAE70F8D74A9F5A086960EAC24EE9166F255294B933F
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from '../../../../../services/navigation.service';
import { GeneralService } from './general.service';
import { RiParametersDomain } from '../../riParameters.domain';
import { RiParametersCommonController } from '../../riParametersCommon.controller';
import { RiParametersService } from '../../riParameters.service';

@Component({
    selector: 'ri-parameters-general',
    templateUrl: './general.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ]
})
export class General extends RiParametersCommonController implements OnInit, OnDestroy {
    generalService: GeneralService;
    domain: RiParametersDomain;
    navigationService: NavigationService;
    checkBoxes: string[];
    ncStatusRateOptions: string[];

    constructor(generalService: GeneralService,
            riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService,
            riParametersService: RiParametersService) {
        super("general", riParametersService, riParametersDomain, tipSharedService);

        this.generalService = generalService;
        this.domain = riParametersDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.checkBoxes = [
            'insertAutoSamp',
            'allowAllNcSamp',
            'activateSamplingOverride'
    ];
        this.ncStatusRateOptions = ['WA','WCL','CLS'];
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
}
