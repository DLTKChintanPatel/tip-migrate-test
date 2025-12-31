'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import BaseComponentController, { StateTransitionInfo } from '../../../baseComponent.controller';
import { AssetRepairFormViewService } from './assetRepairFormView.service';
import { AssetRepairDomain } from '../assetRepair.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component"
import { GtMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterRequestDTO.model';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { GenericCodeMaintenanceFormViewComponent } from '../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import { TipAttachmentBarComponent,TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DxHtmlEditorComponent } from 'devextreme-angular';
import { dateToFrmtDate, frmtDateToDate, dateToFrmtDateYyyyMmDd } from 'src/sm_client/app/utils/dateUtils';
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from 'src/sm_client/app/utils/dxUtils/dxHtmlUtils';
import { CategoryCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/categoryCodeFindForm/categoryCodeFindForm.component'
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { AssetRepairRequestDTO } from 'src/sm_client/app/common/dataservice/dto/assetRepairRequestDTO.model';
import { GtRepairCdRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtRepairCdRequestDTO.model';
import { LinkedNcCreationParams, TipLinkedNcCreationPromptComponent } from "../../../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.component";
import { getAdditionalDmWhereUsedData } from 'src/sm_client/app/utils/tipUtils';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'asset-repair-form-view',
    templateUrl: './assetRepairFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceFormViewComponent,
    TipDateFieldModule,
    FormsModule,
    CommonModule,
    TipAttributeDirectivesModule,
    TipAttachmentBarComponent,
    LoginIdFindFormComponent,
    WorkOrderFindFormComponent,
    AssetNumberFindFormComponent,
    PoNumberFindFormComponent,
    CategoryCodeFindFormComponent,
    TipLinkedNcCreationPromptComponent,
    DxHtmlEditorModule
  ]
})

export class AssetRepairFormView extends BaseComponentController implements OnInit, OnDestroy {
    assetRepairFormViewService: AssetRepairFormViewService;
    domain: AssetRepairDomain;
    messageDialogBoxService: MessageDialogBoxService;
    workOrderMRUValues: string[];
    record: any;
    allowNavigationOnSaveButtonEnabled: boolean;
    commentsAttachmentSettings?: TipAttachmentSettings;
    fieldLabels: any;
    
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(WorkOrderFindFormComponent) workOrderFindFormComponent : WorkOrderFindFormComponent;
    @ViewChild(AssetNumberFindFormComponent) assetNumberFindFormComponent: AssetNumberFindFormComponent;
    @ViewChild(CategoryCodeFindFormComponent) categoryFindFormComponent: CategoryCodeFindFormComponent;
    @ViewChild(PoNumberFindFormComponent) poNumberFindForm: PoNumberFindFormComponent;
    @ViewChild("commentsAttachment") commentsAttachmentBar: TipAttachmentBarComponent;
    @ViewChild("commentsHtmlEditor") commentsHtmlEditorComponent: DxHtmlEditorComponent;
    @ViewChild(TipLinkedNcCreationPromptComponent) linkedNcCreationPrompt: TipLinkedNcCreationPromptComponent;

