import { Router } from '@angular/router';
import { Component, OnDestroy, OnInit, AfterViewInit, ChangeDetectionStrategy, signal, computed, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RskTypeRelCaTypeService } from './rskTypeRelCaType.service';
import { RskTypeService } from '../../rskType.svc';
import { RskTypeDomain } from '../../rskType.domain';
import { RskTypeCommonController } from '../../rskTypeCommon.controller';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RskTypeCaTypeRel } from 'src/sm_client/app/common/dataservice/domain/rskTypeCaTypeRel.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import dxDataGrid from 'devextreme/ui/data_grid';
import { CaType } from 'src/sm_client/app/common/dataservice/domain/caType.model';
import { RskCaTypeRelSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskCaTypeRelSaveUpdateRequestDTO.model';
import { CaTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caTypeRequestDTO.model';
import { RskCaTypeRelListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskCaTypeRelListRequestDTO.model';

interface ExtendedRskTypeCaTypeRel extends RskTypeCaTypeRel {
    description?: string;
}

@Component({
    selector: 'rsk-type-rel-ca-type',
    templateUrl: './rskTypeRelCaType.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],
})
export class RskTypeRelCaType extends RskTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<ExtendedRskTypeCaTypeRel, RskTypeDomain, RskTypeRelCaTypeService> {

    readonly selectedRelationIndex = signal(0);
    readonly selectedRelation = signal<ExtendedRskTypeCaTypeRel>({});
    readonly selectedRelationOriginalData = signal<ExtendedRskTypeCaTypeRel>({});
    readonly relationIsScreenReadOnly = signal(false);
    readonly isCreatingNewRelation = signal(false);
    readonly disableDeleteButton = signal(false);
    readonly selectMultipleRelation = signal(false);
    readonly gridData = signal<ExtendedRskTypeCaTypeRel[]>([]);
    readonly gridHelper = signal<GridHelper>(null);
    readonly gridConfig = computed(() => this.getGridConfig());
    readonly gridContainer = GRID_CONTAINERS_GENERIC_NAMES.RSK_TYPE_REL_CA_TYPE_LIST_GRID_CONTAINER;
    readonly gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.RSK_TYPE_REL_CA_TYPE_LIST_GENERIC_NAME;
    readonly riskImpactList = computed(() => [
        this.getVariMessage('RISK_IMPACT_LOW'),
        this.getVariMessage('RISK_IMPACT_MEDIUM'),
        this.getVariMessage('RISK_IMPACT_HIGH'),
        this.getVariMessage('RISK_IMPACT_EXTREME')
    ]);
    readonly caTypeList = signal<CaType[]>([]);
    readonly dataGrid = viewChild<GridComponent>("rskTypeRelCaTypeGrid");

    constructor(readonly relationService: RskTypeRelCaTypeService, domain: RskTypeDomain, rskTypeService: RskTypeService, tipSharedService: TipSharedService, router: Router) {
        super("rskTypeRelCaType", domain, rskTypeService, tipSharedService, router);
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
        await this.loadCaTypeList();
        this.loadGridData();
    }

    async loadCaTypeList(): Promise<void> {
        if (this.domain.getCurrentSelectedRecord() && this.domain.getCurrentSelectedRecord().type) {
            let params: CaTypeRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            await this.relationService.getCaTypeCurrentList(params).toPromise().then(data => {
                if (data.message) {
                    this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (this.userData.businessUnit == this.userData.masterBusinessUnit &&
                        this.userData.businessUnit == this.domain.getCurrentSelectedRecord().businessUnit) {
                            this.caTypeList.set(data.caTypeList ? data.caTypeList.filter(item => item.businessUnit == this.userData.businessUnit) : []);
                        } else {
                            this.caTypeList.set(data.caTypeList ?? []);
                        }
                }
            });
        } else {
            this.caTypeList.set([]);
        }
    }

    loadGridData(): void {
        if (this.domain.getCurrentSelectedRecord() && this.domain.getCurrentSelectedRecord().type) {
            this.loadCaTypeList();
            let params: RskCaTypeRelListRequestDTO = {
                "rskType":      this.domain.getCurrentSelectedRecord().type,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.getCurrentSelectedRecord().businessUnit : this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    const gridData = data.rskTypeCaTypeRelList ?? [];
                    gridData.forEach(row => this.updateCaDescription(row));
                    this.gridData.set(gridData);
                }
            });
        }
    }

    updateCaDescription(row: ExtendedRskTypeCaTypeRel): void {
        let caType: CaType = this.caTypeList().find(item => item.type == row.caType);
        row.description = caType?.typeDesc;
    }

    getGridConfig(): TipGridConfig<ExtendedRskTypeCaTypeRel> {
        let gridColumns: TipGridColumn[] = this.relationService.getGridColumns(this.lang(), this.caTypeList(), this.riskImpactList());
        let gridConfig: TipGridConfig<ExtendedRskTypeCaTypeRel> = GenericRelationTabUtils.getDefaultRelationTabGridConfig<ExtendedRskTypeCaTypeRel,
            RskTypeDomain, RskTypeRelCaTypeService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly() || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton.set(true);
                e.component.columnOption("caType", "allowEditing", false);
            } else {
                this.disableDeleteButton.set(false);
                e.component.columnOption("caType", "allowEditing", true);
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
            if (e.parentType == 'dataRow') {
                if (e.dataField == 'caType') {
                    e.editorOptions.onValueChanged = (args) => {
                        e.row.data.caType = args.value;
                        this.domain.setRelationDataEdited(true);
                        this.updateCaDescription(e.row.data);
                    };
                } else if (e.dataField == 'riskImpact') {
                    e.editorOptions.onValueChanged = (args) => {
                        e.row.data.riskImpact = args.value;
                        this.domain.setRelationDataEdited(true);
                    };
                }
            }
        };

        return gridConfig;
    }

    addRelation(): void {
        this.isCreatingNewRelation.set(true);
        this.domain.setRelationDataEdited(true);
        let newRelation: ExtendedRskTypeCaTypeRel = {
            "rskType":      this.domain.getCurrentSelectedRecord().type,
            "caType":       "",
            "riskImpact":   "",
            "businessUnit": this.userData.businessUnit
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
        let params: RskCaTypeRelSaveUpdateRequestDTO = {
            "rskTypeCaTypeRelRecord": this.selectedRelation(),
            "businessUnit":           this.selectedRelation().businessUnit
        };
        if (params.rskTypeCaTypeRelRecord.caType && params.rskTypeCaTypeRelRecord.riskImpact) {
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    if (data.message != 'DUPLICATE') {
                        this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.focusOnGridCell(this.dataGrid()?.getGridInstance(), this.selectedRelationIndex(), "caType");
                        });
                    }
                } else {
                    this.updateCaDescription(data.rskTypeCaTypeRelRecord);
                    let index: number = this.gridData().indexOf(this.selectedRelation());
                    if (index != -1) {
                        this.gridData.update(gridData => {
                            const updated = [...gridData];
                            updated[index] = data.rskTypeCaTypeRelRecord;
                            return updated;
                        });
                    } else {
                        this.gridData.update(gridData => [...gridData, data.rskTypeCaTypeRelRecord]);
                    }
                    this.isCreatingNewRelation.set(false);
                    this.domain.setRelationDataEdited(false);
                }
            });
        } else {
            this.showMessage("INVALID_CA_TYPE_RISK_IMPACT_COMBINATION", MESSAGE_DIALOG_BOX.OK).then(() => {
                this.focusOnGridCell(this.dataGrid()?.getGridInstance(), this.selectedRelationIndex(), "caType");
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
        let params: RskCaTypeRelSaveUpdateRequestDTO = {
            "rskTypeCaTypeRelRecord": this.selectedRelation(),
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
