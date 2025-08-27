// LINT_TAG EB22FC438F18737F8D387E17083822E5823835B0990C9836BFE61DF4271B16EB
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChTypePopupService } from './chTypePopup.service';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { ChTypeCommonController } from '../chTypeCommon.controller';
import { ChTypeDomain } from '../chType.domain';
import { ChTypeService } from '../chType.service';
import { Popup5WhyComponent } from 'src/sm_client/app/components/5WhyPopup/5WhyPopup.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { POP_UP_5_WHY_TITLES } from "src/sm_client/app/components/common/enums-angular";

@Component({
	selector: 'ch-type-popup',
	templateUrl: './chTypePopup.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],    
  })
export class ChTypePopup extends ChTypeCommonController implements OnInit, OnDestroy {
    domain: ChTypeDomain;
    messageDialogBoxService: MessageDialogBoxService;
    popupListforCa: {value,label}[];
    popupListforEval: {value,label}[];
    popupListforComplaint: {value,label}[];
    popupListforCLS: {value,label}[];
    popup5WhyComponent = new LazyLoadedChildHelper<Popup5WhyComponent>();
    fiveWhyPopUpTitle: string;
    @ViewChild(Popup5WhyComponent) set fiveWhyPopUpInit(element: Popup5WhyComponent) {
        this.popup5WhyComponent.componentSetter(element);
    }

    constructor(public chTypePopupService: ChTypePopupService, chTypeDomain: ChTypeDomain, 
        chTypeService: ChTypeService, public tipSharedService: TipSharedService) {
        super("chTypePopup", chTypeDomain, tipSharedService);
        this.domain = chTypeDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.populateChTypePopups();
        this.fiveWhyPopUpTitle = POP_UP_5_WHY_TITLES.CH_5_WHY_POPUP_TITLE;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    populateChTypePopups() {
        this.popupListforCa = [
            {
                "value": 0,
                "label": "<" + this.vari[0].NONE + ">"
            },
            {
                "value": 83,
                "label": this.vari[0].FIVE_WHY_POPUP
            }
    ];

        this.popupListforEval = [
            {
                "value": 0,
                "label": "<" + this.vari[0].NONE + ">"
            },
            {
                "value": 83,
                "label": this.vari[0].FIVE_WHY_POPUP
            }
    ];

        this.popupListforComplaint = [
            {
                "value": 0,
                "label": "<" + this.vari[0].NONE + ">"
            },
            {
                "value": 83,
                "label": this.vari[0].FIVE_WHY_POPUP
            }
    ];

        this.popupListforCLS = [
            {
                "value": 0,
                "label": "<" + this.vari[0].NONE + ">"
            },
            {
                "value": 83,
                "label": this.vari[0].FIVE_WHY_POPUP
            }
    ];
    }

    popupModified() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.typeCompPopup == 0) {
            this.domain.currentSelectedRecord.frcCmpltCompPop = "F";
            this.domain.currentSelectedRecord.frcDsplyCompPop = "F";
        }
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.typeEvalPopup == 0) {
            this.domain.currentSelectedRecord.frcCmpltEvalPop = "F";
            this.domain.currentSelectedRecord.frcDsplyEvalPop = "F";
        }
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.typeCaPopup == 0) {
            this.domain.currentSelectedRecord.frcCmpltCaPop = "F";
            this.domain.currentSelectedRecord.frcDsplyCaPop = "F";
        }
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.typeClsPopup == 0) {
            this.domain.currentSelectedRecord.frcCmpltClsPop = "F";
            this.domain.currentSelectedRecord.frcDsplyClsPop = "F";
        }
        this.dataModified();
    }

    clickPreviewPopUp(popUpVal, isRequired) {
        if (popUpVal === 83) {
            this.popup5WhyComponent.loadComponent().then((element) => {
                let params = {
                    screenIsViewOnly: true,
                    isPreview:  true,
                    isRequired: (isRequired === 'T') ? true : false,
                }
                element.openPopup5Why(params);
             });
        }
    }
}
