// LINT_TAG 5AC8A7F5F848EC17AEDE4ACFF1A907FDF33F463742CCE37789A6F71A96273442
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openNotificationTemplateFindForm } from '../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';
import Enums from "../enums";
import moment from 'moment';
let enums = new Enums();
var parentScope = {};
var cfc;

class ConditionFormatController extends ComponentController {
    constructor($stateParams, $state, $q, $scope, dataService, messageDialogBoxService) {
        super('ConditionFormatController', dataService, $state, $q, $scope);
        $log.info("ConditionFormatController");
        this.dataService = dataService;
        this.myScope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.currCF = {};
        this.ogDefaults = {};
        this.colsrc = {};
        this.columns = [];
        this.colsrc.columns = this.columns;
        this.ops = new Map(); // group name, then array of operations for that group
        this.opsrc = {};
        this.valsrc = {};
        this.relsrc = {};
        this.cfView = [];
        this.rowCounter = 0;
        this.counter = 1;
        this.showList = true;
        this.isNew = false;
        this.currChanged = false;
        this.messageTo = this.userData.loginId;
        this.cancelDisable = true;

        cfc = this;

        this.initialSetup = true;

        this.gridParameters = {
            "containerName":            this.vari[0].CONDITIONAL_FORMATTING_GRID_CONTAINER,
            "stateGenericName":         this.vari[0].CONDITIONAL_FORMATTING_GRID_CONTAINER,
            "lang":                     this.vari[0],
            "securityGroups":           this.securityGroups,
            "savestate":                this.saveGridConfigOkClick,
            "deletestate":              this.onGridConfigDeleteClick,
            "selectedgridlayoutconfig":
                this.selectedGridLayoutConfig[
                    this.vari[0].CONDITIONAL_FORMATTING_GRID_CONTAINER]
        };

        this.gridConfig = this.getListGridConfig(this);
        this.emailRecipientList = [
        ];
        this.activate();
    }

    activate() {
        if (this.initialSetup) {
            $('#conditionFormatModal').find('.modal-content').resizable({ "minWidth": 400, "handles": 'e' });
            $('#conditionFormatModal').find('.modal-dialog').draggable({ "handle": '.modal-header' });
            $('#conditionFormatModal').on('show.bs.modal', function () {
                $(this).find('.modal-body').css({
                    'max-height': '100%'
                });
            });
            $('#conditionFormatModal').on('shown.bs.modal', function () {
                $(document).off('focusin.modal');
            });
            this.myScope.$emit("CONDITIONFORMAT_READY", "T");
            this.initialSetup = false;
        }
    }

