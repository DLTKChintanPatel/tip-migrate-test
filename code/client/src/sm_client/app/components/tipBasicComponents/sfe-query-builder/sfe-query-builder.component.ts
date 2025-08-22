import { Component, Input, OnInit, OnDestroy, Output, EventEmitter, ViewChild, ElementRef} from '@angular/core';
import { Subscription } from 'rxjs';
import {UIRouter} from '@uirouter/angular';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { ColumnSrcType, SfeQueryBuilderSecurityGroupType, QueryConditionType, QueryRecord, QueryFieldType, ValueSourceType, TipSfeQueryBuilderModuleType, SfeQueryEvent, SfeDefaultQueryType } from './sfe-query-builder.types';
import { TipQaUiElement } from '../tip-qa-ui/tip-qa-ui.types';
// Removed hlog import - using console logging instead
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import * as lodash from 'lodash';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { QuerySaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/querySaveRequestDTO.model';
import { QueryDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryDeleteRequestDTO.model';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { GridConfigAccessDTO } from 'src/sm_client/app/common/dataservice/dto/gridConfigAccessDTO.model';
import { QSavedQuerySecGrpRel } from 'src/sm_client/app/common/dataservice/domain/qSavedQuerySecGrpRel.model';
import { QuerySetupDTO } from 'src/sm_client/app/common/dataservice/dto/querySetupDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
// Machine query functionality completely removed as per TWJ-6015-JMW-0001.02
import { LoginIdSecurityGroupDTO } from 'src/sm_client/app/common/dataservice/dto/loginIdSecurityGroupDTO.model';
import { QSavedQueryAcIdRelDTO } from 'src/sm_client/app/common/dataservice/dto/qSavedQueryAcIdRelDTO.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { QueryChoiceDTO } from 'src/sm_client/app/common/dataservice/dto/queryChoiceDTO.model';
import { QSavedQueryDTO } from 'src/sm_client/app/common/dataservice/dto/qSavedQueryDTO.model';
import { TipBooleanType } from 'src/sm_client/app/types/tipBasicTypes';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { QFieldDTO } from 'src/sm_client/app/common/dataservice/dto/qFieldDTO.model';
import { QueryOperationDTO } from 'src/sm_client/app/common/dataservice/dto/queryOperationDTO.model';

interface IDropdownSettingsExtend extends IDropdownSettings {
    scrollableHeight?: string,
    scrollable?:       boolean,
    showCheckAll?:     boolean,
    showUncheckAll?:   boolean,
    checkBoxes?:       boolean
}

@Component({
  selector: 'tip-sfe-query-builder',
  templateUrl: './sfe-query-builder.html'
})
export class SfeQueryBuilderComponent extends BaseComponentController implements OnInit, OnDestroy {
    @Input() lang: {[key: string]: string};

    @Output() query = new EventEmitter<SfeQueryEvent>();
    @Output() saveSessionVars = new EventEmitter<void>();
    @Output() queryPopReady = new EventEmitter<TipBooleanType[]>();

    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(e: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(e);
    }
	@ViewChild('deleteQueryModal', { static: false }) deleteQueryModal: ElementRef;
	@ViewChild('saveQueryModal', { static: false }) saveQueryModal: ElementRef;

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    messageDialogBoxService!: MessageDialogBoxService;
    isStatusActive: string;
    setupWO!: QuerySetupDTO;
    setupTI!: QuerySetupDTO;
    angularDataService!: AngularDataService;
    scope!: SfeQueryBuilderComponent;
    dropdownSettings!: IDropdownSettingsExtend;
    queryType!: TipSfeQueryBuilderModuleType;
    currentQuery!: QueryRecord;
    currentQueryId: number | null;
    selectQueryId: number | null;
    defaultQueryWO!: QueryRecord;
    savedQueries: QueryRecord[] = [];
    defaultQueryWOId: number | null;
    haveSupervisedDefault: boolean = false;
    // Machine query functionality removed as per requirements
    defaultQueryTI!: QueryRecord;
    defaultQueryTIId: number | null;
    columnSrcWO: ColumnSrcType = {};
    colsrc!: ColumnSrcType;
    operationsWO: Map<string, QueryFieldType[]> = new Map();
    ops!: Map<string, QueryFieldType[]>;
    operationsSrcWO: {[key: string]: QueryFieldType[]} = {};
    opsrc!: {[key: string]: QueryFieldType[]};
    valueSrcWO: ValueSourceType = {};
    valsrc!: ValueSourceType;
    columns: QueryFieldType[] = [];
    savedQueriesWO: QueryRecord[] = [];
    columnSrcTI: ColumnSrcType = {};
    operationsTI: Map<string, QueryFieldType[]> = new Map();
    operationsSrcTI: {[key: string]: QueryFieldType[]} = {};
    valueSrcTI: ValueSourceType = {};
    savedQueriesTI: QueryRecord[] = [];
    queryView: TipQaUiElement[] = [];
    counter: number = 0;
    bindCounter: number = 0;
    lookUpUIElementById!: Map<string | number, TipQaUiElement>;
    defaultQueryId: number | null;
    initialSetup: boolean = false;
    saveQueryReadOnly: boolean = false;
    // Machine query functionality completely removed as per TWJ-6015-JMW-0001.02
    querySaveComplete: boolean = false;
    defaultQuery!: QueryRecord;
    showGroupOp: string | null;
    showRouteOperations: string | null;
    allowedSecurityGroups: SfeQueryBuilderSecurityGroupType[] = [];
    selectedSecurityGroups: SfeQueryBuilderSecurityGroupType[] = [];
    isSingleSecGrp: boolean = false;
    loginIdOptions: QSavedQueryAcIdRelDTO[] = [];
    selectedLoginIds: string[] = [];
    isQueryViewOnly: boolean = false;
    
    // Subscription management to prevent memory leaks
    private languageReadySubscription: Subscription | null = null;
    private updateLangSubscription: Subscription | null = null;

    constructor(uiRouter : UIRouter, tipSharedService: TipSharedService,
            messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
        super("sfeQueryBuilder", tipSharedService.angularDataService, uiRouter, null, tipSharedService);

		this.angularDataService = tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.scope = this;
        this.isStatusActive = 'A';
        this.dropdownSettings = {
            scrollableHeight: '150px',
            scrollable:       true,
            showCheckAll:     true,
            showUncheckAll:   false,
            allowSearchFilter: true,
            idField:          'acIdSecGrpPk',
            textField:        'label'
        };
        this.vari = this.angularDataService.returnLanguage();
        
        // CRITICAL: Initialize currentQuery with all required properties to prevent template binding errors
        this.currentQuery = {
            qDefault: "F",
            qType: "SFE_WO",
            savePublic: "F",
            supervisedLoginId: "F",
            name: "",
            ownerId: this.userData?.loginId || '',
            conditions: null,
            securityGroups: [],
            additionalProperties: null,
            id: null,
            isReadOnly: false
        } as QueryRecord;
        console.log('currentQuery initialized in constructor:', this.currentQuery);
    }

	ngOnInit(): void {
        // Double-check currentQuery initialization for template safety
        if (!this.currentQuery || typeof this.currentQuery !== 'object') {
            console.warn('currentQuery not properly initialized in constructor, re-initializing...');
            this.currentQuery = {
                qDefault: "F",
                qType: "SFE_WO",
                savePublic: "F",
                supervisedLoginId: "F",
                name: "",
                ownerId: this.userData?.loginId || '',
                conditions: null,
                securityGroups: [],
                additionalProperties: null,
                id: null,
                isReadOnly: false
            } as QueryRecord;
        }
        
        if (this.vari) {
            this.initData();
        } else {
            this.languageReadySubscription = this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.angularDataService.returnLanguage();
                this.initData();
            });
        }

        this.updateLangSubscription = this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
            // Array bounds safety check for vari
            if (this.vari && this.vari.length > 0) {
                this.lang = this.vari[0];
            } else {
                this.lang = {}; // Fallback to empty object
            }
            this.initData();
        });
	}

    ngOnDestroy(): void {
        // Clean up subscriptions to prevent memory leaks
        if (this.languageReadySubscription) {
            this.languageReadySubscription.unsubscribe();
        }
        if (this.updateLangSubscription) {
            this.updateLangSubscription.unsubscribe();
        }
    }

    defaultSFEQueryPopup(params: SfeDefaultQueryType): void {
        this.setLocalType(params.queryType);
        this.runDefault(params.doRun);
    }

    initData(): void {
        this.getSetup().then((success) => {
            if (success) {
                return this.getUserSavedQueries();
            }
        }).then(() => {
            this.setLocalType('SFE_WO');
        }).catch((error) => {
            console.error('Error during component initialization:', error);
            // Set default state to prevent component from being stuck in loading state
            this.setLocalType('SFE_WO');
        });
    }

    setLocalType(qType: TipSfeQueryBuilderModuleType, typeChanged?: boolean): void {
        if ( (qType && this.queryType !== qType) || typeChanged) {
            this.queryType = qType;
            // Initialize with complete object to prevent template binding errors
            this.currentQuery = {
                qDefault: "F",
                qType: qType,
                savePublic: "F",
                supervisedLoginId: "F",
                name: "",
                ownerId: this.userData?.loginId || '',
                conditions: null,
                securityGroups: [],
                additionalProperties: null,
                id: null,
                isReadOnly: false
            } as QueryRecord;
            this.currentQueryId = null;
            this.selectQueryId = null;
            if ( qType === "SFE_WO" ) {
                this.currentQuery = lodash.cloneDeep(this.defaultQueryWO) ?? {};
                this.currentQueryId = this.defaultQueryWOId;
                this.haveSupervisedDefault = this.defaultQueryWO && this.defaultQueryWO.supervisedLoginId == "T";
            } else {
                // Machine query functionality removed - use TI default
                this.currentQuery = lodash.cloneDeep(this.defaultQueryTI) ?? {};
                this.currentQueryId = this.defaultQueryTIId;
                this.haveSupervisedDefault = this.defaultQueryTI && this.defaultQueryTI.supervisedLoginId == "T";
            }
            
            // CRITICAL FIX: Ensure currentQuery always has required properties for template binding
            if (this.objectIsEmpty(this.currentQuery)) {
                console.warn('No default query found for queryType:', qType, 'user:', this.userData?.loginId);
                this.currentQuery = {
                    qDefault: "F",
                    qType: qType,
                    savePublic: "F", 
                    supervisedLoginId: "F",
                    name: "",
                    ownerId: this.userData?.loginId || '',
                    conditions: null,
                    securityGroups: [],
                    additionalProperties: null,
                    id: null,
                    isReadOnly: false
                } as QueryRecord;
                console.log('currentQuery initialized with complete default values:', this.currentQuery);
            }
            
            // Ensure all required properties exist even if currentQuery was loaded from default
            if (!this.currentQuery.hasOwnProperty('savePublic')) {
                this.currentQuery.savePublic = "F";
            }
            if (!this.currentQuery.hasOwnProperty('supervisedLoginId')) {
                this.currentQuery.supervisedLoginId = "F";
            }
            if (!this.currentQuery.hasOwnProperty('qDefault')) {
                this.currentQuery.qDefault = "F";
            }
            if (!this.currentQuery.hasOwnProperty('ownerId')) {
                this.currentQuery.ownerId = this.userData?.loginId || '';
            }
            this.setValues();
            if ( !this.objectIsEmpty(this.currentQuery) ) {
                this.prepareUIFields();
                this.selectQueryId = this.currentQueryId;
            } else {
                this.clearFilters();
            }
        } else {
            this.setValues();
        }
    }

    setValues(): void {
        if (this.queryType == "SFE_WO") {
            this.colsrc = this.columnSrcWO;
            this.ops = this.operationsWO; // group name, then array of operations for that group
            this.opsrc = this.operationsSrcWO;
            this.valsrc = this.valueSrcWO;
            this.columns = this.columnSrcWO.columns ?? [];
            this.savedQueries = this.savedQueriesWO;
        } else {
            this.colsrc = this.columnSrcTI;
            this.ops = this.operationsTI; // group name, then array of operations for that group
            this.opsrc = this.operationsSrcTI;
            this.valsrc = this.valueSrcTI;
            this.columns = this.columnSrcTI.columns ?? [];
            this.savedQueries = this.savedQueriesTI;
        }
    }

    getBlankElement(): TipQaUiElement {
        return {
            displayLabelID: "BLANK",
            isVisible:      true,
            isReadOnly:     false,
            isRequired:     false,
            width:          'col-xs-12 col-sm-6 col-md-3 col-sm-2'
        }
    }

    prepareUIFields(): void {
        console.log("prepareUIFields");
        let blankElement: TipQaUiElement = this.getBlankElement();

        let column: TipQaUiElement = {
                ...blankElement,
                elementType:        "dropdownOper",
                displayLabelID:     'BLANK',
                dropdownselection:  "columns",
                ngChangeEvent:      this.columnChangeEvent.bind(this),
            };
        let operation: TipQaUiElement = {
                ...blankElement,
                elementType:        "dropdownOper",
                displayLabelID:     'BLANK',
                dataSourceName:     "opsrc",
                width:              'col-xs-12 col-sm-6 col-md-4 com-sm-2',
                ngChangeEvent:      this.operationChangeEvent.bind(this),
            };
        let criteria: TipQaUiElement = {
                ...blankElement,
                displayLabelID:     'CRITERIA',
                showLabel:          true,
                drawRedBorder:      false,
                width:              'col-xs-12 col-sm-6 col-md-5 com-sm-2',
                ngClickEvent:       this.deleteConditionEvent.bind(this),
            };

        this.queryView = [];
        this.counter = 1;
        this.bindCounter = 0;

        if (!this.objectIsEmpty(this.currentQuery) && this.currentQuery.conditions) {
            try {
                let currentQueryConditions: QueryConditionType[] = JSON.parse(this.currentQuery.conditions).conditions;
            currentQueryConditions.forEach((item, index) => {
                this.bindCounter++;
                console.log("columnValue: " + item.columnValue);
                let columnField = lodash.cloneDeep(column);
                columnField.id = this.counter++;
                columnField.bindValue = "column" + this.bindCounter;
                columnField.defaultValue = item.columnValue;
                columnField.dataSource = this.colsrc;
                columnField.dataSource[columnField.bindValue] = columnField.defaultValue;
                columnField.ngChangeEvent = this.columnChangeEvent.bind(this);

                let field: QueryFieldType = this.getColumnById(item.columnValue);
                let opGroup = "op" + (field ? field.qOpGroupName : "");
                console.log("prepareUIFields opGroup: " + opGroup);

                let operationField = lodash.cloneDeep(operation);
                operationField.id = this.counter++;
                operationField.dropdownselection = opGroup;
                operationField.bindValue = "operation" + this.bindCounter;
                operationField.defaultValue = String(item.operationValue);
                operationField.dataSource = this.opsrc;
                operationField.dataSource[operationField.bindValue] = operationField.defaultValue;
                operationField.ngChangeEvent = this.operationChangeEvent.bind(this);
                let opValue = this.getIntFromStringOrNumType(item.operationValue);
                let op = this.getOpById(opValue) ?? {};
                console.log("prepareUIFields op: " + op);

                let criteriaField: TipQaUiElement = lodash.cloneDeep(criteria);
                criteriaField.id = this.counter++;
                criteriaField.bindValue = "criteria" + this.bindCounter;
                criteriaField.dataSource = this.valsrc;
                criteriaField.ngEnterEvent = this.criteriaChangeEvent.bind(this);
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
                        // Array bounds safety check for criteriaValue
                        if (item.criteriaValue && item.criteriaValue.length >= 2) {
                            criteriaField.defaultValue2 = item.criteriaValue[1];
                            criteriaField.bindValue2 = criteriaField.bindValue + "-2";
                            criteriaField.dataSource[criteriaField.bindValue2] = criteriaField.defaultValue2;
                            criteriaField.defaultValue = item.criteriaValue[0];
                            criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        } else {
                            // Fallback for invalid or insufficient array data
                            criteriaField.defaultValue2 = "";
                            criteriaField.bindValue2 = criteriaField.bindValue + "-2";
                            criteriaField.dataSource[criteriaField.bindValue2] = criteriaField.defaultValue2;
                            criteriaField.defaultValue = "";
                            criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        }
                        break;
                    case "choicemulti":
                        criteriaField.defaultValue = item.criteriaValue;
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                    default:
                        if (op.valAllowed == "T") {
                            // Array bounds safety check for criteriaValue
                            if (item.criteriaValue && item.criteriaValue.length > 0) {
                                criteriaField.defaultValue = item.criteriaValue[0];
                            } else {
                                criteriaField.defaultValue = "";
                            }
                        } else {
                            criteriaField.defaultValue = "";
                        }
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                }
                criteriaField.ngClickEvent = this.deleteConditionEvent.bind(this);
                if (item.criteriaValue) {
                    console.log("criteriaField.length: " + item.criteriaValue.length);
                }
                this.queryView.push(columnField);
                this.queryView.push(operationField);
                this.queryView.push(criteriaField);
            });
            } catch (e) {
                console.warn('Invalid JSON in currentQuery.conditions:', this.currentQuery.conditions);
                // Continue with empty queryView if conditions are malformed
            }
        }
        if (!this.objectIsEmpty(this.currentQuery)) {
            if (this.currentQuery.additionalProperties) {
                try {
                    const parsed = JSON.parse(this.currentQuery.additionalProperties);
                    this.showRouteOperations = parsed.showRouteOperations;
                    this.showGroupOp = parsed.showGroupOp;
                } catch (e) {
                    console.warn('Invalid JSON in additionalProperties:', this.currentQuery.additionalProperties);
                    this.showRouteOperations = null;
                    this.showGroupOp = null;
                }
            } else {
                this.showRouteOperations = null;
                this.showGroupOp = null;
            }
        }
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap([ this.queryView ]);
    }

    getSetup(): Promise<boolean> {
        return firstValueFrom(this.angularDataService.getSFQuerySetup()).then(data => {
            if ((data as any)?.message) {
                this.uiRouter.stateService.go('error', { "data": (data as any).message });
                return false;
            } else {
                this.setupWO = (data as any)?.woSetup;
                this.setupTI = (data as any)?.tiSetup;
                // WO
                this.prepareDataForWO(this.setupWO);
                // TI
                this.prepareDataForTI(this.setupTI);
                return true;
            }
        });
    }

    getQueryFields(fields: QFieldDTO[]): QueryFieldType[] {
         return fields.map(item => {
            return {
                id:             item.id,
                name:           this.getVariMessage(item.displayKey),
                group:          this.lang[item.groupingKey],
                qOpGroupName:   item.qOpGroupName,
                forceUpper:     item.forceUpper
            }
        });
    }

    getNewQueryOperation(item: QueryOperationDTO): QueryFieldType {
        return {
            id:             parseInt(item.id),
            name:           this.lang[item.displayKey],
            qOpGroupName:   item.qOpGroupName,
            valAllowed:     item.valueAllowed,
            valType:        item.valueType
       };
   }

    prepareDataForWO(setup: QuerySetupDTO): void {
        this.columnSrcWO.columns = this.getQueryFields(setup.fields);

        for (let item2 of setup.operations) {
            let newo: QueryFieldType = this.getNewQueryOperation(item2);
            if (this.operationsWO.get(item2.qOpGroupName)) {
                this.operationsWO.get(item2.qOpGroupName).push(newo);
            } else {
                this.operationsWO.set(item2.qOpGroupName, [ newo ]);
            }
            // push selection choices into valueSrcWO
            if (item2.choices) {
                let myOptName = "op" + item2.id;
                let choices: QueryChoiceDTO[] = [];
                for (let choice of item2.choices) {
                    let newSelect: QueryChoiceDTO = {
                        id: choice.id,
                        name: "",
                    };
                    if (choice.name && choice.name.length > 0) {
                        newSelect.name = this.getVariMessage(choice.name);
                    } else {
                        newSelect.name = choice.id;
                    }
                    choices.push(newSelect);
                }
                this.valueSrcWO[myOptName] = choices;
            }
        }
        //push the maps into opsrc
        this.operationsWO.forEach((val, key, map) => {
            let name = "op" + key;
            this.operationsSrcWO[name] = val;
        });
    }

    prepareDataForTI(setup: QuerySetupDTO): void {
        this.columnSrcTI.columns = this.getQueryFields(setup.fields);

        for (let item2 of setup.operations) {
            let newo: QueryFieldType = this.getNewQueryOperation(item2);
            if (this.operationsTI.get(item2.qOpGroupName)) {
                this.operationsTI.get(item2.qOpGroupName).push(newo);
            } else {
                this.operationsTI.set(item2.qOpGroupName, [ newo ]);
            }
            // push selection choices into valsrc
            if (item2.choices) {
                let myOptName = "op" + item2.id;
                let choices: QueryChoiceDTO[] = [];
                for (let choice of item2.choices) {
                    let newSelect: QueryChoiceDTO = {
                        id:     choice.id,
                        name:   "",
                    };
                    if (choice.name && choice.name.length > 0) {
                        newSelect.name = this.getVariMessage(choice.name);
                    } else {
                        newSelect.name = choice.id;
                    }
                    choices.push(newSelect);
                }
                this.valueSrcTI[myOptName] = choices;
            }
        }
        //push the maps into opsrc
        this.operationsTI.forEach((val, key, map) => {
            let name = "op" + key;
            this.operationsSrcTI[name] = val;
        });
    }

    getUserSavedQueries(eid?: number): Promise<void> {
        return firstValueFrom(this.angularDataService.getSFSavedQueries()).then(data => {
            if (data.message) {
                this.uiRouter.stateService.go('error', { "data": data.message });
            } else {
                this.defaultQueryWO = {};
                this.defaultQueryWOId = null;
                this.defaultQueryTI = {};
                this.defaultQueryTIId = null;
                // Machine query functionality removed
                this.defaultQueryId = null;

                this.savedQueriesWO = [];
                this.savedQueriesTI = [];

                this.haveSupervisedDefault = false;

                // Work Order
                let haveDefaultWO: boolean = this.prepareSavedQueryFieldsForWO(data.woList);

                // Traceable Items
                let {haveDefaultTI} = this.prepareSavedQueryFieldsForTI(data.tiList);

                this.setLocalType(this.queryType);

                if (eid || eid === 0) {
                    this.selectQueryId = eid;
                    this.currentQuery = this.getSavedQueryById(eid) ?? {
                        qDefault: "F",
                        qType: this.queryType,
                        savePublic: "F",
                        supervisedLoginId: "F",
                        name: "",
                        ownerId: this.userData?.loginId || '',
                        conditions: null,
                        securityGroups: [],
                        additionalProperties: null,
                        id: null,
                        isReadOnly: false
                    } as QueryRecord;
                    this.currentQueryId = eid;
                }

                if (!this.objectIsEmpty(this.currentQuery)) {
                    this.prepareUIFields();
                }

                if (this.initialSetup) {
                    this.initialSetup = false;
                    let status: TipBooleanType[] = [ (haveDefaultWO ? 'T' : 'F'), (haveDefaultTI ? 'T' : 'F'), 'F' ];
                    this.queryPopReady.emit(status);
                }

                if (data.securityGroupList) {
                    this.prepareAllowedSecGrpList(data.securityGroupList);
                }

                // Requirement F: Check if public default exists and clear private defaults
                this.handlePublicDefaultPrecedence();
            }
        });
    }

    prepareSavedQueryFieldsForWO(woList: QSavedQueryDTO[]): boolean {
        let haveDefaultWO = false;
        if (woList && woList.length > 0) {
            this.savedQueriesWO = woList.map(item => {
                let newq: QueryRecord = {
                    id:                 item.id,
                    name:               item.name,
                    qDefault:           item.qDefault,
                    qType:              "SFE_WO",
                    conditions:         item.conditions,
                    savePublic:         item.savePublic,
                    securityGroups:     item.securityGroups ? item.securityGroups : [],
                    loginIds:           item.loginIds ? item.loginIds : [],
                    supervisedLoginId:  item.supervisedLoginId,
                    ownerId:            item.ownerId,
                    additionalProperties: item.additionalProperties,
                    isReadOnly:         item.ownerId != this.userData?.loginId && 
                                       !(item.savePublic == "T" && this.canManagePublicGridSettings())
                };
                return newq;
            });

            // WR-TWJ-6015-JMW-0002.01-06: Default query precedence implementation
            console.log('=== WR-TWJ-6015-JMW-0002.01-06: Default Query Evaluation ===');
            console.log('Total WO queries:', woList.length);
            console.log('User:', this.userData?.loginId);
            
            // 1. WR-TWJ-6015-JMW-0002.02: Security Group public default (highest precedence)
            let defQuery = this.savedQueriesWO.find(qry => qry.qDefault == "T" && 
                qry.savePublic == "T" && 
                this.hasSecurityGroupAccess(qry.securityGroups));
            
            if (defQuery) {
                console.log('WR-TWJ-6015-JMW-0002.02: Found Security Group public default:', defQuery.name);
            }
            
            // 2. WR-TWJ-6015-JMW-0002.01: Login ID default (personal + supervised)
            if (!defQuery) {
                // Personal default (owned by user)
                defQuery = this.savedQueriesWO.find(qry => qry.qDefault == "T" && qry.ownerId == this.userData?.loginId);
                
                if (defQuery) {
                    console.log('WR-TWJ-6015-JMW-0002.01: Found personal default query:', defQuery.name);
                } else {
                    // WR-TWJ-6015-JMW-0002.06: Supervised default (user is supervised)
                    defQuery = this.savedQueriesWO.find(qry => qry.qDefault == "T" && 
                        qry.supervisedLoginId == "T" &&
                        qry.loginIds?.some(id => id.loginid == this.userData?.loginId));
                    
                    if (defQuery) {
                        console.log('WR-TWJ-6015-JMW-0002.06: Found supervised default query:', defQuery.name, 'supervised by:', defQuery.ownerId);
                    }
                }
            }
            
            // WR-TWJ-6015-JMW-0002.03: No default query found
            if (!defQuery) {
                console.log('WR-TWJ-6015-JMW-0002.03: No default query found - no auto-execution');
            }
            if (defQuery) {
                this.defaultQueryWO = defQuery;
                this.defaultQueryWOId = defQuery.id;
                if (this.queryType === "SFE_WO") {
                    this.currentQuery = lodash.cloneDeep(this.defaultQueryWO) ?? {};
                    this.currentQueryId = defQuery.id;
                    this.selectQueryId = defQuery.id;
                    this.defaultQueryId = this.defaultQueryWOId;
                    try {
                        const parsed = JSON.parse(this.currentQuery.additionalProperties);
                        this.showRouteOperations = parsed.showRouteOperations;
                        this.showGroupOp = parsed.showGroupOp;
                    } catch (e) {
                        console.warn('Invalid JSON in additionalProperties for WO default query:', this.currentQuery.additionalProperties);
                        this.showRouteOperations = null;
                        this.showGroupOp = null;
                    }
                    
                    // WR-TWJ-6015-JMW-0002.04: Auto-execute default query when one exists
                    console.log('=== WR-TWJ-6015-JMW-0002.04: Auto-executing default query ===');
                    console.log('Default query name:', defQuery.name);
                    console.log('Default query type:', defQuery.qType);
                    
                    // Delay execution to ensure UI is ready and component is fully initialized
                    setTimeout(() => {
                        this.applyQuery();
                        console.log('WR-TWJ-6015-JMW-0002.04: Default query executed successfully');
                        
                        // WR-TWJ-6015-JMW-0002.05: Close form after execution (emit event to parent)
                        console.log('WR-TWJ-6015-JMW-0002.05: Signaling to close query builder form');
                        this.saveSessionVars.emit();
                    }, 100);
                }
                haveDefaultWO = true;
                if (this.defaultQueryWO.supervisedLoginId == "T") {
                    this.haveSupervisedDefault = true;
                }
            }
        }
        return haveDefaultWO;
    }

    prepareSavedQueryFieldsForTI(tiList: QSavedQueryDTO[]): {haveDefaultTI: boolean} {
        let haveDefaultTI = false;
        if (tiList && tiList.length > 0) {
            for (let item of tiList) {
                let newq: QueryRecord = {
                    id:                 item.id,
                    name:               item.name,
                    qDefault:           item.qDefault,
                    conditions:         item.conditions,
                    qType:              "SFE_TI",
                    savePublic:         item.savePublic,
                    securityGroups:     item.securityGroups ? item.securityGroups : [],
                    loginIds:           item.loginIds ? item.loginIds : [],
                    supervisedLoginId:  item.supervisedLoginId,
                    ownerId:            item.ownerId,
                    isReadOnly:         item.ownerId != this.userData?.loginId && 
                                       !(item.savePublic == "T" && this.canManagePublicGridSettings())
                };
                this.savedQueriesTI.push(newq);

                // Machine query functionality removed as per requirements
            }

            // Requirement F: Public defaults take precedence over private defaults
            // 1. Public default queries (Requirement F)
            let defQuery = this.savedQueriesTI.find(qry => qry.qDefault == "T" && 
                qry.savePublic == "T" && 
                this.hasSecurityGroupAccess(qry.securityGroups));
            
            // 2. Login ID level: Personal (owned) + Supervised queries (TWJ-6015-JMW-0002.01)
            if (!defQuery) {
                defQuery = this.savedQueriesTI.find(qry => qry.qDefault == "T" &&
                    (qry.ownerId == this.userData?.loginId ||
                        qry.loginIds?.some(id => id.loginid == this.userData?.loginId)));
            }
            if (defQuery) {
                this.defaultQueryTI = defQuery;
                this.defaultQueryTIId = defQuery.id;
                if (this.queryType === "SFE_TI") {
                    this.currentQuery = lodash.cloneDeep(this.defaultQueryTI) ?? {};
                    this.currentQueryId = defQuery.id;
                    this.selectQueryId = defQuery.id;
                    this.defaultQueryId = this.defaultQueryTIId;
                    
                    // WR-TWJ-6015-JMW-0002.04: Auto-execute default query when one exists (TI)
                    console.log('=== WR-TWJ-6015-JMW-0002.04: Auto-executing TI default query ===');
                    console.log('Default TI query name:', defQuery.name);
                    console.log('Default TI query type:', defQuery.qType);
                    
                    // Delay execution to ensure UI is ready and component is fully initialized
                    setTimeout(() => {
                        this.applyQuery();
                        console.log('WR-TWJ-6015-JMW-0002.04: Default TI query executed successfully');
                        
                        // WR-TWJ-6015-JMW-0002.05: Close form after execution (emit event to parent)
                        console.log('WR-TWJ-6015-JMW-0002.05: Signaling to close query builder form for TI query');
                        this.saveSessionVars.emit();
                    }, 100);
                    
                    if (this.defaultQueryTI.supervisedLoginId == "T") {
                        this.haveSupervisedDefault = true;
                    }
                }
                haveDefaultTI = true;
            }
        }
        return { haveDefaultTI };
    }

    onChangeOfSavedQueryDropdown(): void {
        console.log("onChangeOfSavedQueryDropdown");
        this.clearFilters();
        console.log("selectQueryId: " + this.selectQueryId);
        this.currentQuery = this.getSavedQueryById(this.selectQueryId) ?? {
            qDefault: "F",
            qType: this.queryType,
            savePublic: "F",
            supervisedLoginId: "F",
            name: "",
            ownerId: this.userData?.loginId || '',
            conditions: null,
            securityGroups: [],
            additionalProperties: null,
            id: null,
            isReadOnly: false
        } as QueryRecord;
        if (!this.objectIsEmpty(this.currentQuery)) {
            this.currentQueryId = this.currentQuery.id;
            this.prepareUIFields();
        }
    }

    openSaveQueryModal(): void {
        console.log('🔥 === SAVE MODAL DEBUG START ===');
        console.log('User attempting to open save modal:', this.userData?.loginId);
        console.log('Current query object:', this.currentQuery);
        console.log('saveQueryModal element exists:', !!this.saveQueryModal?.nativeElement);
        
        // CRITICAL FIX: Ensure currentQuery is always properly initialized
        if (!this.currentQuery || typeof this.currentQuery !== 'object') {
            console.warn('currentQuery is null/undefined, initializing with default values');
            this.currentQuery = {
                qDefault: "F",
                qType: this.queryType || "SFE_WO",
                savePublic: "F",
                supervisedLoginId: "F",
                name: "",
                ownerId: this.userData?.loginId || ''
            };
            console.log('currentQuery initialized:', this.currentQuery);
        }
        
        // For save query modal, we use less strict validation
        // Users should be able to save incomplete queries for later completion
        let isValid = true;
        try {
            // Basic validation: only check if there are any query conditions at all
            // Don't require complete field validation for saving purposes
            console.log('Running validateBasicQueryForSave...');
            isValid = this.validateBasicQueryForSave();
            console.log('Validation result:', isValid);
        } catch (e) {
            console.log('Error during basic query validation for save:', e);
            // Even if validation fails, allow save modal to open
            isValid = true;
            console.log('Overriding validation to true due to error');
        }
        if (!isValid) {
            // Show warning but still allow saving
            let warningMessage = 'Query appears to be empty. You can still save it for later completion.';
            console.log('Showing validation warning:', warningMessage);
            if (this.messageDialogBoxService && this.enums) {
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
            // Continue to open modal instead of returning
        }

        // Preserve user input while refreshing database metadata (prevent data loss)
        let savedQuery = this.getSavedQueryById(this.currentQueryId);
        if (savedQuery) {
            // Ensure currentQuery has all required properties before merging metadata
            if (this.objectIsEmpty(this.currentQuery)) {
                this.currentQuery = {
                    qDefault: "F",
                    qType: "SFE_WO",
                    savePublic: "F",
                    supervisedLoginId: "F",
                    name: "",
                    ownerId: this.userData?.loginId || '',
                    conditions: null,
                    securityGroups: [],
                    additionalProperties: null,
                    id: null,
                    isReadOnly: false
                } as QueryRecord;
            }
            // Merge saved metadata with current user input
            this.currentQuery.id = savedQuery.id;
            this.currentQuery.ownerId = savedQuery.ownerId;
            this.currentQuery.isReadOnly = savedQuery.isReadOnly;
            // Preserve user's current form input for name, savePublic, supervisedLoginId, qDefault
        } else if (this.objectIsEmpty(this.currentQuery)) {
            // Initialize new query only if currentQuery is completely empty
            this.currentQuery = {
                qDefault: "F",
                qType: "SFE_WO",
                savePublic: "F",
                supervisedLoginId: "F",
                name: "",
                ownerId: this.userData?.loginId || '',
                conditions: null,
                securityGroups: [],
                additionalProperties: null,
                id: null,
                isReadOnly: false
            } as QueryRecord;
        }
        this.prepareSecGrpAcIdsSelection();

        // Requirement C & D: Users with "Manage Public Grid/Query Settings" can edit public queries
        this.saveQueryReadOnly = this.currentQuery?.ownerId != this.userData?.loginId && 
            !(this.currentQuery?.savePublic == "T" && this.canManagePublicGridSettings());
            
        // DEBUG: Log current user's permissions and state for troubleshooting
        console.log('=== SAVE QUERY MODAL DEBUG INFO ===');
        console.log('User:', this.userData?.loginId);
        console.log('canManagePublicGridSettings:', this.canManagePublicGridSettings());
        console.log('allowedSecurityGroups.length:', this.allowedSecurityGroups?.length || 0);
        console.log('saveQueryReadOnly:', this.saveQueryReadOnly);
        console.log('currentQuery.ownerId:', this.currentQuery?.ownerId);
        console.log('secGrpToGridConfig:', this.userData?.secGrpToGridConfig);
        console.log('====================================');
        
        console.log('About to call showModal...');
        console.log('saveQueryModal nativeElement:', this.saveQueryModal?.nativeElement);
        console.log('Modal element HTML:', this.saveQueryModal?.nativeElement?.outerHTML?.substring(0, 200));
        
        try {
            showModal(this.saveQueryModal.nativeElement);
            console.log('showModal called successfully');
            
            // Fallback: Try alternative modal display methods if showModal fails silently
            setTimeout(() => {
                const modalEl = this.saveQueryModal?.nativeElement;
                if (modalEl) {
                    const computedStyle = window.getComputedStyle(modalEl);
                    console.log('Modal display style:', computedStyle.display);
                    console.log('Modal visibility:', computedStyle.visibility);
                    console.log('Modal z-index:', computedStyle.zIndex);
                    
                    // Force modal to be visible if it's not showing
                    if (computedStyle.display === 'none') {
                        console.log('Modal is hidden, forcing display...');
                        modalEl.style.display = 'block';
                        modalEl.classList.add('show');
                    }
                }
            }, 100);
            
        } catch (error) {
            console.error('Error calling showModal:', error);
            // Fallback: Try to show modal manually
            const modalEl = this.saveQueryModal?.nativeElement;
            if (modalEl) {
                console.log('Attempting manual modal display...');
                modalEl.style.display = 'block';
                modalEl.classList.add('show');
                modalEl.setAttribute('aria-hidden', 'false');
            }
        }
        
        console.log('🔥 === SAVE MODAL DEBUG END ===');
    }
    
    /**
     * Helper method to show error messages consistently
     */
    private showErrorMessage(message: string): void {
        console.error('Showing error message:', message);
        if (this.messageDialogBoxService && this.enums) {
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            // Fallback if services aren't available
            alert(message);
        }
    }

    openDeleteQueryModal(): void {
        if (this.currentQueryId || this.currentQueryId === 0) {
            showModal(this.deleteQueryModal.nativeElement);
        }
    }

    saveQuery(): void {
        console.log('=== WR-TWJ-6015-JMW-0001.26: Save Query ===');
        
        if (!this.currentQuery) {
            console.error('Cannot save query: currentQuery is null or undefined');
            return;
        }

        // Log current query settings for debugging
        console.log('Saving query with settings:');
        console.log('- Name:', this.currentQuery.name);
        console.log('- Public:', this.currentQuery.savePublic);
        console.log('- Default:', this.currentQuery.qDefault);
        console.log('- Supervised Login ID:', this.currentQuery.supervisedLoginId);
        console.log('- Login IDs count:', this.loginIdOptions?.length || 0);
        console.log('- Security Groups:', this.selectedSecurityGroups?.length || 0);

        let crit: QueryConditionType[] = this.captureConditions();

        // TWJ-6015-JMW-0001.02: Machine query functionality completely removed
        let equery: QueryRecord = this.getSavedQueryByName(this.currentQuery.name);

        let q = {
            conditions: crit
        };

        let additionalProperties = {
            showRouteOperations: this.showRouteOperations,
            showGroupOp: this.showGroupOp
        };

        let qId = 0;
        if (equery) {
            qId = equery.id;
        }

        // Always save as regular user query (machine functionality removed)
            // Validate that security groups are selected if this is a public query
            if (this.currentQuery.savePublic == "T" && 
                this.allowedSecurityGroups && this.allowedSecurityGroups.length > 1 && 
                (!this.selectedSecurityGroups || this.selectedSecurityGroups.length == 0)) {
                this.tipSharedService.messageDialogBoxService.show("Please select at least one security group.", this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }

            let params: QuerySaveRequestDTO = {
                id:                qId,
                name:              this.currentQuery.name,
                queryType:         this.queryType,
                qDefault:          this.currentQuery.qDefault,
                conditions:        JSON.stringify(q),
                savePublic:        this.currentQuery.savePublic,
                supervisedLoginId: this.currentQuery.supervisedLoginId,
                securityGroups:    this.prepareSecGrpsForDbSave(),
                loginIds:          this.prepareLoginIdsForDbSave(),
                additionalProperties: JSON.stringify(additionalProperties),
                ownerId:           this.userData?.loginId || '',  // Requirement C: Update owner when saving (null-safe)
                clearOtherDefaults: this.currentQuery.qDefault === "T"  // TWJ-6015-JMW-0001.22: Signal backend to clear conflicting defaults
            };
        console.log('Sending query save request:', params);
        
        this.angularDataService.saveSFUserQuery(params).subscribe({
            next: (data) => {
                console.log('=== WR-TWJ-6015-JMW-0001.26: Query Saved Successfully ===');
                console.log('Save response:', data);
                
                this.querySaveComplete = true;
                let savedId = data.id;
                console.log("Saved Query ID: " + savedId);
                
                // WR-TWJ-6015-JMW-0001.22/23: Log default clearing actions
                if (this.currentQuery.qDefault === "T") {
                    if (this.currentQuery.supervisedLoginId === "T") {
                        console.log('WR-TWJ-6015-JMW-0001.22: Supervised default saved - other defaults should be cleared');
                    } else {
                        console.log('WR-TWJ-6015-JMW-0003.01: Public default saved - Security Group defaults should be cleared');
                    }
                }
                
                // Refresh the saved queries list to show the new/updated query
                this.getUserSavedQueries(savedId);
                
                // Show success message
                this.messageDialogBoxService.show(
                    'Query saved successfully!', 
                    this.enums.MESSAGE_DIALOG_BOX.OK
                );
            },
            error: (error) => {
                console.error('=== Query Save Failed ===');
                console.error('Error details:', error);
                this.messageDialogBoxService.show(
                    'Failed to save query. Please check the data and try again.', 
                    this.enums.MESSAGE_DIALOG_BOX.OK
                );
            }
        });
    }


    getSavedQueryByName(name: string): QueryRecord | undefined {
        let savedQ = this.savedQueries.find( (q) => {
            return q.name === name;
        });
        return lodash.cloneDeep(savedQ);
    }

    getSavedQueryById(eid: number): QueryRecord | undefined {
        let woQ = this.savedQueriesWO.find( q => {
            return q.id === eid;
        });

        let tiQ = this.savedQueriesTI.find(q => {
            return q.id === eid;
        });

        if (woQ) {
            return lodash.cloneDeep(woQ);
        } else if (tiQ) {
            return lodash.cloneDeep(tiQ);
        } else {
            return undefined;
        }
    }

    getBlankQuery(): void {
        let query: QueryRecord = {
            id:         -1,
            name:       "blank",
            qDefault:   "F",
            conditions: "",
        };
        this.defaultQuery = query;
        this.defaultQueryId = -1;
    }

    changeQueryType(): void {
        this.saveSessionVars.emit();
        this.currentQueryId = null;
        // Initialize with complete object to prevent template binding errors
        this.currentQuery = {
            qDefault: "F",
            qType: this.queryType,
            savePublic: "F",
            supervisedLoginId: "F",
            name: "",
            ownerId: this.userData?.loginId || '',
            conditions: null,
            securityGroups: [],
            additionalProperties: null,
            id: null,
            isReadOnly: false
        } as QueryRecord;
        this.selectQueryId = null;
        this.setLocalType(this.queryType, true);
        this.clearFilters();
    }

    getColumnById(cid: number): QueryFieldType {
        return this.columns.find(o => {
            return o.id == cid;
        });
    }

    columnChangeEvent(bindValue: Event, element: TipQaUiElement): void {
        this.onColumnChange(bindValue, element.id as number);
    }

    onColumnChange(bindValue: Event, id: number): void {
        let columnElement: TipQaUiElement = this.lookUpUIElementById.get(id);
        let oid = columnElement.dataSource[columnElement.bindValue];
        console.log("onColumnChange.oid = " + oid);
        let field: QueryFieldType = this.getColumnById(parseInt(oid));
        let ogName = field ? field.qOpGroupName : "";
        console.log("ogName: " + ogName);
        this.lookUpUIElementById.get(id + 1).dropdownselection = "op" + ogName;
        let opmenu = this.lookUpUIElementById.get(id + 1);
        if (opmenu && opmenu.dataSource) {
            opmenu.dataSource[opmenu.bindValue] = 0;
        }
        let valField = this.lookUpUIElementById.get(id + 2);
        valField.elementType = "QBinput";
        valField.defaultValue = "";
        valField.dataSource[valField.bindValue] = "";
    }

    getOpById(oid: number): QueryFieldType {
        let iter = this.ops.values();
        let arr: QueryFieldType[];
        while ( (arr = iter.next().value) ) {
            let op = arr.find( o => 
                o.id === oid
            );
            if (op) {
                return op;
            }
        }
    }

    operationChangeEvent(bindValue: Event, element: TipQaUiElement): void {
        this.onOperationChange(bindValue, element.id as number);
    }

    onOperationChange(bindValue: Event, id: number): void {
        let column = this.lookUpUIElementById.get(id-1);
        let menu = this.lookUpUIElementById.get(id);
        let oid = menu.dataSource[menu.bindValue];
        console.log("onOperationChange.oid = " + oid);
        if (oid) {
            let op = this.getOpById(parseInt(oid));
            let element = this.lookUpUIElementById.get(id + 1);
            if (op.valAllowed == "F") {
                element.isReadOnly = true;
                element.dataSource[element.bindValue] = "";
                element.elementType = "QBinput";
            } else {
                element.isReadOnly = false;
                let columnId = null;
                let columnField = null;
                if (column && element) {
                    columnId = column.dataSource[column.bindValue];
                    columnField = this.getColumnById(columnId);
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
                        if (columnField && columnField.forceUpper) {
                            element.elementType = "QBinputUpper";
                        } else {
                            element.elementType = "QBinput";
                        }
                        break;
                }
            }
        }
    }

    addCondition(): void {
        console.log('addCondition:counter: ', this.counter);
        this.bindCounter++;
        let columnField: TipQaUiElement = {
            ...this.getBlankElement(),
            id:                 this.counter++,
            elementType:        "dropdownOper",
            dataSourceName:     "colsrc",
            dataSource:         this.colsrc,
            dropdownselection:  "columns",
            bindValue:          "column" + this.bindCounter,
            displayLabelID:     'COLUMN_ELEMENT',
            ngChangeEvent:      this.columnChangeEvent.bind(this),
        };
        this.queryView.push(columnField);

        let operationField: TipQaUiElement = {
            ...this.getBlankElement(),
            id:                 this.counter++,
            elementType:        "dropdownOper",
            dataSourceName:     "opsrc",
            dataSource:         this.opsrc,
            dropdownselection:  "",
            bindValue:          "operation" + this.bindCounter,
            displayLabelID:     'OP_ELEMENT',
            width:              'col-xs-12 col-sm-6 col-md-4 col-sm-2',
            ngChangeEvent:      this.operationChangeEvent.bind(this),
        };
        this.queryView.push(operationField);

        let criteriaField: TipQaUiElement = {
            ...this.getBlankElement(),
            id:                 this.counter++,
            elementType:        "QBinput",
            showLabel:          true,
            drawRedBorder:      false,
            dataSourceName:     "valsrc",
            dataSource:         this.valsrc,
            bindValue:          "criteria" + this.bindCounter,
            displayLabelID:     'CRITERIA',
            width:              'col-xs-12 col-sm-6 col-md-5 col-sm-2',
            ngClickEvent:       this.deleteConditionEvent.bind(this),
            ngEnterEvent:       this.criteriaChangeEvent.bind(this),
            ngTabEvent:         this.criteriaChangeEvent.bind(this),
        };
        this.queryView.push(criteriaField);
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap([ this.queryView ]);
    }

    isCriteriaElement(element: TipQaUiElement): boolean {
        return element && element.bindValue && (element.bindValue as string).startsWith("criteria");
    }

    removeElement(element: TipQaUiElement): void {
        let bindCountString = (element.bindValue as string).split("criteria")[1];
        let bindCount = Number.parseInt(bindCountString);
        if ( !Number.isNaN(bindCount)) {
            const probableElement = [
                "column" + bindCount,
                "operation" + bindCount,
                "criteria" + bindCount,
            ];
            this.queryView = this.queryView.filter(queryElement => !probableElement.includes(queryElement.bindValue as string));
            this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap([ this.queryView ]);
            console.log('removeCondition: bind index: ', bindCount);
        }
    }

    deleteConditionEvent(element: TipQaUiElement): void {
        this.deleteCondition(element.id as number);
    }

    deleteCondition(id: number): void {
        let index = -1;
        for (let i=0; i<this.queryView.length; i++) {
            if (this.queryView[i].id == id) {
                index = i;
                break;
            }
        }

        if (index !== -1) {
            for (let j = Math.max(0, index - 2); j <= index && j < this.queryView.length; j++) {
                if (this.queryView[j] && this.queryView[j].dataSource && this.queryView[j].bindValue) {
                    delete this.queryView[j].dataSource[this.queryView[j].bindValue];
                }
            }
            this.queryView.splice(index - 2, 3);
        }
    }

    clearFilters(): void {
        console.log("clear");
        try {
            while (this.queryView.length > 2) {
                this.deleteCondition(this.queryView[2].id as number);
            }
        } catch (e) {
            // do nothing. this catch block is added so that the app doesnt break.
        }
        this.counter = 1;
        this.addCondition();
    }

    applyQuery(): void {
        console.log("applyQuery");
        if (this.validateQueryBuilderRequiredFields()) {
            let crit: QueryConditionType[] = this.captureConditions();
            let q = {
                conditions: crit
            };
            let params = {
                queryType:      this.queryType,
                showGroupOp:    this.showGroupOp,
                rStatus:        this.isStatusActive,
                conditions:     JSON.stringify(q),
                showRouteOperations: this.showRouteOperations == 'T' ? true : false,

            };
            console.log("applyQuery: " + params);
            this.loadData(params);
        }
    }

    runQuery(query: QueryRecord): void {
        let q = {
            conditions: query.conditions
        };
        let params = {
            queryType:  this.queryType,
            conditions: JSON.stringify(q),
        };

        this.loadData(params);
    }

    loadData(params: SfeQueryEvent): void {
        console.log("loadData called");
        this.query.emit(params);
        // parentScope.loadFunction.call(parentScope, params);
    }

    getIntFromStringOrNumType(value: string | number): number {
        return typeof value == 'string' ? parseInt(value as string) : value as number;
    }

    captureConditions(): QueryConditionType[] {
        console.log("captureConditions");
        let conditions: QueryConditionType[] = [];
        let delim = "[" + this.angularDataService.getListDelimiters() + "]";
        console.log("delim: " + delim);
        let sreg = new RegExp(delim);
        console.log("sreg: " + sreg);

        let tempCondition: QueryConditionType = {
            operationValue: 0,
            columnValue:    0,
            criteriaValue:  [],
        };
        this.queryView.forEach( (element, index) => {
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
                        let op: QueryFieldType = this.getOpById(this.getIntFromStringOrNumType(tempCondition.operationValue));
                        if (op.valAllowed == "T") {
                            switch (op.valType) {
                                case "listtext":
                                case "listtextmru":
                                case "listtextfind":
                                case "listtextfindmru":
                                    {
                                        let result = [];
                                        let str = element.dataSource[element.bindValue];
                                        console.log("str: " + str);
                                        let temp = str.split(sreg);
                                        temp.forEach( (s: string) => {
                                            console.log("s: " + s);
                                            if (s.trim()) {
                                                result.push(s.trim());
                                            }
                                        });
                                        tempCondition[key] = result;
                                    }
                                    break;
                                case "doubledate":
                                    tempCondition[key] = [ dateToFrmtDate(element.dataSource[element.bindValue]) ];
                                    tempCondition[key].push(dateToFrmtDate(element.dataSource[element.bindValue2]));
                                    break;
                                case "doublenumber":
                                    tempCondition[key] = [ (element.dataSource[element.bindValue]) ];
                                    tempCondition[key].push(element.dataSource[element.bindValue2]);
                                    break;
                                case "date":
                                    {
                                        let tdate = element.dataSource[element.bindValue];
                                        let tstr = dateToFrmtDate(tdate);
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
                        tempCondition = {
                            operationValue: '',
                            columnValue:    0,
                            criteriaValue: [],
                        };
                    }
                    break;
                default:
                    break;
            }
        });

        console.log("captureConditions: " + JSON.stringify(conditions));
        return conditions;
    }

    validateBasicQueryForSave(): boolean {
        // Less strict validation for save operations
        // Allow users to save incomplete queries for later completion
        console.log("validateBasicQueryForSave called");
        console.log("queryView exists:", !!this.queryView);
        console.log("queryView value:", this.queryView);
        console.log("queryView type:", typeof this.queryView);
        
        try {
            // Simply check if we have any UI elements in the query view
            // This ensures the component is properly initialized
            const result = this.queryView !== null && this.queryView !== undefined;
            console.log("validateBasicQueryForSave result:", result);
            return result;
        } catch (e) {
            console.log('Error in basic save validation:', e);
            console.log('Returning true to allow save despite error');
            return true; // Allow save even if validation fails
        }
    }

    validateQueryBuilderRequiredFields(): boolean {
        console.log("validateQueryBuilderRequiredFields");
        let isValid = true;
        let dateRegExp = new RegExp('^[01]\\d/[0123]\\d/\\d\\d\\d\\d$');
        console.log("validate dateRegExp: " + dateRegExp);
        try {
            let queryConditions: QueryConditionType[] = this.captureConditions() as QueryConditionType[];
            let columnValue: number;
            let operationValue: number;
            let criteriaValue: string | any[];
            console.log("queryConditions.length: " + queryConditions.length);
            validate:
            for (let i = 0; i < queryConditions.length; i++) {
                columnValue = queryConditions[i].columnValue;
                console.log("columnValue: " + columnValue);
                operationValue = queryConditions[i].operationValue as number;
                console.log("operationValue: " + operationValue);
                criteriaValue = queryConditions[i].criteriaValue;
                console.log("criteriaValue: " + criteriaValue);

                if (!columnValue) {
                    isValid = false;
                    break;
                }
                if (!operationValue) {
                    isValid = false;
                    break;
                }
                let operation = this.getOpById(this.getIntFromStringOrNumType(operationValue));
                if (operation.valAllowed == "T") {
                    if (!criteriaValue || criteriaValue.length == 0) {
                        isValid = false;
                        break;
                    }
                    switch (operation.valType) {
                        case "doublenumber":
                            if (criteriaValue.length < 2 || !criteriaValue[0] || !criteriaValue[1]) {
                                isValid = false;
                                break validate;
                            }
                            if (!(this.isNumberValid(Number(criteriaValue[0])) && isFinite(criteriaValue[0]))) {
                                isValid = false;
                                break validate;
                            }
                            if (!(this.isNumberValid(Number(criteriaValue[1])) && isFinite(criteriaValue[1]))) {
                                isValid = false;
                                break validate;
                            }
                            break;
                        case "doubledate":
                            if (criteriaValue.length < 2 || !criteriaValue[0] || !criteriaValue[1]) {
                                isValid = false;
                                break validate;
                            }
                            if ((typeof criteriaValue[0] === 'string' || criteriaValue[0] instanceof String) &&
                                (typeof criteriaValue[1] === 'string' || criteriaValue[1] instanceof String)) {
                                if (!dateRegExp.test(criteriaValue[0] as string) || !dateRegExp.test(criteriaValue[1] as string)) {
                                    isValid = false;
                                    break validate;
                                }
                            } else {
                                isValid = false;
                                break validate;
                            }
                            break;
                        case "number":
                            if (criteriaValue.length < 1 || !criteriaValue[0]) {
                                isValid = false;
                                break validate;
                            }
                            if (!(this.isNumberValid(Number(criteriaValue[0])) && isFinite(criteriaValue[0]))) {
                                isValid = false;
                                break validate;
                            }
                            break;
                        case "date":
                            if (criteriaValue.length < 1 || !criteriaValue[0]) {
                                isValid = false;
                                break validate;
                            }
                            if ((typeof criteriaValue[0] === 'string' || criteriaValue[0] instanceof String)) {
                                if (!dateRegExp.test(criteriaValue[0] as string)) {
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
                            if (criteriaValue.length < 1 || !criteriaValue[0]) {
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
            console.log("catch block");
            isValid = false;
        }

        if (!isValid) {
            try {
                this.drawRedBorders();
            } catch (e) {
                // do nothing. this catch block is added so that the app doesnt break.
            }
            // Array bounds safety check for vari
            let warningMessage = (this.vari && this.vari.length > 0 && this.vari[0].ENTER_REQUIRED_FIELDS) 
                ? this.vari[0].ENTER_REQUIRED_FIELDS 
                : 'Please enter required fields';
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        return isValid;
    }

    drawRedBorders(): void {
        this.queryView.forEach((element) => {
            if (element.isRequired && !element.dataSource[element.bindValue]) {
                element.drawRedBorder = true;
            }
        });
    }

    runDefault(doRun: TipBooleanType): void {
        console.log("sfeQueryPopup.runDefault: " + doRun);
        if (doRun === 'T') {
            this.clearFilters();
            this.currentQueryId = null;
            if (this.queryType === 'SFE_WO' && !this.objectIsNullOrEmpty(this.defaultQueryWO)) {
                // WO
                this.currentQuery = lodash.cloneDeep(this.defaultQueryWO) ?? {};
                this.runAndPrepare(this.currentQuery);
            }
            if (this.queryType === 'SFE_TI') {
                // Machine query functionality removed - use TI default
                if (!this.objectIsNullOrEmpty(this.defaultQueryTI)) {
                    this.currentQuery = lodash.cloneDeep(this.defaultQueryTI);
                    this.runAndPrepare(this.currentQuery);
                }
            }
        }
    }

    runAndPrepare(currentQuery: QueryRecord): void {
        this.currentQueryId = currentQuery.id;
        this.selectQueryId = currentQuery.id;
        this.runQuery(currentQuery);
        this.prepareUIFields();
    }

    prepareAllowedSecGrpList(securityGroupList: LoginIdSecurityGroupDTO[]): void {
        // TWJ-6015-JMW-0001.04: Filter security groups based on "Manage Public Grid/Query Settings" permission
        const authorizedSecurityGroups = this.canManagePublicGridSettings() 
            ? securityGroupList  // User has permission - show all their security groups
            : [];  // User doesn't have permission - show none (they can't create public queries)
            
        this.allowedSecurityGroups = authorizedSecurityGroups.map((row: SfeQueryBuilderSecurityGroupType) => {
            row.label = row.securityGroup;
            return row;
        });

        // IMPORTANT FIX: Even if user has no security groups for public queries,
        // they should still be able to create personal queries.
        // Ensure UI elements are visible for personal query functionality
        if (this.allowedSecurityGroups.length === 0) {
            console.log('User has no public grid permissions, but can still create personal queries');
        }
    }

    prepareSecGrpAcIdsSelection(): void {
        this.selectedSecurityGroups = [];
        if (this.allowedSecurityGroups && this.allowedSecurityGroups.length > 0) {
            if (this.allowedSecurityGroups.length == 1) {
                this.isSingleSecGrp = true;
                this.selectedSecurityGroups.push(this.allowedSecurityGroups[0]);
            } else {
                this.isSingleSecGrp = false;
                this.selectedSecurityGroups = this.allowedSecurityGroups.filter((row) => {
                    return this.currentQuery && this.currentQuery.securityGroups && this.currentQuery.securityGroups.some((elem) => elem.acSecurityGroupPk == row.acIdSecGrpPk);
                });
            }
        }
        this.loginIdOptions = (this.currentQuery && this.currentQuery.loginIds) ? lodash.cloneDeep(this.currentQuery.loginIds) : [];
    }

    openLoginIdFindForm(): void {
        console.log('=== 🔥 WR-TWJ-6015-JMW-0001.13: Find Login ID Button Clicked ===');
        console.log('Button was successfully clicked! This means the button is visible and functional.');
        console.log('Current state check:');
        console.log('  - currentQuery exists:', !!this.currentQuery);
        console.log('  - supervisedLoginId value:', this.currentQuery?.supervisedLoginId);
        console.log('  - userData.loginId:', this.userData?.loginId);
        
        // WR-TWJ-6015-JMW-0001.11/12: Validate Supervised Login ID is checked
        if (!this.currentQuery || this.currentQuery.supervisedLoginId !== 'T') {
            console.error('❌ Validation failed - Supervised Login ID not checked');
            console.log('  - currentQuery:', this.currentQuery);
            console.log('  - supervisedLoginId:', this.currentQuery?.supervisedLoginId);
            this.showErrorMessage('Please check "Supervised Login ID" checkbox first before selecting login IDs.');
            return;
        }
        
        console.log('✅ Validation passed - proceeding with modal opening');
        
        // WR-TWJ-6015-JMW-0001.13: Launch Find Login ID form
        console.log('Opening Find Login ID modal for supervisor:', this.userData?.loginId);
        console.log('loginIdFindForm component status:', !!this.loginIdFindForm);
        
        this.loginIdFindForm.loadComponent().then(component => {
            console.log('✅ Component loaded successfully:', !!component);
            
            if (!component) {
                console.error('❌ Component is null after loading');
                this.showErrorMessage('Login ID search form is not available. Please try again.');
                return;
            }
            
            // WR-TWJ-6015-JMW-0001.14: Filter by supervisor - only show Login IDs supervised by current user
            const supervisorParams = {
                supervisor: this.userData?.loginId || '',
                includeInternalContact: false
            };
            
            console.log('✅ Launching Find Login ID form with supervisor filter:', supervisorParams);
            console.log('Multi-select enabled: true (WR-TWJ-6015-JMW-0001.15)');
            
            try {
                component.showFindForm(supervisorParams, true); // true = multi-select for WR-TWJ-6015-JMW-0001.15
                console.log('✅ showFindForm called successfully');
            } catch (error) {
                console.error('❌ Error calling showFindForm:', error);
                this.showErrorMessage('Error opening Login ID selection form: ' + error);
            }
            
        }).catch(error => {
            console.error('❌ Failed to load Find Login ID component:', error);
            this.showErrorMessage('Failed to open Login ID selection form. Please contact administrator. Error: ' + error);
        });
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent): void {
        console.log('=== WR-TWJ-6015-JMW-0001.15: Login ID Selection Handler ===');
        console.log('Received selected Login IDs:', rows);
        
        if (!rows || !Array.isArray(rows) || rows.length === 0) {
            console.log('No Login IDs selected');
            return;
        }
        
        // WR-TWJ-6015-JMW-0001.15: Insert selected Login IDs (with duplicate prevention)
        this.addLoginIds(rows);
        console.log('Final loginIdOptions:', this.loginIdOptions);
    }

    addLoginIds(loginIds: LoginIdFindFormEvent): void {
        // WR-TWJ-6015-JMW-0001.15: Insert selected Login IDs with Login ID, First Name, Last Name
        console.log('=== WR-TWJ-6015-JMW-0001.15: Adding Login IDs ===');
        
        if (!loginIds || !Array.isArray(loginIds)) {
            console.error('Invalid loginIds data:', loginIds);
            return;
        }
        
        let addedCount = 0;
        let duplicateCount = 0;
        
        loginIds.forEach((newId) => {
            if (!newId || !newId.loginId) {
                console.error('Invalid loginId object:', newId);
                return;
            }
            
            // WR-TWJ-6015-JMW-0001.15: Create unique list with no duplicates
            let existingIndex = this.loginIdOptions.findIndex(id => id.loginid === newId.loginId);
            if (existingIndex === -1) {
                const newEntry = {
                    loginid:   newId.loginId,
                    firstName: newId.firstName || '',
                    lastName:  newId.lastName || ''
                };
                console.log('Adding Login ID:', newEntry.loginid, '-', newEntry.firstName, newEntry.lastName);
                this.loginIdOptions.push(newEntry);
                addedCount++;
            } else {
                console.log('Duplicate Login ID skipped:', newId.loginId);
                duplicateCount++;
            }
        });
        
        console.log(`Added ${addedCount} Login IDs, skipped ${duplicateCount} duplicates`);
        console.log('Total Login IDs selected:', this.loginIdOptions.length);
        
        // Update currentQuery with the login IDs for saving
        if (this.currentQuery) {
            this.currentQuery.loginIds = [...this.loginIdOptions];
        }
    }

    removeLoginIds(): void {
        // WR-TWJ-6015-JMW-0001.16/17: Validate selection exists
        if (!this.selectedLoginIds || this.selectedLoginIds.length === 0) {
            console.log('No Login IDs selected for deletion');
            return;
        }
        
        console.log('=== WR-TWJ-6015-JMW-0001.18: Delete Confirmation ===');
        console.log('Login IDs to delete:', this.selectedLoginIds);
        
        if (!this.getVariMessage || !this.messageDialogBoxService || !this.enums) {
            console.error('Required services not available');
            return;
        }
        
        // WR-TWJ-6015-JMW-0001.18: CONFIRM-UM-0002 prompt
        let warningMessage = this.getVariMessage("DELETE_REC_YES_NO") || "Delete Record?";
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then((response: string) => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    // WR-TWJ-6015-JMW-0001.19: Delete when 'Yes' selected
                    console.log('User confirmed deletion');
                    const beforeCount = this.loginIdOptions?.length || 0;
                    
                    this.loginIdOptions = this.loginIdOptions?.filter(option =>
                        !this.selectedLoginIds?.includes(option.loginid)) || [];
                    
                    const afterCount = this.loginIdOptions.length;
                    console.log(`Removed ${beforeCount - afterCount} Login IDs`);
                    
                    // Clear selection after deletion
                    this.selectedLoginIds = [];
                    
                    // Update currentQuery
                    if (this.currentQuery) {
                        this.currentQuery.loginIds = [...this.loginIdOptions];
                    }
                } else {
                    // WR-TWJ-6015-JMW-0001.20: Cancel delete when 'No' selected
                    console.log('User cancelled deletion');
                }
            }).catch(error => {
                console.error('Error in delete confirmation:', error);
            });
    }

    markAsDefaultDisabled(): boolean {
        // WR-TWJ-6015-JMW-0001.21: Allow "Mark as Default" for Supervised Login ID queries
        // WR-TWJ-6015-JMW-0001.24/25: Handle supervised default precedence
        
        console.log('=== WR-TWJ-6015-JMW-0001.24/25: Mark As Default Validation ===');
        console.log('saveQueryReadOnly:', this.saveQueryReadOnly);
        console.log('supervisedLoginId:', this.currentQuery?.supervisedLoginId);
        console.log('haveSupervisedDefault:', this.haveSupervisedDefault);
        
        // Always disable if query is read-only
        if (this.saveQueryReadOnly) {
            console.log('Disabled: Query is read-only');
            return true;
        }
        
        // WR-TWJ-6015-JMW-0001.21: Allow default for supervised queries (always enabled)
        if (this.currentQuery?.supervisedLoginId === 'T') {
            console.log('Enabled: Supervised Login ID query can be marked as default');
            return false;
        }
        
        // WR-TWJ-6015-JMW-0001.24: Disable if supervised default exists and this is not supervised
        if (this.haveSupervisedDefault && this.currentQuery?.supervisedLoginId !== 'T') {
            console.log('Disabled: Supervised default exists, cannot set personal default');
            return true;
        }
        
        // WR-TWJ-6015-JMW-0001.25: Enable if no supervised default exists
        console.log('Enabled: No conflicting supervised default');
        return false;
    }

    savePublicChanged(): void {
        console.log('=== SAVE PUBLIC CHANGED DEBUG ===');
        console.log('currentQuery exists:', !!this.currentQuery);
        console.log('savePublic value:', this.currentQuery?.savePublic);
        
        if (!this.currentQuery) {
            console.log('No currentQuery, exiting savePublicChanged');
            return;
        }
        
        if (this.currentQuery.savePublic == "T") {
            console.log('Public checked - disabling Supervised Login ID');
            // TWJ-6015-JMW-0001.07: Disable "Supervised Login ID" when "Public" is checked
            this.currentQuery.supervisedLoginId = "F";
            console.log('loginIdOptions before clear:', this.loginIdOptions.length);
            // Safe array clearing to prevent reference issues
            this.loginIdOptions = this.loginIdOptions || [];
            this.loginIdOptions.length = 0;
            this.selectedLoginIds = this.selectedLoginIds || [];
            this.selectedLoginIds.length = 0;
            console.log('Supervised Login ID disabled, login options cleared');
            
            // When switching to public and user has multiple security groups
            // Initialize with all security groups selected
            console.log('allowedSecurityGroups count:', this.allowedSecurityGroups?.length || 0);
            console.log('selectedSecurityGroups count:', this.selectedSecurityGroups?.length || 0);
            if (this.allowedSecurityGroups && this.allowedSecurityGroups.length > 1 && 
                (!this.selectedSecurityGroups || this.selectedSecurityGroups.length === 0)) {
                this.selectedSecurityGroups = lodash.cloneDeep(this.allowedSecurityGroups);
                console.log('Auto-selected all security groups for public query');
            }
        } else if (this.currentQuery.savePublic == "F") {
            console.log('Public unchecked');
            if (this.allowedSecurityGroups && this.allowedSecurityGroups.length > 1) {
                this.selectedSecurityGroups = [];
                console.log('Cleared security groups for non-public query');
            }
        }
        
        console.log('=== SAVE PUBLIC CHANGED DEBUG END ===');
    }

    supervisedLoginIdChanged(): void {
        console.log('🚨🚨🚨 SUPERVISED LOGIN ID CHANGED 🚨🚨🚨');
        console.log('currentQuery exists:', !!this.currentQuery);
        console.log('supervisedLoginId value:', this.currentQuery?.supervisedLoginId);
        console.log('currentQuery object:', this.currentQuery);
        
        if (!this.currentQuery) {
            console.log('❌ No currentQuery, exiting supervisedLoginIdChanged');
            return;
        }
        
        if (this.currentQuery.supervisedLoginId === "T") {
            console.log('✅ SUPERVISED LOGIN ID CHECKED - ENABLING SUPERVISED MODE');
            
            // TWJ-6015-JMW-0001.05: Disable "Public" when "Supervised Login ID" is checked
            this.currentQuery.savePublic = "F";
            this.selectedSecurityGroups = [];
            
            console.log('✅ Actions completed - Supervised mode activated');
            
        } else if (this.currentQuery.supervisedLoginId === "F") {
            console.log('❌ SUPERVISED LOGIN ID UNCHECKED - DISABLING SUPERVISED MODE');
            
            // Clear login options
            this.loginIdOptions = [];
            this.selectedLoginIds = [];
            
            console.log('✅ Actions completed - Supervised mode deactivated');
        }
        
        console.log('=== SUPERVISED LOGIN ID CHANGED DEBUG END ===');
    }

    // TEST METHODS FOR DEBUGGING
    testButtonClick(): void {
        console.log('🧪 TEST BUTTON CLICKED - THIS PROVES BUTTONS ARE WORKING!');
        console.log('Current state:');
        console.log('  - Modal element exists:', !!this.saveQueryModal);
        console.log('  - CurrentQuery exists:', !!this.currentQuery);
        console.log('  - CurrentQuery object:', this.currentQuery);
        console.log('  - UserData:', this.userData);
        console.log('  - LoginIdFindForm component:', !!this.loginIdFindForm);
        
        if (this.messageDialogBoxService) {
            this.messageDialogBoxService.show('TEST SUCCESSFUL! Modal and buttons are working.', this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            alert('TEST SUCCESSFUL! Modal and buttons are working.');
        }
    }

    forceSupervisedMode(): void {
        console.log('🔧 FORCING SUPERVISED MODE ACTIVATION');
        
        if (!this.currentQuery) {
            console.log('Creating currentQuery object...');
            this.currentQuery = {
                qDefault: "F",
                qType: this.queryType || "SFE_WO",
                savePublic: "F",
                supervisedLoginId: "T", // FORCE TO T
                name: "",
                ownerId: this.userData?.loginId || '',
                conditions: null,
                securityGroups: [],
                additionalProperties: null,
                id: null,
                isReadOnly: false
            } as QueryRecord;
        } else {
            this.currentQuery.supervisedLoginId = "T"; // FORCE TO T
            this.currentQuery.savePublic = "F";
        }
        
        this.selectedSecurityGroups = [];
        
        console.log('✅ FORCED SUPERVISED MODE - supervisedLoginId is now "T"');
        console.log('Current query:', this.currentQuery);
        
        if (this.messageDialogBoxService) {
            this.messageDialogBoxService.show('Supervised mode forced to ON! Check if button appears now.', this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            alert('Supervised mode forced to ON! Check if button appears now.');
        }
    }

    prepareLoginIdsForDbSave(): string[] {
        if (this.loginIdOptions) {
            return this.loginIdOptions.map(id => id.loginid);
        }
        return [];
    }

     prepareSecGrpsForDbSave(): number[] {
        if (this.selectedSecurityGroups) {
            return this.selectedSecurityGroups.map(secGrp => secGrp.acIdSecGrpPk);
        }
        return [];
    }

    nameChanged(): void {
        if (!this.currentQuery) return;
        
        let name = this.currentQuery.name;
        let existing = this.getSavedQueryByName(name);
        if (!existing) {
            // If it's a new query name, just reset the default flag
            this.currentQuery.qDefault = "F";
        } else {
            // If query name exists, preserve user's current form state but update metadata
            // Only update critical fields, don't replace entire object to avoid data loss
            this.currentQuery.id = existing.id;
            this.currentQuery.qType = existing.qType;
            this.currentQuery.conditions = existing.conditions;
            this.currentQuery.ownerId = existing.ownerId;
            this.currentQuery.isReadOnly = existing.isReadOnly;
            // Don't overwrite user's current checkbox selections (savePublic, supervisedLoginId, qDefault)
        }

        this.prepareSecGrpAcIdsSelection();
        // Requirement C & D: Users with "Manage Public Grid/Query Settings" can edit public queries
        this.saveQueryReadOnly = (this.currentQuery?.ownerId != this.userData?.loginId) && 
            !(this.currentQuery?.savePublic == "T" && this.canManagePublicGridSettings());
    }

    criteriaChangeEvent(event: KeyboardEvent, element: TipQaUiElement): void {
        this.onCriteriaChange(event,element.id as number);
    }

    onCriteriaChange(event: KeyboardEvent, id: number): void {
        let column = this.lookUpUIElementById.get(id - 2);
        let operation = this.lookUpUIElementById.get(id - 1);
        let criteriaField = this.lookUpUIElementById.get(id);
        if (column && operation && criteriaField) {
            let columnId = column.dataSource[column.bindValue];
            let columnField = this.getColumnById(columnId);
            let operationId = operation.dataSource[operation.bindValue];
            operationId = +operationId;
            let operationField = this.getOpById(operationId);
            if (columnField && columnField.name === 'Work Order' && operationField && operationField.name === 'Contained in List') {
                criteriaField.defaultValue = criteriaField.dataSource[criteriaField.bindValue] + ',';
                criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
            } else if (event && event.code === 'Enter') {
                this.criteriaEnterEvent();
            }
        }
    }

    criteriaEnterEvent(): void {
        this.applyQuery();
    }

    isNumberValid(number: number): boolean {
        if(number == 0)
            return true;
        if(!number)
            return false;
        if(number && typeof number === 'number') 
            return true;
        return false;
    }


    deleteQuery(): void {
        if (!this.currentQuery) {
            console.error('Cannot delete query: currentQuery is null or undefined');
            return;
        }
        
        let selectQuery: QueryRecord | undefined = this.getSavedQueryById(this.currentQuery.id);
        if (!selectQuery) {
            console.error('getSavedQueryById returned undefined for id:', this.currentQuery.id);
            return;
        }
        // Machine query functionality removed - process as regular query
        let params: QueryDeleteRequestDTO = {
            id:        this.currentQuery.id,
            queryType: this.queryType
        };

        this.angularDataService.deleteUserQuery(params).subscribe({
            next: (data) => {
                console.log('Received: ', data);
                if (data.message) {
                    this.showInfoMessage(data.message);
                } else {
                    this.getUserSavedQueries();
                    this.currentQuery = {} as QueryRecord;
                    this.currentQueryId = null;
                    this.selectQueryId = null;
                }
            },
            error: (error) => {
                console.error('Error deleting query:', error);
                this.messageDialogBoxService.show(
                    'Failed to delete query. Please try again.', 
                    this.enums.MESSAGE_DIALOG_BOX.OK
                );
            }
        });
    }

    showInfoMessage(message: string): void {
        // Display info message to user
        console.log("Info:", message);
    }

    canManagePublicGridSettings(): boolean {
        // Check if user has permission to manage public grid/query settings
        console.log('=== PERMISSION CHECK DEBUG ===');
        console.log('User:', this.userData?.loginId);
        console.log('secGrpToGridConfig exists:', !!this.userData?.secGrpToGridConfig);
        console.log('secGrpToGridConfig:', JSON.stringify(this.userData?.secGrpToGridConfig));
        
        if (!this.userData?.secGrpToGridConfig) {
            console.log('No secGrpToGridConfig - returning false');
            return false;
        }
        
        const hasPermission = this.userData.secGrpToGridConfig.some(config => {
            console.log('Checking config:', config);
            console.log('alllowMaintainPublicGrid value:', config.alllowMaintainPublicGrid);
            console.log('alllowMaintainPublicGrid type:', typeof config.alllowMaintainPublicGrid);
            return config.alllowMaintainPublicGrid === true;  // Note: keeping the typo as it exists in the interface
        });
        
        console.log('Final permission result:', hasPermission);
        console.log('=== PERMISSION CHECK DEBUG END ===');
        return hasPermission;
    }

    hasSecurityGroupAccess(querySecurityGroups?: QSavedQuerySecGrpRel[]): boolean {
        // Check if user has access to any of the query's security groups
        if (!querySecurityGroups || querySecurityGroups.length === 0) {
            return false;
        }

        if (!this.allowedSecurityGroups || this.allowedSecurityGroups.length === 0) {
            return false;
        }

        // Create a map of security group PK to name from allowedSecurityGroups
        const userSecurityGroupPKs = new Set(
            this.allowedSecurityGroups.map(sg => sg.acIdSecGrpPk).filter(pk => pk != null)
        );

        // Check if any query security group PK matches user's security groups
        return querySecurityGroups.some(qsg => 
            qsg.acSecurityGroupPk && userSecurityGroupPKs.has(qsg.acSecurityGroupPk)
        );
    }

    handlePublicDefaultPrecedence(): void {
        // Requirement F: "The Application shall evaluate all saved query when the menu item opens 
        // and if a Public Saved Query, set as Default exist, run this query and set all local user 
        // (private) Default flag to be not selected on form and in DB"
        
        console.log('=== Requirement F: Public Default Precedence Evaluation ===');
        
        const allQueries = [...this.savedQueriesWO, ...this.savedQueriesTI];
        console.log('Total queries to evaluate:', allQueries.length);
        
        // Find public default queries that user has access to
        const publicDefaults = allQueries.filter(query => 
            query.qDefault === "T" && 
            query.savePublic === "T" && 
            this.hasSecurityGroupAccess(query.securityGroups)
        );

        console.log('Found public default queries:', publicDefaults.length);
        publicDefaults.forEach(q => console.log('- Public default:', q.name, '(ID:', q.id, ')'));

        if (publicDefaults.length > 0) {
            console.log('=== Requirement F: Public defaults found - clearing private defaults ===');
            
            // Clear private defaults in local memory (UI state)
            const clearedQueries: string[] = [];
            
            allQueries.forEach(query => {
                if (query.qDefault === "T" && query.savePublic !== "T") {
                    // This is a private default query - clear its default flag locally
                    if (query.ownerId === this.userData?.loginId || 
                        (query.supervisedLoginId === "T" && query.loginIds?.some(id => id.loginid === this.userData?.loginId))) {
                        
                        console.log('Clearing private default flag for query:', query.name, '(ID:', query.id, ')');
                        query.qDefault = "F";
                        clearedQueries.push(`${query.name} (ID: ${query.id})`);
                    }
                }
            });
            
            if (clearedQueries.length > 0) {
                console.log('Cleared private default flags for:', clearedQueries.join(', '));
                
                // Backend API call to persist the changes in database
                // Note: This API may need to be implemented on the backend
                try {
                    const privateQueryIds = allQueries
                        .filter(q => q.qDefault === "F" && q.savePublic !== "T" && 
                                (q.ownerId === this.userData?.loginId || 
                                 (q.supervisedLoginId === "T" && q.loginIds?.some(id => id.loginid === this.userData?.loginId))))
                        .map(q => q.id);
                    
                    if (privateQueryIds.length > 0) {
                        console.log('Attempting to clear private defaults in database for query IDs:', privateQueryIds);
                        
                        // Call backend API to clear defaults (if implemented)
                        // For now, log the requirement for backend implementation
                        console.warn('BACKEND REQUIREMENT: API needed to clear qDefault="F" for query IDs:', privateQueryIds);
                        
                        // TODO: Replace with actual API call when backend implements this:
                        // this.angularDataService.clearPrivateDefaultQueries(privateQueryIds).subscribe({
                        //     next: (response) => console.log('Private defaults cleared in database:', response),
                        //     error: (error) => console.error('Failed to clear private defaults in database:', error)
                        // });
                    }
                } catch (error) {
                    console.error('Error processing private default clearing:', error);
                }
            } else {
                console.log('No private default queries found to clear');
            }
            
            // Update current query if it was affected
            if (this.currentQuery && this.currentQuery.qDefault === "F" && 
                clearedQueries.some(c => c.includes(`ID: ${this.currentQuery.id}`))) {
                console.log('Current query default flag was cleared - refreshing UI state');
                // The UI will reflect the cleared default flag automatically
            }
        } else {
            console.log('=== Requirement F: No public defaults found - private defaults remain unchanged ===');
        }
    }
}
