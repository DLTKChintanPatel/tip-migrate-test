import { Component, Input, OnInit, Output, EventEmitter, AfterViewInit, ViewChild, ElementRef, SimpleChanges, OnChanges} from '@angular/core';
import {UIRouter} from '@uirouter/angular';
import DataService from '../../../common/dataservice/dataService';
import { TipBooleanType } from '../../../types/tipBasicTypes';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { ColumnSrcType, QueryBuilderElement, QueryBuilderQueryType, QueryBuilderRowType, QueryBuilderSecurityGroupType, QueryConditionType, QueryDetailsType, QueryParamsType, QueryRecord, QuerySourceType, QueryOperationType, RelationSrcType, QueryFieldType, ValueSourceType, OperationSourceType } from './query-builder.types';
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
import { QuerySaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/querySaveRequestDTO.model';
import { QFieldDTO } from 'src/sm_client/app/common/dataservice/dto/qFieldDTO.model';
import { QueryOperationDTO } from 'src/sm_client/app/common/dataservice/dto/queryOperationDTO.model';
import { QueryUserSavedResponseDTO } from 'src/sm_client/app/common/dataservice/dto/queryUserSavedResponseDTO.model';
import { QuerySetupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/querySetupRequestDTO.model';
import { QSavedQueryDTO } from 'src/sm_client/app/common/dataservice/dto/qSavedQueryDTO.model';
import { QueryUserSavedRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryUserSavedRequestDTO.model';
import { QueryDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryDeleteRequestDTO.model';
import { BinLocationFindFormComponent } from "../../common/findFormAngular/binLocationFindForm/binLocationFindForm.component";
import { CaCodeFindFormComponent } from "../../common/findFormAngular/caCodeFindForm/caCodeFindForm.component";
import { CategoryCodeFindFormComponent } from "../../common/findFormAngular/categoryCodeFindForm/categoryCodeFindForm.component";
import { CauseCodeFindFormComponent } from "../../common/findFormAngular/causeCodeFindForm/causeCodeFindForm.component";
import { DefectCodeFindFormComponent } from "../../common/findFormAngular/defectCodeFindForm/defectCodeFindForm.component";
import { DefectLocationFindFormComponent } from "../../common/findFormAngular/defectLocationFindForm/defectLocationFindForm.component";
import { DispositionCodeFindFormComponent } from "../../common/findFormAngular/dispositionCodeFindForm/dispositionCodeFindForm.component";
import { FactoryFindFormComponent } from "../../common/findFormAngular/factoryFindForm/factoryFindForm.component";
import { LoginIdFindFormComponent } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { LocationFindFormComponent } from "../../common/findFormAngular/locationFindForm/locationFindForm.component";
import { PartNumberFindFormComponent } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { PersonnelIdFindFormComponent } from "../../common/findFormAngular/personnelIdFindForm/personnelIdFindForm.component";
import { PoNumberFindFormComponent } from "../../common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import { ProcedureCodeFindFormComponent } from "../../common/findFormAngular/procedureCodeFindForm/procedureCodeFindForm.component";
import { ProductGroupFindFormComponent } from "../../common/findFormAngular/productGroupFindForm/productGroupFindForm.component";
import { ProgramFindFormComponent } from "../../common/findFormAngular/programFindForm/programFindForm.component";
import { ProjectFindFormComponent } from "../../common/findFormAngular/projectFindForm/projectFindForm.component";
import { SkillLevelFindFormComponent } from "../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component";
import { SupplierFindFormComponent } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { WorkCenterFindFormComponent } from "../../common/findFormAngular/workCenterFindForm/workCenterFindForm.component";
import { WorkOrderFindFormComponent } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { DmCategoryFindFormComponent } from "../../common/findFormAngular/dmCategoryFindForm/dmCategoryFindForm.component";
import { KeywordFindFormComponent } from "../../common/findFormAngular/keywordFindForm/keywordFindForm.component";
import { ProductSubGroupFindFormComponent } from "../../common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component";
import { PartGroupFindFormComponent } from "../../common/findFormAngular/partGroupFindForm/partGroupFindForm.component";
import { AssetNumberFindFormComponent } from "../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component";
import { AssetCategoryFindFormComponent } from "../../common/findFormAngular/assetCategoryFindForm/assetCategoryFindForm.component";
import { OperationFindFormComponent } from "../../common/findFormAngular/operationFindForm/operationFindForm.component";
import { WorkShiftFindFormComponent } from "../../common/findFormAngular/workShiftFindForm/workShiftFindForm.component";
import { ContractFindFormComponent } from "../../common/findFormAngular/contractFindForm/contractFindForm.component";
import { BinLocationDTO } from 'src/sm_client/app/common/dataservice/domain/binLocationDTO.model';

@Component({
  selector: 'tip-query-builder',
  templateUrl: './query-builder.html'
})

export class QueryBuilderComponent extends BaseComponentController implements OnInit, AfterViewInit, OnChanges {
    @Input() lang: Map<string, string>;
    @Input() qbContext: QueryBuilderElement = {};
    @Input() quickFindQuery: QueryBuilderQueryType;

    @Output() clearQuery = new EventEmitter();
    @Output() query = new EventEmitter<QueryParamsType>();
    @Output() barCodeHandle = new EventEmitter();

	@ViewChild('deleteQueryModal', { static: false }) deleteQueryModal: ElementRef;
	@ViewChild('quickFindTab', { static: false }) quickFindTabElement: ElementRef;
	@ViewChild('queryBuilderTab', { static: false }) queryBuilderTabElement: ElementRef;
	@ViewChild('quickFindTabMenuItem', { static: false }) quickFindTabMenuElement: ElementRef;
	@ViewChild('queryBuilderTabMenuItem', { static: false }) queryBuilderTabMenuElement: ElementRef;


    //Find form component view child - start
    @ViewChild(BinLocationFindFormComponent) binLocationFindFormComponent: BinLocationFindFormComponent; 
    @ViewChild(CaCodeFindFormComponent) caCodeFindFormComponent: CaCodeFindFormComponent; 
    @ViewChild(CategoryCodeFindFormComponent) categoryCodeFindFormComponent: CategoryCodeFindFormComponent; 
    @ViewChild(CauseCodeFindFormComponent) causeCodeFindFormComponent: CauseCodeFindFormComponent; 
    @ViewChild(ContractFindFormComponent) contractFindFormComponent: ContractFindFormComponent; 
    @ViewChild(DefectCodeFindFormComponent) defectCodeFindFormComponent: DefectCodeFindFormComponent; 
    @ViewChild(DefectLocationFindFormComponent) defectLocationFindFormComponent: DefectLocationFindFormComponent; 
    @ViewChild(DispositionCodeFindFormComponent) dispositionCodeFindFormComponent: DispositionCodeFindFormComponent; 
    @ViewChild(FactoryFindFormComponent) factoryFindFormComponent: FactoryFindFormComponent; 
    @ViewChild(LocationFindFormComponent) locationFindFormComponent: LocationFindFormComponent; 
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent; 
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent; 
    @ViewChild(PersonnelIdFindFormComponent) personnelIdFindFormComponent: PersonnelIdFindFormComponent; 
    @ViewChild(PoNumberFindFormComponent) poNumberFindFormComponent: PoNumberFindFormComponent; 
    @ViewChild(ProcedureCodeFindFormComponent) procedureCodeFindFormComponent: ProcedureCodeFindFormComponent; 
    @ViewChild(ProductGroupFindFormComponent) productGroupFindFormComponent: ProductGroupFindFormComponent; 
    @ViewChild(ProgramFindFormComponent) programFindFormComponent: ProgramFindFormComponent; 
    @ViewChild(ProjectFindFormComponent) projectFindFormComponent: ProjectFindFormComponent; 
    @ViewChild(SkillLevelFindFormComponent) skillLevelFindFormComponent: SkillLevelFindFormComponent; 
    @ViewChild(SupplierFindFormComponent) supplierFindFormComponent: SupplierFindFormComponent; 
    @ViewChild(WorkCenterFindFormComponent) workCenterFindFormComponent: WorkCenterFindFormComponent; 
    @ViewChild(WorkOrderFindFormComponent) workOrderFindFormComponent: WorkOrderFindFormComponent; 
    @ViewChild(DmCategoryFindFormComponent) dmCategoryFindFormComponent: DmCategoryFindFormComponent; 
    @ViewChild(KeywordFindFormComponent) keywordFindFormComponent: KeywordFindFormComponent; 
    @ViewChild(ProductSubGroupFindFormComponent) productSubGroupFindFormComponent: ProductSubGroupFindFormComponent; 
    @ViewChild(PartGroupFindFormComponent) partGroupFindFormComponent: PartGroupFindFormComponent; 
    @ViewChild(AssetNumberFindFormComponent) assetNumberFindFormComponent: AssetNumberFindFormComponent; 
    @ViewChild(AssetCategoryFindFormComponent) assetCategoryFindFormComponent: AssetCategoryFindFormComponent; 
    @ViewChild(OperationFindFormComponent) pperationFindFormComponent: OperationFindFormComponent; 
    @ViewChild(WorkShiftFindFormComponent) workShiftFindFormComponent: WorkShiftFindFormComponent; 
    //Find form component view child - end

    dataService: DataService;
    messageDialogBoxService: MessageDialogBoxService;
    defaultQueryId: number = null;
    isDefault: TipBooleanType = 'F';
    ogDefaults: Map<string, string> = new Map<string, string>(); 
    columnSrc: ColumnSrcType = {};
    columns: QueryFieldType[] = [];
    quickFields: QueryFieldType[] = [];
    operations: Map<string, QueryOperationType[]> = new Map<string, QueryOperationType[]>(); 
    operationSrc: OperationSourceType = {}; 
    valueSrc: ValueSourceType = {};
    selectList: QueryChoiceDTO[];
    origSrc: ValueSourceType = {};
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
    findFormModuleType: string;
	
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
    }

	ngOnInit(): void {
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

        this.dropdownSettings = {
            "idField": "item_id",
            "textField": "item_text",
            "defaultOpen": false,
            "singleSelection": false,
            "enableCheckAll": false,
            "allowSearchFilter": false,
            "limitSelection": -1
        };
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
        this.relationSrc.relations.push({"id": "OR", "name": this.vari[0].ANY_MET}, {"id": "AND", "name": this.vari[0].ALL_MET});
    }

    getSpace(row: QueryBuilderRowType): string {
        return "{'margin-left':'" + (row.level * 20) + "px'}";
    }

    assignDefaultValues(): void {
        this.selectedSecurityGroups = [];
        this.newQuery.savePublic = "F";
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
            "qDefault": 'F',
            "details":   {}
        };
        this.addGroup();
        this.showList = false;
        this.assignDefaultValues();
    }

    clearSelectedGroups(): void {
        if (this.newQuery.savePublic == "F") {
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

        let crit: QueryDetailsType = {
            "relation":   "AND",
            "conditions": []
        };
        
        let condition: QueryConditionType = {};
        
        let element: TipQaUiElement = this.lookUpUIElementById.get(-3);
        condition.columnValue = element.dataSource[element.bindValue];

        element = this.lookUpUIElementById.get(-2);
        condition.operationValue = element.dataSource[element.bindValue];

        let op: QueryOperationType = this.getOpById(condition.operationValue as string);
        if (op && op.valueAllowed == "T") {
            element = this.lookUpUIElementById.get(-1);
            condition.criteriaValue = this.captureValue(element, op);
            if (!this.validateCriteriaValueBasedOnValidationType(op.valueType, condition.criteriaValue, op.name)) {
				this.showWarningMessage("QUERY_CRIT_REQUIRED");
                return;
            }
        }

        crit.conditions.push(condition);

        let query: QueryRecord = {};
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
            // clear type/stockroom fields or reset to initial choice
            let shouldClear: boolean = this.userData.consolidatedSecurityGroup.allowCombAccessToTooltypes == 'T';
            this.qbContext.addCol["gtTypeStockroom"].gtType = shouldClear ? "" : this.userData.gtData.gtype;
            this.qbContext.addCol["gtTypeStockroom"].stockroom = shouldClear ? "" : this.userData.gtData.stockRoom;
        }
        if (this.qbContext && this.qbContext.addCol && this.qbContext.addCol["active"]) {
            this.qbContext.addCol["active"].val = true;
        }
        if (this.clearQuery) {
            $log.info("clear called");
            //emiting clearQuery event so that domain property qfQuery and other necessary properties can be cleared.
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
            let rowIndex: number = this.rows.findIndex( (item) => {
                return item.id === row.id;
            });
            // add group
            rowIndex++;
            this.rowCounter++;
            let newRow: QueryBuilderRowType = this.buildGroupRow("AND", row.level + 1);
            this.rows.splice(rowIndex, 0, newRow);
            // add empty criteria to new group
            rowIndex++;
            this.newCriteriaRow(newRow.level, rowIndex);
        } else {
            this.initializeEmptyQuery();
        }
    }

    initializeEmptyQuery(): void {
        // first group for empty query
        this.initQueryView(1);
        let newRow: QueryBuilderRowType = this.buildGroupRow("AND", 0);
        this.rows.push(newRow);
        this.newCriteriaRow(newRow.level, 1);
        let ignoreProperties: string[] = [ "column-1", "columns", "quickFields" ];

        //Clear criteria from query builder
        Object.keys(this.columnSrc).forEach((key) => ignoreProperties.includes(key) || delete this.columnSrc[key]);

        //Clear the operation value from query builder
        Object.keys(this.operationSrc).forEach((key) => !key.startsWith("operation") || delete this.operationSrc[key]);

        //Clear the criteria value from query builder
        Object.keys(this.valueSrc).forEach((key) => key.startsWith("op") || delete this.valueSrc[key]);
    }

    addCriteria(row: QueryBuilderRowType): void {
        $log.info("addCriteria: ", row);

        let rowIndex: number = this.rows.findIndex((item) => {
            return item.id === row.id;
        });
        rowIndex++;
        this.newCriteriaRow(row.level, rowIndex);
    }

    removeCriteria(row: QueryBuilderRowType): void {
        $log.info("removeCriteria: ", row);

        let rowIndex: number = this.rows.findIndex((item) => {
            return item.id === row.id;
        });

        let level: number = row.level;
        this.rows.splice(rowIndex, 1);
        let id: number|string = row.elements[2].id;
        this.deleteCondition(id);

        this.checkAndRemoveIfLastInGroup(rowIndex, level);
    }

    checkAndRemoveIfLastInGroup(rowIndex: number, level: number): void {
        if (level > 0) {
            if (this.rows.length == rowIndex) {
                //it was last row in query
                this.checkPreviousRowAndDeleteIfGroup(rowIndex);
            } else {
                if ( this.rows[rowIndex].type == "group") {
                    this.checkPreviousRowAndDeleteIfGroup(rowIndex);
                } else {
                    // row at same level?
                    if ( this.rows[rowIndex].level != level ) {
                        this.checkPreviousRowAndDeleteIfGroup(rowIndex);
                    }
                }
            }
        }
    }

    checkPreviousRowAndDeleteIfGroup(rowIndex: number): void {
        rowIndex--;
        if ( this.rows[rowIndex].type == "group") {
            //it was the last criteria in the group, remove the group
            this.deleteSingleElement(this.rows[rowIndex].elements[0].id);
            this.rows.splice(rowIndex, 1);
        }
    }

    setDefaultQuery(query: QueryRecord): void {
        $log.info("setDefaultQuery ", query);
        this.saveQueryData(query);

        if (query.qDefault == 'T') {
            this.clearPreviousDefaultQueries(query.id);
        }
    }

    clearPreviousDefaultQueries(id: number) {
        for (let item of this.savedQueries) {
            if (item.id != id && item.qDefault == 'T') {
                item.qDefault = 'F';
            }
        }
    }

    showLineClick(): void {
        if ( this.qbContext.addCol["showTrace"] && !this.qbContext.addCol["showLine"].val ) {
            this.qbContext.addCol["showTrace"].val = false;
        }
    }

    updateShowActive(): void {
        let modulesWithActiveStatus: string[] = ["AM", "SM"];
        this.showActive = modulesWithActiveStatus.includes(this.qbContext.queryType);
    }

    setQuickFindQuery(): void {
        this.quickFindDetails = this.quickFindQuery ? JSON.parse(this.quickFindQuery.conditions) : null;    
        if (this.quickFindDetails && this.quickFindDetails.conditions && this.quickFindDetails.conditions.length > 0) {
            this.columnSrc["column-1"] = (this.quickFindDetails.conditions[0] as QueryConditionType).columnValue;
        } else {
            this.columnSrc["column-1"] = this.firstQuick;
        }
        $log.info("qfDetails: ", this.quickFindDetails);
    }

    filterSetupFields(list: QFieldDTO[]): QFieldDTO[] {
        return list.filter(item => {
            return this.userData.businessUnitObj.allowSearchComments == 'T' || (item.displayKey != 'CA_MEMO' && item.displayKey != 'NC_MEMO');
        });
    }

    prepareFields(list: QFieldDTO[]): QFieldDTO[] {
        return list.map(item => {
            let newCriteria: QueryFieldType = {
                "id":           item.id,
                "name":         this.getVariMessage(item.displayKey),
                "group":        this.getVariMessage(item.groupingKey),
                "qOpGroupName": item.qOpGroupName,
                "modalName":    item.modalName,
                "mruName":      item.mruName,
                "forceUpper":   item.forceUpper
            };
            return newCriteria;
        });
    }

    processQuerySetupFields(): void {
        this.setup.fields = this.filterSetupFields(this.setup.fields);
        this.columns = this.prepareFields(this.setup.fields);
        this.setup.fields.forEach(item => {
            if ( "SUPPLIER_NUMBER" == item.displayKey || "SUPPLIER" == item.displayKey ) {
                this.supplierField = item.id;
            }
        });

        this.setup.quickFields = this.filterSetupFields(this.setup.quickFields);
        this.quickFields = this.prepareFields(this.setup.quickFields);
        this.columnSrc.quickFields = this.quickFields;
        this.firstQuick = this.setup.quickFields[0].id;
    }

    prepareChoices(item: QueryOperationDTO): void {
        let myOptName: string = "op" + item.id;
        let choices: QueryChoiceDTO[] = item.choices.map(choice => {
            return {
                "id": choice.id,
                "name": choice.name && choice.name.length > 0 ? this.getVariMessage(choice.name) : choice.id,
                "val2": choice.val2 && choice.val2.length > 0 ? choice.val2 : null
            };
        });
        this.valueSrc[myOptName] = choices;

    }

    checkDefaultOperation(item: QueryOperationDTO): boolean {
        return (item.qOpGroupName.startsWith("text") && item.displayKey == "TEXT_WHICH_CONTAINS") 
            || (item.qOpGroupName.startsWith("date") && item.displayKey == "WHICH_IS_NOT_BLANK")
            || (item.qOpGroupName.startsWith("num") && item.displayKey == "EQUALS")
            || (item.qOpGroupName.startsWith("mrp") && item.displayKey == "EQUALS")
            || (item.displayKey == "TEXT_CONTAINED_IN_LIST");
    }

    processOperations(): void {
        this.setup.operations.forEach((item) => {
            let newOperation: QueryOperationType = {
                "id":           item.id,
                "name":         this.getVariMessage(item.displayKey),
                "qOpGroupName": item.qOpGroupName,
                "valueAllowed": item.valueAllowed,
                "valueType":    item.valueType
            };

            if (this.operations.get(item.qOpGroupName)) {
                this.operations.get(item.qOpGroupName).push(newOperation);
            } else {
                this.operations.set(item.qOpGroupName, [newOperation]);
            }

            // push selection choices into valueSrc
            if (item.choices) {
                this.prepareChoices(item);
            }

            if (this.checkDefaultOperation(item)) {
                this.ogDefaults.set(item.qOpGroupName, item.id);
            }
        });

        //push the maps into operationSrc
        this.operations.forEach((val, key) => {
            let name: string = "op" + key;
            this.operationSrc[name] = val;
            // if only a single operation, default it
            if ( val.length == 1 ) {
                this.ogDefaults.set(key, val[0].id);
            }
        });
    }

    getSetup(): void {
        $log.info("getSetup: " + this.qbContext.queryType);

        let params: QuerySetupRequestDTO = { "queryType": this.qbContext.queryType };
        this.updateShowActive();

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
                this.processQuerySetupFields();
                this.setQuickFindQuery();
                this.processOperations();

                this.getSavedQueries().then((data) => {
                    if (data) {
                        if ( this.qbContext.autoLoad ) {
                            if (this.defaultQuery) {
                                this.runQuery(this.defaultQuery, 'QB');
                            }
                        }
                    }
                });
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

    getSavedQueries(): Promise<boolean> {
        return new Promise<boolean>((resolve) => {
            if ( this.internalUser ) {
                this.getUserSavedQueries().then((data) => {
                    resolve(data);
                });
            } else {
                if (this.userData.restrictSupplier && this.userData.restrictAccessToCustomer == null) {
                    this.getSupplierQuery();
                } else if (this.userData.restrictSupplier == null && this.userData.restrictCustomer) {
                    this.getCustomerQuery();
                } else {
                    this.getSupplierAndCustomerQuery();
                }
                resolve(true);
            }
        });
    }

    buildFindElements(): void {
        $log.info("buildFindElements");
        this.quickFindView = [];

        let column: TipQaUiElement = {
            ...this.getBlankElement(),
            "id":                -3,
            "elementType":       "QBdropdown",
            "dataSource":        this.columnSrc,
            "dropdownselection": "quickFields",
            "width":             'col-xs-12 col-sm-6 col-md-2',
            "bindValue":         "column-1",
            "ngChangeEvent":     this.onColumnChangeEvent.bind(this),

        };

        let operation: TipQaUiElement = {
            ...this.getBlankElement(),
            "id":                -2,
            "elementType":       "QBdropdownOper",
            "dataSource":        this.operationSrc,
            "bindValue":         "operation-1",
            "ngChangeEvent":     this.onOperationChangeEvent.bind(this),
        };

        let criteria: TipQaUiElement = {
            ...this.getBlankElement(),
            "id":               -1,
            "elementType":      "QBinput",
            "displayLabelID":   "CRITERIA",
            "drawRedBorder":    false,
            "dataSource":       this.valueSrc,
            "bindValue":        "criteria-1",
            "ngEnterEvent":     this.criteriaOnEnter.bind(this)
        };

        this.quickFindView.push(column, operation, criteria);

        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap([this.queryView, this.quickFindView]);

        if (column.dataSource[column.bindValue]) {
            this.onColumnChange("column", -3);
        }

        this.updateCriteriaElementBasedOnOpGroup(criteria, operation);
    }

    updateCriteriaElementBasedOnOpGroup(criteria: TipQaUiElement, operation: TipQaUiElement): void {
        if (this.quickFindDetails && this.quickFindDetails.conditions && this.quickFindDetails.conditions.length > 0) {
            let item: QueryConditionType = this.quickFindDetails.conditions[0] as QueryConditionType;
            let oId: string  = item.operationValue as string;
            operation.dataSource[operation.bindValue] = oId;
            this.onOperationChange("operation", -2);
            let op = this.getOpById(oId);
            switch (op.valueType) {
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

    initDefaultQuery(query: QueryRecord): void {
        this.defaultQuery = query;
        this.defaultQueryId = query.id;
        this.newDefQueryId = query.id;
        this.currentQuery = this.defaultQuery;
        this.currentQueryId = query.id;
        this.isDefault = 'T';
        if (this.qbContext.autoLoad) {
            this.selectQueryId = query.id;
            this.updateCheckBoxValues(query.details);
        }
    }

    processSavedQueries(data: QueryUserSavedResponseDTO): void {
        let tempQueries: QSavedQueryDTO[] = data.queries;
    
        this.savedQueries = [];
        this.queryDdList = [];
        let newBlankQuery: QueryRecord = { "id": 0, "name": " " };
        this.queryDdList.push(newBlankQuery);
        this.selectQueryId = 0;

        if ( tempQueries && tempQueries.length > 0 ) {
            tempQueries.forEach((item) => {
                let queryDetails: QueryDetailsType = JSON.parse(item.conditions);
                let newQuery: QueryRecord = { 
                    "id":             item.id,
                    "name":           item.name,
                    "qDefault":       item.qDefault,
                    "details":        queryDetails,
                    "ownerId":        item.ownerId,
                    "savePublic":     item.savePublic,
                    "securityGroups": item.securityGroups
                };
                this.savedQueries.push(newQuery);
                this.queryDdList.push(newQuery);
                if ( newQuery.qDefault == 'T' ) {
                    this.initDefaultQuery(newQuery);
                }
            });
        }

        if (data.securityGroupList) {
            this.allowedSecurityGroups = data.securityGroupList.map(row => {
                let newRow: QueryBuilderSecurityGroupType = row;
                newRow.label = row.securityGroup;
                return newRow;
            });
        }
    }

    runSavedQuery(eId: number): void {
        this.selectQueryId = eId;
        this.currentQuery = this.getSavedQueryById(eId);
        this.currentQueryId = eId;
        this.isDefault = this.currentQuery.qDefault;
        this.updateCheckBoxValues(this.currentQuery.details);
        this.runQuery(this.currentQuery, 'QB');
    }

    getUserSavedQueries(eId?: number): Promise<boolean> {
        $log.info("getUserSavedQueries:queryType: " + this.qbContext.queryType);
        let params: QueryUserSavedRequestDTO = { "queryType": this.qbContext.queryType };

        return new Promise<boolean>((resolve) => {
            this.angularDataService.getUserSavedQueries(params).subscribe(data => {
                $log.info('getUserSavedQueries Received: ', data);
                if (data.message) {
                    this.showWarningMessage(data.message);
                    resolve(false);
                } else {
                    this.processSavedQueries(data);
                    if (eId) {
                        this.runSavedQuery(eId);
                    }
                    resolve(true);
                }
            });
        });
    }

    prepareQueryParamsForApply(): QueryBuilderQueryType {
        let params: QueryBuilderQueryType = { "queryType": this.qbContext.queryType };
        let crit: QueryDetailsType = this.captureConditions();
        if ( this.qbContext.addCol && this.qbContext.addCol["active"] && this.qbContext.addCol["active"].display ) {
            params.rStatus = this.qbContext.addCol["active"].val ? 'A' : 'I';
        }
        params.previewQuery = true;
        params.conditions = JSON.stringify(crit);
        $log.info("applyQuery: " + params);
        return params;
    }

    applyQuery(): void {
        $log.info("applyQuery");
        if (this.validateQueryBuilderRequiredFields()) {
            this.loadData(this.prepareQueryParamsForApply(), 'QB');
            this.selectQueryId = 0;
        }
    }

    prepareQueryParamsForRun(query: QueryRecord): QueryBuilderQueryType {
        let params: QueryBuilderQueryType = { "queryType": this.qbContext.queryType };

        let conditions: QueryDetailsType = lodash.cloneDeep(query.details);
        if (conditions.checkBoxes) {
            delete conditions.checkBoxes;
        }
        params.conditions = JSON.stringify(conditions);

        this.updateParamsWithAdditionalColumnValues(params);
        return params;
    }

    runQuery(query: QueryRecord, querySource: QuerySourceType): void {
        this.loadData(this.prepareQueryParamsForRun(query), querySource);
    }

    updateParamsWithAdditionalColumnValues(params: QueryBuilderQueryType): void {
        if (this.qbContext.addCol) {
            let someAdditionalColumns: string[] = ["showLine", "showTrace", "limitToLevelOne"];
            someAdditionalColumns.forEach(column => {
                if ( this.qbContext.addCol[column] ) {
                    params[column] = this.qbContext.addCol[column].val;
                }
            });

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
    }

    loadData(params: QueryBuilderQueryType, querySource: QuerySourceType): void {
        $log.info("loadData called");
        this.query.emit({"params": params, "querySource": querySource});
    }

    getSupplierQuery(): void {
        this.prepareSupplierCustomerQueries("defaultSupplier");
    }

    getCustomerQuery(): void  {
        this.prepareSupplierCustomerQueries("defaultCustomer");
    }

    getSupplierAndCustomerQuery(): void  {
        this.prepareSupplierCustomerQueries("defaultSupplierAndCustomer");
    }

    prepareSupplierCustomerQueries(name: string): void {
        let query: QueryRecord = {
            "id":        -1,
            "name":      name,
            "qDefault": 'F'
        };
        query.details = { "conditions": [] } ;
        this.defaultQuery = query;
        this.defaultQueryId = -1;
    }

    getColumnById(cId: number): QueryFieldType|null {
        return this.columns.find((o) => {
            return o.id == cId;
        });
    }

    getQuickColumnById(cId: number): QueryFieldType|null {
        return this.quickFields.find((o) => {
            return o.id == cId;
        });
    }

    getOpByGroupAndId(opGroup: string, oId: string): QueryOperationType|null {
        var operationList = this.operations.get(opGroup);
        return operationList.find((o) => {
            return o.id == oId;
        });
    }

    getOpById(oid: string): QueryOperationType|null {
        let iter: IterableIterator<QueryOperationType[]> = this.operations.values();
        let arr: QueryOperationType[];

        while ((arr = iter.next().value)) {
            let op: QueryOperationType = arr.find((o) => {
                return o.id === oid;
            });
            if (op) {
                return op;
            }
        }
    }

    getSavedQueryById(id: number): QueryRecord|null {
        return this.savedQueries.find((q) => {
            return q.id === id;
        });
    }

    getSavedQueryByName(name: string): QueryRecord|null {
        return this.savedQueries.find((q) => {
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

    buildGroupRow(relate: string, level: number): QueryBuilderRowType {
        let keyName: string = "relation" + this.rowCounter;
        this.relationSrc[keyName] = relate;
        let row: QueryBuilderRowType = {};
        row.id = this.rowCounter;
        row.type = "group";
        row.level = level;
        row.elements = [];
        let rowElement: TipQaUiElement = {
            ...this.getBlankElement(),
            "elementType":       "QBdropdown",
            "dataSource":        this.relationSrc,
            "dropdownselection": "relations",
            "bindValue":         keyName,
            "width":             'col-xs-12 col-sm-9 col-md-6'
        };
        row.elements.push(rowElement);
        this.queryView.push(rowElement);
        return row;
    }

    prepareColumnField(item: QueryConditionType): TipQaUiElement {
        $log.info("columnValue: " + item.columnValue);
        let columnField: TipQaUiElement = lodash.cloneDeep(this.column);
        columnField.id = this.counter++;
        columnField.bindValue = "column" + this.rowCounter;
        columnField.defaultValue = item.columnValue;
        columnField.dataSource = this.columnSrc;
        columnField.dataSource[columnField.bindValue] = columnField.defaultValue;
        columnField.ngChangeEvent = this.onColumnChangeEvent.bind(this);
        return columnField;
    }

    prepareOperationField(item: QueryConditionType): TipQaUiElement {
        let opGroup: string = "";
        if ( item.columnValue ) {
            let field: QueryFieldType = this.getColumnById(item.columnValue);
            opGroup = "op" + field.qOpGroupName;
        }
        $log.info("prepareUIFields opGroup: " + opGroup);
        let operationField: TipQaUiElement = lodash.cloneDeep(this.operation);
        operationField.id = this.counter++;
        operationField.dropdownselection = opGroup;
        operationField.bindValue = "operation" + this.rowCounter;
        operationField.defaultValue = String(item.operationValue);
        operationField.dataSource = this.operationSrc;
        operationField.dataSource[operationField.bindValue] = operationField.defaultValue;
        operationField.ngChangeEvent = this.onOperationChangeEvent.bind(this);
        return operationField;
    }

    setCriteriaElementType(criteriaField: TipQaUiElement, operation: QueryOperationType): void {
        let criteriaOpToElementTypeMap: Map<string, string> = new Map(
            [
                ["date", "QBinputDate"],
                ["number", "QBinputNumber"],
                ["doubledate", "QBinputDoubledate"],
                ["doublenumber", "QBinputDoublenumber"],
                ["choicemulti", "QBchoicemulti"],
            ],
        );
        criteriaField.elementType = criteriaOpToElementTypeMap.has(operation.valueType) ? criteriaOpToElementTypeMap.get(operation.valueType) : "QBinput";
        if (operation.valueType.startsWith("choice")) {
            criteriaField.dropdownselection = "op" + operation.id;
        }
    }

    setCriteriaDefaultValues(criteriaField: TipQaUiElement, item: QueryConditionType, operation: QueryOperationType): void {
        switch ( operation.valueType ) {
            case "listtext":
            case "listtextfind":
                criteriaField.defaultValue = item.criteriaValue.join(',');
                break;
            case "doubledate":
            case "doublenumber":
                criteriaField.defaultValue2 = item.criteriaValue[1] ? new Date(item.criteriaValue[1]) : null;
                criteriaField.bindValue2 = criteriaField.bindValue + "-2";
                criteriaField.dataSource[criteriaField.bindValue2] = criteriaField.defaultValue2;
                criteriaField.defaultValue = item.criteriaValue[0] ? new Date(item.criteriaValue[0]) : null;
                break;
            case "choicemulti":
                criteriaField.defaultValue = item.criteriaValue;
                break;
            case "date":
                criteriaField.defaultValue = operation.valueAllowed == "T" ? new Date(item.criteriaValue[0]) : null;
                break;
            default:
                criteriaField.defaultValue = operation.valueAllowed == "T" ? item.criteriaValue[0] : "";
                break;
        }
        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
    }

    prepareCriteriaField(item: QueryConditionType): TipQaUiElement {
        let op: QueryOperationType = { "valueType": "" };
        if (item.operationValue) {
            op = this.getOpById(item.operationValue as string);
        }
        $log.info("prepareUIFields op: " + op);

        let criteriaField: TipQaUiElement = lodash.cloneDeep(this.criteria);
        criteriaField.id = this.counter++;
        criteriaField.bindValue = "criteria" + this.rowCounter;
        criteriaField.dataSource = this.valueSrc;
        this.setCriteriaElementType(criteriaField, op);
        this.setCriteriaDefaultValues(criteriaField, item, op);
        return criteriaField;
    }

    processConditions(item: QueryConditionType, level: number): void {
        this.rowCounter++;
        let elements: TipQaUiElement[] = [this.prepareColumnField(item), this.prepareOperationField(item), this.prepareCriteriaField(item)];
        let row: QueryBuilderRowType = {};
        row.id = this.rowCounter;
        row.level = level;
        row.elements = [];
        row.elements.push(...elements);
        this.rows.push(row);
        this.queryView.push(...elements);
    }

    processGroup(group: QueryDetailsType, level: number): void {
        this.rowCounter++;
        if ( !group.relation ) {
            group.relation = "AND";
        }
        this.rows.push(this.buildGroupRow(group.relation, level));
        group.conditions.forEach((item) => {
            this.rowCounter++;
            if (item.hasOwnProperty("conditions")) {
                // group
                this.processGroup(item as QueryDetailsType, level + 1);
            } else {
                // criteria
                this.processConditions(item as QueryConditionType, level);
            }
        });
    }

    getBlankElement(): TipQaUiElement {
        return {
            "displayLabelID": "BLANK",
            "isVisible":      true,
            "isReadOnly":     false,
            "isRequired":     false,
            "width":          'col-xs-12 col-sm-6 col-md-3'
        }
    }

    initQueryView(rowCounter: number): void {
        this.queryView = [];
        this.counter = 1;
        this.rowCounter = rowCounter;
        this.rows = [];
        this.level = 0;
    }

    prepareUIFields(query: QueryRecord): void {
        let blankElement: TipQaUiElement = this.getBlankElement();
        this.column = {
            ...blankElement,
            "elementType":          "QBdropdownOper",
            "dataSource":           this.columnSrc,
            "dropdownselection":    "columns",
            "ngChangeEvent":        this.onColumnChangeEvent.bind(this)
        };
        this.operation = {
            ...blankElement,
            "elementType":      "QBdropdownOper",
            "dataSource":       this.operationSrc,
            "ngChangeEvent":    this.onOperationChangeEvent.bind(this),
        };
        this.criteria = {
            ...blankElement,
            "displayLabelID": "CRITERIA",
            "drawRedBorder":  false,
            "ngEnterEvent":   this.applyQuery.bind(this)
        };

        this.initQueryView(0);
        this.processGroup(query.details, 0);

        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap([ this.queryView, this.quickFindView ]);
    }

    onChangeOfSavedQueryDropdown(): void {
        $log.info("onChangeOfSavedQueryDropdown", this.selectQueryId);
        if (this.selectQueryId != 0) {
            let query: QueryRecord = this.getSavedQueryById(this.selectQueryId);
            this.updateCheckBoxValues(query.details);
            this.runQuery(query, 'QB');
        }
    }

    onColumnChangeEvent($event: Event, element: TipQaUiElement): void {
        this.onColumnChange(element.bindValue, element.id as number);
    }

    onColumnChange(bindValue: string, id: number): void {
        $log.info("onColumnChange", bindValue, id);
        let columnElement: TipQaUiElement = this.lookUpUIElementById.get(id);
        let opId: number = columnElement.dataSource[columnElement.bindValue];
        $log.info("onColumnChange.opId = " + opId);

        let field: QueryFieldType = id >= 0 ? this.getColumnById(opId) : this.getQuickColumnById(opId);
        let ogName: string = field.qOpGroupName;
        $log.info("ogName: " + ogName);
        
        let opElement: TipQaUiElement = this.lookUpUIElementById.get(id + 1);
        opElement.dropdownselection = "op" + ogName;
        if ( id < 0 ) {
            let qfOpId: string = this.ogDefaults.get(ogName);
            if (qfOpId) {
                opElement.dataSource[opElement.bindValue] = qfOpId;
                this.onOperationChange(opElement.bindValue, opElement.id as number);
                return;
            }
        } else {
            opElement.dataSource[opElement.bindValue] = ogName == "tfOnly" ? opElement.dataSource[opElement.dropdownselection][0].id : 0;
        }

        let valField: TipQaUiElement = this.lookUpUIElementById.get(id + 2);
        valField.elementType = "QBinput";
        valField.defaultValue = "";
        valField.dataSource[valField.bindValue] = "";

        if (ogName == "tfOnly") {
            this.onOperationChange(opElement.bindValue, id + 1);
        }
    }

    updateChoiceMultiElement(element: TipQaUiElement, opId: string): void {
        this.valueSrc = lodash.cloneDeep(this.origSrc);
        element.dataSource[element.bindValue] = (lodash.cloneDeep(this.valueSrc["op" + opId] as QueryChoiceDTO[]).map(x => x.id));
        if ((this.valueSrc["op" + opId] as QueryChoiceDTO[]).filter((x: QueryChoiceDTO) => x.val2 != null).length > 0) {
            element.selectList = lodash.cloneDeep(this.valueSrc["op" + opId] as QueryChoiceDTO[]);
            let list: QueryChoiceDTO[] = lodash.cloneDeep((this.valueSrc["op" + opId] as QueryChoiceDTO[]).filter((x: QueryChoiceDTO) => x.val2 == 'T'));
            element.dataSource[element.dropdownselection as string] = list;
            element.dataSource[element.bindValue] = list.map((x: QueryChoiceDTO) => x.id);
            element.showCheckbox = true;
            element.displayCheckBoxLabelID = 'ACTIVE';
            element.bindCheckboxValue = true;
            element.ngChangeCheckboxEvent = this.checkBoxToggle.bind(this);
        } else {
            element.showCheckbox = false;
        }
    }

    getColumnField(id: number): QueryFieldType {
        let colId: number = id - 1;  // this is the column choice field
        let colElement: TipQaUiElement = this.lookUpUIElementById.get(colId);
        let columOp: number = colElement.dataSource[colElement.bindValue];
        return id >= 0 ? this.getColumnById(columOp) : this.getQuickColumnById(columOp);
    }

    updateOperationFieldOnChange(opId: string, id: number): void {
            let op: QueryOperationType = this.getOpById(opId);
            let element: TipQaUiElement = this.lookUpUIElementById.get(id + 1);
            if ( op.valueAllowed == "F" ) {
                element.isReadOnly = true;
                element.dataSource[element.bindValue] = "";
                element.elementType = "QBinput";
            } else {
                element.isReadOnly = false;
                element.dataSource[element.bindValue] = "";
                this.setCriteriaElementType(element, op);
                if (!["date", "number", "doubledate", "doublenumber"].includes(op.valueType)) {
                    switch (op.valueType) {
                        case "choice":
                            element.dataSource[element.bindValue] = element.dataSource[element.dropdownselection as string][1].id;
                            break;
                        case "choicemulti":
                            this.updateChoiceMultiElement(element, opId);
                            break;
                        case "textfind":
                        case "listtextfind":
                            element.multi = op.valueType == "listtextfind";
                            let listColField: QueryFieldType = this.getColumnField(id);
                            element.elementType = listColField.forceUpper ? "QBfindtextUpper" : "QBfindtext";
                            element.ngClickEvent2 = this[listColField.modalName].bind(this);
                            $log.info(op.valueType + ": ", element);
                            break;
                        default:
                            let colField: QueryFieldType = this.getColumnField(id);
                            element.elementType = colField.forceUpper ? "QBinputUpper" : "QBinput";
                            break;
                    }
                }
            }
    }

    onOperationChangeEvent($event: Event, element: TipQaUiElement) {
        this.onOperationChange(element.bindValue, element.id as number);
    }

    onOperationChange(bindValue: string, id: number) {
        $log.info("onOperationChange", bindValue, id);
        let opElement: TipQaUiElement = this.lookUpUIElementById.get(id);
        let opId: string = opElement.dataSource[opElement.bindValue];
        $log.info("onOperationChange.opId = " + opId);
        if (opId) {
            this.updateOperationFieldOnChange(opId, id);
        }
    }

    checkBoxToggle(bindValue: boolean) {
        if (bindValue != undefined) {
            let list: QueryChoiceDTO[] = this.selectList.filter(x => x.val2 == (bindValue? 'T' : 'F'));
            this.dataSource[this.dropdownselection] = list;
            this.dataSource[this.bindValue] = list.map(x => x.id);
        } else {
            this.dataSource[this.dropdownselection] = this.selectList;
            this.dataSource[this.bindValue] = this.selectList.map(x => x.id);
        }
    }

    captureGroup(row: QueryBuilderRowType): QueryDetailsType {
        let queryDetails: QueryDetailsType = {};
        queryDetails.relation = row.elements[0].dataSource[row.elements[0].bindValue];
        queryDetails.conditions = [];
        this.index++;
        this.captureCriteria(queryDetails.conditions, row.level);
        return queryDetails;
    }

    captureCriteria(conditions: (QueryConditionType|QueryDetailsType)[], level: number): void {
        for (this.index; this.index < this.rows.length; this.index++) {
            let row: QueryBuilderRowType = this.rows[this.index];
            let conditionItem: QueryConditionType|QueryDetailsType = null;
            if (row.type == 'group') {
                conditionItem = this.captureGroup(row);
                conditions.push(conditionItem);
            } else if ( row.level == level ) {
                conditionItem = this.captureRow(row);
                conditions.push(conditionItem);
            } else {
                this.index--;
                break;
            }
        }
    }

    captureConditions(): QueryDetailsType {
        $log.info("captureConditions");
        this.index = 0;

        let queryDetails: QueryDetailsType = null;

        let row: QueryBuilderRowType = this.rows[0];
        if (row.type == 'group') {
            queryDetails = this.captureGroup(row);
        }
        return queryDetails;
    }

    captureValue(element: TipQaUiElement, op: QueryOperationType): any {
        let result = [];
        switch (op.valueType) {
            case "listtext":
            case "listtextmru":
            case "listtextfind":
            case "listtextfindmru": {
                let str = element.dataSource[element.bindValue];
                $log.info("str: " + str);
                let temp = str.split(this.splitRegEx);
                temp.forEach((s: string) => {
                    if (s.trim()) {
                        result.push(s.trim());
                    }
                });
                break;
            }
            case "doubledate":
                result.push(dateToFrmtDate(element.dataSource[element.bindValue]), dateToFrmtDate(element.dataSource[element.bindValue2]));
                break;
            case "doublenumber":
                result.push(element.dataSource[element.bindValue], element.dataSource[element.bindValue2]);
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

    captureRow(row: QueryBuilderRowType): QueryConditionType {
        let tempCondition: QueryConditionType = {};
        
        let keys: string[] = ["columnValue", "operationValue", "criteriaValue"];

        row.elements.forEach((element, index) => {
            if (index < 2 && element.dataSource && element.dataSource[element.bindValue]) {
                tempCondition[keys[index]] = element.dataSource[element.bindValue];
            } else {
                let op = this.getOpById(tempCondition.operationValue as string);
                if (op.valueAllowed == "T") {
                    tempCondition[keys[index]] = this.captureValue(element, op);
                }
            }
        });
        return tempCondition;
    }

    newCriteriaRow(level: number, rowIndex: number): void {
        $log.info('newCriteriaRow:counter: ', this.counter);
        this.rowCounter++;
        let blankElement: TipQaUiElement = this.getBlankElement();
        let columnField: TipQaUiElement  = {
            ...blankElement,
            "id":                this.counter++,
            "elementType":       "QBdropdownOper",
            "dataSource":        this.columnSrc,
            "dropdownselection": "columns",
            "bindValue":         "column" + this.rowCounter,
            "ngChangeEvent": this.onColumnChangeEvent.bind(this)
        };
    
        let operationField: TipQaUiElement  = {
            ...blankElement,
            "id":                this.counter++,
            "elementType":       "QBdropdownOper",
            "dataSource":        this.operationSrc,
            "dropdownselection": "",
            "bindValue":         "operation" + this.rowCounter,
            "ngChangeEvent":     this.onOperationChangeEvent.bind(this)
        };

        let criteriaField: TipQaUiElement  = {
            ...blankElement,
            "id":             this.counter++,
            "elementType":    "QBinput",
            "drawRedBorder":  false,
            "dataSource":     this.valueSrc,
            "bindValue":      "criteria" + this.rowCounter,
            "displayLabelID": "BLANK",
            "ngEnterEvent":   this.applyQuery.bind(this)  
        };
        
        this.queryView.push(columnField, operationField, criteriaField);

        let row: QueryBuilderRowType = {};
        row.id = this.rowCounter;
        row.level = level;
        row.elements = [];
        row.elements.push(columnField, operationField, criteriaField);
        this.rows.splice(rowIndex, 0, row);

        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap([ this.queryView, this.quickFindView ]);
        $log.info('newCriteriaRow:counter: ', this.counter);
    }

    deleteCondition(id: number|string): void {
        let index = this.queryView.findIndex(q => q.id == id);

        if (index !== -1) {
            for (var j = index - 2; j <= index; j++) {
                if (this.queryView[j].dataSource && this.queryView[j].bindValue) {
                    delete this.queryView[j].dataSource[this.queryView[j].bindValue];
                }
            }
            this.queryView.splice(index - 2, 3);
        }
    }

    deleteSingleElement(id: number|string) {
        let index = this.queryView.findIndex((item) => item.id == id);
        
        if (index >= 0) {
            if (this.queryView[index].dataSource && this.queryView[index].bindValue) {
                delete this.queryView[index].dataSource[this.queryView[index].bindValue];
            }
            this.queryView.splice(index, 1);
        }
    }

    saveQuery(): void {
        if (!this.newQuery.name) {
			this.showWarningMessage("QUERY_NAME_IS_BLANK");
            return;
			
        }

        let existingQuery: QueryRecord = this.getSavedQueryByName(this.newQuery.name);

        if (existingQuery && this.newQuery.id != existingQuery.id) {
			this.showWarningMessage("QUERY_NAME_EXISTS");
            return;
        }

        if (!this.validateQueryBuilderRequiredFields()) {
            return;
        }

        if (this.newQuery.savePublic == "T" && this.selectedSecurityGroups && this.selectedSecurityGroups.length == 0) {
            this.showWarningMessage("PLEASE_SELECT_SECURITY_GROUP");
            return;
        }

        let crit: QueryDetailsType = this.captureConditions();

        this.newQuery.qDefault = this.qbContext.useDefault ? this.newQuery.qDefault : 'F';
        this.newQuery.details = crit;
        
        if (this.qbContext.addCol && this.qbContext.addCol['showTaskPlanningDetail'] && this.qbContext.addCol['showTaskPlanningDetail'].display) {
            this.newQuery.details.checkBoxes = new Map<string, TipBooleanType>();
            this.newQuery.details.checkBoxes['showTaskPlanningDetail'] = this.qbContext.addCol['showTaskPlanningDetail'].val;
        }

        this.saveQueryData(this.newQuery);
    }

    saveQueryData(query: QueryRecord): void {
        var params: QuerySaveRequestDTO = {
            "id":             query.id,
            "name":           query.name,
            "queryType":      this.qbContext.queryType,
            "qDefault":       query.qDefault,
            "conditions":     JSON.stringify(query.details),
            "savePublic":     query.savePublic,
            "securityGroups": this.selectedSecurityGroups ? this.selectedSecurityGroups.map(row => row.acIdSecgrpRelPk) : []
        };

        this.angularDataService.saveUserQuery(params).subscribe(data => {
            $log.info('Received: ', data);
            if ( data.message ) {
				this.showWarningMessage(data.message);
            } else {
                this.querySaveComplete = true;
                let savedId: number = data.id;
                $log.info("savedId: " + savedId);
                if (this.internalUser && this.isDefault) {
                    this.defaultSuppliers();
                }
                this.getUserSavedQueries(savedId);
                this.showList = true;
            }
        });
    }

    deleteQuery() {
        var params: QueryDeleteRequestDTO = {
            "id":        this.newQuery.id,
            "queryType": this.qbContext.queryType
        };
        this.angularDataService.deleteUserQuery(params).subscribe(data => {
            if (data.message) {
				this.showWarningMessage(data.message);
            } else {
                $log.info('query deleted successfully');
                this.getUserSavedQueries().then((data) => {
                    if (data) {
                        if (this.defaultQuery) {
                            this.runQuery(this.defaultQuery, 'QB');
                        }
                    }
                })
            }
        });
    }

    defaultSuppliers() {
        this.angularDataService.getDefaultVNumbers().subscribe(data =>{
            $log.info("defaultSuppliers: " + data);
            if (data) {
                $log.info("vnumbers: " + data.vnumbers.length);
                this.dataService.getUser().getUserData().suppliers = data.vnumbers;
                $log.info("suppliers: " + this.dataService.getUser().getUserData().suppliers.length);
            }
        });
    }

    drawRedBorders() {
        this.queryView.forEach((element) => {
            if (element.isRequired && !element.dataSource[element.bindValue]) {
                element.drawRedBorder = true;
            }
        });
    }

    eraseRedBorders() {
        this.queryView.forEach((element) => element.drawRedBorder = false);
    }

    validateQueryBuilderRequiredFields(): boolean {
        $log.info("validateQueryBuilderRequiredFields");
        let isValid: boolean = true;
        let critCount: number = 0;
        try {
            for (let i = 0; i < this.rows.length; i++) {
                let row: QueryBuilderRowType = this.rows[i];
                if ( row.type == 'group') {
                    continue;
                }

                critCount++;
                let columnValue = row.elements[0].dataSource[row.elements[0].bindValue];
                $log.info("columnValue: " + columnValue);
                let operationValue = row.elements[1].dataSource[row.elements[1].bindValue];
                $log.info("operationValue: " + operationValue);


                if ( !columnValue || !operationValue ) {
                    isValid = false;
                    break;
                }

                let operation: QueryOperationType = this.getOpById(operationValue);
                if (operation && operation.valueAllowed == "T") {
                    let criteriaValue = this.captureValue(row.elements[2], operation);
                    $log.info("criteriaValue: " + criteriaValue);
                    isValid = this.validateCriteriaValueBasedOnValidationType(operation.valueType, criteriaValue, operation.name);
                    if (!isValid) {
                        break;
                    }
                }
            } 
        } catch (e) {
            $log.info("catch block");
            isValid = false;
        }

        if (!isValid) {
            this.drawRedBorders();
			this.showWarningMessage("ENTER_REQUIRED_FIELDS");
        }

        if (critCount == 0) {
            isValid = false;
			this.showWarningMessage("QUERY_CRIT_REQUIRED");
        }

        return isValid;
    }

    validateCriteriaValueBasedOnValidationType(valType: string, criteriaValue: any, opName: string): boolean {
        let isValid: boolean = true;
        let dateRegExp: RegExp = new RegExp('^[01]\\d/[0123]\\d/\\d\\d\\d\\d$');
        $log.info("validate dateRegExp: " + dateRegExp);

        if (!criteriaValue || criteriaValue.length == 0) {
            isValid = false;
        }
        if (isValid) {
            switch ( valType ) {
                case "doublenumber":
                    isValid = criteriaValue[0] && criteriaValue[1] && typeof criteriaValue[0] === 'number' && isFinite(criteriaValue[0]) 
                        && typeof criteriaValue[1] === 'number' && isFinite(criteriaValue[1]);
                    break;
                case "doubledate":
                    isValid = criteriaValue[0] && criteriaValue[1] && typeof criteriaValue[0] === 'string' && typeof criteriaValue[1] === 'string'
                        && dateRegExp.test(criteriaValue[0]) && dateRegExp.test(criteriaValue[1]);
                    break;
                case "number":
                    isValid = criteriaValue[0] && criteriaValue[0] === 'number' 
                        && ((criteriaValue[0] == 0 && opName == "Is greater than") || isFinite(criteriaValue[0]));
                    if ( !criteriaValue[0] ) {
                        isValid = false;
                    }
                    break;
                case "date":
                    isValid = criteriaValue[0] && typeof criteriaValue[0] === 'string' && dateRegExp.test(criteriaValue[0]);
                    break;
                default:
                // covers "text" (and find/mru variations), "listtext" (and find/mru variations), "choice", and "choicemulti"
                    isValid = criteriaValue[0] != null;
                    for ( let j = 0; j < criteriaValue.length; j++ ) {
                        isValid = typeof criteriaValue[j] === 'string' || criteriaValue[j] instanceof String;
                    }
                    break;
            }
        }
        return isValid;
    }

    setFindValue(res: any) {
        let element = this.lookUpUIElementById.get(this.findElementId);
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

    binLocationFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;;
        this.findFormLoad['binLocation'] = true;
        setTimeout( () => {
            this.binLocationFindFormComponent.showFindForm(this.findElementMulti);
        });
    }

    binLocFindFormGridClickOK(rows: BinLocationDTO[]) {
        let res = rows.map(item => item.binLocationCode).join();
        this.setFindValue(res);
    }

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
    dummyOkClicked() {
        console.log("ok");
    }

    updateCheckBoxValues(queryDetails: QueryDetailsType): void {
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

    private moveToQueryBuilder(): void {
        hideTab(this.quickFindTabElement.nativeElement, this.quickFindTabMenuElement.nativeElement);
        showTab(this.queryBuilderTabElement.nativeElement, this.queryBuilderTabMenuElement.nativeElement);
    }

    private moveToQuickFind(): void {
        this.buildFindElements();
        hideTab(this.queryBuilderTabElement.nativeElement, this.queryBuilderTabMenuElement.nativeElement);
        showTab(this.quickFindTabElement.nativeElement, this.quickFindTabMenuElement.nativeElement);
    }
}