    getDefaultNotificationTemplate(moduleType) {
        let enabledList = [ "SN", "TCM_INVENTORY_MASTER", "TCM_VIEW_TRANSACTION", "TCM_VIEW_ALLOCATION" ];
        return enabledList.includes(moduleType) ? this.enums.CONDITIONAL_FORMAT_DEFAULT_EMAIL_TEMPLATE_DESC_SFE : "";
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.currCF.notifiTemplt = template.description;
        }
    }

    openNotificationTemplateFindForm(moduleType) {
        if (moduleType) {
            openNotificationTemplateFindForm(this, this.enums.CONDITIONAL_FORMAT_EMAIL_TEMPLATE_MODULE_TYPE);
        }
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 200;

        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedRecord = e.data;
                this.cancelDisable = false;
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'loginId',
                "caption":   'Login Id'
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   'First Name'
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   'Last Name'
            },
            {
                "alignment": 'center',
                "dataField": 'deptNum',
                "caption":   'Department Number'
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   'Revised By'
            },
            {
                "dataType":  'date',
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   'Date Reviesed'
            }

        ];
        return columns;
    }

    openLoginFindForm(multipleType) {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, multipleType);
    }

    loginIdFindFormGridClickOK(selectedRowData) {
        angular.element("#loginIdQuery").modal("hide");
        let count = selectedRowData.length;
        if (selectedRowData && selectedRowData.length > 0) {
            for (let item of selectedRowData) {
                let available = this.emailRecipientList
                    .findIndex(login => login.loginId === item.loginId) > -1;
                if (!available) {
                    item.revisedBy = this.userData.loginId;
                    this.dataService.getCurrentDBTime().then(data => {
                        let currentDbDate = null;
                        if (data.message) {
                            currentDbDate = new Date();
                        } else {
                            currentDbDate = moment(data.data.currentDate, "MM/DD/YYYY HH:mm:ss.SSS").toDate();
                        }
                        item.dateRevised = parentScope.dateToFrmtDateDetailedWithoutAmPm(currentDbDate);
                        this.emailRecipientList.push(item);
                        this.cancelDisable = false;
                    });
                }
            }
            this.deleteDisable = false;
        }
    }

    cancelChangeLoginIdList() {
        this.emailRecipientList = angular.copy(this.originalEmailRecipient);
        this.cancelDisable = true;
        if (!this.emailRecipientList.length) {
            this.deleteDisable = true;
        }
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSelectedRecord();
                }
            });
    }

    deleteSelectedRecord() {
        this.emailRecipientList = this.emailRecipientList.filter(item => item.loginId !== this.currentSelectedRecord.loginId);
        if (!this.emailRecipientList.length) {
            this.deleteDisable = true;
        }
    }

    buildRelations(self) {
        $log.info("buildRelations", self.lang.ALL_MET);
        self.relsrc.relations = [];
        self.relsrc.relations.push({ "id": "OR", "name": self.vari[0].ANY_MET });
        self.relsrc.relations.push({ "id": "AND", "name": self.vari[0].ALL_MET });
    }

    getSpace(row) {
        return "{'margin-left':'" + (row.level * 20) + "px'}";
    }

    getSetup(self) {
        self.lang = self.vari[0];
        this.buildRelations(self);
        let params = {
            "moduleType": this.moduleType
        };
        return self.dataService.getConditionalFormatSetup(params).then(data => {
            $log.info("getSetup: ", data);
            if (data.data.message) {
                self.warningMessage = self.getVariMessage(data.data.message);
                angular.element("#conditionFormatModal").modal("hide");
                angular.element('#cfWarningMess').modal('show');
            } else {
                // build the columns and ops
                let setup = data.data;
                // columns
                for (let item of setup.fields) {
                    let newc = {
                        "id":      item.id,
                        "name":    this.lang[item.displayKey],
                        "opGroup": item.opGroupName
                    };
                    this.columns.push(newc);
                }

                // ops
                for (let item2 of setup.operations) {
                    let newo = {
                        "id":         item2.id,
                        "name":       self.lang[item2.displayKey],
                        "opGroup":    item2.opGroupName,
                        "valAllowed": item2.valueAllowed,
                        "valType":    item2.valueType
                    };
                    if (self.ops.get(item2.opGroupName)) {
                        self.ops.get(item2.opGroupName).push(newo);
                    } else {
                        self.ops.set(item2.opGroupName, [ newo ]);
                    }
                    // default?
                    if (item2.opGroupName.startsWith("text")) {
                        if (item2.displayKey == "TEXT_WHICH_CONTAINS") {
                            self.ogDefaults[item2.opGroupName] = item2.id;
                        }
                    } else if (item2.opGroupName.startsWith("date")) {
                        if (item2.displayKey == "DATE_IS_ON") {
                            self.ogDefaults[item2.opGroupName] = item2.id;
                        }
                    } else if (item2.opGroupName.startsWith("num")) {
                        if (item2.displayKey == "EQUALS") {
                            self.ogDefaults[item2.opGroupName] = item2.id;
                        }
                    } else if (item2.opGroupName.startsWith("tcmDate")) {
                        if (item2.displayKey == "DAYS_REMAINING") {
                            self.ogDefaults[item2.opGroupName] = item2.id;
                        }
                    } else {
                        if (item2.displayKey == "TEXT_CONTAINED_IN_LIST") {
                            self.ogDefaults[item2.opGroupName] = item2.id;
                        }
                    }
                    // push selection choices into valsrc
                    if (item2.choices) {
                        let myOptName = "op" + item2.id;
                        let choices = [];
                        for (let choice of item2.choices) {
                            let newSelect = {
                                "id": choice.id
                            };
                            if (choice.name && choice.name.length > 0) {
                                newSelect.name = self.getVariMessage(choice.name);
                            } else {
                                newSelect.name = choice.id;
                            }
                            choices.push(newSelect);
                        }
                        self.valsrc[myOptName] = choices;
                    }
                }
                //push the maps into opsrc
                self.ops.forEach(function (val, key) {
                    let name = "op" + key;
                    self.opsrc[name] = val;
                });
                //
                return self.getSavedCF(self);
            }
        });
    }

    getSavedCF(self) {
        let params = {
            "moduleType": self.moduleType
        };
        return self.dataService.getConditionalFormatList(params).then(data => {
            $log.info("getConditionalFormatList: ", data);
            if (data.data.message) {
                self.warningMessage = self.getVariMessage(data.data.message);
                angular.element("#conditionFormatModal").modal("hide");
                angular.element('#cfWarningMess').modal('show');
            } else {
                //
                this.populateCFList(self, data.data.list, data.data.recipientList);
            }
        });
    }

    populateCFList(self, list, rlist) {
        this.savedCF = [];
        this.itemCondtions = [];

        if (list && list.length > 0) {
            for (var item of list) {
                let condDetails = JSON.parse(item.conditions);
                let key = item.ownerId + "_" + item.moduleType + "_" + item.formatName;
                let conditionValue;

                var displayCondition = this.columns.filter((x) => condDetails.conditions.find((y) => x.id === y.columnValue));
                let arrayOfConditions = displayCondition.map((x) => x.name);

                if (displayCondition.length > 1) {
                    conditionValue = arrayOfConditions.join(",");
                } else {
                    conditionValue = displayCondition[0].name;
                }

                var newq = {
                    "formatName":          item.formatName,
                    "enabled":             item.enabled,
                    "fillColor":           item.fillColor,
                    "textColor":           item.textColor,
                    "sendEmail":           item.sendEmail,
                    "sendSms":             item.sendSms,
                    "recipients":          item.recipients,
                    "details":             condDetails,
                    "conditionValue":      conditionValue,
                    "conditionalFormatId": item.conditionalFormatId,
                    "notifiTemplt":        item.notifiTemplt
                };

                newq.recipientList = rlist && rlist[key] ? rlist[key] : [];
                this.savedCF.push(newq);
            }
        }
        parentScope.formattingConditions = this.savedCF;
    }

    getColumnById(cid) {
        return this.columns.find(function (o) {
            return o.id == cid;
        });
    }

    onColumnChange(bindValue, id) {
        $log.info("onColumnChange", bindValue, id);
        let menu = this.lookUpUIElementById[id];
        let oid = menu.dataSource[menu.bindValue];
        $log.info("onColumnChange.oid = " + oid);
        let field = this.getColumnById(oid);

        let ogName = field.opGroup;
        $log.info("ogName: " + ogName);
        let opmenu = this.lookUpUIElementById[id + 1];
        opmenu.dropdownselection = "op" + ogName;
        let opId = this.ogDefaults[ogName];
        if (opId) {
            opmenu.dataSource[opmenu.bindValue] = opId;
            this.onOperationChange(opmenu.bindValue, opmenu.id);
            return;
        }

        let valField = this.lookUpUIElementById[id + 2];
        valField.elementType = "QBinput";
        valField.defaultValue = "";
        valField.dataSource[valField.bindValue] = "";
        this.currChanged = true;
    }

    getOpById(oid) {
        var iter = this.ops.values();
        if (iter) {
            var arr = iter.next();
            while (!arr.done) {
                var arrVal = arr.value;
                var op = arrVal.find(function (o) {
                    return o.id === oid;
                });
                if (op) {
                    return op;
                }
                arr = iter.next();
            }
        }
    }

    onOperationChange(bindValue, id) {
        $log.info("onOperationChange", bindValue, id);
        let menu = this.lookUpUIElementById[id];
        let oid = menu.dataSource[menu.bindValue];
        $log.info("onOperationChange.oid = " + oid);
        if (oid) {
            let op = this.getOpById(oid);
            var element = this.lookUpUIElementById[id + 1];
            element.dataSource[element.bindValue] = "";
            if (op.valAllowed == "F") {
                element.isReadOnly = true;
                element.elementType = "QBinput";
            } else {
                element.isReadOnly = false;
                switch (op.valType) {
                    case "date":
                        element.elementType = "QBinputDate";
                        break;
                    case "number":
                        element.elementType = "QBinputNumber";
                        break;
                    case "doubledate":
                        element.elementType = "QBinputDoubledate";
                        break;
                    case "doublenumber":
                        element.elementType = "QBinputDoublenumber";
                        break;
                    case "choice":
                        element.elementType = "QBchoice";
                        element.dropdownselection = "op" + oid;
                        break;
                    case "choicemulti":
                        element.elementType = "QBchoicemulti";
                        element.dropdownselection = "op" + oid;
                        break;
                    default:
                        element.elementType = "QBinput";
                        break;
                }
            }
        }
        this.currChanged = true;
    }

    captureGroup(row) {
        let cc = {};
        cc.relation = row.elements[0].dataSource[row.elements[0].bindValue];
        cc.conditions = [];
        this.idx++;
        this.captureCriteria(cc.conditions, row.level);
        return cc;
    }

    captureCriteria(carr, cl) {
        for (this.idx; this.idx < this.rows.length; this.idx++) {
            let row = this.rows[this.idx];
            let tc = null;
            if (row.type == 'group') {
                tc = this.captureGroup(row);
                carr.push(tc);
            } else if (row.level == cl) {
                tc = this.captureRow(row);
                carr.push(tc);
            } else {
                this.idx--;
                break;
            }
        }
    }

    captureValue(self, element, op) {
        let result = [];
        switch (op.valType) {
            case "listtext": {
                let str = element.dataSource[element.bindValue];
                $log.info("str: " + str);
                let temp = str.split(self.sreg);
                temp.forEach(function (s) {
                    $log.info("s: " + s);
                    if (s.trim()) {
                        result.push(s.trim());
                    }
                });
                break;
            }
            case "doubledate": {
                result.push(self.dateToFrmtDate(element.dataSource[element.bindValue]));
                result.push(self.dateToFrmtDate(element.dataSource[element.bindValue2]));
                break;
            }
            case "doublenumber": {
                result.push(element.dataSource[element.bindValue]);
                result.push(element.dataSource[element.bindValue2]);
                break;
            }
            case "date": {
                result.push(self.dateToFrmtDate(element.dataSource[element.bindValue]));
                break;
            }
            case "choicemulti": {
                result = element.dataSource[element.bindValue];
                break;
            }
            default: {
                result.push(element.dataSource[element.bindValue]);
                break;
            }
        }
        return result;
    }

    captureRow(row) {
        let tempCondition = {};
        let self = this;
        row.elements.forEach(function (element, index) {
            let key = null;
            switch (index) {
                case 0: {
                    key = "columnValue";
                    if (element.dataSource && element.dataSource[element.bindValue]) {
                        tempCondition[key] = element.dataSource[element.bindValue];
                    }
                    break;
                }
                case 1: {
                    key = "operationValue";
                    if (element.dataSource && element.dataSource[element.bindValue]) {
                        tempCondition[key] = element.dataSource[element.bindValue];
                    }
                    break;
                }
                case 2: {
                    key = "criteriaValue";
                    let op = self.getOpById(tempCondition.operationValue);
                    if (op.valAllowed == "T") {
                        tempCondition[key] = self.captureValue(self, element, op);
                    }
                    break;
                }
                default:
                    break;
            }
        });
        return tempCondition;
    }

    captureConditions() {
        $log.info("captureConditions");
        this.delim = "[" + this.dataService.getListDelimiters() + "]";
        this.idx = 0;
        $log.info("delim: " + this.delim);
        this.sreg = new RegExp(this.delim);
        $log.info("sreg: " + this.sreg);

        let tc = null;

        let row = this.rows[0];
        if (row.type == 'group') {
            tc = this.captureGroup(row);
        }
        return tc;
    }

    hasMessage(cf) {
        if (cf && (cf.sendEmail == 'T' || cf.sendSms == 'T')) {
            return true;
        }
        return false;
    }

    newCF() {
        $log.info("addCondition");
        this.currCF = {
            "formatName":   "",
            "enabled":      'F',
            "fillColor":    "",
            "textColor":    "",
            "sendEmail":    "F",
            "sendSms":      "F",
            "recipients":   "",
            "details":      {},
            "notifiTemplt": this.getDefaultNotificationTemplate(this.moduleType)
        };
        this.isNew = true;
        this.deleteDisable = true;
        this.originalEmailRecipient = [];
        this.emailRecipientList = [];
        this.addGroup();
        this.showList = false;
        this.showMessage = false;
        this.currChanged = false;
        this.fillOn = this.currCF.fillColor ? true : false;
        this.textOn = this.currCF.textColor ? true : false;
    }

    editCF(cf, type) {
        $log.info("editCF: ", cf);
        this.showList = false;
        this.showMessage = (type == "gears" ? false : true);
        this.currCF = angular.copy(cf);
        this.prepareUIFields(this.currCF);
        this.emailRecipientList = this.currCF.recipientList ? this.currCF.recipientList : [];
        this.originalEmailRecipient = angular.copy(this.emailRecipientList);
        this.isNew = false;
        this.currChanged = false;
        this.fillOn = this.currCF.fillColor ? true : false;
        this.textOn = this.currCF.textColor ? true : false;
        let cw = $("#color-box-fill").dxColorBox("instance");
        if (this.fillOn) {
            cw.option("disabled", false);
        } else {
            cw.option("disabled", true);
        }
        cw = $("#color-box-text").dxColorBox("instance");
        if (this.textOn) {
            cw.option("disabled", false);
        } else {
            cw.option("disabled", true);
        }
    }

    cloneCF(cf) {
        $log.info("editCF: ", cf);
        this.currCF = angular.copy(cf);
        this.currCF.formatName = "";
        this.prepareUIFields(this.currCF);
        this.showList = false;
        this.showMessage = false;
        this.isNew = true;
        this.currChanged = false;
    }

    processGroup(self, group, level) {
        self.rowCounter++;
        if (!group.relation) {
            group.relation = "AND";
        }
        self.rows.push(this.buildGroupRow(self, group.relation, level));
        group.conditions.forEach(function (item) {
            self.rowCounter++;
            if (item.conditions) {
                // group
                self.processGroup(self, item, level + 1);
            } else {
                // criteria
                self.rowCounter++;
                $log.info("columnValue: " + item.columnValue);
                let columnField = angular.copy(self.column);
                columnField.id = self.counter++;
                columnField.bindValue = "column" + self.rowCounter;
                columnField.defaultValue = item.columnValue;
                columnField.dataSource = self.colsrc;
                columnField.dataSource[columnField.bindValue] = columnField.defaultValue;
                columnField.ngChangeEvent = (bindValue, id) => {
                    self.onColumnChange(bindValue, id);
                };

                let opGroup = "";
                if (item.columnValue) {
                    let field = self.getColumnById(item.columnValue);
                    opGroup = "op" + field.opGroup;
                }
                $log.info("prepareUIFields opGroup: " + opGroup);

                let operationField = angular.copy(self.operation);
                operationField.id = self.counter++;
                operationField.dropdownselection = opGroup;
                operationField.bindValue = "operation" + self.rowCounter;
                operationField.defaultValue = String(item.operationValue);
                operationField.dataSource = self.opsrc;
                operationField.dataSource[operationField.bindValue] = operationField.defaultValue;
                operationField.ngChangeEvent = (bindValue, id) => {
                    self.onOperationChange(bindValue, id);
                };

                let op = { "valType": "" };
                if (item.operationValue) {
                    op = self.getOpById(item.operationValue);
                }
                if (!op) {
                    op = { "valType": "" };
                }
                $log.info("prepareUIFields op: " + op);

                let criteriaField = angular.copy(self.criteria);
                criteriaField.id = self.counter++;
                criteriaField.bindValue = "criteria" + self.rowCounter;
                criteriaField.dataSource = self.valsrc;
                switch (op.valType) {
                    case "date":
                        criteriaField.elementType = "QBinputDate";
                        break;
                    case "number":
                        criteriaField.elementType = "QBinputNumber";
                        break;
                    case "doubledate":
                        criteriaField.elementType = "QBinputDoubledate";
                        break;
                    case "doublenumber":
                        criteriaField.elementType = "QBinputDoublenumber";
                        break;
                    case "choice":
                        criteriaField.elementType = "QBchoice";
                        criteriaField.dropdownselection = "op" + op.id;
                        break;
                    case "choicemulti":
                        criteriaField.elementType = "QBchoicemulti";
                        criteriaField.dropdownselection = "op" + op.id;
                        break;
                    default:
                        criteriaField.elementType = "QBinput";
                        break;
                }
                switch (op.valType) {
                    case "listtext":
                        criteriaField.defaultValue = item.criteriaValue.join(',');
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                    case "doubledate":
                    case "doublenumber":
                        criteriaField.defaultValue2 = item.criteriaValue[1];
                        criteriaField.bindValue2 = criteriaField.bindValue + "-2";
                        criteriaField.dataSource[criteriaField.bindValue2] = criteriaField.defaultValue2;
                        criteriaField.defaultValue = item.criteriaValue[0];
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                    case "choicemulti":
                        criteriaField.defaultValue = item.criteriaValue;
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                    case "date":
                        if ( op.valAllowed == "T") {
                            criteriaField.defaultValue = item.criteriaValue[0] ? new Date(item.criteriaValue[0]) : null;
                        } else {
                            criteriaField.defaultValue = null;
                        }
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                    default:
                        if (op.valAllowed == "T") {
                            criteriaField.defaultValue = item.criteriaValue[0];
                        } else {
                            criteriaField.defaultValue = "";
                        }
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                }
                if (item.criteriaValue) {
                    $log.info("criteriaValue.length: " + item.criteriaValue.length);
                }

                let row = {};
                row.id = self.rowCounter;
                row.level = level;
                row.elements = [];
                row.elements.push(columnField);
                row.elements.push(operationField);
                row.elements.push(criteriaField);
                self.rows.push(row);

                self.cfView.push(columnField);
                self.cfView.push(operationField);
                self.cfView.push(criteriaField);
            }
        });
    }

    prepareUIFields(cf) {
        this.column = {
            // id: this.counter++,
            "elementType":       "QBdropdownOper",
            "displayLabelID":    "BLANK",
            "isRequired":        false,
            "isVisible":         true,
            "isReadOnly":        false,
            "datasourceName":    "colsrc",
            "dropdownselection": "columns",
            "width":             'col-xs-12 col-sm-6 col-md-3',
            // bindValue: "column" + rowCounter,
            "ngChangeEventName": "onColumnChange"
        };
        this.operation = {
            // id: this.counter++,
            "elementType":       "QBdropdownOper",
            "displayLabelID":    "BLANK",
            "isRequired":        false,
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "opsrc",
            "width":             'col-xs-12 col-sm-6 col-md-3',
            //dropdownselection: "ops",
            // bindValue: "operation" + rowCounter,
            "ngChangeEventName": "onOperationChange",
        };
        this.criteria = {
            // id: this.counter++,
            //elementType: "QBinput",
            "displayLabelID": "CRITERIA",
            "isVisible":      true,
            "isReadOnly":     false,
            "isRequired":     false,
            "drawRedBorder":  false,
            "width":          'col-xs-12 col-sm-6 col-md-3'
            // bindValue: "criteria" + this.rowCounter
        };

        this.cfView = [];
        this.counter = 1;
        this.rowCounter = 0;
        this.rows = [];
        this.level = 0;

        var self = this;
        this.processGroup(this, cf.details, 0);

        this.lookUpUIElementById = super.createAndLoadLookUpMap([ this.cfView ]);
    }

    buildGroupRow(self, relate, level) {
        let keyName = "relation" + self.rowCounter;
        self.relsrc[keyName] = relate;
        let row = {};
        row.id = self.rowCounter;
        row.type = "group";
        row.level = level;
        row.elements = [];
        let relement = {
            "elementType":       "QBdropdown",
            "isRequired":        false,
            "isVisible":         true,
            "isReadOnly":        false,
            "datasourceName":    "relsrc",
            "dataSource":        self.relsrc,
            "dropdownselection": "relations",
            "bindValue":         keyName,
            "width":             'col-xs-12 col-sm-9 col-md-6'
        };
        row.elements.push(relement);
        self.cfView.push(relement);
        return row;
    }

    removeCF(cf) {
        $log.info("removeCF: ", cf);
        this.currCF = angular.copy(cf);
        angular.element('#DeleteCFModal').modal('show');
    }

    deleteCF() {
        var self = this;
        var params = {
            "formatName": this.currCF.formatName,
            "moduleType": this.moduleType,
        };
        this.dataService.deleteConditionalFormat(params).then(data => {
            $log.info("deleteConditionalFormat: ", data);
            if (data.data.message) {
                self.warningMessage = self.getVariMessage(data.data.message);
                angular.element('#cfWarningMess').modal('show');
            } else {
                this.populateCFList(self, data.data.list, data.data.recipientList);
            }
        });
    }

    cancelCF() {
        this.showList = true;
    }

    getSavedCFByName(name) {
        return this.savedCF.find(function (o) {
            return o.formatName == name;
        });
    }

    saveCF() {
        if (!this.currCF.formatName) {
            this.warningMessage = this.vari[0].FORMAT_NAME_REQUIRED;
            $log.info("warningMessage", this.warningMessage);
            angular.element('#cfWarningMess').modal('show');
            return;
        }
        let ecf = this.getSavedCFByName(this.currCF.formatName);

        if (ecf && this.isNew) {
            this.warningMessage = this.vari[0].FORMAT_NAME_EXISTS;
            $log.info("warningMessage", this.warningMessage);
            angular.element('#cfWarningMess').modal('show');
            return;
        }

        if (!this.validateCFRequiredFields()) {
            return;
        }

        let crit = this.captureConditions();

        this.currCF.details = crit;

        this.saveCFData(this.currCF);
    }

    enableCF(cf, index) {
        this.isNew = false;
        this.saveCFData(cf);
        // clear other checks
        if (cf.enabled == 'T') {
            for (let i = 0 ; i < this.savedCF.length; i++) {
                if (index != i && this.savedCF[i].enabled == 'T') {
                    this.savedCF[i].enabled = 'F';
                }
            }
        }
    }

    saveCFData(cf) {
        var params = {
            "isNew":               this.isNew,
            "formatName":          cf.formatName,
            "moduleType":          this.moduleType,
            "enabled":             cf.enabled,
            "fillColor":           cf.fillColor,
            "textColor":           cf.textColor,
            "sendEmail":           cf.sendEmail,
            "sendSms":             cf.sendSms,
            "recipients":          cf.recipients,
            "conditions":          JSON.stringify(cf.details),
            "recipientList":       this.emailRecipientList,
            "conditionalFormatId": cf.conditionalFormatId,
            "notifiTemplt":        cf.notifiTemplt
        };

        var self = this;

        this.dataService.saveConditionalFormat(params).then(data => {
            $log.info('saveConditionalFormat: ', data);
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element('#cfWarningMess').modal('show');
            } else {
                this.populateCFList(self, data.data.list, data.data.recipientList);
                self.showList = true;
                parentScope.refreshGrid();
            }
        });
    }

    addCriteria(row) {
        $log.info("addCriteria: ", row);
        let rindex = this.rows.findIndex(function (item) {
            return item.id === row.id;
        });
        rindex++;
        this.newCriteriaRow(row.level, rindex);
    }

    addGroup(row) {
        $log.info("addGroup: ", row);
        if (row) {
            let rindex = this.rows.findIndex(function (item) {
                return item.id === row.id;
            });
            // add group
            rindex++;
            this.rowCounter++;
            let newRow = this.buildGroupRow(this, "AND", row.level + 1);
            this.rows.splice(rindex, 0, newRow);
            // add empty criteria to new group
            rindex++;
            this.newCriteriaRow(newRow.level, rindex);
        } else {
            // first group for empty query
            this.cfView = [];
            this.counter = 1;
            this.rowCounter = 1;
            this.rows = [];
            this.level = 0;
            let newRow = this.buildGroupRow(this, "AND", 0);
            this.rows.push(newRow);
            this.newCriteriaRow(newRow.level, 1);
        }
        this.currChanged = true;
    }

    clearBindValueFromDataSource(element) {
        if (element && element.dataSource && element.bindValue) {
            delete element.dataSource[element.bindValue];
        }
    }

    newCriteriaRow(level, rindex) {
        var self = this;
        $log.info('newCriteriaRow:counter: ', this.counter);
        this.rowCounter++;
        let columnField = {
            "id":                this.counter++,
            "elementType":       "QBdropdownOper",
            "isRequired":        false,
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "colsrc",
            "dataSource":        this.colsrc,
            "dropdownselection": "columns",
            "bindValue":         "column" + this.rowCounter,
            "width":             'col-xs-12 col-sm-6 col-md-3',
            "ngChangeEventName": "onColumnChange"
        };
        columnField.ngChangeEvent = (bindValue, id) => {
            self.onColumnChange(bindValue, id);
        };
        this.clearBindValueFromDataSource(columnField);
        this.cfView.push(columnField);

        let operationField = {
            "id":                this.counter++,
            "elementType":       "QBdropdownOper",
            "isRequired":        false,
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "opsrc",
            "dataSource":        this.opsrc,
            "dropdownselection": "",
            "bindValue":         "operation" + this.rowCounter,
            "width":             'col-xs-12 col-sm-6 col-md-3',
            "ngChangeEventName": "onOperationChange"
        };
        operationField.ngChangeEvent = (bindValue, id) => {
            self.onOperationChange(bindValue, id);
        };
        this.clearBindValueFromDataSource(operationField);
        this.cfView.push(operationField);

        let criteriaField = {
            "id":             this.counter++,
            "elementType":    "QBinput",
            "isVisible":      true,
            "isReadOnly":     false,
            "isRequired":     false,
            "drawRedBorder":  false,
            "dataSourceName": "valsrc",
            "dataSource":     this.valsrc,
            "bindValue":      "criteria" + this.rowCounter,
            "displayLabelID": "BLANK",
            "width":          'col-xs-12 col-sm-6 col-md-3'
        };
        this.clearBindValueFromDataSource(criteriaField);
        this.cfView.push(criteriaField);

        let row = {};
        row.id = self.rowCounter;
        row.level = level;
        row.elements = [];
        row.elements.push(columnField);
        row.elements.push(operationField);
        row.elements.push(criteriaField);
        this.rows.splice(rindex, 0, row);

        this.lookUpUIElementById = super.createAndLoadLookUpMap([ this.cfView ]);
        $log.info('newCriteriaRow:counter: ', this.counter);
    }

    deleteCondition(id) {
        var index = -1;
        var i;
        for (i in this.cfView) {
            if (this.cfView[i].id == id) {
                index = i;
                break;
            }
        }

        if (index !== -1) {
            for (var j = index - 2; j <= index; j++) {
                if (this.cfView[j].dataSource && this.cfView[j].bindValue) {
                    delete this.cfView[j].dataSource[this.cfView[j].bindValue];
                }
            }
            this.cfView.splice(index - 2, 3);
        }
    }

    deleteSingleElement(id) {
        let j = this.cfView.findIndex(function (item) {
            return item.id == id;
        });
        if (j >= 0) {
            if (this.cfView[j].dataSource && this.cfView[j].bindValue) {
                delete this.cfView[j].dataSource[this.cfView[j].bindValue];
            }
            this.cfView.splice(j, 1);
        }
    }

    removeCriteria(row) {
        $log.info("removeCriteria: ", row);
        let rindex = this.rows.findIndex(function (item) {
            return item.id === row.id;
        });
        let level = row.level;
        this.rows.splice(rindex, 1);
        let id = row.elements[2].id;
        this.deleteCondition(id);
        // am I last in group?
        if (level > 0) {
            if (this.rows.length == rindex) {
                // was last row in query
                rindex--;
                if (this.rows[rindex].type == "group") {
                    // we were the last criteria in the group, remove the group
                    this.deleteSingleElement(this.rows[rindex].elements[0].id);
                    this.rows.splice(rindex, 1);
                }
            } else {
                // we're in the middle somewhere
                if (this.rows[rindex].type == "group") {
                    // see if previous row is criteria
                    rindex--;
                    if (this.rows[rindex].type == "group") {
                        // we were the last in group, delete group
                        this.deleteSingleElement(this.rows[rindex].elements[0].id);
                        this.rows.splice(rindex, 1);
                    }
                } else {
                    // row at same level?
                    if (this.rows[rindex].level != level) {
                        // step back and see if it's a criteria
                        rindex--;
                        if (this.rows[rindex].type == "group") {
                            // we're the last in group, delete group
                            this.deleteSingleElement(this.rows[rindex].elements[0].id);
                            this.rows.splice(rindex, 1);
                        }
                    }
                }
            }
        }
    }

    validateCFRequiredFields() {
        $log.info("validateCFRequiredFields");
        let isValid = true;
        let dateRegExp = new RegExp('^[01]\\d/[0123]\\d/\\d\\d\\d\\d$');
        $log.info("validate dateRegExp: " + dateRegExp);
        let critCount = 0;
        try {
            validate:
            for (let i = 0; i < this.rows.length; i++) {
                let row = this.rows[i];
                if (row.type == 'group') {
                    continue;
                }

                critCount++;

                let columnValue = row.elements[0].dataSource[row.elements[0].bindValue];
                $log.info("columnValue: " + columnValue);
                let operationValue = row.elements[1].dataSource[row.elements[1].bindValue];
                $log.info("operationValue: " + operationValue);
                // let criteriaValue = row.elements[2].dataSource[row.elements[2].bindValue];
                // $log.info("criteriaValue: " + criteriaValue);

                if (!columnValue) {
                    isValid = false;
                    break;
                }
                if (!operationValue) {
                    isValid = false;
                    break;
                }
                let operation = this.getOpById(operationValue);
                let criteriaValue = this.captureValue(this, row.elements[2], operation);
                $log.info("criteriaValue: " + criteriaValue);
                if (operation.valAllowed == "T") {
                    if (!criteriaValue || criteriaValue.length == 0) {
                        isValid = false;
                        break;
                    }
                    switch (operation.valType) {
                        case "doublenumber":
                            if (!criteriaValue[0] || !criteriaValue[1]) {
                                isValid = false;
                                break validate;
                            }
                            if (!(typeof criteriaValue[0] === 'number' && isFinite(criteriaValue[0]))) {
                                isValid = false;
                                break validate;
                            }
                            if (!(typeof criteriaValue[1] === 'number' && isFinite(criteriaValue[1]))) {
                                isValid = false;
                                break validate;
                            }
                            break;
                        case "doubledate":
                            if (!criteriaValue[0] || !criteriaValue[1]) {
                                isValid = false;
                                break validate;
                            }
                            if ((typeof criteriaValue[0] === 'string' || criteriaValue[0] instanceof String) &&
                                (typeof criteriaValue[1] === 'string' || criteriaValue[1] instanceof String)) {
                                if (!dateRegExp.test(criteriaValue[0]) || !dateRegExp.test(criteriaValue[1])) {
                                    isValid = false;
                                    break validate;
                                }
                            } else {
                                isValid = false;
                                break validate;
                            }
                            break;
                        case "number":
                            if (criteriaValue[0] === null || criteriaValue[0] === "") {
                                isValid = false;
                                break validate;
                            }
                            if (!(typeof criteriaValue[0] === 'number' && isFinite(criteriaValue[0]))) {
                                isValid = false;
                                break validate;
                            }
                            break;
                        case "date":
                            if (!criteriaValue[0]) {
                                isValid = false;
                                break validate;
                            }
                            if ((typeof criteriaValue[0] === 'string' || criteriaValue[0] instanceof String)) {
                                if (!dateRegExp.test(criteriaValue[0])) {
                                    isValid = false;
                                    break validate;
                                }
                            } else {
                                isValid = false;
                                break validate;
                            }
                            break;
                        default:
                            // covers "text", "listtext", "choice", and "choicemulti"
                            if (!criteriaValue[0]) {
                                isValid = false;
                                break validate;
                            }
                            if (criteriaValue[0] == null) {
                                isValid = false;
                                break validate;
                            }
                            for (let j = 0; j < criteriaValue.length; j++) {
                                if (!(typeof criteriaValue[j] === 'string' || criteriaValue[j] instanceof String)) {
                                    isValid = false;
                                    break validate;
                                }
                            }
                            break;
                    }
                }
            } //for each criteria row
        } catch (e) {
            $log.info("catch block");
            isValid = false;
        }

        if (!isValid) {
            try {
                this.drawRedBorders();
            } catch (e) {
                // do nothing. this catch block is added so that the app doesnt break.
            }
            // this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
            // let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
            // this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            this.warningMessage = this.vari[0]['ENTER_REQUIRED_FIELDS'];
            angular.element('#cfWarningMess').modal('show');
        }

        if (critCount == 0) {
            isValid = false;
            this.warningMessage = this.vari[0].QUERY_CRIT_REQUIRED;
            angular.element('#cfWarningMess').modal('show');
        }

        return isValid;
    }

    setChanged() {
        this.currChanged = true;
    }

    fillColor() {
        let cw = $("#color-box-fill").dxColorBox("instance");
        if (this.fillOn) {
            cw.option("disabled", false);
            this.currCF.fillColor = "#FFFFFF";
        } else {
            cw.reset();
            cw.option("disabled", true);
        }
        this.currChanged = true;
    }

    textColor() {
        let cw = $("#color-box-text").dxColorBox("instance");
        if (this.textOn) {
            cw.option("disabled", false);
            this.currCF.textColor = "#000000";
        } else {
            cw.reset();
            cw.option("disabled", true);
        }
        this.currChanged = true;
    }

    dateToFrmtDate(dateObj) {
        let date = new Date(dateObj);
        var str = "" + (date.getMonth() + 1);
        var pad = "00";
        var month = pad.substring(0, pad.length - str.length) + str;
        str = "" + date.getDate();
        var day = pad.substring(0, pad.length - str.length) + str;
        pad = "0000";
        str = "" + date.getFullYear();
        var year = pad.substring(0, pad.length - str.length) + str;
        let frmtDate = (month + '/' + day + '/' + year);
        return frmtDate;
    }
}

