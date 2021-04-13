// LINT_TAG 580C424ABCE9D927F6B2C205018742CFD1FC51C61048672E1A3B767CFA36B6D9
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

import { openBinLocationFindForm } from '../../common/binLocationFindForm/binLocationFindForm.controller';
import { openCategoryCodeFindForm } from '../../common/categoryCodeFindForm/categoryCodeFindForm.controller';
import { openCaCodeFindForm } from '../../common/caCodeFindForm/caCodeFindForm.controller';
import { openCauseCodeFindForm } from '../../common/causeCodeFindForm/causeCodeFindForm.controller';
import { openContractFindForm } from '../../common/contractFindForm/contractFindForm.controller';
import { openDefectCodeFindForm } from '../../common/defectCodeFindForm/defectCodeFindForm.controller';
import { openDefectLocationFindForm } from '../../common/defectLocationFindForm/defectLocationFindForm.controller';
import { openDispositionCodeFindForm } from '../../common/dispositionCodeFindForm/dispositionCodeFindForm.controller';
import { openFactoryFindForm } from '../../common/factoryFindForm/factoryFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openPartGroupFindForm } from '../../common/partGroupFindForm/partGroupFindForm.controller';
import { openPersonnelIdFindForm } from '../../common/personnelIdFindForm/personnelIdFindForm.controller';
import { openPoNumberFindForm } from '../../common/poNumberFindForm/poNumberFindForm.controller';
import { openProcedureCodeFindForm } from '../../common/procedureCodeFindForm/procedureCodeFindForm.controller';
import { openProcessCodeFindForm } from '../../common/processCodeFindForm/processCodeFindForm.controller';
import { openProductGroupFindForm } from '../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProgramFindForm } from '../../common/programFindForm/programFindForm.controller';
import { openProjectFindForm } from '../../common/projectFindForm/projectFindForm.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openSkillLevelFindForm } from '../../common/skillLevelFindForm/skillLevelFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openWorkCenterFindForm } from '../../common/workCenterFindForm/workCenterFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { openDMCategoryFindForm } from '../../common/dmCategoryFindForm/dmCategoryFindForm.controller';
import { openkeywordFindForm } from '../../common/keywordFindForm/keywordFindForm.controller';
import { openProductSubGroupFindForm } from '../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openAssetFamilyFindForm } from '../../common/assetFamilyFindForm/assetFamilyFindForm.controller';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { openWorkShiftFindForm } from '../../common/workShiftFindForm/workShiftFindForm.controller';
// var qbContext;
var qbc;

class QueryBuilderController extends ComponentController {
    constructor(dataService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super('QueryBuilderController', dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.$timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.defaultQueryId = null;
        this.defQuery = null;
        this.isDefault = 'F';
        this.ogDefaults = {};
        this.colsrc = {};
        this.columns = [];
        this.quickFields = [];
        this.colsrc.columns = this.columns;
        this.colsrc.quickFields = this.quickFields;
        this.ops = new Map(); // group name, then array of operations for that group
        this.opsrc = {};
        this.valsrc = {};
        this.relsrc = {};
        this.queryView = [];
        this.isQueryBuilderExpanded = false;
        this.rowCounter = 0;
        this.counter = 1;
        this.showActive = false;
        this.isQueryViewOnly = false;
        this.internalUser = (this.userData.restrictSupplier == null && this.userData.restrictCustomer == null ? true : false);
        this.queryType = null;
        this.useDefault = true;
        this.showList = true;
        this.quickFindCol = null;
        this.findFormLoad = {};
        this.delim = "[" + this.dataService.getListDelimiters() + "]";
        $log.info("delim: " + this.delim);
        this.sreg = new RegExp(this.delim);
        $log.info("sreg: " + this.sreg);

        this.sortableOptionsQueryView = {
            "connectWith": '#QueryParentId .tipitem',
            'ui-floating': true,
            "stop":        (e, ui) => {
                var logEntry = this.queryView.map(function (i) {
                    return i.id;
                }).join(', ');
            }
        };

        this.qbContext = {};
        var self1 = this;
        qbc = this;

        this.vari = this.dataService.returnLanguage();
        if (this.vari) {
            this.lang = this.vari[0];
            this.buildRelations(this);
        } else {
            $scope.$on('LANGUAGE_READY', function () {
                self1.vari = self1.dataService.returnLanguage();
                self1.lang = self1.vari[0];
                self1.buildRelations(self1);
            });
        }
        $scope.$on('UPDATE_LANG', function() {
            self1.vari = self1.dataService.returnLanguage();
            self1.lang = self1.vari[0];
            self1.buildRelations(self1);
        });

        $scope.$on('PREP_QUERYBUILDER', function(event, arg) {
            $log.info("PREP_QUERYBUILDER event: ", event);
            self1.qbContext = arg;

            if ( self1.qbContext.queryType ) {
                self1.getSetup();
            }
        });
        $log.info("Ready to receive prep_querybuilder");
        $log.info("Broadcast for SEND_QB_PREP");
        $scope.$emit("SEND_QB_PREP", "ready");
        if (this.qbContext.disableQuickFind) {
            angular.element( '#queryBuildTab' ).trigger( 'click' );
        } else {
            angular.element( '#queryFindTab' ).trigger( 'click' );
        }

        this.allowedSecurityGroups = [];
        this.selectedSecurityGroups = [];
        this.isSingleSecGrp = false;
        this.showSavePublicQueryOption = false;
        this.dropdownSettings = {
            "scrollableHeight": '150px',
            "scrollable":       true,
            "showCheckAll":     false,
            "showUncheckAll":   false,
            "checkBoxes":       true
        };
    }

    buildRelations(self) {
        $log.info("buildRelations", self.vari[0].ALL_MET);
        self.relsrc.relations = [];
        self.relsrc.relations.push({ "id": "OR", "name": self.vari[0].ANY_MET });
        self.relsrc.relations.push({ "id": "AND", "name": self.vari[0].ALL_MET });
    }

    getSpace(row) {
        return "{'margin-left':'" + (row.level * 20) + "px'}";
    }

    assignDefaultValues() {
        this.selectedSecurityGroups = [];
        this.newQuery.savePublic = false;
        this.showSavePublicQueryOption = false;
        this.newQuery.allowedSecurityGroups = angular.copy(this.allowedSecurityGroups);
        if (this.newQuery.allowedSecurityGroups && this.newQuery.allowedSecurityGroups.length > 0) {
            this.showSavePublicQueryOption = true;
            if (this.newQuery.allowedSecurityGroups.length == 1) {
                this.isSingleSecGrp = true;
                this.selectedSecurityGroups.push(this.newQuery.allowedSecurityGroups[0]);
            }
        }
    }

    addQuery() {
        $log.info("addQuery");
        this.newQuery = { "id":        0,
            "name":      "",
            "isDefault": 'F',
            "details":   {}
        };
        this.addGroup();
        this.showList = false;
        this.assignDefaultValues();
    }

    clearSelectedGroups() {
        if (!this.newQuery.savePublic) {
            if (this.newQuery.allowedSecurityGroups.length > 1) {
                this.selectedSecurityGroups = [];
            }
        }
    }

    editQuery(query) {
        $log.info("editQuery: ", query);
        this.newQuery = angular.copy(query);
        this.prepareUIFields(this.newQuery);
        this.showList = false;
        this.showSavePublicQueryOption = false;
        this.newQuery.savePublic = query.savePublic;
        this.newQuery.allowedSecurityGroups = angular.copy(this.allowedSecurityGroups);
        this.selectedSecurityGroups = this.newQuery.allowedSecurityGroups.filter((row) => {
            return query.securityGroups.some((elem) => elem.acSecurityGroupPk == row.acIdSecGrpPk);
        });
        if (this.allowedSecurityGroups && this.allowedSecurityGroups.length > 0) {
            this.showSavePublicQueryOption = true;
            if (this.allowedSecurityGroups.length == 1) {
                this.isSingleSecGrp = true;
            }
        }
    }

    quickFind() {
        $log.info("quickFind", this);
        let crit = {
            "relation":   "AND",
            "conditions": []
        };
        let condition = {};
        let element = this.lookUpUIElementById[-3];
        condition.columnValue = element.dataSource[element.bindValue];
        element = this.lookUpUIElementById[-2];
        condition.operationValue = element.dataSource[element.bindValue];
        let op = this.getOpById(condition.operationValue);
        if ( op.valAllowed == "T" ) {
            element = this.lookUpUIElementById[-1];
            condition.criteriaValue = this.captureValue(this, element, op);
            if (!this.validateCriteriaValueBasedOnValidationType(op.valType, condition.criteriaValue, op.name)) {
                this.warningMessage = this.vari[0].QUERY_CRIT_REQUIRED;
                angular.element('#warningMess').modal('show');
                return;
            }
        }
        crit.conditions.push(condition);
        let query = {};
        query.id = 0;
        query.name = 'quickFind';
        query.details = crit;

        this.runQuery(query, 'QF');
    }

    clearQuickFind() {
        $log.info("clearQuickFind");
        // This is a reset to initial state, not really a clear.

        this.qbContext.ctx.domain.qfQuery = null;
        this.colsrc["column-1"] = this.firstQuick;
        this.opsrc["operation-1"] = "";
        this.valsrc["criteria-1"] = "";

        this.onColumnChange("column-1", -3);

        this.selectQueryId = "";
        if (this.qbContext && this.qbContext.addCol && this.qbContext.addCol.gtTypeStockroom && this.userData.consolidatedSecurityGroup.allowCombAccessToTooltypes == 'T') {
            // clear type/stockroom fields
            this.qbContext.addCol.gtTypeStockroom.gtType = '';
            this.qbContext.addCol.gtTypeStockroom.stockroom = '';
        } else if (this.qbContext && this.qbContext.addCol && this.qbContext.addCol.gtTypeStockroom) {
            // reset to initial choice
            this.qbContext.addCol.gtTypeStockroom.gtType = this.qbContext.ctx.userData.gtData.gtype;
            this.qbContext.addCol.gtTypeStockroom.stockroom = this.qbContext.ctx.userData.gtData.stockRoom;
        }
        if (this.qbContext && this.qbContext.addCol && this.qbContext.addCol.active) {
            this.qbContext.addCol.active.val = true;
        }
    }

    cloneQuery(query) {
        $log.info("cloneQuery: ", query);
        this.newQuery = angular.copy(query);
        this.newQuery.id = 0;
        this.newQuery.name = "";
        this.prepareUIFields(this.newQuery);
        this.showList = false;
        this.assignDefaultValues();
    }

    removeQuery(query) {
        $log.info("removeQuery: ", query);
        this.newQuery = angular.copy(query);
        angular.element('#DeleteQueryModal').modal('show');
    }

    cancelQuery() {
        this.showList = true;
        this.isSingleSecGrp = false;
    }

    addGroup(row) {
        $log.info("addGroup: ", row);
        if ( row ) {
            let rindex = this.rows.findIndex( function(item) {
                return item.id === row.id;
            });
            // add group
            rindex++;
            this.rowCounter++;
            let newRow = this.buildGroupRow( this, "AND", row.level + 1);
            this.rows.splice(rindex, 0, newRow);
            // add empty criteria to new group
            rindex++;
            this.newCriteriaRow(newRow.level, rindex);
        } else {
            this.initializeEmptyQuery();
        }
    }

    initializeEmptyQuery() {
        // first group for empty query
        this.queryView = [];
        this.counter = 1;
        this.rowCounter = 1;
        this.rows = [];
        this.level = 0;
        let newRow = this.buildGroupRow( this, "AND", 0);
        this.rows.push(newRow);
        this.newCriteriaRow(newRow.level, 1);
        let ignoreProperties = [ "column-1", "columns", "quickFields" ];
        //Clear criteria from query builder
        Object.keys(this.colsrc).forEach((key) => ignoreProperties.includes(key) || delete this.colsrc[key]);
        //Clear the operation value from query builder
        Object.keys(this.opsrc).forEach((key) => !key.startsWith("operation") || delete this.opsrc[key]);
        //Clear the criteria value from query builder
        Object.keys(this.valsrc).forEach((key) => key.startsWith("op") || delete this.valsrc[key]);
    }

    addCriteria(row) {
        $log.info("addCriteria: ", row);
        let rindex = this.rows.findIndex( function(item) {
            return item.id === row.id;
        });
        rindex++;
        this.newCriteriaRow(row.level, rindex);
    }

    removeCriteria(row) {
        $log.info("removeCriteria: ", row);
        let rindex = this.rows.findIndex( function(item) {
            return item.id === row.id;
        });
        let level = row.level;
        this.rows.splice(rindex, 1);
        let id = row.elements[2].id;
        this.deleteCondition(id);
        // am I last in group?
        if (level > 0 ) {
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
                if ( this.rows[rindex].type == "group") {
                    // see if previous row is criteria
                    rindex--;
                    if ( this.rows[rindex].type == "group") {
                        // we were the last in group, delete group
                        this.deleteSingleElement(this.rows[rindex].elements[0].id);
                        this.rows.splice(rindex, 1);
                    }
                } else {
                    // row at same level?
                    if ( this.rows[rindex].level != level ) {
                        // step back and see if it's a criteria
                        rindex--;
                        if ( this.rows[rindex].type == "group") {
                            // we're the last in group, delete group
                            this.deleteSingleElement(this.rows[rindex].elements[0].id);
                            this.rows.splice(rindex, 1);
                        }
                    }
                }
            }
        }
    }

