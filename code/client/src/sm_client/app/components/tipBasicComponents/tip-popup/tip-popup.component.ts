import { Component, OnInit, Input, AfterViewInit, ViewChild, Output, EventEmitter, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipPopupService } from './tip-popup.service';
import { GRID_CONTAINERS_GENERIC_NAMES, INFO_DRILLDOWN_TYPE, MESSAGE_DIALOG_BOX, TIP_POPUP_IDS} from 'src/sm_client/app/components/common/enums-angular';
import { TipQaUiElement, TipQaUiElementId } from '../tip-qa-ui/tip-qa-ui.types';
import { TipPopupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tipPopupRequestDTO.model';
import { TipPopupRequestResponseDTO } from 'src/sm_client/app/common/dataservice/dto/tipPopupRequestResponseDTO.model';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { convertDateBeforeSavingToDb, convertGridDateBeforeSavingToDb } from 'src/sm_client/app/utils/tipUtils';
import lodash from 'lodash';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from '../../common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { isNullOrEmpty, isNullOrEmptyString, isNullOrUndefined, isNullOrUndefinedOrOnlySpaces, isObjectNullOrEmpty, isNullOrEmptyZeroAsNotNull } from 'src/sm_client/app/utils/objectUtils';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { TipGridColumn, TipGridConfig } from '../grid/grid.types';
import { GridComponent } from '../grid/grid.component';
import dxDataGrid, { ContentReadyEvent, RowClickEvent } from 'devextreme/ui/data_grid';
import { LocationFindFormComponent, LocationFindFormEvent } from '../../common/findFormAngular/locationFindForm/locationFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from '../../common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { dateToFrmtDateDetailedWithoutAmPm, dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { PopupSetupResponseDTO } from 'src/sm_client/app/common/dataservice/dto/popupSetupResponseDTO.model';
import { InfoDrilldownRequestDTO } from 'src/sm_client/app/common/dataservice/dto/infoDrilldownRequestDTO.model';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { PersonnelIdFindFormComponent, PersonnelIdFindFormEvent } from '../../common/findFormAngular/personnelIdFindForm/personnelIdFindForm.component';
import { JobCodeFindFormComponent } from '../../common/findFormAngular/jobCodeFindForm/jobCodeFindForm.component';
import { TmJobCode } from 'src/sm_client/app/common/dataservice/domain/tmJobCode.model';
import { FindFormLoginIdRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model';
import { WorkCenterListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workCenterListRequestDTO.model';
import { firstValueFrom } from 'rxjs/internal/firstValueFrom';
import { DefectCodeFindFormComponent, DefectCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.component';
import { CauseCodeFindFormComponent, CauseCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/causeCodeFindForm/causeCodeFindForm.component';
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { FindFormWorkCenterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormWorkCenterRequestDTO.model';
import { ExtendedNonconform, NcLineItem } from '../../nonconformance/nonconformanceCommon.controller';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipPopupUiElements } from '../tip-popup-ui-elements/tip-popup-ui-elements.component';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';

@Component({
    selector: 'tip-popup',
    templateUrl: './tip-popup.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        LocationFindFormComponent,
        LoginIdFindFormComponent,
        WorkCenterFindFormComponent,
        FactoryFindFormComponent,
        DefectCodeFindFormComponent,
        CauseCodeFindFormComponent,
        PartNumberFindFormComponent,
        PersonnelIdFindFormComponent,
        JobCodeFindFormComponent,
        TipInfoDrilldownComponent,
        TipPopupUiElements,
        TipAttributeDirectivesModule,
        DxHtmlEditorModule
    ],})
export class TipPopupComponent implements OnInit, AfterViewInit {
    lang = input<any>();
    @Input() moduleType: any;
    @Input() tabName?: string;
    @Output() onOkClicked = new EventEmitter<popupOkClickType>();
    @Output() onCancelClicked = new EventEmitter<void>();
    angularDataService: AngularDataService;
    userData: any;
    name: string;
    currentPopupData: any;
    currentPopupHistDataList: any[];
    currentPopupHistData: any;
    currentPopupInfo: TipPopupUiElement;
    currentPopupHistInfo: TipPopupUiElement;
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
    auditModalButtonText: string;

    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    factoryFindForm = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    defectCodeFindForm = new LazyLoadedChildHelper<DefectCodeFindFormComponent>();
    causeCodeFindForm = new LazyLoadedChildHelper<CauseCodeFindFormComponent>();
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    additionalParams: PopupAdditionalParamsType;
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    personnelIdFindForm = new LazyLoadedChildHelper<PersonnelIdFindFormComponent>();
    jobCodeFindForm = new LazyLoadedChildHelper<JobCodeFindFormComponent>();
    moduleSn: any;
    dropDownStaticValues: any[];
    isDataSaveEnabled: boolean;
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(element: WorkCenterFindFormComponent) {
        this.workCenterFindForm.componentSetter(element);
    }
    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        this.locationFindForm.componentSetter(element);
    }
    @ViewChild(FactoryFindFormComponent) set factoryFindFormInit(element: FactoryFindFormComponent) {
        this.factoryFindForm.componentSetter(element);
    }
    @ViewChild(LoginIdFindFormComponent)  set loginIdFindFormInit(element:   LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }
    @ViewChild(PersonnelIdFindFormComponent) set personnelIdFindFormInit(element: PersonnelIdFindFormComponent) {
        this.personnelIdFindForm.componentSetter(element);
    }
    @ViewChild(JobCodeFindFormComponent) set jobCodeFindFormInit(element: JobCodeFindFormComponent) {
        this.jobCodeFindForm.componentSetter(element);
    }
    @ViewChild(DefectCodeFindFormComponent) set defectCodeFindFormInit(element: DefectCodeFindFormComponent) {
        this.defectCodeFindForm.componentSetter(element);
    }
    @ViewChild(CauseCodeFindFormComponent) set causeCodeFindFormInit(element: CauseCodeFindFormComponent) {
        this.causeCodeFindForm.componentSetter(element);
    }
    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(element);
    }

    auditGridContainer: string;
	auditGridGenericName: string;
	auditGridConfig: TipGridConfig<any>;
	@ViewChild('popupAuditTrailGrid') auditDataGrid: GridComponent;
    selectedFieldForFindForm: string;
    selectedFieldDesc: string;
    selectedFieldForLoginIdFindForm: string;
    currentPersonnelIdFieldMapping: {[key: string]: string};
    currentJobCodeFieldMapping: {[key: string]: string};

    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownComponentInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDownComponent.componentSetter(element);
    }

    constructor(public tipPopupService: TipPopupService, public tipSharedService: TipSharedService) {
        this.angularDataService = tipSharedService.angularDataService;
        this.name = 'tipPopup';
    }

    ngOnInit(): void {
        this.userData = this.angularDataService.getUser().getUserData();
        this.screenIsViewOnly = false;
        this.setInitialData();
    }

    ngAfterViewInit() {
        this.updateViews();
    }

    setInitialData() {
        this.currentPopupInfo = {
            "elements": [],
            "popupId": 0,
            "popupTitle": "",
            "model": "",
            "moduleType": "",
            "auditTrail": false,
        };
        this.currentPopupHistInfo = lodash.cloneDeep(this.currentPopupInfo);
        this.currentPopupData = {};
        this.currentPopupHistDataList = [];
        this.currentPopupHistData = {};
    }

    clickPopupOkFunction() {
        this.validatePopupDataBeforeSaving().then((isPopupValid) => {
            if(isPopupValid) {
                if(this.isDataSaveEnabled) {
                    if (this.isPreview || !this.dataEdited) {
                        hideModal('#tipPopupModal');
                    } else {
                        let params: TipPopupRequestResponseDTO = this.prepareParamsForOkFunction();
                        this.tipPopupService.saveTipPopupData(params).subscribe(data => {
                            if (data.message) {
                                let errorMessage = this.processValidationMessage(data.message);
                                this.showWarningMessage(errorMessage);
                            } else {
                                hideModal('#tipPopupModal');
                            }
                        });
                    }
                    if(!(this.screenIsViewOnly || this.isPreview) && this.allRequiredFieldsPopulatedForPopup(this.currentPopupInfo.elements)) {
                        this.onOkClicked.emit({record: this.record, letter: this.letter});
                    }
                } else {
                    let warningMessage = this.getVariMessage('COULD_NOT_CHNG_POP_INFO');
                    this.showWarningMessage(warningMessage);
                }
            }
        });
    }

    allRequiredFieldsPopulatedForPopup(elements: TipQaUiElement[]) : boolean {
        let requiredFieldsPopulated = true;
        elements.forEach(element => {
            if (element.isRequired && isNullOrEmpty(this.currentPopupData[element.bindValue])) {
                requiredFieldsPopulated = false;
            }
            if (lodash.size(element.subElements) > 0) {
                requiredFieldsPopulated = requiredFieldsPopulated && this.allRequiredFieldsPopulatedForPopup(element.subElements);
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
        let excludeDateConversionElementId: TipQaUiElementId[] = ['ncConcProdPermitPopupReviewDate']
        if (this.currentPopupInfo.model) {
            if (!params.businessUnit) {
                params.businessUnit = this.record?.businessUnit || this.userData.businessUnit;
            }
            popupParams[this.currentPopupInfo.model] = [convertDateBeforeSavingToDb(params, popupElements, excludeDateConversionElementId)];
        }
        // Add grid data if popup is configured to save grid data on OK
        if (this.currentPopupInfo.saveGridDataOnOk) {
            this.addGridDataToParams(popupParams, this.currentPopupInfo.elements);
        }
        return popupParams;
    }

    showWarningMessage(msg: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), MESSAGE_DIALOG_BOX.OK);
    }

    getPopupData(fromAuditTrail: boolean): Promise<string> {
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
                    "fromAuditTrail": fromAuditTrail,
                    "rStatus": "A",
                    "lineNumber": this.lineNumber,
                    "tabName": this.tabName
                };
                return this.tipPopupService.getTipPopupData(params).subscribe(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    }
                    if (!data.message || data.messageType === 'info') {
                        if(fromAuditTrail) {
                            this.currentPopupHistDataList = data[this.currentPopupInfo.model] ? data[this.currentPopupInfo.model] : [];
                        } else {
                            this.currentPopupData = data[this.currentPopupInfo.model] ? data[this.currentPopupInfo.model][0] : {};
                            if(!isNullOrUndefined(data.containsDefault) && data.containsDefault) {
                                if(this.screenIsViewOnly) {
                                    // view only popup should not be displaying default data
                                    this.currentPopupData = {}
                                } else {
                                    // to ensure popup data is saved when popup is populated with default data, and user doesn't change anything before saving.
                                    this.dataModified();
                                }
                            }
                            this.isDataSaveEnabled = this.canSavePopupData();
                            // Map grid results after getting the data
                            let popupElements = this.extractSubElements(this.currentPopupInfo.elements);
                            this.mapGridResults(popupElements, data);
                        }
                    }
                    resolve('');
                });
            });
        }
    }

    populateDropDownValues() {
        if (this.currentPopupInfo.isMultipleTab) {
            this.currentPopupInfo.elements.forEach(element => {
                if (element.subElements) {
                    element.subElements.forEach(subElement => {
                        if (subElement.subElements) {
                            subElement.subElements.forEach(ele => {
                                if (ele.elementType.toLowerCase().includes('dropdown')) {
                                    this.currentPopupData[ele.dropdownselection + ""] = lodash.get(this.additionalParams,"dropDownData."+ele.dropdownselection,[]);
                                }
                            })
                        }
                    })
                }

            });
        } else {
            let popupElements = this.extractSubElements(this.currentPopupInfo.elements);
            popupElements.forEach(element => {
                if (element.elementType.toLowerCase().includes('dropdown')) {
                    this.currentPopupData[element.dropdownselection + ""] = lodash.get(this.additionalParams,"dropDownData."+element.dropdownselection,[]);
                }
                if (element.subElements) {
                    element.subElements.forEach(subElement => {
                        if(subElement.elementType.toLowerCase().includes('dropdown')){
                            this.currentPopupData[subElement.dropdownselection + ""] = lodash.get(this.additionalParams,"dropDownData."+subElement.dropdownselection,[]);
                        }
                    })
                }
            });
        }
    }

    fetchTextFromMtsn(moduleType: string, textField: string, mtsnField: string, fromAuditTrail: boolean = false): Promise<void> {
        let mtsn = fromAuditTrail ? this.currentPopupHistData[mtsnField] : this.currentPopupData[mtsnField];
        let memoTextRequestObj: MemoRequestDTO = {
            "moduleType":   moduleType,
            "rStatus":      "A",
            "mtsn":         mtsn,
            "businessUnit": this.userData.businessUnit
        };

        if (memoTextRequestObj.mtsn != null && memoTextRequestObj.mtsn != 0) {
            return new Promise((resolve) => {
                this.tipPopupService.getMemoText(memoTextRequestObj).subscribe(data => {
                    if(fromAuditTrail) {
                        this.currentPopupHistData[textField] = data.text;
                    } else {
                        this.currentPopupData[textField] = data.text;
                    }
                    resolve();
                });
            });
        } else {
            if(fromAuditTrail) {
                this.currentPopupHistData[textField] = "";
            } else {
                this.currentPopupData[textField] = "";
            }
            return Promise.resolve();
        }
    }

    textAreaFieldEdited(modifyCheckFlagProperty: string) {
        this.currentPopupData[modifyCheckFlagProperty] = "T";
        this.dataModified();
    }

    preparePopupSpecificData(): Promise<void> {
        if(this.isPreview) {
            return Promise.resolve();
        } else if(this.popupId === TIP_POPUP_IDS.NC_CONCLUSION_POPUP) {
            return this.fetchTextFromMtsn(this.moduleType, "commentsText", "commentsMtsn", false);
        } else if( this.popupId === TIP_POPUP_IDS.NC_CONC_PROD_PERMIT_POPUP) {
            this.currentPopupData.ncLetterAndLineNumber = this.letter + this.lineNumber;
            this.currentPopupData.lineNumber = this.lineNumber;
            Promise.resolve();
        } else if(this.popupId === TIP_POPUP_IDS.NC_PREDISP_POPUP_9) {
            this.currentPopupData.ncLetterAndLineNumber = this.letter + this.lineNumber;
            this.currentPopupData.lineNumber = this.lineNumber;
            this.currentPopupData.ncLetter = this.letter;
            Promise.resolve();
        } else if(this.popupId === TIP_POPUP_IDS.CA_CONCLUSION_POPUP) {
            return this.fetchTextFromMtsn(this.moduleType, "commentsText", "commentsMtsn", false);
        } else if(this.popupId === TIP_POPUP_IDS.CA_GENERIC_POPUP_2) {
            this.currentPopupData.caLetter = this.letter;
            Promise.resolve();
        } else if(this.popupId === TIP_POPUP_IDS.NC_DISP_POPUP_7) {
            this.currentPopupData.ncPn = this.additionalParams.recordProperties.get("ncPn");
            this.toggleRedBorder();
            Promise.resolve();
        } else if(this.popupId === TIP_POPUP_IDS.CA_DISCREPANCY_POPUP_1) {
            return this.fetchTextFromMtsn(this.moduleType, "charasticText", "charasticMtsn", false).then(() => {
                return this.fetchTextFromMtsn(this.moduleType, "extentText", "extentMtsn", false);
            });
        } else if(this.popupId === TIP_POPUP_IDS.NC_FAILURE_LEVEL_POPUP) {
            this.currentPopupData.serialNumber = this.additionalParams.parentNcSerialNum;
            this.currentPopupData.defectCode = this.additionalParams.parentNcDefectCode;
            this.currentPopupData.defectCodeDesc = this.additionalParams.parentNcDefectCodeDesc;
        } else if(this.popupId === TIP_POPUP_IDS.NC_CUST_INTERFACE_POPUP) {
            this.currentPopupData.ncLetterAndLineNumber = this.letter + this.lineNumber;
            Promise.resolve();
        } else {
            return Promise.resolve();
        }
    }

    async openTipPopup(params: TipPopupParamsType) {
        this.popupId = params.popupId;
        this.moduleSn = params.moduleSn;
        this.screenIsViewOnly = params.screenIsViewOnly;
        this.letter = params.letter ? params.letter : null;
        this.record = params.record;
        this.letterOrd = params.letter ? params.letter.charCodeAt(0) : 0;
        this.isPreview = params.isPreview;
        this.isRequired = params.isRequired;
        this.additionalParams = params.additionalParams;
        this.lineNumber = params.lineNumber;
        this.currentPopupInfo = this.tipPopupService.getPopupView(this);
        this.dataEdited = false;
        this.isDataSaveEnabled = true;

        await this.getPopupData(false);
        await this.preparePopupSpecificData();
        this.populateDropDownValues();
        this.updateViews();

        this.tipPopupService.validatePopupData(this).then(() => {
            setTimeout(() => {
                showModal('#tipPopupModal');
            	if(this.currentPopupInfo.isMultipleTab) {
                    this.navigateToTab(0);
            	}
                if (this.additionalParams && this.additionalParams.modalWidth) {
                    document.getElementById("tipPopupModalDialog").style.width = this.additionalParams.modalWidth;
                    if (this.popupId == TIP_POPUP_IDS.NC_MARINE_LOCATION_POPUP_64 || this.popupId == TIP_POPUP_IDS.CA_MARINE_LOCATION_POPUP || this.popupId == TIP_POPUP_IDS.AM_MARINE_LOCATION_POPUP) {
                        document.getElementById("tipPopupModalBody").classList.add("no-padding");
                    }
                } else {
                    document.getElementById("tipPopupModalDialog").style.width = "1000px";
                }
            }, 0);
        })
    }

    clickPopupCancelFunction() {
        this.dataEdited = false;
        this.activeTabTitle?.classList.remove('active');
        this.isDataSaveEnabled = true;
        this.onCancelClicked.emit();
    }

    clickAudit() {
        this.getPopupData(true).then(() => {
            let currentAuditRecord = this.currentPopupHistDataList.length > 0 ? this.currentPopupHistDataList[0] : {};
            return this.auditRecordChanged(currentAuditRecord);
        }).then(() => {
            this.currentPopupHistInfo = this.tipPopupService.getPopupView(this, true);
            this.updateViews(true);
            this.setAuditTrailModalSettingsAndOpenAuditTrail(this.currentPopupHistInfo);
        });
    }

    updateViews(fromAuditTrail: boolean = false): void {
        let elements = fromAuditTrail ? this.currentPopupHistInfo.elements : this.currentPopupInfo.elements;
        let popupElements = this.extractSubElements(elements);
        uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(popupElements);
        this.updateUiElementDataSource(fromAuditTrail);
        this.setupGridElements(popupElements);
    }

    updateUiElementDataSource(fromAuditTrail: boolean = false): void {
        let elements = fromAuditTrail ? this.currentPopupHistInfo.elements : this.currentPopupInfo.elements;
        let popupElements = this.extractSubElements(elements);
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
        if ('workCenter' in this.currentPopupData) {
            this.currentPopupData.workCenter = selectedRow[0].workCenter;
        } else if ('wcCode' in this.currentPopupData) {
            this.currentPopupData.wcCode = selectedRow[0].workCenter;
        } else if('workCenterResp' in this.currentPopupData || this.popupId == TIP_POPUP_IDS.CA_DISCREPANCY_POPUP_1) {
            this.currentPopupData.workCenterResp = selectedRow[0].workCenter;
        }
        this.dataModified();
    }

    openLocationFindForm(): void {
        this.locationFindForm.loadComponent().then(element => {
            let findFormParams = {
                "moduleType":               "NC"
            };
            element.showFindForm(findFormParams);
        });
    }

    openLoginIdFindForm(fieldName: string): void{
        this.loginIdFindForm.loadComponent().then(element => {
            this.selectedFieldForLoginIdFindForm = fieldName;
            element.showFindForm();
        })
    }



    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent): void {
        this.currentPopupData[this.selectedFieldForLoginIdFindForm] = rows[0].loginId;
        this.dataModified();
    }

    locationFindFormGridClickOK(selectedRow: LocationFindFormEvent): void {
        this.currentPopupData.locationResp = selectedRow[0].locateCode;
        this.dataModified();
    }

    openFactoryFindForm(): void {
        this.factoryFindForm.loadComponent().then(element => {
            element.showFindForm("NC", false);
        });
    }

    factoryFindFormGridClickOK(selectedRow: FactoryFindFormEvent): void {
        this.currentPopupData.departmentResp = selectedRow[0].factoryCode;
        this.dataModified();
    }

    extractSubElements(elements: TipQaUiElement[]) {
        let updatedElements = [];
        elements.forEach((element) => {
            if(!isNullOrEmpty(element.subElements)) {
                updatedElements.push(...this.extractSubElements(element.subElements));
            } else {
                updatedElements.push(element);
            }
        });
        return updatedElements;
    }

    prepareAuditTrailGridConfig(popupInfo: TipPopupUiElement): TipGridConfig<any> {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.auditGridContainer);

        gridConfig.columns = popupInfo.getAuditGridColumns(this.lang());
		gridConfig.height = 500;
        gridConfig.scrolling = {
            "mode": "standard"
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e: ContentReadyEvent) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            e.component.selectRowsByIndexes([0]);
            e.component.endUpdate();
            this.currentPopupHistData = e.component.getSelectedRowsData()[0];
        };

        gridConfig.onRowClick = (e: RowClickEvent) => {
            if(!isNullOrUndefined(e.data)) {
                self.auditRecordChanged(e.data).then(() => {
                    self.updateViews(true);
                });
            }
        };

        return gridConfig;
    }

    auditRecordChanged(record: any): Promise<void> {
        this.currentPopupHistData = record;
        this.copyCommonDataFromOrigToHist();

        if(isObjectNullOrEmpty(this.currentPopupHistData)) {
            return Promise.resolve();
        }

        if (this.popupId === TIP_POPUP_IDS.NC_CONCLUSION_POPUP) {
            return this.fetchTextFromMtsn(this.moduleType, "commentsText", "commentsMtsn", true);
        } else if (this.popupId === TIP_POPUP_IDS.CA_CONCLUSION_POPUP) {
            return this.fetchTextFromMtsn(this.moduleType, "commentsText", "commentsMtsn", true);
        } else {
            return Promise.resolve();
        }
    }

    /**
     * * This method copies the following properties from original record to history record:
     * * dropdownselection
     * * These properties are required for the Audit Trail to show additional data.
     */
    copyCommonDataFromOrigToHist() {
        this.currentPopupInfo.elements.forEach(element => {
            if (element.elementType.toLowerCase().includes('dropdown')) {
                this.currentPopupHistData[element.dropdownselection + ""] = lodash.cloneDeep(this.currentPopupData[element.dropdownselection + ""]);
            }
            if (element.subElements) {
                element.subElements.forEach(subElement => {
                    if(subElement.elementType.toLowerCase().includes('dropdown')){
                        this.currentPopupHistData[subElement.dropdownselection + ""] = lodash.get(this.additionalParams,"dropDownData."+subElement.dropdownselection,[]);
                    }
                })
            }
        });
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

    ncConcessionProdPopupReviewButtonClicked(): void {
        this.currentPopupData.insp = this.userData.loginId;
        this.currentPopupData.inspDate = dateToFrmtDateDetailedWithoutAmPm(new Date());
        this.dataModified();
    }

    ncGenPop1StampValChanged(event, element) {
        let today = new Date();  // Get today's date
        let yesterday = new Date(today);  // Clone today's date
        yesterday.setDate(today.getDate() - 1);
        if (element.bindValue == 'operIdRemove') {
            this.currentPopupData['operDateRemove'] = yesterday;
        } else if (element.bindValue == 'qualIdRemove') {
            this.currentPopupData['qualDateRemove'] = yesterday;
        } else if (element.bindValue == 'operIdFailure') {
            this.currentPopupData['operDateFailure'] = yesterday;
        } else if (element.bindValue == 'qualIdFailure') {
            this.currentPopupData['qualDateFailure'] = yesterday;
        }
    }

    canSavePopupData(): boolean {
        if(this.popupId === TIP_POPUP_IDS.NC_PREDISP_POPUP_9) {
            return !(this.lineNumber > 0 && this.currentPopupData.lineNumber == 0 && !isNullOrEmptyString(this.currentPopupData.ncLetter));
        } else {
            return true;
        }
    }

    getVariMessage(keyFori18nTranslation: string) {
        /** Trim the key first and then
         * if it exists in property file return value  else return key
         **/
        let translatedi18nPropertyValue = keyFori18nTranslation.trim();
        if (this.lang()?.[translatedi18nPropertyValue]) {
            translatedi18nPropertyValue = this.lang()?.[translatedi18nPropertyValue];
        }
        return translatedi18nPropertyValue;
    }

    validatePopupDataBeforeSaving(): Promise<boolean> {
        if(this.tipSharedService.stateInfoService.getCurrentState() == "/app/nctypesetup/nctypesetuppopup") {
            return Promise.resolve(true);
        }

        if(this.popupId == TIP_POPUP_IDS.CA_CONCLUSION_POPUP) {
            return this.validateCaConclusionPopupDataBeforeSaving();
        } else if(this.popupId == TIP_POPUP_IDS.NC_PREDISP_POPUP_13){
            return this.validatePredisp13PopupDataBeforeSaving();
        }  else if(this.popupId == TIP_POPUP_IDS.NC_FAILURE_LEVEL_POPUP) {
            return this.validateNcFailureLevelPopupDataBeforeSaving();
        } else if(this.popupId == TIP_POPUP_IDS.NC_WORK_CENTER_POPUP){
            return this.validateNcWorkCenterPopupDataBeforeSaving();
        } else if(this.popupId == TIP_POPUP_IDS.NC_DISP_POPUP_7 && this.isRequired) {
            return this.validateNcDisPopup7DataBeforeSaving();
        } else if(this.popupId == TIP_POPUP_IDS.NC_GENERIC_POPUP_1){
            return this.validateNcGenericPopup1DataBeforeSaving();
        } else if(this.popupId == TIP_POPUP_IDS.NC_GENERIC_POPUP_4){
            return this.validateNcGenericPopup4DataBeforeSaving();
        } else if(this.popupId == TIP_POPUP_IDS.NC_PREDISP_POPUP_7){
            return this.validateNcPredsipPopup7DataBeforeSaving();
        } else if(this.popupId == TIP_POPUP_IDS.NC_DEVICE_HISTORY_POPUP){
            return this.validateNcDeviceHistoryPopupDataBeforeSaving();
        } else {
            return Promise.resolve(true);
        }
    }

    validatePredisp13PopupDataBeforeSaving() :  Promise<boolean> {
        if(isNullOrUndefined(this.currentPopupData["departmentResp"])){
            let errorMessage = this.getVariMessage("VALIDATETE_DEPARTMENT_BELIEVED_RESPONSIBLE").replace('%s%',this.currentPopupData["ncLetter"] );
            return this.showWarningMessage(errorMessage).then(() => {
                return false;
            });
        }

        return this.validateLoginIdforPredisPopup13Option(this.currentPopupData["respForDefect1"], 1).then(validateOption1 => {
            if (validateOption1) {
                return this.validateLoginIdforPredisPopup13Option(this.currentPopupData["respForDefect2"], 2).then(validateOption2 => {
                    if (validateOption2) {
                        return true;
                    } else {
                        return false;
                    }
                });
            } else {
                return false;
            }
        });
    }

    validateLoginIdforPredisPopup13Option(optionLoginId: string, optionId: number): Promise<boolean> {
        if (isNullOrEmptyString(optionLoginId)) {
            return Promise.resolve(true);
        } else {
            let params: FindFormLoginIdRequestDTO = {
                "loginId":      optionLoginId,
                "businessUnit": this.userData.businessUnit
            };
            return firstValueFrom(this.angularDataService.getLoginIdList(params)).then(data => {
                data = data.body;
                if (data.message) {
                    let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                    return this.showWarningMessage(warningMessage).then(() => {
                        return false;
                    });
                } else {
                    if (!data.loginIdList || data.loginIdList.length == 0) {
                        let warningMessage = this.lang()?.['ENTER_VALID_RESPONSIBLE_FOR_DEFECT'].replace('%s%', ''+optionId);
                        return this.showWarningMessage(warningMessage).then(() => {
                            return false;
                        });
                    } else {
                        return Promise.resolve(true);
                    }
                }
            });
        }
    }

    validateNcFailureLevelPopupDataBeforeSaving(): Promise<boolean> {
        if(this.isRequired && this.currentPopupData.compLvlFaultCorrected == 'O') {
            let errorMessage = this.getVariMessage("IF_THE_POPUP_SET_MUST_COMPLETE_THEN_THE_FAULT_CORRECTED_MUST_BE_SET_TO_YES_OR_NO");
            return this.showWarningMessage(errorMessage).then(() => {
                return false;
            });
        }
        //validate Sub-Assembly Level Failure fields
        let isValidationFailed = false;
        let dataExistCount: number = 0;
        let subLvlvalidationFieldList: string[] = ["subLvlDefectCode", "subLvlCauseCode", "subLvlPartNumber", "subLvlSerialNum", "subLvlFailureDesc"];
        subLvlvalidationFieldList.forEach(subLvlField => {
            if (!isNullOrEmptyZeroAsNotNull(this.currentPopupData[subLvlField])) {
                dataExistCount++;
            }
        });
        if (dataExistCount > 0 && subLvlvalidationFieldList.length != dataExistCount) {
            isValidationFailed = true;
            let errorMessage = this.getVariMessage("SUB_ASSEMBLY_LEVEL_FAILURE_NO_DATA_MESSAGE");
            return this.showWarningMessage(errorMessage).then(() => {
                return false;
            });
        } else if (!isNullOrEmptyZeroAsNotNull(this.currentPopupData['compLvlDefectCode']) && isNullOrEmptyZeroAsNotNull(this.currentPopupData['compLvlPartNumber'])) {
            //validate Component Level Failure Fields
            let defectCodeLabel = this.getVariMessage("DEFECT_CODE");
            let partNumberLabel = this.getVariMessage("PART_NUMBER");
            let errorMessage = this.getVariMessage("COMPONENT_LEVEL_FAILURE_NO_DATA_MESSAGE");
            errorMessage = errorMessage.replace("%1%", defectCodeLabel);
            errorMessage = errorMessage.replace("%2%", partNumberLabel);
            return this.showWarningMessage(errorMessage).then(() => {
                return false;
            });
        } else {
            return Promise.resolve(true);
        }
    }

    validateNcWorkCenterPopupDataBeforeSaving() : Promise<boolean>{
        let workCenterResp = this.currentPopupData["workCenterResp"];
        if(isNullOrEmpty(workCenterResp)){
            if (this.isRequired) {
                let warningMessage = this.lang()?.['RESP_WORK_CENTER_NEEDS_TO_BE_POPULATED'];
                return this.showWarningMessage(warningMessage).then(() => {
                    return false;
                });
            } else {
                return Promise.resolve(true);
            }
        }
        else {
            let params : FindFormWorkCenterRequestDTO = {
                "workCenter" : workCenterResp,
                "rStatus" : 'A',
                "businessUnit" : this.userData.businessUnit
            };
            return firstValueFrom(this.angularDataService.findWorkCenterList(params)).then(data => {
                data = data.body;
                if (data.message) {
                    let warningMessage = this.lang()?.[data.message] ? this.lang()?.[data.message] : data.message;
                    return this.showWarningMessage(warningMessage).then(() => {
                        return false;
                    });
                } else {
                    if (!data.workCenterList || data.workCenterList.length == 0) {
                        let warningMessage = this.lang()?.['ENTER_A_VALID_RESPONSIBLE_WORK_CENTER'];
                        return this.showWarningMessage(warningMessage).then(() => {
                            return false;
                        });
                    } else {
                        return Promise.resolve(true);
                    }
                }
            });
        }
    }

    validateCaConclusionPopupDataBeforeSaving(): Promise<boolean> {
        if(!this.isRequired) {
            return Promise.resolve(true);
        }

        let emptyCodeList = [];
        if (isNullOrUndefined(this.currentPopupData["validationRequired"])) {
            emptyCodeList.push(this.getVariMessage("VALIDATION_REQUIRED"));
        }
        if (isNullOrUndefined(this.currentPopupData["verified"])) {
            emptyCodeList.push(this.getVariMessage("VERIFIED"));
        }
        if (isNullOrUndefined(this.currentPopupData["caEffectivityRequired"])) {
            emptyCodeList.push(this.getVariMessage("CA_EFFECTIVITY_REQUIRED"));
        }
        if (isNullOrUndefined(this.currentPopupData["adverseEffectOnDevice"])) {
            emptyCodeList.push(this.getVariMessage("ADVERSE_EFFECT_ON_DEVICE"));
        }

        if(emptyCodeList.length == 0) {
            return Promise.resolve(true);
        } else {
            let errorMessage = this.getVariMessage("NO_CODE_POPULATED_FOR_POPUP").replace('%1%', emptyCodeList.join(", "));
            return this.showWarningMessage(errorMessage).then(() => {
                return false;
            });
        }
    }

    validateNcDisPopup7DataBeforeSaving(): Promise<boolean> {
        if(!this.isRequired) {
            return Promise.resolve(true);
        }

        let emptyCodeList = [];
        if (isNullOrUndefined(this.currentPopupData["supplierResp"])) {
            emptyCodeList.push(this.getVariMessage("SUPPLIER_RESP_DEF_REQ"));
        } else if (this.currentPopupData["supplierResp"] == "T"){
             if(isNullOrUndefined(this.currentPopupData["poLine"])){
                emptyCodeList.push(this.getVariMessage("PO_LINE_NUMBER"));
             }
             if(isNullOrUndefined(this.currentPopupData["supplier"])){
                emptyCodeList.push(this.getVariMessage("SUPPLIER_CODE"));
             }
             if(isNullOrUndefined(this.currentPopupData["poNumber"])){
                emptyCodeList.push(this.getVariMessage("PO_NUMBER"));
             }
             if(isNullOrUndefined(this.currentPopupData["siteCode"])){
                emptyCodeList.push(this.getVariMessage("SITE_CODE"));
             }
             if(isNullOrUndefined(this.currentPopupData["inspectionCode"])){
                emptyCodeList.push(this.getVariMessage("INSPECTION_CODE"));
             }
        }

        if(emptyCodeList.length == 0) {
            return Promise.resolve(true);
        } else {
            let errorMessage = this.getVariMessage("NO_CODE_POPULATED_FOR_POPUP").replace('%1%', emptyCodeList.join(", "));
            return this.showWarningMessage(errorMessage).then(() => {
                return false;
            });
        }
    }

    drilldown() {
        if (this.popupId === TIP_POPUP_IDS.NC_CUSTOMER_INTERFACE_POPUP_2 || this.popupId === TIP_POPUP_IDS.NC_CUST_INTERFACE_POPUP) {
            this.showInfoDrilldownFrom(this.currentPopupData["whoModified"], this.getVariMessage("REVISED_BY"), INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }
    }

    showInfoDrilldownFrom(fieldData: string, caption: string, type: number, fieldData2?: string) {
        if(!isNullOrUndefinedOrOnlySpaces(fieldData) && type != null) {
            this.infoDrillDownComponent.loadComponent().then(element => {
                let params: InfoDrilldownRequestDTO = {
                    "drilldownValue":  fieldData,
                    "drilldownValue2": fieldData2,
                    "businessUnit":    this.userData.businessUnit,
                    "drilldownType":   type
                };
                element.showInfoDrilldown(caption, params);
            })
        }
    }

    openPartNumberFindForm(selectedFieldForFindForm: string) {
        this.selectedFieldForFindForm = selectedFieldForFindForm
        this.partNumberFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        })
    }

    partNumberFindFormClickOK(selectedRow: PartNumberFindFormEvent) {
        this.currentPopupData[this.selectedFieldForFindForm] = selectedRow[0].partNumber;

        this.dataModified();
    }

    openDefectCodeFindForm(selectedFieldForFindForm: string, selectedFieldDesc: string) {
        this.selectedFieldForFindForm = selectedFieldForFindForm
        this.selectedFieldDesc = selectedFieldDesc;
        this.defectCodeFindForm.loadComponent().then(element => {
            element.showFindForm(false, {"moduleType": this.moduleType});
        })
    }

    defectCodeFindFormClickOK(selectedRow: DefectCodeFindFormEvent) {
        this.currentPopupData[this.selectedFieldForFindForm] = selectedRow[0].defectCode;
        this.currentPopupData[this.selectedFieldDesc] = selectedRow[0].defLongDesc;

        this.dataModified();
    }

    openCauseCodeFindForm(selectedFieldForFindForm: string, selectedFieldDesc: string) {
        this.selectedFieldForFindForm = selectedFieldForFindForm
        this.selectedFieldDesc = selectedFieldDesc;
        this.causeCodeFindForm.loadComponent().then(element => {
            element.showFindForm(this.moduleType, false);
        })
    }

    causeCodeFindFormGridClickOK(selectedRow: CauseCodeFindFormEvent) {
        this.currentPopupData[this.selectedFieldForFindForm] = selectedRow[0].causeCode;
        this.currentPopupData[this.selectedFieldDesc] = selectedRow[0].causeLongDesc;

        this.dataModified();
    }

    setAuditTrailModalSettingsAndOpenAuditTrail(popupInfo: TipPopupUiElement): void {
        this.auditGridContainer = GRID_CONTAINERS_GENERIC_NAMES.POPUP_AUDIT_TRAIL_GRID_CONTAINER;
        this.auditGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.POPUP_AUDIT_TRAIL_GRID_GENERIC_NAME;
        this.auditGridConfig = this.prepareAuditTrailGridConfig(popupInfo);
        this.setAuditModalOkButtonText();

        setTimeout(() => {
            showModal('#tipPopupAuditModal');
            if (this.popupId === TIP_POPUP_IDS.NC_DISP_POPUP_7) {
                document.getElementById("tipPopupAuditModalDialog").style.width = "1200px";
            } else if (this.additionalParams && this.additionalParams.modalWidth) {
                document.getElementById("tipPopupAuditModalDialog").style.width = this.additionalParams.modalWidth;
            } else {
                document.getElementById("tipPopupAuditModalDialog").style.width = "1000px";
            }
        }, 0);
    }

    showSupplierPartGrid(): void {
        this.currentPopupHistDataList = this.currentPopupData.supplierPoList;
        this.additionalParams.showFieldsAboveAuditGrid = true;
        this.setAuditTrailModalSettingsAndOpenAuditTrail(this.currentPopupInfo);
    }

    auditGridOkClicked(): void {
        if(this.popupId == TIP_POPUP_IDS.NC_DISP_POPUP_7) {
            this.currentPopupData.supplier = this.currentPopupHistData.supplier;
            this.currentPopupData.poNumber = this.currentPopupHistData.poNumber;
            this.currentPopupData.poLine = this.currentPopupHistData.poLine;
            this.dataModified();
        }
    }

    setAuditModalOkButtonText(): void {
        if(this.popupId == TIP_POPUP_IDS.NC_DISP_POPUP_7) {
            this.auditModalButtonText = this.getVariMessage("APPLY");
        } else {
            this.auditModalButtonText = this.getVariMessage("OK");
        }
    }

    toggleRedBorder(): void {
        if(this.popupId == TIP_POPUP_IDS.NC_DISP_POPUP_7 && this.isRequired) {
            let newRequiredFieldIds: TipQaUiElementId[] = ["ncDisPop9SiteCode", "ncDisPop9Supplier", "ncDisPop9PONumber", "ncDisPop9POLineNum", "ncDisPop9InspectionCode"];
            this.currentPopupInfo.elements.forEach((element) => {
                if(newRequiredFieldIds.includes(element.id)) {
                    element.isRequired = this.currentPopupData.supplierResp == "T";
                }
            });
            this.dataModified();
        }
        this.updateViews();
    }

    validateNcGenericPopup1DataBeforeSaving() {
        if(!this.isRequired) {
            return Promise.resolve(true);
        }
        if(isNullOrUndefined(this.currentPopupData["techIdTest"])){
            let errorMessage = this.getVariMessage("TEST_TECH_STAMP_NOT_POPULATED").replace('%s%',this.currentPopupData["ncLetter"] );
            return this.showWarningMessage(errorMessage).then(() => {
                return false;
            });
        } else {
            return Promise.resolve(true);
        }
    }

    validateNcGenericPopup4DataBeforeSaving(): Promise<boolean> {
        if(!this.isRequired) {
            return Promise.resolve(true);
        }

        // Check if any row in the grid has operator field data but missing qualIdFailure
        const gridElement = this.currentPopupInfo.elements.find(el => el.elementType === 'grid' && el.id === 'ncGen4Grid');
        const gridData = gridElement?.gridPopup?.currentGridData || [];

        for (let i = 0; i < gridData.length; i++) {
            const row = gridData[i];
            // If any operator data exists in the row but qualIdFailure is missing
            if ((row.operIdRemove || row.operIdFailure || row.operId3)
                && isNullOrUndefined(row.qualIdFailure)) {
                let errorMessage = this.getVariMessage("QUALITY_STAMP_NEEDS_TO_BE_POPULATED");
                return this.showWarningMessage(errorMessage).then(() => {
                    return false;
                });
            }
        }

        return Promise.resolve(true);
    }

    validateNcPredsipPopup7DataBeforeSaving() {
        if(!this.isRequired) {
            return Promise.resolve(true);
        }

        let doesEmptyRequiredFieldExists: boolean = false;
        if (isNullOrEmptyZeroAsNotNull(this.currentPopupData["inspectionType"])) {
            doesEmptyRequiredFieldExists = true;
        } else if(isNullOrEmptyZeroAsNotNull(this.currentPopupData["workCenter"])) {
            doesEmptyRequiredFieldExists = true;
        } else if(isNullOrEmptyZeroAsNotNull(this.currentPopupData["escapeType"])) {
            doesEmptyRequiredFieldExists = true;
        } else if(isNullOrEmptyZeroAsNotNull(this.currentPopupData["shopResp"])) {
            doesEmptyRequiredFieldExists = true;
        } else if(isNullOrEmptyZeroAsNotNull(this.currentPopupData["respForDefect"])) {
            doesEmptyRequiredFieldExists = true;
        } else if(isNullOrEmptyZeroAsNotNull(this.currentPopupData["comOrMil"])) {
            doesEmptyRequiredFieldExists = true;
        }

        if(!doesEmptyRequiredFieldExists) {
            return Promise.resolve(true);
        } else {
            let errorMessage = this.getVariMessage("REQUIRED_FIELDS_NOT_POPULATED_FOR_POPUP").replace('%s%', this.letter);
            return this.showWarningMessage(errorMessage).then(() => {
                return false;
            });
        }
    }

    validateNcDeviceHistoryPopupDataBeforeSaving(): Promise<boolean> {
        if (this.currentPopupData["investRequired"] === "T") {
            if(isNullOrEmpty(this.currentPopupData["investAssignedTo"]) ||
               isNullOrEmpty(this.currentPopupData["dateInvestAssigned"])) {
                let errorMessage = this.getVariMessage("INVESTIGATION_REQUIRED_ENTER_ASSIGNED_TO_DATE_ASSIGNED");
                return this.showWarningMessage(errorMessage).then(() => {
                    return false;
                });
            }
        } else {
            if(isNullOrUndefinedOrOnlySpaces(this.currentPopupData["commentsText"])) {
                let errorMessage = this.getVariMessage("INVESTIGATION_NOT_REQUIRED_ENTER_COMMENT");
                return this.showWarningMessage(errorMessage).then(() => {
                    return false;
                });
            }
        }
        return Promise.resolve(true);
    }

    private addGridDataToParams(params: any, elements: TipQaUiElement[]): void {
        elements.forEach(element => {
            if (element.gridPopup?.currentGridData && element.gridPopup?.resultsPropertyName) {
                // Convert date fields in grid data before adding to params using the utility function
                const gridDataWithConvertedDates = convertGridDateBeforeSavingToDb(
                    element.gridPopup.currentGridData,
                    element.gridPopup.getGridColumns
                );
                params[element.gridPopup.resultsPropertyName] = gridDataWithConvertedDates;
            }
            // Check subelements recursively (e.g., caEnvironmentalPopup)
            if (element.subElements?.length > 0) {
                this.addGridDataToParams(params, element.subElements);
            }
        });
    }

    mapGridResults(popupElements: TipQaUiElement[], responseData: any): void {
        popupElements.forEach(element => {
            if (element.elementType === 'grid' && element.gridPopup?.resultsPropertyName) {
                const gridData = responseData[element.gridPopup.resultsPropertyName] || [];
                // Always set original data regardless of navigation
                element.gridPopup.originalGridData = lodash.cloneDeep(gridData);
                // Current working copy for filtering/sorting
                element.gridPopup.currentGridData = lodash.cloneDeep(gridData);
                // Initialize grid backup for cancel operations
                element.gridPopup.gridBackup = lodash.cloneDeep(gridData);
                if (element.gridPopup.enableNavigation) {
                    element.gridPopup.selectedIndex = gridData.length > 0 ? 0 : -1;
                }
                // Force dx-data-grid to refresh when the popup is reopened — the grid
                // component instance is reused (trackByIndex) and caches its previous
                // data view; without this, stale rows from the previous CA record show
                // until user triggers a refresh (e.g., by clicking Add).
                element.dataGrid?.getGridInstance()?.refresh();
            }
        });
    }

    setupGridElements(popupElements: TipQaUiElement[]): void {
        popupElements.forEach(element => {
            if (element.elementType === 'grid') {
                if (!element.gridConfig) {
                    element.gridConfig = this.getGridConfig(element);
                }
            }
        });
    }

    getGridConfig(element: TipQaUiElement): TipGridConfig<any> {
        let gridConfig = GridComponent.getGridDefaultConfig('gridContainer');
        gridConfig.columns = element.gridPopup?.getGridColumns(this.lang()) || [];
        gridConfig.height = element.gridPopup?.height || 250;
        gridConfig.wordWrapEnabled = true;
        gridConfig.columnAutoWidth = true;
        gridConfig.scrolling.mode = 'standard';
        // Enable editing for editable grids
        if (element.gridPopup?.editable) {
            gridConfig.editing = {
                mode: 'cell',
                allowUpdating: true
            };
        }
        // Auto-select first row when grid is ready and handle filtering
        if (element.gridPopup?.enableNavigation) {
            const originalOnContentReady = gridConfig.onContentReady;
            gridConfig.onContentReady = (e) => {
                // Call original onContentReady if exists
                if (originalOnContentReady) {
                    originalOnContentReady(e);
                }
                const dataGrid = e.component;
                const keys = dataGrid.getSelectedRowKeys();
                // Update currentGridData with filtered/sorted results
                const dataSource = dataGrid.getDataSource();
                const filteredData = dataSource ? dataSource.items() : [];
                element.gridPopup.currentGridData = filteredData;
                if (keys.length === 0 && filteredData.length > 0 && !element.gridPopup.newGridRecord) {
                    //No filter, just auto-select first row if none selected
                    dataGrid.selectRowsByIndexes([0]);
                    element.gridPopup.selectedIndex = 0;
                }
                // Always scroll to and select currently selected row
                if (element.gridPopup.selectedIndex >= 0 && filteredData.length > 0 && filteredData[element.gridPopup.selectedIndex]) {
                    dataGrid.selectRowsByIndexes([element.gridPopup.selectedIndex]);
                    dataGrid.navigateToRow(filteredData[element.gridPopup.selectedIndex]);
                }
            };
            gridConfig.onCellClick = (e) => {
                if (e.data && e.rowType === 'data' && !element.gridPopup.gridDataEdited) {
                    const dataSource = e.component.getDataSource();
                    const currentData = dataSource ? dataSource.items() : element.gridPopup.currentGridData || [];
                    element.gridPopup.selectedIndex = currentData.indexOf(e.data);
                    e.component.selectRows([e.data], false);
                    e.component.navigateToRow(e.data);
                }
            };
            gridConfig.onEditingStart = (e) => {
                if (element.gridPopup.gridDataEdited && e.key !== element.gridPopup.selectedRecord) {
                    e.cancel = true;
                }
            };
            gridConfig.onEditorPreparing = (e) => {
                if (e.parentType === 'dataRow') {
                    const cssClasses = element.gridPopup.fieldCssClasses;
                    if (cssClasses && cssClasses[e.dataField]) {
                        e.editorElement.classList.add(cssClasses[e.dataField]);
                    }
                    e.editorOptions.onValueChanged = (args) => {
                        element.gridPopup.editedRecordIndex = element.gridPopup.selectedIndex;
                        if (this.currentPopupInfo.saveGridDataOnOk) {
                            this.dataModified();
                        }
                        const transformations = element.gridPopup.fieldTransformations;
                        if (transformations && transformations[e.dataField]) {
                            e.row.data[e.dataField] = transformations[e.dataField](args.value);
                            e.setValue(e.row.data[e.dataField]);
                        } else {
                            e.row.data[e.dataField] = args.value;
                            e.setValue(args.value);
                        }
                        this.updatePopupSpecificFields(e)
                        if(element.gridPopup.showCrudButtons) {
                            element.gridPopup.gridDataEdited = true;
                            element.gridPopup.saveDataDisable = false;
                        }
                    };
                }
            };
            gridConfig.onSelectionChanged = (e) => {
                if (element.gridPopup?.gridDataEdited && e.selectedRowsData.length > 0) {
                    let editedIndex = element.gridPopup.editedRecordIndex;
                    if (editedIndex>= 0) {
                        e.component.selectRowsByIndexes([editedIndex]);
                    }
                } else {
                    if (e.selectedRowsData && e.selectedRowsData.length > 0) {
                        element.gridPopup.selectedRecord = e.selectedRowsData[0];
                        e.component.selectRowsByIndexes([element.gridPopup.selectedIndex]);
                    }
                }
            };
        }
        return gridConfig;
    }

    // Grid CRUD Operations
    addGridRecord(element: TipQaUiElement): void {
        if (element.gridPopup && element.gridPopup.createNewRecord) {
            // Clear sorting and filtering to ensure new record is visible
            if (element.dataGrid) {
                const gridInstance = element.dataGrid.getGridInstance();
                if (gridInstance) {
                    gridInstance.clearFilter();
                    gridInstance.clearSorting();
                }
            }
            // Create new record using configured function
            const newRecord = element.gridPopup.createNewRecord(this);
            element.gridPopup.selectedRecord = newRecord;
            // Add to original grid data (master data source)
            element.gridPopup.originalGridData = element.gridPopup.originalGridData || [];
            element.gridPopup.originalGridData.push(newRecord);
            // Regenerate current grid data from original
            element.gridPopup.currentGridData = lodash.cloneDeep(element.gridPopup.originalGridData);
            // Set editing flags
            element.gridPopup.gridDataEdited = true;
            element.gridPopup.newGridRecord = true;
            element.gridPopup.saveDataDisable = false;
            // Select the new record (last index)
            element.gridPopup.selectedIndex = element.gridPopup.originalGridData.length - 1;
            element.gridPopup.editedRecordIndex = element.gridPopup.originalGridData.length - 1;
            // Refresh grid to show new record
            if (element.dataGrid) {
                const gridInstance = element.dataGrid.getGridInstance();
                if (gridInstance) {
                    gridInstance.refresh();
                    // Select and navigate to the new row
                    const selectedIndex = element.gridPopup.selectedIndex;
                    gridInstance.selectRowsByIndexes([selectedIndex]);
                    // Navigate using originalGridData
                    const rowData = element.gridPopup.originalGridData[selectedIndex];
                    if (rowData) {
                        gridInstance.navigateToRow(rowData);
                    }
                }
            }
        }
    }

    deleteGridRecord(element: TipQaUiElement): void {
        // Use grid's native selection instead of tracking indexes
        if (element.dataGrid && element.gridPopup) {
            const gridInstance = element.dataGrid.getGridInstance();
            const selectedRows = gridInstance.getSelectedRowsData();
            // Check if a record is selected
            if (selectedRows.length === 0) {
                return; // No record selected, nothing to delete
            }
            const recordToDelete = selectedRows[0];
            // Show confirmation dialog
            const warningMessage = this.getVariMessage("DELETE_REC_YES_NO");
            this.tipSharedService.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response === MESSAGE_DIALOG_BOX.YES) {
                        // Prepare delete parameters - minimal required fields
                        const popupParams: TipPopupRequestResponseDTO = {
                            popupId: this.popupId,
                            moduleType: this.moduleType
                        };
                        // Add record to delete parameters
                        if (element.gridPopup.resultsPropertyName) {
                            popupParams[element.gridPopup.resultsPropertyName] = [recordToDelete];
                        }
                        // Call delete API
                        this.tipPopupService.deleteTipPopupGridData(popupParams).subscribe(data => {
                            if (data.message) {
                                this.showWarningMessage(data.message);
                            } else {
                                // Remove record from local grid data using PK
                                if (element.gridPopup.pkFieldName) {
                                    const pkField = element.gridPopup.pkFieldName;
                                    const recordPk = recordToDelete[pkField];
                                    // Find and remove from currentGridData
                                    const currentIndex = element.gridPopup.currentGridData.findIndex(record => record[pkField] === recordPk);
                                    if (currentIndex > -1) {
                                        element.gridPopup.currentGridData.splice(currentIndex, 1);
                                    }
                                    // Find and remove from originalGridData
                                    const originalIndex = element.gridPopup.originalGridData.findIndex(record => record[pkField] === recordPk);
                                    if (originalIndex > -1) {
                                        element.gridPopup.originalGridData.splice(originalIndex, 1);
                                    }
                                    // Update grid backup after successful delete
                                    element.gridPopup.gridBackup = lodash.cloneDeep(element.gridPopup.originalGridData);
                                }
                                // Refresh grid to show updated data
                                element.gridPopup.selectedIndex = 0;
                                gridInstance.refresh();
                            }
                        });
                    }
                });
        }
    }

    saveGridRecord(element: TipQaUiElement): void {
        if (element.gridPopup && element.gridPopup.gridDataEdited && element.dataGrid) {
            // Get the selected record to save from grid
            const gridInstance = element.dataGrid.getGridInstance();
            const selectedRows = gridInstance.getSelectedRowsData();
            if (selectedRows.length === 0) return;
            const recordToSave = selectedRows[0];
            // Validation
            const validationResult = this.validateGridRecord(element, recordToSave);
            if (!validationResult.isValid) {
                this.showWarningMessage(this.getVariMessage(validationResult.messageKey));
                return;
            }
            // Prepare save parameters following popup pattern
            let popupParams: TipPopupRequestResponseDTO = {
                popupId: this.popupId,
                moduleType: this.moduleType,
            };
            // Add single record to save parameters
            if (element.gridPopup.resultsPropertyName) {
                popupParams[element.gridPopup.resultsPropertyName] = [recordToSave];
            }
            // Call grid save API
            this.tipPopupService.saveTipPopupGridData(popupParams).subscribe(data => {
                if (data.message) {
                    let errorMessage = this.processValidationMessage(data.message);
                    this.showWarningMessage(errorMessage);
                    return;
                } else {
                    // Update the edited record with returned data
                    if (data[element.gridPopup.resultsPropertyName] && data[element.gridPopup.resultsPropertyName].length > 0) {
                        const savedRecord = data[element.gridPopup.resultsPropertyName][0];
                        Object.assign(recordToSave, savedRecord);
                    }
                    // Reset editing flags after successful save
                    element.gridPopup.gridDataEdited = false;
                    element.gridPopup.newGridRecord = false;
                    element.gridPopup.saveDataDisable = true;
                    // Update grid backup after successful save
                    element.gridPopup.gridBackup = lodash.cloneDeep(element.gridPopup.originalGridData);
                    // Refresh grid to show saved data
                    if (element.dataGrid) {
                        const gridInstance = element.dataGrid.getGridInstance();
                        if (gridInstance) {
                            gridInstance.refresh();
                        }
                    }
                }
            });
        }
    }

    cancelGridChanges(element: TipQaUiElement): void {
        if (element.gridPopup && element.gridPopup.gridDataEdited && element.dataGrid) {
            const gridInstance = element.dataGrid.getGridInstance();
            const selectedRows = gridInstance.getSelectedRowsData();
            if (selectedRows.length === 0) return;
            const selectedRecord = selectedRows[0];
            const pkFieldName = element.gridPopup.pkFieldName;
            const recordPk = selectedRecord[pkFieldName];
            // Find indexes in both arrays once
            let originalIndex = element.gridPopup.originalGridData.findIndex(record => record[pkFieldName] === recordPk);
            let currentIndex = element.gridPopup.currentGridData.findIndex(record => record[pkFieldName] === recordPk);
            if (element.gridPopup.newGridRecord) {
                // Remove the newly added record
                if (originalIndex >= 0) element.gridPopup.originalGridData.splice(originalIndex, 1);
                if (currentIndex >= 0) element.gridPopup.currentGridData.splice(currentIndex, 1);
                element.gridPopup.selectedIndex = 0;
            } else {
                // Restore existing record from grid backup
                if (element.gridPopup.gridBackup) {
                    const backupRecord = element.gridPopup.gridBackup.find(record => record[pkFieldName] === recordPk);
                    if (backupRecord) {
                        if (originalIndex >= 0) {
                            element.gridPopup.originalGridData[originalIndex] = lodash.cloneDeep(backupRecord);
                        }
                        if (currentIndex >= 0) {
                            element.gridPopup.currentGridData[currentIndex] = lodash.cloneDeep(backupRecord);
                        }
                    }
                }
            }
            // Reset editing flags
            element.gridPopup.gridDataEdited = false;
            element.gridPopup.newGridRecord = false;
            element.gridPopup.saveDataDisable = true;
            // Refresh grid - onContentReady will handle selection automatically
            if (element.dataGrid) {
                const gridInstance = element.dataGrid.getGridInstance();
                if (gridInstance) {
                    gridInstance.refresh();
                }
            }
        }
    }

    validateGridRecord(element: TipQaUiElement, recordToSave: any): { isValid: boolean, messageKey?: string } {
        // CA Environmental popup validation
        if (this.popupId === TIP_POPUP_IDS.CA_ENVIRONMENTAL_POPUP) {
            if (isNullOrUndefinedOrOnlySpaces(recordToSave.personnelId)) {
                return { isValid: false, messageKey: "PERSONNEL_ID_CAN_NOT_BE_BLANK" };
            }
            const isDuplicate = element.gridPopup.gridBackup?.some(witness =>
                witness[element.gridPopup.pkFieldName] !== recordToSave[element.gridPopup.pkFieldName] &&
                witness.personnelId === recordToSave.personnelId
            );
            if (isDuplicate) {
                return { isValid: false, messageKey: "DUPLICATE_WITNESS_WARNING" };
            }
        }
        // Add other popup validations here
        return { isValid: true };
    }

    openPersonnelIdFindForm(fieldMapping: {[key: string]: string}): void {
        this.personnelIdFindForm.loadComponent().then(element => {
            this.currentPersonnelIdFieldMapping = fieldMapping;
            element.showFindForm();
        });
    }

    personnelIdFindFormGridClickOK(rows: PersonnelIdFindFormEvent): void {
        const selectedRecord = rows[0];
        Object.entries(this.currentPersonnelIdFieldMapping).forEach(([sourceField, targetField]) => {
            this.currentPopupData[targetField] = selectedRecord[sourceField];
        });
        this.dataModified();
    }

    openJobCodeFindForm(fieldMapping: {[key: string]: string}): void {
        this.jobCodeFindForm.loadComponent().then(element => {
            this.currentJobCodeFieldMapping = fieldMapping;
            element.showFindForm();
        });
    }

    jobCodeFindFormGridClickOK(rows: TmJobCode[]): void {
        const selectedRecord = rows[0];
        Object.entries(this.currentJobCodeFieldMapping).forEach(([sourceField, targetField]) => {
            this.currentPopupData[targetField] = selectedRecord[sourceField];
        });
        this.dataModified();
    }

    onPersonnelIdBlur(fieldMapping: {[key: string]: string}, event: any, element: TipQaUiElement): void {
        const personnelId = event.target.value;
        if (!personnelId || !personnelId.trim()) {
            return;
        }
        const requestDTO = {
            personnelId: personnelId.trim(),
            businessUnit: this.userData.businessUnit
        };
        this.angularDataService.findPersonnelIdList(requestDTO).subscribe({
            next: (data) => {
                if (data && data.personnelIdList && data.personnelIdList.length > 0) {
                    const selectedRecord = data.personnelIdList[0];
                    Object.entries(fieldMapping).forEach(([targetField, sourceField]) => {
                        if (selectedRecord[sourceField] !== undefined) {
                            this.currentPopupData[targetField] = selectedRecord[sourceField];
                        }
                    });
                    this.dataModified();
                }
            },
            error: (error) => {
                console.error('Error fetching personnel data:', error);
            }
        });
    }

    processValidationMessage(message: string): string {
        // Handle field validation message replacement
        if (message.includes('ENTER_VALID_VARIABLE:')) {
            const fieldKey = message.split(':')[1];
            return this.getVariMessage('ENTER_VALID_VARIABLE').replace('%1%', this.getVariMessage(fieldKey));
        }
        return message;
    }

    getCurrentDbDate(): Promise<Date> {
        // Always get fresh DB time - no caching
        return new Promise((resolve, reject) => {
            this.angularDataService.getCurrentDBTime().subscribe({
                next: (data) => {
                    if (data.currentDate) {
                        resolve(new Date(data.currentDate));
                    } else {
                        // Fallback to current date if no server date
                        resolve(new Date());
                    }
                },
                error: (error) => {
                    resolve(new Date());
                }
            });
        });
    }

    updatePopupSpecificFields(e?) {
        if (this.popupId == TIP_POPUP_IDS.NC_GENERIC_POPUP_4) {
            if (e && e.dataField == "qualIdFailure" && e.row && e.row.data) {
                if (e.row.data.qualIdFailure) {
                    this.getCurrentDbDate().then(dbDate => {
                        e.row.data.qualDateFailure = dbDate;
                        if (e.component && e.component.cellValue) {
                            e.component.cellValue(e.row.rowIndex, 'qualDateFailure', dbDate);
                        }
                    })
                } else {
                    // If qualIdFailure is cleared, also clear qualDateFailure
                    e.row.data.qualDateFailure = null;
                    if (e.component && e.component.cellValue) {
                        e.component.cellValue(e.row.rowIndex, 'qualDateFailure', null);
                    }
                }
            }
        }
    }

    trackByIndex = (i: number) => i;
}

