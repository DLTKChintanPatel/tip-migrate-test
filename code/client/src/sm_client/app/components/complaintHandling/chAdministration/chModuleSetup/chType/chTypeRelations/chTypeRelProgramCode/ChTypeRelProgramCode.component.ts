// LINT_TAG 4D2A125474AAE63BDCCBE8088D488E641BAD8F23F864CA88F8C2167D028B74B
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChTypeRelProgramCodeService } from './ChTypeRelProgramCode.service';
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
import dxDataGrid from 'devextreme/ui/data_grid';
import { ChTypeToProgramListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToProgramListRequestDTO.model';
import { ChTypeToProgramCodeDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToProgramCodeDTO.model';
import { ProgramFindFormComponent, ProgramFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component';
import { ChTypeToProgramSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToProgramSaveUpdateRequestDTO.model';
import { ChTypeToProgramDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToProgramDeleteRequestDTO.model';
import { GProgramCode } from 'src/sm_client/app/common/dataservice/domain/gProgramCode.model';

@Component({
    selector: 'ch-type-rel-program-code',
    templateUrl: './ChTypeRelProgramCode.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],    
})
export class ChTypeRelProgramCodeComponent extends ChTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<ChTypeToProgramCodeDTO, ChTypeDomain, ChTypeRelProgramCodeService> {

    selectedRelationIndex: number;
    selectedRelation: ChTypeToProgramCodeDTO;
    selectedRelationOriginalData: ChTypeToProgramCodeDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    messageDialogBoxService: MessageDialogBoxService;
    gridData: ChTypeToProgramCodeDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<ChTypeToProgramCodeDTO>;
    gridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridContainerGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    programCodeFindFormComponent= new LazyLoadedChildHelper<ProgramFindFormComponent>();

    @ViewChild(ProgramFindFormComponent) set programCodeFindFormInit(element: ProgramFindFormComponent) {
        this.programCodeFindFormComponent.componentSetter(element);
    }

    constructor(public relationService: ChTypeRelProgramCodeService, public domain: ChTypeDomain,
        public chTypeService: ChTypeService, public tipSharedService: TipSharedService) {
        super("ChTypeRelProgramCode", domain, tipSharedService);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_TYPE_REL_PROGRAM_CODE_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_TYPE_REL_PROGRAM_CODE_GRID_GENERIC_NAME;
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
            let params: ChTypeToProgramListRequestDTO = {
                "chType": this.domain.currentSelectedRecord.chType,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.chTypeToProgramList != null) {
                        this.gridData = data.chTypeToProgramList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig(): TipGridConfig<ChTypeToProgramCodeDTO> {
        let gridColumns: Array<TipGridColumn> = this.relationService.getGridColumns(this.vari[0]);
        let gridConfig: TipGridConfig<ChTypeToProgramCodeDTO> = GenericRelationTabUtils.getDefaultRelationTabGridConfig<ChTypeToProgramCodeDTO,
            ChTypeDomain, ChTypeRelProgramCodeService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onCellClick', e);
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("programCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("programCode", "allowEditing", true);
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
            if (e.dataField == 'programCode') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.programCode = args.value;
                    this.domain.relationDataEdited = true;
                };
            }
        };

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridColumns);
        return gridConfig;
    }

    showFindFormEllipsis(data: any): boolean {
        return !(this.relationIsScreenReadOnly || data.businessUnit !== this.userData.businessUnit);
    }

    openGridProgramCodeFindForm(index: number): void {
        let datagrid: dxDataGrid = this.dataGrid.getGridInstance();
        let record: ChTypeToProgramCodeDTO = datagrid.getKeyByRowIndex(index);
        if (!(this.domain.relationDataEdited && !lodash.isEqual(record, this.selectedRelation))) {
            this.selectMultipleRelation = false;
            if (!this.domain.relationDataEdited || lodash.isEqual(this.gridData[index], this.selectedRelation)) {
                this.programCodeFindFormComponent.loadComponent().then(component => {
                    component.showFindForm(null, this.selectMultipleRelation);
                })
            }
        }
    }

    insertMultipleRelation(): void {
        this.selectMultipleRelation = true;
        this.programCodeFindFormComponent.loadComponent().then(component => {
            component.showFindForm(null, this.selectMultipleRelation);
        })
    }

    programCodeFindFormGridMutipleClickOK(selectedRows: ProgramFindFormEvent): void {
        if (lodash.size(selectedRows) > 0) {
            let exist: boolean = selectedRows.some(item => this.gridData.some(item2 => item2.programCode == item.programCode));
            if (exist) {
                this.messageDialogBoxService.show(this.getVariMessage('DUPLICATE_CH_TYPE_TO_PROGRAM_CD_REL'), MESSAGE_DIALOG_BOX.OK);
            } else {
                let relationList: ChTypeToProgramCodeDTO[] = [];
                selectedRows.forEach((element: GProgramCode) => {
                    if (element.programCode) {
                        let relationRecord: ChTypeToProgramCodeDTO = {
                            "chType":           this.domain.currentSelectedRecord.chType,
                            "programCode":      element.programCode,
                            "origBusinessUnit": element.businessUnit,
                            "businessUnit":     this.userData.businessUnit
                        };
                        relationList.push(relationRecord);
                    }
                });
                let params: ChTypeToProgramSaveUpdateRequestDTO = {
                    "chTypeToProgramList":  relationList,
                    "businessUnit":         this.userData.businessUnit
                };
                this.saveRelations(params);
            }
        }
    }

    programCodeFindFormGridClickOK(selectedRows: ProgramFindFormEvent): void {
        if(this.selectMultipleRelation) {
            this.programCodeFindFormGridMutipleClickOK(selectedRows);
        }
        else {
            if (lodash.size(selectedRows) > 0 && selectedRows[0].programCode) {
                this.selectedRelation.programCode = selectedRows[0].programCode;
                this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
                this.selectedRelation.description = selectedRows[0].programDesc;
                this.domain.relationDataEdited = true;
            }
        }
    }

    onProgramCodeValueChanged(e: ValueChangedEvent): void {
        // TODO: Fix hlog usage - $log.info('onProgramCodeValueChanged: ', e);
        this.selectedRelation.programCode = lodash.toUpper(e.value);
        this.domain.relationDataEdited = true;
    }

    addRelation(): void {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: ChTypeToProgramCodeDTO = {
            "chType":           this.domain.currentSelectedRecord.chType,
            "programCode":      null,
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
        let params: ChTypeToProgramSaveUpdateRequestDTO = {
            "chTypeToProgramList": [this.selectedRelation],
            "businessUnit":      this.userData.businessUnit
        };
        if (this.selectedRelation.programCode) {
            if (this.gridData.map(item => item.programCode).indexOf(this.selectedRelation.programCode) ==
                this.gridData.map(item => item.programCode).lastIndexOf(this.selectedRelation.programCode)) {
                this.saveRelations(params);
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('DUPLICATE_CH_TYPE_TO_PROGRAM_CD_REL'), MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_PROGRAM_CODE"), MESSAGE_DIALOG_BOX.OK);
        }
    }

    saveRelations(params: ChTypeToProgramSaveUpdateRequestDTO): void {
        this.relationService.updateSaveRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                if (lodash.size(data.chTypeToProgramList) > 0) {
                    if (this.selectMultipleRelation) {
                        this.gridData.push(...data.chTypeToProgramList);
                    } else {
                        let index: number = this.gridData.indexOf(this.selectedRelation);
                        if (index != -1) {
                            this.selectedRelation = data.chTypeToProgramList[0];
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

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_RECORD_CONFIRM'), MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params: ChTypeToProgramDeleteRequestDTO = {
            "chTypeToProgram": this.selectedRelation,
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

    removeFromRelationGrid() {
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
