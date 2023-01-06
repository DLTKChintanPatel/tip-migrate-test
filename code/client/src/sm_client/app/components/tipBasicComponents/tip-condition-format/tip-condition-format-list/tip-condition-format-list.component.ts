import { Component, Input, Output, EventEmitter, AfterViewInit} from '@angular/core';
import $log from 'hlog';
import { map } from 'rxjs/operators';
import { ConditionalFormatListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/conditionalFormatListRequestDTO.model';
import { ConditionalFormat } from 'src/sm_client/app/common/dataservice/domain/conditionalFormat.model';
import { ConditionalFormatEmailRecipientDTO } from 'src/sm_client/app/common/dataservice/dto/conditionalFormatEmailRecipientDTO.model';
import { ConditionalFieldItem, ConditionalFormatItem, ConditionFormatEditType } from '../tip-condition-format.types';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import lodash from 'lodash';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { MESSAGE_DIALOG_BOX } from '../../../common/enums-angular';

@Component({
  selector: 'tip-condition-format-list',
  templateUrl: './tip-condition-format-list.html'
})
export class TipConditionFormatListComponent implements AfterViewInit {
    @Input() isQueryViewOnly: boolean = false;
    @Input() moduleType: string = "";
    @Input() lang: Map<string, string>;
    @Input() columns: ConditionalFieldItem[];
    @Output() add = new EventEmitter();
    @Output() edit = new EventEmitter<ConditionFormatEditType>();
    @Output() clone = new EventEmitter<ConditionalFormatItem>();
    @Output() hide = new EventEmitter();
    @Output() enable = new EventEmitter<ConditionalFormatItem>();

    savedConditions: ConditionalFormatItem[] = [];
    currentCondition: ConditionalFormatItem = null;
    
    constructor(private tipSharedService: TipSharedService) {
    }

    ngAfterViewInit(): void {
        this.getSavedCF();
    }

    getSavedCF(): void {
        let params: ConditionalFormatListRequestDTO = {
            "moduleType": this.moduleType
        };
        this.tipSharedService.angularDataService.getConditionalFormatList(params).pipe(map(response => response.body)).subscribe(data => {
            $log.info("getConditionalFormatList: ", data);
            if (data.message) {
                this.hide.emit();
                this.tipSharedService.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.populateCFList(data.list, data.recipientList);
            }
        });
    }

    populateCFList(list: ConditionalFormat[], recipientList:  Map<string, ConditionalFormatEmailRecipientDTO[]>): void {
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

                tempCondition.recipientList = recipientList && recipientList.has(key) ? recipientList.get(key) : [];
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

    editCondition(condition: ConditionalFormatItem, type: string): void {
        this.edit.emit({"condition": condition, "type": type});
    }
    
    cloneCondition(condition: ConditionalFormatItem): void {
        this.clone.emit(condition);
    }

    removeCondition(condition: ConditionalFormatItem): void {
        $log.info("removeCF: ", condition);
        this.currentCondition = lodash.cloneDeep(condition);
        showModal("deleteConditionModal");
    }

    deleteCondition(): void {
        var params = {
            "formatName": this.currentCondition.formatName,
            "moduleType": this.moduleType,
        };
        this.tipSharedService.angularDataService.deleteConditionalFormat(params).pipe(map(response => response.body)).subscribe(data => {
            $log.info("deleteConditionalFormat: ", data);
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.populateCFList(data.list, data.recipientList);
            }
        });
    }

}