    setDefaultQuery(query) {
        $log.info("setDefaultQuery ", query);
        this.saveQueryData(query);
        // clear other checks
        if (query.isDefault == 'T') {
            for (let item in this.savedQueries) {
                if (item.id != query.id && item.isDefault == 'T') {
                    item.isDefault = 'F';
                }
            }
        }
    }

    showLineClick() {
        if ( this.qbContext.addCol.showTrace && !this.qbContext.addCol.showLine.val ) {
            this.qbContext.addCol.showTrace.val = false;
        }
    }

    getSetup() {
        $log.info("getSetup: " + this.qbContext.queryType);
        let params = { "queryType": this.qbContext.queryType };
        // var self = qbContext_;
        //add other modules with active status here &&
        switch ( this.qbContext.queryType ) {
            case "AM":
            case "SM":
                this.showActive = true;
                break;
            default:
                this.showActive = false;
                break;
        }

        this.columns = [];
        this.quickFields = [];
        this.colsrc.columns = this.columns;
        this.colsrc.quickFields = this.quickFields;
        this.ops = new Map();

        this.dataService.getQuerySetup(params).then(data => {
            $log.info('querySetup Received: ', data);
            if (data.message) {
                this.$state.go('error', { "data": data.message });
            } else {
                this.setup = data.data;

                let qfQuery = this.qbContext.ctx.domain.qfQuery;
                this.qfDetails = null;
                if (qfQuery) {
                    this.qfDetails = JSON.parse(qfQuery.conditions);
                }
                $log.info("qfDetails: ", this.qfDetails);

                this.setup.fields = this.setup.fields.filter(item => {
                    return this.userData.businessUnitObj.allowSearchComments == 'T' || (item.displayKey != 'CA_MEMO' && item.displayKey != 'NC_MEMO');
                });

                this.setup.fields.sort((a, b) => {
                    let groupMessageA = this.getVariMessage(a.groupingKey);
                    let displayMessageA = this.getVariMessage(a.displayKey);
                    let groupMessageB = this.getVariMessage(b.groupingKey);
                    let displayMessageB = this.getVariMessage(b.displayKey);
                    if (groupMessageA < groupMessageB) {
                        return -1;
                    } else if (groupMessageA > groupMessageB) {
                        return 1;
                    } else if (displayMessageA < displayMessageB) {
                        return -1;
                    } else if (displayMessageA > displayMessageB) {
                        return 1;
                    } else {
                        return 0;
                    }
                });

                for ( let item of this.setup.fields ) {
                    if ( "SUPPLIER_NUMBER" == item.displayKey || "SUPPLIER" == item.displayKey ) {
                        this.supplierField = item.id;
                    }
                    let newc = {
                        "id":         item.id,
                        "name":       this.getVariMessage(item.displayKey),
                        "group":      this.getVariMessage(item.groupingKey),
                        "opGroup":    item.qOpGroupName,
                        "modalName":  item.modalName,
                        "mruName":    item.mruName,
                        "forceUpper": item.forceUpper
                    };
                    this.columns.push(newc);
                }

                this.setup.quickFields = this.setup.quickFields.filter(item => {
                    return this.userData.businessUnitObj.allowSearchComments == 'T' || (item.displayKey != 'CA_MEMO' && item.display != 'NC_MEMO');
                });

                this.setup.quickFields.sort((a, b) => {
                    let displayMessageA = this.getVariMessage(a.displayKey);
                    let displayMessageB = this.getVariMessage(b.displayKey);
                    if (displayMessageA < displayMessageB) {
                        return -1;
                    } else if (displayMessageA > displayMessageB) {
                        return 1;
                    } else {
                        return 0;
                    }
                });

                this.firstQuick = null;
                for ( let item of this.setup.quickFields ) {
                    let newc = {
                        "id":         item.id,
                        "name":       this.getVariMessage(item.displayKey),
                        "opGroup":    item.qOpGroupName,
                        "modalName":  item.modalName,
                        "mruName":    item.mruName,
                        "forceUpper": item.forceUpper
                    };
                    this.quickFields.push(newc);
                    if ( !this.firstQuick ) {
                        this.firstQuick = item.id;
                    }
                }
                if (this.qfDetails && this.qfDetails.conditions && this.qfDetails.conditions.length > 0) {
                    this.colsrc["column-1"] = this.qfDetails.conditions[0].columnValue;
                } else {
                    this.colsrc["column-1"] = this.firstQuick;
                }

                for ( let item2 of this.setup.operations ) {
                    let newo = {
                        "id":         item2.id,
                        "name":       this.getVariMessage(item2.displayKey),
                        "opGroup":    item2.qOpGroupName,
                        "valAllowed": item2.valueAllowed,
                        "valType":    item2.valueType
                    };
                    if ( this.ops.get(item2.qOpGroupName) ) {
                        this.ops.get(item2.qOpGroupName).push(newo);
                    } else {
                        this.ops.set(item2.qOpGroupName, [ newo ]);
                    }
                    // push selection choices into valsrc
                    if ( item2.choices ) {
                        let myOptName = "op" + item2.id;
                        let choices = [];
                        for ( let choice of item2.choices ) {
                            let newSelect = {
                                "id": choice.id
                            };
                            if ( choice.name && choice.name.length > 0 ) {
                                newSelect.name = this.getVariMessage(choice.name);
                            } else {
                                newSelect.name = choice.id;
                            }
                            if (choice.val2 && choice.val2.length > 0) {
                                newSelect.val2 = choice.val2;
                            } else {
                                newSelect.val2 = null;
                            }
                            choices.push(newSelect);
                        }
                        this.valsrc[myOptName] = choices;
                    }
                    // default?
                    if ( item2.qOpGroupName.startsWith("text") ) {
                        if (item2.displayKey == "TEXT_WHICH_CONTAINS") {
                            this.ogDefaults[item2.qOpGroupName] = item2.id;
                        }
                    } else if ( item2.qOpGroupName.startsWith("date")) {
                        if (item2.displayKey == "WHICH_IS_NOT_BLANK") {
                            this.ogDefaults[item2.qOpGroupName] = item2.id;
                        }
                    } else if ( item2.qOpGroupName.startsWith("num")) {
                        if (item2.displayKey == "EQUALS") {
                            this.ogDefaults[item2.qOpGroupName] = item2.id;
                        }
                    } else if ( item2.qOpGroupName.startsWith("mrp")) {
                        if (item2.displayKey == "EQUALS") {
                            this.ogDefaults[item2.qOpGroupName] = item2.id;
                        }
                    } else {
                        if (item2.displayKey == "TEXT_CONTAINED_IN_LIST") {
                            this.ogDefaults[item2.qOpGroupName] = item2.id;
                        }
                    }
                }
                //push the maps into opsrc
                let this_ = this;
                this.ops.forEach(function(val, key) {
                    let name = "op" + key;
                    this_.opsrc[name] = val;
                    // if only a single operation, default it
                    if ( val.length == 1 ) {
                        this_.ogDefaults[key] = val[0].id;
                    }
                });
                if ( this.internalUser ) {
                    this.getUserSavedQueries();
                } else if (this.userData.restrictSupplier && this.userData.restrictAccessToCustomer == null) {
                    this.getSupplierQuery();
                } else if (this.userData.restrictSupplier == null && this.userData.restrictCustomer) {
                    this.getCustomerQuery();
                } else {
                    this.getSupplierAndCustomerQuery();
                }
                // run the default
                if ( this.qbContext.autoLoad ) {
                    if ( this.qbContext.useDefault ) {
                        this.waitForDefaultQuery(this.$timeout, 1);
                    } else if (this.defaultQuery) {
                        this.runQuery(this.defaultQuery, 'QB');
                    }
                }
                this.origsrc = angular.copy(this.valsrc);
            }
            this.$timeout(() => {
                if (this.qbContext.disableQuickFind) {
                    angular.element( '#queryBuildTab' ).trigger( 'click' );
                } else {
                    angular.element( '#queryFindTab' ).trigger( 'click' );
                }
            }, 0);
        });
    }

