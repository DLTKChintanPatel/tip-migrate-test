import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
// TODO: Fix hlog import - import $log from "hlog";
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riRecordRequestDTO.model';
import { TipRiTraceSelectService } from './tipRiTraceSelect.service';
import { GetRiTransactListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getRiTransactListRequestDTO.model';
import { RiTransact } from 'src/sm_client/app/common/dataservice/domain/riTransact.model';
import { Enums } from '../enums-angular';

@Component({
  selector: 'tip-ri-trace-select',
  templateUrl: './tipRiTraceSelect.html',
    standalone: true,
    imports: [CommonModule,
        FormsModule,
        GridComponent]
})
export class TipRiTraceSelectComponent implements OnInit, AfterViewInit {
    @Input() lang: any;
    @Output() onOkClicked = new EventEmitter<RiTransact>();
    @Output() onCancelClicked = new EventEmitter<boolean>();
    @Output() onEditReceiverNumber = new EventEmitter<any>();
    @ViewChild('riTraceSelect', { static: false }) riTraceSelect: ElementRef;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    enums: Enums;
    riTraceListGridContainer: string;
    messageDialogBoxService: MessageDialogBoxService;
    tipRiTraceSelectService: TipRiTraceSelectService
    riTraceListGridConfig: TipGridConfig<RiTransact>;
    riTraceListGridData: RiTransact[];
    receiverNum: string;
    userData: any;

    constructor(messageDialogBoxService: MessageDialogBoxService, angularDataService: AngularDataService, tipRiTraceSelectService: TipRiTraceSelectService) { 
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = angularDataService.getUser().getUserData();
        this.tipRiTraceSelectService = tipRiTraceSelectService;
        this.enums = new Enums();
    }

    ngOnInit(): void {
        this.riTraceListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_TRACE_SELECT_GRID_CONTAINER;
    }

    ngAfterViewInit(): void {
        this.initialize();
    }

    initialize() {
        ($(this.riTraceSelect.nativeElement).find('.modal-content') as any).resizable({ "minWidth": 400, "handles": 'e' });
        ($(this.riTraceSelect.nativeElement).find('.modal-content') as any).draggable({ "handle": '.modal-header' });
        $(this.riTraceSelect.nativeElement).on('show.bs.modal', function () {
            $(this).find('.modal-body').css({
                'max-height': '100%'
            });
        });
        $(this. riTraceSelect.nativeElement).on('shown.bs.modal', function () {
            $(document).off('focusin.modal');
        });
        this.riTraceListGridConfig = this.getRiTraceListGridConfig();
        this.riTraceListGridData = [];
        this.receiverNum = "";
    }

    openRiTraceSelect(partNumber:string, receiverNum:string, field?:string, value?:string) {
        this.receiverNum = receiverNum;
        let params: RiRecordRequestDTO = {
            "receiverNumber": receiverNum,
            "partNumber":     partNumber,
            "useAllMbuCbu":   true,
            "businessUnit":   this.userData.businessUnit
        };
        this.tipRiTraceSelectService.getRiRecord(params).subscribe(data => {
            if (data.riRecord) {
                let params1: GetRiTransactListRequestDTO = {
                    "receiverNum":  receiverNum,
                    "partNumber":   partNumber,
                    "useAllMbuCbu": true,
                    "businessUnit": this.userData.businessUnit
                };
                this.tipRiTraceSelectService.getRiTransactList(params1).subscribe(data => {
                    let rows: RiTransact[] = data.riTransactList;
                    if (field) {
                        rows = rows.filter(row => row[field] == value);
                    }
                    rows.forEach(row => {
                        if (row.inventoryItemNumber) {
                            row.container = row.inventoryItemNumber.split("/")[1];
                        } else {
                            row.container = null;
                        }
                    });
                    if (rows.length == 1) {
                        this.riTraceSelectGridClickOK(rows[0]);
                    } else if (rows.length == 0) {
                        if (this.userData.businessUnitObj.userPickListCreateConfig != 'T' && this.userData.businessUnitObj.materialTransaction != 'T') {
                            rows = data.riTransactList;
                            rows.forEach(row => {
                                if (row.inventoryItemNumber) {
                                    row.container = row.inventoryItemNumber.split("/")[1];
                                } else {
                                    row.container = null;
                                }
                            });
                            if (rows.length == 0) {
                                this.riTraceSelectGridClickOK(null);
                            } else {
                                this.messageDialogBoxService.show(this.lang['TRACEABILITY_ASSOCIATED_TO_RECEIVER_NOT_MATCH_EXISTING_WARN'], this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                                    if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                        if (rows.length == 1) {
                                            this.riTraceSelectGridClickOK(rows[0]);
                                        } else {
                                            this.riTraceListGridData.splice(0, this.riTraceListGridData.length, ...rows);
                                            ($(this.riTraceSelect.nativeElement) as any).modal('show');
                                        }
                                    } else {
                                        this.editReceiverNumber();
                                    }
                                });
                            }
                        } else {
                            this.messageDialogBoxService.show(this.lang['TRACEABILITY_ASSOCIATED_TO_RECEIVER_NOT_MATCH_EXISTING'], this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.editReceiverNumber();
                            });
                        }
                    } else {
                        this.riTraceListGridData.splice(0, this.riTraceListGridData.length, ...rows);
                        ($(this.riTraceSelect.nativeElement) as any).modal('show');
                    }
                });
            } else {
                this.riTraceGridClickCancel(false);
            }
        });
    }

    getRiTraceListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riTraceListGridContainer);
        gridConfig.columns = this.tipRiTraceSelectService.getRiTraceListGridColumns(this.lang);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    setTimeout(() => {
                    this.riTraceGridClickOK();
                    }, 0);
                }
            }
        };
        return gridConfig;
    }

    riTraceGridClickOK() {
        let rows = this.dataGrid.getGridInstance().getSelectedRowsData();
        if (rows.length > 0) {
            this.clearFields();
            this.riTraceSelectGridClickOK(rows[0])
            this.hideRiTraceSelect();
        } else {
            this.messageDialogBoxService.show(this.lang.PLEASE_SELECT_A_ROW_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    riTraceGridClickCancel(isRevertRequired = true): void {
        this.clearFields();
        this.riTraceSelectGridClickCancel(isRevertRequired);
    }

    hideRiTraceSelect() {
        ($(this.riTraceSelect.nativeElement) as any).modal('hide');
    }

    editReceiverNumber() { 
        this.clearFields();
        this.onEditReceiverNumber.emit();
    }

    clearFields() {
         this.riTraceListGridData = [];
    }

    riTraceSelectGridClickOK(rows: RiTransact) {
        this.onOkClicked.emit(rows);
    }

    riTraceSelectGridClickCancel(isRevertRequired = true): void {
        this.onCancelClicked.emit(isRevertRequired);
    }
}
