'use strict';

import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {AngularDataService} from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CodeusageService } from './codeusage.service';
import {RiParametersDomain} from '../riParameters.domain';

import { RiParametersCommonController } from '../riParametersCommon.controller';
import { RiParametersService } from '../riParameters.service';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';
import { TipTrimSpaceDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.directive';


@Component({
	selector: 'ri-parameters-code-usage',
	templateUrl: './codeusage.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrueFalseValueDirective,
        TipTrimSpaceDirective
    ]
})
export class Codeusage extends RiParametersCommonController implements OnInit, OnDestroy {
    codeusageService: CodeusageService;
    domain: RiParametersDomain;
    angularDataService: AngularDataService;
    frcDefectCodeFailCritOptions: { id: string; name: string; }[];
   
    constructor(codeusageService: CodeusageService, 
            riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService,
            riParametersService: RiParametersService, router: Router) {
        super("codeusage", riParametersService, riParametersDomain, tipSharedService, router);

        this.codeusageService = codeusageService;

        this.domain = riParametersDomain;
        this.angularDataService = tipSharedService.angularDataService;

        this.vari = this.angularDataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
        this.frcDefectCodeFailCritOptions = [ {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    defaultShortValueUsed () {
        if (this.domain.currentSelectedRevision.allowAutoGenTraceCode == 'T' && this.domain.currentSelectedRevision.traceCodeMethod == 'S' && !this.domain.currentSelectedRevision.lastShortValueUsed) {
            this.domain.currentSelectedRevision.lastShortValueUsed = 'AAAAA';
        }
    }
}