    buildFindElements() {
        $log.info("buildFindElements");
        this.quickFindView = [];

        let column = {
            "id":                -3,
            "elementType":       "QBdropdown",
            "displayLabelID":    "BLANK",
            "isVisible":         true,
            "isReadOnly":        false,
            "datasourceName":    "colsrc",
            "dataSource":        this.colsrc,
            "dropdownselection": "quickFields",
            "width":             'col-xs-12 col-sm-6 col-md-2',
            "bindValue":         "column-1",
            "ngChangeEventName": "onColumnChange",

        };
        column.ngChangeEvent = (bindValue, id) => {
            this.onColumnChange(bindValue, id);
        };
        let operation = {
            "id":                -2,
            "elementType":       "QBdropdownOper",
            "displayLabelID":    "BLANK",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "opsrc",
            "dataSource":        this.opsrc,
            "width":             'col-xs-12 col-sm-6 col-md-3',
            //dropdownselection: "ops",
            "bindValue":         "operation-1",
            "ngChangeEventName": "onOperationChange",
        };
        operation.ngChangeEvent = (bindValue, id) => {
            this.onOperationChange(bindValue, id);
        };
        let criteria = {
            "id":               -1,
            "elementType":      "QBinput",
            "displayLabelID":   "CRITERIA",
            "isVisible":        true,
            "isReadOnly":       false,
            "drawRedBorder":    false,
            "dataSource":       this.valsrc,
            "width":            'col-xs-12 col-sm-6 col-md-3',
            "bindValue":        "criteria-1",
            "ngEnterEventName": "quickFind"
        };
        criteria.ngEnterEvent = (bindValue, id) => {
            // if(this.lookUpUIElementById[criteria.id] && window.getComputedStyle(this.lookUpUIElementById[criteria.id]) !== 'none') {
            //     this.quickFind();
            // }
            if (this.qbContext.barCodeHandleMethod && typeof (this.qbContext.barCodeHandleMethod) == 'function') {
                this.qbContext.barCodeHandleMethod.bind(this)();
            }
            this.quickFind();
        };

        this.quickFindView.push(column);
        this.quickFindView.push(operation);
        this.quickFindView.push(criteria);

        this.lookUpUIElementById = super.createAndLoadLookUpMap([ this.queryView, this.quickFindView ]);

        if (column.dataSource[column.bindValue]) {
            this.onColumnChange("column", -3);
        }
        if (this.qfDetails && this.qfDetails.conditions && this.qfDetails.conditions.length > 0) {
            let item = this.qfDetails.conditions[0];
            let oid = item.operationValue;
            operation.dataSource[operation.bindValue] = oid;
            this.onOperationChange("operation", -2);
            let op = this.getOpById(oid);
            switch ( op.valType ) {
                case "listtext":
                case "listtextfind":
                    criteria.defaultValue = item.criteriaValue.join(',');
                    criteria.dataSource[criteria.bindValue] = criteria.defaultValue;
                    break;
                case "date":
                    criteria.defaultValue = new Date(item.criteriaValue[0]);
                    criteria.dataSource[criteria.bindValue] = criteria.defaultValue;
                    break;
                case "doubledate":
                    criteria.defaultValue2 = new Date(item.criteriaValue[1]);
                    criteria.bindValue2 = criteria.bindValue + "-2";
                    criteria.dataSource[criteria.bindValue2] = criteria.defaultValue2;
                    criteria.defaultValue = new Date(item.criteriaValue[0]);
                    criteria.dataSource[criteria.bindValue] = criteria.defaultValue;
                    break;
                case "doublenumber":
                    criteria.defaultValue2 = item.criteriaValue[1];
                    criteria.bindValue2 = criteria.bindValue + "-2";
                    criteria.dataSource[criteria.bindValue2] = criteria.defaultValue2;
                    criteria.defaultValue = item.criteriaValue[0];
                    criteria.dataSource[criteria.bindValue] = criteria.defaultValue;
                    break;
                case "choicemulti":
                    criteria.defaultValue = item.criteriaValue;
                    criteria.dataSource[criteria.bindValue] = criteria.defaultValue;
                    break;
                default:
                    if ( op.valAllowed == "T") {
                        criteria.defaultValue = item.criteriaValue[0];
                    } else {
                        criteria.defaultValue = "";
                    }
                    criteria.dataSource[criteria.bindValue] = criteria.defaultValue;
                    break;
            }
        }
    }

    waitForDefaultQuery($timeout, loop) {
        $log.info("waitForDefaultQuery", loop );
        if (!this.defaultQuery && loop < 20) {
            $timeout(() => {
                this.waitForDefaultQuery($timeout, ++loop);
            }, 100);
        } else {
            $log.info("defaultQueryId: " + this.defaultQueryId);
            if (this.defaultQuery) {
                this.runQuery(this.defaultQuery, 'QB');
            }
        }
    }

    getUserSavedQueries(eid) {
        $log.info("getUserSavedQueries:queryType: " + this.qbContext.queryType);
        let params = { "queryType": this.qbContext.queryType };

        this.dataService.getUserSavedQueries(params).then(data => {
            $log.info('getUserSavedQueries Received: ', data);
            if ( data.message ) {
                this.$state.go('error', { "data": data.message });
            } else {
                let tempQueries = data.data.queries;

                this.savedQueries = [];
                this.queryDdList = [];
                let newq = { "id": 0, "name": " " };
                this.queryDdList.push(newq);
                this.selectQueryId = 0;

                if ( tempQueries && tempQueries.length > 0 ) {
                    for ( let item of tempQueries ) {
                        let queryDetails = JSON.parse(item.conditions);
                        let newq = { "id":             item.id,
                            "name":           item.name,
                            "isDefault":      item.qDefault,
                            "details":        queryDetails,
                            "ownerId":        item.ownerId,
                            "savePublic":     item.savePublic == 'T',
                            "securityGroups": item.securityGroups
                        };
                        this.savedQueries.push(newq);
                        this.queryDdList.push(newq);
                        if ( newq.isDefault == 'T' ) {
                            this.defaultQuery = newq;
                            this.defaultQueryId = newq.id;
                            this.newDefQueryId = newq.id;
                            this.currentQuery = this.defaultQuery;
                            this.currentQueryId = newq.id;
                            this.isDefault = 'T';
                            this.selectQueryId = newq.id;
                            this.updateCheckBoxValues(newq.details);
                        }
                    }
                }
                if ( eid ) {
                    this.selectQueryId = eid;
                    this.currentQuery = this.getSavedQueryById(eid);
                    this.currentQueryId = eid;
                    this.isDefault = this.currentQuery.isDefault;
                    this.updateCheckBoxValues(this.currentQuery.details);
                    this.runQuery(this.currentQuery, 'QB');
                }
                if (data.data.securityGroupList) {
                    this.allowedSecurityGroups = data.data.securityGroupList.map(row => {
                        row.label = row.securityGroup;
                        return row;
                    });
                }
            }
        });
    }

