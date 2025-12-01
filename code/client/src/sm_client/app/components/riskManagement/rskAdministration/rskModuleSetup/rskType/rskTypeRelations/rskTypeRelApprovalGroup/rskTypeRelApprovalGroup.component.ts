'use strict';
import * as lodash from 'lodash';
import { Router } from '@angular/router';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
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

    selectedRelationIndex: number;
    selectedRelation: RskTypeApprGroupRelDTO;
    selectedRelationOriginalData: RskTypeApprGroupRelDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: RskTypeApprGroupRelDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<RskTypeApprGroupRelDTO>;
    gridContainer: string;
    gridContainerGenericName: string;
    thisContext = this;
    isAddingApprovalGroupRelation: boolean;
    reassigneeFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(ReassigneeFindFormComponent) set reassigneeFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassigneeFindForm.componentSetter(element);
    }
    @ViewChild("rskTypeRelApprovalGroupGrid") dataGrid: GridComponent;

    constructor(public relationService: RskTypeRelApprovalGroupService, domain: RskTypeDomain, RskTypeService: RskTypeService, tipSharedService: TipSharedService, router: Router) {
        super("rskTypeRelApprovalGroup", domain, RskTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.RSK_TYPE_REL_APPROVAL_GROUP_LIST_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.RSK_TYPE_REL_APPROVAL_GROUP_LIST_GRID_GENERIC_NAME;
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.isAddingApprovalGroupRelation = true;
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
        this.gridConfig = this.getGridConfig();
        this.loadGridData();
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
                    if (data.rskTypeApprGroupRelList != null) {
                        this.gridData = data.rskTypeApprGroupRelList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig(): TipGridConfig<RskTypeApprGroupRelDTO> {
        let gridColumns: TipGridColumn[] = this.relationService.getGridColumns(this.vari[0]);
        let gridConfig: TipGridConfig<RskTypeApprGroupRelDTO> = GenericRelationTabUtils.getDefaultRelationTabGridConfig<RskTypeApprGroupRelDTO,
            RskTypeDomain, RskTypeRelApprovalGroupService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("groupId", "allowEditing", false);
                e.component.columnOption("asmntOrder", "allowEditing", false);
                e.component.columnOption("asmntOrder", "cssClass", "readOnly");
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("groupId", "allowEditing", true);
                e.component.columnOption("asmntOrder", "allowEditing", true);
                e.component.columnOption("asmntOrder", "cssClass", "");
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
            if (e.parentType == 'dataRow' && e.dataField == "asmntOrder") {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.asmntOrder = args.value;
                    this.domain.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    showFindFormEllipsis(data: RskTypeApprGroupRelDTO): boolean {
        return !(this.relationIsScreenReadOnly || data.businessUnit !== this.userData.businessUnit);
    }

    openGridApprovalGroupFindForm(index: number): void {
        this.selectMultipleRelation = false;
        if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            this.reassigneeFindForm.loadComponent().then(element => {
                element.showPersonApprovalFindForm(this.selectMultipleRelation);
            });
        }
    }

    insertMultipleRelation(): void {
        this.selectMultipleRelation = true;
        this.reassigneeFindForm.loadComponent().then(element => {
            element.showPersonApprovalFindForm(this.selectMultipleRelation);
        });
    }

    approvalGroupFindFormGridClickOK(selectedRows: AssigneeRecordDataDTO[]): void {
        if (this.selectMultipleRelation) {
            if (selectedRows && selectedRows.length > 0) {
                let exist: boolean = selectedRows.some(item => this.gridData.some(item2 => item2.groupId == item.apprGrp));
                if (exist) {
                    this.showMessage("DUPLICATE", MESSAGE_DIALOG_BOX.OK);
                } else {
                    selectedRows.forEach((element) => {
                        if (element.apprGrp) {
                            let params: RskTypeApprGroupRelUpdateSaveRequestDTO = {
                                "rskTypeApprGroupRelRecord": {
                                    "rskType":          this.domain.currentSelectedRecord.type,
                                    "groupId":          element.apprGrp,
                                    "origBusinessUnit": element.businessUnit,
                                    "businessUnit":     this.userData.businessUnit
                                }
                            };
                            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                                if (data.message) {
                                    this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    this.gridData.push(data.rskTypeApprGroupRelRecord);
                                }
                            });
                        }
                    });
                }
            }
        } else {
            if (selectedRows && selectedRows[0] && selectedRows[0].apprGrp) {
                this.selectedRelation.groupId = selectedRows[0].apprGrp;
                this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
                this.selectedRelation.groupDesc = selectedRows[0].groupName;
                this.domain.relationDataEdited = true;
            }
        }
    }

    onGroupIdValueChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData): void {
        options.data.groupId = e.value ? e.value.toUpperCase() : "";
        this.domain.relationDataEdited = true;
    }

    addRelation(): void {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: RskTypeApprGroupRelDTO = {
            "rskType":          this.domain.currentSelectedRecord.type,
            "groupId":          null,
            "asmntOrder":       null,
            "groupDesc":        null,
            "dateModified":     null,
            "whoModified":      null,
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid: dxDataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
        this.openGridApprovalGroupFindForm(this.selectedRelationIndex);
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
        let params: RskTypeApprGroupRelUpdateSaveRequestDTO = {
            "rskTypeApprGroupRelRecord": this.selectedRelation
        };
        if (params.rskTypeApprGroupRelRecord.groupId) {
            if (this.gridData.map(item => {
                return item.groupId;
            }).indexOf(this.selectedRelation.groupId) != this.gridData.map(item => {
                return item.groupId;
            }).lastIndexOf(this.selectedRelation.groupId)) {
                this.showMessage("DUPLICATE_RSK_TYPE_TO_APPR_GROUP_REL", MESSAGE_DIALOG_BOX.OK);
                return;
            }
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    if (data.message != 'DUPLICATE') {
                        this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.focusOnGridCell(this.dataGrid.getGridInstance(), this.selectedRelationIndex, "groupId");
                        });
                    }
                } else {
                    let index: number = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.rskTypeApprGroupRelRecord;
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        } else {
            this.showMessage("PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING", MESSAGE_DIALOG_BOX.OK).then(() => {
                this.focusOnGridCell(this.dataGrid.getGridInstance(), this.selectedRelationIndex, "groupId");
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
            "rskTypeApprGroupRelRecord": this.selectedRelation,
            "businessUnit": this.selectedRelation.businessUnit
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
