import { Router } from '@angular/router';
import { Component, OnDestroy, OnInit, AfterViewInit, ChangeDetectionStrategy, signal, computed, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RskTypeRelProcessReportService } from './rskTypeRelProcessReport.service';
import { RskTypeService } from '../../rskType.svc';
import { RskTypeDomain } from '../../rskType.domain';
import { RskTypeCommonController } from '../../rskTypeCommon.controller';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RskTypeRptTypeRel } from 'src/sm_client/app/common/dataservice/domain/rskTypeRptTypeRel.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { BaseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/baseRequestDTO.model';
import { RskTypeRelProcessReportTypeSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskTypeRelProcessReportTypeSaveUpdateRequestDTO.model';
import { RskProcessReportTypeRelListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskProcessReportTypeRelListRequestDTO.model';
import dxDataGrid from 'devextreme/ui/data_grid';

@Component({
    selector: 'rsk-type-rel-process-report',
    templateUrl: './rskTypeRelProcessReport.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],
})
export class RskTypeRelProcessReport extends RskTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<RskTypeRptTypeRel, RskTypeDomain, RskTypeRelProcessReportService> {

    readonly selectedRelationIndex = signal(0);
    readonly selectedRelation = signal<RskTypeRptTypeRel>({});
    readonly selectedRelationOriginalData = signal<RskTypeRptTypeRel>({});
    readonly relationIsScreenReadOnly = signal(false);
    readonly isCreatingNewRelation = signal(false);
    readonly disableDeleteButton = signal(false);
    readonly selectMultipleRelation = signal(false);
    readonly gridData = signal<RskTypeRptTypeRel[]>([]);
    readonly gridHelper = signal<GridHelper>(null);
    readonly gridConfig = computed(() => this.getGridConfig());
    readonly gridContainer = GRID_CONTAINERS_GENERIC_NAMES.RSK_TYPE_REL_PROCESS_REPORT_LIST_GRID_CONTAINER;
    readonly gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.RSK_TYPE_REL_PROCESS_REPORT_LIST_GENERIC_NAME;
    readonly processReportList = signal<string[]>([]);
    readonly dataGrid = viewChild<GridComponent>("rskTypeRelProcessReportGrid");

    constructor(readonly relationService: RskTypeRelProcessReportService, domain: RskTypeDomain, rskTypeService: RskTypeService, tipSharedService: TipSharedService, router: Router) {
        super("rskTypeRelProcessReport", domain, rskTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData.set([]);
        this.selectedRelation.set({});
        this.selectedRelationIndex.set(0);
        this.isCreatingNewRelation.set(false);
        this.domain.setRelationDataEdited(false);
        this.setEditingAccess();
        
        this.subscribeToEventQueueService(this.domain, "RSK_TYPE_RECORD_CHANGED", () => {
            this.loadGridData();
            this.setEditingAccess();
        });
    }

    ngAfterViewInit(): void {
        this.gridHelper.set(new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid()?.getGridInstance()));
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess(): void {
        if (this.userData?.menuAccessMap?.RSKfrmRskType1124?.accessType == 'E') {
            if (this.domain.getCurrentSelectedRecord()) {
                this.relationIsScreenReadOnly.set(this.domain.getShowHistory() || this.userData.businessUnit != this.domain.getCurrentSelectedRecord().businessUnit);
            } else {
                this.relationIsScreenReadOnly.set(true);
            }
        } else {
            this.relationIsScreenReadOnly.set(true);
        }
    }

    async loadData(): Promise<void> {
        await this.loadProcessReportList();
        this.loadGridData();
    }

    async loadProcessReportList(): Promise<void> {
        if (this.domain.getCurrentSelectedRecord() && this.domain.getCurrentSelectedRecord().type) {
            let params: BaseRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            await this.relationService.getRskProcessReportList(params).toPromise().then(data => {
                if (data.message) {
                    this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.rskProcessReportList != null) {
                        this.processReportList.set(data.rskProcessReportList.map(item => item.rskRptType));
                    } else {
                        this.processReportList.set([]);
                    }
                }
            });
        } else {
            this.processReportList.set([]);
        }
    }

    loadGridData(): void {
        if (this.domain.getCurrentSelectedRecord() && this.domain.getCurrentSelectedRecord().type) {
            let params: RskProcessReportTypeRelListRequestDTO = {
                "rskType": this.domain.getCurrentSelectedRecord().type,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.getCurrentSelectedRecord().businessUnit : this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridData.set(data.rskTypeReportTypeRelList ?? []);
                }
            });
        }
    }

    getGridConfig(): TipGridConfig<RskTypeRptTypeRel> {
        let gridColumns: TipGridColumn[] = this.relationService.getGridColumns(this.lang(), this.processReportList());
        let gridConfig: TipGridConfig<RskTypeRptTypeRel> = GenericRelationTabUtils.getDefaultRelationTabGridConfig<RskTypeRptTypeRel,
            RskTypeDomain, RskTypeRelProcessReportService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly() || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton.set(true);
                e.component.columnOption("rskRptType", "allowEditing", false);
            } else {
                this.disableDeleteButton.set(false);
                e.component.columnOption("rskRptType", "allowEditing", true);
            }
            if (!this.domain.relationDataEdited()) {
                if (e.data) {
                    this.selectedRelationIndex.set(this.gridData().indexOf(e.data));
                    e.component.selectRowsByIndexes([this.selectedRelationIndex()]);
                }
                this.selectedRelationOriginalData.set(structuredClone(this.selectedRelation()));
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType == 'dataRow' && e.dataField == 'reportSetupType') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.reportSetupType = args.value;
                    this.domain.setRelationDataEdited(true);
                };
            }
        };

        return gridConfig;
    }

    addRelation(): void {
        this.isCreatingNewRelation.set(true);
        this.domain.setRelationDataEdited(true);
        let newRelation: RskTypeRptTypeRel = {
            "rskType":         this.domain.getCurrentSelectedRecord().type,
            "reportSetupType": "",
            "businessUnit":    this.userData.businessUnit
        };
        this.gridData.update(data => [...data, newRelation]);
        this.selectedRelation.set(newRelation);
        this.selectedRelationIndex.set(this.gridData().length - 1);
        let dataGrid: dxDataGrid = this.dataGrid()?.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex()]);
    }

    cancelRelationChanges(): void {
        if (this.isCreatingNewRelation()) {
            this.gridData.update(data => data.slice(0, -1));
            if (this.gridData().length > 0) {
                this.selectedRelationIndex.set(0);
                this.selectedRelation.set(this.gridData()[0]);
                let dataGrid: dxDataGrid = this.dataGrid()?.getGridInstance();
                dataGrid.selectRowsByIndexes([0]);
            }
        } else {
            this.selectedRelation.set(this.selectedRelationOriginalData());
            this.gridData.update(data => {
                const updated = [...data];
                updated[this.selectedRelationIndex()] = this.selectedRelationOriginalData();
                return updated;
            });
        }
        this.isCreatingNewRelation.set(false);
        this.domain.setRelationDataEdited(false);
    }

    saveRelationChanges(): void {
        let params: RskTypeRelProcessReportTypeSaveUpdateRequestDTO = {
            "rskTypeRptTypeRel": this.selectedRelation(),
            "businessUnit":      this.userData.businessUnit
        };
        if (params.rskTypeRptTypeRel.reportSetupType) {
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    if (data.message != 'DUPLICATE') {
                        this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.focusOnGridCell(this.dataGrid()?.getGridInstance(), this.selectedRelationIndex(), "reportSetupType");
                        });
                    }
                } else {
                    let index: number = this.gridData().indexOf(this.selectedRelation());
                    if (index != -1) {
                        this.gridData.update(gridData => {
                            const updated = [...gridData];
                            updated[index] = data.rskTypeProcessReportRelRecord;
                            return updated;
                        });
                    } else {
                        this.gridData.update(gridData => [...gridData, data.rskTypeProcessReportRelRecord]);
                    }
                    this.isCreatingNewRelation.set(false);
                    this.domain.setRelationDataEdited(false);
                }
            });
        } else {
            this.showMessage("PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING", MESSAGE_DIALOG_BOX.OK).then(() => {
                this.focusOnGridCell(this.dataGrid()?.getGridInstance(), this.selectedRelationIndex(), "reportSetupType");
            });
        }
    }

    openDeleteRelationConfirmation(): void {
        this.showMessage("DELETE_RECORD_CONFIRM", MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation(): void {
        let params: RskTypeRelProcessReportTypeSaveUpdateRequestDTO = {
            "rskTypeRptTypeRel": this.selectedRelation(),
            "businessUnit": this.selectedRelation().businessUnit
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
        });
    }

    removeFromRelationGrid(): void {
        if (this.gridData() && this.gridData().length > 0) {
            let index: number = this.gridData().indexOf(this.selectedRelation());
            if (index != -1) {
                this.gridData.update(data => data.filter((_, i) => i !== index));
                if (this.gridData().length > 0) {
                    if (this.gridData().length == index) {
                        this.selectedRelationIndex.update(idx => idx - 1);
                    }
                    let dataGrid: dxDataGrid = this.dataGrid()?.getGridInstance();
                    dataGrid.selectRowsByIndexes([this.selectedRelationIndex()]);
                    this.selectedRelation.set(this.gridData()[this.selectedRelationIndex()]);
                } else {
                    this.selectedRelationIndex.set(0);
                    this.selectedRelation.set({});
                }
            }
        }
    }
}