    applyQuery() {
        $log.info("applyQuery");
        if ( qbc.validateQueryBuilderRequiredFields() ) {
            let params = { "queryType": qbc.qbContext.queryType };
            $log.info("applyQuery: " + params);
            let crit = qbc.captureConditions();
            //Add other modules with Active status here &&
            if (params.queryType == "AM") {
                params.rStatus = qbc.isStatusActive;
            } else if (params.queryType == "SM") {
                params.rStatus = qbc.isStatusActive;
            } else if ( qbc.qbContext.addCol && qbc.qbContext.addCol.active && qbc.qbContext.addCol.active.display ) {
                params.rStatus = qbc.qbContext.addCol.active.val ? 'A' : 'I';
            }
            params.previewQuery = true;
            params.conditions = JSON.stringify(crit);
            qbc.loadData(params, 'QB');
            qbc.selectQueryId = 0;
        }
    }

    runQuery(query, qsource) {
        var params = { "queryType": this.qbContext.queryType };
        let conditions = angular.copy(query.details);
        if (conditions.checkBoxes) {
            delete conditions.checkBoxes;
        }
        params.conditions = JSON.stringify(conditions);
        if ( this.qbContext.addCol ) {
            if ( this.qbContext.addCol.showLine ) {
                params.showLine = this.qbContext.addCol.showLine.val;
            }
            if ( this.qbContext.addCol.showTrace ) {
                params.showTrace = this.qbContext.addCol.showTrace.val;
            }
            if ( this.qbContext.addCol.limitToLevelOne ) {
                params.limitToLevelOne = this.qbContext.addCol.limitToLevelOne.val;
            }
            if ( this.qbContext.addCol.radio && this.qbContext.addCol.radio.model ) {
                params.radioChoice = this.qbContext.addCol.radio.model;
            }
            if ( this.qbContext.addCol.gtTypeStockroom && this.qbContext.addCol.gtTypeStockroom.display ) {
                params.toolType = this.qbContext.addCol.gtTypeStockroom.gtType ? this.qbContext.addCol.gtTypeStockroom.gtType : null;
                params.stockRoom = this.qbContext.addCol.gtTypeStockroom.stockroom ? this.qbContext.addCol.gtTypeStockroom.stockroom : null;
            }
            if ( this.qbContext.addCol.active && this.qbContext.addCol.active.display ) {
                params.rStatus = this.qbContext.addCol.active.val ? 'A' : 'I';
            }
        }
        this.loadData(params, qsource);
    }

    loadData(params, qsource) {
        $log.info("loadData called");
        $log.info("loadFunction: " + typeof this.qbContext.loadFunction);
        this.qbContext.loadFunction.call(this.qbContext.ctx, params, qsource);
    }

    getSupplierQuery() {
        let query = {
            "id":        -1,
            "name":      "defaultSupplier",
            "isDefault": 'F'
        };
        query.details = { "conditions": [] } ;
        this.defaultQuery = query;
        this.defaultQueryId = -1;
    }

    getCustomerQuery() {
        let query = {
            "id":        -1,
            "name":      "defaultCustomer",
            "isDefault": 'F'
        };
        query.details = { "conditions": [] } ;
        this.defaultQuery = query;
        this.defaultQueryId = -1;
    }

    getSupplierAndCustomerQuery() {
        let query = {
            "id":        -1,
            "name":      "defaultSupplierAndCustomer",
            "isDefault": 'F'
        };
        query.details = { "conditions": [] } ;
        this.defaultQuery = query;
        this.defaultQueryId = -1;
    }

    getColumnById(cid) {
        return this.columns.find(function(o) {
            return o.id == cid;
        });
    }

    getQuickColumnById(cid) {
        return this.quickFields.find(function(o) {
            return o.id == cid;
        });
    }

    getOpByGroupAndId(opGroup, oid) {
        var arr = this.ops.get(opGroup);
        return arr.find(function(o) {
            return o.id == oid;
        });
    }

    getOpById(oid) {
        var iter = this.ops.values();
        var arr;
        while ((arr = iter.next().value)) {
            var op = arr.find(function(o) {
                return o.id === oid;
            });
            if ( op ) {
                return op;
            }
        }
    }

    getSavedQueryById(id) {
        return this.savedQueries.find(function (q) {
            return q.id === id;
        });
    }

