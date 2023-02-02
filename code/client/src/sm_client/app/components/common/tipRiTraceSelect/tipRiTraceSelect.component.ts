import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { getGridInstance, GridComponent, gridDoubleClick } from '../../tipBasicComponents/grid/grid.component';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';
import Enums from '../enums';
import $log from 'hlog';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { RiRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riRecordRequestDTO.model';
import { TipRiTraceSelectService } from './tipRiTraceSelect.service';
import { GetRiTransactListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getRiTransactListRequestDTO.model';
import { RiTransact } from 'src/sm_client/app/common/dataservice/domain/riTransact.model';

@Component({
  selector: 'tip-ri-trace-select',
  templateUrl: './tipRiTraceSelect.html'
})
export class TipRiTraceSelectComponent implements OnInit, AfterViewInit {
    @Input() lang: any;
    @Output() onOkClicked = new EventEmitter<RiTransact>();
    @Output() onCancelClicked = new EventEmitter<any>();
    @Output() onEditReceiverNumber = new EventEmitter<any>(); //$$ found no use
    @ViewChild('riTraceSelect', { static: false }) riTraceSelect: ElementRef;
    @ViewChild(GridComponent) dataGridComponent: GridComponent;
    enums: Enums;
    riTraceListGridContainer: string;
    messageDialogBoxService: MessageDialogBoxService;
    tipRiTraceSelectService: TipRiTraceSelectService
    riTraceListGridConfig: any;
    riTraceListGridData: RiTransact[];
    receiverNum: any;
    userData: any;
    dataGrid: any;

    constructor(messageDialogBoxService: MessageDialogBoxService, dataService: DataService, tipRiTraceSelectService: TipRiTraceSelectService) { 
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = dataService.getUser().getUserData();
        this.tipRiTraceSelectService = tipRiTraceSelectService;
        this.enums = new Enums();
    }

    ngOnInit(): void {
        this.riTraceListGridContainer = this.enums.RI_TRACE_SELECT_GRID_CONTAINER;
    }

    ngAfterViewInit(): void {
        this.initialize();
        this.dataGrid = this.dataGridComponent;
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
        this.receiverNum = null;
    }

    openRiTraceSelect(partNumber:string, receiverNum:string, field?:string, value?:string) {
        this.receiverNum = receiverNum;
        // getGridInstance(this.riTraceListGridContainer).selectRows([], false);
        let params: RiRecordRequestDTO = {
            "receiverNumber": receiverNum,
            "businessUnit":   this.userData.businessUnit
        };
        this.tipRiTraceSelectService.getRiRecord(params).subscribe(data => { //$$make sure
            if (data.riRecord && data.riRecord.partNumber == partNumber) {
                let params1: GetRiTransactListRequestDTO = {
                    "receiverNum":  receiverNum,
                    "businessUnit": this.userData.businessUnit
                };
                this.tipRiTraceSelectService.getRiTransactList(params1).subscribe(data => {
                    let rows: RiTransact[] = data.riTransactList;
                    if (field) {
                        rows = rows.filter(row => row[field] == value);
                    }
                    // rows.forEach(row => {
                    //     if (row.inventoryItemNumber) {
                    //         //row.container = row.inventoryItemNumber.split("/")[1];
                    //     } else {
                    //         //row.container = null;
                    //     }
                    // });
                    if (rows.length == 1) {
                        this.riTraceSelectGridClickOK(rows[0]);
                    } else if (rows.length == 0) {
                        if (this.userData.businessUnitObj.userPickListCreateConfig != 'T' && this.userData.businessUnitObj.materialTransaction != 'T') {
                            rows = data.riTransactList;
                            // rows.forEach(row => {
                            //     if (row.inventoryItemNumber) {
                            //         //row.container = row.inventoryItemNumber.split("/")[1];
                            //     } else {
                            //         //row.container = null;
                            //     }
                            // });
                            if (rows.length == 0) {
                                this.riTraceSelectGridClickOK(null);
                            } else {
                                this.messageDialogBoxService.show(this.lang['TRACEABILITY_ASSOCIATED_TO_RECEIVER_NOT_MATCH_EXISTING_WARN'], this.enums.MESSAGE_DIALOG_BOX.YESNO).subscribe(choice => {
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
                this.riTraceGridClickCancel();
            }
        });
    }

    getRiTraceListGridConfig() {
        let gridConfig = GridComponent.getGridDefaultConfig(this.riTraceListGridContainer);
        gridConfig.columns = this.getRiTraceListGridColumns();
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        // gridConfig.bindingOptions =  {
        //     "dataSource": 'vm.results'
        // };
        gridConfig.height = 320;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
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

    getRiTraceListGridColumns() {
        let columns:Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'receiverNum',
                "dataType":  'string',
                "caption":   this.lang.RECEIVER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'beginningSn',
                "dataType":  'string',
                "caption":   this.lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "dataType":  'string',
                "caption":   this.lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "dataType":  'string',
                "caption":   this.lang.DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "dataType":  'string',
                "caption":   this.lang.HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceCode',
                "dataType":  'string',
                "caption":   this.lang.TRACE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "dataType":  'string',
                "caption":   this.lang.INVENTORY_ITEM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'container',
                "dataType":  'string',
                "caption":   this.lang.CONTAINER
            },
            {
                "alignment": 'center',
                "dataField": 'shelfLifeExpire',
                "dataType":  'date',
                "caption":   this.lang.SHELF_LIFE_EXPIRATION,
            },
            {
                "alignment": 'center',
                "dataField": 'qtySn',
                "dataType":  'number',
                "caption":   this.lang.QUANTITY,
            },
        ];
        return columns;
    }

    riTraceGridClickOK() {
        let rows = this.dataGrid.getGridInstance(this.riTraceListGridContainer).getSelectedRowsData();
        this.clearFields();
        if (rows.length > 0) {
            this.riTraceSelectGridClickOK(rows[0])
            this.hideRiTraceSelect();
        } else {
            this.messageDialogBoxService.show(this.lang.PLEASE_SELECT_A_ROW_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    riTraceGridClickCancel() {
        this.clearFields();
        this.riTraceSelectGridClickCancel();
    }

    hideRiTraceSelect() {
        ($(this.riTraceSelect.nativeElement) as any).modal('hide');
    }

    editReceiverNumber() { //$$ found no use
        this.clearFields();
        this.onEditReceiverNumber.emit();
    }

    clearFields() {
         this.riTraceListGridData = [];
    }

    riTraceSelectGridClickOK(rows: RiTransact) {
        this.onOkClicked.emit(rows);
    }

    riTraceSelectGridClickCancel() {
        this.onCancelClicked.emit();
    }
}
