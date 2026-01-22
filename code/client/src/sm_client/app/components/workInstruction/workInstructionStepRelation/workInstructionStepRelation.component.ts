import { Router, RouterModule } from '@angular/router';
'use strict';
import { WorkInstructionCommonController } from '../workInstructionCommon.controller';
import { Component, OnInit, signal, computed, effect, viewChild, WritableSignal, ChangeDetectionStrategy } from "@angular/core";
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AngularSplitModule } from 'angular-split';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { WorkInstructionDomain } from "../workInstruction.domain"
// import { hideFirstPane, showFirstPane, hideSecondPane, showSecondPane } from '../../splitter/splitter';
import { GridComponent, gridDoubleClick } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { isNullOrUndefined, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
    selector: 'work-instruction-step-relation',
    templateUrl: './workInstructionStepRelation.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        RouterModule,        GridComponent,
        RouterOutlet,
        RouterLink,
        AngularSplitModule,
        GridModule
    ]
})
export class WorkInstructionStepRelationComponent extends WorkInstructionCommonController implements OnInit {

    // Phase 2: Property to Signal Conversion
    opListGridData = signal<any>([]);
    opListGridContainer: string;  // Constant - keep as is
    firstPaneVisible = signal<boolean>(false);
    secondPaneVisible = signal<boolean>(false);
    opListGridConfig = signal<any>(null);

    // Phase 3: ViewChild to viewChild() signal migration
    opListGridGrid = viewChild<GridComponent>('opListGridGrid');

    constructor ( public domain: WorkInstructionDomain, tipSharedService: TipSharedService, protected router: Router ) {
        super( 'workInstructionStepRelation', domain, tipSharedService, router );

        this.subscribeToEventQueueService(this.domain, 'OP_STEP_CHANGED', () => {
            this.opStepChanged();
        } );

        this.subscribeToEventQueueService(this.domain, 'OP_STEP_LIST_CHANGED', () => {
            this.opStepListChanged();
        } );

        this.subscribeToEventQueueService(this.domain, 'WORK_INSTRUCTIONS_CLEARED', () => {
            this.opListGridData.set([]);
        } );

        this.subscribeToEventQueueService(this.domain, 'WO_RECORD_CHANGED', (isFromNavigation) => {
            this.initiate(isFromNavigation.payload);
        } );

    }

    ngOnInit(): void {
        this.initiate();
    }

    initiate(isFromNavigation?: boolean) {
        this.opListGridData.set([]);
        this.opListGridContainer = 'opListGridContainer';
        if (isFromNavigation) {
            this.loadData();
        } else if (this.domain.workInstructions.opListGridData) {
            this.opListGridData.set(this.domain.workInstructions.opListGridData ?? []);
        }
        this.opListGridConfig.set(this.getOpListGridConfig(this));
        if (this.tipSharedService.stateInfoService.getCurrentState().includes("/app/workinstruction/workinstructionsteprelation")) {
            this.firstPaneVisible.set(true);
            this.secondPaneVisible.set(true);
        }
    }