    getSavedQueryByName(name) {
        return this.savedQueries.find(function (q) {
            return q.name === name;
        });
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
        For accessType == "E" default permissions will apply*/
        if (this.userData.restrictSupplier && this.userData.menuAccessMap[this.qbContext.accessName].accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    setScreenViewOnly() {
        this.isQueryViewOnly = true;
        super.setScreenViewOnly(this.queryView);
    }

    buildGroupRow( self, relate, level) {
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
        self.queryView.push(relement);
        return row;
    }

    processGroup(self, group, level) {
        self.rowCounter++;
        if ( !group.relation ) {
            group.relation = "AND";
        }
        self.rows.push(this.buildGroupRow(self, group.relation, level));
        group.conditions.forEach(function (item) {
            self.rowCounter++;
            if ( item.conditions ) {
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
                if ( item.columnValue ) {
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
                if ( item.operationValue ) {
                    op = self.getOpById(item.operationValue);
                }
                $log.info("prepareUIFields op: " + op);

                let criteriaField = angular.copy(self.criteria);
                criteriaField.id = self.counter++;
                criteriaField.bindValue = "criteria" + self.rowCounter;
                criteriaField.dataSource = self.valsrc;
                switch ( op.valType ) {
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
                switch ( op.valType ) {
                    case "listtext":
                    case "listtextfind":
                        criteriaField.defaultValue = item.criteriaValue.join(',');
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                    case "doubledate":
                    case "doublenumber":
                        criteriaField.defaultValue2 = item.criteriaValue[1] ? new Date(item.criteriaValue[1]) : null;
                        criteriaField.bindValue2 = criteriaField.bindValue + "-2";
                        criteriaField.dataSource[criteriaField.bindValue2] = criteriaField.defaultValue2;
                        criteriaField.defaultValue = item.criteriaValue[0] ? new Date(item.criteriaValue[0]) : null;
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
                        if ( op.valAllowed == "T") {
                            criteriaField.defaultValue = item.criteriaValue[0];
                        } else {
                            criteriaField.defaultValue = "";
                        }
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                }
                if ( item.criteriaValue ) {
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

                self.queryView.push(columnField);
                self.queryView.push(operationField);
                self.queryView.push(criteriaField);
            }
        });
    }

    prepareUIFields(query) {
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
        this.criteria.ngEnterEvent = this.applyQuery;

        this.queryView = [];
        this.counter = 1;
        this.rowCounter = 0;
        this.rows = [];
        this.level = 0;

        this.processGroup(this, query.details, 0);

        this.lookUpUIElementById = super.createAndLoadLookUpMap([ this.queryView, this.quickFindView ]);
    }

    onChangeOfSavedQueryDropdown() {
        $log.info("onChangeOfSavedQueryDropdown", this.selectQueryId);
        if (this.selectQueryId != 0) {
            let query = this.getSavedQueryById(this.selectQueryId);
            this.updateCheckBoxValues(query.details);
            this.runQuery(query, 'QB');
        }
    }

    onColumnChange(bindValue, id) {
        $log.info("onColumnChange", bindValue, id);
        let menu = this.lookUpUIElementById[id];
        let oid = menu.dataSource[menu.bindValue];
        $log.info("onColumnChange.oid = " + oid);
        let field = id >= 0 ? this.getColumnById(oid) : this.getQuickColumnById(oid);

        let ogName = field.opGroup;
        $log.info("ogName: " + ogName);
        let opmenu = this.lookUpUIElementById[id + 1];
        opmenu.dropdownselection = "op" + ogName;
        if ( id < 0 ) {
            let opId = this.ogDefaults[ogName];
            if ( opId ) {
                opmenu.dataSource[opmenu.bindValue] = opId;
                this.onOperationChange(opmenu.bindValue, opmenu.id);
                return;
            }
        } else {
            if (ogName == "tfOnly") {
                opmenu.dataSource[opmenu.bindValue] = opmenu.dataSource[opmenu.dropdownselection][0].id;
            } else {
                opmenu.dataSource[opmenu.bindValue] = 0;
            }
        }

        let valField = this.lookUpUIElementById[id + 2];
        valField.elementType = "QBinput";
        valField.defaultValue = "";
        valField.dataSource[valField.bindValue] = "";

        if (ogName == "tfOnly") {
            this.onOperationChange(opmenu.bindValue, id + 1);
        }
    }

    onOperationChange(bindValue, id) {
        $log.info("onOperationChange", bindValue, id);
        let menu = this.lookUpUIElementById[id];
        let oid = menu.dataSource[menu.bindValue];
        $log.info("onOperationChange.oid = " + oid);
        if ( oid ) {
            let op = this.getOpById(oid);
            let element = this.lookUpUIElementById[id + 1];
            if ( op.valAllowed == "F" ) {
                element.isReadOnly = true;
                element.dataSource[element.bindValue] = "";
                element.elementType = "QBinput";
            } else {
                element.isReadOnly = false;
                element.dataSource[element.bindValue] = "";
                switch ( op.valType ) {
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
                        element.dataSource[element.bindValue] = element.dataSource[element.dropdownselection][1].id;
                        break;
                    case "choicemulti":
                        element.elementType = "QBchoicemulti";
                        element.dropdownselection = "op" + oid;
                        this.valsrc = angular.copy(this.origsrc);
                        element.dataSource[element.bindValue] = angular.copy(this.valsrc["op" + oid].map(x => x.id));
                        if (this.valsrc["op" + oid].filter(x => x.val2 != null).length > 0) {
                            element.selectList = angular.copy(this.valsrc["op" + oid]);
                            let list = angular.copy(this.valsrc["op" + oid].filter(x => x.val2 == 'T'));
                            element.dataSource[element.dropdownselection] = list;
                            element.dataSource[element.bindValue] = list.map(x => x.id);
                            element.showCheckbox = true;
                            element.displayCheckBoxLabelID = 'ACTIVE';
                            element.bindCheckboxValue = true;
                            element.ngChangeCheckboxEvent = this.checkBoxToggle;
                        } else {
                            element.showCheckbox = false;
                        }

                        break;
                    case "textfind":
                    case "listtextfind":
                        {
                            if (op.valType == "listtextfind") {
                                element.multi = true;
                            } else {
                                element.multi = false;
                            }
                            let cid = id - 1;  // this is the column choice field
                            let cmenu = this.lookUpUIElementById[cid];
                            let coid = cmenu.dataSource[cmenu.bindValue];
                            let field = id >= 0 ? this.getColumnById(coid) : this.getQuickColumnById(coid);
                            if (field.forceUpper) {
                                element.elementType = "QBfindtextUpper";
                            } else {
                                element.elementType = "QBfindtext";
                            }
                            element.ngClickEvent2 = this[field.modalName];
                        }
                        $log.info(op.valType + ": ", element);
                        break;
                    default:
                        {
                            let cid = id - 1;  // this is the column choice field
                            let cmenu = this.lookUpUIElementById[cid];
                            let coid = cmenu.dataSource[cmenu.bindValue];
                            let field = id >= 0 ? this.getColumnById(coid) : this.getQuickColumnById(coid);
                            if (field.forceUpper) {
                                element.elementType = "QBinputUpper";
                            } else {
                                element.elementType = "QBinput";
                            }
                        }
                        break;
                }
            }
        }
    }

    checkBoxToggle(bindValue) {
        if (bindValue == true) {
            let list = this.selectList.filter(x => x.val2 == 'T');
            this.dataSource[this.dropdownselection] = list;
            this.dataSource[this.bindValue] = list.map(x => x.id);
        }
        if (bindValue == false) {
            let list = this.selectList.filter(x => x.val2 == 'F');
            this.dataSource[this.dropdownselection] = list;
            this.dataSource[this.bindValue] = list.map(x => x.id);
        }
        if (bindValue == undefined) {
            this.dataSource[this.dropdownselection] = this.selectList;
            this.dataSource[this.bindValue] = this.selectList.map(x => x.id);
        }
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
        for ( this.idx; this.idx < this.rows.length; this.idx++ ) {
            let row = this.rows[this.idx];
            let tc = null;
            if ( row.type == 'group') {
                tc = this.captureGroup(row);
                carr.push(tc);
            } else if ( row.level == cl ) {
                tc = this.captureRow(row);
                carr.push(tc);
            } else {
                this.idx--;
                break;
            }
        }
    }

    captureConditions() {
        $log.info("captureConditions");
        this.idx = 0;

        let tc = null;

        let row = this.rows[0];
        if ( row.type == 'group' ) {
            tc = this.captureGroup(row);
        }
        return tc;
    }

    captureValue(self, element, op) {
        let result = [];
        switch ( op.valType ) {
            case "listtext":
            case "listtextmru":
            case "listtextfind":
            case "listtextfindmru": {
                let str = element.dataSource[element.bindValue];
                $log.info("str: " + str);
                let temp = str.split(self.sreg);
                temp.forEach(function(s) {
                    $log.info("s: " + s);
                    if ( s.trim() ) {
                        result.push(s.trim());
                    }
                });
                break;
            }
            case "doubledate":
                result.push(self.dateToFrmtDate(element.dataSource[element.bindValue]) );
                result.push(self.dateToFrmtDate(element.dataSource[element.bindValue2]));
                break;
            case "doublenumber":
                result.push(element.dataSource[element.bindValue]);
                result.push(element.dataSource[element.bindValue2]);
                break;
            case "date":
                result.push(self.dateToFrmtDate(element.dataSource[element.bindValue]));
                break;
            case "choicemulti":
                result = element.dataSource[element.bindValue];
                break;
            default:
                result.push(element.dataSource[element.bindValue]);
                break;
        }
        return result;
    }

    captureRow(row) {
        let tempCondition = {};
        let self = this;
        row.elements.forEach(function (element, index) {
            let key = null;
            switch ( index ) {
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
                case 2: {
                    key = "criteriaValue";
                    let op = self.getOpById(tempCondition.operationValue);
                    if ( op.valAllowed == "T" ) {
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
        this.queryView.push(columnField);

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
        this.queryView.push(operationField);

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
        criteriaField.ngEnterEvent = this.applyQuery;
        this.queryView.push(criteriaField);

        let row = {};
        row.id = self.rowCounter;
        row.level = level;
        row.elements = [];
        row.elements.push(columnField);
        row.elements.push(operationField);
        row.elements.push(criteriaField);
        this.rows.splice(rindex, 0, row);

        //    this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
        //let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
        //this.assignUILayoutDataSources(this.queryView);
        this.lookUpUIElementById = super.createAndLoadLookUpMap([ this.queryView, this.quickFindView ]);
        $log.info('newCriteriaRow:counter: ', this.counter);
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

    deleteSingleElement(id) {
        let j = this.queryView.findIndex( function(item) {
            return item.id == id;
        });
        if ( j >= 0 ) {
            if (this.queryView[j].dataSource && this.queryView[j].bindValue) {
                delete this.queryView[j].dataSource[this.queryView[j].bindValue];
            }
            this.queryView.splice(j, 1);
        }
    }

    saveQuery() {
        if ( !this.newQuery.name ) {
            this.warningMessage = this.vari[0].QUERY_NAME_IS_BLANK;
            angular.element('#warningMess').modal('show');
            return;
        }

        let equery = this.getSavedQueryByName(this.newQuery.name);

        if ( equery && this.newQuery.id != equery.id ) {
            this.warningMessage = this.vari[0].QUERY_NAME_EXISTS;
            angular.element('#warningMess').modal('show');
            return;
        }

        if ( !this.validateQueryBuilderRequiredFields() ) {
            return;
        }

        if (this.newQuery.savePublic && this.selectedSecurityGroups && this.selectedSecurityGroups.length == 0) {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_SELECT_SECURITY_GROUP, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        let crit = this.captureConditions();

        let qdef = this.newQuery.isDefault;

        if ( this.qbContext.useDefault ) {
            if ( this.newQuery.isDefault == 'T') {
                qdef = 'T';
            } else {
                qdef = 'F';
            }
        } else {
            qdef = "F";
        }

        this.newQuery.qDefault = qdef;
        this.newQuery.details = crit;
        if (this.qbContext.addCol.showTaskPlanningDetail.display) {
            this.newQuery.details.checkBoxes = {};
            this.newQuery.details.checkBoxes['showTaskPlanningDetail'] = this.qbContext.addCol.showTaskPlanningDetail.val;
        }

        this.saveQueryData(this.newQuery);
    }

    saveQueryData(query) {
        var params = {
            "id":             query.id,
            "name":           query.name,
            "queryType":      this.qbContext.queryType,
            "qDefault":       query.isDefault,
            "conditions":     JSON.stringify(query.details),
            "savePublic":     query.savePublic ? 'T' : 'F',
            "securityGroups": this.selectedSecurityGroups ? this.selectedSecurityGroups.map(row => row.acIdSecGrpPk) : []
        };

        var self = this;

        this.dataService.saveUserQuery(params).then(data => {
            $log.info('Received: ', data);
            if ( data.data.message ) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element('#warningMess').modal('show');
            } else {
                self.querySaveComplete = true;
                let savedId = data.data.id;
                $log.info("savedId: " + savedId);
                if ( this.internalUser && this.isDefault ) {
                    self.defaultSuppliers();
                }
                self.getUserSavedQueries(savedId);
                self.showList = true;
            }
        });
    }

    deleteQuery() {
        var self = this;
        var params = {
            "id":        this.newQuery.id,
            "queryType": this.qbContext.queryType
        };
        this.dataService.deleteUserQuery(params).then( data => {
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element('#warningMess').modal('show');
            } else {
                $log.info('query deleted successfully');
                self.getUserSavedQueries();
                self.waitForDefaultQuery(this.$timeout, 1);
            }
        });
    }

    defaultSuppliers() {
        this.dataService.getDefaultVNumbers().then(data =>{
            $log.info("defaultSuppliers: " + data.data);
            if ( data ) {
                $log.info("vnumbers: " + data.data.vnumbers.length);
                this.dataService.getUser().getUserData().suppliers = data.data.vnumbers;
                $log.info("suppliers: " + this.dataService.getUser().getUserData().suppliers.length);
            }
        });
    }

    drawRedBorders() {
        this.queryView.forEach(function (element) {
            if (element.isRequired && !element.dataSource[element.bindValue]) {
                element.drawRedBorder = true;
            }
        });
    }

    eraseRedBorders() {
        this.queryView.forEach(function (element) {
            element.drawRedBorder = false;
        });
    }

    validateQueryBuilderRequiredFields() {
        $log.info("validateQueryBuilderRequiredFields");
        let isValid = true;
        let critCount = 0;
        try {
            validate:
            for (let i = 0; i < this.rows.length; i++) {
                let row = this.rows[i];
                if ( row.type == 'group') {
                    continue;
                }

                critCount++;

                let columnValue = row.elements[0].dataSource[row.elements[0].bindValue];
                $log.info("columnValue: " + columnValue);
                let operationValue = row.elements[1].dataSource[row.elements[1].bindValue];
                $log.info("operationValue: " + operationValue);
                // let criteriaValue = row.elements[2].dataSource[row.elements[2].bindValue];
                // $log.info("criteriaValue: " + criteriaValue);

                if ( !columnValue ) {
                    isValid = false;
                    break;
                }
                if ( !operationValue ) {
                    isValid = false;
                    break;
                }
                let operation = this.getOpById(operationValue);
                if ( operation.valAllowed == "T" ) {
                    let criteriaValue = this.captureValue(this, row.elements[2], operation);
                    $log.info("criteriaValue: " + criteriaValue);
                    isValid = this.validateCriteriaValueBasedOnValidationType( operation.valType, criteriaValue, operation.name);
                    if (!isValid) {
                        break validate;
                    }
                }
            } //for each criteria row
        } catch (e) {
            $log.info("catch block");
            isValid = false;
        }

        if (!isValid) {
            try {
                qbc.drawRedBorders();
            } catch (e) {
                // do nothing. this catch block is added so that the app doesnt break.
            }
            // this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
            // let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
            // this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            qbc.warningMessage = qbc.vari[0].ENTER_REQUIRED_FIELDS;
            angular.element('#warningMess').modal('show');
        }

        if ( critCount == 0 ) {
            isValid = false;
            qbc.warningMessage = qbc.vari[0].QUERY_CRIT_REQUIRED;
            angular.element('#warningMess').modal('show');
        }

        return isValid;
    }

    validateCriteriaValueBasedOnValidationType(valType, criteriaValue, opName) {
        let isValid = true;
        let dateRegExp = new RegExp('^[01]\\d/[0123]\\d/\\d\\d\\d\\d$');
        $log.info("validate dateRegExp: " + dateRegExp);

        if ( !criteriaValue || criteriaValue.length == 0 ) {
            isValid = false;
            //break;
        }
        if (isValid) {
            switch ( valType ) {
                case "doublenumber":
                    if ( !criteriaValue[0] || !criteriaValue[1] ) {
                        isValid = false;
                    //break validate;
                    }
                    if ( !(typeof criteriaValue[0] === 'number' && isFinite(criteriaValue[0])) ) {
                        isValid = false;
                    //break validate;
                    }
                    if ( !(typeof criteriaValue[1] === 'number' && isFinite(criteriaValue[1])) ) {
                        isValid = false;
                    //break validate;
                    }
                    break;
                case "doubledate":
                    if ( !criteriaValue[0] || !criteriaValue[1] ) {
                        isValid = false;
                    //break validate;
                    }
                    if ( (typeof criteriaValue[0] === 'string' || criteriaValue[0] instanceof String) &&
                        (typeof criteriaValue[1] === 'string' || criteriaValue[1] instanceof String) ) {
                        if ( !dateRegExp.test(criteriaValue[0]) || !dateRegExp.test(criteriaValue[1]) ) {
                            isValid = false;
                        //break validate;
                        }
                    } else {
                        isValid = false;
                    //break validate;
                    }
                    break;
                case "number":
                    if ( !criteriaValue[0] ) {
                        isValid = false;
                    //break validate;
                    }
                    if ((typeof criteriaValue[0] === 'number')) {
                        if (criteriaValue[0] == 0 && opName == "Is greater than") {
                            isValid = true;
                        } else if (!isFinite(criteriaValue[0])) {
                            isValid = false;
                        }
                    } else {
                        isValid = false;
                    }
                    break;
                case "date":
                    if ( !criteriaValue[0] ) {
                        isValid = false;
                    // break validate;
                    }
                    if ( (typeof criteriaValue[0] === 'string' || criteriaValue[0] instanceof String) ) {
                        if ( !dateRegExp.test(criteriaValue[0]) ) {
                            isValid = false;
                        //break validate;
                        }
                    } else {
                        isValid = false;
                    //break validate;
                    }
                    break;
                default:
                // covers "text" (and find/mru variations), "listtext" (and find/mru variations), "choice", and "choicemulti"
                    if ( criteriaValue[0] == null ) {
                        isValid = false;
                    //break validate;
                    }
                    for ( let j = 0; j < criteriaValue.length; j++ ) {
                        if ( !(typeof criteriaValue[j] === 'string' || criteriaValue[j] instanceof String) ) {
                            isValid = false;
                        //break validate;
                        }
                    }
                    break;
            }
        }
        return isValid;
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

    readFromBarcode(barCodeString) {
        let element = this.lookUpUIElementById[-3];
        let column = element.dataSource[element.bindValue];
        element = this.lookUpUIElementById[-1];
        if (element === document.activeElement && barCodeString.startsWith("PN:")) {
            var codeEntries = barCodeString.split(';');
            element.dataSource[element.bindValue] = null;
            var isCarriageReturn = barCodeString.slice(-1) === '\n';
            if (column === 748 && column === 765 && column === 784) {
                var i = 0;
                for (i = 0; i < codeEntries.length; i++) {
                    if (codeEntries[i].startsWith('INV:') || codeEntries[i].startsWith(' INV:')) {
                        codeEntries[i] = codeEntries[i].trim();
                        element.dataSource[element.bindValue] = codeEntries[i].substring(4);
                        if (isCarriageReturn) {
                            element.dataSource[element.bindValue] += '\t';
                        }
                    }
                }
            }
            if (column === 758 && column === 777) {
                element.dataSource[element.bindValue] = codeEntries[0].substring(3);
                if (isCarriageReturn) {
                    element.dataSource[element.bindValue] += '\t';
                }
            }
        }
    }

    setFindValue(res) {
        let element = qbc.lookUpUIElementById[qbc.findElementId];
        element.dataSource[element.bindValue] = res;
        if (qbc.findElementId >= 0) {
            angular.element('#queryBuildTab').trigger('click');
        } else {
            angular.element('#queryFindTab').trigger('click');
        }
    }

    landCancel() {
        this.$timeout( () => {
            if (qbc.findElementId >= 0) {
                angular.element('#queryBuildTab').trigger('click');
            } else {
                angular.element('#queryFindTab').trigger('click');
            }
        }, 0);
    }

    approvalFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        let modType = null;
        switch (qbc.qbContext.queryType) {
            case "AM":
            case "CA":
            case "CH":
            case "DM":
            case "IP":
            case "NC":
            case "RI":
                modType = qbc.qbContext.queryType;
                break;
            case "SN_TC":
                modType = "SN";
                break;
            case "TM_CLS":
            case "TM_CTP":
            case "TM_PM":
            case "TM_PTS":
                modType = "TM";
                break;
            case "GT_AT":
            case "GT_MS":
            case "GT_PR":
                modType = "GT";
                break;
            case "SI":
                modType = "RI";
                break;
            default:
                // no modType
                break;
        }
        modType = "QB-" + modType;
        qbc.findFormLoad.approvalGroup = true;
        qbc.$timeout( () => {
            //angular.element('#findAssigneeModel').modal('show');
            openPersonApprovalGroupModal(qbc, modType, false, multi);
        });
    }

    approvalGroupFindFormGridClickOK(rows) {
        angular.element('#findAssigneeModel').modal('hide');
        let res = rows.map(item => {
            return item.approver;
        }).join();
        qbc.setFindValue(res);
    }
    approvalGroupFindFormGridClickCancel() {
        angular.element('#findAssigneeModel').modal('hide');
        qbc.landCancel();
    }

    binLocationFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.binLocation = true;
        qbc.$timeout( () => {
            angular.element( '#binLocationQuery' ).modal( 'show' );
            openBinLocationFindForm(qbc, null, multi);
        });
    }

    binLocFindFormGridClickOK(rows) {
        let res = rows.map(item => {
            return item.binLocationCode;
        }).join();
        qbc.setFindValue(res);
    }
    binLocFindFormClickCancel() {
        qbc.landCancel();
    }

    categoryCodeFindFormGridClickOK(row) {
        let res = row.category;
        angular.element( '#categoryCodeQuery' ).modal( 'hide' );
        qbc.setFindValue(res);
    }
    categoryCodeFindFormGridMutipleClickOK(rows) {
        let res = rows.map(item => {
            return item.category;
        }).join();
        angular.element( '#categoryCodeQuery' ).modal( 'hide' );
        qbc.setFindValue(res);
    }
    caCategoryFindFormGridClickCancel() {
        angular.element( '#categoryCodeQuery' ).modal( 'hide' );
        qbc.landCancel();
    }

    caCodeFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;

        qbc.findFormLoad.caCode = true;
        qbc.$timeout( () => {
            angular.element( '#caCodeQuery' ).modal( 'show' );
            openCaCodeFindForm(qbc, multi);
        });
    }

    caCodeFindFormGridClickOK(row) {
        let res = row.correctCode;
        angular.element( '#caCodeQuery' ).modal( 'hide' );
        qbc.setFindValue(res);
    }
    caCodeFindFormGridMutipleClickOK(rows) {
        let res = rows.map(item => {
            return item.correctCode;
        }).join();
        angular.element( '#caCodeQuery' ).modal( 'hide' );
        qbc.setFindValue(res);
    }
    caCodeFindFormGridClickCancel() {
        angular.element( '#caCodeQuery' ).modal( 'hide' );
        qbc.landCancel();
    }

    caCategoryFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.caCategory = true;
        qbc.$timeout( () => {
            angular.element( '#categoryCodeQuery' ).modal( 'show' );
            openCategoryCodeFindForm(qbc, multi, "CA");
        });
    }

    dmCategoryFindFormGridClickOK(rows) {
        let res = rows[0].dmCategory;
        angular.element( '#dmCategoryQuery' ).modal( 'hide' );
        qbc.setFindValue(res);
    }

    dmCategoryFindFormGridMutipleClickOK(rows) {
        let res = rows.map(item => {
            return item.dmCategory;
        }).join();
        angular.element( '#dmCategoryQuery' ).modal( 'hide' );
        qbc.setFindValue(res);
    }

    dmCategoryFindFormGridClickCancel() {
        angular.element( '#dmCategoryQuery' ).modal( 'hide' );
        qbc.landCancel();
    }

    dmCategoryFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.dmCategory = true;
        qbc.$timeout( () => {
            angular.element( '#dmCategoryQuery' ).modal( 'show' );
            openDMCategoryFindForm(qbc, null, multi);
        });
    }

    keywordFindFormGridClickOK(rows) {
        let res = rows[0].keyword;
        angular.element( '#keywordQueryDm' ).modal( 'hide' );
        qbc.setFindValue(res);
    }

    keywordFindFormGridMutipleClickOK(rows) {
        let res = rows.map(item => {
            return item.keyword;
        }).join();
        angular.element( '#keywordQueryDm' ).modal( 'hide' );
        qbc.setFindValue(res);
    }

    keywordGridClickCancel() {
        angular.element( '#keywordQueryDm' ).modal( 'hide' );
        qbc.landCancel();
    }

    keywordFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.keyword = true;
        qbc.$timeout( () => {
            angular.element( '#keywordQueryDm' ).modal( 'show' );
            openkeywordFindForm(qbc, multi);
        });
    }

    causeCodeFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.causeCode = true;
        qbc.$timeout( () => {
            angular.element( '#causeCodeQuery' ).modal( 'show' );
            let modType = null;
            switch (qbc.qbContext.queryType) {
                case "CA":
                case "CH":
                case "NC":
                    modType = qbc.qbContext.queryType;
                    break;
                default:
                    // no modType
                    break;
            }
            openCauseCodeFindForm(qbc, modType, multi);
        });
    }

    causeCodeFindFormGridClickOK(row) {
        let res = row.causeCode;
        angular.element( '#causeCodeQuery' ).modal( 'hide' );
        qbc.setFindValue(res);
    }
    causeCodeFindFormGridMutipleClickOK(rows) {
        let res = rows.map(item => {
            return item.causeCode;
        }).join();
        angular.element( '#causeCodeQuery' ).modal( 'hide' );
        qbc.setFindValue(res);
    }
    causeCodeFindFormGridClickCancel() {
        angular.element( '#causeCodeQuery' ).modal( 'hide' );
        qbc.landCancel();
    }

    contractFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.contract = true;
        qbc.$timeout( () => {
            angular.element( '#contractQuery' ).modal( 'show' );
            openContractFindForm(qbc, multi);
        });
    }

    contractFindFormGridClickOK(rows) {
        angular.element( '#contractQuery' ).modal( 'hide' );
        let res = rows.map(item => {
            return item.contract;
        }).join();
        qbc.setFindValue(res);
    }
    contractFindFormGridClickCancel() {
        angular.element( '#contractQuery' ).modal( 'hide' );
        qbc.landCancel();
    }

    defectCodeFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        let modType = null;
        switch (qbc.qbContext.queryType) {
            case "IP":
            case "CH":
            case "NC":
                modType = {
                    "moduleType": qbc.qbContext.queryType
                };
                break;
            case "SN":
                modType = {
                    "moduleType": "SN"
                };
                break;
            default:
                // no modType
                break;
        }
        qbc.findFormLoad.defectCode = true;
        qbc.$timeout( () => {
            angular.element( '#defectCodeFindForm' ).modal( 'show' );
            openDefectCodeFindForm(qbc, modType, multi);
        });
    }

    defectCodeFindFormGridClickOK(rows) {
        angular.element('#defectCodeFindForm').modal("hide");
        let res = rows.map(item => {
            return item.defectCode;
        }).join();
        qbc.setFindValue(res);
    }
    defectCodeFindFormGridClickCancel() {
        angular.element('#defectCodeFindForm').modal("hide");
        qbc.landCancel();
    }

    defectLocationFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.defectLocation = true;
        qbc.$timeout( () => {
            angular.element( '#defectLocationQuery' ).modal( 'show' );
            let modType = null;
            switch (qbc.qbContext.queryType) {
                case "CA":
                case "IP":
                case "NC":
                case "RI":
                    modType = qbc.qbContext.queryType;
                    break;
                case "SFE_WO":
                case "SFE_TI":
                    modType = "SFE";
                    break;
                default:
                    // no modType
                    break;
            }
            openDefectLocationFindForm(qbc, modType, multi);
        });
    }

    defectLocationFindFormGridMutipleClickOK(rows) {
        let res = rows.map(item => {
            return item.defectLocation;
        }).join();
        angular.element( '#defectLocationQuery' ).modal( 'hide' );
        qbc.setFindValue(res);
    }
    defectLocationFindFormGridClickOK(row) {
        let res = row.defectLocation;
        angular.element( '#defectLocationQuery' ).modal( 'hide' );
        qbc.setFindValue(res);
    }
    defectLocationFindFormGridClickCancel() {
        angular.element( '#defectLocationQuery' ).modal( 'hide' );
        qbc.landCancel();
    }

    dispositionCodeFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.dispositionCode = true;
        qbc.$timeout( () => {
            angular.element( '#dispositionCodeQuery' ).modal( 'show' );
            openDispositionCodeFindForm(qbc, multi);
        });
    }

