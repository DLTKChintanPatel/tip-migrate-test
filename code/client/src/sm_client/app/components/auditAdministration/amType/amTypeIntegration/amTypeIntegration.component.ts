'use strict';
import { SrValidStatus } from 'src/sm_client/app/common/dataservice/domain/srValidStatus.model';
import { CodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/codeRequestDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { STATUS_CODE_TYPE } from 'src/sm_client/app/components/common/enums-angular';
import { AmTypeService } from './../amType.service';
import { AmTypeDomain } from './../amType.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AmTypeCommonController } from './../amTypeCommon.controller';
import { AmTypeIntegrationService } from './amTypeIntegration.service';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'am-type-integration',
    templateUrl: './amTypeIntegration.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrimSpaceModule,
        TipAttributeDirectivesModule
    ]
})
export class AmTypeIntegrationComponent extends AmTypeCommonController implements OnInit, OnDestroy {
    statusCodeList: SrValidStatus[];
    nmpOptions: { id: string; name: string; }[];

    constructor(public domain: AmTypeDomain, 
        public tipSharedService: TipSharedService, public amTypeService: AmTypeService, public navigationService: NavigationService, public router: Router) {
        super("amTypeIntegration", domain, tipSharedService, amTypeService, navigationService, router);
    }
    
    ngOnInit(): void {
        super.onInit();
        this.statusCodeList = [];
        this.nmpOptions = [ {
            "id":   'N',
            "name": this.vari[0].NMP_NO_MESSAGE
        }, {
            "id":   'M',
            "name": this.vari[0].NMP_MESSAGE
        }, {
            "id":   'P',
            "name": this.vari[0].NMP_PREVENT
        } ];
        this.getSupplierStatusList();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getSupplierStatusList() {
        const params: CodeRequestDTO = {
            "businessUnit":   this.userData.businessUnit,
            "loginId":        this.userData.loginId,
            "statusCodeType": STATUS_CODE_TYPE.SUPPLIER
        };

        this.amTypeService.getSupplierStatusList(params).subscribe(data => {
            if (!data.message && data.supplierStatusCodes && data.supplierStatusCodes.length) {
                this.statusCodeList = data.supplierStatusCodes;
                this.statusCodeList.sort((a, b) => (a.supplierStatus > b.supplierStatus) ? 1 : -1);
            }
        });
    }
}// Missing CommonModule export
