'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipPopupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tipPopupRequestDTO.model';
import { TipPopupRequestResponseDTO } from 'src/sm_client/app/common/dataservice/dto/tipPopupRequestResponseDTO.model';
import { PopupAdditionalParamsType, TipPopupComponent, TipPopupUiElement } from './tip-popup.component';
import { Observable } from 'rxjs';
import { BaseDTO } from 'src/sm_client/app/common/dataservice/dto/baseDTO.model';
import { ncCaPopup } from './popup-list/ncCaPopup';
import { ncPredispPopup2 } from './popup-list/ncPredispPopup2';
import { ncPredispPopup7 } from './popup-list/ncPredispPopup7';
import { ncDisPopup3 } from './popup-list/ncDisPopup3';
import { ncDispopup4 } from './popup-list/ncDispopup4';
import { ncDisPopup2 } from './popup-list/ncDisPopup2';
import { ncMarineLocationPopup64 } from './popup-list/ncMarineLocationPopup64';
import { ncConclusionPopup } from './popup-list/ncConclusionPopup';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { MemoResponseDTO } from 'src/sm_client/app/common/dataservice/dto/memoResponseDTO.model';
import { ncPredispPopup4 } from './popup-list/ncPredispPopup4';
import { ncPredispPopup1 } from './popup-list/ncPredispPopup1';
import { ncGenPopup1 } from './popup-list/ncGenPopup1';
import { MESSAGE_DIALOG_BOX, TIP_POPUP_CODE_TYPES, TIP_POPUP_IDS } from 'src/sm_client/app/components/common/enums-angular';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import * as lodash from 'lodash';
import { ncPurchasingPopup1 } from './popup-list/ncPurchasingPopup1';
import { ncDisPopup1 } from './popup-list/ncDisPopup1';
import { ncPredispPopup3 } from './popup-list/ncPredispPopup3';
import { caGenPopup2 } from './popup-list/caGenPopup2';
import { ncGenericPopup2 } from './popup-list/ncGenericPopup2';
import { ncConcProdPermitPopup } from './popup-list/ncConcessionProdPopup';
import { ncClosurePopup4 } from './popup-list/ncClosurePop4';
import { caConclusionPopup } from './popup-list/caConclusionPopup';
import { ncPredispPopup9 } from './popup-list/ncPredispPopup9';
import { ncClsPopup1 } from './popup-list/ncClsPopup1';
import { ncFailureLevelPopup } from './popup-list/ncFailureLevelPopup';
import { caDiscrepancyPopup1 } from './popup-list/caDiscrepancyPopup1';
import { ncCustInterfacePopup2 } from './popup-list/ncCustInterfacePopup2';
import { ncCustInterfacePopup } from './popup-list/ncCustInterfacePopup';
import { ncPredispPopup13 } from './popup-list/ncPredispPopup13';
import { caMarineLocationPopup } from './popup-list/caMarineLocationPopup';
import { ncWorkCenterPopup } from './popup-list/ncWorkCenterPopup';
import { ncDisPopup7 } from './popup-list/ncDisPopup7';
import { amMarineIndustryLocationPopup } from './popup-list/amMarineIndustryLocationPopup';
import { ncDeviceHistoryPopup } from './popup-list/ncDeviceHistoryPopup';
import { caEnvironmentalPopup } from './popup-list/caEnvironmentalPopup';
import { ncGenericPopup4 } from './popup-list/ncGenericPopup4';

@Injectable({
  providedIn: 'root',
})
export class TipPopupService {
    popupViewList: TipPopupUiElement[] = [];

    constructor(private angularDataService: AngularDataService) {
        this.preparePopupViewList();
    }

    preparePopupViewList(): void {
        this.popupViewList.push(ncCaPopup);
        this.popupViewList.push(ncPredispPopup2);
        this.popupViewList.push(ncPredispPopup7);
        this.popupViewList.push(ncDisPopup3);
        this.popupViewList.push(ncDispopup4);
        this.popupViewList.push(ncDisPopup2);
        this.popupViewList.push(ncPredispPopup1);
        this.popupViewList.push(ncPredispPopup4);
        this.popupViewList.push(ncConclusionPopup);
        this.popupViewList.push(ncDisPopup1);
        this.popupViewList.push(ncMarineLocationPopup64);
        this.popupViewList.push(ncPredispPopup3);
        this.popupViewList.push(caGenPopup2);
        this.popupViewList.push(ncGenericPopup2);
        this.popupViewList.push(ncConcProdPermitPopup);
        this.popupViewList.push(ncPurchasingPopup1);
        this.popupViewList.push(ncGenPopup1);
        this.popupViewList.push(caConclusionPopup);
        this.popupViewList.push(ncPurchasingPopup1);
        this.popupViewList.push(ncClosurePopup4);
        this.popupViewList.push(ncPredispPopup9);
        this.popupViewList.push(ncClsPopup1);
        this.popupViewList.push(ncFailureLevelPopup);
        this.popupViewList.push(caDiscrepancyPopup1);
        this.popupViewList.push(ncCustInterfacePopup);
        this.popupViewList.push(ncCustInterfacePopup2);
        this.popupViewList.push(ncPredispPopup13);
        this.popupViewList.push(caMarineLocationPopup);
        this.popupViewList.push(ncWorkCenterPopup);
        this.popupViewList.push(ncDisPopup7);
        this.popupViewList.push(amMarineIndustryLocationPopup);
        this.popupViewList.push(ncDeviceHistoryPopup);
        this.popupViewList.push(caEnvironmentalPopup);
        this.popupViewList.push(ncGenericPopup4);
    }

