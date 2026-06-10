import { Component, Input, Output, EventEmitter, AfterViewInit, OnInit, ViewChild, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import { ConditionalFormatEmailRecipientDTO } from 'src/sm_client/app/common/dataservice/dto/conditionalFormatEmailRecipientDTO.model';
import { ConditionalFieldItem, ConditionalFormatItem, ConditionFormatColumnSrcType, ConditionFormatConditionType, ConditionFormatDetailsType, ConditionFormatParamType } from '../tip-condition-format.types';
import * as lodash from 'lodash';
import moment from 'moment';
import { GRID_CONTAINERS_GENERIC_NAMES, EMAIL_TEMPLATE_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from '../../grid/grid.component';
import { GridHelper } from '../../grid/gridHelper.util';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipGridColumn, TipGridConfig } from '../../grid/grid.types';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { NotificationTemplateFindFormComponent, NotificationTemplateFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/notificationTemplateFindForm/notificationTemplateFindForm.component';
import { dateToFrmtDate, dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { QueryBuilderRowType, RelationSrcType, ValueSourceType, OperationSourceType, QueryOperationType } from '../../query-builder/query-builder.types';
import { TipQaUiElement, TipQaUiElementId } from '../../tip-qa-ui/tip-qa-ui.types';
import { TipQaUiComponent } from '../../tip-qa-ui/tip-qa-ui.component';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { ConditionalFormatSetupResultDTO } from 'src/sm_client/app/common/dataservice/dto/conditionalFormatSetupResultDTO.model';
import { QueryChoiceDTO } from 'src/sm_client/app/common/dataservice/dto/queryChoiceDTO.model';
import { getListDelimiters } from 'src/sm_client/app/utils/tipUtils';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { DxColorBoxModule } from 'devextreme-angular/ui/color-box';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
  selector: 'tip-condition-format-detail',
  templateUrl: './tip-condition-format-detail.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DxColorBoxModule,
        TipTrueFalseValueDirective,
        LoginIdFindFormComponent,
        NotificationTemplateFindFormComponent,
        TipQaUiComponent
    ],})
export class TipConditionFormatDetailComponent implements AfterViewInit, OnInit {
    @Input() moduleType: string = "";
    lang = input<Map<string, string>>();
	conditionFormatParams: ConditionFormatParamType;
    @Output() cancel = new EventEmitter();
    @Output() save = new EventEmitter<ConditionalFormatItem>();

    conditionFormatEmailGridContainer: string;
    conditionFormatEmailGridGenericName: string;
	conditionFormatEmailGridConfig: TipGridConfig<ConditionalFormatEmailRecipientDTO>;
	emailRecipientList: ConditionalFormatEmailRecipientDTO[];
	currentSelectedRecipientRecord: ConditionalFormatEmailRecipientDTO;
	cancelDisable: boolean;
	deleteDisable: boolean;
    savedConditions: ConditionalFormatItem[] = [];
	conditionFormatTemplate: string;
	userData: any;
	originalEmailRecipient: ConditionalFormatEmailRecipientDTO[];
	currentCondition: ConditionalFormatItem = {};
	showMessage: boolean;
	currChanged: boolean;
	fillOn: boolean;
	textOn: boolean;
	rows: QueryBuilderRowType[];
	rowCounter: number;
	counter: number;
	level: number;
    conditionView: TipQaUiElement[] = [];
	relSrc: RelationSrcType = {};
	colSrc: ConditionFormatColumnSrcType = {};
	valSrc: ValueSourceType = {};
	opSrc: OperationSourceType = {};
	lookUpUIElementById: Map<string | number, TipQaUiElement>;
	column: TipQaUiElement;
	operation: TipQaUiElement;
	criteria: TipQaUiElement;
    ogDefaults: Map<string, string> = new Map<string, string>(); 
    columns: ConditionalFieldItem[] = [];
    operations: Map<string, QueryOperationType[]> = new Map<string, QueryOperationType[]>(); 
    isNew: boolean = false;
    index: number;

