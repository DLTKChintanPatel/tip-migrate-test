'use strict';
import * as lodash from 'lodash';
import { Router } from '@angular/router';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RskTypeRelPotentialAreasOfImpactService } from './rskTypeRelPotentialAreasOfImpact.service';
import { RskTypeService } from '../../rskType.svc';
import { RskTypeDomain } from '../../rskType.domain';
import { RskTypeCommonController } from '../../rskTypeCommon.controller';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RskTypePotAreaOfImpactRelDTO } from 'src/sm_client/app/common/dataservice/dto/RskTypePotAreaOfImpactRelDTO.model';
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
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        PotentialAreasOfImpactFindFormComponent
    ],    
})
export class RskTypeRelPotentialAreasOfImpact extends RskTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<RskTypePotAreaOfImpactRelDTO, RskTypeDomain, RskTypeRelPotentialAreasOfImpactService> {

    selectedRelationIndex: number;
    selectedRelation: RskTypePotAreaOfImpactRelDTO;
    selectedRelationOriginalData: RskTypePotAreaOfImpactRelDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: RskTypePotAreaOfImpactRelDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<RskTypePotAreaOfImpactRelDTO>;
    gridContainer: string;
    gridContainerGenericName: string;
    rskTypeAreaOfImpactData: string[];
    potentialAreasOfImpactFindForm = new LazyLoadedChildHelper<PotentialAreasOfImpactFindFormComponent>();
    @ViewChild(PotentialAreasOfImpactFindFormComponent) set reassigneeFindFormInit(element: PotentialAreasOfImpactFindFormComponent) {
        this.potentialAreasOfImpactFindForm.componentSetter(element);
    }
    @ViewChild("rskTypeRelPotentialAreasOfImpactGrid") dataGrid: GridComponent;

    constructor(public relationService: RskTypeRelPotentialAreasOfImpactService, domain: RskTypeDomain, RskTypeService: RskTypeService, tipSharedService: TipSharedService, router: Router) {
        super("rskTypeRelPotentialAreasOfImpact", domain, RskTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.RSK_TYPE_REL_POTENTIAL_AREAS_OF_IMPACT_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.RSK_TYPE_REL_POTENTIAL_AREAS_OF_IMPACT_GRID_GENERIC_NAME;
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.setEditingAccess();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });
        
        this.subscribeToEventQueueService(this.domain, "RSK_TYPE_RECORD_CHANGED", () => {
            this.loadGridData();
            this.setEditingAccess();
        });
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess(): void {
        if (this.userData?.menuAccessMap?.RSKfrmRskType1124?.accessType == 'E') {
            if (this.domain.currentSelectedRecord) {
                this.relationIsScreenReadOnly = this.domain.showHistory || this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit;
            } else {
                this.relationIsScreenReadOnly = true;
            }
        } else {
            this.relationIsScreenReadOnly = true;
        }
    }

    async loadData(): Promise<void> {
        await this.loadPotentialAreasOfImpactList();
        this.gridConfig = this.getGridConfig();
        this.loadGridData();
    }