    getTipPopupData(params: TipPopupRequestDTO): Observable<TipPopupRequestResponseDTO> {
        return this.angularDataService.getTipPopupData(params).pipe(
            map(response => response.body));
    }

    saveTipPopupData(params: TipPopupRequestResponseDTO): Observable<BaseDTO> {
        return this.angularDataService.saveTipPopupData(params).pipe(
            map(response => response.body));
    }

    saveTipPopupGridData(params: TipPopupRequestResponseDTO): Observable<TipPopupRequestResponseDTO> {
        return this.angularDataService.saveTipPopupGridData(params).pipe(
            map(response => response.body));
    }

    deleteTipPopupGridData(params: TipPopupRequestResponseDTO): Observable<BaseDTO> {
        return this.angularDataService.deleteTipPopupGridData(params).pipe(
            map(response => response.body));
    }

    getPopupView(self: TipPopupComponent, fromAuditTrail: boolean = false) {
        const popupView = lodash.cloneDeep(this.popupViewList.find((element) => element.popupId === self.popupId));
        popupView.prepareElements(self, fromAuditTrail);
        return popupView;
    }

    getMemoText(request: MemoRequestDTO): Observable<MemoResponseDTO> {
        return this.angularDataService.getMemo(request).pipe(map(result => result.body));
    }

