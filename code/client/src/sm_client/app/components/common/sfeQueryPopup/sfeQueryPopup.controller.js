// LINT_TAG A0CBB8200E04064CEB69D8FFFA572AED4DB03E28359E3A4D10441927CB483BBD
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import lodash from 'lodash';

import ComponentController from '../../components.controller';

var parentScope = {};
var qpc;

class SFEQueryPopupController extends ComponentController {
    constructor($stateParams, $state, $q, $scope, dataService, messageDialogBoxService) {
        super('SFEQueryPopupController', dataService, $state, $q, $scope);
        this.name = 'sfeQueryPopup';
        this.dataService = dataService;
        this.myScope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        qpc = this;

        this.colsrcTI = {};
        this.columnsTI = [];
        this.colsrcTI.columns = this.columnsTI;
        this.opsTI = new Map(); // group name, then array of operations for that group
        this.opsrcTI = {};
        this.valsrcTI = {};
        this.savedQueriesTI = [];

        this.colsrcWO = {};
        this.columnsWO = [];
        this.colsrcWO.columns = this.columnsWO;
        this.opsWO = new Map(); // group name, then array of operations for that group
        this.opsrcWO = {};
        this.valsrcWO = {};
        this.savedQueriesWO = [];

        this.queryView = [];
        this.bindCounter = 0;
        this.counter = 1;

        this.setLocalType("SFE_WO");

        this.colsrc = this.colsrcWO;
        this.ops = this.opsWO; // group name, then array of operations for that group
        this.opsrc = this.opsrcWO;
        this.valsrc = this.valsrcWO;
        this.columns = this.columnsWO;
        this.initialSetup = true;

        this.allowedSecurityGroups = [];
        this.selectedSecurityGroups = [];
        this.selectedLoginIds = [];

        this.dropdownSettings = {
            "scrollableHeight": '150px',
            "scrollable":       true,
            "showCheckAll":     false,
            "showUncheckAll":   false,
            "checkBoxes":       true
        };

        let self = this;
        if ( this.vari ) {
            this.lang = this.vari[0];
            this.getSetup(this);
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.lang = self.vari[0];
                self.getSetup(self);
            } );
        }
    }

    setLocalType(qType, typeChanged) {
        if ( (qType && this.queryType !== qType) || typeChanged) {
            this.queryType = qType;
            this.currentQuery = null;
            this.currentQueryId = null;
            this.selectQueryId = null;
            if ( qType === "SFE_WO" ) {
                this.currentQuery = lodash.cloneDeep(this.defaultQueryWO);
                this.currentQueryId = this.defaultQueryWOId;
                this.haveSupervisedDefault = this.defaultQueryWO && this.defaultQueryWO.supervisedLoginId == "T";
            } else {
                if ( this.machineQuery ) {
                    this.currentQuery = lodash.cloneDeep(this.machineQuery);
                    this.currentQueryId = this.machineQueryId;
                } else {
                    this.currentQuery = lodash.cloneDeep(this.defaultQueryTI);
                    this.currentQueryId = this.defaultQueryTIId;
                    this.haveSupervisedDefault = this.defaultQueryTI && this.defaultQueryTI.supervisedLoginId == "T";
                }
            }
            if (this.queryType == "SFE_WO") {
                this.colsrc = this.colsrcWO;
                this.ops = this.opsWO; // group name, then array of operations for that group
                this.opsrc = this.opsrcWO;
                this.valsrc = this.valsrcWO;
                this.columns = this.columnsWO;
                this.savedQueries = this.savedQueriesWO;
            } else {
                this.colsrc = this.colsrcTI;
                this.ops = this.opsTI; // group name, then array of operations for that group
                this.opsrc = this.opsrcTI;
                this.valsrc = this.valsrcTI;
                this.columns = this.columnsTI;
                this.savedQueries = this.savedQueriesTI;
            }
            if ( this.currentQuery ) {
                this.prepareUIFields();
                this.selectQueryId = this.currentQueryId;
            } else {
                this.clearFilters();
            }
        } else {
            if (this.queryType == "SFE_WO") {
                this.colsrc = this.colsrcWO;
                this.ops = this.opsWO; // group name, then array of operations for that group
                this.opsrc = this.opsrcWO;
                this.valsrc = this.valsrcWO;
                this.columns = this.columnsWO;
                this.savedQueries = this.savedQueriesWO;
            } else {
                this.colsrc = this.colsrcTI;
                this.ops = this.opsTI; // group name, then array of operations for that group
                this.opsrc = this.opsrcTI;
                this.valsrc = this.valsrcTI;
                this.columns = this.columnsTI;
                this.savedQueries = this.savedQueriesTI;
            }
        }
    }

    getSetup(self) {
        $log.info("getSetup: " + self.queryType);
        // var self = this;
        self.dataService.getSFQuerySetup().then(data => {
            $log.info('querySetup Received: ', data);
            if (data.data.message) {
                self.$state.go('error', { "data": data.data.message });
            } else {
                self.setupWO = data.data.woSetup;
                self.setupTI = data.data.tiSetup;

                // WO
                for (let item of self.setupWO.fields) {
                    let newc = {
                        "id":      item.id,
                        "name":    self.getVariMessage(item.displayKey),
                        "group":   self.lang[item.groupingKey],
                        "opGroup": item.qOpGroupName
                    };
                    self.colsrcWO.columns.push(newc);
                }

                for (let item2 of self.setupWO.operations) {
                    let newo = {
                        "id":         item2.id,
                        "name":       self.lang[item2.displayKey],
                        "opGroup":    item2.qOpGroupName,
                        "valAllowed": item2.valueAllowed,
                        "valType":    item2.valueType
                    };
                    if (self.opsWO.get(item2.qOpGroupName)) {
                        self.opsWO.get(item2.qOpGroupName).push(newo);
                    } else {
                        self.opsWO.set(item2.qOpGroupName, [ newo ]);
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
                        self.valsrcWO[myOptName] = choices;
                    }
                }
                //push the maps into opsrc
                self.opsWO.forEach(function (val, key, map) {
                    let name = "op" + key;
                    self.opsrcWO[name] = val;
                });

                // TI
                for (let item of self.setupTI.fields) {
                    let newc = {
                        "id":      item.id,
                        "name":    self.getVariMessage(item.displayKey),
                        "group":   self.lang[item.groupingKey],
                        "opGroup": item.qOpGroupName
                    };
                    self.colsrcTI.columns.push(newc);
                }

                for (let item2 of self.setupTI.operations) {
                    let newo = {
                        "id":         item2.id,
                        "name":       self.getVariMessage(item2.displayKey),
                        "opGroup":    item2.qOpGroupName,
                        "valAllowed": item2.valueAllowed,
                        "valType":    item2.valueType
                    };
                    if (self.opsTI.get(item2.qOpGroupName)) {
                        self.opsTI.get(item2.qOpGroupName).push(newo);
                    } else {
                        self.opsTI.set(item2.qOpGroupName, [ newo ]);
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
                        self.valsrcTI[myOptName] = choices;
                    }
                }
                //push the maps into opsrc
                self.opsTI.forEach(function (val, key, map) {
                    let name = "op" + key;
                    self.opsrcTI[name] = val;
                });
                self.getUserSavedQueries(self);
            }
        });
    }

    getUserSavedQueries(self, eid) {
        self.dataService.getSFSavedQueries().then(data => {
            $log.info('getUserSavedQueries Received: ', data);
            if (data.message) {
                self.$state.go('error', { "data": data.message });
            } else {
                let haveDefaultWO = false;
                let haveDefaultTI = false;
                let haveMachine = false;

                self.defaultQueryWO = null;
                self.defaultQueryWOId = null;
                self.defaultQueryTI = null;
                self.defaultQueryTIId = null;
                self.machineQuery = null;
                self.machineQueryId = null;
                self.defaultQueryId = null;

                self.savedQueriesWO = [];
                self.savedQueriesTI = [];

                self.haveSupervisedDefault = false;

                // Work Order
                let tempQueries = data.data.woList;
                if (tempQueries && tempQueries.length > 0) {
                    self.savedQueriesWO = tempQueries.map(item => {
                        let queryDetails = JSON.parse(item.conditions);
                        let newq = {
                            "id":                item.id,
                            "name":              item.name,
                            "isDefault":         item.qDefault,
                            "conditions":        queryDetails.conditions,
                            "queryType":         "SFE_WO",
                            "savePublic":        item.savePublic,
                            "securityGroups":    item.securityGroups ? item.securityGroups : [],
                            "loginIds":          item.loginIds ? item.loginIds : [],
                            "supervisedLoginId": item.supervisedLoginId,
                            "ownerId":           item.ownerId
                        };
                        return newq;
                    });

                    let defQuery = self.savedQueriesWO.find(qry => qry.isDefault == "T" &&
                        (qry.ownerId == this.userData.loginId ||
                            qry.loginIds.some(id => id.loginid == this.userData.loginId)));
                    if (!defQuery) {
                        defQuery = self.savedQueriesWO.find(qry => qry.isDefault == "T");
                    }
                    if (defQuery) {
                        self.defaultQueryWO = defQuery;
                        self.defaultQueryWOId = defQuery.id;
                        if (self.queryType === "SFE_WO") {
                            self.currentQuery = lodash.cloneDeep(self.defaultQueryWO);
                            self.currentQueryId = defQuery.id;
                            self.selectQueryId = defQuery.id;
                            self.defaultQueryId = self.defaultQueryWOId;
                        }
                        haveDefaultWO = true;
                        if (self.defaultQueryWO.supervisedLoginId == "T") {
                            self.haveSupervisedDefault = true;
                        }
                    }
                }
                // Traceable Items
                tempQueries = data.data.tiList;
                if (tempQueries && tempQueries.length > 0) {
                    for (var item of tempQueries) {
                        let queryDetails = JSON.parse(item.conditions);
                        var newq = {
                            "id":                item.id,
                            "name":              item.name,
                            "isDefault":         item.qDefault,
                            "conditions":        queryDetails.conditions,
                            "queryType":         "SFE_TI",
                            "isMachine":         (item.qMachine === 'T'),
                            "savePublic":        item.savePublic,
                            "securityGroups":    item.securityGroups ? item.securityGroups : [],
                            "loginIds":          item.loginIds ? item.loginIds : [],
                            "supervisedLoginId": item.supervisedLoginId,
                            "ownerId":           item.ownerId

                        };
                        self.savedQueriesTI.push(newq);

                        if (newq.isMachine) {
                            self.machineQuery = newq;
                            self.machineQueryId = newq.id;
                            haveMachine = true;
                        }
                    }
                    if (haveMachine && self.queryType === "SFE_TI") {
                        self.currentQuery = lodash.cloneDeep(self.machineQuery);
                        self.currentQueryId = self.machineQueryId;
                        self.selectQueryId = self.machineQueryId;
                    }

                    let defQuery = self.savedQueriesTI.find(qry => qry.isDefault == "T" &&
                        (qry.ownerId == this.userData.loginId ||
                            qry.loginIds.some(id => id.loginid == this.userData.loginId)));
                    if (!defQuery) {
                        defQuery = self.savedQueriesTI.find(qry => qry.isDefault == "T");
                    }
                    if (defQuery) {
                        self.defaultQueryTI = defQuery;
                        self.defaultQueryTIId = defQuery.id;
                        if (self.queryType === "SFE_TI") {
                            self.currentQuery = lodash.cloneDeep(self.defaultQueryTI);
                            self.currentQueryId = defQuery.id;
                            self.selectQueryId = defQuery.id;
                            self.defaultQueryId = self.defaultQueryTIId;
                            if (self.defaultQueryTI.supervisedLoginId == "T") {
                                self.haveSupervisedDefault = true;
                            }
                        }
                        haveDefaultTI = true;
                    }
                }
                self.setLocalType(self.queryType);

                if (eid || eid === 0) {
                    self.selectQueryId = eid;
                    self.currentQuery = self.getSavedQueryById(eid);
                    self.currentQueryId = eid;
                }

                if (self.currentQuery) {
                    self.prepareUIFields();
                }

                if (self.initialSetup) {
                    self.initialSetup = false;
                    let status = [ (haveDefaultWO ? 'T' : 'F'), (haveDefaultTI ? 'T' : 'F'), (haveMachine ? 'T' : 'F') ];
                    self.myScope.$emit("QUERYPOP_READY", status);
                }

                if (data.data.securityGroupList) {
                    self.prepareAllowedSecGrpList(data.data.securityGroupList);
                }
            }
        });
    }

    onChangeOfSavedQueryDropdown() {
        $log.info("onChangeOfSavedQueryDropdown");
        //this.defaultUiFields();
        this.clearFilters();
        $log.info("selectQueryId: " + this.selectQueryId);
        this.currentQuery = this.getSavedQueryById(this.selectQueryId);
        if (this.currentQuery) {
            this.currentQueryId = this.currentQuery.id;
            this.prepareUIFields();
        }
        // this.triggerDependencyChangesForQuantityViewUiFields();
        //let unusefulVar = this.currentQuery.isDefault ? this.updateDefaultQueryVars(true) : this.updateDefaultQueryVars(false);
        //this.runQuery(this.currentQuery);
    }

    openSaveQueryModal() {
        let isValid = false;
        try {
            isValid = this.validateQueryBuilderRequiredFields();
        } catch (e) {
            console.log('some error while validating query builder');
        }
        if (!isValid) {
            this.warningMessage = this.vari[0].ENTER_REQUIRED_FIELDS;
            angular.element('#qpWarningMess').modal('show');
            return;
        }

        this.currentQuery = this.getSavedQueryById(this.currentQueryId);
        if (!this.currentQuery) {
            this.currentQuery = {
                "isDefault":         "F",
                "queryType":         "SFE_WO",
                "savePublic":        "F",
                "securityGroups":    [],
                "loginIds":          [],
                "supervisedLoginId": "F",
                "ownerId":           this.userData.loginId
            };
        }
        this.prepareSecGrpAcIdsSelection();

        this.saveQueryReadOnly = this.currentQuery.ownerId != this.userData.loginId;

        angular.element('#SaveQueryModal').modal('show');
    }

    openDeleteQueryModal() {
        if (this.currentQueryId || this.currentQueryId === 0) {
            angular.element('#DeleteQueryModal').modal('show');
        }
    }

    saveQuery() {
        let crit = this.captureConditions();

        let mdef = this.markMachine ? "T" : "F";

        let equery;
        if (mdef !== "T") {
            equery = this.getSavedQueryByName(this.currentQuery.name);
        }

        let q = {
            "conditions": crit
        };

        let qId = 0;
        if (equery) {
            qId = equery.id;
        }

        var params = {
            "id":                qId,
            "name":              this.currentQuery.name,
            "queryType":         this.queryType,
            "qDefault":          this.currentQuery.isDefault,
            "conditions":        JSON.stringify(q),
            "savePublic":        this.currentQuery.savePublic,
            "supervisedLoginId": this.currentQuery.supervisedLoginId,
            "securityGroups":    this.prepareSecGrpsForDbSave(),
            "loginIds":          this.prepareLoginIdsForDbSave()
        };

        var self = this;

        if (mdef === 'T') {
            params = {
                "name":       this.currentQuery.name,
                "conditions": JSON.stringify(q)
            };
            this.dataService.saveSFMachineQuery(params).then(data => {
                $log.info('Received: ', data);
                self.querySaveComplete = data.data.success;
                self.getUserSavedQueries(this, 0);
            });
        } else {
            this.dataService.saveSFUserQuery(params).then(data => {
                $log.info('Received: ', data);
                self.querySaveComplete = true;
                var savedId = data.data.id;
                $log.info("savedId: " + savedId);
                self.getUserSavedQueries(this, savedId);
            });
        }
    }

    deleteQuery() {
        let self = this;
        let selectQuery = this.getSavedQueryById(this.currentQuery.id);
        if (selectQuery.isMachine) {
            this.dataService.deleteSFMachineQuery().then(data => {
                if (data.data.success) {
                    console.log('query deleted successfully');
                }
                self.getUserSavedQueries(self);
            });
        } else {
            let params = {
                "id":        this.currentQuery.id,
                "queryType": this.queryType
            };
            this.dataService.deleteUserQuery(params).then(data => {
                console.log('query deleted successfully');
                self.getUserSavedQueries(self);
            });
        }
    }

    getSavedQueryByName(name) {
        let savedQ = this.savedQueries.find(function (q) {
            return q.name === name;
        });
        return lodash.cloneDeep(savedQ);
    }

    getSavedQueryById(eid) {
        let woQ = this.savedQueriesWO.find(function (q) {
            return q.id === eid;
        });

        let tiQ = this.savedQueriesTI.find(function (q) {
            return q.id === eid;
        });

        if (woQ) {
            return lodash.cloneDeep(woQ);
        } else {
            return lodash.cloneDeep(tiQ);
        }
    }

    getBlankQuery() {
        let query = {
            "id":        -1,
            "name":      "blank",
            "isDefault": "F"
        };
        query.conditions = [];
        this.defaultQuery = query;
        this.defaultQueryId = -1;
    }

    changeQueryType() {
        $log.info("changeQueryType: " + this.queryType);
        if (this.queryType == 'SFE_WO' && this.showGroupOp == 'T') {
            parentScope.domain.setQueryType('SFE_WO_ROUTE');
        } else {
            parentScope.domain.setQueryType(this.queryType);
        }
        parentScope.domain.setGroupOp(this.showGroupOp);
        parentScope.saveSessionVars();
        this.currentQueryId = null;
        this.currentQuery = null;
        this.selectQueryId = null;
        this.setLocalType(this.queryType, true);
        this.clearFilters();
    }

    getColumnById(cid) {
        return this.columns.find(function (o) {
            return o.id == cid;
        });
    }

    onColumnChange(bindValue, id) {
        let menu = this.lookUpUIElementById[id];
        let oid = menu.dataSource[menu.bindValue];
        $log.info("onColumnChange.oid = " + oid);
        let field = this.getColumnById(oid);
        let ogName = field.opGroup;
        $log.info("ogName: " + ogName);
        this.lookUpUIElementById[id + 1].dropdownselection = "op" + ogName;
        let opmenu = this.lookUpUIElementById[id + 1];
        if (opmenu && opmenu.dataSource) {
            opmenu.dataSource[opmenu.bindValue] = 0;
        }
        let valField = this.lookUpUIElementById[id + 2];
        valField.elementType = "QBinput";
        valField.defaultValue = "";
        valField.dataSource[valField.bindValue] = "";
    }

    getOpById(oid) {
        var iter = this.ops.values();
        var arr;
        while ( (arr = iter.next().value) ) {
            var op = arr.find(function (o) {
                return o.id === oid;
            });
            if (op) {
                return op;
            }
        }
    }

    onOperationChange(bindValue, id) {
        let column = this.lookUpUIElementById[id - 1];
        let menu = this.lookUpUIElementById[id];
        let oid = menu.dataSource[menu.bindValue];
        $log.info("onOperationChange.oid = " + oid);
        if (oid) {
            let op = this.getOpById(oid);
            var element = this.lookUpUIElementById[id + 1];
            if (op.valAllowed == "F") {
                element.isReadOnly = true;
                element.dataSource[element.bindValue] = "";
                element.elementType = "QBinput";
            } else {
                element.isReadOnly = false;
                if (column && element) {
                    let columnId = column.dataSource[column.bindValue];
                    let columnField = this.getColumnById(columnId);
                    if (columnField && columnField.name === 'Work Order' && op && op.name === 'Contained in List') {
                        this.doFocus(element.id);
                    }
                }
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
    }

    addCondition() {
        var self = this;
        $log.info('addCondition:counter: ', this.counter);
        this.bindCounter++;
        let columnField = {
            "id":                this.counter++,
            "elementType":       "dropdownOper",
            "isRequired":        false,
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "colsrc",
            "dataSource":        this.colsrc,
            "dropdownselection": "columns",
            "bindValue":         "column" + this.bindCounter,
            "displayLabelID":    "COLUMN_ELEMENT",
            "width":             'col-xs-12 col-sm-6 col-md-3 col-sm-2',
            "ngChangeEventName": "onColumnChange"
        };
        columnField.ngChangeEvent = (bindValue, id) => {
            self.onColumnChange(bindValue, id);
        };
        this.queryView.push(columnField);

        let operationField = {
            "id":                this.counter++,
            "elementType":       "dropdownOper",
            "isRequired":        false,
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "opsrc",
            "dataSource":        this.opsrc,
            "dropdownselection": "",
            "bindValue":         "operation" + this.bindCounter,
            "displayLabelID":    "OP_ELEMENT",
            "width":             'col-xs-12 col-sm-6 col-md-4 col-sm-2',
            "ngChangeEventName": "onOperationChange"
        };
        operationField.ngChangeEvent = (bindValue, id) => {
            self.onOperationChange(bindValue, id);
        };
        this.queryView.push(operationField);

        let criteriaField = {
            "id":               this.counter++,
            "elementType":      "QBinput",
            "isVisible":        true,
            "isReadOnly":       false,
            "isRequired":       false,
            "showLabel":        true,
            "drawRedBorder":    false,
            "dataSourceName":   "valsrc",
            "dataSource":       this.valsrc,
            "bindValue":        "criteria" + this.bindCounter,
            "displayLabelID":   "CRITERIA",
            "width":            'col-xs-12 col-sm-6 col-md-5 col-sm-2',
            "ngClickEventName": "deleteCondition"
        };
        criteriaField.ngClickEvent = (id) => {
            self.deleteCondition(id);
        };
        criteriaField.ngEnterEvent = (id) => {
            self.onCriteriaChange(id);
        };
        criteriaField.ngTabEvent = (id) => {
            self.onCriteriaChange(id);
        };
        this.queryView.push(criteriaField);

        //    this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
        //let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
        //this.assignUILayoutDataSources(this.queryView);
        this.lookUpUIElementById = super.createAndLoadLookUpMap([ this.queryView ]);
        $log.info('addCondition:counter: ', this.counter);
    }

    isCriteriaElement(element) {
        return element && element.bindValue && element.bindValue.startsWith("criteria");
    }

    removeElement(element) {
        let bindCount = element.bindValue.split("criteria")[1];
        bindCount = Number.parseInt(bindCount);
        if ( !Number.isNaN(bindCount)) {
            const probableElement = [
                "column" + bindCount,
                "operation" + bindCount,
                "criteria" + bindCount,
            ];
            this.queryView = this.queryView.filter(queryElement => !probableElement.includes(queryElement.bindValue));
            this.lookUpUIElementById = super.createAndLoadLookUpMap([ this.queryView ]);
            $log.info('removeCondition: bind index: ', bindCount);
        }
    }

    prepareUIFields() {
        $log.info("prepareUIFields");

        let column = {
            // id: this.counter++,
                "elementType":       "dropdownOper",
                "displayLabelID":    "BLANK",
                "isRequired":        false,
                "isVisible":         true,
                "isReadOnly":        false,
                "datasourceName":    "colsrc",
                "dropdownselection": "columns",
                "width":             'col-xs-12 col-sm-6 col-md-3 col-sm-2',
                // bindValue: "column" + this.bindCounter,
                "ngChangeEventName": "onColumnChange"
            },
            operation = {
                // id: this.counter++,
                "elementType":       "dropdownOper",
                "displayLabelID":    "BLANK",
                "isRequired":        false,
                "isVisible":         true,
                "isReadOnly":        false,
                "dataSourceName":    "opsrc",
                "width":             'col-xs-12 col-sm-6 col-md-4 col-sm-2',
                //dropdownselection: "ops",
                // bindValue: "operation" + this.bindCounter,
                "ngChangeEventName": "onOperationChange",
            },
            criteria = {
                // id: this.counter++,
                //elementType: "QBinput",
                "displayLabelID":   "CRITERIA",
                "isVisible":        true,
                "isReadOnly":       false,
                "showLabel":        true,
                "isRequired":       false,
                "drawRedBorder":    false,
                "width":            'col-xs-12 col-sm-6 col-md-5 col-sm-2',
                // bindValue: "criteria" + this.bindCounter,
                "ngClickEventName": "deleteCondition"
            };

        this.queryView = [];
        this.counter = 1;
        this.bindCounter = 0;

        var self = this;

        if (this.currentQuery && this.currentQuery.conditions) {
            this.currentQuery.conditions.forEach(function (item, index) {
                self.bindCounter++;

                $log.info("columnValue: " + item.columnValue);
                let columnField = angular.copy(column);
                columnField.id = self.counter++;
                columnField.bindValue = "column" + self.bindCounter;
                columnField.defaultValue = item.columnValue;
                columnField.dataSource = self.colsrc;
                columnField.dataSource[columnField.bindValue] = columnField.defaultValue;
                columnField.ngChangeEvent = (bindValue, id) => {
                    self.onColumnChange(bindValue, id);
                };

                let field = self.getColumnById(item.columnValue);
                let opGroup = "op" + field.opGroup;
                $log.info("prepareUIFields opGroup: " + opGroup);

                let operationField = angular.copy(operation);
                operationField.id = self.counter++;
                operationField.dropdownselection = opGroup;
                operationField.bindValue = "operation" + self.bindCounter;
                operationField.defaultValue = String(item.operationValue);
                operationField.dataSource = self.opsrc;
                operationField.dataSource[operationField.bindValue] = operationField.defaultValue;
                operationField.ngChangeEvent = (bindValue, id) => {
                    self.onOperationChange(bindValue, id);
                };

                let op = self.getOpById(item.operationValue);
                $log.info("prepareUIFields op: " + op);

                let criteriaField = angular.copy(criteria);
                criteriaField.id = self.counter++;
                criteriaField.bindValue = "criteria" + self.bindCounter;
                criteriaField.dataSource = self.valsrc;
                criteriaField.ngEnterEvent = (id) => {
                    self.onCriteriaChange(id);
                };
                criteriaField.ngTabEvent = (id) => {
                    self.onCriteriaChange(id);
                };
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
                    case "textfind":
                        criteriaField.elementType = "QBfindtext";
                        break;
                    case "textfindmru":
                        criteriaField.elementType = "QBfindtext";
                        break;
                    default:
                        criteriaField.elementType = "QBinput";
                        break;
                }
                switch (op.valType) {
                    case "listtext":
                    case "listtextfind":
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
                    default:
                        if (op.valAllowed == "T") {
                            criteriaField.defaultValue = item.criteriaValue[0];
                        } else {
                            criteriaField.defaultValue = "";
                        }
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                }
                criteriaField.ngClickEvent = (id) => {
                    self.deleteCondition(id);
                };
                if (item.criteriaValue) {
                    $log.info("criteriaField.length: " + item.criteriaValue.length);
                }
                self.queryView.push(columnField);
                self.queryView.push(operationField);
                self.queryView.push(criteriaField);
            });
        }
        //this.assignUILayoutDataSources(this.queryView);
        this.lookUpUIElementById = super.createAndLoadLookUpMap([ this.queryView ]);
    }

    cancelQuery() {
        angular.element("#queryPopupModal").modal("hide");
    }

    deleteCondition(id) {
        var index = -1;
        var i;
        for (i in this.queryView) {
            if (this.queryView[i].id == id) {
                index = i;
                break;
            }
        }

        if (index !== -1) {
            for (var j = index - 2; j <= index; j++) {
                if (this.queryView[j].dataSource && this.queryView[j].bindValue) {
                    delete this.queryView[j].dataSource[this.queryView[j].bindValue];
                }
            }
            this.queryView.splice(index - 2, 3);
        }
    }

    clearFilters() {
        $log.info("clear");
        try {
            while (this.queryView.length) {
                this.deleteCondition(this.queryView[2].id);
            }
        } catch (e) {
            // do nothing. this catch block is added so that the app doesnt break.
        }
        this.counter = 1;
        this.addCondition();
    }

    applyQuery() {
        $log.info("applyQuery");
        if (this.validateQueryBuilderRequiredFields()) {
            var params = { "queryType": this.queryType };
            $log.info("applyQuery: " + params);
            var crit = this.captureConditions();
            let q = {
                "conditions": crit
            };
            //Add other modules with Active status here &&
            params.showGroupOp = this.showGroupOp;
            params.rStatus = this.isStatusActive;
            params.conditions = JSON.stringify(q);
            this.loadData(params);
            angular.element("#queryPopupModal").modal("hide");
        }
    }

    runQuery(query) {
        var params = { "queryType": this.queryType };
        let q = {
            "conditions": query.conditions
        };
        params.conditions = JSON.stringify(q);
        this.loadData(params);
    }

    loadData(params) {
        $log.info("loadData called");
        parentScope.loadFunction.call(parentScope, params);
    }

    captureConditions() {
        $log.info("captureConditions");
        let conditions = [];
        let delim = "[" + this.dataService.getListDelimiters() + "]";
        $log.info("delim: " + delim);
        let sreg = new RegExp(delim);
        $log.info("sreg: " + sreg);

        let self = this;

        let tempCondition = {};
        this.queryView.forEach(function (element, index) {
            let key = null;
            switch (index % 3) {
                case 0:
                    key = "columnValue";
                    if (element.dataSource && element.dataSource[element.bindValue]) {
                        tempCondition[key] = element.dataSource[element.bindValue];
                    }
                    break;
                case 1:
                    key = "operationValue";
                    if (element.dataSource && element.dataSource[element.bindValue]) {
                        tempCondition[key] = element.dataSource[element.bindValue];
                    }
                    break;
                case 2:
                    {
                        key = "criteriaValue";
                        let op = self.getOpById(tempCondition.operationValue);
                        if (op.valAllowed == "T") {
                            switch (op.valType) {
                                case "listtext":
                                case "listtextmru":
                                case "listtextfind":
                                case "listtextfindmru":
                                    {
                                        let result = [];
                                        let str = element.dataSource[element.bindValue];
                                        $log.info("str: " + str);
                                        let temp = str.split(sreg);
                                        temp.forEach(function (s) {
                                            $log.info("s: " + s);
                                            if (s.trim()) {
                                                result.push(s.trim());
                                            }
                                        });
                                        tempCondition[key] = result;
                                    }
                                    break;
                                case "doubledate":
                                    tempCondition[key] = [ self.dateToFrmtDate(element.dataSource[element.bindValue]) ];
                                    tempCondition[key].push(self.dateToFrmtDate(element.dataSource[element.bindValue2]));
                                    break;
                                case "doublenumber":
                                    tempCondition[key] = [ (element.dataSource[element.bindValue]) ];
                                    tempCondition[key].push(element.dataSource[element.bindValue2]);
                                    break;
                                case "date":
                                    {
                                        let tdate = element.dataSource[element.bindValue];
                                        let tstr = self.dateToFrmtDate(tdate);
                                        tempCondition[key] = [ tstr ];
                                    }
                                    break;
                                case "choicemulti":
                                    tempCondition[key] = element.dataSource[element.bindValue];
                                    break;
                                default:
                                    tempCondition[key] = [ (element.dataSource[element.bindValue]) ];
                                    break;
                            }
                        }

                        conditions.push(tempCondition);
                        tempCondition = {};
                    }
                    break;
                default:
                    break;
            }
        });

        $log.info("captureConditions: " + JSON.stringify(conditions));
        return conditions;
    }

    validateQueryBuilderRequiredFields() {
        $log.info("validateQueryBuilderRequiredFields");
        let isValid = true;
        let dateRegExp = new RegExp('^[01]\\d/[0123]\\d/\\d\\d\\d\\d$');
        $log.info("validate dateRegExp: " + dateRegExp);
        try {
            let queryConditions = this.captureConditions();
            let columnValue;
            let operationValue;
            let criteriaValue;
            $log.info("queryConditions.length: " + queryConditions.length);
            validate:
            for (let i = 0; i < queryConditions.length; i++) {
                columnValue = queryConditions[i].columnValue;
                $log.info("columnValue: " + columnValue);
                operationValue = queryConditions[i].operationValue;
                $log.info("operationValue: " + operationValue);
                criteriaValue = queryConditions[i].criteriaValue;
                $log.info("criteriaValue: " + criteriaValue);

                if (!columnValue) {
                    isValid = false;
                    break;
                }
                if (!operationValue) {
                    isValid = false;
                    break;
                }
                let operation = this.getOpById(operationValue);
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
                            if (!criteriaValue[0]) {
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
            } //for each condition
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
            this.warningMessage = this.vari[0].ENTER_REQUIRED_FIELDS;
            angular.element('#qpWarningMess').modal('show');
        }
        return isValid;
    }

    runDefault(doRun) {
        $log.info("sfeQueryPopup.runDefault: " + doRun);
        $log.info("queryType: " + parentScope.domain.getQueryType());
        if (doRun === 'T') {
            this.clearFilters();
            this.currentQueryId = null;
            if (this.queryType === 'SFE_WO' && this.defaultQueryWO) {
                // WO
                this.currentQuery = lodash.cloneDeep(this.defaultQueryWO);
                this.currentQueryId = this.currentQuery.id;
                this.selectQueryId = this.currentQuery.id;
                this.runQuery(this.currentQuery);
                this.prepareUIFields();
            }
            if (this.queryType === 'SFE_TI') {
                if (this.machineQuery) {
                    this.currentQuery = lodash.cloneDeep(this.machineQuery);
                } else if (this.defaultQueryTI) {
                    this.currentQuery = lodash.cloneDeep(this.defaultQueryTI);
                }
                this.currentQueryId = this.currentQuery.id;
                this.selectQueryId = this.currentQuery.id;
                this.runQuery(this.currentQuery);
                this.prepareUIFields();
            }
        }
    }

    prepareAllowedSecGrpList(securityGroupList) {
        this.allowedSecurityGroups = securityGroupList.map(row => {
            row.label = row.securityGroup;
            return row;
        });
    }

    prepareSecGrpAcIdsSelection() {
        this.selectedSecurityGroups = [];
        if (this.allowedSecurityGroups && this.allowedSecurityGroups.length > 0) {
            if (this.allowedSecurityGroups.length == 1) {
                this.isSingleSecGrp = true;
                this.selectedSecurityGroups.push(this.allowedSecurityGroups[0]);
            } else {
                this.isSingleSecGrp = false;
                this.selectedSecurityGroups = this.allowedSecurityGroups.filter((row) => {
                    return this.currentQuery.securityGroups.some((elem) => elem.acSecurityGroupPk == row.acIdSecGrpPk);
                });
            }
        }
        this.loginIdOptions = this.currentQuery.loginIds ? lodash.cloneDeep(this.currentQuery.loginIds) : [];
    }

    findLoginId () {
        let params = {
            "supervisor": this.userData.loginId
        };
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, true, params);
    }

    loginIdFindFormGridClickOK (rows) {
        angular.element('#loginIdQuery').modal('hide');
        this.addLoginIds(rows);
    }

    addLoginIds(loginIds) {
        loginIds.forEach(newId => {
            let index = this.loginIdOptions.findIndex(id => id.loginid == newId.loginId);
            if (index == -1) {
                this.loginIdOptions.push({
                    "loginid":   newId.loginId,
                    "firstName": newId.firstName,
                    "lastName":  newId.lastName
                });
            }
        });
    }

    removeLoginIds() {
        let warningMessage = this.getVariMessage("DELETE_REC_YES_NO");
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.loginIdOptions = this.loginIdOptions.filter(option =>
                        !this.selectedLoginIds.includes(option.loginid));
                }
            });
    }

    markAsDefaultDisabled() {
        return this.saveQueryReadOnly || (this.haveSupervisedDefault && this.currentQueryId != this.defaultQueryId);
    }

    savePublicChanged() {
        if (this.currentQuery.savePublic == "F") {
            if (this.allowedSecurityGroups.length > 1) {
                this.selectedSecurityGroups = [];
            }
        }
    }

    supervisedLoginIdChanged() {
        if (this.currentQuery.supervisedLoginId == "F") {
            this.loginIdOptions = [];
        }
    }

    prepareLoginIdsForDbSave() {
        if (this.loginIdOptions) {
            return this.loginIdOptions.map(id => id.loginid);
        }
        return [];
    }

    prepareSecGrpsForDbSave() {
        if (this.selectedSecurityGroups) {
            return this.selectedSecurityGroups.map(secGrp => secGrp.acIdSecGrpPk);
        }
        return [];
    }

    nameChanged() {
        let name = this.currentQuery.name;
        let existing = this.getSavedQueryByName(name);
        if (!existing) {
            this.currentQuery.isDefault = "F";
        } else {
            this.currentQuery = existing;
        }

        this.prepareSecGrpAcIdsSelection();
        this.saveQueryReadOnly = this.currentQuery.ownerId != this.userData.loginId;
    }

    onCriteriaChange(id) {
        let column = this.lookUpUIElementById[id - 2];
        let operation = this.lookUpUIElementById[id - 1];
        let criteriaField = this.lookUpUIElementById[id];
        if (column && operation && criteriaField) {
            let columnId = column.dataSource[column.bindValue];
            let columnField = this.getColumnById(columnId);
            let operationId = operation.dataSource[operation.bindValue];
            let operationField = this.getOpById(operationId);
            if (columnField && columnField.name === 'Work Order' && operationField && operationField.name === 'Contained in List') {
                criteriaField.defaultValue = criteriaField.dataSource[criteriaField.bindValue] + ',';
                criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
            }
        }
    }

    doFocus(focusId) {
        if (focusId) {
            $('#' + focusId).focus();
        }
    }
}

export function defaultSFEQueryPopup(pageScope, doRun) {
    $log.info("defaultSFEQueryPopup");
    parentScope = pageScope;
    qpc.setLocalType(parentScope.domain.getQueryType());
    qpc.runDefault(doRun);
}

export function openSFEQueryPopup(pageScope) {
    $log.info("openSFEQueryPopup");
    parentScope = pageScope;
    angular.element("#queryPopupModal").modal("show");
}

export default SFEQueryPopupController;