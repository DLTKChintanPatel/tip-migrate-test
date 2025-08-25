// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {AngularDataService} from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CodeusageService } from './codeusage.service';
import {RiParametersDomain} from '../riParameters.domain';

import { RiParametersCommonController } from '../riParametersCommon.controller';
import { RiParametersService } from '../riParameters.service';

@Component({
	selector: 'ri-parameters-code-usage',
	templateUrl: './codeusage.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],  })
export class Codeusage extends RiParametersCommonController implements OnInit, OnDestroy {
    codeusageService: CodeusageService;
    domain: RiParametersDomain;
    angularDataService: AngularDataService;
    frcDefectCodeFailCritOptions: { id: string; name: string; }[];
   
    constructor(codeusageService: CodeusageService, 
            riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService,
            riParametersService: RiParametersService) {
        super("codeusage", riParametersService, riParametersDomain, tipSharedService);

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
