// LINT_TAG 81300D5782985BBD5C20514D93502E604078BC4B833E3B409D7137B9FD4046CE
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { getGridInstance } from '../../grid/grid.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';

// import * as jsPDF from 'jspdf';
//import 'jspdf-autotable';

class TcmWorkOrderRelationController extends ComponentController {
    constructor(name, dataService, tcmWorkOrderRelationDomain, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.Scope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.domain = tcmWorkOrderRelationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
        this.domain.mode = this.enums.FROM_MODE_BROWSE;
        this.timeout = $timeout;
        this.labelData = {};
        this.isScreenReadOnly = this.userData.menuAccessMap['TCMfrmWorkOrderRelation998'].accessType === "E" ? false : true;

        this.isCreatingNew = false;

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;

        self.tcmWorkOrderGridContainer = this.enums.WORK_ORDER_RELATION_GRID_CONTAINER;
        self.tcmWorkOrderGridListGenericName = this.enums.WORK_ORDER_RELATION_GRID_GENERIC_NAME;
        self.tcmWorkOrderGridCanEdit = false;

        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info('TcmWorkOrder tip:logout');
            this.removeOrAddListeners(false);
            let doLogout = this.cleanup('tip:logout');
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.activate();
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

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.updateInputField();
        this.Scope.$broadcast('TCM_WORK_ORDER_RECORD_CHANGED');
    }

