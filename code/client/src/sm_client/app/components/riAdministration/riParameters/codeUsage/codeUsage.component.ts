// LINT_TAG E16412611EF5A80FA1C8F6C87B3D2F9C849ACB810DA669242CCE0786D371FE1E
'use strict';

import { Component, OnDestroy, OnInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import DataService from '../../../../common/dataservice/dataService';
import { CodeusageService } from './codeusage.service';
import {RiParametersDomain} from '../riParameters.domain';


import { RiParametersCommonController } from '../riParametersCommon.controller';

@Component({
	selector: 'ri-parameters-list',
	templateUrl: './codeusage.html'
  })
export class Codeusage extends RiParametersCommonController implements OnInit, OnDestroy {
    codeusageService: CodeusageService;
    domain: RiParametersDomain;
    dataService: DataService;
    vari: any[];
    frcDefectCodeFailCritOptions: { id: string; name: any; }[];
   
    constructor(codeusageService: CodeusageService, 
            riParametersDomain: RiParametersDomain, tipSharedService: TipSharedService) {
        super("codeusage", codeusageService, riParametersDomain, tipSharedService);

        this.codeusageService = codeusageService;

        this.domain = riParametersDomain;
        this.dataService = tipSharedService.dataService;

        this.vari = this.dataService.languageObject;
    }
    
    ngOnInit(): void {
        super.onInit();
        let self = this;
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
