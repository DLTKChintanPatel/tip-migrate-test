import { RouterModule } from '@angular/router';
import { Component, OnInit, OnDestroy, ViewChild } from "@angular/core";
import { DxHtmlEditorModule } from 'devextreme-angular/ui/html-editor';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { SerialNumAssignmentsService } from "./serialNumAssignments.service";
import { SerialNumAssignmentsDomain } from "./serialNumAssignments.domain";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
// TODO: Fix hlog import - import $log from "hlog";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import * as lodash from 'lodash';
import { SerialNumberAssignmentsQueryResultObj } from "src/sm_client/app/common/dataservice/dto/serialNumberAssignmentsQueryResultObj.model";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { dateToFrmtDate, frmtDateToDate } from "src/sm_client/app/utils/dateUtils";
import { InternalCustSerialNumRelUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/internalCustSerialNumRelUpdateRequestDTO.model";
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { ModifyKeyDataSnAssignmentsRequestDTO } from "src/sm_client/app/common/dataservice/dto/modifyKeyDataSnAssignmentsRequestDTO.model";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent, removeFontOnPasteFromHtml } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { DxHtmlEditorComponent } from "devextreme-angular";
import { SerialNumAssignmentsCommonController } from "./serialNumAssignmentsCommon.controller";

