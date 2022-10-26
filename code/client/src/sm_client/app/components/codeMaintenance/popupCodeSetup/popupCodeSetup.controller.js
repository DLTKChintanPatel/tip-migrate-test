// LINT_TAG 9792837AE1BA69BAB8AF861CF920F28854AD7E35827BED498BB1C691437125EF
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import TreeListController, { getTreeListInstance } from "../../treeList/treeList.controller";

class PopupCodeSetupController extends CodeMaintenanceController {
    constructor(popupcodesetupservice, dataService, $state, popupcodesetupdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super('popupcodesetup', dataService, popupcodesetupdomain, $state, $stateParams, $q, $scope);
        this.popupcodesetupservice = popupcodesetupservice;
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain = popupcodesetupdomain;
        this.dataService = dataService;
        this.Scope = $scope.vm;
        this.popupCodeSetupGridContainer = 'popupCodeSetupGridContainer';
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        this.activate();

        this.validateUnAuthorizedAccess("MDfrmGDllCodesMaint953", "NOT_AUTHORIZED");
        this.screenIsViewOnly = this.userData.menuAccessMap.MDfrmGDllCodesMaint953.accessType != 'E';
    }

    activate() {
        this.popupCodeSetupGridConfig = this.getPopupCodeSetupGridConfig();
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
        this.loadPopupCodeSetupData();
    }