export function setupConditionFormat(pageScope, moduleType) {
    $log.info("setupConditionFormat");
    parentScope = pageScope;
    cfc.moduleType = moduleType;
    return cfc.getSetup(cfc);
}

export function openConditionFormat() {
    $log.info("openConditionFormat");
    angular.element("#conditionFormatModal").modal("show");
}

function doesTextCriteriaMatch(crit, value) {
    let arr = crit.criteriaValue;
    if (value && arr) {
        for (let i = 0; i < arr.length; i++) {
            let val = arr[i];
            switch (crit.operationValue) {
                case "START":
                    if (value.startsWith(val)) {
                        return true;
                    }
                    break;
                case "END":
                    if (value.endsWith(val)) {
                        return true;
                    }
                    break;
                case "CONTAIN":
                case "INLIST11":
                    if (value.indexOf(val) > -1) {
                        return true;
                    }
                    break;
                case "NOTCONTAIN":
                    if (value.indexOf(val) == -1) {
                        return value.indexOf(val) == -1;
                    }
                    break;
                default:
                    break;
            }
        }
    }
    return false;
}

function doesTcmDateCriteriaMatch(crit, value) {
    let arr = crit.criteriaValue;
    if (value && crit.criteriaValue) {
        for (let i = 0; i < arr.length; i++) {
            let val = arr[i];
            if (crit.operationValue == "DAYREMAIN") {
                let currentDbDate = moment(parentScope.currentDate).startOf('day');
                let expirationDate = moment(parentScope.frmtDateToDate(value)).startOf('day');
                let dayRemain = expirationDate.diff(currentDbDate, 'days');

                if (val == 0) {
                    return dayRemain < val;
                } else {
                    return dayRemain <= val;
                }
            }
        }
    }
    return false;
}

