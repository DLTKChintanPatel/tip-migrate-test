import { Component, Input, OnInit, Output, EventEmitter, ViewChild, ElementRef, ChangeDetectorRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { ColumnSrcType, SfeQueryBuilderSecurityGroupType, QueryConditionType, QueryRecord, QueryFieldType, ValueSourceType, TipSfeQueryBuilderModuleType, SfeQueryEvent, SfeDefaultQueryType } from './sfe-query-builder.types';
import { TipQaUiElement } from '../tip-qa-ui/tip-qa-ui.types';
import { TipQaUiComponent } from '../tip-qa-ui/tip-qa-ui.component';
import { IDropdownSettings, NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import * as lodash from 'lodash';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { QuerySaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/querySaveRequestDTO.model';
import { QueryDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryDeleteRequestDTO.model';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { QuerySetupDTO } from 'src/sm_client/app/common/dataservice/dto/querySetupDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { SFQuerySaveMachineRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sFQuerySaveMachineRequestDTO.model';
import { LoginIdSecurityGroupDTO } from 'src/sm_client/app/common/dataservice/dto/loginIdSecurityGroupDTO.model';
import { QSavedQueryAcIdRelDTO } from 'src/sm_client/app/common/dataservice/dto/qSavedQueryAcIdRelDTO.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { QueryChoiceDTO } from 'src/sm_client/app/common/dataservice/dto/queryChoiceDTO.model';
import { QSavedQueryDTO } from 'src/sm_client/app/common/dataservice/dto/qSavedQueryDTO.model';
import { TipBooleanType } from 'src/sm_client/app/types/tipBasicTypes';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { QFieldDTO } from 'src/sm_client/app/common/dataservice/dto/qFieldDTO.model';
import { QueryOperationDTO } from 'src/sm_client/app/common/dataservice/dto/queryOperationDTO.model';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

interface IDropdownSettingsExtend extends IDropdownSettings {
    scrollableHeight?: string,
    scrollable?:       boolean,
    showCheckAll?:     boolean,
    showUncheckAll?:   boolean,
    checkBoxes?:       boolean
}

@Component({
  selector: 'tip-sfe-query-builder',
  templateUrl: './sfe-query-builder.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        NgMultiSelectDropDownModule,
        TipQaUiComponent,
        LoginIdFindFormComponent,
        TipAttributeDirectivesModule
    ],})
export class SfeQueryBuilderComponent extends BaseComponentController implements OnInit {
    @Input() lang: Map<string, string>;

    @Output() query = new EventEmitter<SfeQueryEvent>();
    @Output() saveSessionVars = new EventEmitter();
    @Output() queryPopReady = new EventEmitter<TipBooleanType[]>();

    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(e: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(e);
    }
	@ViewChild('deleteQueryModal', { static: false }) deleteQueryModal: ElementRef;
	@ViewChild('saveQueryModal', { static: false }) saveQueryModal: ElementRef;

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    messageDialogBoxService: MessageDialogBoxService;
    isStatusActive: string;
    setupWO: QuerySetupDTO;
    setupTI: QuerySetupDTO;
    angularDataService: AngularDataService;
    scope: this;
    dropdownSettings: IDropdownSettingsExtend;
    queryType: TipSfeQueryBuilderModuleType;
    currentQuery: QueryRecord;
    currentQueryId: number;
    selectQueryId: number;
    defaultQueryWO: QueryRecord;
    savedQueries: QueryRecord[];
    defaultQueryWOId: number;
    haveSupervisedDefault: boolean;
    machineQuery: QueryRecord;
    machineQueryId: number;
    defaultQueryTI: QueryRecord;
    defaultQueryTIId: number;
    columnSrcWO: ColumnSrcType = {};
    colsrc: ColumnSrcType;
    operationsWO: Map<String, QueryFieldType[]> = new Map();
    ops: Map<String, QueryFieldType[]>;
    operationsSrcWO: {[key: string]: QueryFieldType[]} = {};
    opsrc: any;
    valueSrcWO: ValueSourceType = {};
    valsrc: any;
    columns: QueryFieldType[] = [];
    savedQueriesWO: QueryRecord[];
    columnSrcTI: ColumnSrcType = {};
    operationsTI: Map<String, QueryFieldType[]> = new Map();
    operationsSrcTI: {[key: string]: QueryFieldType[]} = {};
    valueSrcTI: ValueSourceType = {};
    savedQueriesTI: QueryRecord[];
    queryView: TipQaUiElement[] = [];
    counter: number;
    bindCounter: number = 0;
    lookUpUIElementById: Map<string | number, TipQaUiElement>;
    defaultQueryId: number;
    initialSetup: boolean;
    saveQueryReadOnly: boolean;
    markMachine: boolean;
    querySaveComplete: boolean;
    defaultQuery: QueryRecord;
    showGroupOp: string;
    showRouteOperations: string;
    allowedSecurityGroups: SfeQueryBuilderSecurityGroupType[];
    selectedSecurityGroups: SfeQueryBuilderSecurityGroupType[];
    isSingleSecGrp: boolean;
    loginIdOptions: QSavedQueryAcIdRelDTO[];
    selectedLoginIds: string[];
    isQueryViewOnly: boolean = false;

    constructor(navigationService : NavigationService, tipSharedService: TipSharedService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService, protected router: Router, private cdr: ChangeDetectorRef) {
        super("sfeQueryBuilder", tipSharedService.angularDataService, navigationService, null, tipSharedService, router);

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
        this.currentQuery = {};
    }

	ngOnInit(): void {
        if (this.vari) {
            this.initData();
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.angularDataService.returnLanguage();
                this.initData();
            });
        }

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
            this.lang = this.vari[0];
            this.initData();
        });
	}

    defaultSFEQueryPopup(params: SfeDefaultQueryType) {
        this.setLocalType(params.queryType);
        this.runDefault(params.doRun);
    }

    initData() {
        this.getSetup().then((success) => {
            if (success) {
                return this.getUserSavedQueries();
            }
        }).then(() => {
            this.setLocalType('SFE_WO');
        });
    }

    setLocalType(qType: TipSfeQueryBuilderModuleType, typeChanged?: boolean) {
        if ( (qType && this.queryType !== qType) || typeChanged) {
            this.queryType = qType;
            this.currentQuery = {};
            this.currentQueryId = null;
            this.selectQueryId = null;
            if ( qType === "SFE_WO" ) {
                this.currentQuery = lodash.cloneDeep(this.defaultQueryWO) ?? {};
                this.currentQueryId = this.defaultQueryWOId;
                this.haveSupervisedDefault = this.defaultQueryWO && this.defaultQueryWO.supervisedLoginId == "T";
            } else {
                if ( this.machineQuery ) {
                    this.currentQuery = lodash.cloneDeep(this.machineQuery) ?? {};
                    this.currentQueryId = this.machineQueryId;
                } else {
                    this.currentQuery = lodash.cloneDeep(this.defaultQueryTI) ?? {};
                    this.currentQueryId = this.defaultQueryTIId;
                    this.haveSupervisedDefault = this.defaultQueryTI && this.defaultQueryTI.supervisedLoginId == "T";
                }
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

    setValues() {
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

    prepareUIFields() {
        // TODO: Fix hlog usage - $log.info("prepareUIFields");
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
            let currentQueryConditions: QueryConditionType[] = JSON.parse(this.currentQuery.conditions).conditions;
            currentQueryConditions.forEach((item, index) => {
                this.bindCounter++;
                // TODO: Fix hlog usage - $log.info("columnValue: " + item.columnValue);
                let columnField = lodash.cloneDeep(column);
                columnField.id = this.counter++;
                columnField.bindValue = "column" + this.bindCounter;
                columnField.defaultValue = item.columnValue;
                columnField.dataSource = this.colsrc;
                columnField.dataSource[columnField.bindValue] = columnField.defaultValue;
                columnField.ngChangeEvent = this.columnChangeEvent.bind(this);

                let field: QueryFieldType = this.getColumnById(item.columnValue);
                let opGroup = "op" + (field ? field.qOpGroupName : "");
                // TODO: Fix hlog usage - $log.info("prepareUIFields opGroup: " + opGroup);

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
                // TODO: Fix hlog usage - $log.info("prepareUIFields op: " + op);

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
                criteriaField.ngClickEvent = this.deleteConditionEvent.bind(this);
                if (item.criteriaValue) {
                    // TODO: Fix hlog usage - $log.info("criteriaField.length: " + item.criteriaValue.length);
                }
                this.queryView.push(columnField);
                this.queryView.push(operationField);
                this.queryView.push(criteriaField);
            });
        }
        if (!this.objectIsEmpty(this.currentQuery)) {
            if (this.currentQuery.additionalProperties) {
                this.showRouteOperations = JSON.parse(this.currentQuery.additionalProperties).showRouteOperations;
                this.showGroupOp = JSON.parse(this.currentQuery.additionalProperties).showGroupOp;
            } else {
                this.showRouteOperations = null;
                this.showGroupOp = null;
            }
        }
        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap([ this.queryView ]);
    }

    getSetup(): Promise<boolean> {
        return firstValueFrom(this.angularDataService.getSFQuerySetup()).then(data => {
            if (data.message) {
                this.router.navigate(['error'], { queryParams: { "data": data.message } });
                return false;
            } else {
                this.setupWO = data.woSetup;
                this.setupTI = data.tiSetup;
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

    prepareDataForWO(setup: QuerySetupDTO) {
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

    prepareDataForTI(setup: QuerySetupDTO) {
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
                this.router.navigate(['error'], { queryParams: { "data": data.message } });
            } else {
                this.defaultQueryWO = {};
                this.defaultQueryWOId = null;
                this.defaultQueryTI = {};
                this.defaultQueryTIId = null;
                this.machineQuery = {};
                this.machineQueryId = null;
                this.defaultQueryId = null;

                this.savedQueriesWO = [];
                this.savedQueriesTI = [];

                this.haveSupervisedDefault = false;

                // Work Order
                let haveDefaultWO: boolean = this.prepareSavedQueryFieldsForWO(data.woList);

                // Traceable Items
                let {haveDefaultTI, haveMachine} = this.prepareSavedQueryFieldsForTI(data.tiList);

                this.setLocalType(this.queryType);

                if (eid || eid === 0) {
                    this.selectQueryId = eid;
                    this.currentQuery = this.getSavedQueryById(eid) ?? {};
                    this.currentQueryId = eid;
                }

                if (!this.objectIsEmpty(this.currentQuery)) {
                    this.prepareUIFields();
                }

                if (this.initialSetup) {
                    this.initialSetup = false;
                    let status: TipBooleanType[] = [ (haveDefaultWO ? 'T' : 'F'), (haveDefaultTI ? 'T' : 'F'), (haveMachine ? 'T' : 'F') ];
                    this.queryPopReady.emit(status);
                }

                if (data.securityGroupList) {
                    this.prepareAllowedSecGrpList(data.securityGroupList);
                }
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
                    additionalProperties: item.additionalProperties
                };
                return newq;
            });

            let defQuery = this.savedQueriesWO.find(qry => qry.qDefault == "T" &&
                (qry.ownerId == this.userData.loginId ||
                    qry.loginIds.some(id => id.loginid == this.userData.loginId)));
            if (!defQuery) {
                defQuery = this.savedQueriesWO.find(qry => qry.qDefault == "T");
            }
            if (defQuery) {
                this.defaultQueryWO = defQuery;
                this.defaultQueryWOId = defQuery.id;
                if (this.queryType === "SFE_WO") {
                    this.currentQuery = lodash.cloneDeep(this.defaultQueryWO) ?? {};
                    this.currentQueryId = defQuery.id;
                    this.selectQueryId = defQuery.id;
                    this.defaultQueryId = this.defaultQueryWOId;
                    this.showRouteOperations = JSON.parse(this.currentQuery.additionalProperties).showRouteOperations;
                    this.showGroupOp = JSON.parse(this.currentQuery.additionalProperties).showGroupOp;
                }
                haveDefaultWO = true;
                if (this.defaultQueryWO.supervisedLoginId == "T") {
                    this.haveSupervisedDefault = true;
                }
            }
        }
        return haveDefaultWO;
    }

    prepareSavedQueryFieldsForTI(tiList: QSavedQueryDTO[]): {haveDefaultTI: boolean, haveMachine:boolean} {
        let haveMachine = false;
        let haveDefaultTI = false;
        if (tiList && tiList.length > 0) {
            for (let item of tiList) {
                let newq: QueryRecord = {
                    id:                 item.id,
                    name:               item.name,
                    qDefault:           item.qDefault,
                    conditions:         item.conditions,
                    qType:              "SFE_TI",
                    qMachine:           item.qMachine,
                    savePublic:         item.savePublic,
                    securityGroups:     item.securityGroups ? item.securityGroups : [],
                    loginIds:           item.loginIds ? item.loginIds : [],
                    supervisedLoginId:  item.supervisedLoginId,
                    ownerId:            item.ownerId

                };
                this.savedQueriesTI.push(newq);

                if (newq.qMachine == 'T') {
                    this.machineQuery = newq;
                    this.machineQueryId = newq.id;
                    haveMachine = true;
                }
            }
            if (haveMachine && this.queryType === "SFE_TI") {
                this.currentQuery = lodash.cloneDeep(this.machineQuery) ?? {};
                this.currentQueryId = this.machineQueryId;
                this.selectQueryId = this.machineQueryId;
            }

            let defQuery = this.savedQueriesTI.find(qry => qry.qDefault == "T" &&
                (qry.ownerId == this.userData.loginId ||
                    qry.loginIds.some(id => id.loginid == this.userData.loginId)));
            if (!defQuery) {
                defQuery = this.savedQueriesTI.find(qry => qry.qDefault == "T");
            }
            if (defQuery) {
                this.defaultQueryTI = defQuery;
                this.defaultQueryTIId = defQuery.id;
                if (this.queryType === "SFE_TI") {
                    this.currentQuery = lodash.cloneDeep(this.defaultQueryTI) ?? {};
                    this.currentQueryId = defQuery.id;
                    this.selectQueryId = defQuery.id;
                    this.defaultQueryId = this.defaultQueryTIId;
                    if (this.defaultQueryTI.supervisedLoginId == "T") {
                        this.haveSupervisedDefault = true;
                    }
                }
                haveDefaultTI = true;
            }
        }
        return { haveDefaultTI, haveMachine };
    }

    onChangeOfSavedQueryDropdown() {
        // TODO: Fix hlog usage - $log.info("onChangeOfSavedQueryDropdown");
        this.clearFilters();
        // TODO: Fix hlog usage - $log.info("selectQueryId: " + this.selectQueryId);
        this.currentQuery = this.getSavedQueryById(this.selectQueryId) ?? {};
        if (!this.objectIsEmpty(this.currentQuery)) {
            this.currentQueryId = this.currentQuery.id;
            this.prepareUIFields();
        }
    }

    openSaveQueryModal() {
        let isValid = false;
        try {
            isValid = this.validateQueryBuilderRequiredFields();
        } catch (e) {
            console.log('some error while validating query builder');
        }
        if (!isValid) {
            let warningMessage = this.vari[0].ENTER_REQUIRED_FIELDS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        this.currentQuery = this.getSavedQueryById(this.currentQueryId) ?? {};
        if (this.objectIsEmpty(this.currentQuery)) {
            this.currentQuery = {
                qDefault:          "F",
                qType:             "SFE_WO",
                savePublic:        "F",
                securityGroups:    [],
                loginIds:          [],
                supervisedLoginId: "F",
                ownerId:           this.userData.loginId
            };
        }
        this.prepareSecGrpAcIdsSelection();

        this.saveQueryReadOnly = this.currentQuery.ownerId != this.userData.loginId;
        showModal(this.saveQueryModal.nativeElement);
    }

    openDeleteQueryModal() {
        if (this.currentQueryId || this.currentQueryId === 0) {
            showModal(this.deleteQueryModal.nativeElement);
        }
    }

    saveQuery() {
        let crit: QueryConditionType[] = this.captureConditions();

        let mdef = this.markMachine ? "T" : "F";

        let equery: QueryRecord;
        if (mdef !== "T") {
            equery = this.getSavedQueryByName(this.currentQuery.name);
        }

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

        if (mdef === 'T') {
            let params: SFQuerySaveMachineRequestDTO = {
                name:       this.currentQuery.name,
                conditions: JSON.stringify(q),
            };
            this.angularDataService.saveSFMachineQuery(params).subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                this.querySaveComplete = data.success;
                this.getUserSavedQueries(0);
            });
        } else {
            // Validate that security groups are selected if this is a public query
            if (this.currentQuery.savePublic == "T" && 
                this.allowedSecurityGroups.length > 1 && 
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
            };
            this.angularDataService.saveSFUserQuery(params).subscribe(data => {
                // TODO: Fix hlog usage - $log.info('Received: ', data);
                this.querySaveComplete = true;
                let savedId = data.id;
                // TODO: Fix hlog usage - $log.info("savedId: " + savedId);
                this.getUserSavedQueries(savedId);
            });
        }
    }

    deleteQuery() {
        let selectQuery: QueryRecord = this.getSavedQueryById(this.currentQuery.id);
        if (selectQuery.qMachine && selectQuery.qMachine == 'T') {
            this.angularDataService.deleteSFMachineQuery().subscribe(data => {
                if (data.success) {
                    console.log('query deleted successfully');
                }
                this.getUserSavedQueries();
            });
        } else {
            let params: QueryDeleteRequestDTO = {
                id:        this.currentQuery.id,
                queryType: this.queryType
            };
            this.angularDataService.deleteUserQuery(params).subscribe(data => {
                console.log('query deleted successfully');
                this.getUserSavedQueries();
            });
        }
    }

    getSavedQueryByName(name: string) {
        let savedQ = this.savedQueries.find( (q) => {
            return q.name === name;
        });
        return lodash.cloneDeep(savedQ);
    }

    getSavedQueryById(eid: number): QueryRecord {
        let woQ = this.savedQueriesWO.find( q => {
            return q.id === eid;
        });

        let tiQ = this.savedQueriesTI.find(q => {
            return q.id === eid;
        });

        if (woQ) {
            return lodash.cloneDeep(woQ);
        } else {
            return lodash.cloneDeep(tiQ);
        }
    }

    getBlankQuery() {
        let query: QueryRecord = {
            id:         -1,
            name:       "blank",
            qDefault:   "F",
            conditions: "",
        };
        this.defaultQuery = query;
        this.defaultQueryId = -1;
    }

    changeQueryType() {
        this.saveSessionVars.emit();
        this.currentQueryId = null;
        this.currentQuery = {};
        this.selectQueryId = null;
        this.setLocalType(this.queryType, true);
        this.clearFilters();
    }

    getColumnById(cid: number): QueryFieldType {
        return this.columns.find(o => {
            return o.id == cid;
        });
    }

    columnChangeEvent(bindValue: Event, element: TipQaUiElement) {
        this.onColumnChange(bindValue, element.id as number);
    }

    onColumnChange(bindValue: Event, id: number) {
        let columnElement: TipQaUiElement = this.lookUpUIElementById.get(id);
        let oid = columnElement.dataSource[columnElement.bindValue];
        // TODO: Fix hlog usage - $log.info("onColumnChange.oid = " + oid);
        let field: QueryFieldType = this.getColumnById(parseInt(oid));
        let ogName = field ? field.qOpGroupName : "";
        // TODO: Fix hlog usage - $log.info("ogName: " + ogName);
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
        let arr: any[];
        while ( (arr = iter.next().value) ) {
            let op = arr.find( o => 
                o.id === oid
            );
            if (op) {
                return op;
            }
        }
    }

    operationChangeEvent(bindValue: Event, element: TipQaUiElement) {
        this.onOperationChange(bindValue, element.id as number);
    }

    onOperationChange(bindValue: Event, id: number) {
        let column = this.lookUpUIElementById.get(id-1);
        let menu = this.lookUpUIElementById.get(id);
        let oid = menu.dataSource[menu.bindValue];
        // TODO: Fix hlog usage - $log.info("onOperationChange.oid = " + oid);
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

    addCondition() {
        // TODO: Fix hlog usage - $log.info('addCondition:counter: ', this.counter);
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

    isCriteriaElement(element: TipQaUiElement) {
        return element && element.bindValue && (element.bindValue as string).startsWith("criteria");
    }

    removeElement(element: TipQaUiElement) {
        let bindCountString = (element.bindValue as string).split("criteria")[1];
        let bindCount = Number.parseInt(bindCountString);
        if ( !Number.isNaN(bindCount)) {
            const probableElement = [
                "column" + bindCount,
                "operation" + bindCount,
                "criteria" + bindCount
    ];
            this.queryView = this.queryView.filter(queryElement => !probableElement.includes(queryElement.bindValue as string));
            this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap([ this.queryView ]);
            // TODO: Fix hlog usage - $log.info('removeCondition: bind index: ', bindCount);
        }
    }

    deleteConditionEvent(element: TipQaUiElement) {
        this.deleteCondition(element.id as number);
    }

    deleteCondition(id: number) {
        let index = -1;
        for (let i=0; i<this.queryView.length; i++) {
            if (this.queryView[i].id == id) {
                index = i;
                break;
            }
        }

        if (index !== -1) {
            for (let j = index - 2; j <= index; j++) {
                if (this.queryView[j].dataSource && this.queryView[j].bindValue) {
                    delete this.queryView[j].dataSource[this.queryView[j].bindValue];
                }
            }
            this.queryView.splice(index - 2, 3);
        }
    }

    clearFilters() {
        // TODO: Fix hlog usage - $log.info("clear");
        try {
            while (this.queryView.length) {
                this.deleteCondition(this.queryView[2].id as number);
            }
        } catch (e) {
            // do nothing. this catch block is added so that the app doesnt break.
        }
        this.counter = 1;
        this.addCondition();
    }

    applyQuery() {
        // TODO: Fix hlog usage - $log.info("applyQuery");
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
            // TODO: Fix hlog usage - $log.info("applyQuery: " + params);
            this.loadData(params);
        }
    }

    runQuery(query: QueryRecord) {
        let q = {
            conditions: query.conditions
        };
        let params = {
            queryType:  this.queryType,
            conditions: JSON.stringify(q),
        };

        this.loadData(params);
    }

    loadData(params: SfeQueryEvent) {
        // TODO: Fix hlog usage - $log.info("loadData called");
        this.query.emit(params);
        // parentScope.loadFunction.call(parentScope, params);
    }

    getIntFromStringOrNumType(value: string | number): number {
        return typeof value == 'string' ? parseInt(value as string) : value as number;
    }

    captureConditions(): QueryConditionType[] {
        // TODO: Fix hlog usage - $log.info("captureConditions");
        let conditions: QueryConditionType[] = [];
        let delim = "[" + this.angularDataService.getListDelimiters() + "]";
        // TODO: Fix hlog usage - $log.info("delim: " + delim);
        let sreg = new RegExp(delim);
        // TODO: Fix hlog usage - $log.info("sreg: " + sreg);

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
                                        // TODO: Fix hlog usage - $log.info("str: " + str);
                                        let temp = str.split(sreg);
                                        temp.forEach( (s: string) => {
                                            // TODO: Fix hlog usage - $log.info("s: " + s);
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

        // TODO: Fix hlog usage - $log.info("captureConditions: " + JSON.stringify(conditions));
        return conditions;
    }

    validateQueryBuilderRequiredFields() {
        // TODO: Fix hlog usage - $log.info("validateQueryBuilderRequiredFields");
        let isValid = true;
        let dateRegExp = new RegExp('^[01]\\d/[0123]\\d/\\d\\d\\d\\d$');
        // TODO: Fix hlog usage - $log.info("validate dateRegExp: " + dateRegExp);
        try {
            let queryConditions: QueryConditionType[] = this.captureConditions() as QueryConditionType[];
            let columnValue: number;
            let operationValue: number;
            let criteriaValue: string | any[];
            // TODO: Fix hlog usage - $log.info("queryConditions.length: " + queryConditions.length);
            validate:
            for (let i = 0; i < queryConditions.length; i++) {
                columnValue = queryConditions[i].columnValue;
                // TODO: Fix hlog usage - $log.info("columnValue: " + columnValue);
                operationValue = queryConditions[i].operationValue as number;
                // TODO: Fix hlog usage - $log.info("operationValue: " + operationValue);
                criteriaValue = queryConditions[i].criteriaValue;
                // TODO: Fix hlog usage - $log.info("criteriaValue: " + criteriaValue);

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
                            if (!criteriaValue[0] || !criteriaValue[1]) {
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
                            if (!criteriaValue[0] || !criteriaValue[1]) {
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
                            if (!criteriaValue[0]) {
                                isValid = false;
                                break validate;
                            }
                            if (!(this.isNumberValid(Number(criteriaValue[0])) && isFinite(criteriaValue[0]))) {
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
            // TODO: Fix hlog usage - $log.info("catch block");
            isValid = false;
        }

        if (!isValid) {
            try {
                this.drawRedBorders();
            } catch (e) {
                // do nothing. this catch block is added so that the app doesnt break.
            }
            let warningMessage = this.vari[0].ENTER_REQUIRED_FIELDS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        return isValid;
    }

    drawRedBorders() {
        this.queryView.forEach((element) => {
            if (element.isRequired && !element.dataSource[element.bindValue]) {
                element.drawRedBorder = true;
            }
        });
    }

    runDefault(doRun: TipBooleanType) {
        // TODO: Fix hlog usage - $log.info("sfeQueryPopup.runDefault: " + doRun);
        if (doRun === 'T') {
            this.clearFilters();
            this.currentQueryId = null;
            if (this.queryType === 'SFE_WO' && !this.objectIsNullOrEmpty(this.defaultQueryWO)) {
                // WO
                this.currentQuery = lodash.cloneDeep(this.defaultQueryWO) ?? {};
                this.runAndPrepare(this.currentQuery);
            }
            if (this.queryType === 'SFE_TI') {
                if (!this.objectIsNullOrEmpty(this.machineQuery)) {
                    this.currentQuery = lodash.cloneDeep(this.machineQuery);
                    this.runAndPrepare(this.currentQuery);
                } else if (!this.objectIsNullOrEmpty(this.defaultQueryTI)) {
                    this.currentQuery = lodash.cloneDeep(this.defaultQueryTI);
                    this.runAndPrepare(this.currentQuery);
                }
            }
        }
    }

    runAndPrepare(currentQuery: QueryRecord) {
        this.currentQueryId = currentQuery.id;
        this.selectQueryId = currentQuery.id;
        this.runQuery(currentQuery);
        this.prepareUIFields();
    }

    prepareAllowedSecGrpList(securityGroupList: LoginIdSecurityGroupDTO[]) {
        this.allowedSecurityGroups = securityGroupList.map((row: SfeQueryBuilderSecurityGroupType) => {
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

    openLoginIdFindForm() {
        this.loginIdFindForm.loadComponent().then(component => {
            component.showFindForm({supervisor: this.userData.loginId}, true);
        });
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent) {
        this.addLoginIds(rows);
        // this.setFindValue(res);
    }

    addLoginIds(loginIds: LoginIdFindFormEvent) {
        loginIds.forEach(newId => {
            let index = this.loginIdOptions.findIndex(id => id.loginid == newId.loginId);
            if (index == -1) {
                this.loginIdOptions.push({
                    loginid:   newId.loginId,
                    firstName: newId.firstName,
                    lastName:  newId.lastName
                });
            }
        });
    }

    removeLoginIds() {
        let warningMessage = this.getVariMessage("DELETE_REC_YES_NO");
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then((response: string) => {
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
        } else if (this.currentQuery.savePublic == "T") {
            // When switching to public and user has multiple security groups
            // Initialize with all security groups selected
            if (this.allowedSecurityGroups.length > 1 && 
                (this.selectedSecurityGroups.length === 0 || !this.selectedSecurityGroups)) {
                this.selectedSecurityGroups = lodash.cloneDeep(this.allowedSecurityGroups);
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
            this.currentQuery.qDefault = "F";
        } else {
            this.currentQuery = existing ?? {};
        }

        this.prepareSecGrpAcIdsSelection();
        this.saveQueryReadOnly = this.currentQuery.ownerId != this.userData.loginId;
    }

    criteriaChangeEvent(event, element: TipQaUiElement) {
        this.onCriteriaChange(event,element.id as number);
    }

    onCriteriaChange(event,id: number) {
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
            } else if (event.code === 'Enter') {
                this.criteriaEnterEvent();
            }
        }
    }

    criteriaEnterEvent() {
        this.applyQuery();
    }

    isNumberValid(number: number) {
        if(number == 0)
            return true;
        if(!number)
            return false;
        if(number && typeof number === 'number') 
            return true;
        return false;
    }
}
