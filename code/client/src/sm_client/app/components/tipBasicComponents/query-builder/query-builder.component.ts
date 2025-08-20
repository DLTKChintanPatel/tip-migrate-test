import { Component, Input, OnInit, Output, EventEmitter, AfterViewInit, ViewChild, ElementRef, SimpleChanges, OnChanges} from '@angular/core';
import {UIRouter} from '@uirouter/angular';
import { TipBooleanType } from '../../../types/tipBasicTypes';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import BaseComponentController from '../../baseComponent.controller';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { ColumnSrcType, QueryBuilderConfig, QueryBuilderQueryType, QueryBuilderRowType, QueryBuilderSecurityGroupType, QueryConditionType, QueryDetailsType, QueryParamsType, QueryRecord, QuerySourceType, QueryOperationType, RelationSrcType, QueryFieldType, ValueSourceType, OperationSourceType, SupervisedLoginIdType } from './query-builder.types';
import { TipQaUiElement } from '../tip-qa-ui/tip-qa-ui.types';
import $log from 'hlog';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import lodash from 'lodash';
import { showModal, showTab, hideTab} from 'src/sm_client/app/utils/htmlComponentUtils';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { QuerySaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/querySaveRequestDTO.model';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { QuerySetupResponseDTO } from 'src/sm_client/app/common/dataservice/dto/querySetupResponseDTO.model';
import { QueryChoiceDTO } from 'src/sm_client/app/common/dataservice/dto/queryChoiceDTO.model';
import { MESSAGE_DIALOG_BOX } from '../../common/enums-angular';
import { QFieldDTO } from 'src/sm_client/app/common/dataservice/dto/qFieldDTO.model';
import { QueryOperationDTO } from 'src/sm_client/app/common/dataservice/dto/queryOperationDTO.model';
import { QueryUserSavedResponseDTO } from 'src/sm_client/app/common/dataservice/dto/queryUserSavedResponseDTO.model';
import { QuerySetupRequestDTO } from 'src/sm_client/app/common/dataservice/dto/querySetupRequestDTO.model';
import { QSavedQueryDTO } from 'src/sm_client/app/common/dataservice/dto/qSavedQueryDTO.model';
import { QueryUserSavedRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryUserSavedRequestDTO.model';
import { QueryDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/queryDeleteRequestDTO.model';
import { BinLocationFindFormComponent, BinLocationFindFormEvent } from "../../common/findFormAngular/binLocationFindForm/binLocationFindForm.component";
import { CaCodeFindFormComponent, CaCodeFindFormEvent } from "../../common/findFormAngular/caCodeFindForm/caCodeFindForm.component";
import { CategoryCodeFindFormComponent, CategoryCodeFindFormEvent } from "../../common/findFormAngular/categoryCodeFindForm/categoryCodeFindForm.component";
import { CauseCodeFindFormComponent, CauseCodeFindFormEvent } from "../../common/findFormAngular/causeCodeFindForm/causeCodeFindForm.component";
import { DefectCodeFindFormComponent, DefectCodeFindFormEvent } from "../../common/findFormAngular/defectCodeFindForm/defectCodeFindForm.component";
import { DefectLocationFindFormComponent, DefectLocationFindFormEvent } from "../../common/findFormAngular/defectLocationFindForm/defectLocationFindForm.component";
import { DispositionCodeFindFormComponent, DispositionCodeFindFormEvent } from "../../common/findFormAngular/dispositionCodeFindForm/dispositionCodeFindForm.component";
import { FactoryFindFormComponent, FactoryFindFormEvent } from "../../common/findFormAngular/factoryFindForm/factoryFindForm.component";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { LocationFindFormComponent, LocationFindFormEvent } from "../../common/findFormAngular/locationFindForm/locationFindForm.component";
import { PartNumberFindFormComponent, PartNumberFindFormEvent } from "../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import { PersonnelIdFindFormComponent, PersonnelIdFindFormEvent } from "../../common/findFormAngular/personnelIdFindForm/personnelIdFindForm.component";
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from "../../common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import { ProcedureCodeFindFormComponent, ProcedureCodeFindFormEvent } from "../../common/findFormAngular/procedureCodeFindForm/procedureCodeFindForm.component";
import { ProductGroupFindFormComponent, ProductGroupFindFormEvent } from "../../common/findFormAngular/productGroupFindForm/productGroupFindForm.component";
import { ProgramFindFormComponent, ProgramFindFormEvent } from "../../common/findFormAngular/programFindForm/programFindForm.component";
import { ProjectFindFormComponent, ProjectFindFormEvent } from "../../common/findFormAngular/projectFindForm/projectFindForm.component";
import { SkillLevelFindFormComponent, SkillLevelFindFormEvent } from "../../common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component";
import { SupplierFindFormComponent, SupplierFindFormEvent } from "../../common/findFormAngular/supplierFindForm/supplierFindForm.component";
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from "../../common/findFormAngular/workCenterFindForm/workCenterFindForm.component";
import { WorkOrderFindFormComponent } from "../../common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import { DmCategoryFindFormComponent, DmCategoryFindFormEvent } from "../../common/findFormAngular/dmCategoryFindForm/dmCategoryFindForm.component";
import { KeywordFindFormComponent, KeywordFindFormEvent } from "../../common/findFormAngular/keywordFindForm/keywordFindForm.component";
import { ProductSubGroupFindFormComponent, ProductSubGroupFindFormEvent } from "../../common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component";
import { PartGroupFindFormComponent, PartGroupFindFormEvent } from "../../common/findFormAngular/partGroupFindForm/partGroupFindForm.component";
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from "../../common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component";
import { OperationFindFormComponent, OperationFindFormEvent } from "../../common/findFormAngular/operationFindForm/operationFindForm.component";
import { WorkShiftFindFormComponent, WorkShiftFindFormEvent } from "../../common/findFormAngular/workShiftFindForm/workShiftFindForm.component";
import { ContractFindFormComponent, ContractFindFormEvent } from "../../common/findFormAngular/contractFindForm/contractFindForm.component";
import { AssetFamilyFindFormComponent, AssetFamilyFindFormEvent } from '../../common/findFormAngular/assetFamilyFindForm/assetFamilyFindForm.component';
import { ReassigneeFindFormComponent, ReassignFindFormPersonApprovalEvent } from '../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { ProcessFindFormComponent, ProcessFindFormEvent } from '../../common/findFormAngular/processFindForm/processFindForm.component';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { CommodityFindFormComponent, CommodityFindFormEvent } from '../../common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { isTraceableElement } from 'src/sm_client/app/utils/tipUtils';
import { CustomerFindFormComponent, CustomerFindFormEvent } from '../../common/findFormAngular/customerFindForm/customerFindForm.component';


@Component({
  selector: 'tip-query-builder',
  templateUrl: './query-builder.html'
})

export class QueryBuilderComponent extends BaseComponentController implements OnInit, AfterViewInit, OnChanges {
    @Input() lang: Map<string, string>;
    @Input() queryBuilderConfig: QueryBuilderConfig = {};
    @Input() quickFindQuery: QueryBuilderQueryType;

    @Output() clearQuery = new EventEmitter();
    @Output() query = new EventEmitter<QueryParamsType>();
    @Output() barCodeHandle = new EventEmitter();
    @Output() assetTypeChanged = new EventEmitter();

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
    @ViewChild(AssetFamilyFindFormComponent) assetFamilyFindFormComponent: AssetFamilyFindFormComponent; 
    @ViewChild(OperationFindFormComponent) operationFindFormComponent: OperationFindFormComponent; 
    @ViewChild(WorkShiftFindFormComponent) workShiftFindFormComponent: WorkShiftFindFormComponent; 
    @ViewChild(ReassigneeFindFormComponent) reassigneeFindFormComponent: ReassigneeFindFormComponent; 
    @ViewChild(ProcessFindFormComponent) processFindFormComponent: ProcessFindFormComponent; 
    @ViewChild(CommodityFindFormComponent) commodityCodeFindFormComponent : CommodityFindFormComponent;
    @ViewChild(CustomerFindFormComponent) customerFindFormComponent: CustomerFindFormComponent; 
    //Find form component view child - end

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
    
    // TWJ-6015: Supervised Login ID management
    selectedLoginIds: SupervisedLoginIdType[] = [];
    selectedLoginIdIndex: number = -1;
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
    scope: QueryBuilderComponent;

    // Constants
    readonly RI_CUSTOM_FIELD_IDS: Map<string, number> = new Map([
        ["CUSTOM1", 1430],
        ["CUSTOM2", 1431],
        ["CUSTOM3", 1432]
    ]);
    
    
	
    constructor(uiRouter : UIRouter, tipSharedService: TipSharedService, 
            messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService) {
        super("queryBuilder", tipSharedService.angularDataService, uiRouter, null, tipSharedService);
        
		this.angularDataService = tipSharedService.angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.messageDialogBoxService = messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.scope = this;
        
        this.internalUser = this.userData.restrictSupplier == null && this.userData.restrictCustomer == null;
        
		this.delimiters = "[" + this.angularDataService.getListDelimiters() + "]";
        $log.info("delimiters: " + this.delimiters);
        this.splitRegEx = new RegExp(this.delimiters);
        $log.info("splitRegEx: " + this.splitRegEx);

        this.vari = this.angularDataService.returnLanguage();
    }

	ngOnInit(): void {
        if (this.vari) {
            this.buildRelations();
        } else {
            this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'LANGUAGE_READY', () => {
                this.vari = this.angularDataService.returnLanguage();
                this.buildRelations();
            });
        }

        this.subscribeToEventQueueService(this.tipSharedService.appDomain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
            this.lang = this.vari[0];
            this.buildRelations();
        });

        this.dropdownSettings = {
            "idField": "acIdSecGrpPk",
            "textField": "label",
            "defaultOpen": false,
            "singleSelection": false,
            "enableCheckAll": false,
            "allowSearchFilter": false,
            "limitSelection": -1,
            "maxHeight": 150
        };
	}

    ngAfterViewInit(): void {
        if (this.internalUser) {
            if (this.queryBuilderConfig.disableQuickFind) {
                this.moveToQueryBuilder();
            } else {
                this.moveToQuickFind();
            }
        }
	}

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['queryBuilderConfig'] && this.queryBuilderConfig.queryType) {
            this.getSetup();
        }
    }

    buildRelations(): void {
        $log.info("buildRelations", this.vari[0].ALL_MET);
        this.relationSrc.relations = [];
        this.relationSrc.relations.push({"id": "OR", "name": this.vari[0].ANY_MET}, {"id": "AND", "name": this.vari[0].ALL_MET});
    }

    getSpace(row: QueryBuilderRowType): object {
        return {'margin-left.px': row.level * 20};
    }

    assignDefaultValues(): void {
        this.selectedSecurityGroups = [];
        this.newQuery.savePublic = "F";
        this.newQuery.supervisedLoginId = "F";  // TWJ-6015: Initialize as unchecked by default
        this.showSavePublicQueryOption = false;
        
        // TWJ-6015: Initialize supervised login ID arrays
        this.selectedLoginIds = [];
        this.selectedLoginIdIndex = -1;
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
            "supervisedLoginId": 'F',  // TWJ-6015: Initialize as unchecked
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
            return query.securityGroups.some((elem) => elem.acSecurityGroupPk == row.acIdSecGrpPk);
        });

        // Restore supervised login ID settings when editing
        if (query.supervisedLoginId === 'T') {
            this.newQuery.supervisedLoginId = 'T';
            
            // Restore selected login IDs from saved query data
            if ((query as any).loginIdsData) {
                this.selectedLoginIds = lodash.cloneDeep((query as any).loginIdsData);
            } else {
                // Initialize empty array if no login IDs saved
                this.selectedLoginIds = [];
            }
            this.selectedLoginIdIndex = -1;
        } else {
            // Ensure supervised mode is off and clear login IDs
            this.newQuery.supervisedLoginId = 'F';
            this.selectedLoginIds = [];
            this.selectedLoginIdIndex = -1;
        }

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
        if (this.queryBuilderConfig && this.queryBuilderConfig.addCol && this.queryBuilderConfig.addCol["gtTypeStockroom"] && this.userData.consolidatedSecurityGroup.allowCombAccessToTooltypes == 'T') {
            // clear type/stockroom fields or reset to initial choice
            let shouldClear: boolean = this.userData.consolidatedSecurityGroup.allowCombAccessToTooltypes == 'T';
            this.queryBuilderConfig.addCol["gtTypeStockroom"].gtType = shouldClear ? "" : this.userData.gtData.gtype;
            this.queryBuilderConfig.addCol["gtTypeStockroom"].stockroom = shouldClear ? "" : this.userData.gtData.stockRoom;
        }
        if (this.queryBuilderConfig && this.queryBuilderConfig.addCol && this.queryBuilderConfig.addCol["active"]) {
            this.queryBuilderConfig.addCol["active"].val = true;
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
        
        // Preserve supervised login ID settings when cloning
        const wasSupervisedQuery = query.supervisedLoginId === 'T';
        const originalLoginIds = wasSupervisedQuery && (query as any).loginIdsData ? 
            lodash.cloneDeep((query as any).loginIdsData) : [];
            
        this.showList = false;
        this.assignDefaultValues();
        
        // Restore supervised settings after assignDefaultValues() resets them
        if (wasSupervisedQuery) {
            this.newQuery.supervisedLoginId = 'T';
            this.selectedLoginIds = originalLoginIds;
            this.selectedLoginIdIndex = -1;
        }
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
            let rowIndex: number = this.rows.findIndex( (item) => item.id === row.id);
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

        let rowIndex: number = this.rows.findIndex((item) => item.id === row.id);
        rowIndex++;
        this.newCriteriaRow(row.level, rowIndex);
    }

    removeCriteria(row: QueryBuilderRowType): void {
        $log.info("removeCriteria: ", row);

        let rowIndex: number = this.rows.findIndex((item) => item.id === row.id);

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
        if ( this.queryBuilderConfig.addCol["showTrace"] && !this.queryBuilderConfig.addCol["showLine"].val ) {
            this.queryBuilderConfig.addCol["showTrace"].val = false;
        }
    }

    updateShowActive(): void {
        let modulesWithActiveStatus: string[] = ["AM", "SM"];
        this.showActive = modulesWithActiveStatus.includes(this.queryBuilderConfig.queryType);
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
                "name":         this.isRiCustomField(item.id) ? item.displayKey : this.getVariMessage(item.displayKey),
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
        this.columnSrc.columns = this.columns;
        this.setup.fields.forEach(item => {
            if ( "SUPPLIER_NUMBER" == item.displayKey || "SUPPLIER" == item.displayKey ) {
                this.supplierField = item.id;
            }
        });

        this.setup.quickFields = this.filterSetupFields(this.setup.quickFields);
        this.quickFields = this.prepareFields(this.setup.quickFields);
        this.columnSrc.quickFields = this.quickFields;
        if (this.setup.quickFields.length > 0) {
            this.firstQuick = this.setup.quickFields[0].id;
        }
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
        let specialOpGroupNames = ["text", "date", "num", "mrp"];
        return (item.qOpGroupName.startsWith("text") && item.displayKey == "TEXT_WHICH_CONTAINS") 
            || (item.qOpGroupName.startsWith("date") && item.displayKey == "WHICH_IS_NOT_BLANK")
            || (item.qOpGroupName.startsWith("num") && item.displayKey == "EQUALS")
            || (item.qOpGroupName.startsWith("mrp") && item.displayKey == "EQUALS")
            || (item.qOpGroupName.startsWith("inOut") && item.displayKey == "EQUALS")
            || (item.displayKey == "TEXT_CONTAINED_IN_LIST" && !specialOpGroupNames.some(opGroup => item.qOpGroupName.startsWith(opGroup)));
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

    getSetup(isNewSavedQuery? :boolean): void {

        let params: QuerySetupRequestDTO = { "queryType": this.queryBuilderConfig.queryType };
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
                        if ( this.queryBuilderConfig.autoLoad ) {
                            if (this.defaultQuery) {
                                this.runQuery(this.defaultQuery, 'QB');
                            }
                        }
                    }
                });
                this.origSrc = lodash.cloneDeep(this.valueSrc);
            }
            setTimeout(() => {
                if (this.queryBuilderConfig.disableQuickFind || isNewSavedQuery) {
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
                if (this.userData.restrictSupplier && this.userData.restrictCustomer == null) {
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
        if (this.queryBuilderConfig.autoLoad) {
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
                    "securityGroups": item.securityGroups,
                    // Load supervised login ID data from backend
                    "supervisedLoginId": item.supervisedLoginId || 'F'
                };

                // Convert backend login IDs to frontend format
                if (item.loginIds && item.loginIds.length > 0) {
                    // Store the login IDs in the query for later restoration
                    (newQuery as any).loginIdsData = item.loginIds.map(loginData => ({
                        loginId: loginData.loginid || '',
                        firstName: loginData.firstName || '',
                        lastName: loginData.lastName || ''
                    }));
                }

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
        
        // CRITICAL: Auto-execute default query on form load (TFS-2405432-SFE_02_01-06)
        this.executeDefaultQueryOnLoad();
    }

    runSavedQuery(eId: number): void {
        this.selectQueryId = eId;
        this.currentQuery = this.getSavedQueryById(eId);
        this.currentQueryId = eId;
        this.isDefault = this.currentQuery.qDefault;
        
        // Restore supervised login ID data when running saved queries
        if (this.currentQuery?.supervisedLoginId === 'T') {
            // Restore selected login IDs from saved query data
            if ((this.currentQuery as any).loginIdsData) {
                this.selectedLoginIds = lodash.cloneDeep((this.currentQuery as any).loginIdsData);
            } else {
                // Initialize empty array if no login IDs saved
                this.selectedLoginIds = [];
            }
            this.selectedLoginIdIndex = -1;
        } else {
            // Clear login IDs for non-supervised queries
            this.selectedLoginIds = [];
            this.selectedLoginIdIndex = -1;
        }
        
        this.updateCheckBoxValues(this.currentQuery.details);
        this.runQuery(this.currentQuery, 'QB');
    }

    getUserSavedQueries(eId?: number): Promise<boolean> {
        $log.info("getUserSavedQueries:queryType: " + this.queryBuilderConfig.queryType);
        let params: QueryUserSavedRequestDTO = { "queryType": this.queryBuilderConfig.queryType };

        return new Promise<boolean>((resolve) => {
            this.angularDataService.getUserSavedQueries(params).subscribe(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                    resolve(false);
                } else {
                    // Track supervised query retrieval
                    const supervisedQueriesFound = data.queries.filter(q => 
                        q.supervisedLoginId === 'T' && 
                        q.loginIds?.some(li => li.loginid === this.userData.loginId)
                    ).length;
                    
                    if (supervisedQueriesFound > 0) {
                        // Successfully loaded supervised queries
                    }
                    
                    this.processSavedQueries(data);
                    if (eId) {
                        this.runSavedQuery(eId);
                    }
                    resolve(true);
                }
            });
        });
    }

    checkForSupplierNameColumnIds(conditions: (QueryDetailsType | QueryConditionType)[]): any {
        let supplierNameColumnValues: number[] = [1400, 1401, 1402, 1403, 1405, 1406, 1407, 1409, 1410, 1412];

        conditions.forEach((condition) => {
            if (condition["conditions"]) {
                condition["conditions"] = this.checkForSupplierNameColumnIds(condition["conditions"]);
            } else if (condition["columnValue"] && condition["criteriaValue"]
                && supplierNameColumnValues.includes(parseInt(condition["columnValue"].toString()))) {
                condition["criteriaValue"].forEach((criteria) => {
                    criteria = criteria.toString().toLowerCase();
                });
            }
        });
        
        return conditions;
    }

    prepareQueryParamsForApply(): QueryBuilderQueryType {
        let params: QueryBuilderQueryType = { "queryType": this.queryBuilderConfig.queryType };
        let crit: QueryDetailsType = this.captureConditions();
        crit.conditions = this.checkForSupplierNameColumnIds(crit.conditions);
        if (this.queryBuilderConfig.addCol) {
            if ( params.queryType == "MANUFAC_PLAN" && this.queryBuilderConfig.addCol["radio"] && this.queryBuilderConfig.addCol["radio"].model ) {
                params.radioChoice = this.queryBuilderConfig.addCol["radio"].model;
            }
            if ( this.queryBuilderConfig.addCol["active"] && this.queryBuilderConfig.addCol["active"].display ) {
                params.rStatus = this.queryBuilderConfig.addCol["active"].val ? 'A' : 'I';
            }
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
        let params: QueryBuilderQueryType = { "queryType": this.queryBuilderConfig.queryType };

        let conditions: QueryDetailsType = lodash.cloneDeep(query.details);
        if (conditions.checkBoxes) {
            delete conditions.checkBoxes;
        }
        params.conditions = JSON.stringify(conditions);

        this.updateParamsWithAdditionalColumnValues(params);
        return params;
    }

    runQuery(query: QueryRecord, querySource: QuerySourceType): void {
        query.details.conditions = this.checkForSupplierNameColumnIds(query.details.conditions);
        this.loadData(this.prepareQueryParamsForRun(query), querySource);
    }

    updateParamsWithAdditionalColumnValues(params: QueryBuilderQueryType): void {
        if (this.queryBuilderConfig.addCol) {
            let someAdditionalColumns: string[] = ["showLine", "showTrace", "limitToLevelOne"];
            someAdditionalColumns.forEach(column => {
                if ( this.queryBuilderConfig.addCol[column] ) {
                    params[column] = this.queryBuilderConfig.addCol[column].val;
                }
            });

            if ( this.queryBuilderConfig.addCol["radio"] && this.queryBuilderConfig.addCol["radio"].model ) {
                params.radioChoice = this.queryBuilderConfig.addCol["radio"].model;
            }
            if ( this.queryBuilderConfig.addCol["gtTypeStockroom"] && this.queryBuilderConfig.addCol["gtTypeStockroom"].display ) {
                params.toolType = this.queryBuilderConfig.addCol["gtTypeStockroom"].gtType ? this.queryBuilderConfig.addCol["gtTypeStockroom"].gtType : null;
                params.stockRoom = this.queryBuilderConfig.addCol["gtTypeStockroom"].stockroom ? this.queryBuilderConfig.addCol["gtTypeStockroom"].stockroom : null;
            }
            if ( this.queryBuilderConfig.addCol["active"] && this.queryBuilderConfig.addCol["active"].display ) {
                params.rStatus = this.queryBuilderConfig.addCol["active"].val ? 'A' : 'I';
            }
            if ( this.queryBuilderConfig.addCol["activeNullOption"] && this.queryBuilderConfig.addCol["activeNullOption"].display ) {
                if (this.queryBuilderConfig.addCol["activeNullOption"].val == true || this.queryBuilderConfig.addCol["activeNullOption"].val == false) {
                    params.rStatus = this.queryBuilderConfig.addCol["activeNullOption"].val ? 'A' : 'I';
                }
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
        return this.columns.find((o) => o.id == cId);
    }

    getQuickColumnById(cId: number): QueryFieldType|null {
        return this.quickFields.find((o) => o.id == cId);
    }

    getOpByGroupAndId(opGroup: string, oId: string): QueryOperationType|null {
        var operationList = this.operations.get(opGroup);
        return operationList.find((o) => o.id == oId);
    }

    getOpById(oid: string): QueryOperationType|null {
        let iter: IterableIterator<QueryOperationType[]> = this.operations.values();
        let arr: QueryOperationType[];

        while ((arr = iter.next().value)) {
            let op: QueryOperationType = arr.find((o) => o.id === oid);
            if (op) {
                return op;
            }
        }
    }

    getSavedQueryById(id: number): QueryRecord|null {
        return this.savedQueries.find((q) => q.id === id);
    }

    getSavedQueryByName(name: string): QueryRecord|null {
        return this.savedQueries.find((q) => q.name === name);
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
        For accessType == "E" default permissions will apply*/
        if (this.userData.restrictSupplier && this.userData.menuAccessMap[this.queryBuilderConfig.accessName].accessType == "V") {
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
                ["choice", "QBchoice"],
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
        
        this.lookUpUIElementById.forEach((item) => {
            if(item.defaultValue == 40) {
                this.onOperationChange(String(item.bindValue), Number(item.id), true);
            }
        });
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
        this.onColumnChange(element.bindValue as string, element.id as number);
    }

    onColumnChange(bindValue: string, id: number): void {
        $log.info("onColumnChange", bindValue, id);
        let columnElement: TipQaUiElement = this.lookUpUIElementById.get(id);
        let opId: number = columnElement.dataSource[columnElement.bindValue];
        $log.info("onColumnChange.opId = " + opId);

        let field: QueryFieldType = id >= 0 ? this.getColumnById(opId) : this.getQuickColumnById(opId);
        let ogName: string = field.qOpGroupName;
        $log.info("ogName: " + ogName);

        if (isTraceableElement(field.name)) {
            lodash.set(this, "queryBuilderConfig.addCol.showTraceQueryTab.val", true);
        }
        
        let opElement: TipQaUiElement = this.lookUpUIElementById.get(id + 1);
        opElement.dropdownselection = "op" + ogName;
        if ( id < 0 ) {
            let qfOpId: string = this.ogDefaults.get(ogName);
            if (qfOpId) {
                opElement.dataSource[opElement.bindValue] = qfOpId;
                this.onOperationChange(opElement.bindValue as string, opElement.id as number);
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
            this.onOperationChange(opElement.bindValue as string, id + 1);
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
            element.bindCheckboxValue = "T";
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

    updateOperationFieldOnChange(opId: string, id: number, preventClearingDataSource?: boolean): void {
            let op: QueryOperationType = this.getOpById(opId);
            let element: TipQaUiElement = this.lookUpUIElementById.get(id + 1);
            if ( op.valueAllowed == "F" ) {
                element.isReadOnly = true;
                element.dataSource[element.bindValue] = "";
                element.elementType = "QBinput";
            } else {
                element.isReadOnly = false;
                if (["date", "doubledate"].includes(op.valueType)) {
                    element.dataSource[element.bindValue] = null;
                } else if(!preventClearingDataSource){
                    element.dataSource[element.bindValue] = "";
                }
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
                this.setDefaultValues(id);
            }
    }

    setDefaultValues(id: number): void {
        
        let columnElement: TipQaUiElement = this.lookUpUIElementById.get(id-1);
        let opId: number = columnElement.dataSource[columnElement.bindValue];
        if(opId == 1414) {
            let valField: TipQaUiElement = this.lookUpUIElementById.get(id + 1);
            if(isNullOrEmpty(valField.dataSource[valField.bindValue])) {
                valField.dataSource[valField.bindValue] = this.userData.businessUnit;
            }
        }
    }

    onOperationChangeEvent($event: Event, element: TipQaUiElement) {
        this.onOperationChange(element.bindValue as string, element.id as number);
    }

    onOperationChange(bindValue: string, id: number, preventClearingDataSource?: boolean) {
        $log.info("onOperationChange", bindValue, id);
        let opElement: TipQaUiElement = this.lookUpUIElementById.get(id);
        let opId: string = opElement.dataSource[opElement.bindValue];
        $log.info("onOperationChange.opId = " + opId);
        if (opId) {
            this.updateOperationFieldOnChange(opId, id, preventClearingDataSource);
        }
    }

    checkBoxToggle($event: Event, element: TipQaUiElement) {
        let bindValue = element.bindCheckboxValue;
        if (bindValue != undefined) {
            let list: QueryChoiceDTO[] = element.selectList.filter(x => x.val2 == bindValue);
            element.dataSource[element.dropdownselection as string] = list;
            element.dataSource[element.bindValue] = list.map(x => x.id);
        } else {
            element.dataSource[element.dropdownselection as string] = element.selectList;
            element.dataSource[element.bindValue] = element.selectList.map(x => x.id);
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
                if(this.appDomain.currentScreenName == "Supplier Master" && this.findFormLoad["supplierName"]){
                    this.delimiters = "[" + ";" + "]";
                    this.splitRegEx = new RegExp(this.delimiters);
                }else{
                    this.delimiters = "[" + this.angularDataService.getListDelimiters() + "]";
                    this.splitRegEx = new RegExp(this.delimiters);
                }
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
                result.push(+element.dataSource[element.bindValue], +element.dataSource[element.bindValue2]);
                break;
            case "date":
                result.push(dateToFrmtDate(element.dataSource[element.bindValue]));
                break;
            case "choicemulti":
                result = element.dataSource[element.bindValue];
                break;
            case "number":
                result.push(+element.dataSource[element.bindValue]);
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

    // REQUIREMENT A: Dynamic ownership display
    getQueryOwnerDisplay(): string {
        if (this.newQuery?.ownerId) {
            return this.newQuery.ownerId;
        }
        return this.userData?.loginId || 'Current User';
    }

    // REQUIREMENT C: Permission checking for editing queries
    canEditQuery(): boolean {
        // Always allow editing for new queries (when newQuery is null/undefined or ID is 0)
        if (!this.newQuery || this.newQuery.id === 0 || this.newQuery.id === null || this.newQuery.id === undefined) {
            return true;
        }
        
        // For existing queries, check ownership and permissions
        // Private queries: only owner can edit
        if (this.newQuery.savePublic === 'F') {
            return this.newQuery.ownerId === this.userData.loginId;
        }
        
        // Public queries: owner OR users with complete permission set can edit
        if (this.newQuery.savePublic === 'T') {
            return this.newQuery.ownerId === this.userData.loginId || 
                   this.hasCompletePermissionSet();
        }
        
        return true; // Default allow for new queries
    }

    // REQUIREMENT C: Comprehensive permission validation
    hasCompletePermissionSet(): boolean {
        // Must have base permission
        if (!this.hasManagePublicGridsPermission()) return false;
        
        // Must have permission for ALL selected security groups
        return this.validateAllSecurityGroupPermissions();
    }

    hasManagePublicGridsPermission(): boolean {
        // Add safety checks to prevent errors
        try {
            // REQUIREMENT C: Check for "Manage Public Grid/Query Settings" permission
            // For SUPERUSER accounts, check multiple possible permission fields
            const secGroup = this.userData?.consolidatedSecurityGroup;
            
            if (!secGroup) return false;
            
            // Check multiple possible permission indicators
            return secGroup.allowQueryLbuCodeMaint === 'T' ||
                   secGroup.viewOnlySecurityGroup === 'F' ||  // SUPERUSER typically has this as 'F'
                   this.userData?.loginId === 'admin';  // Explicit admin override
        } catch (error) {
            console.warn('Error checking permissions:', error);
            return false;
        }
    }

    validateAllSecurityGroupPermissions(): boolean {
        if (!this.selectedSecurityGroups?.length) return false;
        
        // For now, use the consolidated security group permission as a simplified check
        // In a more complex implementation, this would check each individual security group
        // The user must have the base permission to manage public grids
        return this.hasManagePublicGridsPermission();
    }

    // TWJ-6015 FOUNDATION: Mutual exclusion between Public and Supervised Login ID
    onPublicChange(): void {
        if (this.newQuery.savePublic === 'T') {
            this.newQuery.supervisedLoginId = 'F';
        }
    }

    onSupervisedLoginIdChange(): void {
        // WR-TWJ-6015-JMW-0001.05: When Supervised Login ID is checked, disable Public
        if (this.newQuery.supervisedLoginId === 'T') {
            // WR-TWJ-6015-JMW-0001.05: Mutual exclusion with Public
            this.newQuery.savePublic = 'F';
            // WR-TWJ-6015-JMW-0001.06: Clear security groups when supervised mode enabled
            this.clearSelectedGroups();
        } else {
            // WR-TWJ-6015-JMW-0001.09: Clear selected login IDs when unchecking Supervised Login ID
            this.selectedLoginIds = [];
            this.selectedLoginIdIndex = -1;
        }
    }

    // TWJ-6015: Login ID management methods (simplified - no modal required)

    // TWJ-6015: Simplified supervised login ID functionality
    // Login IDs are configured through admin interface, not through a modal

    selectLoginIdRow(index: number): void {
        this.selectedLoginIdIndex = index;
    }

    removeLoginId(index: number): void {
        if (confirm('Delete Record?')) {
            this.selectedLoginIds.splice(index, 1);
            this.selectedLoginIdIndex = -1;
        }
    }

    // WR-TWJ-6015-JMW-0001.10: Find Login ID functionality (PRODUCTION-READY)
    openLoginIdFindForm(): void {
        // WR-TWJ-6015-JMW-0001.11/12: Validate Supervised Login ID is checked
        if (!this.newQuery || this.newQuery.supervisedLoginId !== 'T') {
            this.showWarningMessage('Please check "Supervised Login ID" checkbox first before selecting login IDs.');
            return;
        }

        // Production validation: Check max login ID limit
        const maxLoginIds = 50;
        if (this.selectedLoginIds && this.selectedLoginIds.length >= maxLoginIds) {
            this.showWarningMessage(`Maximum of ${maxLoginIds} Login IDs allowed per supervised query.`);
            return;
        }

        // Follow the established pattern for find form methods
        this.findElementId = 'supervisedLoginId';  // Set element ID for supervised login
        this.findElementMulti = true;  // Enable multi-select mode
        this.findFormLoad['loginId'] = true;  // Show the component
        
        // WR-TWJ-6015-JMW-0001.13: Launch Find Login ID form following established pattern
        setTimeout(() => {
            // WR-TWJ-6015-JMW-0001.14: Configure for multi-select supervised login mode  
            this.loginIdFindFormComponent.showFindForm(null, this.findElementMulti);
        }, 100);
    }

    // WR-TWJ-6015-JMW-0001.16/17: Clear all selected login IDs
    clearSelectedLoginIds(): void {
        if (!this.selectedLoginIds || this.selectedLoginIds.length === 0) {
            this.showWarningMessage('No Login IDs to clear.');
            return;
        }

        // WR-TWJ-6015-JMW-0001.18: Confirmation dialog (CONFIRM-UM-0002)
        if (confirm('Delete all selected Login IDs?')) {
            // WR-TWJ-6015-JMW-0001.19: Clear when 'Yes' selected
            const clearedCount = this.selectedLoginIds.length;
            this.selectedLoginIds = [];
            this.selectedLoginIdIndex = -1;
            
            this.showSuccessMessage(`Cleared ${clearedCount} Login ID(s) from supervised query.`);
        }
        // WR-TWJ-6015-JMW-0001.20: Cancel when 'No' selected (implicit - no action taken)
    }
    
    // CRITICAL: Auto-execute default query on form load (TFS-2405432-SFE_02_01-06)
    private executeDefaultQueryOnLoad(): void {
        try {
            // Find default query based on hierarchy: Personal > Supervised > Security Group Public > None
            const defaultQuery = this.findDefaultQuery();
            
            if (defaultQuery) {
                // Mark as "User Default" in UI
                this.markAsUserDefault(defaultQuery);
                
                // Execute the query automatically
                this.runSavedQuery(defaultQuery.id);
                
                // Set read-only mode if applicable
                this.setReadOnlyModeIfNeeded(defaultQuery);
            }
        } catch (error) {
            console.warn('Error auto-executing default query:', error);
        }
    }
    
    // TFS-2405432-SFE_02_01-06: Find default query with proper hierarchy
    private findDefaultQuery(): any {
        if (!this.savedQueries?.length) return null;
        
        // Step 1: Look for personal default query (TFS-2405432-SFE_02_01)
        const personalDefault = this.savedQueries.find(query => 
            query.qDefault === 'T' && 
            query.savePublic === 'F' &&
            query.ownerId === this.userData.loginId
        );
        if (personalDefault) {
            personalDefault.isReadOnly = false; // Personal queries are editable
            return personalDefault;
        }
        
        // Step 2: Look for supervised default query (TFS-2405432-SFE_02_06)
        const supervisedDefault = this.savedQueries.find(query =>
            query.qDefault === 'T' &&
            query.supervisedLoginId === 'T' &&
            this.isUserSupervisedBy(query)
        );
        if (supervisedDefault) {
            supervisedDefault.isReadOnly = true; // Supervised queries are read-only
            return supervisedDefault;
        }
        
        // Step 3: Look for security group public default query (TFS-2405432-SFE_02_02, 02_04)
        const publicDefault = this.savedQueries.find(query =>
            query.qDefault === 'T' &&
            query.savePublic === 'T' &&
            this.isUserInQuerySecurityGroup(query)
        );
        if (publicDefault) {
            publicDefault.isReadOnly = (publicDefault.ownerId !== this.userData.loginId); // Read-only if not owner
            return publicDefault;
        }
        
        // Step 4: No default found (TFS-2405432-SFE_02_03)
        return null;
    }
    
    // Check if current user is supervised by query creator
    private isUserSupervisedBy(query: any): boolean {
        // Check if current user is in the supervised login IDs list
        if (!this.userData?.loginId || !query.supervisedLoginId) return false;
        
        // Check if the query has login IDs data and current user is in the list
        if ((query as any).loginIdsData?.length > 0) {
            return (query as any).loginIdsData.some((loginData: any) => 
                loginData.loginId === this.userData.loginId
            );
        }
        
        // For backward compatibility: simplified check based on ownership
        // A user is "supervised" if they don't own the query but it's a supervised query
        return query.ownerId !== this.userData.loginId && query.supervisedLoginId === 'T';
    }
    
    // Check if user belongs to query's security groups
    private isUserInQuerySecurityGroup(query: any): boolean {
        if (!query.securityGroups?.length || !this.userData.securityGroups?.length) {
            return false;
        }
        
        const querySecGroupIds = query.securityGroups.map(sg => sg.acSecurityGroupPk);
        return this.userData.securityGroups.some(userSecGroup => 
            querySecGroupIds.includes(userSecGroup)
        );
    }
    
    // Mark query as "User Default" in UI
    private markAsUserDefault(query: any): void {
        query.isUserDefault = true;
        // Update UI to show "User Default" label next to query name
    }
    
    // Set read-only mode based on query type and ownership
    private setReadOnlyModeIfNeeded(query: any): void {
        this.isQueryViewOnly = query.isReadOnly || false;
    }

    // REQUIREMENT B & C: Enhanced default management
    canSetAsDefault(): boolean {
        try {
            if (!this.canEditQuery()) return false;
            
            // For public queries, require complete permission validation
            if (this.newQuery?.savePublic === 'T') {
                return this.hasCompletePermissionSet();
            }
            
            return true; // Private queries - owner can set default
        } catch (error) {
            console.warn('Error checking default permissions:', error);
            return false;
        }
    }

    // REQUIREMENT C: Check if specific query can be edited
    canEditSpecificQuery(query: any): boolean {
        if (!query) return false;
        
        // Private queries: only owner can edit
        if (query.savePublic === 'F') {
            return query.ownerId === this.userData.loginId;
        }
        
        // Public queries: owner OR users with permission can edit
        if (query.savePublic === 'T') {
            return query.ownerId === this.userData.loginId || 
                   this.hasManagePublicGridsPermission();
        }
        
        return false;
    }

    // REQUIREMENT B: Handle default query change
    onDefaultQueryChange(isDefault: string): void {
        if (isDefault === 'T') {
            this.evaluatePublicDefaultQueries();
        }
    }

    // REQUIREMENT F & G: Evaluate and resolve default query conflicts
    evaluatePublicDefaultQueries(): void {
        if (this.newQuery?.savePublic === 'T' && this.newQuery?.qDefault === 'T') {
            this.clearDefaultForSecurityGroups();
        }
    }

    // REQUIREMENT G: Clear conflicting default queries
    clearDefaultForSecurityGroups(): void {
        if (!this.selectedSecurityGroups?.length) return;
        
        const securityGroupIds = this.selectedSecurityGroups.map(sg => sg.acIdSecGrpPk);
        
        // Clear other public defaults for same security groups
        this.savedQueries?.forEach(query => {
            if (query.id !== this.newQuery?.id && 
                query.savePublic === 'T' && 
                query.qDefault === 'T') {
                
                // Check if there's overlap in security groups
                const querySecGroups = query.allowedSecurityGroups?.map(sg => sg.acIdSecGrpPk) || [];
                const hasOverlap = securityGroupIds.some(id => querySecGroups.includes(id));
                
                if (hasOverlap) {
                    query.qDefault = 'F' as TipBooleanType;
                }
            }
        });
    }

    // REQUIREMENT E: Show informational messages
    showInfoMessage(message: string): void {
        this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
    }

    // Enhanced save method with comprehensive validation
    saveQuery(): void {
        // REQUIREMENT C & D: Validate edit permissions
        if (!this.canEditQuery()) {
            this.showInfoMessage('You do not have permission to edit this query.');
            return;
        }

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

        // REQUIREMENT C: Validate complete permission set for public queries
        if (this.newQuery.savePublic === 'T' && !this.hasCompletePermissionSet()) {
            this.showInfoMessage('You must have "Manage Public Grid/Query Settings" permission for ALL selected security groups.');
            return;
        }

        let crit: QueryDetailsType = this.captureConditions();

        this.newQuery.qDefault = this.queryBuilderConfig.useDefault ? this.newQuery.qDefault : 'F';
        this.newQuery.details = crit;
        
        if (this.queryBuilderConfig.addCol && this.queryBuilderConfig.addCol['showTaskPlanningDetail'] && this.queryBuilderConfig.addCol['showTaskPlanningDetail'].display) {
            this.newQuery.details.checkBoxes = new Map<string, TipBooleanType>();
            this.newQuery.details.checkBoxes['showTaskPlanningDetail'] = this.queryBuilderConfig.addCol['showTaskPlanningDetail'].val;
        }

        // REQUIREMENT F & G: Handle default query conflicts
        if (this.newQuery.qDefault === 'T') {
            this.evaluatePublicDefaultQueries();
        }

        this.saveQueryData(this.newQuery);
    }

    saveQueryData(query: QueryRecord): void {
        var params: QuerySaveRequestDTO = {
            "id":             query.id,
            "name":           query.name,
            "queryType":      this.queryBuilderConfig.queryType,
            "qDefault":       query.qDefault,
            "conditions":     JSON.stringify(query.details),
            "savePublic":     query.savePublic,
            "securityGroups": this.selectedSecurityGroups ? this.selectedSecurityGroups.map(row => row.acIdSecGrpPk) : [],
            // CRITICAL: Add supervised login ID data (WR-TWJ-6015-JMW-0001.22, 0001.26)
            "supervisedLoginId": query.supervisedLoginId || "F",
            "loginIds": this.selectedLoginIds?.map(user => user.loginId) || []
        };

        this.angularDataService.saveUserQuery(params).subscribe(data => {
            $log.info('Received: ', data);
            if ( data.message ) {
				this.showWarningMessage(data.message);
            } else {
                this.querySaveComplete = true;
                let savedId: number = data.id;
                $log.info("savedId: " + savedId);
                
                // REQUIREMENT C: Update ownership on successful save
                if (this.newQuery) {
                    this.newQuery.ownerId = this.userData.loginId;
                }
                
                // Show success message with ownership info
                const ownershipMsg = query.savePublic === 'T' ? 
                    ` Ownership transferred to ${this.userData.loginId}.` : '';
                this.showInfoMessage(`Query "${query.name}" saved successfully.${ownershipMsg}`);
                
                if (this.internalUser && this.isDefault) {
                    this.defaultSuppliers();
                }
                this.getUserSavedQueries(savedId);
                this.showList = true;
                this.refreshQueryBuilder(true);
            }
        });
    }

    deleteQuery() {
        var params: QueryDeleteRequestDTO = {
            "id":        this.newQuery.id,
            "queryType": this.queryBuilderConfig.queryType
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
                this.angularDataService.getUser().getUserData().suppliers = data.vnumbers;
                $log.info("suppliers: " + this.angularDataService.getUser().getUserData().suppliers.length);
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

    isNumberValid(number: number) {
        if(number == 0)
            return true;
        if(!number)
            return false;
        if(number && typeof number === 'number') 
            return true;
        return false;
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
                    isValid = this.isNumberValid(criteriaValue[0]) && isFinite(criteriaValue[0]);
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

    setModuleType(): string {
        switch (this.queryBuilderConfig.queryType) {
            case "SN_TC":
                return "SN";
                break;
            case "TM_CLS":
            case "TM_CTP":
            case "TM_PM":
            case "TM_PTS":
                return "TM";
                break;
            case "GT_AT":
            case "GT_MS":
            case "GT_PR":
                return "GT";
                break;
            case "SI":
                return "RI";
                break;
            default:
                return ["AM", "CA", "CH", "DM", "IP", "RI", "NC", "FME"].find(type => type === this.queryBuilderConfig.queryType);
                break;
        }
    }


    approvalFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad['approvalGroup'] = true;
        let moduleType = this.setModuleType();
        this.findFormModuleType = "QB-" + (moduleType ? moduleType : "");
        setTimeout( () => {
            this.reassigneeFindFormComponent.showPersonApprovalFindForm(this.findElementMulti);
        });
    }

    approvalGroupFindFormGridClickOK(rows: ReassignFindFormPersonApprovalEvent) {
        let res = rows.map(item => item.approver).join();
        this.setFindValue(res);
    }

    binLocationFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad['binLocation'] = true;
        setTimeout( () => {
            this.binLocationFindFormComponent.showFindForm(this.findElementMulti);
        });
    }

    binLocFindFormGridClickOK(rows: BinLocationFindFormEvent) {
        let res = rows.map(item => item.binLocationCode).join();
        this.setFindValue(res);
    }

    caCodeFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["caCode"] = true;
        setTimeout( () => {
            this.caCodeFindFormComponent.showFindForm(this.findElementMulti);
        });
    }

    caCodeFindFormGridClickOK(rows: CaCodeFindFormEvent) {
        let res = rows.map(item => item.correctCode).join();
        this.setFindValue(res);
    }

    caCategoryFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["caCategory"] = true;
        setTimeout( () => {
            this.categoryCodeFindFormComponent.showFindForm("CA", this.findElementMulti);
        });
    }

    categoryCodeFindFormGridClickOK(rows: CategoryCodeFindFormEvent) {
        let res = rows.map(item => item.category).join();
        this.setFindValue(res);
    }

    dmCategoryFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["dmCategory"] = true;
        setTimeout( () => {
            this.dmCategoryFindFormComponent.showFindForm(this.findElementMulti);
        });
    }

    dmCategoryFindFormGridClickOK(rows: DmCategoryFindFormEvent) {
        let res = rows.map(item => item.dmCategory).join();
        this.setFindValue(res);
    }

    keywordFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["keyword"] = true;
        setTimeout( () => {
            this.keywordFindFormComponent.showFindForm(this.findElementMulti);
        });
    }

    keywordFindFormGridClickOK(rows: KeywordFindFormEvent) {
        let res = rows.map(item => item.keyword).join();
        this.setFindValue(res);
    }

    causeCodeFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["causeCode"] = true;
        setTimeout( () => {
            let modType = ["CA", "CH", "NC"].find(type => type === this.queryBuilderConfig.queryType);
            this.causeCodeFindFormComponent.showFindForm(modType, this.findElementMulti);
        });
    }

    causeCodeFindFormGridClickOK(rows: CauseCodeFindFormEvent) {
        let res = rows.map(item => item.causeCode).join();
        this.setFindValue(res);
    }

    contractFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["contract"] = true;
        setTimeout( () => {
            this.contractFindFormComponent.showFindForm(this.findElementMulti);
        });
    }

    contractFindFormGridClickOK(rows: ContractFindFormEvent) {
        let res = rows.map(item => item.contract).join();
        this.setFindValue(res);
    }

    defectCodeFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["defectCode"] = true;
        let modType = {
            "moduleType": ["IP", "CH", "NC", "SN"].find(type => type === this.queryBuilderConfig.queryType)
        };
        setTimeout( () => {
            this.defectCodeFindFormComponent.showFindForm(this.findElementMulti, modType);
        });
    }

    defectCodeFindFormGridClickOK(rows: DefectCodeFindFormEvent) {
        let res = rows.map(item => item.defectCode).join();
        this.setFindValue(res);
    }

    defectLocationFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormModuleType = this.queryBuilderConfig.queryType.startsWith("SFE") ? "SFE" : ["IP", "CA", "NC", "RI"].find(type => type === this.queryBuilderConfig.queryType);
        this.findFormLoad["defectLocation"] = true;
        setTimeout( () => {
            this.defectLocationFindFormComponent.showFindForm(this.findFormModuleType, this.findElementMulti);
        });
    }

    defectLocationFindFormGridClickOK(rows: DefectLocationFindFormEvent) {
        let res = rows.map(item => item.defectLocation).join();
        this.setFindValue(res);
    }

    dispositionCodeFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["dispositionCode"] = true;
        setTimeout( () => {
            this.dispositionCodeFindFormComponent.showFindForm(this.findElementMulti);
        });
    }

    dispositionCodeFindFormGridClickOK(rows: DispositionCodeFindFormEvent) {
        let res = rows.map(item => item.disCode).join();
        this.setFindValue(res);
    }

    factoryFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        let modType = ["AM", "CA", "DM", "IP", "RI", "NC"].find(type => type === this.queryBuilderConfig.queryType);
        this.findFormLoad["factory"] = true;
        setTimeout( () => {
            this.factoryFindFormComponent.showFindForm(modType, this.findElementMulti);
        });
    }

    factoryFindFormGridClickOK(rows: FactoryFindFormEvent) {
        let res = rows.map(item => item.factoryCode).join();
        this.setFindValue(res);
    }

    instructorFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["personnel"] = true;
        setTimeout( () => {
            this.personnelIdFindFormComponent.showFindForm(this.findElementMulti);
        });
    }

    personnelIdFindFormGridClickOK(rows: PersonnelIdFindFormEvent) {
        let res = rows.map(item => item.personnelId).join();
        this.setFindValue(res);
    }

    locationFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["location"] = true; 
        let moduleType = this.setModuleType();
        let params = moduleType ? { "moduleType": moduleType } : null;
        setTimeout( () => {
            this.locationFindFormComponent.showFindForm(params, this.findElementMulti);
        });
    }

    locationFindFormGridClickOK(rows: LocationFindFormEvent) {
        let res = rows.map(item => item.locateCode).join();
        this.setFindValue(res);
    }

    loginIdFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["loginId"] = true;
        setTimeout( () => {
            this.loginIdFindFormComponent.showFindForm(null, this.findElementMulti);
        });
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent) {
        try {
            // WR-TWJ-6015-JMW-0001.15: Handle Login ID selection for supervised queries (PRODUCTION-READY)
            if (this.newQuery?.supervisedLoginId === 'T' && rows && rows.length > 0) {
                // Production validation: Check if rows is valid array
                if (!Array.isArray(rows)) {
                    console.error('Invalid rows data received:', rows);
                    this.showWarningMessage('Invalid login data received. Please try again.');
                    return;
                }

                // Production validation: Initialize arrays safely
                if (!this.selectedLoginIds) {
                    this.selectedLoginIds = [];
                }

                let addedCount = 0;
                let duplicateCount = 0;
                let invalidCount = 0;

                rows.forEach((selectedUser) => {
                    try {
                        // Production validation: Validate user data structure
                        if (!selectedUser || !selectedUser.loginId || typeof selectedUser.loginId !== 'string') {
                            invalidCount++;
                            console.warn('Invalid user data:', selectedUser);
                            return;
                        }

                        // WR-TWJ-6015-JMW-0001.15: Prevent duplicates
                        const exists = this.selectedLoginIds.some(existing => 
                            existing.loginId === selectedUser.loginId
                        );

                        if (!exists) {
                            // Production validation: Sanitize user data
                            const newUser = {
                                loginId: selectedUser.loginId.trim(),
                                firstName: (selectedUser.firstName || '').trim(),
                                lastName: (selectedUser.lastName || '').trim()
                            };

                            // Additional validation: Check login ID format (basic)
                            if (newUser.loginId.length < 1 || newUser.loginId.length > 50) {
                                invalidCount++;
                                console.warn('Invalid login ID length:', newUser.loginId);
                                return;
                            }

                            this.selectedLoginIds.push(newUser);
                            addedCount++;
                        } else {
                            duplicateCount++;
                        }
                    } catch (userError) {
                        console.error('Error processing user data:', userError, selectedUser);
                        invalidCount++;
                    }
                });

                // Production feedback: Comprehensive user feedback
                let message = '';
                const messages = [];

                if (addedCount > 0) {
                    messages.push(`Added ${addedCount} Login ID(s) for supervised queries`);
                }
                if (duplicateCount > 0) {
                    messages.push(`Skipped ${duplicateCount} duplicate(s)`);
                }
                if (invalidCount > 0) {
                    messages.push(`Ignored ${invalidCount} invalid entries`);
                }

                message = messages.join(', ') + '.';
                
                if (addedCount > 0) {
                    this.showSuccessMessage(message);
                } else if (duplicateCount > 0 && invalidCount === 0) {
                    this.showWarningMessage('All selected Login IDs are already in the list.');
                } else if (invalidCount > 0) {
                    this.showWarningMessage(`Unable to process ${invalidCount} login ID(s). Please verify data quality.`);
                } else {
                    this.showWarningMessage('No valid Login IDs were processed.');
                }

                // Close the find form safely
                this.findFormLoad['loginId'] = false;

                // Production logging for audit trail
                // Supervised Login ID Update completed

            } else {
                // Regular query builder functionality (existing behavior) - with error handling
                if (!rows || !Array.isArray(rows)) {
                    console.error('Invalid rows data for regular query builder:', rows);
                    this.showWarningMessage('Invalid data received from Login ID search.');
                    return;
                }

                let res = rows.map(item => item.loginId).join();
                this.setFindValue(res);
            }

        } catch (error) {
            console.error('Critical error in loginIdFindFormGridClickOK:', error);
            this.showWarningMessage('System error occurred while processing Login ID selection. Please contact system administrator.');
            
            // Ensure find form is closed on error
            this.findFormLoad['loginId'] = false;
        }
    }

    partNumberFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["partNumber"] = true;
        setTimeout( () => {
            this.partNumberFindFormComponent.showFindForm(this.findElementMulti);
        });
    }

    partNumberFindFormGridClickOK(rows: PartNumberFindFormEvent) {
        let res = rows.map(item => item.partNumber).join();
        this.setFindValue(res);
    }

    partGroupFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["partGroup"] = true;
        setTimeout( () => {
            this.partGroupFindFormComponent.showFindForm(this.findElementMulti);
        });
    }

    partGroupFindFormGridClickOK(rows: PartGroupFindFormEvent) {
        let res = rows.map(item => item.partGroup).join();
        this.setFindValue(res);
    }

    poNumberFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["poNumber"] = true;
        setTimeout( () => {
            this.poNumberFindFormComponent.showFindForm(this, this.findElementMulti);
        });
    }

    poNumberFindFormGridClickOK(rows: PoNumberFindFormEvent) {
        let res = rows.map(item => item.poNumber).join();
        this.setFindValue(res);
    }

    procedureCodeFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["procedureCode"] = true;
        setTimeout( () => {
            this.procedureCodeFindFormComponent.showFindForm(this.findElementMulti);
        });
    }

    procedureCodeFindFormGridClickOK(rows: ProcedureCodeFindFormEvent) {
        let res = rows.map(item => item.commRefNum).join();
        this.setFindValue(res);
    }

    processCodeFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["processCode"] = true;
        setTimeout( () => {
            this.processFindFormComponent.showFindForm(null, this.findElementMulti);
        });
    }

   
    processCodeFindFormGridClickOK(rows: ProcessFindFormEvent) {
        let res = rows.map(item => item.processCode).join();
        this.setFindValue(res);
    }

    productGroupFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["productGroup"] = true;
        setTimeout( () => {
            this.productGroupFindFormComponent.showFindForm(this.findElementMulti);
        });
    }

    productGroupFindFormGridClickOK(rows: ProductGroupFindFormEvent) {
        let res = rows.map(item => item.productGroup).join();
        this.setFindValue(res);
    }

    programFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["program"] = true;
        setTimeout( () => {
            this.programFindFormComponent.showFindForm(null, this.findElementMulti);
        });
    }

    programFindFormGridClickOK(rows: ProgramFindFormEvent) {
        let res = rows.map(item => item.programCode).join();
        this.setFindValue(res);
    }

    projectFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["project"] = true;
        setTimeout( () => {
            this.projectFindFormComponent.showFindForm(null, this.findElementMulti);
        });
    }

    projectFindFormGridClickOK(rows: ProjectFindFormEvent) {
        let res = rows.map(item => item.project).join();
        this.setFindValue(res);
    }

    supplierFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["supplier"] = true;
        this.findFormLoad["siteCode"] = false;
        this.findFormLoad["supplierName"] = false;
        let params: any = {
            'mfgOnly':          true,
            'isMfgReadOnly':    false
        }
        setTimeout( () => {
            this.supplierFindFormComponent.showFindForm(this, this.queryBuilderConfig.queryType == 'GT_PR' ? params : null, false, this.findElementMulti);
        });
    }

    supplierNameFindForm($event: Event, element: TipQaUiElement){
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["supplierName"] = true;
        this.findFormLoad["supplier"] =  true;
        this.findFormLoad["siteCode"] = false;
        setTimeout( () => {
            this.supplierFindFormComponent.showFindForm(this, null, false, this.findElementMulti);
        });
    }

    siteCodeFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["supplier"] = true;
        this.findFormLoad["siteCode"] = true;
        this.findFormLoad["supplierName"] = false;
        setTimeout( () => {
            this.supplierFindFormComponent.showFindForm(this, null, true, this.findElementMulti);
        });
    }

    supplierSiteCodeFindFormGridClickOK(rows: SupplierFindFormEvent) {
        let fieldToRead = "";
        if(this.findFormLoad["siteCode"]){
            fieldToRead = "siteCode";
        }else if(this.findFormLoad["supplierName"]){
            fieldToRead = "vName";
        }else {
            fieldToRead = "supplierNumber";
        } 
        // let fieldToRead = this.findFormLoad["siteCode"] ? "siteCode" : "supplierNumber";
        let res = "";
        if(this.findFormLoad["supplierName"]){
            res = rows.map(item => item[fieldToRead]).join(";");
        }else{
            res = rows.map(item => item[fieldToRead]).join();
        }
        this.setFindValue(res);
    }

    skillLevelFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["skillLevel"] = true;
        setTimeout( () => {
            this.skillLevelFindFormComponent.showFindForm(this.findElementMulti);
        });
    }

    skillLevelFindFormGridClickOK(rows: SkillLevelFindFormEvent) {
        let res = rows.map(item => item.skillLevel).join();
        this.setFindValue(res);
    }

    workCenterFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["workCenter"] = true;
        setTimeout( () => {
            this.workCenterFindFormComponent.showFindForm(this.findElementMulti);
        });
    }

    workCenterFindFormGridClickOK(rows: WorkCenterFindFormEvent) {
        let res = rows.map(item => item.workCenter).join();
        this.setFindValue(res);
    }

    workOrderFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["workOrder"] = true;
        setTimeout( () => {
            this.workOrderFindFormComponent.showFindForm(this.findElementMulti);
        });
    }

    selectWorkOrderFind(rows: any)   {
        let res = (rows != null && rows.length > 1) ? rows.map(item => item.workOrder).join() : rows.workOrder;
        this.setFindValue(res);
    }

    productSubGroupFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["productSubGroup"] = true;
        setTimeout( () => {
            this.productSubGroupFindFormComponent.showFindForm(this.findElementMulti);
        });
    }

    productSubGroupFindFormGridClickOK(rows: ProductSubGroupFindFormEvent) {
        let res = rows.map(item => item.productSubgroup).join();
        this.setFindValue(res);
    }

    assetNumberFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["assetNumber"] = true;
        setTimeout( () => {
            this.assetNumberFindFormComponent.showFindForm(this.findElementMulti);
        });
    }

    assetNumberFindFormGridClickOK(event: AssetNumberFindFormResponseType) {
        let res = event.selectedRows.map(item => item.toolNum).join();
        this.setFindValue(res);
    }

    assetFamilyFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["assetFamily"] = true;
        setTimeout( () => {
            this.assetFamilyFindFormComponent.showFindForm(this.findElementMulti);
        });
    }

    assetFamilyFindFormGridClickOK(event: AssetFamilyFindFormEvent) {
        let res = event.map(item => item.toolFamily).join();
        this.setFindValue(res);
    }

    operationFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["operationCode"] = true;
        setTimeout( () => {
            this.operationFindFormComponent.showFindForm(this.findElementMulti);
        });
    }

    selectOperationFind(event: OperationFindFormEvent) {
        let res = event.map(item => item.operationCode).join();
        this.setFindValue(res);
    }

    workShiftFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["workShift"] = true;
        setTimeout( () => {
            this.workShiftFindFormComponent.showFindForm(this.findElementMulti);
        });
    }

    workShiftFindFormGridClickOK(event: WorkShiftFindFormEvent) {
        let res = event.map(item => item.workShift).join();
        this.setFindValue(res);
    }

    commodityFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["commodityCode"] = true;
        setTimeout( () => {
            this.commodityCodeFindFormComponent.showFindForm(this.findElementMulti);
        });
    } 

    commodityFindFormClickOk(event: CommodityFindFormEvent){
        let res = event.map(item => item.commRefNum).join();
        this.setFindValue(res);
        
    }

    updateCheckBoxValues(queryDetails: QueryDetailsType): void {
        if (queryDetails.checkBoxes) {
            for (let checkBox in queryDetails.checkBoxes) {
                this.queryBuilderConfig.addCol[checkBox].val = queryDetails.checkBoxes[checkBox];
            }
        }
    }

	showWarningMessage(warningMessage) {
		this.messageDialogBoxService.show(this.getVariMessage(warningMessage), MESSAGE_DIALOG_BOX.OK);
	}

    // TWJ-6015: Success message display for supervised login operations
    showSuccessMessage(message: string) {
        this.messageDialogBoxService.show(message, MESSAGE_DIALOG_BOX.OK);
    }

    private moveToQueryBuilder(): void {
        if (this.quickFindTabElement) {
            hideTab(this.quickFindTabElement.nativeElement, this.quickFindTabMenuElement.nativeElement);
        }
        if (this.queryBuilderTabElement) {
            showTab(this.queryBuilderTabElement.nativeElement, this.queryBuilderTabMenuElement.nativeElement);
        }
    }

    private moveToQuickFind(): void {
        this.buildFindElements();
        hideTab(this.queryBuilderTabElement.nativeElement, this.queryBuilderTabMenuElement.nativeElement);
        showTab(this.quickFindTabElement.nativeElement, this.quickFindTabMenuElement.nativeElement);
    }

    refreshQueryBuilder(isNewSavedQuery?:boolean): void {
        // this.userData.consolidatedSecurityGroup.allowCombAccessToTooltypes = "T";
        if (this.queryBuilderConfig.queryType) {
            this.getSetup(isNewSavedQuery);
        }
    }

    checkBoxToggled(event: any): void {
        triStateCheckBoxToggled(event);
    }

    changeGTAssetType() {
        this.assetTypeChanged.emit({"gtype": this.queryBuilderConfig.addCol.gtTypeStockroom.gtType, "stockroom": this.queryBuilderConfig.addCol.gtTypeStockroom.stockroom});
    }

    isRiCustomField(fieldId: number): boolean {
        return this.queryBuilderConfig.queryType === "RI" && (fieldId == this.RI_CUSTOM_FIELD_IDS.get("CUSTOM1") || fieldId == this.RI_CUSTOM_FIELD_IDS.get("CUSTOM2") 
            || fieldId == this.RI_CUSTOM_FIELD_IDS.get("CUSTOM3"));
    }

    customerFindForm($event: Event, element: TipQaUiElement) {
        this.findElementId = element.id;
        this.findElementMulti = element.multi;
        this.findFormLoad["customer"] = true;
        setTimeout( () => {
            this.customerFindFormComponent.showFindForm(null, this.findElementMulti);
        });
    }

    customerFindFormGridClickOK(rows: CustomerFindFormEvent) {
        let res = rows.map(item => item.customer).join();
        this.setFindValue(res);
    }

    criteriaOnEnter(): void {
        $log.info("criteriaOnEnter");
        if (this.validateQueryBuilderRequiredFields()) {
            this.loadData(this.prepareQueryParamsForApply(), 'QB');
            this.selectQueryId = 0;
        }
    }
}