function doesFmSegmentTypeMatch(crit, value) {
    let arr = crit.criteriaValue;
    if (value && arr) {
        let contained = arr.findIndex(val => value == val) >= 0;
        switch (crit.operationValue) {
            case "INLIST8":
                return contained;
            case "NOTINLIST8":
                return !contained;
            default:
                break;
        }
    }
    return false;
}

function doesEventTypeMatch(crit, value) {
    let arr = crit.criteriaValue;
    if (value && arr) {
        let contained = arr.findIndex(val => value == val) >= 0;
        switch (crit.operationValue) {
            case "INLIST9":
                return contained;
            case "NOTINLIST9":
                return !contained;
            default:
                break;
        }
    }
    return false;
}

function doesControlTypeMatch(crit, value) {
    let arr = crit.criteriaValue;
    if (value && arr) {
        let contained = arr.findIndex(val => value == val) >= 0;
        switch (crit.operationValue) {
            case "INLIST10":
                return contained;
            case "NOTINLIST10":
                return !contained;
            default:
                break;
        }
    }
    return false;
}

function doesDateTypeMatch(crit, value) {
    let criteriaValues = crit.criteriaValue;
    let operation = crit.operationValue;
    if (value && criteriaValues && criteriaValues.length > 0) {
        let numberOfCriteriaValues = criteriaValues.length;
        let origDateToCompare = moment(value);
        //Date can at most be compared with a range, therefore there can be two different criterent values
        let firstDateToCompare = moment(criteriaValues[0]);
        let secondDateToCompare = numberOfCriteriaValues >= 2 ? moment(criteriaValues[1]) : null;
        let nextDate = firstDateToCompare != null ? firstDateToCompare.add(1, 'days') : null;
        switch (operation) {
            case "DATEON":
                return origDateToCompare.isSameOrAfter(firstDateToCompare) && origDateToCompare.isBefore(nextDate);
            case "DATEBEFORE":
                return origDateToCompare.isBefore(firstDateToCompare);
            case "DATEAFTER":
                return origDateToCompare.isAfter(firstDateToCompare);
            case "DATEBETWEEN":
            case "DATEINLAST":
            case "DATEINNEXT":
            case "DATEBEFORERANGE":
            case "DATEAFTERRANGE":
            case "DATEAROUNDRANGE":
                return secondDateToCompare != null && origDateToCompare.isSameOrAfter(firstDateToCompare) && origDateToCompare.isBefore(secondDateToCompare);
        }
    } else {
        //WHICH_IS_BLANK AND WHICH_IS_NOT_BLANK case
        if (operation == 'ISBLANK2') {
            return !value;
        } else if (operation == 'ISNOTBLANK') {
            return value;
        }
    }
    return false;
}

