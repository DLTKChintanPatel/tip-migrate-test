'use strict';
import { ReceivingInspectionCommonController } from '../../receivingInspectionCommonController';
import { Router } from '@angular/router';
import { OnInit, OnDestroy, AfterViewInit, Output, EventEmitter, ElementRef, Component, ChangeDetectionStrategy, signal, viewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReceivingInspectionService } from '../../receivingInspection.service';
import { ReceivingInspectionProcessDomain } from '../../receivingInspectionProcess.domain';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { RiSelectSIService } from './riSelectSI.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipTrimSpaceDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.directive';

@Component({
    selector: 'ri-select-si-modal',
    templateUrl: './riSelectSI.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        TipTrimSpaceDirective
    ]
})

export class RiSelectSI extends  ReceivingInspectionCommonController implements OnInit, OnDestroy, AfterViewInit{
    @Output() okfunction= new EventEmitter<any>();
    @Output() cancelfunction= new EventEmitter<any>();
    riSelectSIListGridContainer: string;
    riSelectSIListGenericName: string;
    riSelectSIListGridConfig: TipGridConfig<any>;
    selectedRow: any;
    riSelectSIListGridData = signal<any[]>([]);
    selectedRelationIndex: number;
    selectedReceiverNum: any;

    dataGrid = viewChild.required<GridComponent>(GridComponent);
    riselectsimodal = viewChild.required<ElementRef>('riselectsimodal');

    constructor(public riSelectSIService: RiSelectSIService , public domain: ReceivingInspectionProcessDomain, public receivingInspectionService: ReceivingInspectionService, public notificationService: NotificationService, public tipSharedService: TipSharedService, public router: Router ) {
        super("riSelectSI", receivingInspectionService, domain, notificationService, tipSharedService, true, router);
     
    }

    ngOnInit(): void {
         super.onInit();
        this.riSelectSIListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_SELECT_SI_LIST_GRID_CONTAINER;
        this.riSelectSIListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_SELECT_SI_LIST_GENERIC_NAME;
    }
    ngOnDestroy(): void {
       super.onDestroy();
    }
    ngAfterViewInit(): void {
       
    }

    selectSI() {
        const self = this;
        const params = {
            "businessUnit": this.userData.businessUnit,
            "poNumber":     this.domain.currentSelectedRI.poNumber,
            "lineNumber":   this.domain.currentSelectedRI.lineNumber,
            "releaseNum":   this.domain.currentSelectedRI.releaseNum,
            // "partNumber":   this.domain.currentSelectedRI.partNumber
        };

        if (!this.riSelectSIListGridConfig) {
            this.riSelectSIListGridConfig = this.getRiSelectSIListGridConfig();
        }

        this.selectedRow = null;

        this.riSelectSIService.getSiRecordsByPOWithRemainingQty(params)
            .subscribe(data => {
                if (data.message || !data.siRecordList || data.siRecordList.length === 0) {
                    //self.parentscope.riSelectSIClickCancel();
                    this.cancelfunction.emit();
                } else {
                   // angular.element('#riselectsimodal').modal('show');
                   ($(this.riselectsimodal().nativeElement) as any).modal('show');
                    self.riSelectSIListGridData.set(data.siRecordList || []);
                    setTimeout(() => {
                        this.dataGrid().getGridInstance().refresh();
                    }, 0);
                }
            });
    }

    getRiSelectSIListGridConfig() {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.riSelectSIListGridContainer);
        gridConfig.columns = this.riSelectSIService.getRiSelectSIGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.selection.mode = 'single';
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady( e );
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                self.selectedRelationIndex = 0;
                setTimeout(() => {
                    self.selectedReceiverNum = e.component.getSelectedRowsData()[0] ? e.component.getSelectedRowsData()[0].receiverNum : null;
                }, 0);
            }
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            self.selectedReceiverNum = e.selectedRowsData[0] ? e.selectedRowsData[0].receiverNum : null;
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.isSelected) {
                if (gridDoubleClick(e)) {
                    self.clickOK();
                }
            }
        };
        return gridConfig;
    }

    clickOK() {
        let dataGrid = this.dataGrid().getGridInstance();
        let row = dataGrid.getSelectedRowsData()[0];
        //angular.element('#riselectsimodal').modal('hide');
        ($(this.riselectsimodal().nativeElement) as any).modal('hide');
        if (row) {
            if (row.srcRmainQtyAcpt >= this.domain.currentSelectedRI.lotQty) {
               // this.parentscope[this.okfunction](row);
                this.okfunction.emit(row);
            } else {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage('RECEIVER_QUANTITY_GREATER_THAN_SI_QUANTITY'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                      //this.parentscope[this.okfunction](row);
                      this.okfunction.emit(row);
                    } else {
                        //this.parentscope[this.cancelfunction]();
                        this.cancelfunction.emit();
                    }
                });
            }
        } else {
            //this.parentscope[this.cancelfunction]();
            this.cancelfunction.emit();
        }
    }

    clickCancel() {
        //this.parentscope[this.cancelfunction]();
        this.cancelfunction.emit();
    }

    openRiSelectSIModal() {
        this.selectSI();
    }

}

