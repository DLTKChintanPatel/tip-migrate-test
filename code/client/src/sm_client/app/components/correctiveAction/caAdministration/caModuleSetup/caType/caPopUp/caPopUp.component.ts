'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import CaTypeCommonController from '../caTypeCommonController';
import { CaTypeService } from '../caType.service';
import { CaTypeDomain } from '../caType.domain';
import { CaTypeCaPopUpService } from './caPopUp.service';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { hideModal, showModal } from '../../../../../../utils/htmlComponentUtils';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { TipTreeListComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component';
import { TipTreeListColumn, TipTreeListConfig } from 'src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { getDefaultHtmlEditorConfig, removeFontOnPasteFromHtml } from '../../../../../../utils/dxUtils/dxHtmlUtils';
import { Popup5WhyComponent } from 'src/sm_client/app/components/5WhyPopup/5WhyPopup.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { POP_UP_5_WHY_TITLES, TIP_POPUP_CODE_TYPES, TIP_POPUP_IDS } from "src/sm_client/app/components/common/enums-angular";
import { PopupAdditionalParamsType, TipPopupComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-popup/tip-popup.component';
import { GDllFormsResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gDllFormsResponseDTO.model';
import { GDllFormsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDllFormsRequestDTO.model';
import { GDllForms } from 'src/sm_client/app/common/dataservice/domain/gDllForms.model';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { PopupSetupResponseDTO } from 'src/sm_client/app/common/dataservice/dto/popupSetupResponseDTO.model';
import { isNullOrUndefined, isNullOrUndefinedOrOnlySpaces } from 'src/sm_client/app/utils/objectUtils';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
	selector: 'ca-pop-up',
	templateUrl: './capopup.html',
    standalone: true,
    imports: [
    TipTreeListComponent,
    TipDateFieldModule,
    FormsModule,
    CommonModule,
    TipAttachmentBarComponent,
    GridComponent,
    Popup5WhyComponent,
    DxHtmlEditorModule,
    TipPopupComponent,
    TipTrueFalseValueDirective
  ],

  })
export class CaTypeCaPopUp extends CaTypeCommonController implements OnInit, OnDestroy {
    caTypeCaPopUpService: CaTypeCaPopUpService;
    caTypeService: CaTypeService;
    domain: CaTypeDomain;
    angularDataService: AngularDataService;
    caSupplierRecoveryContainer: string;
    ca6mPopUpGridContainer: string;
	caSupplierRecoveryGenericName: string;
	caSupplierRecoveryGridConfig: TipGridConfig<any>;
    ca6mPopUpGridConfig: TipTreeListConfig<any>
    popup5WhyComponent = new LazyLoadedChildHelper<Popup5WhyComponent>();
    identPopUps: GDllForms[];
    dispPopUps: GDllForms[];
    caCoPopUps: GDllForms[];
    flwPopUps: GDllForms[];
    remarksAttachmentSettings: TipAttachmentSettings;
    fiveWhyPopUpTitle: string;
    popupCodeSetupData: PopupSetupResponseDTO;

    @ViewChild("remarksAttachment") remarksAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("standardTextHtmlEditor") summaryRemarksMemo: DxHtmlEditorComponent;
    @ViewChild(TipTreeListComponent) treeListComponent: TipTreeListComponent;
    @ViewChild(Popup5WhyComponent) set fiveWhyPopUpInit(element: Popup5WhyComponent) {
        this.popup5WhyComponent.componentSetter(element);
    }
    tipPopupComponent = new LazyLoadedChildHelper<TipPopupComponent>();
    @ViewChild(TipPopupComponent) set tipPopUpInit(element: TipPopupComponent) {
        this.tipPopupComponent.componentSetter(element);
    }

    constructor(caTypeCaPopUpService: CaTypeCaPopUpService, 
        caTypeDomain: CaTypeDomain, caTypeService: CaTypeService, navigationService : NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("caPopUp", caTypeService, caTypeDomain, navigationService, tipSharedService, router);
        this.caTypeCaPopUpService = caTypeCaPopUpService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = caTypeDomain;
        this.initAttachmentBars();        
    }
    
    ngOnInit(): void {
        super.onInit();
        this.ca6mPopUpGridContainer = 'ca6mPopUpGridContainer';
        this.caSupplierRecoveryContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.POP_UP_78_SUPPLIER_RECOVERY_CONTAINER;
        this.caSupplierRecoveryGridConfig = this.getCaSupplierRecoveryPopUpGridConfig();
        this.ca6mPopUpGridConfig = this.getCa6mPopUpGridConfig();
        this.getPopupListForCa();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
		this.setEditorConfig()
	}

    setEditorConfig() {
		let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = true;

        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
	}

    initAttachmentBars() {
		this.remarksAttachmentSettings =  {
            "isViewOnly":          true,
            "moduleType":          "CA",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
	}

    clickPreviewPopUp(typePopup: number, isRequired?) {
        if (typePopup != null && typePopup > 0) {
            if (typePopup == 81) {
                setTimeout(() => {
                    showModal('#ca6mPopUpForm');
                }, 0);
            }
            else if (typePopup == 78) {
                setTimeout(() => {
                    showModal('#caSupplierRecoveryPopUpForm');
                }, 0);
            } else  if (typePopup === 82) {
                this.popup5WhyComponent.loadComponent().then((element) => {
                    let params = {
                        screenIsViewOnly: true,
                        isPreview:  true,
                        isRequired: (isRequired === 'T') ? true : false,
                    }
                    this.fiveWhyPopUpTitle = POP_UP_5_WHY_TITLES.CA_5_WHY_POPUP_TITLE;
                    element.openPopup5Why(params);
                 });
            } else {
                this.loadPopupCodeSetupData(this.isPopupSetupDataNeeded(typePopup)).then(() => {
                    this.openTipPopup(typePopup);
                });
            }
        }
    }

    isPopupSetupDataNeeded(popupId: number) {
        return [
            TIP_POPUP_IDS.CA_CONCLUSION_POPUP
        ].includes(popupId);
    }

    openTipPopup(popupId: number): void {
        this.tipPopupComponent.loadComponent().then((element) => {
            let params: any = {
                popupId:            popupId,
                screenIsViewOnly:   true,
                isPreview:          true,
                additionalParams:   this.prepareAdditionalParamsForPopup(popupId)
            }
            element.openTipPopup(params);
         });
    }

    prepareAdditionalParamsForPopup(popupId: number) {
        let additionalParams: PopupAdditionalParamsType = {};

        if(popupId == TIP_POPUP_IDS.CA_CONCLUSION_POPUP) {
            this.populateadditionalParamsForCaConclusionPopup(additionalParams);
        } else if(popupId == TIP_POPUP_IDS.CA_DISCREPANCY_POPUP_1) {
            additionalParams.modalWidth = "1100px";
        } else if (popupId == TIP_POPUP_IDS.CA_MARINE_LOCATION_POPUP) {
            additionalParams.modalWidth = "1700px";
        }

        return additionalParams;
    }

    clickCa6mPopUpOkFunction () {
        hideModal('#ca6mPopUpForm');
    }

    getCa6mPopUpGridConfig() {
        let treeListConfig = TipTreeListComponent.getTreeListDefaultConfig();
        treeListConfig.keyExpr = 'gDllCodesPk';
        treeListConfig.columns = this.getCa6mPopUpGridColumns(this.lang());
        treeListConfig.parentIdExpr = 'parentPk';
        return treeListConfig;
    }

    getCaSupplierRecoveryPopUpGridConfig() {
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.caSupplierRecoveryContainer);
        gridConfig.columns = self.getCaSupplierRecoveryPopUpGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 250;
        return gridConfig;
    }

    clickCaSupplierRecoveryPopUpOkFunction () {
        hideModal('#caSupplierRecoveryPopUpForm');
    }

    getCa6mPopUpGridColumns(lang) {
        let columns : Array<TipTreeListColumn> = [
            {
                "alignment": 'left',
                "dataField": 'codeId',
                "caption":   lang.CA_6M_POPUP_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'codeDesc',
                "caption":   lang.DESCRIPTION
            }
        ];
        return columns;
    }

    getCaSupplierRecoveryPopUpGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'left',
                "dataField": 'referenceDocument',
                "caption":   lang.REFERENCE_DOCUMENT
            },
            {
                "alignment": 'center',
                "dataField": 'documentType',
                "caption":   lang.DOCUMENT_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'dateAdded',
                "dataType":     'date',
                "caption":      lang.DATE_ADDED,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":    'center',
                "dataField":    'enteredBy',
                "caption":      lang.ENTERED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'enteredByName',
                "caption":      lang.ENTERED_BY_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'laborHours',
                "dataType":  'number',
                "caption":   lang.LABOR_HOURS,
                "format":    {
                    "type":      'fixedPoint',
                    "precision": 1
                }
            },
            {
                "alignment": 'center',
                "dataField": 'laborRate',
                "dataType":  'number',
                "caption":   lang.LABOR_RATE,
                "format":    {
                    "type":      'fixedPoint',
                    "precision": 2
                }
            },
            {
                "alignment":    'center',
                "dataField":    'laborCost',
                "dataType":     'number',
                "caption":      lang.LABOR_COST,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'otherCost',
                "dataType":  'number',
                "caption":   lang.OTHER_COST,
                "format":    {
                    "type":      'fixedPoint',
                    "precision": 1
                }
            },
            {
                "alignment": 'center',
                "dataField": 'materialCost',
                "dataType":  'number',
                "caption":   lang.MATERIAL_COST,
                "format":    {
                    "type":      'fixedPoint',
                    "precision": 1
                }
            },
            {
                "alignment":    'center',
                "dataField":    'totalCost',
                "dataType":     'number',
                "caption":      lang.TOTAL_COST,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'recoveryStatus',
                "caption":   lang.RECOVERY_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'recoveredAmount',
                "dataType":  'number',
                "caption":   lang.RECOVERED_AMOUNT,
                "format":    {
                    "type":      'fixedPoint',
                    "precision": 2
                }
            },
            {
                "alignment": 'center',
                "dataField": 'processedBy',
                "caption":   lang.PROCESSED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateProcessed',
                "dataType":  'date',
                "caption":   lang.DATE_PROCESSED
            }
        ];
        return columns;
    }

    popupModified() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.typeIdnPopup == 0) {
            this.domain.currentSelectedRecord.frcCmpltIdnPop = "F";
            this.domain.currentSelectedRecord.frcDsplyIdnPop = "F";
            this.domain.currentSelectedRecord.printIdnPopup = "F";
        }
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.typeDisPopup == 0) {
            this.domain.currentSelectedRecord.frcCmpltDisPop = "F";
            this.domain.currentSelectedRecord.frcDsplyDisPop = "F";
            this.domain.currentSelectedRecord.printDisPopup = "F";
        }
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.typeCaPopup == 0) {
            this.domain.currentSelectedRecord.frcCmpltCaPop = "F";
            this.domain.currentSelectedRecord.frcDsplyCaPop = "F";
            this.domain.currentSelectedRecord.printCaPopup = "F";
        }
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.typeFlwPopup == 0) {
            this.domain.currentSelectedRecord.frcCmpltFlwPop = "F";
            this.domain.currentSelectedRecord.frcDsplyFlwPop = "F";
            this.domain.currentSelectedRecord.printFlwPopup = "F";
        }
        this.dataModified();
    }

    getPopupListForCa() {
        let params: GDllFormsRequestDTO = {
            "businessUnit": this.domain.currentSelectedRecord.businessUnit,
            "module":       "CA",
            "dllFormSnList": this.caTypeCaPopUpService.getCaPopupIds()
        };
        this.caTypeCaPopUpService.getPopupListData(params).subscribe(data =>{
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
        this.identPopUps = data.gDllFormsList.filter((rec) => rec.appliesToIdn === 'T' || rec.dllFormSn == 0);
        this.dispPopUps = data.gDllFormsList.filter((rec) => rec.appliesToDis === 'T' || rec.dllFormSn == 0);
        this.caCoPopUps = data.gDllFormsList.filter((rec) => rec.appliesToWca === 'T' || rec.dllFormSn == 0);
        this.flwPopUps = data.gDllFormsList.filter((rec) => rec.appliesToFlw === 'T' || rec.dllFormSn == 0);
    }

    loadPopupCodeSetupData(isPopupSetupDataNeeded: boolean): Promise<void> {
        if(!isNullOrUndefined(this.popupCodeSetupData) || !isPopupSetupDataNeeded) {
            return Promise.resolve();
        }
        return new Promise((resolve) => {
            let params: BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            return this.caTypeCaPopUpService.getPopupCodeSetupData(params).subscribe(data => {
                if (!isNullOrUndefinedOrOnlySpaces(data.message)) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.popupCodeSetupData = data;
                }
                resolve();
            });
        });
    }

    populateadditionalParamsForCaConclusionPopup(additionalParams: PopupAdditionalParamsType): void {
        additionalParams.modalWidth = "1200px";
        additionalParams.dropDownData = {
            "validationRequiredList": this.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.CA_CONCLUSION_POPUP_VALIDATION_REQUIRED && code.rstatus == 'A')
                                .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
            "verifiedList": this.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.CA_CONCLUSION_POPUP_VERIFIED && code.rstatus == 'A')
                                .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
            "caEffectivityRequiredList": this.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.CA_CONCLUSION_POPUP_CA_EFFECTIVITY_REQUIRED && code.rstatus == 'A')
                                .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
            "adverseEffectOnDeviceList": this.popupCodeSetupData.gDllCodes
                                .filter(code => code.codetypeSn == TIP_POPUP_CODE_TYPES.CA_CONCLUSION_POPUP_ADVERSE_EFFECT_ON_DEVICE && code.rstatus == 'A')
                                .map((code) => {return {"name": code.codeId, "description": code.codeDesc}}),
        };
    }

}

interface popUpType {
    value?: number;
    label?: string;
}
