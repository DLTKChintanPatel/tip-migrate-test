import { Router } from '@angular/router';
import { Component, OnDestroy, OnInit, AfterViewInit, ChangeDetectionStrategy, signal, computed, effect, viewChild, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RskTypeRelApprovalGroupService } from './rskTypeRelApprovalGroup.service';
import { RskTypeService } from '../../rskType.svc';
import { RskTypeDomain } from '../../rskType.domain';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { RskTypeApprGroupRelDTO } from 'src/sm_client/app/common/dataservice/dto/rskTypeApprGroupRelDTO.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RskTypeCommonController } from '../../rskTypeCommon.controller';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import dxDataGrid, { ColumnEditCellTemplateData } from 'devextreme/ui/data_grid';
import { RskTypeApprGroupRelUpdateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskTypeApprGroupRelUpdateSaveRequestDTO.model';
import { RskTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskTypeRequestDTO.model';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';

@Component({
    selector: 'rsk-type-rel-approval-group',
    templateUrl: './rskTypeRelApprovalGroup.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DxTextBoxModule,
        ReassigneeFindFormComponent
    ],
})
export class RskTypeRelApprovalGroup extends RskTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<RskTypeApprGroupRelDTO, RskTypeDomain, RskTypeRelApprovalGroupService> {

    readonly selectedRelationIndex = signal(0);
    readonly selectedRelation = signal<RskTypeApprGroupRelDTO>({});
    readonly selectedRelationOriginalData = signal<RskTypeApprGroupRelDTO>({});
    readonly relationIsScreenReadOnly = signal(false);
    readonly isCreatingNewRelation = signal(false);
    readonly disableDeleteButton = signal(false);
    readonly selectMultipleRelation = signal(false);
    readonly gridData = signal<RskTypeApprGroupRelDTO[]>([]);
    readonly gridHelper = signal<GridHelper>(null);
    readonly gridConfig = computed(() => this.getGridConfig());
    readonly gridContainer = GRID_CONTAINERS_GENERIC_NAMES.RSK_TYPE_REL_APPROVAL_GROUP_LIST_GRID_CONTAINER;
    readonly gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.RSK_TYPE_REL_APPROVAL_GROUP_LIST_GRID_GENERIC_NAME;
    thisContext = this;
    readonly isAddingApprovalGroupRelation = signal(true);
    reassigneeFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    private readonly reassigneeFindFormComponent = viewChild(ReassigneeFindFormComponent);
    readonly dataGrid = viewChild<GridComponent>("rskTypeRelApprovalGroupGrid");

    constructor(readonly relationService: RskTypeRelApprovalGroupService, domain: RskTypeDomain, rskTypeService: RskTypeService, tipSharedService: TipSharedService, router: Router) {
        super("rskTypeRelApprovalGroup", domain, rskTypeService, tipSharedService, router);

        effect(() => {
            const component = this.reassigneeFindFormComponent();
            if (component) {
                this.reassigneeFindForm.componentSetter(component);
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
        this.isAddingApprovalGroupRelation.set(true);
        this.setEditingAccess();
        
        this.subscribeToEventQueueService(this.domain, "RSK_TYPE_RECORD_CHANGED", () => {
            this.loadGridData();
            this.setEditingAccess();
        });
    }

    ngAfterViewInit(): void {
        this.gridHelper.set(new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid()?.getGridInstance()));
        this.loadGridData();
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

    loadGridData(): void {
        if (this.domain.getCurrentSelectedRecord()?.type) {
            let params: RskTypeRequestDTO = {
                "type": this.domain.getCurrentSelectedRecord().type,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.getCurrentSelectedRecord().businessUnit : this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridData.set(data.rskTypeApprGroupRelList ?? []);
                }
            });
        }
    }

    getGridConfig(): TipGridConfig<RskTypeApprGroupRelDTO> {
        let gridColumns: TipGridColumn[] = this.relationService.getGridColumns(this.lang());
        let gridConfig: TipGridConfig<RskTypeApprGroupRelDTO> = GenericRelationTabUtils.getDefaultRelationTabGridConfig<RskTypeApprGroupRelDTO,
            RskTypeDomain, RskTypeRelApprovalGroupService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly() || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton.set(true);
                e.component.columnOption("groupId", "allowEditing", false);
                e.component.columnOption("asmntOrder", "allowEditing", false);
                e.component.columnOption("asmntOrder", "cssClass", "readOnly");
            } else {
                this.disableDeleteButton.set(false);
                e.component.columnOption("groupId", "allowEditing", true);
                e.component.columnOption("asmntOrder", "allowEditing", true);
                e.component.columnOption("asmntOrder", "cssClass", "");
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
            if (e.parentType == 'dataRow' && e.dataField == "asmntOrder") {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data.asmntOrder = args.value;
                    this.domain.setRelationDataEdited(true);
                };
            }
        };

        return gridConfig;
    }

    showFindFormEllipsis(data: RskTypeApprGroupRelDTO): boolean {
        return !(this.relationIsScreenReadOnly() || data.businessUnit !== this.userData.businessUnit);
    }

    openGridApprovalGroupFindForm(index: number): void {
        this.selectMultipleRelation.set(false);
        if (!this.domain.relationDataEdited() || this.gridData()[index] == this.selectedRelation()) {
            this.reassigneeFindForm.loadComponent().then(element => {
                element.showPersonApprovalFindForm(this.selectMultipleRelation());
            });
        }
    }

    insertMultipleRelation(): void {
        this.selectMultipleRelation.set(true);
        this.reassigneeFindForm.loadComponent().then(element => {
            element.showPersonApprovalFindForm(this.selectMultipleRelation());
        });
    }

    approvalGroupFindFormGridClickOK(selectedRows: AssigneeRecordDataDTO[]): void {
        if (this.selectMultipleRelation()) {
            if (selectedRows && selectedRows.length > 0) {
                let exist: boolean = selectedRows.some(item => this.gridData().some(item2 => item2.groupId == item.apprGrp));
                if (exist) {
                    this.showMessage("DUPLICATE", MESSAGE_DIALOG_BOX.OK);
                } else {
                    selectedRows.forEach((element) => {
                        if (element.apprGrp) {
                            let params: RskTypeApprGroupRelUpdateSaveRequestDTO = {
                                "rskTypeApprGroupRelRecord": {
                                    "rskType":          this.domain.getCurrentSelectedRecord().type,
                                    "groupId":          element.apprGrp,
                                    "origBusinessUnit": element.businessUnit,
                                    "businessUnit":     this.userData.businessUnit
                                }
                            };
                            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                                if (data.message) {
                                    this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    this.gridData.update(gridData => [...gridData, data.rskTypeApprGroupRelRecord]);
                                }
                            });
                        }
                    });
                }
            }
        } else if (selectedRows?.[0]?.apprGrp) {
            const updatedRelation = {
                ...this.selectedRelation(),
                groupId: selectedRows[0].apprGrp,
                origBusinessUnit: selectedRows[0].businessUnit,
                groupDesc: selectedRows[0].groupName
            };
            this.selectedRelation.set(updatedRelation);
            this.gridData.update(gridData => {
                const updated = [...gridData];
                updated[this.selectedRelationIndex()] = updatedRelation;
                return updated;
            });
            this.domain.setRelationDataEdited(true);
        }
    }

    onGroupIdValueChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData): void {
        options.data.groupId = e.value ? e.value.toUpperCase() : "";
        this.domain.setRelationDataEdited(true);
    }

    addRelation(): void {
        this.isCreatingNewRelation.set(true);
        this.domain.setRelationDataEdited(true);
        let newRelation: RskTypeApprGroupRelDTO = {
            "rskType":          this.domain.getCurrentSelectedRecord().type,
            "groupId":          null,
            "asmntOrder":       null,
            "groupDesc":        null,
            "dateModified":     null,
            "whoModified":      null,
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit
        };
        this.gridData.update(data => [...data, newRelation]);
        this.selectedRelation.set(newRelation);
        this.selectedRelationIndex.set(this.gridData().length - 1);
        let dataGrid: dxDataGrid = this.dataGrid()?.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex()]);
        this.openGridApprovalGroupFindForm(this.selectedRelationIndex());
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
        let params: RskTypeApprGroupRelUpdateSaveRequestDTO = {
            "rskTypeApprGroupRelRecord": this.selectedRelation()
        };
        if (params.rskTypeApprGroupRelRecord.groupId) {
            if (this.gridData().map(item => {
                return item.groupId;
            }).indexOf(this.selectedRelation().groupId) != this.gridData().map(item => {
                return item.groupId;
            }).lastIndexOf(this.selectedRelation().groupId)) {
                this.showMessage("DUPLICATE_RSK_TYPE_TO_APPR_GROUP_REL", MESSAGE_DIALOG_BOX.OK);
                return;
            }
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    if (data.message != 'DUPLICATE') {
                        this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.focusOnGridCell(this.dataGrid()?.getGridInstance(), this.selectedRelationIndex(), "groupId");
                        });
                    }
                } else {
                    let index: number = this.gridData().indexOf(this.selectedRelation());
                    if (index != -1) {
                        this.gridData.update(gridData => {
                            const updated = [...gridData];
                            updated[index] = data.rskTypeApprGroupRelRecord;
                            return updated;
                        });
                    }
                    this.isCreatingNewRelation.set(false);
                    this.domain.setRelationDataEdited(false);
                }
            });
        } else {
            this.showMessage("PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING", MESSAGE_DIALOG_BOX.OK).then(() => {
                this.focusOnGridCell(this.dataGrid()?.getGridInstance(), this.selectedRelationIndex(), "groupId");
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
        let params: RskTypeApprGroupRelUpdateSaveRequestDTO = {
            "rskTypeApprGroupRelRecord": this.selectedRelation(),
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
