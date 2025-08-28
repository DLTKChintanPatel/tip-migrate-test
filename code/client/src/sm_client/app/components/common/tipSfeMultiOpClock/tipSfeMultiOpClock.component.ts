'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { OnInit, Component, Input, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SfeClockSubDTO } from 'src/sm_client/app/common/dataservice/domain/SfeClockSubDTO.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { getVariMessage } from 'src/sm_client/app/utils/tipUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from '../enums-angular';
import { SaveClockOffRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveClockOffRequestDTO.model';

@Component({
    selector: 'tip-sfe-multi-op-clock',
    templateUrl: './tipSfeMultiOpClock.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent
    ]
})
export class TipSfeMultiOpClockComponent implements OnInit {
    @Input() parentScope: any;
    @Input() gridData: SfeClockSubDTO[];
    @Input() vari: any;
    @ViewChild(GridComponent) multipleOperationClockOnWarningGrid: GridComponent;
    multipleOperationClockOnWarningGridConfig: TipGridConfig<SfeClockSubDTO>;
    multipleOperationClockOnWarningGridData: SfeClockSubDTO[];
    multipleOperationClockOnWarningGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    multipleOperationClockOnWarningGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    firstLoad: boolean;

    constructor(public tipSharedService: TipSharedService) {
    }
    
    ngOnInit(): void {
        this.multipleOperationClockOnWarningGridContainer = GRID_CONTAINERS_GENERIC_NAMES.MULTIPLE_OPERATION_CLOCK_ON_WARNING_GRID_CONTAINER;
        this.multipleOperationClockOnWarningGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.MULTIPLE_OPPERATION_CLOCK_ON_WARNING_GRID_GENERIC_NAME;
        // TODO: Fix hlog usage - $log.info("SfeMultiOpClockController: ", this.parentScope);
    }

    getMultipeOperationClockOnWarningGridConfig(): TipGridConfig<SfeClockSubDTO> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.multipleOperationClockOnWarningGridContainer);  //Load default config from Grid Component
        gridConfig.columns = this.getMultipleOperationClockOnWarningGridColumns();
        gridConfig.height = 300;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (this.firstLoad) {
                this.firstLoad = false;
                e.component.selectRows(this.multipleOperationClockOnWarningGridData, false);
            }
        };
        return gridConfig;
    }

    getMultipleOperationClockOnWarningGridColumns(): TipGridColumn[] {
        return [
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   this.vari[0].WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'clockInOutTime',
                "dataType":  'datetime',
                "caption":   this.vari[0].CLOCK_IN_OUT
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   this.vari[0].STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   this.vari[0].SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   this.vari[0].STEP_ORDER_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   this.vari[0].OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   this.vari[0].OPERATION_METHOD
            }
        ];
    }

    clockOffSelectedRecords(): void {
        hideModal('#multipleOperationClockOnWarning');
        let dataGrid = this.multipleOperationClockOnWarningGrid.getGridInstance();
        let mutiOpClockWarningSelectedRows: SfeClockSubDTO[] = dataGrid ? dataGrid.getSelectedRowsData() : [];
        if (mutiOpClockWarningSelectedRows.length > 0) {
            this.clockOffMultipleRecords(mutiOpClockWarningSelectedRows).then(() => {
                this.parentScope.multiOpClockModalClickYes(mutiOpClockWarningSelectedRows);
            });
        } else {
            this.parentScope.multiOpClockModalClickYes();
        }
    }

    closeMultiOpClockModal(): void {
        hideModal('#multipleOperationClockOnWarning');
        this.parentScope.multiOpClockModalClickNo();
    }

    clockOffMultipleRecords(selectedClockRecords: SfeClockSubDTO[]): Promise<void> {
        return new Promise(resolve => {
            if (selectedClockRecords && selectedClockRecords.length > 0) {
                let params: SaveClockOffRequestDTO = {
                    "businessUnit": this.parentScope.userData.businessUnit,
                    "sfeClockList": selectedClockRecords
                };
                firstValueFrom(this.tipSharedService.angularDataService.saveMultiClockOffRecords(params)).then((data) => {
                    let message: string = null;
                    if (data.message) {
                        message = data.message;
                    } else if (data.success) {
                        message = "CLOCKED_OFF_RECORDS_SUCCESS";
                    }
                    if (message) {
                        this.tipSharedService.messageDialogBoxService.show(getVariMessage(this.vari, message), MESSAGE_DIALOG_BOX.OK).then(() => resolve());
                    } else {
                        resolve();
                    }
                });
            } else {
                resolve();
            }
        });
    }

    openMultiOpClockWarningModal(gridData): void {
        // TODO: Fix hlog usage - $log.info("SOFT-UM-003 modal");
        this.multipleOperationClockOnWarningGridData = gridData ? gridData : [];
        this.multipleOperationClockOnWarningGridConfig = this.getMultipeOperationClockOnWarningGridConfig();
        showModal('#multipleOperationClockOnWarning');
        this.firstLoad = true;
    }
}

