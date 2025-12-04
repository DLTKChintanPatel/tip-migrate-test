'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NcTypeSetupPopupService } from './ncTypeSetupPopup.service';
import { NcTypeSetupService } from '../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from '../ncTypeSetupCommonController';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GDllForms } from 'src/sm_client/app/common/dataservice/domain/gDllForms.model';
import { Popup5WhyComponent } from 'src/sm_client/app/components/5WhyPopup/5WhyPopup.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { POP_UP_5_WHY_TITLES, TIP_POPUP_CODE_TYPES, TIP_POPUP_IDS } from "src/sm_client/app/components/common/enums-angular";
import { PopupAdditionalParamsType, TipPopupComponent, TipPopupParamsType } from 'src/sm_client/app/components/tipBasicComponents/tip-popup/tip-popup.component';
import { GDllFormsResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gDllFormsResponseDTO.model';
import { showModal } from '../../../../../utils/htmlComponentUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
	selector: 'nc-type-setup-popup',
	templateUrl: './ncTypeSetupPopup.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        TipTrueFalseValueDirective,
        TipPopupComponent,
        Popup5WhyComponent
    ],
  })
export class NcTypeSetupPopup extends NcTypeSetupCommonController implements OnInit, OnDestroy, AfterViewInit {
    domain: NcTypeSetupDomain;
    screenIsViewOnly: boolean;
    messageDialogBoxService: MessageDialogBoxService;
    popupListforIDN: GDllForms[];
    popupListforWD: GDllForms[];
    popupListforWPD: GDllForms[];
    popupListforCLS: GDllForms[];
    popupListforCA: GDllForms[];
    popupListforPur : GDllForms[];
    fiveWhyPopUpTitle: string;
    popUp75SerialNumGridConfig: TipGridConfig<any>;
    popUp75PnGridConfig: TipGridConfig<any>;

    popup5WhyComponent = new LazyLoadedChildHelper<Popup5WhyComponent>();
    @ViewChild(Popup5WhyComponent) set fiveWhyPopUpInit(element: Popup5WhyComponent) {
        this.popup5WhyComponent.componentSetter(element);
    }

    tipPopupComponent = new LazyLoadedChildHelper<TipPopupComponent>();
    @ViewChild(TipPopupComponent) set tipPopUpInit(element: TipPopupComponent) {
        this.tipPopupComponent.componentSetter(element);
    }