    async loadPotentialAreasOfImpactList(): Promise<void> {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params: PotentialAreasOfImpactRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            await this.relationService.getPotentialAreasOfImpactList(params).toPromise().then(data => {
                if (data.message) {
                    this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.rskTypeAreaOfImpactData = data.potentialAreasOfImpactList.map(item => item.potAreaOfImpactName);
                }
            });
        } else {
            this.rskTypeAreaOfImpactData = [];
        }
    }

    loadGridData(): void {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params: RskTypeRequestDTO = {
                "type": this.domain.currentSelectedRecord.type,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridData = data.rskTypePotAreaOfImpactRelList ?? [];
                }
            });
        }
    }

    getGridConfig(): TipGridConfig<RskTypePotAreaOfImpactRelDTO> {
        let gridColumns: TipGridColumn[] = this.relationService.getGridColumns(this.vari[0], this.rskTypeAreaOfImpactData);
        let gridConfig: TipGridConfig<RskTypePotAreaOfImpactRelDTO> = GenericRelationTabUtils.getDefaultRelationTabGridConfig<RskTypePotAreaOfImpactRelDTO,
            RskTypeDomain, RskTypeRelPotentialAreasOfImpactService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("potentialAreasOfImpactName", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("potentialAreasOfImpactName", "allowEditing", true);
            }
            if (this.domain.relationDataEdited == false) {
                if (e.data) {
                    this.selectedRelationIndex = this.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                }
                this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            if (e.parentType == 'dataRow') {
                e.editorOptions.onValueChanged = (args) => {
                    e.row.data[e.dataField] = args.value;
                    this.domain.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    openGridPotentialAreasOfImpactFindForm(index: number): void {
        if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            this.potentialAreasOfImpactFindForm.loadComponent().then(element => {
                element.showFindForm();
            });
        }
    }

    potentialAreasOfImpactFindFormGridClickOK(selectedRows: RskPotAreaOfImpact[]) {
        if (selectedRows && selectedRows.length > 0) {
            let exist: boolean = selectedRows.some(item => this.gridData.some(item2 => item2.potentialAreasOfImpactName == item.potAreaOfImpactName));
            if (exist) {
                this.showMessage('DUPLICATE_RSK_TYPE_TO_POTENTIAL_AREA_OF_IMPACT_REL', MESSAGE_DIALOG_BOX.OK).then (() => {
                    this.focusOnGridCell(this.dataGrid.getGridInstance(), this.selectedRelationIndex, "potentialAreasOfImpactName");
                });
            } else {
                selectedRows.forEach(element => {
                    if (element.potAreaOfImpactName) {
                        let params: RskTypePotAreaOfImpactUpdateSaveRequestDTO = {
                            "rskTypePotAreaOfImpactRelRecord": {
                                "rskType":                    this.domain.currentSelectedRecord.type,
                                "potentialAreasOfImpactName": element.potAreaOfImpactName,
                                "businessUnit":               this.userData.businessUnit
                            }
                        };

                        this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                            if (data.message) {
                                this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK).then (() => {
                                    this.focusOnGridCell(this.dataGrid.getGridInstance(), this.selectedRelationIndex, "potentialAreasOfImpactName");
                                });
                            } else {
                                if (this.isCreatingNewRelation) {
                                    lodash.merge(this.selectedRelation, data.rskTypePotAreaOfImpactRelRecord);
                                    this.isCreatingNewRelation = false;
                                    this.domain.relationDataEdited = false;
                                } else {
                                    this.gridData.push(data.rskTypePotAreaOfImpactRelRecord);
                                }
                            }
                        });
                    }
                });
            }
        }
    }

    addRelation(): void {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: RskTypePotAreaOfImpactRelDTO = {
            "rskType":                    this.domain.currentSelectedRecord.type,
            "potentialAreasOfImpactName": null,
            "businessUnit":               this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid: dxDataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
        this.openGridPotentialAreasOfImpactFindForm(this.selectedRelationIndex);
    }

    cancelRelationChanges(): void {
        if (this.isCreatingNewRelation) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if (this.gridData.length > 0) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.gridData[this.selectedRelationIndex];
                let dataGrid: dxDataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
            }
        } else {
            this.selectedRelation = this.selectedRelationOriginalData;
            this.gridData[this.selectedRelationIndex] = this.selectedRelationOriginalData;
        }
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
    }

    saveRelationChanges(): void {
        this.dataGrid.getGridInstance().saveEditData().then(() => {
            if (this.selectedRelation.potentialAreasOfImpactName) {
                if (!this.isDuplicatePotentialAreaOfImpact(this.selectedRelation.potentialAreasOfImpactName)) {
                    let params: RskTypePotAreaOfImpactUpdateSaveRequestDTO = {
                        "rskTypePotAreaOfImpactRelRecord": this.selectedRelation
                    };
                    this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                        if (data.message) {
                            this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                        } else {
                            let index: number = this.gridData.indexOf(this.selectedRelation);
                            if (index != -1) {
                                this.gridData[index] = data.rskTypePotAreaOfImpactRelRecord;
                            }
                            this.isCreatingNewRelation = false;
                            this.domain.relationDataEdited = false;
                        }
                    });
                } else {
                    this.showMessage("DUPLICATE_RSK_TYPE_TO_POTENTIAL_AREA_OF_IMPACT_REL", MESSAGE_DIALOG_BOX.OK).then(() => {
                        this.focusOnGridCell(this.dataGrid.getGridInstance(), this.selectedRelationIndex, "potentialAreasOfImpactName");
                    });
                }
            } else {
                this.showMessage("INVALID_RSK_POTENTIAL_AREAS_OF_IMPACT_NAME", MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.focusOnGridCell(this.dataGrid.getGridInstance(), this.selectedRelationIndex, "potentialAreasOfImpactName");
                });
            }
        });
    }

    isDuplicatePotentialAreaOfImpact(potentialAreasOfImpactName: string): boolean {
        let listOfSamePotentialObject: RskTypePotAreaOfImpactRelDTO[] = this.gridData.filter(item => item.potentialAreasOfImpactName == potentialAreasOfImpactName);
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
            "rskTypePotAreaOfImpactRelRecord": this.selectedRelation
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
        if (this.gridData && this.gridData.length > 0) {
            let index: number = this.gridData.indexOf(this.selectedRelation);
            if (index != -1) {
                this.gridData.splice(index, 1);
                if (this.gridData.length > 0) {
                    if (this.gridData.length == index) {
                        this.selectedRelationIndex--;
                    }
                    let dataGrid: dxDataGrid = this.dataGrid.getGridInstance();
                    dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
                    this.selectedRelation = this.gridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = {};
                }
            }
        }
    }
}