export type TipPopupUiElement = {
    popupId: number;
    popupTitle: string;
    popupAuditTitle?: string;
    model: string;
    moduleType: string;
    auditTrail: boolean;
    elements: TipQaUiElement[];
    subElements?: TipQaUiElement[];
    prepareElements?(self: TipPopupComponent, fromAuditTrail?: boolean): void;
    getAuditGridColumns?(lang: Map<string, string>): Array<TipGridColumn>;
    isMultipleTab?: boolean;
    saveGridDataOnOk?: boolean;
}

export type popupOkClickType = {
    record: any,
    letter: string
}

export type PopupAdditionalParamsType = {
    popupCodeSetupData?: PopupSetupResponseDTO;
    modalWidth?: string;
    dropDownData?: any;
    parentNcSerialNum?: string;
    parentNcDefectCode?: string;
    parentNcDefectCodeDesc?: string;
    showFieldsAboveAuditGrid?: boolean;
    recordProperties?: Map<string, any>;
}

export type TipPopupParamsType = {
    popupId: number;
    screenIsViewOnly: boolean;
    letter?: string;
    record?: any;
    isPreview?: boolean;
    isRequired?: boolean;
    moduleSn?: number;
    lineNumber?: number;
    additionalParams?: PopupAdditionalParamsType;
}
