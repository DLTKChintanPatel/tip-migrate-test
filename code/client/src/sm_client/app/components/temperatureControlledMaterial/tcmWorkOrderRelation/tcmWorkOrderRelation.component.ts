'use restrict';
import * as lodash from 'lodash';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { TipWorkOrderFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/tipWorkOrderFindForm/tipWorkOrderFindForm.component';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { TcmWorkOrderRelationCommonController } from './tcmWorkOrderRelationCommon.controller';
import { TcmWorkOrderRelationService } from './tcmWorkOrderRelation.service';
import { TcmWorkOrderRelationDomain } from './tcmWorkOrderRelation.domain';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { TCMWORelationDTO } from 'src/sm_client/app/common/dataservice/dto/tCMWORelationDTO.model';
import { dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { KeyDownEvent } from 'devextreme/ui/text_box';
import { LazyLoadedChildHelper } from './../../../sharedTools/LazyLoadedChildHelper';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { TCMWOValidateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tCMWOValidateRequestDTO.model';
import { TCMWOPatchRelationsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tCMWOPatchRelationsRequestDTO.model';

type currentMetaType = {
    intent?: string;
    childWorkOrder?: any;
}
@Component({
    selector: 'tcm-work-order-relation',
    templateUrl: './tcmWorkOrderRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        TipWorkOrderFindFormComponent,
        RouterModule,
        FormsModule,
        TipDownloadFileComponent
    ],    
})
export class TcmWorkOrderRelationComponent extends TcmWorkOrderRelationCommonController implements OnInit, OnDestroy {
    isCreatingNew: boolean;
    isScreenReadOnly: boolean;
    @ViewChild(GridComponent) tcmWorkOrderRelationListComponent: GridComponent;
    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;

    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        this.workOrderFindForm.componentSetter(element);
    }

    constructor(public domain: TcmWorkOrderRelationDomain,
        public tipSharedService: TipSharedService,
        public tcmWorkOrderRelationService: TcmWorkOrderRelationService) {
        super("tcmWorkOrderRelation", domain, tipSharedService, tcmWorkOrderRelationService);
    }

    ngOnInit(): void {
        super.onInit();
        this.isScreenReadOnly = this.userData.menuAccessMap.TCMfrmWorkOrderRelation998.accessType == 'E' ? false : true;
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    // Grid Row Control (Navigation, Add, Delete)
    prevRecord() {
        if (this.domain.currentTcmWorkOrderGridResults && this.domain.currentTcmWorkOrderGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentTcmWorkOrderGridResults[this.domain.currentRecordIndex]);
        }
        this.domain.setBrowseModeButtonState();
    }

    nextRecord() {
        if (this.domain.currentTcmWorkOrderGridResults && this.domain.currentTcmWorkOrderGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentTcmWorkOrderGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentTcmWorkOrderGridResults[this.domain.currentRecordIndex]);
        }
        this.domain.setBrowseModeButtonState();
    }

    firstRecord() {
        if (this.domain.currentTcmWorkOrderGridResults && this.domain.currentTcmWorkOrderGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentTcmWorkOrderGridResults[this.domain.currentRecordIndex]);
        }
        this.domain.setBrowseModeButtonState();
    }

    lastRecord() {
        if (this.domain.currentTcmWorkOrderGridResults && this.domain.currentTcmWorkOrderGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentTcmWorkOrderGridResults.length - 1;
            this.setRecord(this.domain.currentTcmWorkOrderGridResults[this.domain.currentRecordIndex]);
        }
        this.domain.setBrowseModeButtonState();
    }

    setRecord(record: TCMWORelationDTO) {
        this.domain.currentSelectedRecord = record;
        this.updateInputField();
        this.domain.dispatchEvent("TCM_WORK_ORDER_RECORD_CHANGED");
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    deleteSelectedRecord() {
        this.removeFromGrid();
    }

    removeFromGrid() {
        let that = this;
        this.domain.currentTcmWorkOrderGridResults.splice(this.domain.currentRecordIndex, 1);
        let itemIsUnchanged = true;
        // also, filter currentBuffer incase the deleted row is a newly created record
        this.domain.currentBuffer = this.domain.currentBuffer.filter((item) => {
            if (item.parentWorkOrder === that.domain.currentSelectedRecord.parentWorkOrder &&
                item.childWorkOrder === that.domain.currentSelectedRecord.childWorkOrder) {
                if (item.meta.intent === 'C') {
                    itemIsUnchanged = false;
                    return false;
                }
            }
            return true;
        });
        // and update buffer incase the deleted record is a record that was updated
        this.domain.currentBuffer = this.domain.currentBuffer.map((item) => {
            if (item.parentWorkOrder === that.domain.currentSelectedRecord.parentWorkOrder &&
                item.childWorkOrder === that.domain.currentSelectedRecord.childWorkOrder) {
                if (item.meta.intent === 'U') {
                    let originalChild = item.meta.childWorkOrder;
                    item.meta = {
                        "intent":         'D',
                        "childWorkOrder": originalChild
                    };
                    itemIsUnchanged = false;
                }
            }
            return item;
        });
        this.domain.originalGridData = this.domain.originalGridData.filter(function(item) {
            if (item.parentWorkOrder === that.domain.currentSelectedRecord.parentWorkOrder &&
                item.childWorkOrder === that.domain.currentSelectedRecord.childWorkOrder) {
                if (itemIsUnchanged) {
                    // This record is unchanged. So, remove it from originalGridData and add meta to buffer
                    that.domain.currentBuffer.push({
                        ...that.domain.currentSelectedRecord,
                        "meta": {
                            "intent": 'D'
                        }
                    });
                }
                return false;
            }
            return true;
        });

        if (this.domain.currentTcmWorkOrderGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentTcmWorkOrderGridResults.length) {
            this.domain.currentRecordIndex--;
        }
        this.domain.canSubmit = true;
        this.setRecord(this.domain.currentTcmWorkOrderGridResults[this.domain.currentRecordIndex]);
    }

    // Cancel editing and restore data state before entering in edit mode
    cancelChange() {
        let datagrid = this.tcmWorkOrderRelationListComponent.getGridInstance();
        if (this.domain.mode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_EDIT) {
            datagrid.cancelEditData();
            this.updateInputField();
        }

        if (this.domain.mode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW) {
            this.updateInputField();
        }

        this.domain.mode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE;
        this.isCreatingNew = false;
        this.domain.setBrowseModeButtonState();
    }

    // Save the edited changes
    acceptChange() {
        let that = this;
        this.domain.mode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW;
        if (this.domain.mode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_EDIT) {
            // save EDITED data
            let parent = this.domain.currentInputField.parentWorkOrder;
            let changedChild = this.domain.currentInputField.childWorkOrder;
            let params: TCMWOValidateRequestDTO = {
                "parent":       parent,
                "child":        changedChild,
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit,
            };
            this.tcmWorkOrderRelationService.validateTcmWorkOrderRelationData(params).subscribe(data => {
                if (data.message === null) {
                    this.domain.canSubmit = true;
                    // valid update. only uncommited change can be cancelled
                    let oldChildWorkOrder = that.domain.currentSelectedRecord.childWorkOrder;
                    let currentMeta: currentMetaType = {
                        "intent":         'U',
                        "childWorkOrder": oldChildWorkOrder
                    };
                    let updateIndex = null;

                    data.tcmWoRelation.dateScheduled = dateToFrmtDateDetailed(data.tcmWoRelation.dateScheduled);
                    data.tcmWoRelation.dateReleased = dateToFrmtDateDetailed(data.tcmWoRelation.dateReleased);
                    data.tcmWoRelation.revisedAt = dateToFrmtDateDetailed(data.tcmWoRelation.revisedAt);

                    let updatedRecord = lodash.cloneDeep(data.tcmWoRelation);

                    for (let prop in updatedRecord) {
                        that.domain.currentSelectedRecord[prop] = updatedRecord[prop];
                    }

                    for (let i = 0; i < that.domain.currentBuffer.length; i++) {
                        let item = that.domain.currentBuffer[i];
                        if (item.meta.intent === 'U' && item.childWorkOrder === oldChildWorkOrder) {
                            // This record was previously updated.
                            currentMeta = {
                                "intent":         'U',
                                "childWorkOrder": item.meta.childWorkOrder
                            };
                            updateIndex = i;
                            break;
                        } else if (item.meta.intent === 'C' && item.childWorkOrder === oldChildWorkOrder) {
                            // Updating a record that was created now.
                            currentMeta = {
                                "intent": 'C'
                            };
                            updateIndex = i;
                            break;
                        }
                    }

                    if (updateIndex != null) {
                        that.domain.currentBuffer[updateIndex] = {
                            ...updatedRecord,
                            "meta": currentMeta
                        };
                    } else {
                        let updateObject = {
                            ...updatedRecord,
                            "meta": {
                                "intent":         'U',
                                "childWorkOrder": oldChildWorkOrder
                            }
                        };
                        that.domain.currentBuffer.push(updateObject);
                    }
                    that.domain.mode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE;

                    that.domain.setBrowseModeButtonState();
                    this.domain.dispatchEvent("TCM_WORK_ORDER_RECORD_CHANGED");
                } else {
                    let warningMessage = data.message;
                    that.tipSharedService.messageDialogBoxService.show(warningMessage, that.enums.MESSAGE_DIALOG_BOX.OK);

                    that.domain.currentInputField.childWorkOrder = lodash.cloneDeep(that.domain.currentSelectedRecord.childWorkOrder);
                    $("#tcmWorkOrderChildInput").focus();
                }
            });
        } else if (this.domain.mode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW) {
            // save NEWLY INSERTED data. validate new input. reload grid
            let parent = that.domain.currentInputField.parentWorkOrder;
            let child = that.domain.currentInputField.childWorkOrder;
            let params: TCMWOValidateRequestDTO = {
                "parent":       parent,
                "child":        child,
                "rStatus":      'A',
                "businessUnit": this.userData.businessUnit,
            };
            this.tcmWorkOrderRelationService.validateTcmWorkOrderRelationData(params).subscribe(data => {
                if (data.message === null) {
                    // save to domain buffer. get other datas from DS and push the other datas into the buffer
                    this.domain.canSubmit = true;

                    data.tcmWoRelation.dateScheduled = dateToFrmtDateDetailed(data.tcmWoRelation.dateScheduled);
                    data.tcmWoRelation.dateReleased = dateToFrmtDateDetailed(data.tcmWoRelation.dateReleased);
                    data.tcmWoRelation.revisedAt = dateToFrmtDateDetailed(data.tcmWoRelation.revisedAt);

                    let createObject = {
                        ...data.tcmWoRelation,
                        "meta": {
                            "intent": 'C'
                        }
                    };

                    that.domain.currentBuffer.push(createObject);
                    this.domain.dispatchEvent("NEW_QUERY");
                    that.domain.mode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE;
                    that.isCreatingNew = false;
                    that.domain.setBrowseModeButtonState();
                    that.domain.currentInputField.childWorkOrder = "";
                    $('#tcmWorkOrderParentInput').focus();
                } else {
                    let warningMessage = data.message;
                    that.tipSharedService.messageDialogBoxService.show(warningMessage, that.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(response => {
                            if (response == that.enums.MESSAGE_DIALOG_BOX.OK) {
                                if (warningMessage === "PLEASE_ENTER_A_VALID_WORK_ORDER_NUMBER") {
                                    $("#tcmWorkOrderParentInput").focus();
                                } else if (warningMessage === "PLEASE_ENTER_A_VALID_WORK_ORDER_NUMBER" ||
                                           warningMessage === "THE_TARGET_COMBINATION_ALREADY_EXISTS") {
                                    $("#tcmWorkOrderChildInput").focus();
                                } else if (warningMessage.startsWith("The Child Work Order entered is already associated to a Parent Work Order")) {
                                    $("#tcmWorkOrderChildInput").focus();
                                }
                            }
                        });
                }
                this.domain.mode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE;
            });
        }
    }

    // clicked on SUBMIT button
    submitData() {
        let that = this;
        let params: TCMWOPatchRelationsRequestDTO = {
            "businessUnit":   this.userData.businessUnit,
            "tcmWoPatchList": this.domain.currentBuffer,
        };
        let workOrder = this.domain.currentBuffer && this.domain.currentBuffer.length ? this.domain.currentBuffer[0].parentWorkOrder : '';
        this.tcmWorkOrderRelationService.patchTcmWorkOrderRelationList(params).subscribe(data => {
            if (data.message === null) {
                that.domain.currentBuffer = [];
                this.domain.canSubmit = false;
                // print label
                that.printSheet(workOrder);
                this.cancelAllChanges();
            } else {
                let warningMessage = data.message;
                that.tipSharedService.messageDialogBoxService.show(warningMessage, that.enums.MESSAGE_DIALOG_BOX.OK)
                    .then(response => {
                        if (response === that.enums.MESSAGE_DIALOG_BOX.OK) {
                            that.domain.currentBuffer = [];
                            this.domain.currentSelectedRecord = {};
                            that.queryData();
                        }
                    });
            }
        });
    }

    // clicked on CANCEL button
    cancelAllChanges() {
        this.domain.mode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE;
        this.isCreatingNew = false;
        this.domain.setBrowseModeButtonState();
        this.domain.currentBuffer = [];
        this.domain.canSubmit = false;
        this.domain.currentInputField.parentWorkOrder = '';
        this.domain.currentInputField.childWorkOrder = '';
        this.domain.currentSelectedRecord = {};
        this.queryData();
    }

    cancelButtonDisabled() {
        return !(!!this.domain.originalGridData && this.domain.originalGridData.length > 0);
    }

    // add a new record
    newRecord() {
        this.domain.setNewModeButtonState();
        this.domain.mode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW;
        this.isCreatingNew = true;
        this.domain.currentInputField.parentWorkOrder = "";
        this.domain.currentInputField.childWorkOrder = "";
    }

    openWorkOrderFindForm(target: string) {
        this.workOrderFindForm.loadComponent()
        .then(component => {
            component.showFindForm(false, false, target);
        });
    }

    queryData() {
        this.domain.dispatchEvent("NEW_QUERY");
    }

    selectParentWorkOrderFind(data: WorkOrderFindFormEvent) {
        this.domain.currentInputField.parentWorkOrder = data.workOrder;
    }
    selectChildWorkOrderFind(data) {
        this.domain.currentInputField.childWorkOrder = data.workOrder;

        if (this.domain.mode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE && this.domain.currentSelectedRecord) {
            this.domain.mode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_EDIT;
            this.domain.setEditModeButtonState();
        }
    }

    handleKeypressOnParentWorkOrder(keypressEvent) {
        if (this.domain.mode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_NEW || this.domain.mode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_EDIT) {
            return;
        }
        if (keypressEvent.keyCode == 13 || keypressEvent.keyCode == 9) {
            keypressEvent.preventDefault();
            this.queryData();
        }
    }

    // when childWorkOrder input box is changed
    childWorkOrderChanged() {
        if (this.domain.mode == this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_BROWSE && !this.objectIsEmpty(this.domain.currentSelectedRecord)) {
            this.domain.mode = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FROM_MODE_EDIT;
            this.domain.setEditModeButtonState();
        }
    }

    printSheet(workOrder?: string) {
        if (!workOrder && !this.domain.currentInputField.parentWorkOrder) {
            return;
        }
        let params = {
            "parentWorkOrder": workOrder ? workOrder : this.domain.currentInputField.parentWorkOrder,
            "rStatus":         "A"
        };
        return this.tipDownloadFileComponent
                   .downloadFileFromServer({method: 'PUT', name: 'label/printWorkOrderRelationsLabel', fields: params});
    }
}
