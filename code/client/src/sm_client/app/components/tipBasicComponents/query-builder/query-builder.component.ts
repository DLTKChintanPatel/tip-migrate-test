import { Component, Input, OnInit, Output, EventEmitter, AfterViewInit, ViewChild, ElementRef, SimpleChanges, OnChanges} from '@angular/core';
import {UIRouter} from '@uirouter/angular';
import DataService from '../../../common/dataservice/dataService';
import { TipBooleanType } from '../../../types/tipBasicTypes';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { ColumnSrcType, QueryBuilderElement, QueryBuilderQueryType, QueryBuilderRowType, QueryBuilderSecurityGroupType, QueryConditionType, QueryDetailsType, QueryLoadParamType, QueryRecord, QuerySourceType, QueryOperationType, RelationSrcType, QueryFieldType } from './query-builder.types';
import { BaseInterface } from '../../../common/dataservice/domain/baseInterface.model';
import { TipQaUiElement } from '../tip-qa-ui/tip-qa-ui.types';
import $log from 'hlog';
import { LoginIdSecurityGroupDTO } from '../../../common/dataservice/dto/loginIdSecurityGroupDTO.model';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import lodash from 'lodash';
import { showModal, showTab, hideTab} from 'src/sm_client/app/utils/htmlComponentUtils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { QuerySetupResponseDTO } from 'src/sm_client/app/common/dataservice/dto/querySetupResponseDTO.model';
import { QueryChoiceDTO } from 'src/sm_client/app/common/dataservice/dto/queryChoiceDTO.model';
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';

@Component({
  selector: 'query-builder',
  templateUrl: './query-builder.html'
})

export class QueryBuilderComponent extends BaseComponentController implements OnInit, AfterViewInit, OnChanges {
    @Input() lang: Map<string, string>;
    @Input() qbContext: QueryBuilderElement = {};
    @Input() quickFindQuery: QueryBuilderQueryType;

    @Output() clearQuery = new EventEmitter();
    @Output() loadQuery = new EventEmitter<QueryLoadParamType>();
    @Output() barCodeHandle = new EventEmitter();

	@ViewChild('deleteQueryModal', { static: false }) deleteQueryModal: ElementRef;
	@ViewChild('quickFindTab', { static: false }) quickFindTabElement: ElementRef;
	@ViewChild('queryBuilderTab', { static: false }) queryBuilderTabElement: ElementRef;
	@ViewChild('quickFindTabMenuItem', { static: false }) quickFindTabMenuElement: ElementRef;
	@ViewChild('queryBuilderTabMenuItem', { static: false }) queryBuilderTabMenuElement: ElementRef;

    dataService: DataService;
    messageDialogBoxService: MessageDialogBoxService;
    defaultQueryId: number = null;
    isDefault: TipBooleanType = 'F';
    ogDefaults: Map<string, string> = new Map<string, string>(); //migration: update name?
    columnSrc: ColumnSrcType = {};
    columns: QueryFieldType[] = [];
    quickFields: QueryFieldType[] = [];
    operations: Map<string, QueryOperationType[]> = new Map<string, QueryOperationType[]>(); 
    operationSrc: BaseInterface = {};
    valueSrc: BaseInterface = {};
    selectList: any;
    origSrc: BaseInterface = {};
    relationSrc: RelationSrcType = {};
    queryView: TipQaUiElement[] = [];
    quickFindView: TipQaUiElement[];
    column: TipQaUiElement;
    operation: TipQaUiElement;
    criteria: TipQaUiElement;
    rowCounter: number = 0;
    counter: number = 1;
    showActive: boolean = false;
    isQueryViewOnly: boolean = false;
    internalUser: boolean;
    showList: boolean = true;
	findFormLoad: Map<string, boolean> = new Map<string, boolean>();
	delimiters: string;
    splitRegEx: RegExp;
	allowedSecurityGroups: QueryBuilderSecurityGroupType[] = [];
	selectedSecurityGroups: QueryBuilderSecurityGroupType[] = [];
    isSingleSecGrp: boolean = false;
    showSavePublicQueryOption: boolean = false;
	dropdownSettings: IDropdownSettings;
	newQuery: QueryRecord;
    angularDataService: AngularDataService;
    lookUpUIElementById: Map<string|number, TipQaUiElement>;
    setup: QuerySetupResponseDTO;
    firstQuick: number;
    selectQueryId: number;
    rows: QueryBuilderRowType[];
    level: number;
    savedQueries: QueryRecord[];
    queryDdList: QueryRecord[];
    quickFindDetails: QueryDetailsType;
    supplierField: number;
    currentQuery: QueryRecord;
    defaultQuery: QueryRecord;
    currentQueryId: number;
    newDefQueryId: number;
    dataSource: TipQaUiElement;
    dropdownselection: string;
    bindValue: string;
    index: number;
    querySaveComplete: boolean;
    findElementId: string|number;
    findElementMulti: boolean;

	
    constructor(dataService: DataService, uiRouter : UIRouter, tipSharedService: TipSharedService, 
            messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
        super("queryBuilder", dataService, uiRouter, null, tipSharedService);
        
		this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        
		this.columnSrc.columns = this.columns;
        this.columnSrc.quickFields = this.quickFields;
        
        this.internalUser = this.userData.restrictSupplier == null && this.userData.restrictCustomer == null;
        
		this.delimiters = "[" + this.dataService.getListDelimiters() + "]";
        $log.info("delimiters: " + this.delimiters);
        this.splitRegEx = new RegExp(this.delimiters);
        $log.info("splitRegEx: " + this.splitRegEx);

        this.vari = this.dataService.returnLanguage();

        if (this.vari) {
            this.buildRelations();
        } else {
            this.tipSharedService.rootScope.$on('LANGUAGE_READY', () => {
                this.vari = this.dataService.returnLanguage();
                this.buildRelations();
            });
        }

        this.tipSharedService.rootScope.$on('UPDATE_LANG', () => {
            this.vari = this.dataService.returnLanguage();
            this.lang = this.vari[0];
            this.buildRelations();
        });

    }

	ngOnInit(): void {
		// Migration: init drop down settings

        
        // this.dropdownSettings = {
        //     "scrollableHeight": '150px',
        //     "scrollable":       true,
        //     "showCheckAll":     false,
        //     "showUncheckAll":   false,
        //     "checkBoxes":       true
        // };
	}

