import { Component, Input, Output, EventEmitter, AfterViewInit, input } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';import { map } from 'rxjs/operators';
import { ConditionalFormat } from 'src/sm_client/app/common/dataservice/domain/conditionalFormat.model';
import { ConditionalFormatEmailRecipientDTO } from 'src/sm_client/app/common/dataservice/dto/conditionalFormatEmailRecipientDTO.model';
import { ConditionalFieldItem, ConditionalFormatItem, ConditionFormatParamType, ConditionEditType, ConditionFormatEvent } from '../tip-condition-format.types';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import * as lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
  selector: 'tip-condition-format-list',
  templateUrl: './tip-condition-format-list.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TipTrueFalseValueDirective
    ],})
export class TipConditionFormatListComponent {
    @Input() isQueryViewOnly: boolean = false;
    @Input() moduleType: string = "";
    lang = input<Map<string, string>>();
    @Input() columns: ConditionalFieldItem[];
    @Output() add = new EventEmitter();
    @Output() edit = new EventEmitter<ConditionFormatParamType>();
    @Output() clone = new EventEmitter<ConditionalFormatItem>();
    @Output() hide = new EventEmitter();
    @Output() enable = new EventEmitter<ConditionalFormatItem>();
    @Output() onConditionUpdated = new EventEmitter<ConditionFormatEvent>();

    savedConditions: ConditionalFormatItem[] = [];
    currentCondition: ConditionalFormatItem = null;
    
    constructor(private tipSharedService: TipSharedService) {
    }

    populateConditionsList(list: ConditionalFormat[], recipientList:  Map<string, ConditionalFormatEmailRecipientDTO[]>): void {
        this.savedConditions = [];

        if (list && list.length > 0) {
            for (var item of list) {
                let condDetails = JSON.parse(item.conditions);
                let key = item.ownerId + "_" + item.moduleType + "_" + item.formatName;
                let conditionValue;

                var displayCondition = this.columns.filter((x) => condDetails.conditions.find((y) => x.id === y.columnValue));
                let arrayOfConditions = displayCondition.map((x) => x.name);

                if (displayCondition.length > 1) {
                    conditionValue = arrayOfConditions.join(",");
                } else {
                    conditionValue = displayCondition[0].name;
                }

                let tempCondition: ConditionalFormatItem = {
                    "formatName":          item.formatName,
                    "enabled":             item.enabled,
                    "fillColor":           item.fillColor,
                    "textColor":           item.textColor,
                    "sendEmail":           item.sendEmail,
                    "sendSms":             item.sendSms,
                    "recipients":          item.recipients,
                    "details":             condDetails,
                    "conditionValue":      conditionValue,
                    "conditionalFormatId": item.conditionalFormatId,
                    "notifiTemplt":        item.notifiTemplt
                };

                tempCondition.recipientList = recipientList && recipientList[key] ? recipientList[key] : [];
                this.savedConditions.push(tempCondition);
            }
        }
    }

    getFormattingConditions(): ConditionalFormatItem[] {
        return this.savedConditions;
    }
    
    hasMessage(condition: ConditionalFormatItem): boolean {
        return condition && (condition.sendEmail == 'T' || condition.sendSms == 'T');
    }

    okClicked(): void {
        this.hide.emit();
    }

    addClicked(): void {
        this.add.emit();
    }

    enableCondition(condition: ConditionalFormatItem, index: number): void {
        this.enable.emit(condition);
        // clear other checks
        if (condition.enabled == 'T') {
            for (let i = 0 ; i < this.savedConditions.length; i++) {
                if (index != i && this.savedConditions[i].enabled == 'T') {
                    this.savedConditions[i].enabled = 'F';
                }
            }
        }
    }

    editCondition(condition: ConditionalFormatItem, type: ConditionEditType): void {
        this.edit.emit({"condition": condition, "type": type});
    }
    
    cloneCondition(condition: ConditionalFormatItem): void {
        this.clone.emit(condition);
    }

    removeCondition(condition: ConditionalFormatItem): void {
        // TODO: Fix hlog usage - $log.info("removeCF: ", condition);
        this.currentCondition = lodash.cloneDeep(condition);
        showModal("#deleteConditionModal");
    }

    deleteCondition(): void {
        hideModal("#deleteConditionModal");
        var params = {
            "formatName": this.currentCondition.formatName,
            "moduleType": this.moduleType,
        };
        this.tipSharedService.angularDataService.deleteConditionalFormat(params).pipe(map(response => response.body)).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("deleteConditionalFormat: ", data);
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.populateConditionsList(data.list, data.recipientList);
                this.onConditionUpdated.emit({"conditionList": this.savedConditions});
            }
        });
    }

    getSavedConditionByName(name: string) {
        return this.savedConditions.find((c) => c.formatName == name);
    }

    deleteCancel() {
        hideModal("#deleteConditionModal");
    }

    trackByIndex = (i: number) => i;
}
