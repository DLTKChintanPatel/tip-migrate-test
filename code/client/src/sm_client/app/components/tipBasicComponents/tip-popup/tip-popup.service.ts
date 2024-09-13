'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipPopupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tipPopupRequestDTO.model';
import { TipPopupRequestResponseDTO } from 'src/sm_client/app/common/dataservice/dto/tipPopupRequestResponseDTO.model';
import { TipPopupComponent, TipPopupUiElement } from './tip-popup.component';
import { ncCaPopup } from './popup-list/ncCaPopup';
import { ncPredispPopup2 } from './popup-list/ncPredispPopup2';
import { ncPredispPopup7 } from './popup-list/ncPredispPopup7';
import { ncDisPopup3 } from './popup-list/ncDisPopup3';
import { ncDispopup4 } from './popup-list/ncDispopup4';
import { ncWdPopup2 } from './popup-list/ncWdPopup2';
import { ncPredispPopup4 } from './popup-list/ncPredispPopup4';
import { ncPredispPopup1 } from './popup-list/ncPredispPopup1';
import { MESSAGE_DIALOG_BOX, TIP_POPUP_IDS } from '../../common/enums-angular';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import lodash from 'lodash';
import { ncDisPopup1 } from './popup-list/ncDisPopup1';

@Injectable({
  providedIn: 'root',
})
export class TipPopupService {
    popupViewList: TipPopupUiElement[];

    constructor(private angularDataService: AngularDataService) {
        this.popupViewList = [];
        this.popupViewList.push(ncCaPopup);
        this.popupViewList.push(ncPredispPopup2);
        this.popupViewList.push(ncPredispPopup7);
        this.popupViewList.push(ncDisPopup3);
        this.popupViewList.push(ncDispopup4);
        this.popupViewList.push(ncWdPopup2);
        this.popupViewList.push(ncPredispPopup1);
        this.popupViewList.push(ncPredispPopup4);
        this.popupViewList.push(ncDisPopup1);
    }

    getTipPopupData(params: TipPopupRequestDTO) {
        return this.angularDataService.getTipPopupData(params).pipe(
            map(response => response.body));
    }

    saveTipPopupData(params: TipPopupRequestResponseDTO) {
        return this.angularDataService.saveTipPopupData(params).pipe(
            map(response => response.body));
    }

    getPopupView(self: TipPopupComponent) {
        const popupView = this.popupViewList.find((element) => element.popupId === self.popupId);
        popupView.prepareElements(self);
        return popupView;
    }

    validatePopupData(self) : Promise<string> {
        return new Promise((resolve,reject) => {
            let emptyCodeListName = "";
            if (self.popupId == TIP_POPUP_IDS.NC_PREDISP_POPUP_7) {
                if (lodash.size(lodash.get(self.additionalParams,"dropDownData.observationCodeList", [])) == 0) {
                    emptyCodeListName += self.lang['OBSERVATION_OR_FINDING'];
                }
                if (lodash.size(lodash.get(self.additionalParams,"dropDownData.escapeTypeList", [])) == 0) {
                    emptyCodeListName += (emptyCodeListName ? "," : "") + self.lang['ESCAPE_TYPE'];
                }
                if (lodash.size(lodash.get(self.additionalParams,"dropDownData.inspectionTypeList", [])) == 0) {
                    emptyCodeListName += (emptyCodeListName ? "," : "") + self.lang['INSPECTION_TYPE'];
                }
                if (!isNullOrEmpty(emptyCodeListName)) {
                    let warningMessage = self.lang['NO_CODE_DEFINED_FOR_POPUP'].replace("%s%", emptyCodeListName);
                    self.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(() => {
                        resolve('');
                    });
                } else {
                    resolve('');
                }
            } else {
                resolve('');
            }
        });
    }
       
}