    validatePopupData(self: TipPopupComponent) : Promise<string> {
        return new Promise((resolve,reject) => {
            let emptyCodeListName = "";
            if (self.popupId == TIP_POPUP_IDS.NC_PREDISP_POPUP_7) {
                emptyCodeListName = this.validateNcPredispPopup7Data(self);
            } else if (self.popupId == TIP_POPUP_IDS.NC_CONCLUSION_POPUP) {
                emptyCodeListName = this.validateNcConclusionPopupData(self);
            } else if (self.popupId == TIP_POPUP_IDS.NC_GENERIC_POPUP_1) {
                emptyCodeListName = this.validateNcGenericPopup1Data(self);
            } else if (self.popupId == TIP_POPUP_IDS.CA_CONCLUSION_POPUP) {
                emptyCodeListName = this.validateCaConclusionPopupData(self);
            } else if (self.popupId == TIP_POPUP_IDS.NC_CLOSURE_POPUP_4) {
                emptyCodeListName = this.validateNcClosurePopup4Data(self);
            } else if (self.popupId == TIP_POPUP_IDS.NC_PREDISP_POPUP_9) {
                emptyCodeListName = this.validateNcPredispPopup9Data(self);
            } else if (self.popupId == TIP_POPUP_IDS.NC_CUSTOMER_INTERFACE_POPUP_2) {
                emptyCodeListName = this.validateNcCustInterfacePopupData(self)
            } else if (self.popupId == TIP_POPUP_IDS.NC_CUST_INTERFACE_POPUP) {
                emptyCodeListName = this.validateCaCustInterfacePopupData(self);
            } else if(self.popupId == TIP_POPUP_IDS.NC_PREDISP_POPUP_13){
                emptyCodeListName = this.validateNcPredispPopup13Data(self);
            } else if (self.popupId == TIP_POPUP_IDS.NC_DISP_POPUP_7) {
                emptyCodeListName = this.validateNcDispPopup7Data(self);
            } else {
                resolve('');
            }

            if (!isNullOrEmpty(emptyCodeListName)) {
                let warningMessage = self.lang()['NO_CODE_DEFINED_FOR_POPUP'].replace("%s%", emptyCodeListName);
                self.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK).then(() => {
                    resolve('');
                });
            } else {
                resolve('');
            }
        });
    }

    validateNcPredispPopup13Data(self: TipPopupComponent) : string {
        let emptyCodeListName = "";
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.departmentResponsibleList", [])) == 0) {
            emptyCodeListName += (emptyCodeListName ? "," : "") + self.lang()['DEPARTMENT_BELIEVED_RESPONSIBLE'];
        }
        return emptyCodeListName;
    }

    validateNcPredispPopup7Data(self: TipPopupComponent): string {
        let emptyCodeListName = "";
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.observationCodeList", [])) == 0) {
            emptyCodeListName += self.lang()['OBSERVATION_OR_FINDING'];
        }
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.escapeTypeList", [])) == 0) {
            emptyCodeListName += (emptyCodeListName ? "," : "") + self.lang()['ESCAPE_TYPE'];
        }
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.inspectionTypeList", [])) == 0) {
            emptyCodeListName += (emptyCodeListName ? "," : "") + self.lang()['INSPECTION_TYPE'];
        }

        return emptyCodeListName;
    }

    validateNcConclusionPopupData(self: TipPopupComponent): string {
        let emptyCodeListName = "";
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.methodCodeList", [])) == 0) {
            emptyCodeListName += self.lang()['METHOD_CODE'];
        }
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.resultCodeList", [])) == 0) {
            emptyCodeListName += (emptyCodeListName ? ", " : "") + self.lang()['RESULT_CODE'];
        }
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.conclusionCodeList", [])) == 0) {
            emptyCodeListName += (emptyCodeListName ? ", " : "") + self.lang()['CONCLUSION_CODE'];
        }
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.remedialActionCodeList", [])) == 0) {
            emptyCodeListName += (emptyCodeListName ? ", " : "") + self.lang()['REMEDIAL_ACTION_CODE'];
        }

        return emptyCodeListName;
    }

    validateNcGenericPopup1Data(self: TipPopupComponent): string {
        let emptyCodeListName = "";
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.environmentList", [])) == 0) {
            emptyCodeListName += self.lang()['ENVIRONMENT'];
        }
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.symptomList", [])) == 0) {
            emptyCodeListName += (emptyCodeListName ? "," : "") + self.lang()['SYMPTOM'];
        }

        return emptyCodeListName;
    }

    validateCaConclusionPopupData(self: TipPopupComponent): string {
        let emptyCodeList = [];
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.validationRequiredList", [])) == 0) {
            emptyCodeList.push(self.getVariMessage('VALIDATION_REQUIRED'));
        }
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.verifiedList", [])) == 0) {
            emptyCodeList.push(self.getVariMessage('VERIFIED'));
        }
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.caEffectivityRequiredList", [])) == 0) {
            emptyCodeList.push(self.getVariMessage('CA_EFFECTIVITY_REQUIRED'));
        }
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.adverseEffectOnDeviceList", [])) == 0) {
            emptyCodeList.push(self.getVariMessage('ADVERSE_EFFECT_ON_DEVICE'));
        }
        return emptyCodeList.join(", ");
    }

    validateCaCustInterfacePopupData(self: TipPopupComponent): string {
        let emptyCodeList = [];
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.endCategoryList", [])) == 0) {
            emptyCodeList.push(self.getVariMessage('END_CATEGORY'));
        }
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.classCodeList", [])) == 0) {
            emptyCodeList.push(self.getVariMessage('CLASS_CODE'));
        }
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.defectClassCodeList", [])) == 0) {
            emptyCodeList.push(self.getVariMessage('DEFECT_CLASSIFICATION_CODE'));
        }
        return emptyCodeList.join(", ");
    }

    validateNcPredispPopup9Data(self: TipPopupComponent): string {
        let emptyCodeListName = "";
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.postMortemAnalysisCodeList", [])) == 0) {
            emptyCodeListName += self.lang()['POST_MORTEM_ANALYSIS'];
        }

        return emptyCodeListName;
    }

    validateNcClosurePopup4Data(self: TipPopupComponent): string {
        let emptyCodeListName = "";
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.testTypeCodeList", [])) == 0) {
            emptyCodeListName += self.lang()['TEST_TYPE_CODE'];
        }
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.faultCorrectedCodeList", [])) == 0) {
            emptyCodeListName += (emptyCodeListName ? ", " : "") + self.lang()['FAULT_CORRECTED_CODE'];
        }
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.activityCodeList", [])) == 0) {
            emptyCodeListName += (emptyCodeListName ? ", " : "") + self.lang()['ACTIVITY_CODE'];
        }
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.temperatureCodeList", [])) == 0) {
            emptyCodeListName += (emptyCodeListName ? ", " : "") + self.lang()['TEMPERATURE_CODE'];
        }

        return emptyCodeListName;
    }

    validateNcCustInterfacePopupData(self: TipPopupComponent): string {
        let emptyCodeList = [];
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.endCategoryList", [])) == 0) {
            emptyCodeList.push(self.getVariMessage('END_CATEGORY'));
        }
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.classCodeList", [])) == 0) {
            emptyCodeList.push(self.getVariMessage('CLASS_CAT_CODE'));
        }
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.clifscodeList", [])) == 0) {
            emptyCodeList.push(self.getVariMessage('CLIFS_CODE'));
        }
        return emptyCodeList.join(", ");
    }

    validateNcDispPopup7Data(self: TipPopupComponent): string {
        let emptyCodeListName = "";
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.siteCodeList", [])) == 0) {
            emptyCodeListName += self.lang()['SITE_CODE'];
        }
        if (lodash.size(lodash.get(self.additionalParams,"dropDownData.inspectionCodeList", [])) == 0) {
            emptyCodeListName += (emptyCodeListName ? ", " : "") + self.lang()['INSPECTION_CODE'];
        }

        return emptyCodeListName;
    }
}

