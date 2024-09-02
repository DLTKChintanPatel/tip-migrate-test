
import { Component, OnInit, Input, AfterViewInit, ViewChild, Output, EventEmitter } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipPopupService } from './tip-popup.service';
import { MESSAGE_DIALOG_BOX} from '../../common/enums-angular';
import { TipQaUiElement } from '../tip-qa-ui/tip-qa-ui.types';
import { TipPopupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tipPopupRequestDTO.model';
import { TipPopupRequestResponseDTO } from 'src/sm_client/app/common/dataservice/dto/tipPopupRequestResponseDTO.model';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { convertDateBeforeSavingToDb } from 'src/sm_client/app/utils/tipUtils';
import lodash from 'lodash';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from '../../common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';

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
    popupView: TipPopupUiElement[];
    record: any;
    lineItem: any;
    letter: string;
    letterOrd: number;
    isPreview: boolean;
    isRequired: boolean;
    dataEdited: boolean;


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
        this.buildPopupView();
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

        if (!this.screenIsViewOnly) {
            this.onOkClicked.emit({record: this.record, letter: this.letter});
        }
    }

    prepareParamsForOkFunction() {
        let popupParams: TipPopupRequestResponseDTO = {
            popupId: this.popupId,
            moduleType: this.moduleType,
        };
        let params = lodash.cloneDeep(this.currentPopupData);
        popupParams[this.currentPopupInfo.model] = [convertDateBeforeSavingToDb(params, this.currentPopupInfo.elements)];
        return popupParams;
    }

    showWarningMessage(msg: string) {        
        return this.tipSharedService.messageDialogBoxService.show(this.lang[msg] ? this.lang[msg] : msg, MESSAGE_DIALOG_BOX.OK);
    }

    getPopupData(): Promise<string> {
        if (this.isPreview) {
            return Promise.resolve('');
        } else {
            return new Promise((resovle) => {
                let params: TipPopupRequestDTO = {
                    "moduleSn": this.moduleSn,
                    "popupId": this.popupId,
                    "businessUnit": this.record.businessUnit, 
                    "letter": this.letter,
                    "moduleName": this.moduleType,
                    "fromAuditTrail": false, 
                    "rStatus": "A"
                };
                return this.tipPopupService.getTipPopupData(params).subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        this.currentPopupData = data[this.currentPopupInfo.model] ? data[this.currentPopupInfo.model][0] : {};
                        this.populateDropDownValues();
                    }
                    resovle('');
                });
            });
        }
    }

    populateDropDownValues() {
        this.populateStaticDropDownValues();
        this.currentPopupInfo.elements.forEach(element => {
            if (element.elementType.includes('dropdown')) {
                if (element.codeTypeSn) {
                    this.currentPopupData[element.dropdownselection + ""] = lodash.get(this.additionalParams,"popupCodeSetupData.gDllCodes",[])
                .filter(code => code.codetypeSn == element.codeTypeSn).map(code => code.codeId);
                } else {
                    this.currentPopupData[element.dropdownselection + ""] = this.dropDownStaticValues
                    .find(code => code.codeList == element.dropdownselection + "").values;
                }
            }
        });
    }

    populateStaticDropDownValues() {
        this.dropDownStaticValues = [
            {
                "codeList": "majMinList",
                "values": ["Maj", "Min"],
            },
        ]
    }

    openTipPopup(params: {popupId: number, screenIsViewOnly: boolean, letter?: string,
    record?: any, lineItem?: any, isPreview?: boolean, isRequired?: boolean, additionalParams?, moduleSn?: number}) {
        this.popupId = params.popupId;
        this.moduleSn = params.moduleSn;
        this.screenIsViewOnly = params.screenIsViewOnly;
        this.letter = params.letter ? params.letter.charAt(0) : null;
        this.record = params.record;
        this.lineItem = params.lineItem;
        this.letterOrd = params.letter ? params.letter.charCodeAt(0) : 0;
        this.isPreview = params.isPreview;
        this.isRequired = params.isRequired;
        this.additionalParams = params.additionalParams;
        
        this.buildPopupView();
        this.currentPopupInfo = this.popupView.find((element) => element.popupId === this.popupId);
        this.getPopupData().then(() => {
            this.updateViews();
        });
        setTimeout(() => {
            showModal('#tipPopupModal');
            if (this.additionalParams && this.additionalParams.modalWidth) {
                document.getElementById("tipPopupModalDialog").style.width = this.additionalParams.modalWidth;
            } else {
                document.getElementById("tipPopupModalDialog").style.width = "1000px";
            }
        }, 0);
    }

    clickPopupCancelFunction() {
        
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
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.currentPopupInfo.elements);
        this.updateUiElementDataSource();
    }

    updateUiElementDataSource(): void {
        let combinedArrayOfAllSection = [this.currentPopupInfo.elements];
        uiLayoutUtils.bindDataSourceToAllUiElements(combinedArrayOfAllSection, this);
    }

    buildPopupView() {
        this.popupView = this.tipPopupService.getPopupView(this);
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
}

export type TipPopupUiElement = {
    popupId: number;
    popupTitle: string;
    model: string;
    moduleType: string;
    auditTrail: boolean;
    elements: TipQaUiElement[];
}

export type popupOkClickType = {
    record: any,
    letter: string
}

