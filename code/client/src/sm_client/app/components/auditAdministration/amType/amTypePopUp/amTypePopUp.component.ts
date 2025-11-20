'use strict';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AmTypeService } from './../amType.service';
import { AmTypeDomain } from './../amType.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AmTypeCommonController } from './../amTypeCommon.controller';
import { AmTypePopUpService } from './amTypePopUp.service';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { TipPopupComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-popup/tip-popup.component';
import { TIP_POPUP_IDS } from 'src/sm_client/app/components/common/enums-angular';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'am-type-pop-up',
    templateUrl: './amTypePopUp.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule
    ]
})
export class AmTypePopUpComponent extends AmTypeCommonController implements OnInit, OnDestroy {
    tipPopupComponent = new LazyLoadedChildHelper<TipPopupComponent>();
    @ViewChild(TipPopupComponent) set tipPopUpInit(element: TipPopupComponent) {
        this.tipPopupComponent.componentSetter(element);
    }

    constructor(public domain: AmTypeDomain, public tipSharedService: TipSharedService, public amTypeService: AmTypeService, public navigationService: NavigationService, public router: Router) {
        super("amTypePopUp", domain, tipSharedService, amTypeService, navigationService, router);
    }
    
    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    clickPreviewPopUp(isRequired?: String) {
        this.tipPopupComponent.loadComponent().then((element) => {
            let params: any = {
                popupId:            TIP_POPUP_IDS.AM_MARINE_LOCATION_POPUP,
                screenIsViewOnly:   true,
                isPreview:          true,
                isRequired:         (isRequired === 'T') ? true : false,
                additionalParams:   {"modalWidth" : "1500px"}
            }  
            element.openTipPopup(params);
        });
    }
}
