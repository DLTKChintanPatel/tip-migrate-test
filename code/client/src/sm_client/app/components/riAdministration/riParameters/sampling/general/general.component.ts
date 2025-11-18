import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from '../../../../../services/navigation.service';
import { GeneralService } from './general.service';
import { RiParametersDomain } from '../../riParameters.domain';
import { RiParametersCommonController } from '../../riParametersCommon.controller';
import { RiParametersService } from '../../riParameters.service';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'ri-parameters-general',
    templateUrl: './general.html',
    standalone: true,
    imports: [
        FormsModule,
        TipTrimSpaceModule,
        CommonModule,
        TipAttributeDirectivesModule,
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
            riParametersService: RiParametersService, router: Router) {
        super("general", riParametersService, riParametersDomain, tipSharedService, router);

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
