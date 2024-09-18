
import { Component, OnInit, Input, AfterViewInit, ViewChild, Output, EventEmitter } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipPopupService } from './tip-popup.service';
import { MESSAGE_DIALOG_BOX, TIP_POPUP_IDS} from '../../common/enums-angular';
import { TipQaUiElement } from '../tip-qa-ui/tip-qa-ui.types';
import { TipPopupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tipPopupRequestDTO.model';
import { TipPopupRequestResponseDTO } from 'src/sm_client/app/common/dataservice/dto/tipPopupRequestResponseDTO.model';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { convertDateBeforeSavingToDb } from 'src/sm_client/app/utils/tipUtils';
import lodash from 'lodash';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from '../../common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { isNullOrEmpty, isNullOrUndefined } from 'src/sm_client/app/utils/objectUtils';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';

@Component({
    selector: 'tip-popup',
    templateUrl: './tip-popup.html'
})
export class TipPopupComponent implements OnInit, AfterViewInit {
    @Input() lang: any;
    @Input() moduleType: any;
    @Output() onOkClicked = new EventEmitter<popupOkClickType>();
    angularDataService: AngularDataService;
    userData: any;
    name: string;
    currentPopupData: any;
    currentPopupInfo: TipPopupUiElement;
    screenIsViewOnly: boolean = false;
    popupId: number;
    record: any;
    lineItem: any;
    letter: string;
    letterOrd: number;
    isPreview: boolean;
    isRequired: boolean;
    dataEdited: boolean;
    lineNumber: number = 0;
    activeTabTitle: HTMLElement;
    tabTitlePrefix: string = 'tabTitle';
    activeClassName: string = 'active';
    activeTabIndex: number = 0;


    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    additionalParams: any;
    moduleSn: any;
    dropDownStaticValues: any[];
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(element: WorkCenterFindFormComponent) {
        this.workCenterFindForm.componentSetter(element);
    }

    constructor(public tipPopupService: TipPopupService, public tipSharedService: TipSharedService) {   
        this.angularDataService = tipSharedService.angularDataService;
        this.name = 'tipPopup';
    }
    
    ngOnInit(): void {
        this.userData = this.angularDataService.getUser().getUserData();
        this.screenIsViewOnly = false;
        this.currentPopupInfo = { 
            "elements": [],
            "popupId": 0,
            "popupTitle": "",
            "model": "",
            "moduleType": "",
            "auditTrail": false,
        };
        this.currentPopupData = {};
    }

    ngAfterViewInit() {
        this.updateViews();
    }

    clickPopupOkFunction() {
        if (this.isPreview || !this.dataEdited) {
            hideModal('#tipPopupModal');
        } else {
            let params: TipPopupRequestResponseDTO = this.prepareParamsForOkFunction();
            this.tipPopupService.saveTipPopupData(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    hideModal('#tipPopupModal');
                }
            });
        }
        this.currentPopupData = {};
        if (!this.screenIsViewOnly && this.allRequiredFieldsPopulatedForPopup()) {
            this.onOkClicked.emit({record: this.record, letter: this.letter});
        }
    }

    allRequiredFieldsPopulatedForPopup() : boolean {
        let requiredFieldsPopulated = true;
        this.currentPopupInfo.elements.forEach(element => {
            if (element.isRequired && isNullOrEmpty(this.currentPopupData[element.bindValue])) {
                requiredFieldsPopulated = false;
            }
        });
        return requiredFieldsPopulated;
    }

    prepareParamsForOkFunction() {
        let popupParams: TipPopupRequestResponseDTO = {
            popupId: this.popupId,
            moduleType: this.moduleType,
        };
        let params = lodash.cloneDeep(this.currentPopupData);
        let popupElements: TipQaUiElement[] = this.extractSubElements(this.currentPopupInfo.elements);
        popupParams[this.currentPopupInfo.model] = [convertDateBeforeSavingToDb(params, popupElements)];
        return popupParams;
    }

    showWarningMessage(msg: string) {        
        return this.tipSharedService.messageDialogBoxService.show(this.lang[msg] ? this.lang[msg] : msg, MESSAGE_DIALOG_BOX.OK);
    }

    getPopupData(): Promise<string> {
        if (this.isPreview) {
            return Promise.resolve('');
        } else {
            return new Promise((resolve) => {
                let params: TipPopupRequestDTO = {
                    "moduleSn": this.moduleSn,
                    "popupId": this.popupId,
                    "businessUnit": this.record.businessUnit, 
                    "letter": this.letter,
                    "moduleName": this.moduleType,
                    "fromAuditTrail": false, 
                    "rStatus": "A",
                    "lineNumber": this.lineNumber
                };
                return this.tipPopupService.getTipPopupData(params).subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        this.currentPopupData = data[this.currentPopupInfo.model] ? data[this.currentPopupInfo.model][0] : {};
                        this.populateDropDownValues();
                        if(this.popupId === TIP_POPUP_IDS.NC_CONCLUSION_POPUP) {
                            this.currentPopupData.ncsn = this.moduleSn;
                            this.currentPopupData.ncLetter = this.letter;
                            this.currentPopupData.businessUnit = this.record.businessUnit;
                            this.fetchTextFromMtsn(this.moduleType, "commentsText", "commentsMtsn").then(() => {
                                resolve('');
                            });
                        }
                    }
                    resolve('');
                });
            });
        }
    }

    populateDropDownValues() {
        this.currentPopupInfo.elements.forEach(element => {
            if (element.elementType.toLowerCase().includes('dropdown')) {
                this.currentPopupData[element.dropdownselection + ""] = lodash.get(this.additionalParams,"dropDownData."+element.dropdownselection,[]);
            }
        });
    }

    fetchTextFromMtsn(moduleType: string, textField: string, mtsnField: string): Promise<void> {
        let memoTextRequaetObj: MemoRequestDTO = {
            "moduleType":   moduleType,
            "rStatus":      "A",
            "mtsn":         this.currentPopupData[mtsnField],
            "businessUnit": this.userData.businessUnit
        };
        if (memoTextRequaetObj.mtsn != null && memoTextRequaetObj.mtsn != 0) {
            return new Promise((resolve) => {
                this.tipPopupService.getMemoText(memoTextRequaetObj).subscribe(data => {
                    this.currentPopupData[textField] = data.text;
                    resolve();
                });
            });
        } else {
            this.currentPopupData[textField] = "";
            return Promise.resolve();
        }
    }

    textAreaFieldEdited(modifyCheckFlagProperty: string) {
        this.currentPopupData[modifyCheckFlagProperty] = "T";
        this.dataModified();
    }

    openTipPopup(params: {popupId: number, screenIsViewOnly: boolean, letter?: string,
    record?: any, isPreview?: boolean, isRequired?: boolean, additionalParams?, moduleSn?: number, lineNumber?: number}) {
        this.popupId = params.popupId;
        this.moduleSn = params.moduleSn;
        this.screenIsViewOnly = params.screenIsViewOnly;
        this.letter = params.letter ? params.letter.charAt(0) : null;
        this.record = params.record;
        this.letterOrd = params.letter ? params.letter.charCodeAt(0) : 0;
        this.isPreview = params.isPreview;
        this.isRequired = params.isRequired;
        this.additionalParams = params.additionalParams;
        this.lineNumber = params.lineNumber;
        this.currentPopupInfo = this.tipPopupService.getPopupView(this);
        this.dataEdited = false;
        this.getPopupData().then(() => {
            this.updateViews();
        });
        this.tipPopupService.validatePopupData(this).then(() => {
            setTimeout(() => {
                showModal('#tipPopupModal');
            	if(this.currentPopupInfo.isMultipleTab) {
                    this.navigateToTab(0);
            	}
                if (this.additionalParams && this.additionalParams.modalWidth) {
                    document.getElementById("tipPopupModalDialog").style.width = this.additionalParams.modalWidth;
                } else {
                    document.getElementById("tipPopupModalDialog").style.width = "1000px";
                }
            }, 0);
        })
    }

    clickPopupCancelFunction() {
        this.dataEdited = false;
        this.activeTabTitle.classList.remove('active');
    }

    clickAudit() {
        let params: any = {
            "businessUnit":  this.record?.businessUnit, 
            "letter": this.letter,
            "moduleName": this.moduleType,
            "isPreview" : this.isPreview,
        };
        // this.auditTrailModal.loadComponent().then((element) => {
        //     element.showAuditTrail(params);
        // });
    }

    updateViews(): void {
        let popupElements = this.extractSubElements(this.currentPopupInfo.elements);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(popupElements);
        this.updateUiElementDataSource();
    }

    updateUiElementDataSource(): void {
        let popupElements = this.extractSubElements(this.currentPopupInfo.elements);
        let combinedArrayOfAllSection = [popupElements];
        uiLayoutUtils.bindDataSourceToAllUiElements(combinedArrayOfAllSection, this);
    }

    dataModified() {
        this.dataEdited = true;
    }

    openWorkCenterFindForm(): void {
        this.workCenterFindForm.loadComponent().then(element => {
            let locateCode = (this.moduleType == "NC" &&  lodash.get(this.additionalParams, "ncType.useLocationWorkCenterRel", null) == 'T') ? this.record.ncLocation : null;
            element.showFindForm(false, locateCode);
        });
    }

    workCenterFindFormGridClickOK(selectedRow: WorkCenterFindFormEvent): void {
        this.currentPopupData.wcCode = selectedRow[0].workCenter;
        if ('workCenter' in this.currentPopupData) {
            this.currentPopupData.workCenter = selectedRow[0].workCenter;
        } else if ('wcCode' in this.currentPopupData) {
            this.currentPopupData.wcCode = selectedRow[0].workCenter;
        }
        this.dataModified();
    }

    extractSubElements(elements: TipQaUiElement[]) {
        let updatedElements = [];
        elements.forEach((element) => {
            if(!isNullOrEmpty(element.subElements)) {
                if(element.elementType === 'tippopuptabgroup') {
                    updatedElements.push(...this.extractSubElements(element.subElements));
                } else {
                    updatedElements.push(...element.subElements);
                }
            } else {
                updatedElements.push(element);
            }
        });
        return updatedElements;
    }

    navigateToTab(newActiveTabIndex: number): void {
        if(!isNullOrUndefined(this.activeTabTitle)) {
            this.activeTabTitle.classList.remove(this.activeClassName);
        }
        this.makeTabActive(newActiveTabIndex);
    }

    makeTabActive(newActiveTabIndex: number): void {
        this.currentPopupInfo.elements.forEach((element) => {
            if(element.elementType == "tippopuptabgroup") {
                if(this.activeTabIndex >= 0) {
                    element.subElements[this.activeTabIndex].isTabActive = false;
                }
                element.subElements[newActiveTabIndex].isTabActive = true;
                this.activeTabIndex = newActiveTabIndex;
            }
        });
        this.makeTitleActive(newActiveTabIndex);
    }

    makeTitleActive(newActiveTabIndex: number): void {
        this.activeTabTitle = document.getElementById(this.tabTitlePrefix + newActiveTabIndex);
		this.activeTabTitle.classList.add(this.activeClassName);
    }
}

export type TipPopupUiElement = {
    popupId: number;
    popupTitle: string;
    model: string;
    moduleType: string;
    auditTrail: boolean;
    elements: TipQaUiElement[];
    subElements?: TipQaUiElement[];
    prepareElements?(self: TipPopupComponent): void;
    isMultipleTab?: boolean;
}

export type popupOkClickType = {
    record: any,
    letter: string
}

