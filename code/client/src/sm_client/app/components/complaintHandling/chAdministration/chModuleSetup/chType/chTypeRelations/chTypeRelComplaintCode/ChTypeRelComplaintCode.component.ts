// LINT_TAG 4D2A125474AAE63BDCCBE8088D488E641BAD8F23F864CA88F8C2167D028B74B
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChTypeRelComplaintCodeService } from './ChTypeRelComplaintCode.service';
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
import { ChTypeToComplaintListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToComplaintListRequestDTO.model';
import { ChTypeToComplaintDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToComplaintDTO.model';
import { ComplaintCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/complaintCodeFindForm/complaintCodeFindForm.component';
import { ChTypeToComplaintSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToComplaintSaveUpdateRequestDTO.model';
import { ChTypeToComplaintDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToComplaintDeleteRequestDTO.model';
import { GComplaintCode } from 'src/sm_client/app/common/dataservice/domain/gComplaintCode.model';

@Component({
    selector: 'ch-type-rel-complaint-code',
    templateUrl: './ChTypeRelComplaintCode.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],    
})
export class ChTypeRelComplaintCodeComponent extends ChTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<ChTypeToComplaintDTO, ChTypeDomain, ChTypeRelComplaintCodeService> {

    selectedRelationIndex: number;
    selectedRelation: ChTypeToComplaintDTO;
    selectedRelationOriginalData: ChTypeToComplaintDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    messageDialogBoxService: MessageDialogBoxService;
    gridData: ChTypeToComplaintDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<ChTypeToComplaintDTO>;
    gridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridContainerGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    complaintCodeFindFormComponent= new LazyLoadedChildHelper<ComplaintCodeFindFormComponent>();

    @ViewChild(ComplaintCodeFindFormComponent) set complaintCodeFindFormInit(element: ComplaintCodeFindFormComponent) {
        this.complaintCodeFindFormComponent.componentSetter(element);
    }

    constructor(public relationService: ChTypeRelComplaintCodeService, public domain: ChTypeDomain,
        public chTypeService: ChTypeService, public tipSharedService: TipSharedService) {
        super("ChTypeRelComplaintCode", domain, tipSharedService);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_TYPE_REL_COMPLAINT_CODE_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_TYPE_REL_COMPLAINT_CODE_GRID_GENERIC_NAME;
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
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
            let params: ChTypeToComplaintListRequestDTO = {
                "chType": this.domain.currentSelectedRecord.chType,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.chTypeToComplaintList != null) {
                        this.gridData = data.chTypeToComplaintList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig(): TipGridConfig<ChTypeToComplaintDTO> {
        let gridColumns: Array<TipGridColumn> = this.relationService.getGridColumns(this.vari[0]);
        let gridConfig: TipGridConfig<ChTypeToComplaintDTO> = GenericRelationTabUtils.getDefaultRelationTabGridConfig<ChTypeToComplaintDTO,
            ChTypeDomain, ChTypeRelComplaintCodeService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e: CellClickEvent) => {
            // TODO: Fix hlog usage - $log.info('onCellClick', e);
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("complaintCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("complaintCode", "allowEditing", true);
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
            if (e.dataField == 'complaintCode') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.complaintCode = args.value;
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

    openGridComplaintCodeFindForm(index: number): void {
        let datagrid: dxDataGrid = this.dataGrid.getGridInstance();
        let record: ChTypeToComplaintDTO = datagrid.getKeyByRowIndex(index);
        if (!(this.domain.relationDataEdited && !lodash.isEqual(record, this.selectedRelation))) {
            this.selectMultipleRelation = false;
            if (!this.domain.relationDataEdited || lodash.isEqual(this.gridData[index], this.selectedRelation)) {
                this.complaintCodeFindFormComponent.loadComponent().then(component => {
                    component.showFindForm(this.selectMultipleRelation);
                })
            }
        }
    }

    insertMultipleRelation(): void {
        this.selectMultipleRelation = true;
        this.complaintCodeFindFormComponent.loadComponent().then(component => {
            component.showFindForm(this.selectMultipleRelation);
        })
    }

    complaintCodeFindFormGridMutipleClickOK(selectedRows: GComplaintCode[]): void {
        if (lodash.size(selectedRows) > 0) {
            let exist: boolean = selectedRows.some(item => this.gridData.some(item2 => item2.complaintCode == item.complaintCode));
            if (exist) {
                this.messageDialogBoxService.show(this.getVariMessage('DUPLICATE_CH_TYPE_TO_COMPLAINT_CODE_REL'), MESSAGE_DIALOG_BOX.OK);
            } else {
                let relationList: ChTypeToComplaintDTO[] = [];
                selectedRows.forEach((element: GComplaintCode) => {
                    if (element.complaintCode) {
                        let relationRecord: ChTypeToComplaintDTO = {
                            "chType":           this.domain.currentSelectedRecord.chType,
                            "complaintCode":       element.complaintCode,
                            "origBusinessUnit": element.businessUnit,
                            "businessUnit":     this.userData.businessUnit
                        };
                        relationList.push(relationRecord);
                    }
                });
                let params: ChTypeToComplaintSaveUpdateRequestDTO = {
                    "chTypeToComplaintList": relationList,
                    "businessUnit":      this.userData.businessUnit
                };
                this.saveRelations(params);
            }
        }
    }

    complaintCodeFindFormGridClickOK(selectedRows: GComplaintCode[]): void {
        if(this.selectMultipleRelation) {
            this.complaintCodeFindFormGridMutipleClickOK(selectedRows);
        }
        else {
            if (lodash.size(selectedRows) > 0 && selectedRows[0].complaintCode) {
                this.selectedRelation.complaintCode = selectedRows[0].complaintCode;
                this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
                this.selectedRelation.description = selectedRows[0].complaintDesc;
                this.domain.relationDataEdited = true;
            }
        }
    }

    onComplaintCodeValueChanged(e: ValueChangedEvent): void {
        // TODO: Fix hlog usage - $log.info('onComplaintCodeValueChanged: ', e);
        this.selectedRelation.complaintCode = lodash.toUpper(e.value);
        this.domain.relationDataEdited = true;
    }

    addRelation(): void {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: ChTypeToComplaintDTO = {
            "chType":           this.domain.currentSelectedRecord.chType,
            "complaintCode":       null,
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
        let params: ChTypeToComplaintSaveUpdateRequestDTO = {
            "chTypeToComplaintList": [this.selectedRelation],
            "businessUnit":      this.userData.businessUnit
        };
        if (this.selectedRelation.complaintCode) {
            if (this.gridData.map(item => item.complaintCode).indexOf(this.selectedRelation.complaintCode) ==
                this.gridData.map(item => item.complaintCode).lastIndexOf(this.selectedRelation.complaintCode)) {
                this.saveRelations(params);
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('DUPLICATE_CH_TYPE_TO_COMPLAINT_CODE_REL'), MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_COMPLAINT_CODE"), MESSAGE_DIALOG_BOX.OK);
        }
    }

    saveRelations(params: ChTypeToComplaintSaveUpdateRequestDTO): void {
        this.relationService.updateSaveRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                if (lodash.size(data.chTypeToComplaintList) > 0) {
                    if (this.selectMultipleRelation) {
                        this.gridData.push(...data.chTypeToComplaintList);
                    } else {
                        let index: number = this.gridData.indexOf(this.selectedRelation);
                        if (index != -1) {
                            this.selectedRelation = data.chTypeToComplaintList[0];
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
        let params: ChTypeToComplaintDeleteRequestDTO = {
            "chTypeToComplaint": this.selectedRelation,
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