    constructor(assetRepairFormViewService: AssetRepairFormViewService, angularDataService: AngularDataService, assetRepairDomain: AssetRepairDomain, messageDialogBoxService: MessageDialogBoxService, navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("assetRepairFormView", angularDataService, navigationService, assetRepairDomain, tipSharedService, router);
        this.assetRepairFormViewService = assetRepairFormViewService;
        this.domain = assetRepairDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();

        this.allowNavigationOnSaveButtonEnabled = false;

        let self = this;

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CREATE_RECORD, () => {
            self.record = [];
            self.record = {
                "businessUnit": self.userData.businessUnit,
                "gtype":        self.userData.gtData.gtype
            };
            this.initializeAttachmentBar();
            self.domain.createRecord();
        });

        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.CANCEL_CHANGES, () => {
            self.allowNavigationOnSaveButtonEnabled = false;
            TipAttachmentBarComponent.cancelAttachmentBars([this.commentsAttachmentBar]);
        });

        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = {...this.domain.currentSelectedRecord};
            this.updateDateFormat(this);
        }

        if (this.domain.recordEdited && !this.navigationService.getCurrentParams().ncsn) {
            this.record = {
                "businessUnit": this.userData.businessUnit,
                "gtype":        this.userData.gtData.gtype
            };
        }

        if (this.navigationService.getCurrentParams().ncsn) {
            if (this.domain.recordEdited) {
                this.record = this.domain.recordToSave;
            }
            this.updateRecordAndSave(this.navigationService.getCurrentParams().ncsn);
        }

        if (this.userData.gtData.gtAccessMap.GTfrmGtRepair233.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");

        this.getRepairCodeList();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() : void {
        this.initializeAttachmentBar();
        this.setEditorConfig();
        this.getCommentsText();
    }

    cleanup(eventType?: string, transitionInfo?: StateTransitionInfo) {
        console.log("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                console.log("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && !this.allowNavigationOnSaveButtonEnabled && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                this.allowNavigationOnSaveButtonEnabled = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }

    initializeAttachmentBar() {
        this.commentsAttachmentSettings = {
            "isViewOnly":          this.isDisabled(),
            "moduleType":          "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.commentsAttachmentSettings );
        this.commentsAttachmentSettings.attachmentGrp = this.record.attachmentGrp || 0;
    }
    
    validateAssetNumber() {
        if (this.record.toolNum) {
            let params: GtMasterRequestDTO = {
                "toolNum":      this.record.toolNum,
                "businessUnit": this.userData.businessUnit
            };
            this.assetRepairFormViewService.getGTMasterRecord(params).subscribe(data => {
                if (data) {
                    if (this.userData.gtData.stockRoomList.findIndex(item => item.gtype == data.gtype && item.stockRoom == data.stockRoom) == -1) {
                        let warningMessage = this.lang().CANNOT_ACCESS_ASSET_TYPE_AND_STOCK_ROOM_COMBINATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            setTimeout(() => {
                                $('#repairAssetNumber').focus();
                            }, 100);
                        });
                    } else if (this.userData.gtData.gtPwadmin.limitRepairToCurrGtype === 'T' && (data.gtype != this.userData.gtData.gtype || data.stockRoom != this.userData.gtData.stockRoom)) {
                        let warningMessage = this.lang().CANNOT_ACCESS_ASSET_TYPE_AND_STOCK_ROOM_COMBINATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            setTimeout(() => {
                                $('#repairAssetNumber').focus();
                            }, 100);
                        });
                    } else {
                        this.record.gtype = data.gtype;
                    }
                } else {
                    let warningMessage = this.lang().PLEASE_ENTER_A_VALID_ASSET_NUMBER;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        setTimeout(() => {
                            $('#repairAssetNumber').focus();
                        }, 100);
                    });
                }
            });
        }
    }

    openLoginIdFindForm() {
        this.loginIdFindFormComponent.showFindForm();
    }
    loginIdFindFormGridClickOK(rowData: LoginIdFindFormEvent) {
        this.record.loginid = rowData[0].loginId;
        this.recordEdited();
    }
    openWorkOrderFindForm() {
        this.workOrderFindFormComponent.showFindForm();
    }
    workOrderFindOkClicked(rowData: WorkOrderFindFormEvent) {
        this.record.workOrder = rowData.workOrder;
        this.recordEdited();
    }
    openCategoryCodeFindForm() {
        this.categoryFindFormComponent.showFindForm("CA");
    }
    categoryCodeFindFormGridClickOK(rowData) {
        this.record.categoryCode = rowData[0].caCategory;
        this.recordEdited();
    }
    openPoNumberFindForm() {
        this.poNumberFindForm.showFindForm(this, false);
    }

    poNumberFindFormGridClickOK(rows: PoNumberFindFormEvent) {
        this.record.purchaseOrder = rows[0].poNumber;
        this.recordEdited();
    }

    openToolNumberFindForm() {
        let gtData = {
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
            "calStandard":   false,
            "stockRoomList": this.userData.gtData.stockRoomList,
            "readOnly":      this.userData.gtData.gtPwadmin.limitRepairToCurrGtype === 'T'
        };
        this.assetNumberFindFormComponent.showFindForm(false, gtData);
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType) {
        if (rows && rows.selectedRows[0]) {
            this.record.toolNum = rows.selectedRows[0].toolNum;
            this.record.gtype = rows.selectedRows[0].gtype;
            this.recordEdited();
        }
    }

    commentAttachmentSaveEvent(attachment) {
        this.recordEdited();
        this.record.attachmentGrp = attachment;
    }
    recordEdited() {
        this.domain.recordEdited = true;
    }

    updateDateFormat(selfRef) {
        selfRef.record.repairStartDate = dateToFrmtDateYyyyMmDd(frmtDateToDate(selfRef.record.repairStartDate));
        selfRef.record.repairEndDate = dateToFrmtDateYyyyMmDd(frmtDateToDate(selfRef.record.repairEndDate));
    }

    saveRecord () {
        let self = this;
        if (self.record.ncRequired == 'T' && !self.record.ncsn && (self.record.repairEndDate || self.record.repairedBy)){
            let warningMessage = self.lang().NC_REQUIRED_FOR_ASSET_REPAIR;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (self.record.toolNum && self.record.toolNum != "" && self.record.repairStartDate) {
            TipAttachmentBarComponent.saveAttachmentBars([this.commentsAttachmentBar]).
            then(() => {
                self.saveData(self.record);
            });                
        } else if (!self.record.toolNum || self.record.toolNum == "") {
            let warningMessage = self.lang().PLEASE_ENTER_TOOL_NUM_BEFORE_CONTI;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => {
                    $('#toolClass').focus();
                }, 100);
            });
        } else {
            let warningMessage = self.lang().PLEASE_ENTER_A_DATE_REPAIR_STARTED_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                setTimeout(() => {
                    $('#repairStateDate').focus();
                }, 100);
            });
        }
    }

    saveData(record, warningAccepted = [], contDespiteFails = false) {
        if (this.record.workOrder) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.record.workOrder);
        }
        let params: AssetRepairRequestDTO = {
            "isNew":                     this.domain.newRecord,
            "businessUnit":              this.userData.businessUnit,
            "toolNum":                   this.record.toolNum,
            "repairStartDate":           dateToFrmtDate(this.record.repairStartDate),
            "repairHrs":                 this.record.repairHrs,
            "repairEndDate":             dateToFrmtDate(this.record.repairEndDate),
            "repairCost":                this.record.repairCost,
            "repairCode":                this.record.repairCode,
            "loginid":                   this.record.loginid,
            "repairMtsn":                this.record.repairMtsn,
            "ncsn":                      this.record.ncsn,
            "repairedBy":                this.record.repairedBy,
            "repairSn":                  this.record.repairSn,
            "workOrder":                 this.record.workOrder,
            "attachmentGrp":             this.record.attachmentGrp,
            "gtype":                     this.record.gtype,
            "replaceByToolNum":          this.record.replaceByToolNum,
            "purchaseOrder":             this.record.purchaseOrder,
            "ncRequired":                this.record.ncRequired,
            "replaceAction":             this.record.replaceAction,
            "isCommentModified":         this.record.isCommentModified == "T" ? "T" : "F",
            "commentText":               this.record.commentText,
            "stockRoom":                 this.userData.gtData.stockRoom,
            "warningAccepted":           warningAccepted,
            "continueWithoutValidation": contDespiteFails,
        };

        this.assetRepairFormViewService.saveUpdateAssetRepair(params)
            .subscribe(data => {
                console.log('saveUpdateAssetRepair: ', data);
                this.allowNavigationOnSaveButtonEnabled = false;
                if (data.message) {
                    let warningMessage = this.lang()[data.message] ? this.lang()[data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (!this.objectIsNullOrEmpty(data.failsList)) {
                    this.validateAssetRepairServerSide(data.failsList);
                } else {
                    this.updateDmWhereUsedList();
                    if (this.domain.newRecord == true) {
                        this.domain.originalGridData.push(data.gtrepair);
                        this.domain.currentGridResults.push(data.gtrepair);
                        this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
                    } else {
                        let index = this.domain.originalGridData.findIndex(row => row.repairSn == this.domain.currentSelectedRecord.repairSn && row.businessUnit == this.domain.currentSelectedRecord.businessUnit);
                        if (index != -1) {
                            this.domain.originalGridData[index] = data.gtrepair;
                        }
                        this.domain.currentGridResults[this.domain.currentRecordIndex] = data.gtrepair;
                    }
                    this.domain.currentSelectedRecord = data.gtrepair;
                    this.recordChanged(this.domain.currentSelectedRecord);
                    this.domain.saveCancel();
                }
            });
    }

    getRepairCodeList() {
        if (isObjectNullOrEmpty(this.domain.repairCodeListFormatted)) {
            let params: GtRepairCdRequestDTO = {
                "status":       "A",
                "businessUnit": this.userData.businessUnit
            };
            this.assetRepairFormViewService.getRepairCodeList( params )
                .subscribe( data => {
                    console.log( 'getRepairCodeList: ', data );
                    if ( !data.message ) {
                        this.domain.repairCodeList = data.gtRepairCdList;
                        let tempList = [{}];
                        this.domain.repairCodeList.forEach(function(item) {
                            let obj : objType = {};
                            obj.id = item.repairCode;
                            obj.name = item.repairCode + (item.repairDesc ? " - " + item.repairDesc : "");
                            tempList.push(obj);
                        });
                        this.domain.repairCodeListFormatted = tempList;
                    }
                });
        }
    }
    
    getCommentsText() {
        let memoTextReqDto: MemoRequestDTO = {
            "moduleType":   "GT",
            "rStatus":      "A",
            "mtsn":         this.record.repairMtsn,
            "businessUnit": this.userData.businessUnit
        };

        if (memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
            this.assetRepairFormViewService.getMemoText(memoTextReqDto)
                .subscribe(data => {
                    if (data?.memoHtml !== null && data?.memoHtml !== "") {
                        this.record.commentText = data.memoHtml;
                    }
                });
        } else {
            this.record.commentText = '';
        }
    }

    setEditorConfig() {
        let self = this;
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.record.isCommentModified = "T";
                    self.recordEdited();
                }
            });
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.commentsHtmlEditorComponent, editorConfig);
    }

    generateNcStart(record) {
        if (record.toolNum) {
            let params: GtMasterRequestDTO = {
                "toolNum":      record.toolNum,
                "businessUnit": this.userData.businessUnit
            };
            this.assetRepairFormViewService.getGTMasterRecord(params).subscribe(data => {
                if (data) {
                    this.record.commRefNum = data.commRefNum;
                    this.record.partNumber = data.partNumber;
                }
            });
        }
        this.domain.recordToSave = this.record;
        let propertyMap: Map<string, string> = new Map( [
            ["ncPn",         "partNumber"],
            ["ncToolNum",    "toolNum"],
            ["gtCommRefNum", "commRefNum"],
            ["modLinkSn",    "repairSn"],
            ["ncLotQty",     "1"],
            ["ncQtyNc",      "1"],
            ["ncQtyInsp",    "0"]
        ]);

        let evaluations: any = [];
        if (evaluations.length == 0) {
            evaluations.push({
                "letter":     'A',
                "defectCode": "",
                "ncDesc":     ""
            });
        }
        if (evaluations.length == 1) {
            evaluations[0].letter = 'A';
        }

        let params: LinkedNcCreationParams = {
            "parentRecord":                record, //Object from where you want to copy data to NC identification
            "parentLines":                 evaluations, //Object(s) from where you want to copy data to NC Discrepancy
            "propertyMap":                 propertyMap, //Map which map properties of two module
            "currentModule":               'GT', //Module in which you are currently in
            //letterFieldName: 'ncLetter',    //Filled name of letter eg: ncLetter, chLetter
            "allowLetterSelect":           false, //If you want to create CA using multiple letter then true, else false
            "defaultLine":                 evaluations[0], //allowLetterSelect is false than set the current line as default line
            "serialList":                  [],
            "ncDataField":                 'ncsn', //ncsn or ncnumber in defaultLine/serialList
            "isSerialized":                false,
            "lotControlled":               false,
            "selectLinesNotSerialNumbers": true,
            "screenName":                  "GT_REPAIR"
        };
        setTimeout(() => {
            this.linkedNcCreationPrompt.openLinkedNcCreationPrompt(params)
        }, 0);
    }

    navigateToNc (record) {
        if (record && record.ncsn) {
            this.navigate(['/app/nonconformance/ncidentification'], { "ncsn": record.ncsn, "stateToReturn": this.navigationService.getCurrentState().name });
        }
    }

    updateRecordAndSave(ncsn) {
        this.record.ncsn = ncsn;
        this.saveData(this.record);
    }

    isDisabled() {
        return this.domain.viewOnly || (!this.domain.currentSelectedRecord && !this.domain.newRecord) || (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.rstatus != 'A');
    }

    validateAssetRepairServerSide(fails) {
        let mapFieldToTools: any = [];
        let preventList: any = [];
        this.fieldLabels = {
            "workOrder": this.lang().WORK_ORDER,
            "poNumber" : this.lang().PO_NUMBER
        };

        for (let field in fails) {
            if (fails[field] == this.enums.VALIDATION_TYPE.VALIDATION || fails[field] == this.enums.VALIDATION_TYPE.NULL_ALLOW) {
                if (!preventList.includes(field)) {
                    preventList.push(field);
                }
                continue;
            }
            mapFieldToTools.push(field);
        }

        if (preventList.length) {
            let message = this.getVariMessage('ENTER_VALID_VARIABLE');
            message = message.replace('%1%', preventList.map(field => this.fieldLabels[field]).join(', '));
            this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            this.doFocus(preventList[0]);
        } else if (mapFieldToTools.length) {
            let failList = mapFieldToTools;
            this.showNextWarningMessage(0, failList);
        }
    }

    doFocus (id) {
        if ( id ) { //set focus for validation.
            $( '#' + id).focus();
        }
    }

    ncRequiredChanged() {
        this.recordEdited();
        if (this.record.ncRequired == 'T') {
            this.allowNavigationOnSaveButtonEnabled = true;
        } else {
            this.allowNavigationOnSaveButtonEnabled = false;
        }
    }

    showNextWarningMessage(index, failList, acceptedWarnings: any = []) {
        if (index == failList.length) {
            this.saveData(this.record, acceptedWarnings, true);
            return;
        }
        let field = failList[index];
        let message = "";
        message = this.getVariMessage('YES_NO_VARIABLE');
        message = message.replace('%1%', this.fieldLabels[field]);

        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                acceptedWarnings.push(field);
                this.showNextWarningMessage(index + 1, failList,  acceptedWarnings);
            } else {
                this.doFocus(failList[0]);
            }
        });
    }

    recordChanged(record: any) {
        this.record = record;
        this.updateDateFormat(this);
        this.initializeAttachmentBar();
        this.getCommentsText();
    }

    commentsAttachmentSaveEvent( event ) {
        this.record.attachmentGrp = event;
        this.codeMaintenanceFormViewComponent.valueChanged();
    }

    updateDmWhereUsedList(): void {
        const currentSettings = this.commentsAttachmentBar.settings();
        this.commentsAttachmentSettings = {
            ...currentSettings,
            prevAttachGrp: currentSettings.attachmentGrp,
            attachmentGrp: this.record.attachmentGrp,
            additionalDmWhereUsedData: getAdditionalDmWhereUsedData(null, this.record.toolNum,
                null, "Asset Repair Comments", null)
        };

        // Use new method with settings directly (avoids timing issues)
        TipAttachmentBarComponent.updateDmWhereUsedListFromSettings(
            [this.commentsAttachmentSettings],
            this.commentsAttachmentBar.attachmentService,
            this.commentsAttachmentBar.lang()
        );
    }
}

// Used for repairCodeListFormatted
type objType = {
    id?: string;
    name?: string;
};
