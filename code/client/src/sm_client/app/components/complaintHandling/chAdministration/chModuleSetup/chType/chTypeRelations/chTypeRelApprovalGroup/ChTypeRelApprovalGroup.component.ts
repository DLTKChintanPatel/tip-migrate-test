// LINT_TAG 4D2A125474AAE63BDCCBE8088D488E641BAD8F23F864CA88F8C2167D028B74B
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { TipReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/tipReassigneeFindForm/tipReassigneeFindForm.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChTypeRelApprovalGroupService } from './ChTypeRelApprovalGroup.service';
import { ChTypeService } from '../../chType.service';
import { ChTypeDomain } from '../../chType.domain';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { ChTypeCommonController } from '../../chTypeCommon.controller';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import dxDataGrid, { CellClickEvent, EditorPreparingEvent } from 'devextreme/ui/data_grid';
import { ChTypeToApprovalGroupDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToApprovalGroupDTO.model';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { ChTypeToApprovalGroupListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToApprovalGroupListRequestDTO.model';
import { ChTypeToApprovalGroupSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToApprovalGroupSaveUpdateRequestDTO.model';
import { ChTypeToApprovalGroupDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToApprovalGroupDeleteRequestDTO.model';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';

@Component({
    selector: 'ch-type-rel-approval-group',
    templateUrl: './ChTypeRelApprovalGroup.html',
    standalone: true,
    imports: [
        CommonModule,
        TipReassigneeFindFormComponent,        GridComponent,        FormsModule
    ],    
})
export class ChTypeRelApprovalGroupComponent extends ChTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<ChTypeToApprovalGroupDTO, ChTypeDomain, ChTypeRelApprovalGroupService> {

    selectedRelationIndex: number;
    selectedRelation: ChTypeToApprovalGroupDTO;
    selectedRelationOriginalData: ChTypeToApprovalGroupDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    fromModuleScreen: string;
    parentScope: ChTypeRelApprovalGroupComponent;
    messageDialogBoxService: MessageDialogBoxService;
    gridData: ChTypeToApprovalGroupDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<ChTypeToApprovalGroupDTO>;
    gridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridContainerGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    approvalGroupFindFormComponent= new LazyLoadedChildHelper<ReassigneeFindFormComponent>();

    @ViewChild(ReassigneeFindFormComponent) set approvalGroupFindFormInit(element: ReassigneeFindFormComponent) {
        this.approvalGroupFindFormComponent.componentSetter(element);
    }

    constructor(public relationService: ChTypeRelApprovalGroupService, public domain: ChTypeDomain,
        public chTypeService: ChTypeService, public tipSharedService: TipSharedService) {
        super("ChTypeRelApprovalGroup", domain, tipSharedService);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_TYPE_REL_APPROVAL_GROUP_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_TYPE_REL_APPROVAL_GROUP_GRID_GENERIC_NAME;
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.fromModuleScreen = 'LOGIN_OR_APPROVAL_GROUP';
        this.parentScope = this;
        this.setEditingAccess();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });
        
        this.subscribeToEventQueueService(this.domain, "CH_TYPE_RECORD_CHANGED", () => {
            if (!this.domain.showHistory) {
                this.loadGridData();
            }
            this.setEditingAccess();
        });

        this.subscribeToEventQueueService(this.domain, 'CH_SHOW_HISTORY_CHANGED', () => {
            this.setEditingAccess();
        })
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getGridConfig();
        this.loadGridData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess(): void {
        let accessType: string = lodash.get(this, "userData.menuAccessMap.CHfrmChType506.accessType", "")
        if (accessType == 'E') {
            if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit) {
                this.relationIsScreenReadOnly = this.domain.showHistory;
            } else {
                this.relationIsScreenReadOnly = true;
            }
        } else {
            this.relationIsScreenReadOnly = true;
        }
    }

    loadGridData(): void {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.chType) {
            let params: ChTypeToApprovalGroupListRequestDTO = {
                "chType": this.domain.currentSelectedRecord.chType,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.chTypeToApprovalGroupList != null) {
                        this.gridData = data.chTypeToApprovalGroupList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig(): TipGridConfig<ChTypeToApprovalGroupDTO> {
        let gridColumns: Array<TipGridColumn> = this.relationService.getGridColumns(this.vari[0]);
        let gridConfig: TipGridConfig<ChTypeToApprovalGroupDTO> = GenericRelationTabUtils.getDefaultRelationTabGridConfig<ChTypeToApprovalGroupDTO,
            ChTypeDomain, ChTypeRelApprovalGroupService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e: CellClickEvent) => {
            // TODO: Fix hlog usage - $log.info('onCellClick', e);
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("groupId", "allowEditing", false);
                e.component.columnOption("asmntOrder", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("groupId", "allowEditing", true);
                e.component.columnOption("asmntOrder", "allowEditing", true);
            }
            if (this.domain.relationDataEdited == false) {
                if (e.data) {
                    this.selectedRelationIndex = this.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                }
                this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
            }
        };

        gridConfig.onEditorPreparing = (e: EditorPreparingEvent) => {
            if (e.dataField == 'asmntOrder') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.asmntOrder = args.value;
                    this.domain.relationDataEdited = true;
                };
            }
        };

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridColumns);
        return gridConfig;
    }

    showFindFormEllipsis(data): boolean {
        return !(this.relationIsScreenReadOnly || data.businessUnit !== this.userData.businessUnit);
    }

    openGridApprovalGroupFindForm(index: number): void {
        let datagrid: dxDataGrid = this.dataGrid.getGridInstance();
        let record: ChTypeToApprovalGroupDTO = datagrid.getKeyByRowIndex(index);
        if (!(this.domain.relationDataEdited && !lodash.isEqual(record, this.selectedRelation))) {
            this.selectMultipleRelation = false;
            if (!this.domain.relationDataEdited || lodash.isEqual(this.gridData[index], this.selectedRelation)) {
                this.approvalGroupFindFormComponent.loadComponent().then(component => {
                    component.showPersonApprovalFindForm(this.selectMultipleRelation);
                })
            }
        }
    }

    insertMultipleRelation(): void {
        this.selectMultipleRelation = true;
        this.approvalGroupFindFormComponent.loadComponent().then(component => {
            component.showPersonApprovalFindForm(this.selectMultipleRelation);
        })
    }

    approvalGroupFindFormGridMutipleClickOK(selectedRows: AssigneeRecordDataDTO[]): void {
        if (lodash.size(selectedRows) > 0) {
            let exist: boolean = selectedRows.some(item => this.gridData.some(item2 => item2.groupId == item.apprGrp));
            if (exist) {
                this.messageDialogBoxService.show(this.getVariMessage('DUPLICATE_CH_TYPE_TO_APPROVAL_GROUP_REL'), MESSAGE_DIALOG_BOX.OK);
            } else {
                let relationList: ChTypeToApprovalGroupDTO[] = [];
                selectedRows.forEach((element: AssigneeRecordDataDTO) => {
                    if (element.apprGrp) {
                        let relationRecord: ChTypeToApprovalGroupDTO = {
                            "chType":           this.domain.currentSelectedRecord.chType,
                            "groupId":          element.apprGrp,
                            "asmntOrder":       null,
                            "origBusinessUnit": element.businessUnit,
                            "businessUnit":     this.userData.businessUnit
                        };
                        relationList.push(relationRecord);
                    }
                });
                let params: ChTypeToApprovalGroupSaveUpdateRequestDTO = {
                    "chTypeToApprovalGroupList": relationList,
                    "businessUnit":      this.userData.businessUnit
                };
                this.saveRelations(params);
            }
        }
    }

    approvalGroupFindFormGridClickOK(selectedRows: AssigneeRecordDataDTO[]): void {
        if(this.selectMultipleRelation) {
            this.approvalGroupFindFormGridMutipleClickOK(selectedRows);
        }
        else {
            if (lodash.size(selectedRows) > 0 && selectedRows[0].apprGrp) {
                this.selectedRelation.groupId = selectedRows[0].apprGrp;
                this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
                this.selectedRelation.description = selectedRows[0].description;
                this.domain.relationDataEdited = true;
            }
        }
    }

    onApprovalGroupValueChanged(e: ValueChangedEvent): void {
        // TODO: Fix hlog usage - $log.info('onApprovalGroupValueChanged: ', e);
        this.selectedRelation.groupId = lodash.toUpper(e.value);
        this.domain.relationDataEdited = true;
    }

    addRelation(): void {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: ChTypeToApprovalGroupDTO = {
            "chType":           this.domain.currentSelectedRecord.chType,
            "groupId":          null,
            "asmntOrder":       null,
            "description":      null,
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid: dxDataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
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
        this.selectMultipleRelation = false;
    }

    saveRelationChanges(): void {
        let params: ChTypeToApprovalGroupSaveUpdateRequestDTO = {
            "chTypeToApprovalGroupList": [this.selectedRelation],
            "businessUnit":      this.userData.businessUnit
        };
        if (this.selectedRelation.groupId) {
            if (this.gridData.map(item => item.groupId).indexOf(this.selectedRelation.groupId) ==
                this.gridData.map(item => item.groupId).lastIndexOf(this.selectedRelation.groupId)) {
                this.saveRelations(params);
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('DUPLICATE_CH_TYPE_TO_APPROVAL_GROUP_REL'), MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_APPROVAL_GROUP"), MESSAGE_DIALOG_BOX.OK);
        }
    }

    saveRelations(params: ChTypeToApprovalGroupSaveUpdateRequestDTO): void {
        this.relationService.updateSaveRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                if (lodash.size(data.chTypeToApprovalGroupList) > 0) {
                    if (this.selectMultipleRelation) {
                        this.gridData.push(...data.chTypeToApprovalGroupList);
                    } else {
                        let index: number = this.gridData.indexOf(this.selectedRelation);
                        if (index != -1) {
                            this.selectedRelation = data.chTypeToApprovalGroupList[0];
                            this.gridData[index] = this.selectedRelation;
                        }
                    }
                }

                this.isCreatingNewRelation = false;
                this.domain.relationDataEdited = false;
                this.selectMultipleRelation = false;
            }
        });
    }

    openDeleteRelationConfirmation(): void {
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_RECORD_CONFIRM'), MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation(): void {
        let params: ChTypeToApprovalGroupDeleteRequestDTO = {
            "chTypeToApproval": this.selectedRelation,
            "businessUnit": this.selectedRelation.businessUnit
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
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