@Component({
	selector: 'serial-num-assignments',
    templateUrl: './serialNumAssignments.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        DxHtmlEditorModule,
        FormsModule,
        TipAttachmentBarComponent,
        PartNumberFindFormComponent,
        WorkOrderFindFormComponent
    ]
})
export class SerialNumAssignments extends SerialNumAssignmentsCommonController implements OnInit, OnDestroy {
    valueChanged: boolean;
    partNumberMRUValues: string[];
    workOrderMRUValues: string[];
    newPn: string;
    newSn: string;
    newWo: string;
    modifyComment: string;

    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(element: PartNumberFindFormComponent) {
        this.domain.partNumberFindForm.componentSetter(element);
    }
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        this.domain.workOrderFindForm.componentSetter(element);
    }
    @ViewChild(DxHtmlEditorComponent) modifyKeyDataComment: DxHtmlEditorComponent;

    constructor(serialNumAssignmentsService: SerialNumAssignmentsService, serialNumAssignmentsDomain: SerialNumAssignmentsDomain, tipSharedService: TipSharedService, private router: Router) {
            super("serialNumAssignments", serialNumAssignmentsService, serialNumAssignmentsDomain, tipSharedService);

        this.angularDataService = tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.valueChanged = false;
        this.vari = this.angularDataService.returnLanguage();

        if (!this.vari) {
            this.initLanguage();
        }
    }

    ngOnInit(): void {
        super.onInit();
        this.validateUnAuthorizedAccess('SNfrmGSerialAssign214');
        this.domain.accessType = this.userData.menuAccessMap['SNfrmGSerialAssign214'].accessType
        this.domain.onBusinessUnitUpdated(this.userData);
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.angularDataService.getMRUList("workOrderMRU");
        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });

        this.getPwadmin();
        super.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    //get SN PwAdmin Data
    getPwadmin(): void {
        if (!this.domain.snPwadmin || !this.domain.snPwadmin.businessUnit) {
            let params: pwAdminRequestDTO = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            this.serialNumAssignmentsService.getSnPwAdmin(params)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('getSnPwAdmin: ', data);
                    if (data.message) {
                        this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.snPwadmin = data.snPwadmin;
                    }
                });
        }
    }

    checkSaveDataFlag(): boolean {
        return this.domain.saveDataDisable;
    }

    // Navigation
    prevRecord(): void {
        // TODO: Fix hlog usage - $log.info('prevRecord');
        if (!this.checkIfUnsavedDataAvailable()) {
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentSerialNumAssignmentsRecordIndex > 0) {
                this.domain.currentSerialNumAssignmentsRecordIndex--;
                this.setRecord(this.domain.currentGridResults[this.domain.currentSerialNumAssignmentsRecordIndex]);
            }
        }
    }

    nextRecord(): void {
        // TODO: Fix hlog usage - $log.info('nextRecord');
        if (!this.checkIfUnsavedDataAvailable()) {
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentSerialNumAssignmentsRecordIndex < this.domain.currentGridResults.length - 1) {
                this.domain.currentSerialNumAssignmentsRecordIndex++;
                this.setRecord(this.domain.currentGridResults[this.domain.currentSerialNumAssignmentsRecordIndex]);
            }
        }
    }

    firstRecord(): void {
        // TODO: Fix hlog usage - $log.info('firstRecord');
        if (!this.checkIfUnsavedDataAvailable()) {
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
                this.domain.currentSerialNumAssignmentsRecordIndex = 0;
                this.setRecord(this.domain.currentGridResults[this.domain.currentSerialNumAssignmentsRecordIndex]);
            }
        }
    }

    lastRecord(): void {
        // TODO: Fix hlog usage - $log.info('lastRecord');
        if (!this.checkIfUnsavedDataAvailable()) {
            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
                this.domain.currentSerialNumAssignmentsRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord(this.domain.currentGridResults[this.domain.currentSerialNumAssignmentsRecordIndex]);
            }
        }
    }

    allowPrev(): boolean {
        return this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentSerialNumAssignmentsRecordIndex > 0;
    }

    allowNext(): boolean {
        return this.domain.currentGridResults && this.domain.saveDataDisable && this.domain.currentSerialNumAssignmentsRecordIndex < (this.domain.currentGridResults.length - 1);
    }

    deleteWarning(): void {
        this.messageDialogBoxService.show("DELETE_RECORD_CONFIRM", MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRecord();
                }
            });
    }

    deleteRecord() {
        this.saveDataToDb(true);
    }

    createNewRecord(): void {
        this.domain.recordCreationInProcess = true;
        this.domain.saveDataDisable = this.domain.recordCreationInProcess ? false : true;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;

        this.domain.selectedListRow = {};
        this.domain.selectedListRow.gserialAssignPk = 0;
        this.domain.selectedListRow.isTextRevised = "F";
        this.domain.selectedListRow.serialnum = "";
        this.domain.selectedListRow.partNumber = "";
        this.domain.selectedListRow.workOrder = "";
        this.domain.selectedListRow.operator = "";
        this.domain.selectedListRow.opdatetime = null;
        this.domain.selectedListRow.assignRevision = "";
        this.domain.selectedListRow.lastOperation = "";
        this.domain.selectedListRow.custSerialNumber = "";
        this.domain.selectedListRow.salesOrderNum = "";
        this.domain.selectedListRow.revision = 1;
        this.domain.selectedListRow.whoModified = this.userData.loginId;
        this.domain.selectedListRow.dateModified = null;
        this.domain.selectedListRow.storedUid = "";
        this.domain.selectedListRow.rawUid = "";
        this.domain.selectedListRow.concatenatedUid = "";
        this.domain.selectedListRow.labelPrinted = "F";
        this.domain.selectedListRow.contract = "";
        this.domain.selectedListRow.contractLine = null;
        this.domain.selectedListRow.assetId = "";
        this.domain.selectedListRow.customerNumber = this.userData.restrictCustomer ? this.userData.restrictCustomer : "";
        this.domain.selectedListRow.assetNumber = null;
        this.domain.selectedListRow.locateCode = "";
        this.domain.selectedListRow.custSnMtsn = 0;
        this.domain.selectedListRow.custSnAttachmentGrp = 0;
        this.domain.selectedListRow.isCustSnAttachmentRevised = "F";
        this.domain.selectedListRow.isCustSnTextRevised = "F";
        this.domain.selectedListRow.project = "";
        this.domain.selectedListRow.commentsText = "";
        this.domain.selectedListRow.businessUnit = this.userData.businessUnit;

        this.router.navigate([this.navigationService.getRouteForState('app.serialnumassignments.serialnumassignmentsformview')]), { queryParams: {},  { "reload": 'app.serialnumassignments.serialnumassignmentsformview' } });
        this.domain.dataChanged = true;
    }

    cancelEdit(): void {
        TipAttachmentBarComponent.cancelAttachmentBars(this.domain.allAttachmentBarComponents).then(() => {
            this.domain.saveDataDisable = true;
            this.domain.createNewDisable = false;
            this.domain.deleteDisable = false;
            this.domain.dataChanged = false;
            this.domain.selectedListRow = lodash.cloneDeep(this.domain.originalRecord);
            this.domain.selectedListRow.isCustSnAttachmentRevised = "F";
            this.domain.selectedListRow.isCustSnTextRevised = "F";
            this.domain.dispatchEvent('RECORD_CHANGED_OR_SAVED_OR_CANCELED');
        });
    }

    checkIfUnsavedDataAvailable(): boolean {
        if (this.domain.dataChanged) {
            this.messageDialogBoxService.show("SAVE_DATA_WARNING", MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        return false;
    }

    openPartNumberFindFormModal(): void {
        this.domain.partNumberFindFormGridClickOK = this.partNumberFindFormGridClickOK.bind(this);
        this.domain.partNumberFindForm.loadComponent().then(element => element.showFindForm());
    }

    partNumberFindFormGridClickOK(selectedRows: PartNumberFindFormEvent): void {
        if (selectedRows && selectedRows.length > 0) {
            this.newPn = selectedRows[0].partNumber;
            this.valueChanged = true;
        }
    }

    openWorkOrderFindFormModal(): void {
        this.domain.selectWorkOrderFind = this.selectWorkOrderFind.bind(this);
        this.domain.workOrderFindForm.loadComponent().then(element => element.showFindForm());
    }

    selectWorkOrderFind(selectedListRow: WorkOrderFindFormEvent): void {
        if (selectedListRow) {
            this.newWo = selectedListRow.workOrder;
            this.valueChanged = true;
        }
    }

    modifyKeyDataPrompt(): void {
        this.newPn = this.domain.selectedListRow.partNumber;
        this.newSn = this.domain.selectedListRow.serialnum;
        this.newWo = this.domain.selectedListRow.workOrder;
        this.modifyComment = "";
        this.setEditorConfig();
        showModal("#modifyKeyData");
    }

    performModifyKeyData(): void {
        if (!this.newPn || !this.newSn || !this.newWo) {
            this.messageDialogBoxService.show("PLEASE_FILL_ALL_THE_FIELDS", MESSAGE_DIALOG_BOX.OK);
            return;
        }
        let gSerialAssignRecCopy = lodash.cloneDeep(this.domain.selectedListRow);
        gSerialAssignRecCopy.opdatetime = this.domain.selectedListRow.opdatetime ? dateToFrmtDate(this.domain.selectedListRow.opdatetime) : null;
        if (this.newWo) {
            this.angularDataService.addMRUEntry('workOrderMRU', this.newWo);
        }
        if (this.newPn) {
            this.angularDataService.addMRUEntry('partNumberMRU', this.newPn);
        }
        let params: ModifyKeyDataSnAssignmentsRequestDTO = {
            "gSerialAssignRec": gSerialAssignRecCopy,
            "newPn":            this.newPn,
            "newSn":            this.newSn,
            "newWo":            this.newWo,
            "commnetText":      this.modifyComment,
            "businessUnit":     this.domain.selectedListRow.businessUnit
        };
        this.serialNumAssignmentsService.modifyKeyDataSnAssignment(params).subscribe(data=>{
            if (data.message) {
                this.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                hideModal("#modifyKeyData");
                let updatedRecord = data.gSerialAssignRec;
                this.domain.selectedListRow.revision = updatedRecord.revision;
                this.domain.selectedListRow.whoModified = updatedRecord.whoModified;
                this.domain.selectedListRow.dateModified = updatedRecord.dateModified;
                this.domain.selectedListRow.serialnum = updatedRecord.serialnum;
                this.domain.selectedListRow.partNumber = updatedRecord.partNumber;
                this.domain.selectedListRow.workOrder = updatedRecord.workOrder;
                this.domain.selectedListRow.modelNumber = updatedRecord.modelNumber;
                this.domain.selectedListRow.itemType = updatedRecord.itemType;
                this.setRecord(this.domain.selectedListRow);
                this.valueChanged = false;
            }
        });
    }

    cancelModifyKeyData(): void {
        this.valueChanged = false;
    }

    recordChanged(field: string, newValue: string): void {
        this.valueChanged = false;
        switch (field) {
            case "S":
                if (newValue && newValue != this.domain.selectedListRow.serialnum) {
                    this.valueChanged = true;
                }
                break;
            case "P":
                if (newValue && newValue != this.domain.selectedListRow.partNumber) {
                    this.valueChanged = true;
                }
                break;
            case "W":
                if (newValue && newValue != this.domain.selectedListRow.workOrder) {
                    this.valueChanged = true;
                }
                break;
            default:
                break;
        }
    }

    setEditorConfig() {
        let editorConfig = getDefaultHtmlEditorConfig();
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            removeFontOnPasteFromHtml(quillInstane);
        };
        setHtmlConfigToComponent(this.modifyKeyDataComment, editorConfig);
    }
}
