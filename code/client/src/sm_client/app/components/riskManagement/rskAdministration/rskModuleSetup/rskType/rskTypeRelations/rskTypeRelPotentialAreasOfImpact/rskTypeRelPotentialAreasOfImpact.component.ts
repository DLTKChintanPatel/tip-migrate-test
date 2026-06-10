import { Router } from '@angular/router';
import { Component, OnDestroy, OnInit, AfterViewInit, ChangeDetectionStrategy, signal, computed, effect, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RskTypeRelPotentialAreasOfImpactService } from './rskTypeRelPotentialAreasOfImpact.service';
import { RskTypeService } from '../../rskType.svc';
import { RskTypeDomain } from '../../rskType.domain';
import { RskTypeCommonController } from '../../rskTypeCommon.controller';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RskTypePotAreaOfImpactRelDTO } from 'src/sm_client/app/common/dataservice/dto/rskTypePotAreaOfImpactRelDTO.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import dxDataGrid from 'devextreme/ui/data_grid';
import { PotentialAreasOfImpactRequestDTO } from 'src/sm_client/app/common/dataservice/dto/potentialAreasOfImpactRequestDTO.model';
import { RskTypePotAreaOfImpactUpdateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskTypePotAreaOfImpactUpdateSaveRequestDTO.model';
import { RskTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskTypeRequestDTO.model';
import { PotentialAreasOfImpactFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/potentialAreasOfImpactFindForm/potentialAreasOfImpactFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { RskPotAreaOfImpact } from 'src/sm_client/app/common/dataservice/domain/rskPotAreaOfImpact.model';

@Component({
    selector: 'rsk-type-rel-potential-areas-of-impact',
    templateUrl: './rskTypeRelPotentialAreasOfImpact.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        PotentialAreasOfImpactFindFormComponent
    ],
})
export class RskTypeRelPotentialAreasOfImpact extends RskTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<RskTypePotAreaOfImpactRelDTO, RskTypeDomain, RskTypeRelPotentialAreasOfImpactService> {

    readonly selectedRelationIndex = signal(0);
    readonly selectedRelation = signal<RskTypePotAreaOfImpactRelDTO>({});
    readonly selectedRelationOriginalData = signal<RskTypePotAreaOfImpactRelDTO>({});
    readonly relationIsScreenReadOnly = signal(false);
    readonly isCreatingNewRelation = signal(false);
    readonly disableDeleteButton = signal(false);
    readonly selectMultipleRelation = signal(false);
    readonly gridData = signal<RskTypePotAreaOfImpactRelDTO[]>([]);
    readonly gridHelper = signal<GridHelper>(null);
    readonly gridConfig = computed(() => this.getGridConfig());
    readonly gridContainer = GRID_CONTAINERS_GENERIC_NAMES.RSK_TYPE_REL_POTENTIAL_AREAS_OF_IMPACT_GRID_CONTAINER;
    readonly gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.RSK_TYPE_REL_POTENTIAL_AREAS_OF_IMPACT_GRID_GENERIC_NAME;
    readonly rskTypeAreaOfImpactData = signal<string[]>([]);
    potentialAreasOfImpactFindForm = new LazyLoadedChildHelper<PotentialAreasOfImpactFindFormComponent>();
    private readonly potentialAreasOfImpactFindFormComponent = viewChild(PotentialAreasOfImpactFindFormComponent);
    readonly dataGrid = viewChild<GridComponent>("rskTypeRelPotentialAreasOfImpactGrid");

    constructor(readonly relationService: RskTypeRelPotentialAreasOfImpactService, domain: RskTypeDomain, rskTypeService: RskTypeService, tipSharedService: TipSharedService, router: Router) {
        super("rskTypeRelPotentialAreasOfImpact", domain, rskTypeService, tipSharedService, router);

        effect(() => {
            const component = this.potentialAreasOfImpactFindFormComponent();
            if (component) {
                this.potentialAreasOfImpactFindForm.componentSetter(component);
            }
        });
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
        await this.loadPotentialAreasOfImpactList();
        this.loadGridData();
    }

    async loadPotentialAreasOfImpactList(): Promise<void> {
        if (this.domain.getCurrentSelectedRecord() && this.domain.getCurrentSelectedRecord().type) {
            let params: PotentialAreasOfImpactRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            await this.relationService.getPotentialAreasOfImpactList(params).toPromise().then(data => {
                if (data.message) {
                    this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.rskTypeAreaOfImpactData.set(data.potentialAreasOfImpactList.map(item => item.potAreaOfImpactName));
                }
            });
        } else {
            this.rskTypeAreaOfImpactData.set([]);
        }
    }

    loadGridData(): void {
        if (this.domain.getCurrentSelectedRecord() && this.domain.getCurrentSelectedRecord().type) {
            let params: RskTypeRequestDTO = {
                "type": this.domain.getCurrentSelectedRecord().type,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.getCurrentSelectedRecord().businessUnit : this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridData.set(data.rskTypePotAreaOfImpactRelList ?? []);
                }
            });
        }
    }

    getGridConfig(): TipGridConfig<RskTypePotAreaOfImpactRelDTO> {
        let gridColumns: TipGridColumn[] = this.relationService.getGridColumns(this.lang(), this.rskTypeAreaOfImpactData());
        let gridConfig: TipGridConfig<RskTypePotAreaOfImpactRelDTO> = GenericRelationTabUtils.getDefaultRelationTabGridConfig<RskTypePotAreaOfImpactRelDTO,
            RskTypeDomain, RskTypeRelPotentialAreasOfImpactService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly() || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton.set(true);
                e.component.columnOption("potentialAreasOfImpactName", "allowEditing", false);
            } else {
                this.disableDeleteButton.set(false);
                e.component.columnOption("potentialAreasOfImpactName", "allowEditing", true);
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
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data[e.dataField] = args.value;
                    this.domain.setRelationDataEdited(true);
                };
            }
        };

        return gridConfig;
    }

    openGridPotentialAreasOfImpactFindForm(index: number): void {
        if (!this.domain.relationDataEdited() || this.gridData()[index] == this.selectedRelation()) {
            this.potentialAreasOfImpactFindForm.loadComponent().then(element => {
                element.showFindForm();
            });
        }
    }

    potentialAreasOfImpactFindFormGridClickOK(selectedRows: RskPotAreaOfImpact[]) {
        if (selectedRows && selectedRows.length > 0) {
            let exist: boolean = selectedRows.some(item => this.gridData().some(item2 => item2.potentialAreasOfImpactName == item.potAreaOfImpactName));
            if (exist) {
                this.showMessage('DUPLICATE_RSK_TYPE_TO_POTENTIAL_AREA_OF_IMPACT_REL', MESSAGE_DIALOG_BOX.OK).then (() => {
                    this.focusOnGridCell(this.dataGrid()?.getGridInstance(), this.selectedRelationIndex(), "potentialAreasOfImpactName");
                });
            } else {
                selectedRows.forEach(element => {
                    if (element.potAreaOfImpactName) {
                        let params: RskTypePotAreaOfImpactUpdateSaveRequestDTO = {
                            "rskTypePotAreaOfImpactRelRecord": {
                                "rskType":                    this.domain.getCurrentSelectedRecord().type,
                                "potentialAreasOfImpactName": element.potAreaOfImpactName,
                                "businessUnit":               this.userData.businessUnit
                            }
                        };

                        this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                            if (data.message) {
                                this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK).then (() => {
                                    this.focusOnGridCell(this.dataGrid()?.getGridInstance(), this.selectedRelationIndex(), "potentialAreasOfImpactName");
                                });
                            } else {
                                if (this.isCreatingNewRelation()) {
                                    const index = this.selectedRelationIndex();
                                    this.selectedRelation.set(data.rskTypePotAreaOfImpactRelRecord);
                                    this.gridData.update(gridData => {
                                        const updated = [...gridData];
                                        updated[index] = data.rskTypePotAreaOfImpactRelRecord;
                                        return updated;
                                    });
                                    this.isCreatingNewRelation.set(false);
                                    this.domain.setRelationDataEdited(false);
                                } else {
                                    this.gridData.update(gridData => [...gridData, data.rskTypePotAreaOfImpactRelRecord]);
                                }
                            }
                        });
                    }
                });
            }
        }
    }

    addRelation(): void {
        this.isCreatingNewRelation.set(true);
        this.domain.setRelationDataEdited(true);
        let newRelation: RskTypePotAreaOfImpactRelDTO = {
            "rskType":                    this.domain.getCurrentSelectedRecord().type,
            "potentialAreasOfImpactName": null,
            "businessUnit":               this.userData.businessUnit
        };
        this.gridData.update(data => [...data, newRelation]);
        this.selectedRelation.set(newRelation);
        this.selectedRelationIndex.set(this.gridData().length - 1);
        let dataGrid: dxDataGrid = this.dataGrid()?.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex()]);
        this.openGridPotentialAreasOfImpactFindForm(this.selectedRelationIndex());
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
        this.dataGrid()?.getGridInstance().saveEditData().then(() => {
            if (this.selectedRelation().potentialAreasOfImpactName) {
                if (!this.isDuplicatePotentialAreaOfImpact(this.selectedRelation().potentialAreasOfImpactName)) {
                    let params: RskTypePotAreaOfImpactUpdateSaveRequestDTO = {
                        "rskTypePotAreaOfImpactRelRecord": this.selectedRelation()
                    };
                    this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                        if (data.message) {
                            this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                        } else {
                            let index: number = this.gridData().indexOf(this.selectedRelation());
                            if (index != -1) {
                                this.gridData.update(gridData => {
                                    const updated = [...gridData];
                                    updated[index] = data.rskTypePotAreaOfImpactRelRecord;
                                    return updated;
                                });
                            }
                            this.isCreatingNewRelation.set(false);
                            this.domain.setRelationDataEdited(false);
                        }
                    });
                } else {
                    this.showMessage("DUPLICATE_RSK_TYPE_TO_POTENTIAL_AREA_OF_IMPACT_REL", MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.focusOnGridCell(this.dataGrid()?.getGridInstance(), this.selectedRelationIndex(), "potentialAreasOfImpactName");
                    });
                }
            } else {
                this.showMessage("INVALID_RSK_POTENTIAL_AREAS_OF_IMPACT_NAME", MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.focusOnGridCell(this.dataGrid()?.getGridInstance(), this.selectedRelationIndex(), "potentialAreasOfImpactName");
                });
            }
        });
    }

    isDuplicatePotentialAreaOfImpact(potentialAreasOfImpactName: string): boolean {
        let listOfSamePotentialObject: RskTypePotAreaOfImpactRelDTO[] = this.gridData().filter(item => item.potentialAreasOfImpactName == potentialAreasOfImpactName);
        if (!listOfSamePotentialObject || listOfSamePotentialObject.length < 2) {
            return false;
        }
        return true;
    }

    openDeleteRelationConfirmation(): void {
        this.showMessage("DELETE_RECORD_CONFIRM", MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation(): void {
        let params: RskTypePotAreaOfImpactUpdateSaveRequestDTO = {
            "rskTypePotAreaOfImpactRelRecord": this.selectedRelation()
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