    updateInputField() {
        let tempChildWorkOrder = angular.copy(this.domain.currentInputField.childWorkOrder);
        this.domain.currentInputField = angular.copy(this.domain.currentSelectedRecord || {});
        this.domain.currentInputField.childWorkOrder = tempChildWorkOrder;
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_RECORD;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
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
        this.domain.currentBuffer = this.domain.currentBuffer.filter(function(item) {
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
        this.domain.currentBuffer = this.domain.currentBuffer.map(function(item) {
            if (item.parentWorkOrder === that.domain.currentSelectedRecord.parentWorkOrder &&
                item.childWorkOrder === that.domain.currentSelectedRecord.childWorkOrder) {
                if (item.meta.intent === 'U') {
                    // item.childWorkOrder = item.meta.childWorkOrder;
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
        let datagrid = getGridInstance(this.tcmWorkOrderGridContainer);
        if (this.domain.mode == this.enums.FROM_MODE_EDIT) {
            datagrid.cancelEditData();
            this.updateInputField();
        }

        if (this.domain.mode == this.enums.FROM_MODE_NEW) {
            this.updateInputField();
        }

        this.domain.mode = this.enums.FROM_MODE_BROWSE;
        this.isCreatingNew = false;
        this.domain.setBrowseModeButtonState();
    }

    // Save the edited changes
    acceptChange() {
        let datagrid = getGridInstance(this.tcmWorkOrderGridContainer);
        let that = this;
        this.domain.mode = this.enums.FROM_MODE_NEW;
        if (this.domain.mode == this.enums.FROM_MODE_EDIT) {
            // save EDITED data
            let parent = this.domain.currentInputField.parentWorkOrder;
            let changedChild = this.domain.currentInputField.childWorkOrder;
            let params = {
                "parent":       parent,
                "child":        changedChild,
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit,
            };
            this.dataService.validateTcmWorkOrderRelationData(params).then(result => {
                let data = result.data;
                if (data.message === null) {
                    this.domain.canSubmit = true;
                    // valid update. only uncommited change can be cancelled
                    let oldChildWorkOrder = that.domain.currentSelectedRecord.childWorkOrder;
                    let currentMeta = {
                        "intent":         'U',
                        "childWorkOrder": oldChildWorkOrder
                    };
                    let updateIndex = null;

                    data.tcmWoRelation.dateScheduled = this.dateToFrmtDateDetailed(data.tcmWoRelation.dateScheduled);
                    data.tcmWoRelation.dateReleased = this.dateToFrmtDateDetailed(data.tcmWoRelation.dateReleased);
                    data.tcmWoRelation.revisedAt = this.dateToFrmtDateDetailed(data.tcmWoRelation.revisedAt);

                    let updatedRecord = angular.copy(data.tcmWoRelation);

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
                    that.domain.mode = that.enums.FROM_MODE_BROWSE;

                    that.domain.setBrowseModeButtonState();
                    that.Scope.$broadcast("TCM_WORK_ORDER_RECORD_CHANGED");
                } else {
                    let warningMessage = data.message;
                    that.messageDialogBoxService.show(warningMessage, that.enums.MESSAGE_DIALOG_BOX.OK);

                    that.domain.currentInputField.childWorkOrder = angular.copy(that.domain.currentSelectedRecord.childWorkOrder);
                    $("#tcmWorkOrderChildInput").focus();
                }
            });
        } else if (this.domain.mode == this.enums.FROM_MODE_NEW) {
            // save NEWLY INSERTED data. validate new input. reload grid
            let parent = that.domain.currentInputField.parentWorkOrder;
            let child = that.domain.currentInputField.childWorkOrder;
            let params = {
                "parent":       parent,
                "child":        child,
                "rStatus":      'A',
                "businessUnit": this.userData.businessUnit,
            };
            this.dataService.validateTcmWorkOrderRelationData(params).then(result => {
                let data = result.data;
                if (data.message === null) {
                    // save to domain buffer. get other datas from DS and push the other datas into the buffer
                    this.domain.canSubmit = true;

                    data.tcmWoRelation.dateScheduled = this.dateToFrmtDateDetailed(data.tcmWoRelation.dateScheduled);
                    data.tcmWoRelation.dateReleased = this.dateToFrmtDateDetailed(data.tcmWoRelation.dateReleased);
                    data.tcmWoRelation.revisedAt = this.dateToFrmtDateDetailed(data.tcmWoRelation.revisedAt);

                    let createObject = {
                        ...data.tcmWoRelation,
                        "meta": {
                            "intent": 'C'
                        }
                    };

                    that.domain.currentBuffer.push(createObject);
                    that.Scope.$broadcast('NEW_QUERY');
                    that.domain.mode = that.enums.FROM_MODE_BROWSE;
                    that.isCreatingNew = false;
                    that.domain.setBrowseModeButtonState();
                    that.domain.currentInputField.childWorkOrder = "";
                    angular.element('#tcmWorkOrderParentInput').focus();
                } else {
                    let warningMessage = data.message;
                    that.messageDialogBoxService.show(warningMessage, that.enums.MESSAGE_DIALOG_BOX.OK)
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
                this.domain.mode = this.enums.FROM_MODE_BROWSE;
            });
        }
    }

    // clicked on SUBMIT button
    submitData() {
        let that = this;
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "tcmWoPatchList": this.domain.currentBuffer,
        };
        let workOrder = this.domain.currentBuffer && this.domain.currentBuffer.length ? this.domain.currentBuffer[0].parentWorkOrder : '';
        this.dataService.patchTcmWorkOrderRelationList(params).then(result => {
            let data = result.data;
            if (data.message === null) {
                that.domain.currentBuffer = [];
                this.domain.canSubmit = false;
                // print label
                that.printSheet(workOrder);
                this.cancelAllChanges();
            } else {
                let warningMessage = data.message;
                that.messageDialogBoxService.show(warningMessage, that.enums.MESSAGE_DIALOG_BOX.OK)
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
        this.domain.mode = this.enums.FROM_MODE_BROWSE;
        this.isCreatingNew = false;
        this.domain.setBrowseModeButtonState();
        this.domain.currentBuffer = [];
        this.domain.canSubmit = false;
        this.domain.currentInputField.parentWorkOrder = '';
        this.domain.currentInputField.childWorkOrder = '';
        this.queryData();
    }

    cancelButtonDisabled() {
        return !(!!this.domain.originalGridData && this.domain.originalGridData.length > 0);
    }

    // add a new record
    newRecord() {
        this.domain.setNewModeButtonState();
        this.domain.mode = this.enums.FROM_MODE_NEW;
        this.isCreatingNew = true;
        this.domain.currentInputField.parentWorkOrder = "";
        this.domain.currentInputField.childWorkOrder = "";
        // To-Do: Clear datagrid without making new query
        // this.queryData();
    }

    parentWorkOrderFindForm() {
        openWorkOrderFindForm(this, 'parent');
    }

    childWorkOrderFindForm() {
        openWorkOrderFindForm(this, 'child');
    }

    queryData() {
        this.Scope.$broadcast('NEW_QUERY');
    }

    selectParentWorkOrderFind(data) {
        this.domain.currentInputField.parentWorkOrder = data.workOrder;
    }
    selectChildWorkOrderFind(data) {
        this.domain.currentInputField.childWorkOrder = data.workOrder;

        if (this.domain.mode == this.enums.FROM_MODE_BROWSE && this.domain.currentSelectedRecord) {
            this.domain.mode = this.enums.FROM_MODE_EDIT;
            this.domain.setEditModeButtonState();
        }
    }

    handleKeypressOnParentWorkOrder(keypressEvent) {
        if (this.domain.mode == this.enums.FROM_MODE_NEW || this.domain.mode == this.enums.FROM_MODE_EDIT) {
            return;
        }
        if (keypressEvent.keyCode == 13 || keypressEvent.keyCode == 9) {
            keypressEvent.preventDefault();
            this.queryData();
        }
    }

    // when childWorkOrder input box is changed
    childWorkOrderChanged() {
        if (this.domain.mode == this.enums.FROM_MODE_BROWSE && !this.objectIsEmpty(this.domain.currentSelectedRecord)) {
            this.domain.mode = this.enums.FROM_MODE_EDIT;
            this.domain.setEditModeButtonState();
        }
    }

    printSheet(workOrder) {
        if (!workOrder && !this.domain.currentInputField.parentWorkOrder) return;
        let params = {
            "parentWorkOrder": workOrder ? workOrder : this.domain.currentInputField.parentWorkOrder,
            "rStatus":         "A"
        };
        let that = this;
        this.dataService.getWOYellowSheetMaterialInfo(params)
            .then(result => {
                let data = result.data;
                if (data.message === null) {
                    that.labelData = data.data;
                    let formattedDate = new Date(that.labelData.utc);
                    formattedDate = formattedDate.toLocaleDateString('en-US');
                    that.labelData.printDate = formattedDate;
                    if (that.labelData['earliestNonCuredAt']) {
                        that.labelData['earliestNonCuredAt'] = new Date(that.labelData['earliestNonCuredAt']).toLocaleString("en-US", { "hour12": false });
                    }
                    that.labelData.children = that.labelData.children.map((item) => {
                        if (item['shelfExpiresAt']) {
                            item['shelfExpiresAt'] = new Date(item['shelfExpiresAt']).toLocaleString("en-US", { "hour12": false });
                        }
                        if (item['roomExpiresAt']) {
                            item['roomExpiresAt'] = new Date(item['roomExpiresAt']).toLocaleString("en-US", { "hour12": false });
                        }
                        return item;
                    });

                    let labelElement = angular.element('#wo-allocation-label')[0];
                    let opt = {
                        "margin":      0,
                        "filename":    that.labelData.workOrder + '.pdf',
                        "image":       { "type": 'jpeg', "quality": 1.0 },
                        "html2canvas": { "scale": 2 },
                        "jsPDF":       { "unit": 'in', "format": [ 8.0, 11.0 ], "orientation": 'portrait' }
                    };

                    // Build PDF and output to new window
                    that.timeout(() => {
                        html2pdf().set(opt).from(labelElement).toPdf()
                            .get('pdf').then(function (pdf) {
                                pdf.autoPrint();
                                window.open(pdf.output('bloburl'), '_blank');

                                that.labelData = {};
                            });
                    });
                }
            });
    }
}

export default TcmWorkOrderRelationController;