    getOpListGridConfig (self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.opListGridContainer);
        gridConfig.columns = this.getOpListGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && 
                (!self.domain.workInstructions.selectedOperationStepIndex || self.domain.workInstructions.selectedOperationStepIndex == -1)) {
                e.component.selectRowsByIndexes([0]);
                self.domain.workInstructions.selectedOperationStepIndex = 0;
                self.domain.workInstructions.selectedOperationStep = self.domain.workInstructions.opListGridData[0];
                this.getSpecificInstructionList(self.domain.workInstructions.selectedOperationStep);
            } else {
                e.component.selectRowsByIndexes( self.domain.workInstructions.selectedOperationStepIndex );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (self.opListGridData().length > 0) {
                self.domain.workInstructions.selectedOperationStepIndex = self.domain.workInstructions.opListGridData.indexOf(e.selectedRowsData[0]);
                self.domain.workInstructions.selectedOperationStep = self.domain.workInstructions.opListGridData[self.domain.workInstructions.selectedOperationStepIndex];

                //clear out specific instructions domain
                //this.clearSpecificInstructionDomain();

                // this.getSpecificInstructionList(self.domain.workInstructions.selectedWo, self.domain.workInstructions.selectedOperationStep);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.getSpecificInstructionList(self.domain.workInstructions.selectedOperationStep);
                } else {
                    setTimeout(() => {
                        this.getSpecificInstructionList(self.domain.workInstructions.selectedOperationStep);
                    }, 302); // since double click count if diff between consecutive click is less than 300ms
                }
            }
        };
        return gridConfig;
    }

    opStepListChanged() {
        this.opListGridData.set(this.domain.workInstructions.opListGridData);
    }

    getOpListGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   lang.STEP_ORDER_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment":    'center',
                "dataField":    'operationDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'launchExternalType',
                "caption":   lang.OPERATION_METHOD
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang.INSPECTION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang.MANUFACTURING,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang.OSP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'deptCode',
                "caption":   lang.DEPARTMENT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang.REWORK_STEP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'reworkType',
                "caption":   lang.REWORK_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'operationHours',
                "caption":   lang.OPERATION_HOURS
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   lang.ALTERNATE_OPERATION
            },
            {
                "alignment": 'center',
                "dataField": 'priorityOverrideType',
                "caption":   lang.PRIORITY_OVERRIDE_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'opcodeRevision',
                "caption":      lang.OPERATION_CODE_REVISION,
                "allowEditing": false,
            },
            {
                "alignment":          'center',
                "dataField":          'fromHost',
                "caption":            lang.FROM_HOST,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.fromHost == 'T' || data.fromHost == true) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'hostMrpType',
                "caption":      lang.HOST_MRP_TYPE,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'hostOrganization',
                "caption":      lang.HOST_ORG,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'hostLastImportDate',
                "caption":      lang.HOST_IMPORT_DATE,
                "dataType":     'date',
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'routeNumber',
                "caption":      lang.ROUTING_NUMBER,
                "allowEditing": false,
            },
            {
                "alignment": 'center',
                "dataField": 'routingSequenceId',
                "caption":   lang.ROUTE_SEQ_ID
            }
    ];
        return columns;
    }

    opStepChanged() {
        const opListGrid = this.opListGridGrid();
        if (opListGrid && this.domain.workInstructions) {
            const dataGrid = opListGrid.getGridInstance();
            dataGrid.selectRowsByIndexes([this.domain.workInstructions.selectedOperationStepIndex]);
        }
    }

    //navigation
    prevRecord() {
        if (this.domain.workInstructions.opListGridData && this.domain.workInstructions.opListGridData.length > 1 && this.domain.workInstructions.selectedOperationStepIndex > 0) {
            this.domain.workInstructions.selectedOperationStepIndex--;
            this.getSpecificInstructionList(this.domain.workInstructions.opListGridData[this.domain.workInstructions.selectedOperationStepIndex]);
        }
    }

    nextRecord() {
        if (this.domain.workInstructions.opListGridData && this.domain.workInstructions.opListGridData.length > 1 && this.domain.workInstructions.selectedOperationStepIndex < this.domain.workInstructions.opListGridData.length - 1) {
            this.domain.workInstructions.selectedOperationStepIndex++;
            this.getSpecificInstructionList(this.domain.workInstructions.opListGridData[this.domain.workInstructions.selectedOperationStepIndex]);
        }
    }

    firstRecord() {
        if (this.domain.workInstructions.opListGridData && this.domain.workInstructions.opListGridData.length > 1) {
            this.domain.workInstructions.selectedOperationStepIndex = 0;
            this.getSpecificInstructionList( this.domain.workInstructions.opListGridData[this.domain.workInstructions.selectedOperationStepIndex]);
        }
    }

    lastRecord() {
        if (this.domain.workInstructions.opListGridData && this.domain.workInstructions.opListGridData.length > 1) {
            this.domain.workInstructions.selectedOperationStepIndex = this.domain.workInstructions.opListGridData.length - 1;
            this.getSpecificInstructionList(this.domain.workInstructions.opListGridData[this.domain.workInstructions.selectedOperationStepIndex]);
        }
    }

    allowFirst() {
        let result = (this.domain.workInstructions.selectedOperationStepIndex > 0 ? true : false);
        return result;
    }

    allowPrev() {
        let result = (this.domain.workInstructions.selectedOperationStepIndex > 0 ? true : false);
        return result;
    }

    allowNext() {
        let result = false;
        if ( this.domain.workInstructions.opListGridData ) {
            result =  (this.domain.workInstructions.selectedOperationStepIndex < (this.domain.workInstructions.opListGridData.length - 1) ? true : false);
        }
        return result;
    }

    allowLast() {
        let result = false;
        if ( this.domain.workInstructions.opListGridData ) {
            result =  (this.domain.workInstructions.selectedOperationStepIndex < (this.domain.workInstructions.opListGridData.length - 1) ? true : false);
        }
        return result;
    }

    hideFirstPane() {
        if (!this.secondPaneVisible()) {
            // showSecondPane("workInstructionStepSplitter");
            this.secondPaneVisible.set(true);
        }
        // hideFirstPane("workInstructionStepSplitter");
        this.firstPaneVisible.set(false);
    }

    showBothPane() {
        if (!this.firstPaneVisible()) {
            // showFirstPane("workInstructionStepSplitter");
            this.firstPaneVisible.set(true);
        } else if (!this.secondPaneVisible()) {
            // showSecondPane("workInstructionStepSplitter");
            this.secondPaneVisible.set(true);
        }
    }

    hideSecondPane() {
        if (!this.firstPaneVisible()) {
            // showFirstPane("workInstructionStepSplitter");
            this.firstPaneVisible.set(true);
        }
        // hideSecondPane("workInstructionStepSplitter");
        this.secondPaneVisible.set(false);
    }

    loadData() {
        if (isNullOrUndefined(this.domain.workInstructions.selectedRouting)) {
            return;
        }
        this.getRoutingStepRelation(this.domain.workInstructions.selectedRouting).then(() => {
            this.opListGridData.set(this.domain.workInstructions.opListGridData);
            const opListGrid = this.opListGridGrid();
            let dataGrid = opListGrid?.getGridInstance();
            if (dataGrid) {
                // deselecting the selected record so that specific instructions get reloaded from onContentReady
                let selectedKeys = dataGrid.getSelectedRowKeys();
                dataGrid.deselectRows(selectedKeys);
            }
            if (objectIsEmpty(this.opListGridData())) {
                this.clearSpecificInstructionDomain();
                this.domain.dispatchEvent('SPECIFIC_LIST_GRID_DATA_CLEARED');
                this.domain.dispatchEvent('SPECIFIC_INSTRUCTION_CHANGED');
            }
        });
    }
}// Missing CommonModule export
