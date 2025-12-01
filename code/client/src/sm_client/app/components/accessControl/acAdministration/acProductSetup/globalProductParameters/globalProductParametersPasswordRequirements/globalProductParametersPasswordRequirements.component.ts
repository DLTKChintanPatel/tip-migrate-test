import {Component, OnDestroy, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {TipSharedService} from 'src/sm_client/app/sharedTools/tipSharedService.service';
import {GlobalProductParametersCommonController} from "../globalProductParametersCommon.controller";
import {GlobalProductParametersDomain} from "../globalProductParameters.domain";
import { Router } from '@angular/router';
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@Component({
	selector: 'GPP-Password-Requirements',
	templateUrl: './globalProductParametersPasswordRequirements.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],    
})
export class GlobalProductParametersPasswordRequirementsComponent extends GlobalProductParametersCommonController implements OnInit, OnDestroy {
	domain: GlobalProductParametersDomain;

	constructor(globalProductParametersDomain: GlobalProductParametersDomain,
				tipSharedService: TipSharedService, router: Router) {
		super("globalProductParametersPasswordRequirements", globalProductParametersDomain, tipSharedService, router);
		this.domain = globalProductParametersDomain;
	}

	ngOnInit(): void {
		super.onInit();
		if ( !this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.gsetupSn) {
			this.getGSetup();
		}
	}

	ngOnDestroy(): void {
		super.onDestroy();
	}
}