    getPopupCodeSetupGridConfig() {
        let treeListConfig = new TreeListController().getGridDefaultConfig();
        treeListConfig.keyExpr = 'gdllCodesPk';
        treeListConfig.columns = this.getPopupCodeSetupGridColumns(this.vari[0]);
        treeListConfig.parentIdExpr = 'parentPk';
        treeListConfig.columnAutoWidth = true;
        treeListConfig.expandedExpr = 'isExpanded';
        treeListConfig.focusedRowEnabled = true,
        treeListConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        let superOnContentReady = treeListConfig.onContentReady;
        treeListConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && this.newPopupCode == false) {
                e.component.selectRowsByIndexes(0);
                this.selectedPopupCodeIndex = 0;
                //this.selectedPopupCode = this.popupCodeSetupGridData[this.selectedPopupCodeIndex];
                this.selectedPopupCode = e.component.getSelectedRowsData()[0];
                if (this.selectedPopupCode && this.selectedPopupCode.gdllCodesPk) {
                    e.component.option("focusedRowKey", this.selectedPopupCode.gdllCodesPk);
                }
            }
        };
        treeListConfig.onSelectionChanged = (e) => {
            if (!this.popupCodeSetupDataEdited) {
                this.selectedPopupCode = e.selectedRowsData;
                this.selectedPopupCodeIndex = this.popupCodeSetupGridData.indexOf(e.selectedRowsData[0]);
            } else {
                e.component.selectRowsByIndexes( this.selectedPopupCodeIndex );
            }
            if (this.selectedPopupCode.length > 0  && !this.newPopupCode) {
                this.enableDelete = true;
            }
        };
        treeListConfig.onCellClick = (e) => {
            if (this.popupCodeSetupDataEdited) {
                e.cancel = true;
            } else {
                e.component.selectRowsByIndexes(e.rowIndex);
                this.selectedPopupCodeCopy = angular.copy(this.selectedPopupCode);
            }
            if (this.screenIsViewOnly ) {
                this.enableDelete = false;
                e.component.columnOption("codeId", "allowEditing", false);
                e.component.columnOption("codeDesc", "allowEditing", false);
                e.component.columnOption("loginId", "allowEditing", false);
            } else {
                this.enableDelete = true;
                e.component.columnOption("codeId", "allowEditing", e.key == 'new');
                e.component.columnOption("codeDesc", "allowEditing", true);
                e.component.columnOption("loginId", "allowEditing", this.currentSelectedPopupName.formDesc == "NC Predisposition Popup (13)" &&  this.currentSelectedPopupCode.codeName == "Department Responsible");
            }
        };
        treeListConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            var index = this.popupCodeSetupGridData.indexOf(e.data);
            if (this.popupCodeSetupDataEdited == true && index != this.selectedPopupCodeIndex) {
                e.cancel = true;
            }
            //this.popupCodeSetupDataEdited = true;
        };
        treeListConfig.onFocusedRowChanged = (e) => {
            if (this.popupCodeSetupDataEdited) {
                e.cancel = true;
                e.component.option("focusedRowKey", this.selectedPopupCode.gdllCodesPk);
            }
        };
        treeListConfig.onEditorPreparing = (e) => {
            let self = this;
            $log.info('onEditorPreparing', e);

            if (e.dataField == "codeId") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.codeId = args.value ? args.value : "";
                    self.popupCodeSetupDataEdited = true;
                };
                e.editorOptions.maxLength = this.currentSelectedPopupCode.codeLength;
            } else if (e.dataField == "codeDesc") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.codeDesc = args.value ? args.value : "";
                    self.popupCodeSetupDataEdited = true;
                };
                e.editorOptions.maxLength = this.currentSelectedPopupCode.descLength;
            } else if (e.dataField == "loginId") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    e.row.data.loginid = args.value ? args.value : "";
                    self.popupCodeSetupDataEdited = true;
                };
                e.editorOptions.maxLength = 8;
            }
        };
        return treeListConfig;
    }

    getPopupCodeSetupGridColumns(lang) {
        let columns = [
            {
                "alignment":    'left',
                "dataField":    'codeId',
                "caption":      lang.POPUP_CODE,
                "allowEditing": false,
                "isExpanded":   true
            },
            {
                "alignment":    'center',
                "dataField":    'codeDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": !this.screenIsViewOnly
            },
            {
                "alignment":    'center',
                "dataField":    'default',
                "caption":      lang.DEFAULT,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'loginId',
                "caption":      lang.LOGIN_ID,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false
            },
            // {
            //     "alignment":    'center',
            //     "dataField":    'gdllCodesPk',
            //     "caption":      "CODE",
            //     "allowEditing": false
            // }
        ];
        return columns;
    }

    loadPopupCodeSetupData() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getPopupCodeSetupData(params)
            .then(data => {
                $log.info('popupCodeSetupData: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gDllCodeTypesData = data.data.gDllCodeTypes;
                    this.gDllCodesData = data.data.gDllCodes;
                    this.gDllFormsData = data.data.gDllForms;
                    this.popupCodeSetupDataEdited = false;
                    this.populateListOfPopupForms();
                }
            });
    }

    updatePopupName() {
        this.currentSelectedPopupCode = {};
        this.selectedPopupCode = {};
        this.popupCodeSetupGridData = [];
        this.enableAdd = false;
        this.enableDelete = false;
        this.populateListOfPopupCodes();
    }

    updatePopupCode() {
        this.selectedPopupCode = {};
        this.enableAdd = true;
        this.populatePopupCodeSetupGridData();
    }

    populateListOfPopupForms() {
        this.listOfPopupForms = [];
        let filteredPopupFormData = this.gDllFormsData.filter(popupForms => popupForms.dllFormSn == 78 || popupForms.dllFormSn == 81);
        filteredPopupFormData.forEach(item => {
            this.listOfPopupForms.push(item);
        });
        this.listOfPopupForms.sort((a, b) => (a.formDesc > b.formDesc) ? 1 : -1);
    }

    populateListOfPopupCodes() {
        this.listOfPopupCodes = [];
        let filteredCodeTypesData = this.gDllCodeTypesData.filter(popupCodes => popupCodes.dllFormSn == this.currentSelectedPopupName.dllFormSn);
        filteredCodeTypesData.forEach(item => {
            this.listOfPopupCodes.push(item);
        });
        this.listOfPopupForms.sort((a, b) => (a.codeName > b.codeName) ? 1 : -1);
    }

    populatePopupCodeSetupGridData() {
        this.popupCodeSetupGridData = [];
        let recordStatus = this.displayActiveRecords == "T" ? "A" : "I";
        let filteredCodeData = this.gDllCodesData.filter(codeData => codeData.codetypeSn == this.currentSelectedPopupCode.codeTypeSn && codeData.rstatus == recordStatus);
        filteredCodeData.forEach(item => {
            this.popupCodeSetupGridData.push(item);
        });
    }

    addPopupCode() {
        let parentPk = 0;
        let message = this.vari[0].CA_6M_ADD_CODE_PROMPT;
        if (this.currentSelectedPopupName.allowNestedCodes == "T" && this.popupCodeSetupGridData.length > 0) {
            let codeDesc = null;
            let popUpRecordPk = null;
            if (Array.isArray(this.selectedPopupCode) && this.selectedPopupCode.length > 0 )  {
                codeDesc = this.selectedPopupCode[0].codeDesc;
                popUpRecordPk = this.selectedPopupCode[0].gdllCodesPk;
            } else {
                codeDesc = this.selectedPopupCode.codeDesc;
                popUpRecordPk = this.selectedPopupCode.gdllCodesPk;
            }
            message = message.replace('%1%', codeDesc);
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    parentPk = popUpRecordPk;
                }
                this.addPopupCodeRecord(parentPk);
            });
        } else {
            this.addPopupCodeRecord(parentPk);
        }
    }

    addPopupCodeRecord(parentPk) {
        this.popupCodeSetupDataEdited = true;
        this.newPopupCode = true;
        let params = {
            "gdllCodesPk":  "new",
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
        let treeList = getTreeListInstance(this.popupCodeSetupGridContainer);
        //let treeRowIndex;
        if (parentPk > 0) {
            this.parentIndex = this.selectedPopupCodeIndex;
            //treeRowIndex = treeList.getRowIndexByKey(this.selectedPopupCode[0].gdllCodesPk);
            //treeList.expandRow(treeRowIndex);
        }
        //treeList.refresh();
        //treeList.repaint();
        this.selectedPopupCodeIndex = this.popupCodeSetupGridData.indexOf(params);
        this.selectedPopupCode = this.popupCodeSetupGridData[this.selectedPopupCodeIndex];
        //if (parentPk > 0) {
        //    treeList.expandRow(treeRowIndex);
        //}
        //treeRowIndex = treeList.getRowIndexByKey(this.selectedPopupCode.gdllCodesPk);
        let paramList = [];
        paramList.push(params);
        setTimeout(() => {
            //treeList.selectRowsByIndexes(this.selectedPopupCodeIndex);
            //treeList.navigateToRow(this.selectedPopupCodeIndex);
            treeList.option("focusedRowKey", "new");
            treeList.selectRows(paramList);
        }, 500);
    }

    rowCancelChanges() {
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
                let treeList = getTreeListInstance(this.popupCodeSetupGridContainer);
                treeList.selectRows(this.selectedPopupCode, false);
                treeList.option("focusedRowKey", this.selectedPopupCode.gdllCodesPk);
                treeList.refresh();
            }
        } else {
            this.selectedPopupCode = this.selectedPopupCodeCopy;
            this.popupCodeSetupGridData[this.selectedPopupCodeIndex] = this.selectedPopupCodeCopy[0];
        }

        this.popupCodeSetupDataEdited = false;
        this.newPopupCode = false;
        this.enableDelete = this.popupCodeSetupGridData.length > 0;
        this.parentIndex = 0;
    }

    deletePopupCode() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deletePopupCodeRecord();
                }
            });
    }

    reactivateSelectedRecord() {
        let popupCodeData;
        if (this.selectedPopupCode.length > 0) {
            popupCodeData = this.selectedPopupCode[0];
        } else {
            popupCodeData = this.selectedPopupCode;
        }
        let params = {
            "gDllCodeRecord":   popupCodeData,
            "isDeleting":       false,
            "isNewRecord":      false,
            "isReactivation":   true,
            "allowNestedCodes": this.currentSelectedPopupName.allowNestedCodes
        };
        this.savePopupData(params);
    }

    deletePopupCodeRecord() {
        let popupCodeData;
        if (this.selectedPopupCode.length > 0) {
            popupCodeData = this.selectedPopupCode[0];
        } else {
            popupCodeData = this.selectedPopupCode;
        }
        let params = {
            "gDllCodeRecord":   popupCodeData,
            "isDeleting":       true,
            "isNewRecord":      false,
            "isReactivation":   false,
            "allowNestedCodes": this.currentSelectedPopupName.allowNestedCodes
        };
        this.savePopupData(params);
    }

    savePopupCode() {
        let popupCodeData;
        if (this.selectedPopupCode.length > 0) {
            popupCodeData = this.selectedPopupCode[0];
        } else {
            popupCodeData = this.selectedPopupCode;
        }
        if (popupCodeData.codeId == "") {
            this.messageDialogBoxService.show(this.vari[0].ENTER_A_CODE, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            let params = {
                "gDllCodeRecord":   popupCodeData,
                "isDeleting":       false,
                "isNewRecord":      this.newPopupCode,
                "isReactivation":   false,
                "allowNestedCodes": this.currentSelectedPopupName.allowNestedCodes
            };
            if (this.newPopupCode) {
                params.gDllCodeRecord.gdllCodesPk = null;
            }
            this.savePopupData(params);
        }
    }

    savePopupData(params) {
        this.dataService.savePopupCodeSetupData(params).then(data => {
            if (data.data.message) {
                let warningMessage = data.data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.popupCodeSetupDataEdited = false;
                this.newPopupCode = false;
                this.parentIndex = 0;
                this.gDllCodesData = data.data.gDllCodes;
                this.populatePopupCodeSetupGridData();
                //let treeList = getTreeListInstance(this.popupCodeSetupGridContainer);
                //treeList.selectRowsByIndexes(this.selectedPopupCodeIndex);
                this.selectedPopupCode = this.popupCodeSetupGridData[this.selectedPopupCodeIndex];
            }
        });
    }
}
export default PopupCodeSetupController;