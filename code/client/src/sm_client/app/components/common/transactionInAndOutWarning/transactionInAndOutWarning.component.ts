// TODO: Fix hlog import - import $log from "hlog";
import { AfterViewInit, Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { makeModalResizableAndDraggable, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { TipGridColumn, TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { InventoryRecordForTransactionOutResponse } from '../../temperatureControlledMaterial/tcmTransactionIn/tcmTransactionIn.component';
import { getVariMessage } from 'src/sm_client/app/utils/tipUtils';

@Component({
    selector: 'tip-transaction-in-and-out-warning',
    templateUrl: './transactionInAndOutWarning.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ]
})
export class TransactionInAndOutWarningComponent implements OnInit, AfterViewInit{
    @Input() lang: any;
    @Output() onOkClicked = new EventEmitter<InventoryRecordForTransactionOutResponse[]>();
    @Output() onCancelClicked = new EventEmitter<void>();
    transactionInAndOutWarningListGridContainer: string;
    vari: any;
    allowContinue: boolean;
    transactionInAndOutWarningListGridData: InventoryRecordForTransactionOutResponse[];
    transactionInAndOutWarningListGridConfig: TipGridConfig<InventoryRecordForTransactionOutResponse>;

    constructor(private tipSharedService: TipSharedService) {}
    
    ngOnInit(): void {
        this.vari = this.tipSharedService.angularDataService.returnLanguage();
        this.transactionInAndOutWarningListGridContainer = 'transactionInAndOutWarningListGridContainer';
        this.transactionInAndOutWarningListGridData = [];
        this.allowContinue = false;
    }
    
    ngAfterViewInit(): void {
        this.initialize();
    }

    initialize() {
        makeModalResizableAndDraggable('#transactionInAndOutWarningId');
        $('#transactionInAndOutWarningId').on('shown.bs.modal', function () {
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
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if (!e.data.takeConfirmation) {
                e.cancel = true;
            }
            //check all rows for allowing continue. Ok button will be disabled if not all rows are marked continue
            this.allowContinue = this.transactionInAndOutWarningListGridData.every(row => row.continue);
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
        let allowedRecordList: InventoryRecordForTransactionOutResponse[] = [];
        let isCurrentInventoryAllowed = true;
        this.transactionInAndOutWarningListGridData.forEach(row => {
            isCurrentInventoryAllowed = (row.continue && isCurrentInventoryAllowed);
            if (!row.dependsOnNextWarning) {
                if (isCurrentInventoryAllowed) {
                    allowedRecordList.push(row.inventoryRecord);
                }
                isCurrentInventoryAllowed = true;
            }
        });
        this.onOkClicked.emit(allowedRecordList);
    }

    cancelClicked() {
        this.onCancelClicked.emit();
    }

    openTransactionInAndOutWarningModal(invalidInventoryList: InventoryRecordForTransactionOutResponse[]) {
        this.transactionInAndOutWarningListGridData = this.prepareRecords(invalidInventoryList);
        this.allowContinue = false;
        showModal('#transactionInAndOutWarningId');
        this.initialize();
    }
    
    prepareRecords(invalidInventoryList: InventoryRecordForTransactionOutResponse[]): InventoryRecordForTransactionOutResponse[] {
        return invalidInventoryList?.map(data => {
            data.inventoryItemNumber = data.inventoryRecord.inventoryItemNumber;
            data.partNumber = data.inventoryRecord.partNumber;
            data.continue = false;
            data.message = getVariMessage(this.vari, data.message);
            if (data.takeConfirmation) {
                data.message += ' ' + getVariMessage(this.vari, 'DO_YOU_WISH_TO_CONTINUE');
            }
            return data;
        });
    }
}// Missing CommonModule export
