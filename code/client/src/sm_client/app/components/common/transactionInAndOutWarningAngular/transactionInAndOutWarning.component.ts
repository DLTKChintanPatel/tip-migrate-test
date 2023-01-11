import $log from 'hlog';
import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { makeModalResizableAndDraggable, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { TipGridColumn, TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";

@Component({
    selector: 'tip-transaction-in-and-out-warning',
    templateUrl: './transactionInAndOutWarning.html'
})
export class TransactionInAndOutWarningComponent implements OnInit, AfterViewInit{
    @Input() lang: any;
    @Output() onOkClicked = new EventEmitter<TransactionInAndOutWarningEvent>();
    transactionInAndOutWarningListGridContainer: string;
    vari: any;
    allowContinue: boolean;
    transactionInAndOutWarningListGridData: any[];
    @ViewChild('transactionInAndOutWarningId') transactionInAndOutWarningId: ElementRef;
    transactionInAndOutWarningListGridConfig: TipGridConfig<any>;

    constructor(private tipSharedService: TipSharedService) {}
    
    ngOnInit(): void {
        this.vari = this.tipSharedService.dataService.returnLanguage();
        this.transactionInAndOutWarningListGridContainer = 'transactionInAndOutWarningListGridContainer';
        this.transactionInAndOutWarningListGridData = [];
        this.allowContinue = false;
    }
    
    ngAfterViewInit(): void {
        this.initialize();
    }

    initialize() {
        makeModalResizableAndDraggable(this.transactionInAndOutWarningId.nativeElement);
        $(this.transactionInAndOutWarningId.nativeElement).on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.transactionInAndOutWarningListGridConfig = this.getTransactionInAndOutWarningListGridConfig();
        
    }

    getTransactionInAndOutWarningListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.transactionInAndOutWarningListGridContainer);
        gridConfig.columns = this.getTransactionInAndOutWarningGridColumns(this.vari[0]);
        gridConfig.editing = {
            "mode":          "cell",
            "allowUpdating": true
        };
        gridConfig.selection = {
            "mode": "none"
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (!e.data.takeConfirmation) {
                e.cancel = true;
            }
            //check all rows for allowing continue. Ok button will be disabled if not all rows are marked continue
            let uncheckedrows = this.transactionInAndOutWarningListGridData.filter(row => row.continue == false);
            uncheckedrows.length > 0 ? this.allowContinue = false : this.allowContinue = true;
        };
        return gridConfig;
    }

    getTransactionInAndOutWarningGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                'alignment':    'center',
                'dataField':    'inventoryItemNumber',
                'caption':      lang.INVENTORY_ITEM_NUMBER,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'partNumber',
                "allowEditing": false,
                "caption":      lang.PART_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'message',
                "caption":      lang.WARN_MESSAGE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'continue',
                "caption":      lang.CONTINUE_QUESTION_MARK,
                "allowEditing": true,
                "dataType":     'boolean'
            }
        ];
        return columns;
    }

    okClicked() {
        let allowedRecordList = [];
        let recordsToOverride = [];
        let isCurrentInventoryAllowed = true;
        let override = false;
        let transactionInAndOutWarningEvent: TransactionInAndOutWarningEvent = {};
        this.transactionInAndOutWarningListGridData.forEach(row => {
            isCurrentInventoryAllowed = (row.continue && isCurrentInventoryAllowed);
            override = (row.isMaterialExpired || override);
            if (!row.dependsOnNextWarning) {
                if (isCurrentInventoryAllowed && override) {
                    recordsToOverride.push(row.inventoryRecord);
                } else if (isCurrentInventoryAllowed) {
                    allowedRecordList.push(row.inventoryRecord);
                }
                isCurrentInventoryAllowed = true;
                override = false;
            }
        });
        transactionInAndOutWarningEvent = {
            "allowedRecordList": allowedRecordList,
            "recordsToOverride": recordsToOverride
        }
        this.onOkClicked.emit(transactionInAndOutWarningEvent);
        // parentScope.transactionInAndOutWarningModalClickOk(allowedRecordList, recordsToOverride);
    }

    openTransactionInAndOutWarningModal(invalidInventoryList) {
        this.transactionInAndOutWarningListGridData = invalidInventoryList 
            ? invalidInventoryList : [];
        this.allowContinue = false;
        showModal(this.transactionInAndOutWarningId.nativeElement);
        // this.initialize();
    }
}

export type TransactionInAndOutWarningEvent = {
    allowedRecordList?: any[],
    recordsToOverride?: any[]
};