function doesTransactionTypeMatch(crit, value) {
    let criticalValues = crit.criteriaValue;
    if (value && criticalValues && criticalValues.length > 0) {
        if (crit.operationValue == 'EQUALS2') {
            let critValue = criticalValues[0];
            if (critValue == 'BOTH') {
                return value == "IN" || value == "OUT";
            } else {
                return value == critValue;
            }
        }
    }
    return false;
}

function doesNumericCriteriaMatch(crit, value) {
    let arr = crit.criteriaValue;
    if (value && crit.criteriaValue) {
        let res = false;
        for (let i = 0; i < arr.length; i++) {
            let val = arr[i];
            switch (crit.operationValue) {
                case "EQUALS":
                    if (value == val) {
                        res = true;
                    }
                    break;
                case "NOTEQ":
                    if (value != val) {
                        res = true;
                    }
                    break;
                case "GTEQ":
                    if (value >= val) {
                        res = true;
                    }
                    break;
                case "LTEQ":
                    if (value <= val) {
                        res = true;
                    }
                    break;
                default:
                    break;
            }
        }
        return res;
    }
}

export function doesCriteriaMatch(crit, value, operationGroup) {
    if (value && value instanceof Array) {
        for (let val of value) {
            if (doesCriteriaMatch(crit, val, operationGroup)) {
                return true;
            }
        }
        return false;
    } else {
        switch (operationGroup) {
            case enums.CONDITIONAL_FORMAT_OPERATION_GROUPS.text:
                return doesTextCriteriaMatch(crit, value);
            case enums.CONDITIONAL_FORMAT_OPERATION_GROUPS.tcmDate:
                return doesTcmDateCriteriaMatch(crit, value);
            case enums.CONDITIONAL_FORMAT_OPERATION_GROUPS.numeric:
                return doesNumericCriteriaMatch(crit, value);
            case enums.CONDITIONAL_FORMAT_OPERATION_GROUPS.fmSegmentType:
                return doesFmSegmentTypeMatch(crit, value);
            case enums.CONDITIONAL_FORMAT_OPERATION_GROUPS.eventType:
                return doesEventTypeMatch(crit, value);
            case enums.CONDITIONAL_FORMAT_OPERATION_GROUPS.controlType:
                return doesControlTypeMatch(crit, value);
            case enums.CONDITIONAL_FORMAT_OPERATION_GROUPS.date:
                return doesDateTypeMatch(crit, value);
            case enums.CONDITIONAL_FORMAT_OPERATION_GROUPS.transactionType:
                return doesTransactionTypeMatch(crit, value);
            default:
                break;
        }
    }
}

