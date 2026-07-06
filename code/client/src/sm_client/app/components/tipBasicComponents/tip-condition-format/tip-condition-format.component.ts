import { Component, Input, Output, EventEmitter, AfterViewInit, ViewChild, ElementRef, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import { map } from 'rxjs/operators';
import { ConditionalFieldItem, ConditionalFormatItem, ConditionFormatColumn, ConditionFormatParamType, ConditionFormatConditionType, ConditionFormatDetailsType, ConditionFormatEvent } from './tip-condition-format.types';
import { hideModal, makeModalResizableAndDraggable, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { ConditionalFormatSetupResultDTO } from 'src/sm_client/app/common/dataservice/dto/conditionalFormatSetupResultDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipConditionFormatDetailComponent } from './tip-condition-format-detail/tip-condition-format-detail.component';
import { TipConditionFormatListComponent } from './tip-condition-format-list/tip-condition-format-list.component';
import { ConditionalFormatListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/conditionalFormatListRequestDTO.model';
import { ConditionalFormatEmailRecipientDTO } from 'src/sm_client/app/common/dataservice/dto/conditionalFormatEmailRecipientDTO.model';
import { RowPreparedEvent } from "devextreme/ui/data_grid";
import { CONDITIONAL_FORMAT_COLUMN_MAP, CONDITIONAL_FORMAT_OPERATION_GROUPS } from './tip-condition-format.enums';
import moment from 'moment';
import { dateToFrmtDate, frmtDateToDate } from 'src/sm_client/app/utils/dateUtils';
import { getVariMessage } from 'src/sm_client/app/utils/tipUtils';
import { FeatureFlagService } from 'src/sm_client/app/common/featureFlag/featureFlag.service';
import { FeatureFlagKeys } from 'src/sm_client/app/common/featureFlag/feature-flag-keys';

@Component({
  selector: 'tip-condition-format',
  templateUrl: './tip-condition-format.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipConditionFormatDetailComponent,
        TipConditionFormatListComponent
    ],})
export class TipConditionFormatComponent implements AfterViewInit {
    lang = input<Map<string, string>>();
    @Input() isQueryViewOnly: boolean;
    @Input() moduleType: string;
    @Input() currentDate: Date;
    @Output() onContentReady = new EventEmitter<ConditionFormatEvent>();
    @Output() onConditionUpdated = new EventEmitter<ConditionFormatEvent>();
	userData: any;
	showList: boolean = true;
	setupParams: ConditionalFormatSetupResultDTO;
	columns: ConditionalFieldItem[] = [];
    isNew: boolean;
    warningMessage: string;
    @ViewChild('conditionFormatModal', { static: true }) conditionFormatModal: ElementRef;
	@ViewChild(TipConditionFormatDetailComponent) conditionFormatDetailComponent: TipConditionFormatDetailComponent;
    @ViewChild(TipConditionFormatListComponent) conditionFormatListComponent: TipConditionFormatListComponent;

    constructor(private tipSharedService: TipSharedService, private featureFlagService: FeatureFlagService) {
        this.userData = this.tipSharedService.angularDataService.getUser().getUserData();
    }

	ngAfterViewInit(): void {
		this.activate();
	}

    activate(): void {
		makeModalResizableAndDraggable(this.conditionFormatModal.nativeElement);
    }

	getSetup(): void {
        let params = {
            "moduleType": this.moduleType
        };
        this.tipSharedService.angularDataService.getConditionalFormatSetup(params).pipe(map(response => response.body)).subscribe(data => {
            if (data.message) {
                this.showWarningModal(data.message);
            } else {
                this.setupParams = data;
				for (let item of this.setupParams.fields) {
                    let newColumn: ConditionalFieldItem = {
                        "id":           item.id,
                        "name":         this.lang()?.[item.displayKey],
                        "opGroupName":  item.opGroupName
                    };
                    this.columns.push(newColumn);
                }

				this.conditionFormatDetailComponent.initSetup(this.setupParams);
                this.getSavedConditions();
            }
        });
    }

    getSavedConditions(): void {
        let params: ConditionalFormatListRequestDTO = {
            "moduleType": this.moduleType
        };
        this.tipSharedService.angularDataService.getConditionalFormatList(params).pipe(map(response => response.body)).subscribe(data => {
            if (data.message) {
                hideModal(this.conditionFormatModal.nativeElement);
                this.showWarningModal(data.message);
            } else {
                this.conditionFormatListComponent.populateConditionsList(data.list, data.recipientList);
                if (this.onContentReady) {
                    this.onContentReady.emit({"conditionList": this.conditionFormatListComponent.getFormattingConditions()});
                }
            }
        });
    }

    cancelCondition(): void {
        this.showList = true;
        this.isNew = false;
    }

    saveCondition(condition: ConditionalFormatItem): void {
        if (!condition.formatName) {
            this.showWarningModal("FORMAT_NAME_REQUIRED");
            return;
        }
        let existingCondition = this.conditionFormatListComponent.getSavedConditionByName(condition.formatName);

        if (existingCondition && this.isNew) {
            this.showWarningModal("FORMAT_NAME_EXISTS");
            return;
        }

        if (!this.conditionFormatDetailComponent.validateConditionRequiredFields()) {
            return;
        }

        let crit = this.conditionFormatDetailComponent.captureConditions();

        condition.details = crit;

        this.saveConditionData(condition, this.conditionFormatDetailComponent.getEmailRecipientList(),);
    }

    saveConditionData(condition: ConditionalFormatItem, recipientList: ConditionalFormatEmailRecipientDTO[]): void {
        var params = {
            "isNew":               this.isNew,
            "formatName":          condition.formatName,
            "moduleType":          this.moduleType,
            "enabled":             condition.enabled,
            "fillColor":           condition.fillColor,
            "textColor":           condition.textColor,
            "sendEmail":           condition.sendEmail,
            "sendSms":             condition.sendSms,
            "recipients":          condition.recipients,
            "conditions":          JSON.stringify(condition.details),
            "recipientList":       this.conditionFormatDetailComponent.getEmailRecipientList(),
            "conditionalFormatId": condition.conditionalFormatId,
            "notifiTemplt":        condition.notifiTemplt
        };

        this.tipSharedService.angularDataService.saveConditionalFormat(params).pipe(map(response => response.body)).subscribe(data => {
            // TODO: Fix hlog usage - $log.info('saveConditionalFormat: ', data);
            if (data.message) {
                this.showWarningModal(data.message);
            } else {
                this.conditionFormatListComponent.populateConditionsList(data.list, data.recipientList);
                if (this.onConditionUpdated) {
                    this.onConditionUpdated.emit({"conditionList": this.conditionFormatListComponent.getFormattingConditions()});
                }
                this.showList = true;
                this.isNew = false;
            }
        });
    }
    
    enableCondition(condition: ConditionalFormatItem): void {
        this.isNew = false;
        this.saveConditionData(condition, condition.recipientList);
    }

    addCondition(): void {
        let conditionFormatParams = {
            "function": "add",
            "columns":  this.columns 
        }
        this.isNew = true;
        this.showList = false;
        this.conditionFormatDetailComponent.activate(conditionFormatParams);
    }

    hideModal(): void {
        hideModal(this.conditionFormatModal.nativeElement);
    }

    editCondition(editParams: ConditionFormatParamType): void {
        let conditionFormatParams = {
            ...editParams,
            "function": "edit",
            "columns":  this.columns 

        };
        this.showList = false;
        this.conditionFormatDetailComponent.activate(conditionFormatParams);
    }

    cloneCondition(condition: ConditionalFormatItem): void {
        let conditionFormatParams = {
            "condition":    condition,
            "function":     "clone",
            "columns":  this.columns
        }
        this.isNew = true;
        this.showList = false;
        this.conditionFormatDetailComponent.activate(conditionFormatParams);
    }

    setupConditionFormat() {
        this.getSetup();
    }
    
    openConditionFormat() {
        showModal(this.conditionFormatModal.nativeElement);
    }
    
    doesTextCriteriaMatch(crit: ConditionFormatConditionType, value: any): boolean {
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
    
    doesTcmDateCriteriaMatch(crit: ConditionFormatConditionType, value: any): boolean {
        if (!this.featureFlagService.isEnabled(FeatureFlagKeys.CONDITIONFORMAT_TCM_SFE_DATE_CRITERIA)) {
            return this.doesTcmDateCriteriaMatchPreFix(crit, value);
        }
        let arr = crit.criteriaValue;
        let operation = crit.operationValue;

        // Blank / Not Blank operators don't depend on criteria value
        if (operation == "ISBLANK2") {
            return !value;
        }
        if (operation == "ISNOTBLANK") {
            return !!value;
        }

        if (!value || !arr || arr.length === 0) {
            return false;
        }

        let today = moment(this.currentDate ? this.currentDate : new Date()).startOf('day');
        let rowDate = moment(frmtDateToDate(value)).startOf('day');

        if (operation == "DAYREMAIN") {
            let val = arr[0];
            let dayRemain = rowDate.diff(today, 'days');
            if (val == 0) {
                return dayRemain < (val as number);
            } else {
                return dayRemain <= (val as number);
            }
        }

        let first = arr[0];
        let second = arr.length >= 2 ? arr[1] : null;

        switch (operation) {
            case "DATEON":
                return rowDate.isSame(moment(frmtDateToDate(first as string)).startOf('day'), 'day');
            case "DATEBEFORE":
                return rowDate.isBefore(moment(frmtDateToDate(first as string)).startOf('day'), 'day');
            case "DATEAFTER":
                return rowDate.isAfter(moment(frmtDateToDate(first as string)).startOf('day'), 'day');
            case "DATEBETWEEN": {
                let firstD = moment(frmtDateToDate(first as string)).startOf('day');
                let secondD = moment(frmtDateToDate(second as string)).startOf('day');
                return rowDate.isSameOrAfter(firstD, 'day') && rowDate.isSameOrBefore(secondD, 'day');
            }
            case "DATEINLAST": {
                let n = Number(first);
                let start = today.clone().subtract(n, 'days');
                return rowDate.isSameOrAfter(start, 'day') && rowDate.isSameOrBefore(today, 'day');
            }
            case "DATEINNEXT": {
                let n = Number(first);
                let end = today.clone().add(n, 'days');
                return rowDate.isSameOrAfter(today, 'day') && rowDate.isSameOrBefore(end, 'day');
            }
            case "DATEBEFORERANGE": {
                let x = Number(first);
                let y = Number(second);
                let start = today.clone().subtract(x, 'days');
                let end = today.clone().subtract(y, 'days');
                return rowDate.isSameOrAfter(start, 'day') && rowDate.isSameOrBefore(end, 'day');
            }
            case "DATEAFTERRANGE": {
                let x = Number(first);
                let y = Number(second);
                let start = today.clone().add(x, 'days');
                let end = today.clone().add(y, 'days');
                return rowDate.isSameOrAfter(start, 'day') && rowDate.isSameOrBefore(end, 'day');
            }
            case "DATEAROUNDRANGE": {
                let x = Number(first);
                let y = Number(second);
                let start = today.clone().subtract(x, 'days');
                let end = today.clone().add(y, 'days');
                return rowDate.isSameOrAfter(start, 'day') && rowDate.isSameOrBefore(end, 'day');
            }
        }
        return false;
    }

    /** Bug 2303907: pre-fix behavior, kept for feature-flag rollback. Only DAYREMAIN was supported. */
    private doesTcmDateCriteriaMatchPreFix(crit: ConditionFormatConditionType, value: any): boolean {
        let arr = crit.criteriaValue;
        if (value && crit.criteriaValue) {
            for (let i = 0; i < arr.length; i++) {
                let val = arr[i];
                if (crit.operationValue == "DAYREMAIN") {
                    let currentDbDate = moment(this.currentDate).startOf('day');
                    let expirationDate = moment(frmtDateToDate(value)).startOf('day');
                    let dayRemain = expirationDate.diff(currentDbDate, 'days');

                    if (val == 0) {
                        return dayRemain < (val as number);
                    } else {
                        return dayRemain <= (val as number);
                    }
                }
            }
        }
        return false;
    }

    doesFmSegmentTypeMatch(crit: ConditionFormatConditionType, value: any): boolean {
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
    
    doesEventTypeMatch(crit: ConditionFormatConditionType, value: any): boolean {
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
    
    doesControlTypeMatch(crit: ConditionFormatConditionType, value: any): boolean {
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
    
    doesDateTypeMatch(crit: ConditionFormatConditionType, value: any): boolean {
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
    
    doesTransactionTypeMatch(crit: ConditionFormatConditionType, value: any): boolean {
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
    
    doesNumericCriteriaMatch(crit: ConditionFormatConditionType, value: any): boolean {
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

    doesEscDateCriteriaMatch(crit: ConditionFormatConditionType, value: any): boolean  {
        if (value) {
            value = dateToFrmtDate(value);
            return this.nextEscDateProcess(value, crit.operationValue, crit.criteriaValue);
        } else {
            return false;
        }
    }

    nextEscDateProcess(lval: string, compare: string, rarr: (string | number)[]): boolean {
        let res = false;
        for (let i = 0; i < rarr.length; i++) {
            let val = rarr[i];
            this.currentDate = new Date();
            this.currentDate.setHours(0, 0, 0, 0);
            let currentDate = moment(dateToFrmtDate(this.currentDate));
            let expirationDate = moment(dateToFrmtDate(lval)).toDate();
            let updatedDate = currentDate.add(val, 'days').toDate();
            switch (compare) {
                case "EQUALS2":
                    if (currentDate.add(val, 'days').isSame(expirationDate, 'day')) {
                        return true;
                    }
                    break;
                case "NOTEQ2":
                    if (!currentDate.add(val, 'days').isSame(expirationDate, 'day')) {
                        return true;
                    }
                    break;
                case "GTEQ2":
                    if (updatedDate <= expirationDate) {
                        return true;
                    }
                    break;
                case "LTEQ2":
                    if (updatedDate >= expirationDate ) {
                        return true;
                    }
                    break;
                default:
                    break;
            }
        }
        return res;
    }

    doesListCriteriaMatch(crit: ConditionFormatConditionType, value: any): boolean {
        if (value) {
            let obj = (crit.criteriaValue as string[]).find((o) => o == value);
            switch (crit.operationValue) {
                case "INLIST6":
                case "INLIST7":
                    if (obj) {
                        return true;
                    } else {
                        return false;
                    }
                case "NOTINLIST6":
                case "NOTINLIST7":
                    if (obj) {
                        return false;
                    } else {
                        return true;
                    }
                default:
                    break;
            }
        }
        return false;
    }
    
    doesCriteriaMatch(crit: ConditionFormatConditionType, value: any, operationGroup: string): boolean {
        if (value && value instanceof Array) {
            for (let val of value) {
                if (this.doesCriteriaMatch(crit, val, operationGroup)) {
                    return true;
                }
            }
            return false;
        } else {
            switch (operationGroup) {
                case CONDITIONAL_FORMAT_OPERATION_GROUPS.text:
                    return this.doesTextCriteriaMatch(crit, value);
                case CONDITIONAL_FORMAT_OPERATION_GROUPS.tcmDate:
                    return this.doesTcmDateCriteriaMatch(crit, value);
                case CONDITIONAL_FORMAT_OPERATION_GROUPS.numeric:
                    return this.doesNumericCriteriaMatch(crit, value);
                case CONDITIONAL_FORMAT_OPERATION_GROUPS.fmSegmentType:
                    return this.doesFmSegmentTypeMatch(crit, value);
                case CONDITIONAL_FORMAT_OPERATION_GROUPS.eventType:
                    return this.doesEventTypeMatch(crit, value);
                case CONDITIONAL_FORMAT_OPERATION_GROUPS.controlType:
                    return this.doesControlTypeMatch(crit, value);
                case CONDITIONAL_FORMAT_OPERATION_GROUPS.date:
                    return this.doesDateTypeMatch(crit, value);
                case CONDITIONAL_FORMAT_OPERATION_GROUPS.transactionType:
                    return this.doesTransactionTypeMatch(crit, value);
                case CONDITIONAL_FORMAT_OPERATION_GROUPS.escDate:
                    return this.doesEscDateCriteriaMatch(crit, value);
                case CONDITIONAL_FORMAT_OPERATION_GROUPS.list:
                    return this.doesListCriteriaMatch(crit, value);
                default:
                    break;
            }
        }
    }
    
    processFormatCriteria<T>(crit: ConditionFormatConditionType, data: T, getterMap: Map<string, Function>, conditionalFormatMap: Map<string, ConditionFormatColumn>): boolean {
        let getter = getterMap.get(crit.columnValue);
        let criteriaDefinition: ConditionFormatColumn = conditionalFormatMap.get(crit.columnValue);
    
        return (getter && criteriaDefinition && criteriaDefinition.operation) ?
            this.doesCriteriaMatch(crit, getter(data), criteriaDefinition.operation) :
            false;
    }
    
    processFormatGroup<T>(group: ConditionFormatDetailsType, data: T, getterMap: Map<string, Function>, conditionalFormatMap: Map<string, ConditionFormatColumn>): boolean {
        let relation = group.relation;
        let conditions = group.conditions;
        for (let i = 0; i < conditions.length; i++) {
            let obj = conditions[i];
            let res: boolean;
            if (obj.hasOwnProperty("conditions")) {
                res = this.processFormatGroup(obj as ConditionFormatDetailsType, data, getterMap, conditionalFormatMap);
            } else {
                res = this.processFormatCriteria(obj as ConditionFormatConditionType, data, getterMap, conditionalFormatMap);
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
     * @param {RowPreparedEvent} e row details that passed in GridConfig.onRowPrepared, must contain rowType, data and rowElement attributes
     * @param {Map<String, *>} getterMap a map that will contain the getter for each different type of condition/criteria available for that condition format setup
     * @param {string} conditionalFormatMapKey the string key to the information, specially the operation for each different type of condition/criteria available for that condition format setup. General value can be {operation: 'type'}
     */
    formatGridRows<T>(e: RowPreparedEvent<T>, getterMap: Map<string, Function>, conditionalFormatMapKey: string)  {
        let formattingConditions = this.conditionFormatListComponent.getFormattingConditions();
        let styleApplied = {
          background: "",
          textColor: ""
        };
        let conditionalFormatMap = CONDITIONAL_FORMAT_COLUMN_MAP.get(conditionalFormatMapKey);
        if ( e && e.rowType == 'data' && getterMap && conditionalFormatMap && formattingConditions) {
            formattingConditions
                .filter(cf => cf.enabled == 'T' && (cf.fillColor || cf.textColor) && this.processFormatGroup(cf.details, e.data, getterMap, conditionalFormatMap))
                .forEach( cf => {
                    //If condition conflicts with each other than later condition will override previous condition
                    if (cf.fillColor) {
                        e.rowElement.style.background = cf.fillColor;
                        e.rowElement.classList.remove("dx-row-alt");
                        styleApplied.background = cf.fillColor;
                    }
                    if (cf.textColor) {
                        e.rowElement.style.color = cf.textColor;
                        styleApplied.textColor = cf.textColor;
                    }
                });
        }
        return styleApplied;
    }
    
    conditionUpdated($event: ConditionFormatEvent) {
        this.onConditionUpdated.emit($event);
    }

    hideWarningModal() {
        hideModal("#cfWarningMess");
    }

    showWarningModal(message: string) {
        this.warningMessage = this.lang()?.[message] ? this.lang()?.[message] : message;
        showModal("#cfWarningMess");
    }
}// Missing CommonModule export