    ngAfterViewInit(): void {
        if (this.qbContext.disableQuickFind) {
            this.moveToQueryBuilder();
        } else {
            this.moveToQuickFind();
        }
	}

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['qbContext']) {
            this.getSetup();
        }
    }

    buildRelations(): void {
        $log.info("buildRelations", this.vari[0].ALL_MET);
        this.relationSrc.relations = [];
        this.relationSrc.relations.push({ "id": "OR", "name": this.vari[0].ANY_MET });
        this.relationSrc.relations.push({ "id": "AND", "name": this.vari[0].ALL_MET });
    }

    getSpace(row: QueryBuilderRowType): string {
        return "{'margin-left':'" + (row.level * 20) + "px'}";
    }

    assignDefaultValues(): void {
        this.selectedSecurityGroups = [];
        this.newQuery.savePublicBool = false;
        this.showSavePublicQueryOption = false;
        this.newQuery.allowedSecurityGroups = lodash.cloneDeep(this.allowedSecurityGroups);
        if (this.newQuery.allowedSecurityGroups && this.newQuery.allowedSecurityGroups.length > 0) {
            this.showSavePublicQueryOption = true;
            if (this.newQuery.allowedSecurityGroups.length == 1) {
                this.isSingleSecGrp = true;
                this.selectedSecurityGroups.push(this.newQuery.allowedSecurityGroups[0]);
            }
        }
    }

    addQuery(): void {
        $log.info("addQuery");
        this.newQuery = { 
			"id":        0,
            "name":      "",
            "isDefault": 'F',
            "details":   {}
        };
        this.addGroup();
        this.showList = false;
        this.assignDefaultValues();
    }

    clearSelectedGroups(): void {
        if (!this.newQuery.savePublic) {
            if (this.newQuery.allowedSecurityGroups.length > 1) {
                this.selectedSecurityGroups = [];
            }
        }
    }

    editQuery(query: QueryRecord): void {
        $log.info("editQuery: ", query);
        this.newQuery = lodash.cloneDeep(query);
        this.prepareUIFields(this.newQuery);
        this.showList = false;
        this.showSavePublicQueryOption = false;
        this.newQuery.savePublic = query.savePublic;
        this.newQuery.allowedSecurityGroups = lodash.cloneDeep(this.allowedSecurityGroups);
        this.selectedSecurityGroups = this.newQuery.allowedSecurityGroups.filter((row) => {
            return query.securityGroups.some((elem) => elem.acSecurityGroupPk == row.acSecGrpPk);
        });
        if (this.allowedSecurityGroups && this.allowedSecurityGroups.length > 0) {
            this.showSavePublicQueryOption = true;
            if (this.allowedSecurityGroups.length == 1) {
                this.isSingleSecGrp = true;
            }
        }
    }

    quickFind(): void {
        $log.info("quickFind", this);
        let crit = {
            "relation":   "AND",
            "conditions": []
        };
        let condition: QueryConditionType;
        let element = this.lookUpUIElementById[-3];
        condition.columnValue = element.dataSource[element.bindValue];
        element = this.lookUpUIElementById[-2];
        condition.operationValue = element.dataSource[element.bindValue];
        let op = this.getOpById(condition.operationValue as string);
        if ( op.valueAllowed == "T" ) {
            element = this.lookUpUIElementById[-1];
            condition.criteriaValue = this.captureValue(element, op);
            if (!this.validateCriteriaValueBasedOnValidationType(op.valueType, condition.criteriaValue, op.name)) {
				this.showWarningMessage("QUERY_CRIT_REQUIRED");
                return;
            }
        }
        crit.conditions.push(condition);
        let query: QueryRecord;
        query.id = 0;
        query.name = 'quickFind';
        query.details = crit;

        this.runQuery(query, 'QF');
    }

    clearQuickFind(): void {
        $log.info("clearQuickFind");
        // This is a reset to initial state, not really a clear.

        this.quickFindQuery = null; 
        this.columnSrc["column-1"] = this.firstQuick;
        this.operationSrc["operation-1"] = "";
        this.valueSrc["criteria-1"] = "";

        this.onColumnChange("column-1", -3);

        this.selectQueryId = 0;
        if (this.qbContext && this.qbContext.addCol && this.qbContext.addCol["gtTypeStockroom"] && this.userData.consolidatedSecurityGroup.allowCombAccessToTooltypes == 'T') {
            // clear type/stockroom fields
            this.qbContext.addCol["gtTypeStockroom"].gtType = '';
            this.qbContext.addCol["gtTypeStockroom"].stockroom = '';
        } else if (this.qbContext && this.qbContext.addCol && this.qbContext.addCol["gtTypeStockroom"]) {
            // reset to initial choice
            this.qbContext.addCol["gtTypeStockroom"].gtType = this.userData.gtData.gtype;
            this.qbContext.addCol["gtTypeStockroom"].stockroom = this.userData.gtData.stockRoom;
        }
        if (this.qbContext && this.qbContext.addCol && this.qbContext.addCol["active"]) {
            this.qbContext.addCol["active"].val = true;
        }
        if (this.clearQuery) {
            $log.info("clear called");
            this.clearQuery.emit();
        }
    }

    cloneQuery(query): void {
        $log.info("cloneQuery: ", query);
        this.newQuery = lodash.cloneDeep(query);
        this.newQuery.id = 0;
        this.newQuery.name = "";
        this.prepareUIFields(this.newQuery);
        this.showList = false;
        this.assignDefaultValues();
    }

    removeQuery(query): void {
        $log.info("removeQuery: ", query);
        this.newQuery = lodash.cloneDeep(query);
        showModal(this.deleteQueryModal.nativeElement);
    }

    cancelQuery(): void {
        this.showList = true;
        this.isSingleSecGrp = false;
    }

    addGroup(row?: QueryBuilderRowType): void {
        $log.info("addGroup: ", row);
        if (row) {
            let rowIndex = this.rows.findIndex( (item) => {
                return item.id === row.id;
            });
            // add group
            rowIndex++;
            this.rowCounter++;
            let newRow = this.buildGroupRow("AND", row.level + 1);
            this.rows.splice(rowIndex, 0, newRow);
            // add empty criteria to new group
            rowIndex++;
            this.newCriteriaRow(newRow.level, rowIndex);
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
        let newRow = this.buildGroupRow("AND", 0);
        this.rows.push(newRow);
        this.newCriteriaRow(newRow.level, 1);
        let ignoreProperties = [ "column-1", "columns", "quickFields" ];
        //Clear criteria from query builder
        Object.keys(this.columnSrc).forEach((key) => ignoreProperties.includes(key) || delete this.columnSrc[key]);
        //Clear the operation value from query builder
        Object.keys(this.operationSrc).forEach((key) => !key.startsWith("operation") || delete this.operationSrc[key]);
        //Clear the criteria value from query builder
        Object.keys(this.valueSrc).forEach((key) => key.startsWith("op") || delete this.valueSrc[key]);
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

    setDefaultQuery(query: QueryRecord): void {
        $log.info("setDefaultQuery ", query);
        this.saveQueryData(query);
        // clear other checks
        if (query.isDefault == 'T') {
            for (let item of this.savedQueries) {
                if (item.id != query.id && item.isDefault == 'T') {
                    item.isDefault = 'F';
                }
            }
        }
    }

    showLineClick(): void {
        if ( this.qbContext.addCol["showTrace"] && !this.qbContext.addCol["showLine"].val ) {
            this.qbContext.addCol["showTrace"].val = false;
        }
    }

    getSetup(): void {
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
        this.columnSrc.columns = this.columns;
        this.columnSrc.quickFields = this.quickFields;
        this.operations = new Map();

        this.angularDataService.getQuerySetup(params).subscribe(data => {
            $log.info('querySetup Received: ', data);
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.setup = data;

                let qfQuery: QueryBuilderQueryType = this.quickFindQuery;
                this.quickFindDetails = null;
                if (qfQuery) {
                    this.quickFindDetails = JSON.parse(qfQuery.conditions);
                }
                $log.info("qfDetails: ", this.quickFindDetails);

                this.setup.fields = this.setup.fields.filter(item => {
                    return this.userData.businessUnitObj.allowSearchComments == 'T' || (item.displayKey != 'CA_MEMO' && item.displayKey != 'NC_MEMO');
                });

                for ( let item of this.setup.fields ) {
                    if ( "SUPPLIER_NUMBER" == item.displayKey || "SUPPLIER" == item.displayKey ) {
                        this.supplierField = item.id;
                    }
                    let newc: QueryFieldType = {
                        "id":           item.id,
                        "name":         this.getVariMessage(item.displayKey),
                        "group":        this.getVariMessage(item.groupingKey),
                        "qOpGroupName": item.qOpGroupName,
                        "modalName":    item.modalName,
                        "mruName":      item.mruName,
                        "forceUpper":   item.forceUpper
                    };
                    this.columns.push(newc);
                }

                this.setup.quickFields = this.setup.quickFields.filter(item => {
                    return this.userData.businessUnitObj.allowSearchComments == 'T' || (item.displayKey != 'CA_MEMO' && item.displayKey != 'NC_MEMO');
                });

                this.firstQuick = null;
                for ( let item of this.setup.quickFields ) {
                    let newc: QueryFieldType = {
                        "id":           item.id,
                        "name":         this.getVariMessage(item.displayKey),
                        "qOpGroupName": item.qOpGroupName,
                        "modalName":    item.modalName,
                        "mruName":      item.mruName,
                        "forceUpper":   item.forceUpper
                    };
                    this.quickFields.push(newc);
                    if ( !this.firstQuick ) {
                        this.firstQuick = item.id;
                    }
                }
                if (this.quickFindDetails && this.quickFindDetails.conditions && this.quickFindDetails.conditions.length > 0) {
                    this.columnSrc["column-1"] = (this.quickFindDetails.conditions[0] as QueryConditionType).columnValue;
                } else {
                    this.columnSrc["column-1"] = this.firstQuick;
                }

                for ( let item2 of this.setup.operations ) {
                    let newOperation: QueryOperationType = {
                        "id":           item2.id,
                        "name":         this.getVariMessage(item2.displayKey),
                        "qOpGroupName": item2.qOpGroupName,
                        "valueAllowed": item2.valueAllowed,
                        "valueType":    item2.valueType
                    };
                    if ( this.operations.get(item2.qOpGroupName) ) {
                        this.operations.get(item2.qOpGroupName).push(newOperation);
                    } else {
                        this.operations.set(item2.qOpGroupName, [ newOperation ]);
                    }
                    // push selection choices into valueSrc
                    if ( item2.choices ) {
                        let myOptName = "op" + item2.id;
                        let choices = [];
                        for ( let choice of item2.choices ) {
                            let newSelect: QueryChoiceDTO = {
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
                        this.valueSrc[myOptName] = choices;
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
                //push the maps into operationSrc
                let this_ = this;
                this.operations.forEach(function(val, key) {
                    let name = "op" + key;
                    this_.operationSrc[name] = val;
                    // if only a single operation, default it
                    if ( val.length == 1 ) {
                        this_.ogDefaults[key] = val[0].id;
                    }
                });


                // migration update the following section to promise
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
                        this.waitForDefaultQuery(1);
                    } else if (this.defaultQuery) {
                        this.runQuery(this.defaultQuery, 'QB');
                    }
                }
                this.origSrc = lodash.cloneDeep(this.valueSrc);
            }
            setTimeout(() => {
                if (this.qbContext.disableQuickFind) {
                    this.moveToQueryBuilder();
                } else {
                    this.moveToQuickFind();
                }
            }, 0);
        });
    }

    getSavedQueries() {
        return new Promise((resolve) => {
            if ( this.internalUser ) {
                    this.getUserSavedQueries().then((data) => {
                        resolve
                    });
                } else if (this.userData.restrictSupplier && this.userData.restrictAccessToCustomer == null) {
                    this.getSupplierQuery();
                } else if (this.userData.restrictSupplier == null && this.userData.restrictCustomer) {
                    this.getCustomerQuery();
                } else {
                    this.getSupplierAndCustomerQuery();
                }
        });
    }

    buildFindElements(): void {
        $log.info("buildFindElements");
        this.quickFindView = [];

        let column: TipQaUiElement = {
            "id":                -3,
            "elementType":       "QBdropdown",
            "displayLabelID":    "BLANK",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSource":        this.columnSrc,
            "dropdownselection": "quickFields",
            "width":             'col-xs-12 col-sm-6 col-md-2',
            "bindValue":         "column-1",
            "ngChangeEvent":     this.onColumnChangeEvent.bind(this),

        };

        let operation: TipQaUiElement = {
            "id":                -2,
            "elementType":       "QBdropdownOper",
            "displayLabelID":    "BLANK",
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSource":        this.operationSrc,
            "width":             'col-xs-12 col-sm-6 col-md-3',
            "bindValue":         "operation-1",
            "ngChangeEvent":     this.onOperationChangeEvent.bind(this),
        };

        let criteria: TipQaUiElement = {
            "id":               -1,
            "elementType":      "QBinput",
            "displayLabelID":   "CRITERIA",
            "isVisible":        true,
            "isReadOnly":       false,
            "drawRedBorder":    false,
            "dataSource":       this.valueSrc,
            "width":            'col-xs-12 col-sm-6 col-md-3',
            "bindValue":        "criteria-1",
            "ngEnterEvent":     this.criteriaOnEnter.bind(this)
        };

        this.quickFindView.push(column);
        this.quickFindView.push(operation);
        this.quickFindView.push(criteria);

        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap([ this.queryView, this.quickFindView ]);

        if (column.dataSource[column.bindValue]) {
            this.onColumnChange("column", -3);
        }
        if (this.quickFindDetails && this.quickFindDetails.conditions && this.quickFindDetails.conditions.length > 0) {
            let item = this.quickFindDetails.conditions[0] as QueryConditionType;
            let oid = item.operationValue;
            operation.dataSource[operation.bindValue] = oid;
            this.onOperationChange("operation", -2);
            let op = this.getOpById(oid as string);
            switch ( op.valueType ) {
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
                    if ( op.valueAllowed == "T") {
                        criteria.defaultValue = item.criteriaValue[0];
                    } else {
                        criteria.defaultValue = "";
                    }
                    criteria.dataSource[criteria.bindValue] = criteria.defaultValue;
                    break;
            }
        }
    }

    waitForDefaultQuery(loop: number): void {
        $log.info("waitForDefaultQuery", loop );
        if (!this.defaultQuery && loop < 20) {
            setTimeout(() => {
                this.waitForDefaultQuery(++loop);
            }, 100);
        } else {
            $log.info("defaultQueryId: " + this.defaultQueryId);
            if (this.defaultQuery) {
                this.runQuery(this.defaultQuery, 'QB');
            }
        }
    }

    getUserSavedQueries(eId?: number): Promise<boolean> {
        $log.info("getUserSavedQueries:queryType: " + this.qbContext.queryType);
        let params = { "queryType": this.qbContext.queryType };

        return new Promise<boolean>((resolve) => {
            this.angularDataService.getUserSavedQueries(params).subscribe(data => {
                $log.info('getUserSavedQueries Received: ', data);
                if (data.message) {
                    this.showWarningMessage(data.message);
                    resolve(false);
                } else {
                    let tempQueries = data.queries;
    
                    this.savedQueries = [];
                    this.queryDdList = [];
                    let newBlankQuery: QueryRecord = { "id": 0, "name": " " };
                    this.queryDdList.push(newBlankQuery);
                    this.selectQueryId = 0;
    
                    if ( tempQueries && tempQueries.length > 0 ) {
                        for ( let item of tempQueries ) {
                            let queryDetails = JSON.parse(item.conditions);
                            let newQuery: QueryRecord = { 
                                "id":             item.id,
                                "name":           item.name,
                                "isDefault":      item.qDefault,
                                "details":        queryDetails,
                                "ownerId":        item.ownerId,
                                "savePublicBool":     item.savePublic == 'T',
                                "securityGroups": item.securityGroups
                            };
                            this.savedQueries.push(newQuery);
                            this.queryDdList.push(newQuery);
                            if ( newQuery.isDefault == 'T' ) {
                                this.defaultQuery = newQuery;
                                this.defaultQueryId = newQuery.id;
                                this.newDefQueryId = newQuery.id;
                                this.currentQuery = this.defaultQuery;
                                this.currentQueryId = newQuery.id;
                                this.isDefault = 'T';
                                if (this.qbContext.autoLoad) {
                                    this.selectQueryId = newQuery.id;
                                    this.updateCheckBoxValues(newQuery.details);
                                }
                            }
                        }
                    }
                    if (eId) {
                        this.selectQueryId = eId;
                        this.currentQuery = this.getSavedQueryById(eId);
                        this.currentQueryId = eId;
                        this.isDefault = this.currentQuery.isDefault;
                        this.updateCheckBoxValues(this.currentQuery.details);
                        this.runQuery(this.currentQuery, 'QB');
                    }
                    if (data.securityGroupList) {
                        this.allowedSecurityGroups = data.securityGroupList.map(row => {
                            let newRow: QueryBuilderSecurityGroupType = row;
                            newRow.label = row.securityGroup;
                            return newRow;
                        });
                    }
                    resolve(true);
                }
            });
        });
    }

    applyQuery() {
        $log.info("applyQuery");
        if ( this.validateQueryBuilderRequiredFields() ) {
            let params: QueryBuilderQueryType = { "queryType": this.qbContext.queryType };
            $log.info("applyQuery: " + params);
            let crit = this.captureConditions();
            //Add other modules with Active status here &&
            if ( this.qbContext.addCol && this.qbContext.addCol["active"] && this.qbContext.addCol["active"].display ) {
                params.rStatus = this.qbContext.addCol["active"].val ? 'A' : 'I';
            }
            params.previewQuery = true;
            params.conditions = JSON.stringify(crit);
            this.loadData(params, 'QB');
            this.selectQueryId = 0;
        }
    }

    runQuery(query: QueryRecord, querySource: QuerySourceType) {
        let params: QueryBuilderQueryType = { "queryType": this.qbContext.queryType };
        let conditions = lodash.cloneDeep(query.details);
        if (conditions.checkBoxes) {
            delete conditions.checkBoxes;
        }
        params.conditions = JSON.stringify(conditions);
        if ( this.qbContext.addCol ) {
            if ( this.qbContext.addCol["showLine"] ) {
                params.showLine = this.qbContext.addCol["showLine"].val;
            }
            if ( this.qbContext.addCol["showTrace"] ) {
                params.showTrace = this.qbContext.addCol["showTrace"].val;
            }
            if ( this.qbContext.addCol["limitToLevelOne"] ) {
                params.limitToLevelOne = this.qbContext.addCol["limitToLevelOne"].val;
            }
            if ( this.qbContext.addCol["radio"] && this.qbContext.addCol["radio"].model ) {
                params.radioChoice = this.qbContext.addCol["radio"].model;
            }
            if ( this.qbContext.addCol["gtTypeStockroom"] && this.qbContext.addCol["gtTypeStockroom"].display ) {
                params.toolType = this.qbContext.addCol["gtTypeStockroom"].gtType ? this.qbContext.addCol["gtTypeStockroom"].gtType : null;
                params.stockRoom = this.qbContext.addCol["gtTypeStockroom"].stockroom ? this.qbContext.addCol["gtTypeStockroom"].stockroom : null;
            }
            if ( this.qbContext.addCol["active"] && this.qbContext.addCol["active"].display ) {
                params.rStatus = this.qbContext.addCol["active"].val ? 'A' : 'I';
            }
        }
        this.loadData(params, querySource);
    }

    loadData(params: QueryBuilderQueryType, querySource: QuerySourceType) {
        $log.info("loadData called");
        this.loadQuery.emit({"params": params, "querySource": querySource});
    }

    getSupplierQuery() {
        let query: QueryRecord = {
            "id":        -1,
            "name":      "defaultSupplier",
            "isDefault": 'F'
        };
        query.details = { "conditions": [] } ;
        this.defaultQuery = query;
        this.defaultQueryId = -1;
    }

    getCustomerQuery() {
        let query: QueryRecord = {
            "id":        -1,
            "name":      "defaultCustomer",
            "isDefault": 'F'
        };
        query.details = { "conditions": [] } ;
        this.defaultQuery = query;
        this.defaultQueryId = -1;
    }

    getSupplierAndCustomerQuery() {
        let query: QueryRecord = {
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
        var arr = this.operations.get(opGroup);
        return arr.find(function(o) {
            return o.id == oid;
        });
    }

    getOpById(oid: string): QueryOperationType {
        let iter = this.operations.values();
        let arr: QueryOperationType[];
        while ((arr = iter.next().value)) {
            let op = arr.find((o) => {
                return o.id === oid;
            });
            if (op) {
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
        uiLayoutUtils.setScreenViewOnly([this.queryView]);
    }

    buildGroupRow(relate, level) {
        let keyName = "relation" + this.rowCounter;
        this.relationSrc[keyName] = relate;
        let row: QueryBuilderRowType;
        row.id = this.rowCounter;
        row.type = "group";
        row.level = level;
        row.elements = [];
        let rowElement: TipQaUiElement = {
            "elementType":       "QBdropdown",
            "isRequired":        false,
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSource":        this.relationSrc,
            "dropdownselection": "relations",
            "bindValue":         keyName,
            "width":             'col-xs-12 col-sm-9 col-md-6'
        };
        row.elements.push(rowElement);
        this.queryView.push(rowElement);
        return row;
    }

    processGroup(group, level) {
        this.rowCounter++;
        if ( !group.relation ) {
            group.relation = "AND";
        }
        this.rows.push(this.buildGroupRow(group.relation, level));
        group.conditions.forEach(function (item) {
            this.rowCounter++;
            if ( item.conditions ) {
                // group
                this.processGroup(item, level + 1);
            } else {
                // criteria
                this.rowCounter++;
                $log.info("columnValue: " + item.columnValue);
                let columnField = lodash.cloneDeep(this.column);
                columnField.id = this.counter++;
                columnField.bindValue = "column" + this.rowCounter;
                columnField.defaultValue = item.columnValue;
                columnField.dataSource = this.columnSrc;
                columnField.dataSource[columnField.bindValue] = columnField.defaultValue;
                columnField.ngChangeEvent = (bindValue, id) => {
                    this.onColumnChange(bindValue, id);
                };

                let opGroup = "";
                if ( item.columnValue ) {
                    let field = this.getColumnById(item.columnValue);
                    opGroup = "op" + field.opGroup;
                }
                $log.info("prepareUIFields opGroup: " + opGroup);

                let operationField = lodash.cloneDeep(this.operation);
                operationField.id = this.counter++;
                operationField.dropdownselection = opGroup;
                operationField.bindValue = "operation" + this.rowCounter;
                operationField.defaultValue = String(item.operationValue);
                operationField.dataSource = this.operationSrc;
                operationField.dataSource[operationField.bindValue] = operationField.defaultValue;
                operationField.ngChangeEvent = (bindValue, id) => {
                    this.onOperationChange(bindValue, id);
                };

                let op: QueryOperationType = { "valueType": "" };
                if ( item.operationValue ) {
                    op = this.getOpById(item.operationValue);
                }
                $log.info("prepareUIFields op: " + op);

                let criteriaField = lodash.cloneDeep(this.criteria);
                criteriaField.id = this.counter++;
                criteriaField.bindValue = "criteria" + this.rowCounter;
                criteriaField.dataSource = this.valueSrc;
                switch ( op.valueType ) {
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
                switch ( op.valueType ) {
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
                        if ( op.valueAllowed == "T") {
                            criteriaField.defaultValue = item.criteriaValue[0] ? new Date(item.criteriaValue[0]) : null;
                        } else {
                            criteriaField.defaultValue = null;
                        }
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                    default:
                        if ( op.valueAllowed == "T") {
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

                let row: QueryBuilderRowType = {};
                row.id = this.rowCounter;
                row.level = level;
                row.elements = [];
                row.elements.push(columnField);
                row.elements.push(operationField);
                row.elements.push(criteriaField);
                this.rows.push(row);

                this.queryView.push(columnField);
                this.queryView.push(operationField);
                this.queryView.push(criteriaField);
            }
        });
    }

    prepareUIFields(query) {
        this.column = {
            "elementType":       "QBdropdownOper",
            "displayLabelID":    "BLANK",
            "isRequired":        false,
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSource":        this.columnSrc,
            "dropdownselection": "columns",
            "width":             'col-xs-12 col-sm-6 col-md-3',
            "ngChangeEvent": this.onColumnChangeEvent.bind(this)
        };
        this.operation = {
            "elementType":       "QBdropdownOper",
            "displayLabelID":    "BLANK",
            "isRequired":        false,
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSource":        this.operationSrc,
            "width":             'col-xs-12 col-sm-6 col-md-3',
            "ngChangeEvent": this.onOperationChangeEvent.bind(this),
        };
        this.criteria = {
            "displayLabelID": "CRITERIA",
            "isVisible":      true,
            "isReadOnly":     false,
            "isRequired":     false,
            "drawRedBorder":  false,
            "width":          'col-xs-12 col-sm-6 col-md-3',
            "ngEnterEvent":   this.applyQuery.bind(this)
        };

        this.queryView = [];
        this.counter = 1;
        this.rowCounter = 0;
        this.rows = [];
        this.level = 0;

        this.processGroup(query.details, 0);

        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap([ this.queryView, this.quickFindView ]);
    }

    onChangeOfSavedQueryDropdown() {
        $log.info("onChangeOfSavedQueryDropdown", this.selectQueryId);
        if (this.selectQueryId != 0) {
            let query = this.getSavedQueryById(this.selectQueryId);
            this.updateCheckBoxValues(query.details);
            this.runQuery(query, 'QB');
        }
    }

    onColumnChangeEvent($event: Event, element: TipQaUiElement) {
        this.onColumnChange(element.bindValue, element.id);
    }

    onColumnChange(bindValue, id) {
        $log.info("onColumnChange", bindValue, id);
        let menu = this.lookUpUIElementById[id];
        let oid = menu.dataSource[menu.bindValue];
        $log.info("onColumnChange.oid = " + oid);
        let field = id >= 0 ? this.getColumnById(oid) : this.getQuickColumnById(oid);

        let ogName = field.qOpGroupName;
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

    onOperationChangeEvent($event: Event, element: TipQaUiElement) {
        this.onOperationChange(element.bindValue, element.id);
    }

    onOperationChange(bindValue: string, id: string|number) {
        $log.info("onOperationChange", bindValue, id);
        let menu = this.lookUpUIElementById[id];
        let oid = menu.dataSource[menu.bindValue];
        $log.info("onOperationChange.oid = " + oid);
        if ( oid ) {
            let op = this.getOpById(oid);
            let element = this.lookUpUIElementById[id as number + 1];
            if ( op.valueAllowed == "F" ) {
                element.isReadOnly = true;
                element.dataSource[element.bindValue] = "";
                element.elementType = "QBinput";
            } else {
                element.isReadOnly = false;
                element.dataSource[element.bindValue] = "";
                switch ( op.valueType ) {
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
                        this.valueSrc = lodash.cloneDeep(this.origSrc);
                        element.dataSource[element.bindValue] = lodash.cloneDeep(this.valueSrc["op" + oid].map(x => x.id));
                        if (this.valueSrc["op" + oid].filter(x => x.val2 != null).length > 0) {
                            element.selectList = lodash.cloneDeep(this.valueSrc["op" + oid]);
                            let list = lodash.cloneDeep(this.valueSrc["op" + oid].filter(x => x.val2 == 'T'));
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
                            if (op.valueType == "listtextfind") {
                                element.multi = true;
                            } else {
                                element.multi = false;
                            }
                            let cid = id as number - 1;  // this is the column choice field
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
                        $log.info(op.valueType + ": ", element);
                        break;
                    default:
                        {
                            let cid = id as number - 1;  // this is the column choice field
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
        let cc:QueryDetailsType = {};
        cc.relation = row.elements[0].dataSource[row.elements[0].bindValue];
        cc.conditions = [];
        this.index++;
        this.captureCriteria(cc.conditions, row.level);
        return cc;
    }

    captureCriteria(carr, cl) {
        for ( this.index; this.index < this.rows.length; this.index++ ) {
            let row: QueryBuilderRowType = this.rows[this.index];
            let tc = null;
            if ( row.type == 'group') {
                tc = this.captureGroup(row);
                carr.push(tc);
            } else if ( row.level == cl ) {
                tc = this.captureRow(row);
                carr.push(tc);
            } else {
                this.index--;
                break;
            }
        }
    }

    captureConditions() {
        $log.info("captureConditions");
        this.index = 0;

        let tc = null;

        let row = this.rows[0];
        if ( row.type == 'group' ) {
            tc = this.captureGroup(row);
        }
        return tc;
    }

    captureValue(element, op) {
        let result = [];
        switch ( op.valType ) {
            case "listtext":
            case "listtextmru":
            case "listtextfind":
            case "listtextfindmru": {
                let str = element.dataSource[element.bindValue];
                $log.info("str: " + str);
                let temp = str.split(this.splitRegEx);
                temp.forEach(function(s) {
                    $log.info("s: " + s);
                    if ( s.trim() ) {
                        result.push(s.trim());
                    }
                });
                break;
            }
            case "doubledate":
                result.push(dateToFrmtDate(element.dataSource[element.bindValue]) );
                result.push(dateToFrmtDate(element.dataSource[element.bindValue2]));
                break;
            case "doublenumber":
                result.push(element.dataSource[element.bindValue]);
                result.push(element.dataSource[element.bindValue2]);
                break;
            case "date":
                result.push(dateToFrmtDate(element.dataSource[element.bindValue]));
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

    captureRow(row: QueryBuilderRowType) {
        let tempCondition: QueryConditionType = {};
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
                    let op = self.getOpById(tempCondition.operationValue as string);
                    if ( op.valueAllowed == "T" ) {
                        tempCondition[key] = self.captureValue(element, op);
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
            "dataSourceName":    "columnSrc",
            "dataSource":        this.columnSrc,
            "dropdownselection": "columns",
            "bindValue":         "column" + this.rowCounter,
            "width":             'col-xs-12 col-sm-6 col-md-3',
            "ngChangeEventName": this.onColumnChangeEvent.bind(this)
        };
        this.queryView.push(columnField);

        let operationField = {
            "id":                this.counter++,
            "elementType":       "QBdropdownOper",
            "isRequired":        false,
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "operationSrc",
            "dataSource":        this.operationSrc,
            "dropdownselection": "",
            "bindValue":         "operation" + this.rowCounter,
            "width":             'col-xs-12 col-sm-6 col-md-3',
            "ngChangeEvent":     this.onOperationChangeEvent.bind(this)
        };

        this.queryView.push(operationField);

        let criteriaField = {
            "id":             this.counter++,
            "elementType":    "QBinput",
            "isVisible":      true,
            "isReadOnly":     false,
            "isRequired":     false,
            "drawRedBorder":  false,
            "dataSourceName": "valueSrc",
            "dataSource":     this.valueSrc,
            "bindValue":      "criteria" + this.rowCounter,
            "displayLabelID": "BLANK",
            "width":          'col-xs-12 col-sm-6 col-md-3',
            "ngEnterEvent":   this.applyQuery.bind(this)  
        };
        criteriaField.ngEnterEvent = this.applyQuery;
        this.queryView.push(criteriaField);

        let row: QueryBuilderRowType = {};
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
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap([ this.queryView, this.quickFindView ]);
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
			this.showWarningMessage("QUERY_NAME_IS_BLANK");
            return;
			
        }

        let equery = this.getSavedQueryByName(this.newQuery.name);

        if ( equery && this.newQuery.id != equery.id ) {
			this.showWarningMessage("QUERY_NAME_EXISTS");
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
        if (this.qbContext.addCol && this.qbContext.addCol['showTaskPlanningDetail'] && this.qbContext.addCol['showTaskPlanningDetail'].display) {
            this.newQuery.details.checkBoxes = new Map<string, TipBooleanType>();
            this.newQuery.details.checkBoxes['showTaskPlanningDetail'] = this.qbContext.addCol['showTaskPlanningDetail'].val;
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
            "securityGroups": this.selectedSecurityGroups ? this.selectedSecurityGroups.map(row => row.acIdSecgrpRelPk) : []
        };

        this.angularDataService.saveUserQuery(params).subscribe(data => {
            $log.info('Received: ', data);
            if ( data.message ) {
				this.showWarningMessage(data.message);
            } else {
                this.querySaveComplete = true;
                let savedId = data.id;
                $log.info("savedId: " + savedId);
                if ( this.internalUser && this.isDefault ) {
                    this.defaultSuppliers();
                }
                this.getUserSavedQueries(savedId);
                this.showList = true;
            }
        });
    }

    deleteQuery() {
        var self = this;
        var params = {
            "id":        this.newQuery.id,
            "queryType": this.qbContext.queryType
        };
        this.angularDataService.deleteUserQuery(params).subscribe( data => {
            if (data.message) {
				this.showWarningMessage(data.message);
            } else {
                $log.info('query deleted successfully');
                self.getUserSavedQueries();
                self.waitForDefaultQuery(1);
            }
        });
    }

    defaultSuppliers() {
        this.angularDataService.getDefaultVNumbers().subscribe(data =>{
            $log.info("defaultSuppliers: " + data);
            if ( data ) {
                $log.info("vnumbers: " + data.vnumbers.length);
                this.dataService.getUser().getUserData().suppliers = data.vnumbers;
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
                if ( operation.valueAllowed == "T" ) {
                    let criteriaValue = this.captureValue(row.elements[2], operation);
                    $log.info("criteriaValue: " + criteriaValue);
                    isValid = this.validateCriteriaValueBasedOnValidationType( operation.valueType, criteriaValue, operation.name);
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
                this.drawRedBorders();
            } catch (e) {
                // do nothing. this catch block is added so that the app doesnt break.
            }
            // this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
            // let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
            // this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
			this.showWarningMessage("ENTER_REQUIRED_FIELDS");
        }

        if ( critCount == 0 ) {
            isValid = false;
			this.showWarningMessage("QUERY_CRIT_REQUIRED");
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
                    }
                    if ( !(typeof criteriaValue[0] === 'number' && isFinite(criteriaValue[0])) ) {
                        isValid = false;
                    }
                    if ( !(typeof criteriaValue[1] === 'number' && isFinite(criteriaValue[1])) ) {
                        isValid = false;
                    }
                    break;
                case "doubledate":
                    if ( !criteriaValue[0] || !criteriaValue[1] ) {
                        isValid = false;
                    }
                    if (typeof criteriaValue[0] === 'string' && typeof criteriaValue[1] === 'string') {
                        if ( !dateRegExp.test(criteriaValue[0]) || !dateRegExp.test(criteriaValue[1]) ) {
                            isValid = false;
                        }
                    } else {
                        isValid = false;
                    }
                    break;
                case "number":
                    if ( !criteriaValue[0] ) {
                        isValid = false;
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
                    }
                    if (typeof criteriaValue[0] === 'string') {
                        if ( !dateRegExp.test(criteriaValue[0]) ) {
                            isValid = false;
                        }
                    } else {
                        isValid = false;
                    }
                    break;
                default:
                // covers "text" (and find/mru variations), "listtext" (and find/mru variations), "choice", and "choicemulti"
                    if ( criteriaValue[0] == null ) {
                        isValid = false;
                    }
                    for ( let j = 0; j < criteriaValue.length; j++ ) {
                        if ( !(typeof criteriaValue[j] === 'string' || criteriaValue[j] instanceof String) ) {
                            isValid = false;
                        }
                    }
                    break;
            }
        }
        return isValid;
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
        let element = this.lookUpUIElementById[this.findElementId];
        element.dataSource[element.bindValue] = res;
    }

    // approvalFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     let modType = null;
    //     switch (this.qbContext.queryType) {
    //         case "AM":
    //         case "CA":
    //         case "CH":
    //         case "DM":
    //         case "IP":
    //         case "NC":
    //         case "RI":
    //         case "FME":
    //             modType = this.qbContext.queryType;
    //             break;
    //         case "SN_TC":
    //             modType = "SN";
    //             break;
    //         case "TM_CLS":
    //         case "TM_CTP":
    //         case "TM_PM":
    //         case "TM_PTS":
    //             modType = "TM";
    //             break;
    //         case "GT_AT":
    //         case "GT_MS":
    //         case "GT_PR":
    //             modType = "GT";
    //             break;
    //         case "SI":
    //             modType = "RI";
    //             break;
    //         default:
    //             // no modType
    //             break;
    //     }
    //     modType = "QB-" + modType;
    //     this.findFormLoad.approvalGroup = true;
    //     setTimeout( () => {
    //         //angular.element('#findAssigneeModel').modal('show');
    //         openPersonApprovalGroupModal(qbc, modType, false, multi);
    //     });
    // }

    // approvalGroupFindFormGridClickOK(rows) {
    //     angular.element('#findAssigneeModel').modal('hide');
    //     let res = rows.map(item => {
    //         return item.approver;
    //     }).join();
    //     this.setFindValue(res);
    // }
    // approvalGroupFindFormGridClickCancel() {
    //     angular.element('#findAssigneeModel').modal('hide');
    // }

    // binLocationFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.binLocation = true;
    //     setTimeout( () => {
    //         angular.element( '#binLocationQuery' ).modal( 'show' );
    //         openBinLocationFindForm(qbc, null, multi);
    //     });
    // }

    // binLocFindFormGridClickOK(rows) {
    //     let res = rows.map(item => {
    //         return item.binLocationCode;
    //     }).join();
    //     this.setFindValue(res);
    // }

    // categoryCodeFindFormGridClickOK(row) {
    //     let res = row.category;
    //     angular.element( '#categoryCodeQuery' ).modal( 'hide' );
    //     this.setFindValue(res);
    // }
    // categoryCodeFindFormGridMutipleClickOK(rows) {
    //     let res = rows.map(item => {
    //         return item.category;
    //     }).join();
    //     angular.element( '#categoryCodeQuery' ).modal( 'hide' );
    //     this.setFindValue(res);
    // }
    // caCategoryFindFormGridClickCancel() {
    //     angular.element( '#categoryCodeQuery' ).modal( 'hide' );
    // }

    // caCodeFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.caCode = true;
    //     setTimeout( () => {
    //         angular.element( '#caCodeQuery' ).modal( 'show' );
    //         openCaCodeFindForm(qbc, multi);
    //     });
    // }

    // caCodeFindFormGridClickOK(row) {
    //     let res = row.correctCode;
    //     angular.element( '#caCodeQuery' ).modal( 'hide' );
    //     this.setFindValue(res);
    // }
    // caCodeFindFormGridMutipleClickOK(rows) {
    //     let res = rows.map(item => {
    //         return item.correctCode;
    //     }).join();
    //     angular.element( '#caCodeQuery' ).modal( 'hide' );
    //     this.setFindValue(res);
    // }
    // caCodeFindFormGridClickCancel() {
    //     angular.element( '#caCodeQuery' ).modal( 'hide' );
    // }

    // caCategoryFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.caCategory = true;
    //     setTimeout( () => {
    //         angular.element( '#categoryCodeQuery' ).modal( 'show' );
    //         openCategoryCodeFindForm(qbc, multi, "CA");
    //     });
    // }

    // dmCategoryFindFormGridClickOK(rows) {
    //     let res = rows[0].dmCategory;
    //     angular.element( '#dmCategoryQuery' ).modal( 'hide' );
    //     this.setFindValue(res);
    // }

    // dmCategoryFindFormGridMutipleClickOK(rows) {
    //     let res = rows.map(item => {
    //         return item.dmCategory;
    //     }).join();
    //     angular.element( '#dmCategoryQuery' ).modal( 'hide' );
    //     this.setFindValue(res);
    // }

    // dmCategoryFindFormGridClickCancel() {
    //     angular.element( '#dmCategoryQuery' ).modal( 'hide' );
    // }

    // dmCategoryFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.dmCategory = true;
    //     setTimeout( () => {
    //         angular.element( '#dmCategoryQuery' ).modal( 'show' );
    //         openDMCategoryFindForm(qbc, null, multi);
    //     });
    // }

    // keywordFindFormGridClickOK(rows) {
    //     let res = rows[0].keyword;
    //     angular.element( '#keywordQueryDm' ).modal( 'hide' );
    //     this.setFindValue(res);
    // }

    // keywordFindFormGridMutipleClickOK(rows) {
    //     let res = rows.map(item => {
    //         return item.keyword;
    //     }).join();
    //     angular.element( '#keywordQueryDm' ).modal( 'hide' );
    //     this.setFindValue(res);
    // }

    // keywordGridClickCancel() {
    //     angular.element( '#keywordQueryDm' ).modal( 'hide' );
    // }

    // keywordFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.keyword = true;
    //     setTimeout( () => {
    //         angular.element( '#keywordQueryDm' ).modal( 'show' );
    //         openkeywordFindForm(qbc, multi);
    //     });
    // }

    // causeCodeFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.causeCode = true;
    //     setTimeout( () => {
    //         angular.element( '#causeCodeQuery' ).modal( 'show' );
    //         let modType = null;
    //         switch (this.qbContext.queryType) {
    //             case "CA":
    //             case "CH":
    //             case "NC":
    //                 modType = this.qbContext.queryType;
    //                 break;
    //             default:
    //                 // no modType
    //                 break;
    //         }
    //         openCauseCodeFindForm(qbc, modType, multi);
    //     });
    // }

    // causeCodeFindFormGridClickOK(row) {
    //     let res = row.causeCode;
    //     angular.element( '#causeCodeQuery' ).modal( 'hide' );
    //     this.setFindValue(res);
    // }
    // causeCodeFindFormGridMutipleClickOK(rows) {
    //     let res = rows.map(item => {
    //         return item.causeCode;
    //     }).join();
    //     angular.element( '#causeCodeQuery' ).modal( 'hide' );
    //     this.setFindValue(res);
    // }
    // causeCodeFindFormGridClickCancel() {
    //     angular.element( '#causeCodeQuery' ).modal( 'hide' );
    // }

    // contractFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.contract = true;
    //     setTimeout( () => {
    //         angular.element( '#contractQuery' ).modal( 'show' );
    //         openContractFindForm(qbc, multi);
    //     });
    // }

    // contractFindFormGridClickOK(rows) {
    //     angular.element( '#contractQuery' ).modal( 'hide' );
    //     let res = rows.map(item => {
    //         return item.contract;
    //     }).join();
    //     this.setFindValue(res);
    // }
    // contractFindFormGridClickCancel() {
    //     angular.element( '#contractQuery' ).modal( 'hide' );
    // }

    // defectCodeFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     let modType = null;
    //     switch (this.qbContext.queryType) {
    //         case "IP":
    //         case "CH":
    //         case "NC":
    //             modType = {
    //                 "moduleType": this.qbContext.queryType
    //             };
    //             break;
    //         case "SN":
    //             modType = {
    //                 "moduleType": "SN"
    //             };
    //             break;
    //         default:
    //             // no modType
    //             break;
    //     }
    //     this.findFormLoad.defectCode = true;
    //     setTimeout( () => {
    //         angular.element( '#defectCodeFindForm' ).modal( 'show' );
    //         openDefectCodeFindForm(qbc, modType, multi);
    //     });
    // }

    // defectCodeFindFormGridClickOK(rows) {
    //     angular.element('#defectCodeFindForm').modal("hide");
    //     let res = rows.map(item => {
    //         return item.defectCode;
    //     }).join();
    //     this.setFindValue(res);
    // }
    // defectCodeFindFormGridClickCancel() {
    //     angular.element('#defectCodeFindForm').modal("hide");
    // }

    // defectLocationFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.defectLocation = true;
    //     setTimeout( () => {
    //         angular.element( '#defectLocationQuery' ).modal( 'show' );
    //         let modType = null;
    //         switch (this.qbContext.queryType) {
    //             case "CA":
    //             case "IP":
    //             case "NC":
    //             case "RI":
    //                 modType = this.qbContext.queryType;
    //                 break;
    //             case "SFE_WO":
    //             case "SFE_TI":
    //                 modType = "SFE";
    //                 break;
    //             default:
    //                 // no modType
    //                 break;
    //         }
    //         openDefectLocationFindForm(qbc, modType, multi);
    //     });
    // }

    // defectLocationFindFormGridMutipleClickOK(rows) {
    //     let res = rows.map(item => {
    //         return item.defectLocation;
    //     }).join();
    //     angular.element( '#defectLocationQuery' ).modal( 'hide' );
    //     this.setFindValue(res);
    // }
    // defectLocationFindFormGridClickOK(row) {
    //     let res = row.defectLocation;
    //     angular.element( '#defectLocationQuery' ).modal( 'hide' );
    //     this.setFindValue(res);
    // }
    // defectLocationFindFormGridClickCancel() {
    //     angular.element( '#defectLocationQuery' ).modal( 'hide' );
    // }

    // dispositionCodeFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.dispositionCode = true;
    //     setTimeout( () => {
    //         angular.element( '#dispositionCodeQuery' ).modal( 'show' );
    //         openDispositionCodeFindForm(qbc, multi);
    //     });
    // }

    // dispositionCodeFindFormGridClickOK(row) {
    //     angular.element( '#dispositionCodeQuery' ).modal( 'show' );
    //     let res = row.disCode;
    //     this.setFindValue(res);
    // }
    // dispositionCodeFindFormMultipleGridClickOK(rows) {
    //     angular.element( '#dispositionCodeQuery' ).modal( 'show' );
    //     let res = rows.map(item => {
    //         return item.disCode;
    //     }).join();
    //     this.setFindValue(res);
    // }
    // dispositionCodeFindFormGridClickCancel() {
    //     angular.element( '#dispositionCodeQuery' ).modal( 'show' );
    // }

    // factoryFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     let modType = null;
    //     switch (this.qbContext.queryType) {
    //         case "AM":
    //         case "CA":
    //         case "DM":
    //         case "IP":
    //         case "RI":
    //         case "NC":
    //             modType = this.qbContext.queryType;
    //             break;
    //         default:
    //             // no modType
    //             break;
    //     }
    //     this.findFormLoad.factory = true;
    //     setTimeout( () => {
    //         openFactoryFindForm(qbc, modType, multi);
    //     });
    // }

    // factoryFindFormGridClickOK(rows) {
    //     angular.element('#factoryQuery').modal("hide");
    //     let res = rows.map(item => {
    //         return item.factoryCode;
    //     }).join();
    //     this.setFindValue(res);
    // }
    // factoryFindFormClickCancel() {
    //     angular.element('#factoryQuery').modal("hide");
    // }

    // instructorFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.personnel = true;
    //     setTimeout( () => {
    //         angular.element( '#personnelIdQuery' ).modal( 'show' );
    //         openPersonnelIdFindForm(qbc, multi, true);
    //     });
    // }

    // personnelIdFindFormGridClickOK(row) {
    //     this.setFindValue(row.personnelId);
    // }
    // personnelIdFindFormGridMutipleClickOK(rows) {
    //     let res = rows.map(item => {
    //         return item.personnelId;
    //     }).join();
    //     this.setFindValue(res);
    // }

    // locationFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.location = true;
    //     setTimeout( () => {
    //         angular.element( '#locationQuery' ).modal( 'show' );
    //         let modType = null;
    //         switch (this.qbContext.queryType) {
    //             case "AM":
    //             case "CA":
    //             case "CH":
    //             case "DM":
    //             case "IP":
    //             case "NC":
    //             case "RI":
    //                 modType = this.qbContext.queryType;
    //                 break;
    //             case "SN_TC":
    //                 modType = "SN";
    //                 break;
    //             case "TM_CLS":
    //             case "TM_CTP":
    //             case "TM_PM":
    //             case "TM_PTS":
    //                 modType = "TM";
    //                 break;
    //             case "GT_AT":
    //             case "GT_MS":
    //             case "GT_PR":
    //                 modType = "GT";
    //                 break;
    //             case "SI":
    //                 modType = "RI";
    //                 break;
    //             default:
    //                 // no modType
    //                 break;
    //         }
    //         let params = modType ? { "moduleType": modType } : null;
    //         openLocationFindForm(qbc, params, multi);
    //     });
    // }

    // locationFindFormGridClickOK(rows) {
    //     angular.element( '#locationQuery' ).modal( 'hide' );
    //     let res = rows.map(item => {
    //         return item.locateCode;
    //     }).join();
    //     this.setFindValue(res);
    // }
    // locationFindFormClickCancel() {
    //     angular.element( '#locationQuery' ).modal( 'hide' );
    // }

    // loginIdFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.loginId = true;
    //     setTimeout( () => {
    //         angular.element( '#loginIdQuery' ).modal( 'show' );
    //         openLoginIdFindForm(qbc, multi, null);
    //     });
    // }

    // loginIdFindFormGridClickOK(rows) {
    //     angular.element( '#loginIdQuery' ).modal( 'hide' );
    //     let res = rows.map(item => {
    //         return item.loginId;
    //     }).join();
    //     this.setFindValue(res);
    // }
    // loginIdFindFormGridClickCancel() {
    //     angular.element( '#loginIdQuery' ).modal( 'hide' );
    // }

    // partNumberFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.partNumber = true;
    //     setTimeout( () => {
    //         openPartNumberFindForm(qbc, multi);
    //     });
    // }

    // partNumberFindFormGridClickOK(rows) {
    //     angular.element( '#partNumberQuery' ).modal( 'hide' );
    //     let res = rows.map(item => {
    //         return item.partNumber;
    //     }).join();
    //     this.setFindValue(res);
    // }
    // partNumberFindFormClickCancel() {
    //     angular.element( '#partNumberQuery' ).modal( 'hide' );
    // }

    // partGroupFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.partGroup = true;
    //     setTimeout( () => {
    //         angular.element( '#partGroupQuery' ).modal( 'show' );
    //         openPartGroupFindForm(qbc, multi);
    //     });
    // }

    // partGroupFindFormGridClickOK(rows) {
    //     angular.element( '#partGroupQuery' ).modal( 'hide' );
    //     let res = rows.map(item => {
    //         return item.partGroup;
    //     }).join();
    //     this.setFindValue(res);
    // }

    // poNumberFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.poNumber = true;
    //     setTimeout( () => {
    //         angular.element( '#poNumberQuery' ).modal( 'show' );
    //         openPoNumberFindForm(qbc, multi);
    //     });
    // }

    // poNumberFindFormGridClickOK(rows) {
    //     angular.element( '#poNumberQuery' ).modal( 'hide' );
    //     let res = rows.map(item => {
    //         return item.poNumber;
    //     }).join();
    //     this.setFindValue(res);
    // }
    // poNumberGridClickCancel() {
    //     angular.element( '#poNumberQuery' ).modal( 'hide' );
    // }

    // procedureCodeFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.procedureCode = true;
    //     setTimeout( () => {
    //         angular.element( '#ProcedureCodeQuery' ).modal( 'show' );
    //         openProcedureCodeFindForm(qbc, multi);
    //     });
    // }

    // procedureCodeFindFormGridClickOK(rows) {
    //     angular.element( '#ProcedureCodeQuery' ).modal( 'hide' );
    //     let res = rows.map(item => {
    //         return item.commRefNum;
    //     }).join();
    //     this.setFindValue(res);
    // }
    // procedureCodeFindFormGridClickCancel() {
    //     angular.element( '#ProcedureCodeQuery' ).modal( 'hide' );
    // }

    // processCodeFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.processCode = true;
    //     setTimeout( () => {
    //         angular.element( '#processCodeQuery' ).modal( 'show' );
    //         openProcessCodeFindForm(qbc, multi);
    //     });
    // }

    // processCodeFindFormGridClickOK(rows) {
    //     let res = rows.map(item => {
    //         return item.processCode;
    //     }).join();
    //     angular.element( '#processCodeQuery' ).modal( 'hide' );
    //     this.setFindValue(res);
    // }
    // processCodeFindFormClickCancel() {
    //     angular.element( '#processCodeQuery' ).modal( 'hide' );
    // }

    // productGroupFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.productGroup = true;
    //     setTimeout( () => {
    //         angular.element( '#productGroupQuery' ).modal( 'show' );
    //         openProductGroupFindForm(qbc, multi);
    //     });
    // }

    // productGroupFindFormGridClickOK(rows) {
    //     angular.element( '#productGroupQuery' ).modal( 'hide' );
    //     let res = rows.map(item => {
    //         return item.productGroup;
    //     }).join();
    //     this.setFindValue(res);
    // }
    // productGroupFindFormClickCancel() {
    //     angular.element( '#productGroupQuery' ).modal( 'hide' );
    // }

    // programFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.program = true;
    //     setTimeout( () => {
    //         angular.element( '#programQuery' ).modal( 'show' );
    //         openProgramFindForm(qbc, null, multi);
    //     });
    // }

    // programFindFormGridClickOK(rows) {
    //     angular.element( '#programQuery' ).modal( 'hide' );
    //     let res = rows.map(item => {
    //         return item.programCode;
    //     }).join();
    //     this.setFindValue(res);
    // }
    // programFindFormClickCancel() {
    //     angular.element( '#programQuery' ).modal( 'hide' );
    // }

    // projectFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.project = true;
    //     setTimeout( () => {
    //         angular.element( '#projectQuery' ).modal( 'show' );
    //         openProjectFindForm(qbc, null, multi, null);
    //     });
    // }

    // projectFindFormGridClickOK(rows) {
    //     angular.element( '#projectQuery' ).modal( 'hide' );
    //     let res = rows.map(item => {
    //         return item.project;
    //     }).join();
    //     this.setFindValue(res);
    // }
    // projectFindFormClickCancel() {
    //     angular.element( '#projectQuery' ).modal( 'hide' );
    // }

    // siteCodeFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.supplier = true;
    //     setTimeout( () => {
    //         angular.element( '#supplierQuery' ).modal( 'show' );
    //         openSupplierFindForm(qbc, null, multi, true);
    //     });
    // }

    // siteCodeFindFormGridClickOK(rows) {
    //     angular.element( '#supplierQuery' ).modal( 'hide' );
    //     let res = rows.map(item => {
    //         return item.siteCode;
    //     }).join();
    //     this.setFindValue(res);
    // }
    // siteCodeFindFormClickCancel() {
    //     angular.element( '#supplierQuery' ).modal( 'hide' );
    // }

    // skillLevelFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.skillLevel = true;
    //     setTimeout( () => {
    //         angular.element( '#skillLevelQuery' ).modal( 'show' );
    //         openSkillLevelFindForm(qbc, "TM", multi);
    //     });
    // }

    // skillLevelFindFormGridClickOK(row) {
    //     this.setFindValue(row.skillLevel);
    // }
    // skillLevelFindFormGridMutipleClickOK(rows) {
    //     let res = rows.map(item => {
    //         return item.skillLevel;
    //     }).join();
    //     this.setFindValue(res);
    // }

    // supplierFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.supplier = true;
    //     setTimeout( () => {
    //         angular.element( '#supplierQuery' ).modal( 'show' );
    //         openSupplierFindForm(qbc, null, multi);
    //     });
    // }

    // supplierFindFormGridClickOK(row) {
    //     angular.element( '#supplierQuery' ).modal( 'hide' );
    //     this.setFindValue(row.supplierNumber);
    // }
    // supplierFindFormGridClickMultiOK(rows) {
    //     angular.element( '#supplierQuery' ).modal( 'hide' );
    //     let res = rows.map(item => {
    //         return item.supplierNumber;
    //     }).join();
    //     this.setFindValue(res);
    // }
    // supplierFindFormClickCancel() {
    //     angular.element( '#supplierQuery' ).modal( 'hide' );
    // }

    // workCenterFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.workCenter = true;
    //     setTimeout( () => {
    //         openWorkCenterFindForm(qbc, multi);
    //     });
    // }

    // workCenterFindFormGridClickOK(rows) {
    //     let res;
    //     res = rows.map(item => {
    //         return item.workCenter;
    //     }).join();
    //     this.setFindValue(res);
    // }

    // workOrderFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.workOrder = true;
    //     setTimeout( () => {
    //         //angular.element( '#WorkOrderFind' ).modal('show');
    //         openWorkOrderFindForm(qbc, null, null, null, multi, null, false);
    //     });
    // }

    // selectWorkOrderFind(rows) {
    //     angular.element( '#WorkOrderFind' ).modal('hide');
    //     if (this.findElementMulti) {
    //         let res = rows.map(item => {
    //             return item.workOrder;
    //         }).join();
    //         this.setFindValue(res);
    //     } else {
    //         this.setFindValue(rows.workOrder);
    //     }
    // }

    // workOrderFindFormClickCancel() {
    //     angular.element( '#WorkOrderFind' ).modal('hide');
    // }

    private moveToQueryBuilder() {
        this.buildFindElements();
        hideTab(this.quickFindTabElement.nativeElement, this.quickFindTabMenuElement.nativeElement);
        showTab(this.queryBuilderTabElement.nativeElement, this.queryBuilderTabMenuElement.nativeElement);
        this.queryBuilderTabElement.nativeElement.style.height = "40px";
    }

    private moveToQuickFind() {
        hideTab(this.queryBuilderTabElement.nativeElement, this.queryBuilderTabMenuElement.nativeElement);
        showTab(this.quickFindTabElement.nativeElement, this.quickFindTabMenuElement.nativeElement);
    }

    // productSubGroupFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.productSubGroup = true;
    //     setTimeout( () => {
    //         angular.element( '#productSubGroupQuery' ).modal( 'show' );
    //         openProductSubGroupFindForm(qbc, multi);
    //     });
    // }

    // productSubGroupFindFormGridClickOK(rows) {
    //     angular.element( '#productSubGroupQuery' ).modal( 'hide' );
    //     let res = rows.map(item => {
    //         return item.productSubgroup;
    //     }).join();
    //     this.setFindValue(res);
    // }
    // productSubGroupFindFormClickCancel() {
    //     angular.element( '#productSubGroupQuery' ).modal( 'hide' );
    // }

    // assetNumberFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.assetNumber = true;
    //     setTimeout( () => {
    //         angular.element('#assetNumberQuery').modal('show');
    //         openAssetNumberFindForm(qbc, multi);
    //     });
    // }

    // assetNumberFindFormGridClickOK(rows, multi) {
    //     angular.element( '#assetNumberQuery' ).modal('hide');
    //     if (this.findElementMulti) {
    //         let res = rows.map(item => {
    //             return item.toolNum;
    //         }).join();
    //         this.setFindValue(res);
    //     } else {
    //         this.setFindValue(rows[0].toolNum);
    //     }
    // }

    // assetNumberGridClickCancel() {
    //     angular.element( '#assetNumberQuery' ).modal('hide');
    // }

    // assetFamilyFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.assetFamily = true;
    //     setTimeout( () => {
    //         angular.element( '#assetFamilyQuery' ).modal( 'show' );
    //         openAssetFamilyFindForm(qbc, multi);
    //     });
    // }

    // assetFamilyFindFormGridClickOK(rows) {
    //     angular.element( '#assetFamilyQuery' ).modal( 'hide' );
    //     if (this.findElementMulti) {
    //         let res = rows.map(item => {
    //             return item.toolFamily;
    //         }).join();
    //         this.setFindValue(res);
    //     } else {
    //         this.setFindValue(rows[0].toolFamily);
    //     }
    // }

    // operationFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.operationCode = true;
    //     setTimeout( () => {
    //         openOperationFindForm(qbc, multi);
    //     });
    // }

    // selectOperationFind(rows) {
    //     if (this.findElementMulti) {
    //         let res = rows.map(item => {
    //             return item.operationCode;
    //         }).join();
    //         this.setFindValue(res);
    //     } else {
    //         this.setFindValue(rows[0].operationCode);
    //     }
    // }

    // workShiftFindForm(elementId, multi) {
    //     this.findElementId = elementId;
    //     this.findElementMulti = multi;
    //     this.findFormLoad.workShift = true;
    //     setTimeout( () => {
    //         angular.element("#workShiftFind").modal("show");
    //         openWorkShiftFindForm(qbc, multi);
    //     });
    // }

    // workShiftFindFormGridClickOK(rows) {
    //     angular.element("#workShiftFind").modal("hide");
    //     if (this.findElementMulti) {
    //         let res = rows.map(item => {
    //             return item.workShift;
    //         }).join();
    //         this.setFindValue(res);
    //     } else {
    //         this.setFindValue(rows[0].workShift);
    //     }
    // }

    updateCheckBoxValues(queryDetails) {
        if (queryDetails.checkBoxes) {
            for (let checkBox in queryDetails.checkBoxes) {
                this.qbContext.addCol[checkBox].val = queryDetails.checkBoxes[checkBox];
            }
        }
    }

	showWarningMessage(warningMessage) {
		this.messageDialogBoxService.show(this.getVariMessage(warningMessage), MESSAGE_DIALOG_BOX.OK);
	}

    criteriaOnEnter() {
        if (this.barCodeHandle) {
            this.barCodeHandle.emit();
        }
        this.quickFind();
    }
}