export function processFormatCriteria(crit, data, getterMap, conditionalFormatMap) {
    let getter = getterMap[crit.columnValue];
    let criteriaDefinition = conditionalFormatMap[crit.columnValue];

    return (getter && criteriaDefinition && criteriaDefinition.operation) ?
        doesCriteriaMatch(crit, getter(data), criteriaDefinition.operation) :
        false;
}

export function processFormatGroup(group, data, getterMap, conditionalFormatMap) {
    let relation = group.relation;
    let conditions = group.conditions;
    for (let i = 0; i < conditions.length; i++) {
        let obj = conditions[i];
        let res;
        if (obj.conditions) {
            res = processFormatGroup(obj, data, getterMap, conditionalFormatMap);
        } else {
            res = processFormatCriteria(obj, data, getterMap, conditionalFormatMap);
        }
        if (!res && relation == 'AND') {
            return false;
        } else if (res && relation != 'AND') {
            return true;
        }
    }
    return relation == 'AND';
}

/**
 * will paint the row (e) with background and forground color if the row match the conditions of conditional formatting
 * @param {Object} e row details that passed in GridConfig.onRowPrepared, must contain rowType, data and rowElement attributes
 * @param {Array} formattingConditions the conditional formats available, usually the conditional formattings directive will save the value in its parent scope with the same name. So in parent scope, this.formattingConditions will contains this list
 * @param {Map<String, *>} getterMap a map that will contain the getter for each different type of condition/criteria available for that condition format setup
 * @param {Map<String, {operation: String}>} conditionalFormatMap a map that will contain the information, specially the operation for each different type of condition/criteria available for that condition format setup. General value can be {operation: 'type'}
 */
export function formatGridRows(e, formattingConditions, getterMap, conditionalFormatMap) {
    if ( e && e.rowType == 'data' && getterMap && conditionalFormatMap && formattingConditions) {
        formattingConditions
            .filter(cf => cf.enabled == 'T' && (cf.fillColor || cf.textColor) && processFormatGroup(cf.details, e.data, getterMap, conditionalFormatMap))
            .forEach( cf => {
                //If condition conflicts with each other than later condition will override previous condition
                if (cf.fillColor) {
                    e.rowElement.css('background', cf.fillColor);
                    e.rowElement.removeClass("dx-row-alt");
                }
                if (cf.textColor) {
                    e.rowElement.css('color', cf.textColor);
                }
            });
    }
}

export default ConditionFormatController;