    @ViewChild('conditionFormatEmailGrid') conditionFormatEmailGrid: GridComponent;
	conditionFormatEmailGridHelper: GridHelper;
    
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
	@ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(element);
    }
    notificationTemplateFindForm = new LazyLoadedChildHelper<NotificationTemplateFindFormComponent>();
    @ViewChild(NotificationTemplateFindFormComponent) set causeCorrectiveFindFormInit(element: NotificationTemplateFindFormComponent) {
        this.notificationTemplateFindForm.componentSetter(element);
    }

    constructor(private tipSharedService: TipSharedService) {
        this.conditionFormatEmailGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CONDITION_FORMAT_EMAIL_LIST_GRID_CONTAINER;
        this.conditionFormatEmailGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CONDITION_FORMAT_EMAIL_LIST_GENERIC_NAME;
		this.conditionFormatTemplate = EMAIL_TEMPLATE_NAMES.CONDITIONAL_FORMAT_EMAIL_TEMPLATE_MODULE_TYPE;
        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
        this.columns = [];
        this.isNew = false;
        this.currChanged = false;
        this.cancelDisable = true;
    }

    ngOnInit(): void {

    }

    ngAfterViewInit(): void {
		this.conditionFormatEmailGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.conditionFormatEmailGridContainer, 
            this.conditionFormatEmailGridGenericName, this.conditionFormatEmailGrid.getGridInstance());

		this.conditionFormatEmailGridConfig = this.getConditionFormatEmailGridConfig();
		this.emailRecipientList = [
		];
        this.buildRelations();
    }

	activate(conditionFormatParams: ConditionFormatParamType): void {
        this.conditionFormatParams = conditionFormatParams;
        this.columns = this.conditionFormatParams.columns;
        this.colSrc.columns = this.columns;
		switch(this.conditionFormatParams.function) {
			case 'edit':
				this.editCondition(this.conditionFormatParams.condition, this.conditionFormatParams.type);
				break;
			case 'add':
				this.newCondition();
				break;
			case 'clone':
				this.cloneCondition(this.conditionFormatParams.condition);
				break;

		}
       
        if(this.conditionFormatEmailGrid.getGridInstance().getSelectedRowKeys().length <= 0) {
            this.deleteDisable = true;
        }
	}

    buildRelations() {
        this.relSrc.relations = [];
        this.relSrc.relations.push({ "id": "OR", "name": this.lang()?.["ANY_MET"] });
        this.relSrc.relations.push({ "id": "AND", "name": this.lang()?.["ALL_MET"] });
    }

    getConditionFormatEmailGridConfig(): TipGridConfig<ConditionalFormatEmailRecipientDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.conditionFormatEmailGridContainer);
        gridConfig.columns = this.getConditionFormatEmailGridColumns();
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 200;

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            superOnContentReady(e);
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.currentSelectedRecipientRecord = e.data;
                this.cancelDisable = false;
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            if(e.component.getSelectedRowKeys().length > 0) {
                this.deleteDisable = false;
                this.currentSelectedRecipientRecord = this.emailRecipientList.filter(item => item.loginId === e.component.getSelectedRowKeys()[0].loginId)[0];
            }
        };

        return gridConfig;
    }

    getConditionFormatEmailGridColumns(): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'loginId',
                "caption":   this.lang()?.["LOGIN_ID"]
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   this.lang()?.["FIRST_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   this.lang()?.["LAST_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'deptNum',
                "caption":   this.lang()?.["DEPARTMENT_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   this.lang()?.["REVISED_BY"]
            },
            {
                "dataType":  'date',
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   this.lang()?.["DATE_REVISED"]
            }

        ];
        return columns;
    }

	cancelCondition(): void {
		this.cancel.emit();
	}

    saveCondition(): void {
        this.save.emit(this.currentCondition);
    }

    notificationTemplateGridClickOK(template: NotificationTemplateFindFormEvent): void {
        if (template) {
            this.currentCondition.notifiTemplt = template.description;
        }
    }

    openNotificationTemplateFindForm(): void {
		this.notificationTemplateFindForm.loadComponent().then(element => {
            element.showFindForm(false);
        });
    }

    openLoginFindForm(multipleType: boolean): void {
		this.loginIdFindForm.loadComponent().then(element => {
            element.showFindForm(null, multipleType);
        });
    }

    loginIdFindFormGridClickOK(selectedRowData: LoginIdFindFormEvent): void {
        if (selectedRowData && selectedRowData.length > 0) {
            for (let item of selectedRowData) {
                let available = this.emailRecipientList
                    .findIndex(login => login.loginId === item.loginId) > -1;
                if (!available) {
                    item.revisedBy = this.userData.loginId;
                    this.tipSharedService.angularDataService.getCurrentDBTime().subscribe(data => {
                        let currentDbDate = null;
                        if (data.message) {
                            currentDbDate = new Date();
                        } else {
                            currentDbDate = moment(data.currentDate, "MM/DD/YYYY HH:mm:ss.SSS").toDate();
                        }
                        item.dateRevised = dateToFrmtDateDetailedWithoutAmPm(currentDbDate);
                        this.emailRecipientList.push(item);
                        this.cancelDisable = false;
                    });
                }
            }
        }
    }

    openRecipientDeleteConfirmModal(): void {
        showModal("#recipientDeleteConfirmModal");
    }

    closeRecipientDeleteConfirmModal(): void {
        hideModal("#recipientDeleteConfirmModal");
    }

    deleteSelectedRecipientRecord(): void {
        hideModal("#recipientDeleteConfirmModal");
        this.emailRecipientList = this.emailRecipientList.filter(item => item.loginId !== this.currentSelectedRecipientRecord.loginId);
        if (!this.emailRecipientList.length) {
            this.deleteDisable = true;
        } else {
            setTimeout(() => {
                this.conditionFormatEmailGrid.getGridInstance().selectRowsByIndexes([0]);
            },1000);
        }
    }

    cancelChangeLoginIdList(): void {
        this.emailRecipientList = lodash.cloneDeep(this.originalEmailRecipient);
        this.cancelDisable = true;
        if (!this.emailRecipientList.length) {
            this.deleteDisable = true;
        } else {
            setTimeout(() => {
                this.conditionFormatEmailGrid.getGridInstance().selectRowsByIndexes([0]);
            },1000);
        }
    }

    getDefaultNotificationTemplate(moduleType: string): string {
        let enabledList = [ "SN", "TCM_INVENTORY_MASTER", "TCM_VIEW_TRANSACTION", "TCM_VIEW_ALLOCATION" ];
        return enabledList.includes(moduleType) ? EMAIL_TEMPLATE_NAMES.CONDITIONAL_FORMAT_DEFAULT_EMAIL_TEMPLATE_DESC_SFE : "";
    }

    newCondition(): void {
        // TODO: Fix hlog usage - $log.info("addCondition");
        this.currentCondition = {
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
        this.showMessage = false;
        this.currChanged = false;
        this.fillOn = this.currentCondition.fillColor ? true : false;
        this.textOn = this.currentCondition.textColor ? true : false;
    }

    editCondition(condition: ConditionalFormatItem, type: string): void {
        // TODO: Fix hlog usage - $log.info("editCF: ", condition);
        this.showMessage = (type == "gears" ? false : true);
        this.currentCondition = lodash.cloneDeep(condition);
        this.prepareUIFields(this.currentCondition);
        this.emailRecipientList = this.currentCondition.recipientList ? this.currentCondition.recipientList : [];
        this.originalEmailRecipient = lodash.cloneDeep(this.emailRecipientList);
        this.isNew = false;
        this.currChanged = false;
        this.fillOn = this.currentCondition.fillColor ? true : false;
        this.textOn = this.currentCondition.textColor ? true : false;
    }

    cloneCondition(condition: ConditionalFormatItem): void {
        // TODO: Fix hlog usage - $log.info("editCF: ", condition);
        this.currentCondition = lodash.cloneDeep(condition);
        this.currentCondition.formatName = "";
        this.emailRecipientList = condition.recipientList;
        this.fillOn = this.currentCondition.fillColor ? true : false;
        this.textOn = this.currentCondition.textColor ? true : false;
        this.prepareUIFields(this.currentCondition);
        this.showMessage = false;
        this.isNew = true;
        this.currChanged = false;
    }

    addGroup(row?: QueryBuilderRowType): void {
        // TODO: Fix hlog usage - $log.info("addGroup: ", row);
        if (row) {
            let rowIndex = this.rows.findIndex(function (item) {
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
            // first group for empty query
            this.conditionView = [];
            this.counter = 1;
            this.rowCounter = 1;
            this.rows = [];
            this.level = 0;
            let newRow = this.buildGroupRow("AND", 0);
            this.rows.push(newRow);
            this.newCriteriaRow(newRow.level, 1);
        }
        this.currChanged = true;
    }

    buildGroupRow(relate: string, level: number): QueryBuilderRowType {
        let keyName = "relation" + this.rowCounter;
        this.relSrc[keyName] = relate;
        let row: QueryBuilderRowType = {};
        row.id = this.rowCounter;
        row.type = "group";
        row.level = level;
        row.elements = [];
        let rowElement: TipQaUiElement = {
            "elementType":       "QBdropdown",
            "isRequired":        false,
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSource":        this.relSrc,
            "dropdownselection": "relations",
            "bindValue":         keyName,
            "width":             'col-xs-12 col-sm-9 col-md-6'
        };
        row.elements.push(rowElement);
        this.conditionView.push(rowElement);
        return row;
    }

    newCriteriaRow(level: number, rowIndex: number): void {
        // TODO: Fix hlog usage - $log.info('newCriteriaRow:counter: ', this.counter);
        this.rowCounter++;
        let columnField: TipQaUiElement = {
            "id":                this.counter++,
            "elementType":       "QBdropdownOper",
            "isRequired":        false,
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSourceName":    "colsrc",
            "dataSource":        this.colSrc,
            "dropdownselection": "columns",
            "bindValue":         "column" + this.rowCounter,
            "width":             'col-xs-12 col-sm-6 col-md-3',
            "ngChangeEvent": 	 this.onColumnChange.bind(this)
        };
        this.clearBindValueFromDataSource(columnField);
        this.conditionView.push(columnField);

        let operationField: TipQaUiElement = {
            "id":                this.counter++,
            "elementType":       "QBdropdownOper",
            "isRequired":        false,
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSource":        this.opSrc,
            "dropdownselection": "",
            "bindValue":         "operation" + this.rowCounter,
            "width":             'col-xs-12 col-sm-6 col-md-3',
            "ngChangeEvent": 	 this.onOperationChange.bind(this)
        };
        this.clearBindValueFromDataSource(operationField);
        this.conditionView.push(operationField);

        let criteriaField: TipQaUiElement  = {
            "id":             this.counter++,
            "elementType":    "QBinput",
            "isVisible":      true,
            "isReadOnly":     false,
            "isRequired":     false,
            "drawRedBorder":  false,
            "dataSource":     this.valSrc,
            "bindValue":      "criteria" + this.rowCounter,
            "displayLabelID": "BLANK",
            "width":          'col-xs-12 col-sm-6 col-md-3'
        };
        this.clearBindValueFromDataSource(criteriaField);
        this.conditionView.push(criteriaField);

        let row: QueryBuilderRowType = {};
        row.id = this.rowCounter;
        row.level = level;
        row.elements = [];
        row.elements.push(columnField);
        row.elements.push(operationField);
        row.elements.push(criteriaField);
        this.rows.splice(rowIndex, 0, row);

        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap([ this.conditionView ]);
        // TODO: Fix hlog usage - $log.info('newCriteriaRow:counter: ', this.counter);
    }

    clearBindValueFromDataSource(element: TipQaUiElement) {
        if (element && element.dataSource && element.bindValue) {
            delete element.dataSource[element.bindValue];
        }
    }

    prepareUIFields(condition: ConditionalFormatItem) {
        this.column = {
            "elementType":       "QBdropdownOper",
            "displayLabelID":    "BLANK",
            "isRequired":        false,
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSource":    	 this.colSrc,
            "dropdownselection": "columns",
            "width":             'col-xs-12 col-sm-6 col-md-3',
            "ngChangeEvent": 	 this.onColumnChange.bind(this)
        };
        this.operation = {
            "elementType":       "QBdropdownOper",
            "displayLabelID":    "BLANK",
            "isRequired":        false,
            "isVisible":         true,
            "isReadOnly":        false,
            "dataSource":    	 this.opSrc,
            "width":             'col-xs-12 col-sm-6 col-md-3',
            "ngChangeEvent": 	 this.onOperationChange.bind(this)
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

        this.conditionView = [];
        this.counter = 1;
        this.rowCounter = 0;
        this.rows = [];
        this.level = 0;
        this.processGroup(condition.details, 0);

        this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap([ this.conditionView ]);
    }

    onOperationChange(event?: Event, element?: TipQaUiElement): void {
		let bindValue = element.bindValue;
		let id = element.id;
        // TODO: Fix hlog usage - $log.info("onOperationChange", bindValue, id);
        let menu = this.lookUpUIElementById.get(id);
        let oid = menu.dataSource[menu.bindValue];
        // TODO: Fix hlog usage - $log.info("onOperationChange.oid = " + oid);
        if (oid) {
            let op = this.getOpById(oid);
            var element = this.lookUpUIElementById.get(id as number + 1);
            element.dataSource[element.bindValue] = "";
            if (op.valueAllowed == "F") {
                element.isReadOnly = true;
                element.elementType = "QBinput";
            } else {
                element.isReadOnly = false;
                switch (op.valueType) {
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

    onColumnChange(event?: Event, element?: TipQaUiElement): void {
		let bindValue = element.bindValue;
		let id = element.id;
        // TODO: Fix hlog usage - $log.info("onColumnChange", bindValue, id);
        let menu = this.lookUpUIElementById.get(id);
        let oid = menu.dataSource[menu.bindValue];
        // TODO: Fix hlog usage - $log.info("onColumnChange.oid = " + oid);
        let field = this.getColumnById(oid);

        let ogName = field.opGroupName;
        // TODO: Fix hlog usage - $log.info("ogName: " + ogName);
        let opmenu = this.lookUpUIElementById.get(id as number + 1);
        opmenu.dropdownselection = "op" + ogName;
        let opId = this.ogDefaults[ogName];
        if (opId) {
            opmenu.dataSource[opmenu.bindValue] = opId;
            this.onOperationChange(event, element);
            return;
        }

        let valField = this.lookUpUIElementById.get(id as number + 2);
        valField.elementType = "QBinput";
        valField.defaultValue = "";
        valField.dataSource[valField.bindValue] = "";
        this.currChanged = true;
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

    getColumnById(cId: string): ConditionalFieldItem|null {
        return this.columns.find((o) => o.id == cId);
    }

    processGroup(group: ConditionFormatDetailsType, level: number): void {
        this.rowCounter++;
        if (!group.relation) {
            group.relation = "AND";
        }
        this.rows.push(this.buildGroupRow(group.relation, level));
        group.conditions.forEach((item) => {
            this.rowCounter++;
            if (item.hasOwnProperty("conditions")) {
                // group
                this.processGroup(item as ConditionFormatDetailsType, level + 1);
            } else {
                // criteria
				item = item as ConditionFormatConditionType;
                this.rowCounter++;
                // TODO: Fix hlog usage - $log.info("columnValue: " + item.columnValue);
                let columnField = lodash.cloneDeep(this.column);
                columnField.id = this.counter++;
                columnField.bindValue = "column" + this.rowCounter;
                columnField.defaultValue = item.columnValue;
                columnField.dataSource = this.colSrc;
                columnField.dataSource[columnField.bindValue] = columnField.defaultValue;
                columnField.ngChangeEvent = (bindValue, id) => {
                    this.onColumnChange(bindValue, id);
                };

                let opGroup = "";
                if (item.columnValue) {
                    let field = this.getColumnById(item.columnValue);
                    opGroup = "op" + field.opGroupName;
                }
                // TODO: Fix hlog usage - $log.info("prepareUIFields opGroup: " + opGroup);

                let operationField = lodash.cloneDeep(this.operation);
                operationField.id = this.counter++;
                operationField.dropdownselection = opGroup;
                operationField.bindValue = "operation" + this.rowCounter;
                operationField.defaultValue = String(item.operationValue);
                operationField.dataSource = this.opSrc;
                operationField.dataSource[operationField.bindValue] = operationField.defaultValue;
                operationField.ngChangeEvent = (bindValue, id) => {
                    this.onOperationChange(bindValue, id);
                };

                let op: QueryOperationType = { "valueType": "" };
                if (item.operationValue) {
                    op = this.getOpById(item.operationValue as string);
                }
                if (!op) {
                    op = { "valueType": "" };
                }
                // TODO: Fix hlog usage - $log.info("prepareUIFields op: " + op);

                let criteriaField = lodash.cloneDeep(this.criteria);
                criteriaField.id = this.counter++;
                criteriaField.bindValue = "criteria" + this.rowCounter;
                criteriaField.dataSource = this.valSrc;
                switch (op.valueType) {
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
                switch (op.valueType) {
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
                        if ( op.valueAllowed == "T") {
                            criteriaField.defaultValue = item.criteriaValue[0] ? new Date(item.criteriaValue[0]) : null;
                        } else {
                            criteriaField.defaultValue = null;
                        }
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                    default:
                        if (op.valueAllowed == "T") {
                            criteriaField.defaultValue = item.criteriaValue[0];
                        } else {
                            criteriaField.defaultValue = "";
                        }
                        criteriaField.dataSource[criteriaField.bindValue] = criteriaField.defaultValue;
                        break;
                }
                if (item.criteriaValue) {
                    // TODO: Fix hlog usage - $log.info("criteriaValue.length: " + item.criteriaValue.length);
                }

                let row: QueryBuilderRowType = {};
                row.id = this.rowCounter;
                row.level = level;
                row.elements = [];
                row.elements.push(columnField);
                row.elements.push(operationField);
                row.elements.push(criteriaField);
                this.rows.push(row);

                this.conditionView.push(columnField);
                this.conditionView.push(operationField);
                this.conditionView.push(criteriaField);
            }
        });
    }

    deleteCondition(id: TipQaUiElementId): void {
        var index = -1;
        var i;
        for (i in this.conditionView) {
            if (this.conditionView[i].id == id) {
                index = i;
                break;
            }
        }

        if (index !== -1) {
            for (var j = index - 2; j <= index; j++) {
                if (this.conditionView[j].dataSource && this.conditionView[j].bindValue) {
                    delete this.conditionView[j].dataSource[this.conditionView[j].bindValue];
                }
            }
            this.conditionView.splice(index - 2, 3);
        }
    }

    deleteSingleElement(id: TipQaUiElementId): void {
        let j = this.conditionView.findIndex(function (item) {
            return item.id == id;
        });
        if (j >= 0) {
            if (this.conditionView[j].dataSource && this.conditionView[j].bindValue) {
                delete this.conditionView[j].dataSource[this.conditionView[j].bindValue];
            }
            this.conditionView.splice(j, 1);
        }
    }

    removeCriteria(row: QueryBuilderRowType): void {
        // TODO: Fix hlog usage - $log.info("removeCriteria: ", row);
        let rowIndex = this.rows.findIndex((item) => item.id === row.id);
        let level = row.level;
        this.rows.splice(rowIndex, 1);
        let id = row.elements[2].id;
        this.deleteCondition(id);
        // am I last in group?
        if (level > 0) {
            if (this.rows.length == rowIndex) {
                // was last row in query
                rowIndex--;
                if (this.rows[rowIndex].type == "group") {
                    // we were the last criteria in the group, remove the group
                    this.deleteSingleElement(this.rows[rowIndex].elements[0].id);
                    this.rows.splice(rowIndex, 1);
                }
            } else {
                // we're in the middle somewhere
                if (this.rows[rowIndex].type == "group") {
                    // see if previous row is criteria
                    rowIndex--;
                    if (this.rows[rowIndex].type == "group") {
                        // we were the last in group, delete group
                        this.deleteSingleElement(this.rows[rowIndex].elements[0].id);
                        this.rows.splice(rowIndex, 1);
                    }
                } else {
                    // row at same level?
                    if (this.rows[rowIndex].level != level) {
                        // step back and see if it's a criteria
                        rowIndex--;
                        if (this.rows[rowIndex].type == "group") {
                            // we're the last in group, delete group
                            this.deleteSingleElement(this.rows[rowIndex].elements[0].id);
                            this.rows.splice(rowIndex, 1);
                        }
                    }
                }
            }
        }
    }

    setChanged() {
        this.currChanged = true;
    }

    fillColor() {
        if (this.fillOn) {
            this.currentCondition.fillColor = "#FFFFFF";
        } 
        this.setChanged();
    }

    textColor() {
        if (this.textOn) {
            this.currentCondition.textColor = "#000000";
        } else {
        }
        this.setChanged();
    }

    getSpace(row: QueryBuilderRowType): object {
        return {'margin-left.px': row.level * 20};
    }

    initSetup(setupParams: ConditionalFormatSetupResultDTO) {
                // ops
        for (let item of setupParams.operations) {
            let newOperation: QueryOperationType = {
                "id":         item.id,
                "name":       this.lang()?.[item.displayKey],
                "qOpGroupName": item.opGroupName,
                "valueAllowed": item.valueAllowed,
                "valueType":    item.valueType
            };
            if (this.operations.get(item.opGroupName)) {
                this.operations.get(item.opGroupName).push(newOperation);
            } else {
                this.operations.set(item.opGroupName, [newOperation]);
            }
            // default?
            if (item.opGroupName.startsWith("text")) {
                if (item.displayKey == "TEXT_WHICH_CONTAINS") {
                    this.ogDefaults.set(item.opGroupName, item.id);
                }
            } else if (item.opGroupName.startsWith("date")) {
                if (item.displayKey == "DATE_IS_ON") {
                    this.ogDefaults.set(item.opGroupName, item.id);
                }
            } else if (item.opGroupName.startsWith("num")) {
                if (item.displayKey == "EQUALS") {
                    this.ogDefaults.set(item.opGroupName, item.id);
                }
            } else if (item.opGroupName.startsWith("tcmDate")) {
                if (item.displayKey == "DAYS_REMAINING") {
                    this.ogDefaults.set(item.opGroupName, item.id);
                }
            } else {
                if (item.displayKey == "TEXT_CONTAINED_IN_LIST") {
                    this.ogDefaults.set(item.opGroupName, item.id);
                }
            }
            // push selection choices into valsrc
            if (item.choices) {
                let myOptName = "op" + item.id;
                let choices = [];
                for (let choice of item.choices) {
                    let newSelect: QueryChoiceDTO = {
                        "id": choice.id
                    };
                    if (choice.name && choice.name.length > 0) {
                        newSelect.name = this.lang()?.[choice.name] ? this.lang()?.[choice.name] : choice.name;
                    } else {
                        newSelect.name = choice.id;
                    }
                    choices.push(newSelect);
                }
                this.valSrc[myOptName] = choices;
            }
        }
        //push the maps into opsrc
        this.operations.forEach((val, key) => {
            let name = "op" + key;
            this.opSrc[name] = val;
        });
    }

    captureGroup(row: QueryBuilderRowType): ConditionFormatDetailsType {
        let cc: ConditionFormatDetailsType = {};
        cc.relation = row.elements[0].dataSource[row.elements[0].bindValue];
        cc.conditions = [];
        this.index++;
        this.captureCriteria(cc.conditions, row.level);
        return cc;
    }

    captureCriteria(carr: (ConditionFormatDetailsType | ConditionFormatConditionType)[], cl: number): void {
        for (this.index; this.index < this.rows.length; this.index++) {
            let row = this.rows[this.index];
            let tc = null;
            if (row.type == 'group') {
                tc = this.captureGroup(row);
                carr.push(tc);
            } else if (row.level == cl) {
                tc = this.captureRow(row);
                carr.push(tc);
            } else {
                this.index--;
                break;
            }
        }
    }

    captureValue(element: TipQaUiElement, op: QueryOperationType): any[] {
        let result = [];
        switch (op.valueType) {
            case "listtext": {
                let str = element.dataSource[element.bindValue];
                // TODO: Fix hlog usage - $log.info("str: " + str);
                let temp = str.split(this.getSplitRegExp());
                temp.forEach((s) => {
                    // TODO: Fix hlog usage - $log.info("s: " + s);
                    if (s.trim()) {
                        result.push(s.trim());
                    }
                });
                break;
            }
            case "doubledate": {
                result.push(dateToFrmtDate(element.dataSource[element.bindValue]));
                result.push(dateToFrmtDate(element.dataSource[element.bindValue2]));
                break;
            }
            case "doublenumber": {
                result.push(element.dataSource[element.bindValue]);
                result.push(element.dataSource[element.bindValue2]);
                break;
            }
            case "date": {
                result.push(dateToFrmtDate(element.dataSource[element.bindValue]));
                break;
            }
            case "choicemulti": {
                result = element.dataSource[element.bindValue];
                break;
            }
            case "number": {
                result.push(Number(element.dataSource[element.bindValue]));
                break;
            }
            default: {
                result.push(element.dataSource[element.bindValue]);
                break;
            }
        }
        return result;
    }

    captureRow(row: QueryBuilderRowType): ConditionFormatConditionType {
        let tempCondition: ConditionFormatConditionType = {};
        row.elements.forEach((element, index) => {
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
                    let op = this.getOpById(tempCondition.operationValue as string);
                    if (op.valueAllowed == "T") {
                        tempCondition[key] = this.captureValue(element, op);
                    }
                    break;
                }
                default:
                    break;
            }
        });
        return tempCondition;
    }

    captureConditions(): ConditionFormatDetailsType {
        // TODO: Fix hlog usage - $log.info("captureConditions");

        let tc = null;
        this.index = 0;
        let row = this.rows[0];
        if (row.type == 'group') {
            tc = this.captureGroup(row);
        }
        return tc;
    }

    getSplitRegExp(): RegExp {
        let delim: string = "[" + getListDelimiters() + "]";
        return new RegExp(delim);
    }

    validateConditionRequiredFields(): boolean {
        // TODO: Fix hlog usage - $log.info("validateCFRequiredFields");
        let isValid = true;
        let dateRegExp = new RegExp('^[01]\\d/[0123]\\d/\\d\\d\\d\\d$');
        // TODO: Fix hlog usage - $log.info("validate dateRegExp: " + dateRegExp);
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
                // TODO: Fix hlog usage - $log.info("columnValue: " + columnValue);
                let operationValue = row.elements[1].dataSource[row.elements[1].bindValue];
                // TODO: Fix hlog usage - $log.info("operationValue: " + operationValue);

                if (!columnValue) {
                    isValid = false;
                    break;
                }
                if (!operationValue) {
                    isValid = false;
                    break;
                }
                let operation = this.getOpById(operationValue);
                let criteriaValue = this.captureValue(row.elements[2], operation);
                // TODO: Fix hlog usage - $log.info("criteriaValue: " + criteriaValue);
                if (operation.valueAllowed == "T") {
                    if (!criteriaValue || criteriaValue.length == 0) {
                        isValid = false;
                        break;
                    }
                    switch (operation.valueType) {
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
            } //for each criteria row
        } catch (e) {
            // TODO: Fix hlog usage - $log.info("catch block");
            isValid = false;
        }

        if (!isValid) {
            // this.assingViewDataSources(this.criticalView, this.quantityView, this.standardView, this.adminDrawerView);
            // let combinedArrayOfAllSection = [this.criticalView, this.quantityView, this.standardView, this.adminDrawerView];
            // this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            this.tipSharedService.messageDialogBoxService.show("ENTER_REQUIRED_FIELDS", MESSAGE_DIALOG_BOX.OK);
        }

        if (critCount == 0) {
            isValid = false;
            this.tipSharedService.messageDialogBoxService.show("QUERY_CRIT_REQUIRED", MESSAGE_DIALOG_BOX.OK);
        }

        return isValid;
    }

    getEmailRecipientList(): ConditionalFormatEmailRecipientDTO[] {
        return this.emailRecipientList;
    }

    addCriteria(row: QueryBuilderRowType): void {
        // TODO: Fix hlog usage - $log.info("addCriteria: ", row);
        let rowIndex = this.rows.findIndex((item) => item.id === row.id);
        rowIndex++;
        this.newCriteriaRow(row.level, rowIndex);
    }
}// Missing CommonModule export