    dispositionCodeFindFormGridClickOK(row) {
        angular.element( '#dispositionCodeQuery' ).modal( 'show' );
        let res = row.disCode;
        qbc.setFindValue(res);
    }
    dispositionCodeFindFormMultipleGridClickOK(rows) {
        angular.element( '#dispositionCodeQuery' ).modal( 'show' );
        let res = rows.map(item => {
            return item.disCode;
        }).join();
        qbc.setFindValue(res);
    }
    dispositionCodeFindFormGridClickCancel() {
        angular.element( '#dispositionCodeQuery' ).modal( 'show' );
        qbc.landCancel();
    }

    factoryFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        let modType = null;
        switch (qbc.qbContext.queryType) {
            case "AM":
            case "CA":
            case "DM":
            case "IP":
            case "RI":
            case "NC":
                modType = qbc.qbContext.queryType;
                break;
            default:
                // no modType
                break;
        }
        qbc.findFormLoad.factory = true;
        qbc.$timeout( () => {
            openFactoryFindForm(qbc, modType, multi);
        });
    }

    factoryFindFormGridClickOK(rows) {
        angular.element('#factoryQuery').modal("hide");
        let res = rows.map(item => {
            return item.factoryCode;
        }).join();
        qbc.setFindValue(res);
    }
    factoryFindFormClickCancel() {
        angular.element('#factoryQuery').modal("hide");
        qbc.landCancel();
    }

    instructorFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.personnel = true;
        qbc.$timeout( () => {
            angular.element( '#personnelIdQuery' ).modal( 'show' );
            openPersonnelIdFindForm(qbc, multi, true);
        });
    }

    personnelIdFindFormGridClickOK(row) {
        qbc.setFindValue(row.personnelId);
    }
    personnelIdFindFormGridMutipleClickOK(rows) {
        let res = rows.map(item => {
            return item.personnelId;
        }).join();
        qbc.setFindValue(res);
    }

    locationFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.location = true;
        qbc.$timeout( () => {
            angular.element( '#locationQuery' ).modal( 'show' );
            let modType = null;
            switch (qbc.qbContext.queryType) {
                case "AM":
                case "CA":
                case "CH":
                case "DM":
                case "IP":
                case "NC":
                case "RI":
                    modType = qbc.qbContext.queryType;
                    break;
                case "SN_TC":
                    modType = "SN";
                    break;
                case "TM_CLS":
                case "TM_CTP":
                case "TM_PM":
                case "TM_PTS":
                    modType = "TM";
                    break;
                case "GT_AT":
                case "GT_MS":
                case "GT_PR":
                    modType = "GT";
                    break;
                case "SI":
                    modType = "RI";
                    break;
                default:
                    // no modType
                    break;
            }
            let params = modType ? { "moduleType": modType } : null;
            openLocationFindForm(qbc, params, multi);
        });
    }

    locationFindFormGridClickOK(rows) {
        angular.element( '#locationQuery' ).modal( 'hide' );
        let res = rows.map(item => {
            return item.locateCode;
        }).join();
        qbc.setFindValue(res);
    }
    locationFindFormClickCancel() {
        angular.element( '#locationQuery' ).modal( 'hide' );
        qbc.landCancel();
    }

    loginIdFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.loginId = true;
        qbc.$timeout( () => {
            angular.element( '#loginIdQuery' ).modal( 'show' );
            openLoginIdFindForm(qbc, multi, null);
        });
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element( '#loginIdQuery' ).modal( 'hide' );
        let res = rows.map(item => {
            return item.loginId;
        }).join();
        qbc.setFindValue(res);
    }
    loginIdFindFormGridClickCancel() {
        angular.element( '#loginIdQuery' ).modal( 'hide' );
        qbc.landCancel();
    }

    partNumberFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.partNumber = true;
        qbc.$timeout( () => {
            openPartNumberFindForm(qbc, multi);
        });
    }

    partNumberFindFormGridClickOK(rows) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        let res = rows.map(item => {
            return item.partNumber;
        }).join();
        qbc.setFindValue(res);
    }
    partNumberFindFormClickCancel() {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        qbc.landCancel();
    }

    partGroupFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.partGroup = true;
        qbc.$timeout( () => {
            angular.element( '#partGroupQuery' ).modal( 'show' );
            openPartGroupFindForm(qbc, multi);
        });
    }

    partGroupFindFormGridClickOK(rows) {
        angular.element( '#partGroupQuery' ).modal( 'hide' );
        let res = rows.map(item => {
            return item.partGroup;
        }).join();
        qbc.setFindValue(res);
    }
    partGroupFindFormClickCancel() {
        qbc.landCancel();
    }

    poNumberFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.poNumber = true;
        qbc.$timeout( () => {
            angular.element( '#poNumberQuery' ).modal( 'show' );
            openPoNumberFindForm(qbc, multi);
        });
    }

    poNumberFindFormGridClickOK(rows) {
        angular.element( '#poNumberQuery' ).modal( 'hide' );
        let res = rows.map(item => {
            return item.poNumber;
        }).join();
        qbc.setFindValue(res);
    }
    poNumberGridClickCancel() {
        angular.element( '#poNumberQuery' ).modal( 'hide' );
        qbc.landCancel();
    }

    procedureCodeFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.procedureCode = true;
        qbc.$timeout( () => {
            angular.element( '#ProcedureCodeQuery' ).modal( 'show' );
            openProcedureCodeFindForm(qbc, multi);
        });
    }

    procedureCodeFindFormGridClickOK(rows) {
        angular.element( '#ProcedureCodeQuery' ).modal( 'hide' );
        let res = rows.map(item => {
            return item.commRefNum;
        }).join();
        qbc.setFindValue(res);
    }
    procedureCodeFindFormGridClickCancel() {
        angular.element( '#ProcedureCodeQuery' ).modal( 'hide' );
        qbc.landCancel();
    }

    processCodeFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.processCode = true;
        qbc.$timeout( () => {
            angular.element( '#processCodeQuery' ).modal( 'show' );
            openProcessCodeFindForm(qbc, multi);
        });
    }

    processCodeFindFormGridClickOK(rows) {
        let res = rows.map(item => {
            return item.processCode;
        }).join();
        angular.element( '#processCodeQuery' ).modal( 'hide' );
        qbc.setFindValue(res);
    }
    processCodeFindFormClickCancel() {
        angular.element( '#processCodeQuery' ).modal( 'hide' );
        qbc.landCancel();
    }

    productGroupFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.productGroup = true;
        qbc.$timeout( () => {
            angular.element( '#productGroupQuery' ).modal( 'show' );
            openProductGroupFindForm(qbc, multi);
        });
    }

    productGroupFindFormGridClickOK(rows) {
        angular.element( '#productGroupQuery' ).modal( 'hide' );
        let res = rows.map(item => {
            return item.productGroup;
        }).join();
        qbc.setFindValue(res);
    }
    productGroupFindFormClickCancel() {
        angular.element( '#productGroupQuery' ).modal( 'hide' );
        qbc.landCancel();
    }

    programFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.program = true;
        qbc.$timeout( () => {
            angular.element( '#programQuery' ).modal( 'show' );
            openProgramFindForm(qbc, null, multi);
        });
    }

    programFindFormGridClickOK(rows) {
        angular.element( '#programQuery' ).modal( 'hide' );
        let res = rows.map(item => {
            return item.programCode;
        }).join();
        qbc.setFindValue(res);
    }
    programFindFormClickCancel() {
        angular.element( '#programQuery' ).modal( 'hide' );
        qbc.landCancel();
    }

    projectFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.project = true;
        qbc.$timeout( () => {
            angular.element( '#projectQuery' ).modal( 'show' );
            openProjectFindForm(qbc, null, multi, null);
        });
    }

    projectFindFormGridClickOK(rows) {
        angular.element( '#projectQuery' ).modal( 'hide' );
        let res = rows.map(item => {
            return item.project;
        }).join();
        qbc.setFindValue(res);
    }
    projectFindFormClickCancel() {
        angular.element( '#projectQuery' ).modal( 'hide' );
        qbc.landCancel();
    }

    siteCodeFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.supplier = true;
        qbc.$timeout( () => {
            angular.element( '#supplierQuery' ).modal( 'show' );
            openSupplierFindForm(qbc, null, multi, true);
        });
    }

    siteCodeFindFormGridClickOK(rows) {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        let res = rows.map(item => {
            return item.siteCode;
        }).join();
        qbc.setFindValue(res);
    }
    siteCodeFindFormClickCancel() {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        qbc.landCancel();
    }

    skillLevelFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.skillLevel = true;
        qbc.$timeout( () => {
            angular.element( '#skillLevelQuery' ).modal( 'show' );
            openSkillLevelFindForm(qbc, "TM", multi);
        });
    }

    skillLevelFindFormGridClickOK(row) {
        qbc.setFindValue(row.skillLevel);
    }
    skillLevelFindFormGridMutipleClickOK(rows) {
        let res = rows.map(item => {
            return item.skillLevel;
        }).join();
        qbc.setFindValue(res);
    }

    supplierFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.supplier = true;
        qbc.$timeout( () => {
            angular.element( '#supplierQuery' ).modal( 'show' );
            openSupplierFindForm(qbc, null, multi);
        });
    }

    supplierFindFormGridClickOK(row) {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        qbc.setFindValue(row.supplierNumber);
    }
    supplierFindFormGridClickMultiOK(rows) {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        let res = rows.map(item => {
            return item.supplierNumber;
        }).join();
        qbc.setFindValue(res);
    }
    supplierFindFormClickCancel() {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        qbc.landCancel();
    }

    workCenterFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.workCenter = true;
        qbc.$timeout( () => {
            openWorkCenterFindForm(qbc, multi);
        });
    }

    workCenterFindFormGridClickOK(rows) {
        let res;
        res = rows.map(item => {
            return item.workCenter;
        }).join();
        qbc.setFindValue(res);
    }
    workCenterFindFormClickCancel() {
        qbc.landCancel();
    }

    workOrderFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.workOrder = true;
        qbc.$timeout( () => {
            //angular.element( '#WorkOrderFind' ).modal('show');
            openWorkOrderFindForm(qbc, null, null, null, multi, null, false);
        });
    }

    selectWorkOrderFind(rows) {
        angular.element( '#WorkOrderFind' ).modal('hide');
        if (qbc.findElementMulti) {
            let res = rows.map(item => {
                return item.workOrder;
            }).join();
            qbc.setFindValue(res);
        } else {
            qbc.setFindValue(rows.workOrder);
        }
    }
    workOrderFindFormClickCancel() {
        angular.element( '#WorkOrderFind' ).modal('hide');
        qbc.landCancel();
    }

    moveToQueryTab(event) {
        this.buildFindElements();
        openQueryTab(event, 'queryFind');
    }

    productSubGroupFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.productSubGroup = true;
        qbc.$timeout( () => {
            angular.element( '#productSubGroupQuery' ).modal( 'show' );
            openProductSubGroupFindForm(qbc, multi);
        });
    }

    productSubGroupFindFormGridClickOK(rows) {
        angular.element( '#productSubGroupQuery' ).modal( 'hide' );
        let res = rows.map(item => {
            return item.productSubgroup;
        }).join();
        qbc.setFindValue(res);
    }
    productSubGroupFindFormClickCancel() {
        angular.element( '#productSubGroupQuery' ).modal( 'hide' );
        qbc.landCancel();
    }

    assetNumberFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.assetNumber = true;
        qbc.$timeout( () => {
            angular.element('#assetNumberQuery').modal('show');
            openAssetNumberFindForm(qbc, multi);
        });
    }

    assetNumberFindFormGridClickOK(rows, multi) {
        angular.element( '#assetNumberQuery' ).modal('hide');
        if (qbc.findElementMulti) {
            let res = rows.map(item => {
                return item.toolNum;
            }).join();
            qbc.setFindValue(res);
        } else {
            qbc.setFindValue(rows[0].toolNum);
        }
    }

    assetNumberGridClickCancel() {
        angular.element( '#assetNumberQuery' ).modal('hide');
        qbc.landCancel();
    }

    assetFamilyFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.assetFamily = true;
        qbc.$timeout( () => {
            angular.element( '#assetFamilyQuery' ).modal( 'show' );
            openAssetFamilyFindForm(qbc, multi);
        });
    }

    assetFamilyFindFormGridClickOK(rows) {
        angular.element( '#assetFamilyQuery' ).modal( 'hide' );
        if (qbc.findElementMulti) {
            let res = rows.map(item => {
                return item.toolFamily;
            }).join();
            qbc.setFindValue(res);
        } else {
            qbc.setFindValue(rows[0].toolFamily);
        }
    }

    operationFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.operationCode = true;
        qbc.$timeout( () => {
            openOperationFindForm(qbc, multi);
        });
    }

    selectOperationFind(rows) {
        if (qbc.findElementMulti) {
            let res = rows.map(item => {
                return item.operationCode;
            }).join();
            qbc.setFindValue(res);
        } else {
            qbc.setFindValue(rows[0].operationCode);
        }
    }

    workShiftFindForm(elementId, multi) {
        qbc.findElementId = elementId;
        qbc.findElementMulti = multi;
        qbc.findFormLoad.workShift = true;
        qbc.$timeout( () => {
            angular.element("#workShiftFind").modal("show");
            openWorkShiftFindForm(qbc, multi);
        });
    }

    workShiftFindFormGridClickOK(rows) {
        angular.element("#workShiftFind").modal("hide");
        if (qbc.findElementMulti) {
            let res = rows.map(item => {
                return item.workShift;
            }).join();
            qbc.setFindValue(res);
        } else {
            qbc.setFindValue(rows[0].workShift);
        }
    }

    updateCheckBoxValues(queryDetails) {
        if (queryDetails.checkBoxes) {
            for (let checkBox in queryDetails.checkBoxes) {
                this.qbContext.addCol[checkBox].val = queryDetails.checkBoxes[checkBox];
            }
        }
    }
}

export default QueryBuilderController;