    constructor(public ncTypeSetupPopupService: NcTypeSetupPopupService, ncTypeSetupDomain: NcTypeSetupDomain,
        ncTypeSetupService: NcTypeSetupService, public tipSharedService: TipSharedService, protected router: Router) {
        super("ncTypeSetupPopup", ncTypeSetupService, ncTypeSetupDomain, tipSharedService, router);
        this.domain = ncTypeSetupDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.manageScreenAccess();
        this.popupListforIDN = [];
        this.popupListforWPD = [];
        this.popupListforWD = [];
        this.popupListforCA = [];
        this.popupListforCLS = [];
        this.getPopupListForNc();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.manageScreenAccess();
        });

        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.manageScreenAccess();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            this.manageScreenAccess();
        });
    }

    ngAfterViewInit(): void {
        this.popUp75SerialNumGridConfig = this.getPopup75SerialNumGridConfig();
        this.popUp75PnGridConfig = this.getPopup75PnGridConfig();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    manageScreenAccess() {
        this.screenIsViewOnly = false;
        if (this.isNcTypeModuleViewOnly()) {
            this.screenIsViewOnly = true;
        }
    }

    getPopupListForNc() {
        let params = {
            "businessUnit": this.domain.ncType.businessUnit,
            "module":       "NC",
            "dllFormSnList": this.ncTypeSetupPopupService.getNcPopupIds()
        };
        this.ncTypeSetupPopupService.getPopupListData(params).subscribe(data =>{
            if (data.message) {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.gDllFormsList) {
                    data.gDllFormsList.sort((a, b) => (a.dllFormSn > b.dllFormSn) ? 1 : -1);
                    this.populatePopupLists(data);
                }
            }
        });
    }

    populatePopupLists(data: GDllFormsResponseDTO) {
        this.popupListforIDN = data.gDllFormsList.filter((rec) => this.filterPopupListforIDN(rec));
        this.popupListforWPD = data.gDllFormsList.filter((rec) => rec.appliesToWpd === 'T' || rec.dllFormSn == 0);
        this.popupListforCA = data.gDllFormsList.filter((rec) => rec.appliesToWca === 'T' || rec.dllFormSn == 0);
        this.popupListforWD = data.gDllFormsList.filter((rec) => rec.appliesToDis === 'T' || rec.dllFormSn == 0 || rec.appliesToWd === 'T' || rec.appliesToPur == 'T');
        this.popupListforCLS = data.gDllFormsList.filter((rec) => rec.appliesToWcl === 'T' || rec.dllFormSn == 0 || rec.appliesToPur == 'T');
        this.popupListforPur = data.gDllFormsList.filter((rec) => rec.dllFormSn == 0 || rec.appliesToPur == 'T');
    }

    popupModified() {
        if (this.domain.ncType && this.domain.ncType.typeIdnPopup == 0) {
            this.domain.ncType.frcCmpltIdnPop = "F";
            this.domain.ncType.frcDsplyIdnPop = "F";
            this.domain.ncType.printIdnPop = "F";
        }
        if (this.domain.ncType && this.domain.ncType.typePrePopup == 0) {
            this.domain.ncType.frcCmpltPrePop = "F";
            this.domain.ncType.frcCmpltNewPop = "F";
            this.domain.ncType.frcDsplyPrePop = "F";
            this.domain.ncType.printPrePop = "F";
        }
        if (this.domain.ncType && this.domain.ncType.typeDisPopup == 0) {
            this.domain.ncType.frcCmpltDisPop = "F";
            this.domain.ncType.frcDsplyDisPop = "F";
            this.domain.ncType.printDisPop = "F";
        }
        if (this.domain.ncType && this.domain.ncType.typeCaPopup == 0) {
            this.domain.ncType.frcCmpltCaPop = "F";
            this.domain.ncType.frcDsplyCaPop = "F";
            this.domain.ncType.printCaPop = "F";
        }
        if (this.domain.ncType && this.domain.ncType.typeClsPopup == 0) {
            this.domain.ncType.frcCmpltClsPop = "F";
            this.domain.ncType.frcDsplyClsPop = "F";
            this.domain.ncType.printClsPop = "F";
        }
        if (this.domain.ncType && this.domain.ncType.typePurchPopup == 0) {
            this.domain.ncType.printPurPop = "F";
        }
        this.dataModified();
    }

    cleanup ( eventType, transitionInfo ) {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState);
                if ( this.domain.saveDataDisable == false && this.checkGoingIsTotallyNewState(transitionInfo)) {
                    this.messageDialogBoxService.show('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK);
                    doLogout = false;
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                // TODO: Fix hlog usage - $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

    clickPreviewPopUp(typePopup, isRequired?) {
        if (typePopup === 84) {
            this.popup5WhyComponent.loadComponent().then((element) => {
                let params = {
                    screenIsViewOnly: true,
                    isPreview:  true,
                    isRequired: (isRequired === 'T') ? true : false,
                }
                this.fiveWhyPopUpTitle = POP_UP_5_WHY_TITLES.NC_5_WHY_POPUP_TITLE;
                element.openPopup5Why(params);
             });
        } else if(typePopup === 67) {
            showModal("#popUp67Modal");
        } else if(typePopup === 75) {
            showModal("#popUp75Modal");
        } else {
            this.tipPopupComponent.loadComponent().then((element) => {
                let additionalParams: PopupAdditionalParamsType = {
                    popupCodeSetupData: this.domain.popupCodeSetupData
                };

                if (typePopup == TIP_POPUP_IDS.NC_PREDISP_POPUP_7) {
                    additionalParams.modalWidth = "1300px";
                    this.populateDropDownDataForNcPredisp7(additionalParams);
                } else if(typePopup == TIP_POPUP_IDS.NC_CONCLUSION_POPUP) {
                    this.populateDropdownDataForNcConclusionPop(additionalParams);
                    additionalParams.modalWidth = "1150px";
                } else if (typePopup == TIP_POPUP_IDS.NC_MARINE_LOCATION_POPUP_64) {
                    additionalParams.modalWidth = "1500px";
                } else if (typePopup == TIP_POPUP_IDS.NC_GENERIC_POPUP_1) {
                    additionalParams.modalWidth = "1330px";
                    this.populateDropDownDataForNcGenericPopup1(additionalParams);
                } else if(typePopup == TIP_POPUP_IDS.NC_CLOSURE_POPUP_4) {
                    this.populateDropdownDataForNcClosurePop4(additionalParams);
                } else if(typePopup == TIP_POPUP_IDS.NC_PREDISP_POPUP_9) {
                    this.populateDropdownDataForNcPredispPop9(additionalParams);
                } else if (typePopup == TIP_POPUP_IDS.NC_CLS_POPUP_1) {
                    additionalParams.modalWidth = "1300px";
                } else if (typePopup == TIP_POPUP_IDS.NC_CUST_INTERFACE_POPUP) {
                    this.populateDropDownDataForNcCustInterface(additionalParams);
                } else if(typePopup == TIP_POPUP_IDS.NC_PREDISP_POPUP_13){
                    this.populateDropDownDataForNcPredisp13(additionalParams);
                } else if(typePopup == TIP_POPUP_IDS.NC_CUSTOMER_INTERFACE_POPUP_2) {
                    this.populateDropdownDataForNcCustInterfacePopup2(additionalParams);
                } else if (typePopup == TIP_POPUP_IDS.NC_DISP_POPUP_7) {
                    this.populateDropdownDataForNcDisPopup7(additionalParams);
                }

                let params: TipPopupParamsType = {
                    popupId:            typePopup,
                    screenIsViewOnly:   true,
                    isPreview:          true,
                    isRequired:         (isRequired === 'T' || isRequired === true),
                    additionalParams:   additionalParams
                }  
                element.openTipPopup(params);
             });
        }
    }

    populateDropDownDataForNcPredisp13(additionalParams: PopupAdditionalParamsType){
        additionalParams.dropDownData = {
            "escapeTypeList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_13_ESCP_TYPE && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc}}),
            "departmentResponsibleList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_13_DEPERTMENT_RESPONSIBLE && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc}}).sort((a, b) => a.codeDesc.localeCompare(b.codeDesc)),
        };
    }

    populateDropDownDataForNcPredisp7(additionalParams: PopupAdditionalParamsType) {
        additionalParams.dropDownData = {
            "majMinList": ["Maj", "Min"],
            "observationCodeList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_7_OBSV_FIND && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc}}),
            "escapeTypeList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_7_ESCP_TYPE && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc}}),
            "inspectionTypeList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_7_INSP_TYPE && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc}}),
        };
    }

    populateDropDownDataForNcGenericPopup1(additionalParams: PopupAdditionalParamsType) {
        additionalParams.dropDownData = {
            "environmentList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_GENERIC_POPUP_1_ENVIRONMENT && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc}}),
            "symptomList": this.domain.popupCodeSetupData.gDllCodes.filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_GENERIC_POPUP_1_SYMPTOM && code.rstatus == 'A').map((code) => {
                return {"codeId": code.codeId, "codeDesc": code.codeDesc}}),
        };
    }

    populateDropdownDataForNcConclusionPop(additionalParams: PopupAdditionalParamsType): void {
        additionalParams.dropDownData = {
            "methodCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CONCLUSION_POPUP_METHOD_CODE && code.rstatus == 'A')
                                .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
            "resultCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CONCLUSION_POPUP_RESULT_CODE && code.rstatus == 'A')
                                .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
            "conclusionCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CONCLUSION_POPUP_CONCLUSION_CODE && code.rstatus == 'A')
                                .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
            "remedialActionCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CONCLUSION_POPUP_REMEDIAL_ACTION_CODE && code.rstatus == 'A')
                                .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
        };
    }

    populateDropDownDataForNcCustInterface(additionalParams: PopupAdditionalParamsType) {
        additionalParams.dropDownData = {
            "endCategoryList": this.domain.popupCodeSetupData.gDllCodes
                                        .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CUST_INTERFACE_POPUP_END_CATEGORY && code.rstatus == 'A')
                                        .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
            "classCodeList": this.domain.popupCodeSetupData.gDllCodes
                                        .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CUST_INTERFACE_POPUP_CLASS_CODE && code.rstatus == 'A')
                                        .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
            "defectClassCodeList": this.domain.popupCodeSetupData.gDllCodes
                                        .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CUST_INTERFACE_POPUP_DEFECT_CLASS_CODE && code.rstatus == 'A')
                                        .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
        };
    }

    populateDropdownDataForNcPredispPop9(additionalParams: PopupAdditionalParamsType): void {
        additionalParams.dropDownData = {
            "postMortemAnalysisCodeList": this.domain.popupCodeSetupData.gDllCodes
                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_PREDISP_POPUP_9_POST_MORTEM_ANALYSIS_CODE && code.rstatus == 'A')
                .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
        };
    }

    populateDropdownDataForNcClosurePop4(additionalParams: PopupAdditionalParamsType): void {
        additionalParams.dropDownData = {
            "testTypeCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CLOSURE_POPUP_4_TEST_TYPE_CODE && code.rstatus == 'A')
                                .map((code) => { return {"name": code.codeId, "description": code.codeDesc} }),
            "activityCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CLOSURE_POPUP_4_ACTIVITY_CODE && code.rstatus == 'A')
                                .map((code) => { return {"name": code.codeId, "description": code.codeDesc} }),
            "temperatureCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CLOSURE_POPUP_4_TEMPERATURE_CODE && code.rstatus == 'A')
                                .map((code) => { return {"name": code.codeId, "description": code.codeDesc} }),
            "faultCorrectedCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CLOSURE_POPUP_4_FAULT_CORRECTED_CODE && code.rstatus == 'A')
                                .map((code) => { return {"name": code.codeId, "description": code.codeDesc}  }),
        };
    }

    populateDropdownDataForNcCustInterfacePopup2(additionalParams: PopupAdditionalParamsType): void {
        additionalParams.dropDownData = {
            "endCategoryList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CUSTOMER_INTERFACE_POPUP_2_END_CATEGORY && code.rstatus == 'A')
                                .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
            "classCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CUSTOMER_INTERFACE_POPUP_2_CLASS_CODE && code.rstatus == 'A')
                                .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
            "clifscodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_CUSTOMER_INTERFACE_POPUP_2_CLIFS_CODE && code.rstatus == 'A')
                                .map((code) => {return {"name": code.codeId, "description": code.codeDesc}})
        };
    }

    populateDropdownDataForNcDisPopup7(additionalParams: PopupAdditionalParamsType): void {
        additionalParams.dropDownData = {
            "siteCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_DISP_POPUP_7_SITE_CODE && code.rstatus == 'A')
                                .map((code) => { return {"name": code.codeId, "description": code.codeDesc} }),
            "inspectionCodeList": this.domain.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.NC_DISP_POPUP_7_INSPECTION_CODE && code.rstatus == 'A')
                                .map((code) => { return {"name": code.codeId, "description": code.codeDesc} }),
        };
    }

    getPopup75SerialNumGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.ncTypeSetupPopupService.getPopup75SerialNumGridColumns(this.vari[0]);
        gridConfig.height = 250;
        gridConfig.showBorders = true;
        return gridConfig;
    }

    getPopup75PnGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig();
        gridConfig.columns = this.ncTypeSetupPopupService.getPopup75GridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 250;
        return gridConfig;
    }

    filterPopupListforIDN(rec: GDllForms): boolean {
        return rec.dllFormSn == 0 || (rec.appliesToIdn === 'T' && rec.dllFormSn == 45);
    }

    isAutoDispalyIdnPopDisabled(): boolean {
        return this.isSetupIdnPopDisabled() || this.domain.ncType.typeIdnPopup == 45;
    }

    isSetupIdnPopDisabled(): boolean {
        return this.screenIsViewOnly || this.domain.ncType.typeIdnPopup == 0;
    }
}
