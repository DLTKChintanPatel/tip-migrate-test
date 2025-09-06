import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
// MIGRATION: Replacing UI-Router with NavigationService
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { PopupCodeSetupDomain } from "./popupCodeSetup.domain";
import { PopupCodeSetupService } from "./popupCodeSetup.service";
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from "../../baseComponent.controller";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { PopupSetupResponseDTO } from "src/sm_client/app/common/dataservice/dto/popupSetupResponseDTO.model";
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { GDllCodes } from "src/sm_client/app/common/dataservice/domain/gDllCodes.model";
import { TipTreeListConfig } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types";
import { GDllForms } from "src/sm_client/app/common/dataservice/domain/gDllForms.model";
import { GDllCodeTypesDTO } from "src/sm_client/app/common/dataservice/dto/gDllCodeTypesDTO.model";
import { TipBooleanType } from "src/sm_client/app/types/tipBasicTypes";
import { TipTreeListComponent } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component";
import * as lodash from 'lodash';
import dxTreeList from "devextreme/ui/tree_list";
import { PopupSetupDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/popupSetupDataSaveRequestDTO.model";
import { TipTreeListHelper } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list-helper";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { FindFormLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model";
import { firstValueFrom } from "rxjs";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';

@Component({
    selector: 'popup-code-setup',
    templateUrl: './popupCodeSetup.html',
    standalone: true,
    imports: [
    TipTreeListComponent,
    LoginIdFindFormModule,
    FormsModule,
    CommonModule,
    DxTextBoxModule,
    LoginIdFindFormComponent
  ]
})

export class PopupCodeSetup extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {

    angularDataService: AngularDataService;
    domain: PopupCodeSetupDomain;
    messageDialogBoxService: MessageDialogBoxService;
    navigationService: NavigationService;
    vari: any[];
    screenIsViewOnly: boolean;
    gDllCodesData: GDllCodes[];
    popupCodeSetupGridData: GDllCodes[];
    selectedPopupCode: GDllCodes;
    selectedPopupCodeCopy: GDllCodes;
    gDllFormsData: GDllForms[];
    currentSelectedPopupName: GDllForms;
    listOfPopupForms: GDllForms[];
    currentSelectedPopupCode: GDllCodeTypesDTO;
    gDllCodeTypesData: GDllCodeTypesDTO[];
    listOfPopupCodes: GDllCodeTypesDTO[];
    popupCodeSetupGridConfig: TipTreeListConfig<GDllCodes>;
    newPopupCode: boolean;
    enableAdd: boolean;
    enableDelete: boolean;
    popupCodeSetupDataEdited: boolean;
    displayActiveRecords: TipBooleanType;
    parentIndex: number;
    popupCodeSetupGridContainer: string;
    selectedPopupCodeIndex: number;
    currentSelectedPopupNameDesc: string;
    currentSelectedPopupCodeName: string;
    treeHelper: TipTreeListHelper;
    treeListGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    treeListContainer: GRID_CONTAINERS_GENERIC_NAMES;
    @ViewChild(TipTreeListComponent) treeListComponent: TipTreeListComponent;

    loginIdFindFormComponent = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindFormComponent.componentSetter(element);
    }

    constructor(private popupCodeSetupService: PopupCodeSetupService, popupCodeSetupDomain: PopupCodeSetupDomain,
                tipSharedService: TipSharedService, router: Router) {
        super("popupCodeSetup", tipSharedService.angularDataService, tipSharedService.navigationService, popupCodeSetupDomain, tipSharedService, router);
        
        this.popupCodeSetupService = popupCodeSetupService;
        this.angularDataService = tipSharedService.angularDataService;
        this.domain = popupCodeSetupDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
        this.vari = this.angularDataService.languageObject;
        this.treeListGenericName = GRID_CONTAINERS_GENERIC_NAMES.POPUP_CODE_SETUP_GRID_GENERIC_NAME;
        this.treeListContainer = GRID_CONTAINERS_GENERIC_NAMES.POPUP_CODE_SETUP_GRID_CONTAINER;
    }

    ngOnInit(): void {
        super.onInit();
        this.setAccess();
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.treeHelper = new TipTreeListHelper(this.angularDataService, this.treeListContainer, this.treeListGenericName, this.treeListComponent.getTreeListInstance());
        this.loadTreeConfigAndData();
    }

    loadTreeConfigAndData(): void {
        this.popupCodeSetupGridConfig = this.getPopupCodeSetupGridConfig();
        this.loadPopupCodeSetupData();
    }

    activate(): void {
        this.popupCodeSetupGridContainer = 'popupCodeSetupGridContainer';
        this.currentSelectedPopupName = {};
        this.currentSelectedPopupCode = {};
        this.listOfPopupCodes = [];
        this.listOfPopupForms = [];
        this.popupCodeSetupGridData = [];
        this.gDllCodeTypesData = [];
        this.gDllCodesData = [];
        this.gDllFormsData = [];
        this.newPopupCode = false;
        this.enableAdd = false;
        this.enableDelete = false;
        this.displayActiveRecords = "T";
        this.parentIndex = 0;
    }

    setAccess(): void {
        this.validateUnAuthorizedAccess("MDfrmGDllCodesMaint953", "NOT_AUTHORIZED");
        this.screenIsViewOnly = this.userData.menuAccessMap.MDfrmGDllCodesMaint953.accessType != 'E';
    }

    getPopupCodeSetupGridConfig(): TipTreeListConfig<GDllCodes> {
        let treeListConfig: TipTreeListConfig<GDllCodes> = TipTreeListComponent.getTreeListDefaultConfig();
        treeListConfig.keyExpr = 'gdllCodesPk';
        treeListConfig.columns = this.popupCodeSetupService.getPopupCodeSetupGridColumns(this.vari[0], this.screenIsViewOnly);
        treeListConfig.parentIdExpr = 'parentPk';
        treeListConfig.columnAutoWidth = true;
        // treeListConfig.expandedExpr = 'isExpanded';
        treeListConfig.focusedRowEnabled = true,
        treeListConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        let superOnContentReady = treeListConfig.onContentReady;
        treeListConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && this.newPopupCode == false) {
                e.component.selectRowsByIndexes([0]);
                this.selectedPopupCodeIndex = 0;
                //this.selectedPopupCode = this.popupCodeSetupGridData[this.selectedPopupCodeIndex];
                this.selectedPopupCode = e.component.getSelectedRowsData()[0];
                this.selectedPopupCodeCopy = lodash.cloneDeep(this.selectedPopupCode);
                if (this.selectedPopupCode && this.selectedPopupCode.gdllCodesPk) {
                    e.component.option("focusedRowKey", this.selectedPopupCode.gdllCodesPk);
                }
            }
        };
        treeListConfig.onSelectionChanged = (e) => {
            if (!this.popupCodeSetupDataEdited) {
                this.selectedPopupCode = e.selectedRowsData.length > 0 ? e.selectedRowsData[0] : this.selectedPopupCode;
                this.selectedPopupCodeIndex = this.popupCodeSetupGridData.indexOf(e.selectedRowsData[0]);
            } else {
                e.component.selectRows( [this.selectedPopupCode], false);
            }
            if (!lodash.isEmpty(this.selectedPopupCode) && !this.newPopupCode) {
                this.enableDelete = true;
            }
        };
        treeListConfig.onCellClick = (e) => {
            if(!this.popupCodeSetupDataEdited) {
                e.component.selectRowsByIndexes([e.rowIndex]);
                this.selectedPopupCodeCopy = lodash.cloneDeep(this.selectedPopupCode);
            }
            if (this.screenIsViewOnly ) {
                this.enableDelete = false;
                e.component.columnOption("codeId", "allowEditing", false);
                e.component.columnOption("codeDesc", "allowEditing", false);
                e.component.columnOption("loginid", "allowEditing", false);
            } else {
                this.enableDelete = true;
                e.component.columnOption("codeId", "allowEditing", e.key == -1);
                e.component.columnOption("codeDesc", "allowEditing", true);
                e.component.columnOption("loginid", "allowEditing", this.currentSelectedPopupName.formDesc == "NC Predisposition Popup (13)" &&  this.currentSelectedPopupCode.codeName == "Department Responsible");
            }
        };
        treeListConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            var index = this.popupCodeSetupGridData.indexOf(e.data);
            if (this.popupCodeSetupDataEdited == true && index != this.selectedPopupCodeIndex) {
                e.cancel = true;
            }
            //this.popupCodeSetupDataEdited = true;
        };
        treeListConfig.onFocusedRowChanged = (e) => {
            if (this.popupCodeSetupDataEdited) {
                // e.cancel = true;
                e.component.option("focusedRowKey", this.selectedPopupCode.gdllCodesPk);
            }
        };
        treeListConfig.onEditorPreparing = (e) => {
            let self = this;
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);

            if (e.dataField == "codeId") {
                e.editorOptions.onValueChanged = function (args) {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.codeId = args.value ? args.value : "";
                    self.popupCodeSetupDataEdited = true;
                };
                e.editorOptions.maxLength = this.currentSelectedPopupCode.codeLength;
            } else if (e.dataField == "codeDesc") {
                e.editorOptions.onValueChanged = function (args) {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.codeDesc = args.value ? args.value : "";
                    self.popupCodeSetupDataEdited = true;
                };
                e.editorOptions.maxLength = this.currentSelectedPopupCode.descLength;
            } else if (e.dataField == "loginid") {
                e.editorOptions.onValueChanged = function (args) {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.loginid = args.value ? args.value : "";
                    self.popupCodeSetupDataEdited = true;
                };
                e.editorOptions.maxLength = 8;
            }
        };
        return treeListConfig;
    }

    loadPopupCodeSetupData(): void {
        let params: BaseRequestDTO = {
            "businessUnit": this.userData.businessUnit
        };
        this.popupCodeSetupService.getPopupCodeSetupData(params)
            .subscribe(data => {
                let response: PopupSetupResponseDTO = data;
                // TODO: Fix hlog usage - $log.info('popupCodeSetupData: ', data);
                if (response.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(response.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gDllCodeTypesData = response.gDllCodeTypes;
                    this.gDllCodesData = response.gDllCodes;
                    this.gDllFormsData = response.gDllForms;
                    this.popupCodeSetupDataEdited = false;
                    this.populateListOfPopupForms();
                }
            });
    }

    populateListOfPopupForms(): void {
        this.listOfPopupForms = [];
        let popupIds = this.popupCodeSetupService.getAvailablePopupIds(); 
        let filteredPopupFormData = this.gDllFormsData.filter(popupForms => popupIds.includes(popupForms.dllFormSn));
        filteredPopupFormData.forEach(item => {
            this.listOfPopupForms.push(item);
        });
        this.listOfPopupForms.sort((a, b) => (a.formDesc > b.formDesc) ? 1 : -1);
    }

    updatePopupName(): void {
        this.currentSelectedPopupName = this.listOfPopupForms.find(forms => forms.formDesc == this.currentSelectedPopupNameDesc);
        this.currentSelectedPopupCode = {};
        this.currentSelectedPopupCodeName = null;
        this.selectedPopupCode = {};
        this.popupCodeSetupGridData = [];
        this.enableAdd = false;
        this.enableDelete = false;
        this.populateListOfPopupCodes();
    }

    populateListOfPopupCodes(): void {
        this.listOfPopupCodes = [];
        let filteredCodeTypesData = this.gDllCodeTypesData.filter(popupCodes => popupCodes.dllFormSn == this.currentSelectedPopupName.dllFormSn);
        filteredCodeTypesData.forEach(item => {
            this.listOfPopupCodes.push(item);
        });
        this.listOfPopupCodes.sort((a, b) => (a.codeName > b.codeName) ? 1 : -1);
    }

    updatePopupCode(): void {
        this.currentSelectedPopupCode = this.listOfPopupCodes.find(code => code.codeName == this.currentSelectedPopupCodeName);
        this.selectedPopupCodeIndex = 0;
        this.enableAdd = true;
        this.populatePopupCodeSetupGridData();
    }

    populatePopupCodeSetupGridData(): void {
        this.popupCodeSetupGridData = [];
        let recordStatus = this.displayActiveRecords == "T" ? "A" : "I";
        let filteredCodeData = this.gDllCodesData.filter(codeData => codeData.codetypeSn == this.currentSelectedPopupCode.codeTypeSn && codeData.rstatus == recordStatus);
        filteredCodeData.forEach(item => {
            this.popupCodeSetupGridData.push(item);
        });
        this.enableDelete = this.popupCodeSetupGridData.length > 0;
        this.selectedPopupCode = this.popupCodeSetupGridData.length > 0 ? this.popupCodeSetupGridData[this.selectedPopupCodeIndex] : {};
    }

    addPopupCode(): void {
        let parentPk: number = 0;
        let message: string = this.getVariMessage("CA_6M_ADD_CODE_PROMPT");
        if (this.currentSelectedPopupName.allowNestedCodes == "T" && this.popupCodeSetupGridData.length > 0) {
            let codeDesc: string = null;
            let popUpRecordPk: number = null;
            codeDesc = this.selectedPopupCode.codeDesc;
            popUpRecordPk = this.selectedPopupCode.gdllCodesPk;
            message = message.replace('%1%', codeDesc);
            this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    parentPk = popUpRecordPk;
                }
                this.addPopupCodeRecord(parentPk);
            });
        } else {
            this.addPopupCodeRecord(parentPk);
        }
    }

    addPopupCodeRecord(parentPk: number): void {
        this.popupCodeSetupDataEdited = true;
        this.newPopupCode = true;
        let params: GDllCodes = {
            "gdllCodesPk": -1,
            "codetypeSn":   this.currentSelectedPopupCode.codeTypeSn,
            "codeId":       "",
            "codeDesc":     "",
            "rstatus":      "A",
            "isDefault":    "F",
            "businessUnit": this.userData.businessUnit,
            "loginid":      "",
            "parentPk":     parentPk
        };
        this.popupCodeSetupGridData.push(params);
        //let treeRowIndex;
        if (parentPk > 0) {
            this.parentIndex = this.selectedPopupCodeIndex;
        }
        this.selectedPopupCodeIndex = this.popupCodeSetupGridData.indexOf(params);
        this.selectedPopupCode = this.popupCodeSetupGridData[this.selectedPopupCodeIndex];
        let paramList: GDllCodes[] = [];
        paramList.push(params);
        setTimeout(() => {
            this.performGridRowAfterSelectionActions(paramList, false);
        }, 500);
    }

    rowCancelChanges(): void {
        if (this.newPopupCode == true) {
            this.popupCodeSetupGridData.splice(this.selectedPopupCodeIndex, 1);
            if (this.popupCodeSetupGridData.length > 0) {
                if (this.selectedPopupCodeIndex == 0) {
                    this.selectedPopupCode = this.popupCodeSetupGridData[this.selectedPopupCodeIndex];
                } else {
                    if (this.parentIndex > 0) {
                        this.selectedPopupCodeIndex = this.parentIndex;
                    } else {
                        this.selectedPopupCodeIndex--;
                    }
                    this.selectedPopupCode = this.popupCodeSetupGridData[this.selectedPopupCodeIndex];
                }
                this.performGridRowAfterSelectionActions([this.selectedPopupCode], false);
            }
        } else {
            this.selectedPopupCode = this.selectedPopupCodeCopy;
            this.popupCodeSetupGridData[this.selectedPopupCodeIndex] = this.selectedPopupCodeCopy;
        }

        this.popupCodeSetupDataEdited = false;
        this.newPopupCode = false;
        this.enableDelete = this.popupCodeSetupGridData.length > 0;
        this.parentIndex = 0;
    }

    performGridRowAfterSelectionActions(rows: GDllCodes[], preserverSelection: boolean): void {
        let treeList: dxTreeList = this.treeListComponent.getTreeListInstance();
        treeList.option("focusedRowKey", this.selectedPopupCode.gdllCodesPk);
        treeList.selectRows(rows, preserverSelection);
        treeList.refresh();
    }

    deletePopupCode(): void {
        this.messageDialogBoxService.show(this.getVariMessage("DELETE_RECORD_CONFIRM"), MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deletePopupCodeRecord();
                }
            });
    }

    reactivateSelectedRecord(): void {
        let popupCodeData: GDllCodes = lodash.cloneDeep(this.selectedPopupCode);
        let params: PopupSetupDataSaveRequestDTO = {
            "gDllCodeRecord":   popupCodeData,
            "isDeleting":       false,
            "isNewRecord":      false,
            "isReactivation":   true,
            "allowNestedCodes": this.currentSelectedPopupName.allowNestedCodes
        };
        this.savePopupData(params);
    }

    deletePopupCodeRecord(): void {
        let popupCodeData: GDllCodes = lodash.cloneDeep(this.selectedPopupCode);
        let params: PopupSetupDataSaveRequestDTO = {
            "gDllCodeRecord":   popupCodeData,
            "isDeleting":       true,
            "isNewRecord":      false,
            "isReactivation":   false,
            "allowNestedCodes": this.currentSelectedPopupName.allowNestedCodes
        };
        this.savePopupData(params);
    }

    savePopupCode(previousDefaultGDllCodeRecord?: GDllCodes): void {
        let popupCodeData: GDllCodes = lodash.cloneDeep(this.selectedPopupCode);
        if (lodash.isEmpty(popupCodeData.codeId)) {
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_A_CODE"), MESSAGE_DIALOG_BOX.OK);
        } else {
            let params: PopupSetupDataSaveRequestDTO = {
                "gDllCodeRecord":   popupCodeData,
                "isDeleting":       false,
                "isNewRecord":      this.newPopupCode,
                "isReactivation":   false,
                "allowNestedCodes": this.currentSelectedPopupName.allowNestedCodes,
                "previousDefaultGDllCodeRecord": previousDefaultGDllCodeRecord
            };
            if (this.newPopupCode) {
                params.gDllCodeRecord.gdllCodesPk = null;
            }
            if(popupCodeData.loginid){
                this.validateLoginId(popupCodeData.loginid).then( (isValidLoginId) =>{
                    if(isValidLoginId){
                        this.savePopupData(params);
                    }else{
                        const treeListInstance = this.treeListComponent.getTreeListInstance();
                        treeListInstance.focus(treeListInstance.getCellElement(this.selectedPopupCodeIndex, 'loginid'));
                    }
                });
            }else{
                this.savePopupData(params);
            }
        }
    }

    savePopupData(params: PopupSetupDataSaveRequestDTO): void {
        this.popupCodeSetupService.savePopupCodeSetupData(params).subscribe(data => {
            let response: PopupSetupResponseDTO = data;
            if (response.message) {
                this.messageDialogBoxService.show(this.getVariMessage(response.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.popupCodeSetupDataEdited = false;
                this.newPopupCode = false;
                this.parentIndex = 0;
                this.gDllCodesData = response.gDllCodes;
                this.populatePopupCodeSetupGridData();
                this.enableDelete = this.popupCodeSetupGridData.length > 0;
            }
        });
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.popupCodeSetupDataEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage: string = this.getVariMessage("SAVE_DATA_WARNING");
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    setDefault() {
        if (lodash.get(this.selectedPopupCode,"isDefault","F") === "F") {
            let previousDefaultGDllCodeRecord = this.popupCodeSetupGridData.find(popupCode => popupCode.isDefault == 'T');
            this.selectedPopupCode.isDefault = "T";
            if (previousDefaultGDllCodeRecord) {
                previousDefaultGDllCodeRecord.isDefault = "F";
            }
            this.savePopupCode(previousDefaultGDllCodeRecord);
        }
    }

    //Find Form Start
    openGridloginIdFindForm(index) {
        this.loginIdFindFormComponent.loadComponent()
            .then(component => {
                component.showFindForm(null, false);
        });
    }

    onLoginidValueChanged(e: ValueChangedEvent, options) {
        options.data.loginid = lodash.toLower(e.value);
        this.popupCodeSetupDataEdited = true;
    }

    loginIdFindFormGridClickOK(data: LoginIdFindFormEvent) {
        if (data && data.length > 0) {
            this.selectedPopupCode.loginid = data[0].loginId;
            this.popupCodeSetupDataEdited = true;
        }
    }
        //Find Form End

    validateLoginId(loginid : string) : Promise<boolean>{
        let params: FindFormLoginIdRequestDTO = {
            "loginId":      loginid,
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.angularDataService.getLoginIdList(params)).then(data => {
            data = data.body;
            if (data.message) {
                let warningMessage = this.lang[data.message] ? this.lang[data.message] : data.message;
                return this.showWarningMessage(warningMessage).then(() => {
                    return false; 
                });
            } else {
                if (!data.loginIdList || data.loginIdList.length == 0) {
                    let warningMessage = this.getVariMessage("INVALID_LOGINID");
                    return this.showWarningMessage(warningMessage).then(() => {
                        return false; 
                    });
                } else {
                    return Promise.resolve(true);
                }
            }
        });        
    }

    showWarningMessage(msg: string) {
        return this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(msg), MESSAGE_DIALOG_BOX.OK);
    }

}// Missing CommonModule export
