import { Component, OnInit, OnDestroy, Output, EventEmitter, ViewChild, ElementRef, signal, output, ChangeDetectionStrategy, computed, effect, viewChild} from '@angular/core';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { ColumnSrcType, SfeQueryBuilderSecurityGroupType, QueryConditionType, QueryRecord, QueryFieldType, ValueSourceType, TipSfeQueryBuilderModuleType, SfeQueryEvent, SfeDefaultQueryType } from './sfe-query-builder.types';
import { TipQaUiElement } from '../tip-qa-ui/tip-qa-ui.types';
import { IDropdownSettings, NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import lodash from 'lodash';
import { TipQaUiSignalComponent } from '../tip-qa-ui-signal/tip-qa-ui.component';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { QuerySaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/querySaveRequestDTO.model';
import { QueryDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryDeleteRequestDTO.model';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { QuerySetupDTO } from 'src/sm_client/app/common/dataservice/dto/querySetupDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { LoginIdSecurityGroupDTO } from 'src/sm_client/app/common/dataservice/dto/loginIdSecurityGroupDTO.model';
import { QSavedQueryAcIdRelDTO } from 'src/sm_client/app/common/dataservice/dto/qSavedQueryAcIdRelDTO.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { QueryChoiceDTO } from 'src/sm_client/app/common/dataservice/dto/queryChoiceDTO.model';
import { QSavedQueryDTO } from 'src/sm_client/app/common/dataservice/dto/qSavedQueryDTO.model';
import { TipBooleanType } from 'src/sm_client/app/types/tipBasicTypes';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { QFieldDTO } from 'src/sm_client/app/common/dataservice/dto/qFieldDTO.model';
import { QueryOperationDTO } from 'src/sm_client/app/common/dataservice/dto/queryOperationDTO.model';
import { isObjectNullOrEmpty, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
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
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        NgMultiSelectDropDownModule,
        TipQaUiSignalComponent,
        LoginIdFindFormComponent,
        TipAttributeDirectivesModule
    ],})
export class SfeQueryBuilderComponent extends BaseComponentController implements OnInit, OnDestroy {
    query = output<SfeQueryEvent>();
    saveSessionVars = output<void>();
    queryPopReady = output<TipBooleanType[]>();

    // Signal-based ViewChild
    loginIdFindFormComponent = viewChild(LoginIdFindFormComponent);
    deleteQueryModal = viewChild<ElementRef>('deleteQueryModal');
    saveQueryModal = viewChild<ElementRef>('saveQueryModal');

    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    // Signal to trigger UI refresh for tip-qa-ui components (used for dropdown updates)
    refreshDataSource = signal<number>(0);
    messageDialogBoxService!: MessageDialogBoxService;

    // ✨ TEMPLATE-BOUND PROPERTIES - Converted to signals
    isStatusActive = signal<string>('A');
    queryType = signal<TipSfeQueryBuilderModuleType>('SFE_WO');
    currentQuery = signal<QueryRecord>({} as QueryRecord);
    currentQueryId = signal<number | null>(null);
    savedQueries = signal<QueryRecord[]>([]);
    queryView = signal<TipQaUiElement[]>([]);
    showGroupOp = signal<string | null>(null);
    showRouteOperations = signal<string | null>(null);
    isQueryViewOnly = signal<boolean>(false);
    allowedSecurityGroups = signal<SfeQueryBuilderSecurityGroupType[]>([]);
    selectedSecurityGroups = signal<SfeQueryBuilderSecurityGroupType[]>([]);
    isSingleSecGrp = signal<boolean>(false);
    loginIdOptions = signal<QSavedQueryAcIdRelDTO[]>([]);
    selectedLoginIds = signal<string[]>([]);

    // ✨ COMPUTED SIGNALS - Derived values that auto-update (only for template-bound values)
    saveQueryReadOnly = computed(() => {
        const query = this.currentQuery();
        return (query.supervisedLoginId == "T" && query.ownerId != this.userData.loginId) ||
            (query.savePublic == "T" && !this.canEditPublicGrid());
    });

    markAsDefaultDisabled = computed(() => {
        // Always disable if query is read-only
        if (this.saveQueryReadOnly()) {
            return true;
        }

        // Allow default for supervised queries (always enabled)
        if (this.currentQuery()?.supervisedLoginId === 'T') {
            return false;
        }

        // Disable if supervised default exists and this is not supervised
        if (this.haveSupervisedDefault && this.currentQuery()?.supervisedLoginId !== 'T') {
            return true;
        }

        // Enable if no supervised default exists
        return false;
    });

    // NON-TEMPLATE PROPERTIES - Keep as plain properties
    setupWO!: QuerySetupDTO;
    setupTI!: QuerySetupDTO;
    angularDataService!: AngularDataService;
    scope!: SfeQueryBuilderComponent;
    dropdownSettings!: IDropdownSettingsExtend;
    defaultQueryWO!: QueryRecord;
    defaultQueryWOId: number | null;
    haveSupervisedDefault: boolean = false;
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
    counter: number = 0;
    bindCounter: number = 0;
    lookUpUIElementById = signal<Map<string | number, TipQaUiElement>>(new Map());
    defaultQueryId: number | null;
    initialSetup: boolean = true;
    querySaveComplete: boolean = false;
    defaultQuery!: QueryRecord;

    // Subscription management to prevent memory leaks
    private languageReadySubscription: Subscription | null = null;
    private updateLangSubscription: Subscription | null = null;

    constructor(navigationService : NavigationService, tipSharedService: TipSharedService, messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService, protected router: Router) {
        super("sfeQueryBuilder", tipSharedService.angularDataService, navigationService, null, tipSharedService, router);

		this.angularDataService = tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.scope = this;
        this.dropdownSettings = {
            scrollableHeight: '150px',
            scrollable:       true,
            showCheckAll:     true,
            showUncheckAll:   false,
            allowSearchFilter: true,
            idField:          'acIdSecGrpPk',
            textField:        'label'
        };
        this.setCurrentQuery({});

        // Effect to handle loginIdFindFormComponent initialization
        effect(() => {
            const component = this.loginIdFindFormComponent();
            if (component) {
                this.loginIdFindForm.componentSetter(component);
            }
        });
    }

	ngOnInit(): void {
        if (isObjectNullOrEmpty(this.lang())) {
            this.languageReadySubscription = this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.initData();
            });
        } else {
            this.initData();
        }

        this.updateLangSubscription = this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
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
        }).catch((error) => {
            // Set default state to prevent component from being stuck in loading state
            this.setLocalType('SFE_WO');
        });
    }

    setLocalType(qType: TipSfeQueryBuilderModuleType, typeChanged?: boolean): void {
        if ( (qType && this.queryType() !== qType) || typeChanged) {
            this.queryType.set(qType);
            this.setCurrentQuery({});
            this.haveSupervisedDefault = false;
            if ( qType === "SFE_WO" ) {
                this.setCurrentQuery(lodash.cloneDeep(this.defaultQueryWO));
                if (this.defaultQueryWO?.ownerId != this.userData.loginId && this.defaultQueryWO?.supervisedLoginId == "T") {
                    this.haveSupervisedDefault = true;
                }
            } else {
                this.setCurrentQuery(lodash.cloneDeep(this.defaultQueryTI));
                if (this.defaultQueryTI?.ownerId != this.userData.loginId && this.defaultQueryTI?.supervisedLoginId == "T") {
                    this.haveSupervisedDefault = true;
                }
            }

            this.setValues();
            if ( !objectIsEmpty(this.currentQuery()) ) {
                this.prepareUIFields();
                // Note: prepareUIFields() already triggers refreshDataSource internally
            } else {
                this.clearFilters();
            }
        } else {
            this.setValues();
            // Trigger UI refresh when values are set
            this.refreshDataSource.update(v => v + 1);
        }
    }

    setValues(): void {
        if (this.queryType() == "SFE_WO") {
            this.colsrc = this.columnSrcWO;
            this.ops = this.operationsWO; // group name, then array of operations for that group
            this.opsrc = this.operationsSrcWO;
            this.valsrc = this.valueSrcWO;
            this.columns = this.columnSrcWO.columns ?? [];
            this.savedQueries.set(this.savedQueriesWO);
        } else {
            this.colsrc = this.columnSrcTI;
            this.ops = this.operationsTI; // group name, then array of operations for that group
            this.opsrc = this.operationsSrcTI;
            this.valsrc = this.valueSrcTI;
            this.columns = this.columnSrcTI.columns ?? [];
            this.savedQueries.set(this.savedQueriesTI);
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
        let blankElement: TipQaUiElement = this.getBlankElement();

        let column: TipQaUiElement = {
                ...blankElement,
                elementType:        "dropdownOper",
                displayLabelID:     'COLUMN_ELEMENT',
                dropdownselection:  "columns",
                ngChangeEvent:      this.columnChangeEvent.bind(this),
            };
        let operation: TipQaUiElement = {
                ...blankElement,
                elementType:        "dropdownOper",
                displayLabelID:     'OP_ELEMENT',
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

        this.counter = 1;
        this.bindCounter = 0;

        // Collect all elements first, then do a single queryView.set() to avoid
        // O(N²) array spreading and N redundant signal updates inside the forEach loop
        const allElements: TipQaUiElement[] = [];

        if (!objectIsEmpty(this.currentQuery()) && this.currentQuery().conditions) {
            try {
                let currentQueryConditions: QueryConditionType[] = JSON.parse(this.currentQuery().conditions).conditions;
                currentQueryConditions.forEach((item, index) => {
                    this.bindCounter++;
                    let columnField = lodash.cloneDeep(column);
                    columnField.id = this.counter++;
                    columnField.bindValue = "column" + this.bindCounter;
                    columnField.defaultValue = item.columnValue;
                    columnField.dataSource = this.colsrc;
                    columnField.dataSource[columnField.bindValue] = columnField.defaultValue;
                    columnField.ngChangeEvent = this.columnChangeEvent.bind(this);

                    let field: QueryFieldType = this.getColumnById(item.columnValue);
                    let opGroup = "op" + (field ? field.qOpGroupName : "");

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
                    allElements.push(columnField, operationField, criteriaField);
                });
            } catch (e) {
                // Continue with empty queryView if conditions are malformed
            }
        }
        if (!objectIsEmpty(this.currentQuery())) {
            if (this.currentQuery().additionalProperties) {
                try {
                    const parsed = JSON.parse(this.currentQuery().additionalProperties);
                    this.showRouteOperations.set(parsed.showRouteOperations);
                    this.showGroupOp.set(parsed.showGroupOp);
                } catch (e) {
                    this.showRouteOperations.set(null);
                    this.showGroupOp.set(null);
                }
            } else {
                this.showRouteOperations.set(null);
                this.showGroupOp.set(null);
            }
        }
        // Single signal update with all elements at once
        this.queryView.set(allElements);
        this.lookUpUIElementById.set(uiLayoutUtils.createAndLoadLookUpMap([ this.queryView() ]));
        // Trigger UI refresh after UI fields are prepared with data
        this.refreshDataSource.update(v => v + 1);
    }

    getSetup(): Promise<boolean> {
        return firstValueFrom(this.angularDataService.getSFQuerySetup()).then(data => {
            if (data?.message) {
                this.navigate(['error'], { queryParams: { "data": data.message } });
                return false;
            } else {
                this.setupWO = data?.woSetup;
                this.setupTI = data?.tiSetup;
                this.prepareDataForWO(this.setupWO);
                this.prepareDataForTI(this.setupTI);
                // Trigger UI refresh after data source is populated
                this.refreshDataSource.update(v => v + 1);
                return true;
            }
        });
    }

    getQueryFields(fields: QFieldDTO[]): QueryFieldType[] {
         return fields.map(item => {
            return {
                id:             item.id,
                name:           this.getVariMessage(item.displayKey),
                group:          this.lang()[item.groupingKey],
                qOpGroupName:   item.qOpGroupName,
                forceUpper:     item.forceUpper
            }
        });
    }

    getNewQueryOperation(item: QueryOperationDTO): QueryFieldType {
        return {
            id:             parseInt(item.id),
            name:           this.lang()[item.displayKey],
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
                this.navigate(['error'], { queryParams: { "data": data.message } });
            } else {
                if (data.securityGroupList) {
                    this.prepareAllowedSecGrpList(data.securityGroupList);
                }
                this.defaultQueryWO = {};
                this.defaultQueryWOId = null;
                this.defaultQueryTI = {};
                this.defaultQueryTIId = null;
                this.defaultQueryId = null;

                this.savedQueriesWO = [];
                this.savedQueriesTI = [];
                this.haveSupervisedDefault = false;

                // Work Order
                const haveDefaultWO: boolean = this.prepareSavedQueryFieldsForWO(data.woList);

                // Traceable Items
                const haveDefaultTI = this.prepareSavedQueryFieldsForTI(data.tiList);

                this.setLocalType(this.queryType());

                if (eid || eid === 0) {
                    this.setCurrentQuery(this.getSavedQueryById(eid));
                }

                if (!objectIsEmpty(this.currentQuery())) {
                    this.prepareUIFields();
                }

                if (this.initialSetup) {
                    this.initialSetup = false;
                    let status: TipBooleanType[] = [ (haveDefaultWO ? 'T' : 'F'), (haveDefaultTI ? 'T' : 'F') ];
                    this.queryPopReady.emit(status);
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

            const defQuery = this.getDefaultQueryByPrecedence(this.savedQueriesWO);

            if (defQuery) {
                this.defaultQueryWO = defQuery;
                this.defaultQueryWOId = defQuery.id;
                if (this.queryType() === "SFE_WO") {
                    this.setCurrentQuery(lodash.cloneDeep(this.defaultQueryWO));
                    this.defaultQueryId = this.defaultQueryWOId;
                    try {
                        const parsed = JSON.parse(this.currentQuery().additionalProperties);
                        this.showRouteOperations.set(parsed.showRouteOperations);
                        this.showGroupOp.set(parsed.showGroupOp);
                    } catch (e) {
                        this.showRouteOperations.set(null);
                        this.showGroupOp.set(null);
                    }
                    if (this.defaultQueryWO?.ownerId != this.userData.loginId && this.defaultQueryWO?.supervisedLoginId == "T") {
                        this.haveSupervisedDefault = true;
                    }
                }
                haveDefaultWO = true;
            }
        }
        return haveDefaultWO;
    }

    prepareSavedQueryFieldsForTI(tiList: QSavedQueryDTO[]): boolean {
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
                    ownerId:            item.ownerId
                };
                this.savedQueriesTI.push(newq);
            }

            const defQuery = this.getDefaultQueryByPrecedence(this.savedQueriesTI);

            if (defQuery) {
                this.defaultQueryTI = defQuery;
                this.defaultQueryTIId = defQuery.id;
                if (this.queryType() === "SFE_TI") {
                    this.setCurrentQuery(lodash.cloneDeep(this.defaultQueryTI));
                    this.defaultQueryId = this.defaultQueryTIId;
                    if (this.defaultQueryTI?.ownerId != this.userData.loginId && this.defaultQueryTI?.supervisedLoginId == "T") {
                        this.haveSupervisedDefault = true;
                    }
                }
                haveDefaultTI = true;
            }
        }
        return haveDefaultTI;
    }

    onChangeOfSavedQueryDropdown(): void {
        this.clearFilters(true);
        this.setCurrentQuery(this.getSavedQueryById(this.currentQueryId()));
        // saveQueryReadOnly is now a computed signal, auto-updates
        if (!objectIsEmpty(this.currentQuery())) {
            this.prepareUIFields();
        }
    }

    openSaveQueryModal(): void {
        const isValid = this.validateQueryBuilderRequiredFields();
        if (!isValid) {
            return;
        }

        this.setCurrentQuery(this.getSavedQueryById(this.currentQueryId()));
        if (objectIsEmpty(this.currentQuery())) {
            // Initialize new query only if currentQuery is completely empty
            this.setCurrentQuery(this.getNewQuery());
        }
        this.prepareSecGrpAcIdsSelection();
        // saveQueryReadOnly is now a computed signal, auto-updates

        showModal(this.saveQueryModal()?.nativeElement);
    }

    getNewQuery(): QueryRecord {
        return {
            qDefault: "F",
            qType: "SFE_WO",
            savePublic: "F",
            supervisedLoginId: "F",
            name: "",
            ownerId: this.userData?.loginId || '',
            conditions: null,
            securityGroups: [],
            additionalProperties: null,
            id: null
        };
    }

    cancelSaveQuery(): void {
        hideModal(this.saveQueryModal()?.nativeElement);
    }

    openDeleteQueryModal(): void {
        if (this.currentQueryId() || this.currentQueryId() === 0) {
            showModal(this.deleteQueryModal()?.nativeElement);
        }
    }

    saveQuery(): void {

        if (!this.currentQuery()) {
            return;
        }

        let crit: QueryConditionType[] = this.captureConditions();
        let equery: QueryRecord = this.getSavedQueryByName(this.currentQuery().name);

        let q = {
            conditions: crit
        };

        let additionalProperties = {
            showRouteOperations: this.showRouteOperations(),
            showGroupOp: this.showGroupOp()
        };

        let qId = 0;
        if (equery) {
            qId = equery.id;
        }

        // Validate that security groups are selected if this is a public query
        if (this.currentQuery().savePublic == "T" &&
            this.allowedSecurityGroups() && this.allowedSecurityGroups().length > 1 &&
            (!this.selectedSecurityGroups() || this.selectedSecurityGroups().length == 0)) {
            this.tipSharedService.messageDialogBoxService.show("Please select at least one security group.", this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        let params: QuerySaveRequestDTO = {
            id:                qId,
            name:              this.currentQuery().name,
            queryType:         this.queryType(),
            qDefault:          this.currentQuery().qDefault,
            conditions:        JSON.stringify(q),
            savePublic:        this.currentQuery().savePublic,
            supervisedLoginId: this.currentQuery().supervisedLoginId,
            securityGroups:    this.prepareSecGrpsForDbSave(),
            loginIds:          this.prepareLoginIdsForDbSave(),
            additionalProperties: JSON.stringify(additionalProperties)
        };

        this.angularDataService.saveSFUserQuery(params).subscribe({
            next: (data) => {

                this.querySaveComplete = true;
                let savedId = data.id;

                hideModal(this.saveQueryModal()?.nativeElement);

                // Refresh the saved queries list to show the new/updated query
                this.getUserSavedQueries(savedId);

                // Show success message
                this.messageDialogBoxService.show(
                    'Query saved successfully!',
                    this.enums.MESSAGE_DIALOG_BOX.OK
                );
            },
            error: (error) => {
                this.messageDialogBoxService.show(
                    'Failed to save query. Please check the data and try again.',
                    this.enums.MESSAGE_DIALOG_BOX.OK
                );
            }
        });
    }


    getSavedQueryByName(name: string): QueryRecord | undefined {
        let savedQ = this.savedQueries().find( (q) => {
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
        this.setLocalType(this.queryType(), true);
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
        const elementMap = this.lookUpUIElementById();
        let columnElement: TipQaUiElement = elementMap.get(id);
        if (!columnElement) {
            return;
        }
        let oid = columnElement.dataSource[columnElement.bindValue];
        let field: QueryFieldType = this.getColumnById(parseInt(oid));
        let ogName = field ? field.qOpGroupName : "";

        const operationElement = elementMap.get(id + 1);
        const valField = elementMap.get(id + 2);

        // Reset the underlying model values for the dependent Qualifier (operation) and
        // Criteria fields so no stale selection is retained when the Query Element changes.
        if (operationElement?.dataSource) {
            operationElement.dataSource[operationElement.bindValue] = 0;
        }
        if (valField?.dataSource) {
            valField.dataSource[valField.bindValue] = "";
            if (valField.bindValue2) {
                valField.dataSource[valField.bindValue2] = "";
            }
        }

        // Swap the dependent element objects for fresh references so the OnPush
        // <tip-qa-ui-drop-down> child re-renders. Its [ngModel] is only re-evaluated when an
        // @Input reference changes; when the new Query Element shares the same operation group
        // as the previous one, neither [element] nor [dropDownSelection] change by reference, so
        // the Qualifier dropdown would keep displaying the stale selection even though its model
        // value was reset to 0 -> false "Please enter all required fields." validation error.
        const swaps: Array<[TipQaUiElement, TipQaUiElement]> = [];
        if (operationElement) {
            swaps.push([operationElement, { ...operationElement, dropdownselection: "op" + ogName }]);
        }
        if (valField) {
            swaps.push([valField, { ...valField, elementType: "QBinput", defaultValue: "" }]);
        }
        this.replaceQueryViewElements(swaps);

        // Trigger UI refresh after column change updates operation dropdown
        this.refreshDataSource.update(v => v + 1);
    }

    // Replace specific element objects in the queryView with new references and rebuild the
    // lookup map. Mutating element properties in place does not change the signal input
    // reference, so OnPush child components bound to them (e.g. the Qualifier/Criteria
    // dropdowns) would not re-render. Swapping the identity forces those views to refresh and
    // reflect the reset model values, keeping the UI and the underlying state in sync.
    private replaceQueryViewElements(swaps: Array<[TipQaUiElement, TipQaUiElement]>): void {
        if (!swaps.length) {
            return;
        }
        const newView = this.queryView().map(el => {
            const swap = swaps.find(([from]) => from === el);
            return swap ? swap[1] : el;
        });
        this.queryView.set(newView);
        this.lookUpUIElementById.set(uiLayoutUtils.createAndLoadLookUpMap([ newView ]));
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
        const elementMap = this.lookUpUIElementById();
        let column = elementMap.get(id-1);
        let menu = elementMap.get(id);
        let oid = menu.dataSource[menu.bindValue];
        if (oid) {
            let op = this.getOpById(parseInt(oid));
            let element = elementMap.get(id + 1);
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
        // Trigger UI refresh after operation change updates criteria field
        this.refreshDataSource.update(v => v + 1);
    }

    addCondition(): void {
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

        this.queryView.update(v => [...v, columnField, operationField, criteriaField]);
        this.lookUpUIElementById.set(uiLayoutUtils.createAndLoadLookUpMap([ this.queryView() ]));
        // Trigger UI refresh after adding new condition
        this.refreshDataSource.update(v => v + 1);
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
            this.queryView.update(v => v.filter(queryElement => !probableElement.includes(queryElement.bindValue as string)));
            this.lookUpUIElementById.set(uiLayoutUtils.createAndLoadLookUpMap([ this.queryView() ]));
        }
    }

    deleteConditionEvent(element: TipQaUiElement): void {
        this.deleteCondition(element.id as number);
    }

    deleteCondition(id: number): void {
        const currentView = this.queryView();
        let index = -1;
        for (let i=0; i<currentView.length; i++) {
            if (currentView[i].id == id) {
                index = i;
                break;
            }
        }

        if (index !== -1) {
            for (let j = Math.max(0, index - 2); j <= index && j < currentView.length; j++) {
                if (currentView[j] && currentView[j].dataSource && currentView[j].bindValue) {
                    delete currentView[j].dataSource[currentView[j].bindValue];
                }
            }
            const newView = [...currentView];
            newView.splice(index - 2, 3);
            this.queryView.set(newView);
            // Trigger UI refresh after deleting condition
            this.refreshDataSource.update(v => v + 1);
        }
    }

    clearFilters(queryOptionChanged = false): void {
        try {
            // Clean up all dataSource keys in one pass instead of calling deleteCondition
            // N times (which was O(N²) with N×3 signal updates per deletion)
            for (const element of this.queryView()) {
                if (element.dataSource && element.bindValue) {
                    delete element.dataSource[element.bindValue as string];
                }
                if (element.dataSource && element.bindValue2) {
                    delete element.dataSource[element.bindValue2 as string];
                }
            }
            // Single signal update instead of N × 3 updates
            this.queryView.set([]);
            this.lookUpUIElementById.set(new Map());
        } catch (e) {
            // do nothing. this catch block is added so that the app doesnt break.
        }
        this.counter = 1;
        this.addCondition();
        // Note: addCondition() already triggers refreshDataSource internally
        if (!queryOptionChanged) {
            this.setCurrentQuery({});
        }
    }

    setCurrentQuery(currentQuery: QueryRecord) {
        currentQuery ??= {};
        this.currentQuery.set(currentQuery);
        this.currentQueryId.set(currentQuery.id);
        // saveQueryReadOnly is now a computed signal, auto-updates
    }

    applyQuery(): void {
        if (this.validateQueryBuilderRequiredFields()) {
            this.runQuery();
        }
    }

    runQuery(): void {
        const checkboxElement = document.getElementById('sfe-query-builder2') as HTMLInputElement;
        if (checkboxElement && checkboxElement.checked && !this.showRouteOperations()) {
            this.showRouteOperations.set('T');
        }

        let crit: QueryConditionType[] = this.captureConditions();
        let q = {
            conditions: crit
        };
        let params = {
            queryType:      this.queryType(),
            showGroupOp:    this.showGroupOp(),
            rStatus:        this.isStatusActive(),
            conditions:     JSON.stringify(q),
            showRouteOperations: this.showRouteOperations() == 'T',
        };
        this.loadData(params);
    }

    loadData(params: SfeQueryEvent): void {
        this.query.emit(params);
    }

    getIntFromStringOrNumType(value: string | number): number {
        return typeof value == 'string' ? parseInt(value as string) : value as number;
    }

    captureConditions(): QueryConditionType[] {
        let conditions: QueryConditionType[] = [];
        let delim = "[" + this.angularDataService.getListDelimiters() + "]";
        let sreg = new RegExp(delim);

        let tempCondition: QueryConditionType = {
            operationValue: 0,
            columnValue:    0,
            criteriaValue:  [],
        };
        this.queryView().forEach( (element, index) => {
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
                                        let temp = str.split(sreg);
                                        temp.forEach( (s: string) => {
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

        return conditions;
    }

    validateQueryBuilderRequiredFields(): boolean {
        let isValid = true;
        let dateRegExp = new RegExp('^[01]\\d/[0123]\\d/\\d\\d\\d\\d$');
        try {
            let queryConditions: QueryConditionType[] = this.captureConditions() as QueryConditionType[];
            let columnValue: number;
            let operationValue: number;
            let criteriaValue: string | any[];
            validate:
            for (let i = 0; i < queryConditions.length; i++) {
                columnValue = queryConditions[i].columnValue;
                operationValue = queryConditions[i].operationValue as number;
                criteriaValue = queryConditions[i].criteriaValue;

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
            isValid = false;
        }

        if (!isValid) {
            try {
                this.drawRedBorders();
            } catch (e) {
                // do nothing. this catch block is added so that the app doesnt break.
            }
            this.showMessageBox("ENTER_REQUIRED_FIELDS", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        return isValid;
    }

    drawRedBorders(): void {
        this.queryView().forEach((element) => {
            if (element.isRequired && !element.dataSource[element.bindValue]) {
                element.drawRedBorder = true;
            }
        });
    }

    runDefault(doRun: TipBooleanType): void {
        if (doRun === 'T') {
            this.clearFilters();
            if (this.queryType() === 'SFE_WO' && !objectIsEmpty(this.defaultQueryWO)) {
                this.setCurrentQuery(lodash.cloneDeep(this.defaultQueryWO));
                this.runAndPrepare(this.currentQuery());
            } else if (this.queryType() === 'SFE_TI' && !objectIsEmpty(this.defaultQueryTI)) {
                this.setCurrentQuery(lodash.cloneDeep(this.defaultQueryTI));
                this.runAndPrepare(this.currentQuery());
            }
        }
    }

    runAndPrepare(currentQuery: QueryRecord): void {
        this.prepareUIFields();
        this.runQuery();
    }

    prepareAllowedSecGrpList(securityGroupList: LoginIdSecurityGroupDTO[]): void {
        this.allowedSecurityGroups.set(securityGroupList.map((row: SfeQueryBuilderSecurityGroupType) => {
            row.label = row.securityDesc;
            return row;
        }));
    }

    prepareSecGrpAcIdsSelection(): void {
        this.selectedSecurityGroups.set([]);
        if (this.allowedSecurityGroups() && this.allowedSecurityGroups().length > 0) {
            if (this.allowedSecurityGroups().length == 1) {
                this.isSingleSecGrp.set(true);
                this.selectedSecurityGroups.set([this.allowedSecurityGroups()[0]]);
            } else {
                this.isSingleSecGrp.set(false);
                this.selectedSecurityGroups.set(this.allowedSecurityGroups().filter((row) => {
                    return this.currentQuery()?.securityGroups?.some((elem) => elem.acSecurityGroupPk == row.acIdSecGrpPk);
                }));
            }
        }
        this.loginIdOptions.set(lodash.cloneDeep(this.currentQuery().loginIds) ?? []);
    }

    openLoginIdFindForm(): void {
        this.loginIdFindForm.loadComponent().then(component => {
            // only show Login IDs supervised by current user
            const supervisorParams = {
                supervisor: this.userData?.loginId || '',
                includeInternalContact: false
            };
            component.showFindForm(supervisorParams, true);
        });
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent): void {
        if (!rows || !Array.isArray(rows) || rows.length === 0) {
            return;
        }

        this.addLoginIds(rows);
    }

    addLoginIds(loginIds: LoginIdFindFormEvent): void {
        // Insert selected Login IDs with Login ID, First Name, Last Name

        loginIds.forEach((newId) => {
            if (!newId?.loginId) {
                return;
            }

            // Create unique list with no duplicates
            let existingIndex = this.loginIdOptions().findIndex(id => id.loginid === newId.loginId);
            if (existingIndex === -1) {
                const newEntry = {
                    loginid:   newId.loginId,
                    firstName: newId.firstName || '',
                    lastName:  newId.lastName || ''
                };
                this.loginIdOptions.update(v => [...v, newEntry]);
            }
        });

        // Update currentQuery with the login IDs for saving
        if (this.currentQuery()) {
            this.currentQuery.update(v => ({...v, loginIds: [...this.loginIdOptions()]}));
        }
    }

    removeLoginIds(): void {
        if (!this.selectedLoginIds() || this.selectedLoginIds().length === 0) {
            return;
        }

        this.messageDialogBoxService.show("DELETE_REC_YES_NO", this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then((response: string) => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.loginIdOptions.set(this.loginIdOptions()?.filter(option =>
                        !this.selectedLoginIds()?.includes(option.loginid)) || []);

                    // Clear selection after deletion
                    this.selectedLoginIds.set([]);

                    // Update currentQuery
                    if (this.currentQuery()) {
                        this.currentQuery.update(v => ({...v, loginIds: [...this.loginIdOptions()]}));
                    }
                }
            });
    }

    savePublicChanged(): void {
        if (!this.currentQuery()) {
            return;
        }

        if (this.currentQuery().savePublic == "T") {
            this.currentQuery.update(v => ({...v, supervisedLoginId: "F"}));
            this.loginIdOptions.set([]);
            this.selectedLoginIds.set([]);

            // When switching to public and user has multiple security groups
            // Initialize with all security groups selected
            if (this.allowedSecurityGroups() && this.allowedSecurityGroups().length > 1 &&
                (!this.selectedSecurityGroups() || this.selectedSecurityGroups().length === 0)) {
                this.selectedSecurityGroups.set(lodash.cloneDeep(this.allowedSecurityGroups()));
            }
        } else if (this.currentQuery().savePublic == "F") {
            if (this.allowedSecurityGroups() && this.allowedSecurityGroups().length > 1) {
                this.selectedSecurityGroups.set([]);
            }
        }
    }

    supervisedLoginIdChanged(): void {
        if (!this.currentQuery()) {
            return;
        }
        if (this.haveSupervisedDefault) {
            this.currentQuery.update(v => ({...v, qDefault: "F"}));
        }

        if (this.currentQuery().supervisedLoginId === "T") {
            this.currentQuery.update(v => ({...v, savePublic: "F"}));
            this.selectedSecurityGroups.set([]);

        } else if (this.currentQuery().supervisedLoginId === "F") {
            // Clear login options
            this.loginIdOptions.set([]);
            this.selectedLoginIds.set([]);
        }
    }

    prepareLoginIdsForDbSave(): string[] {
        if (this.loginIdOptions()) {
            return this.loginIdOptions().map(id => id.loginid);
        }
        return [];
    }

    prepareSecGrpsForDbSave(): number[] {
        if (this.selectedSecurityGroups()) {
            return this.selectedSecurityGroups().map(secGrp => secGrp.acIdSecGrpPk);
        }
        return [];
    }

    // Helper methods for template signal updates
    updateQueryName(name: string): void {
        this.currentQuery.update(v => ({...v, name}));
    }

    updateQueryDefault(qDefault: TipBooleanType): void {
        this.currentQuery.update(v => ({...v, qDefault}));
    }

    updateQuerySavePublic(savePublic: TipBooleanType): void {
        this.currentQuery.update(v => ({...v, savePublic}));
    }

    updateQuerySupervisedLoginId(supervisedLoginId: TipBooleanType): void {
        this.currentQuery.update(v => ({...v, supervisedLoginId}));
    }

    nameChanged(): void {
        if (!this.currentQuery()) return;

        let name = this.currentQuery().name;
        let existing = this.getSavedQueryByName(name);
        if (!existing) {
            // If it's a new query name, reset all fields other than the new name
            let newQuery = lodash.cloneDeep(this.currentQuery());
            newQuery.name = name;
            newQuery.id = 0;
            this.setCurrentQuery(newQuery);
        } else {
            this.setCurrentQuery(existing);
        }

        this.prepareSecGrpAcIdsSelection();
        // saveQueryReadOnly is now a computed signal, auto-updates
    }

    criteriaChangeEvent(event: KeyboardEvent, element: TipQaUiElement): void {
        this.onCriteriaChange(event,element.id as number);
    }

    onCriteriaChange(event: KeyboardEvent, id: number): void {
        const elementMap = this.lookUpUIElementById();
        let column = elementMap.get(id - 2);
        let operation = elementMap.get(id - 1);
        let criteriaField = elementMap.get(id);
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
        if (!this.currentQuery()) {
            return;
        }

        let selectQuery: QueryRecord | undefined = this.getSavedQueryById(this.currentQuery().id);
        if (!selectQuery) {
            return;
        }
        let params: QueryDeleteRequestDTO = {
            id:        this.currentQuery().id,
            queryType: this.queryType()
        };

        this.angularDataService.deleteUserQuery(params).subscribe({
            next: (data) => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.setCurrentQuery({});
                    this.getUserSavedQueries();
                }
            },
            error: (error) => {
                this.messageDialogBoxService.show(
                    'Failed to delete query. Please try again.',
                    this.enums.MESSAGE_DIALOG_BOX.OK
                );
            }
        });
    }

    // Users can edit a public query if all security groups associated with the query has "Manage Public Grid/Query Settings" checked
    // NOT a computed signal because it's not used in template (only used internally)
    private canEditPublicGrid(): boolean {
        const query = this.currentQuery();
        const allowed = this.allowedSecurityGroups();
        return query.securityGroups?.every(grp1 =>
            allowed?.some(grp2 =>
                grp1.acSecurityGroupPk == grp2.acIdSecGrpPk &&
                grp2.allowMaintainPublicGrids == "T"
            )
        );
    }

    // Get default query by the following precedence: Supervised > Personal > Public
    getDefaultQueryByPrecedence(savedQueries: QueryRecord[]): QueryRecord {
        // Supervised default (user is supervised)
        let defQuery = savedQueries.find(qry => qry.qDefault == "T" &&
            qry.supervisedLoginId == "T" &&
            qry.loginIds?.some(id => id.loginid == this.userData?.loginId));

        if (!defQuery) {
            // Personal default (owned by user)
            defQuery = savedQueries.find(qry => qry.qDefault == "T" && qry.ownerId == this.userData?.loginId);

            if (!defQuery) {
                // Security Group public default
                defQuery = savedQueries.find(qry => qry.qDefault == "T" &&
                    qry.savePublic == "T");
            }
        }

        return defQuery;
    }
}
