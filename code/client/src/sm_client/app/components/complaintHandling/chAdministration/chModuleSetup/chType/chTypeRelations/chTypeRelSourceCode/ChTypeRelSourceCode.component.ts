// LINT_TAG 4D2A125474AAE63BDCCBE8088D488E641BAD8F23F864CA88F8C2167D028B74B
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChTypeRelSourceCodeService } from './ChTypeRelSourceCode.service';
import { ChTypeService } from '../../chType.service';
import { ChTypeDomain } from '../../chType.domain';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { ChTypeToSourceDTO } from 'src/sm_client/app/common/dataservice/dto/ChTypeToSourceDTO.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { ChTypeCommonController } from '../../chTypeCommon.controller';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { ChTypeToSourceListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToSourceListRequestDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { SourceCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/sourceCodeFindForm/sourceCodeFindForm.component';
import dxDataGrid from 'devextreme/ui/data_grid';
import { ChTypeToSourceSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToSourceSaveUpdateRequestDTO.model';
import { ChTypeToSourceDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToSourceDeleteRequestDTO.model';
import { ChSource } from 'src/sm_client/app/common/dataservice/domain/chSource.model';

@Component({
    selector: 'ch-type-rel-source-code',
    templateUrl: './ChTypeRelSourceCode.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        SourceCodeFindFormComponent
    ],    
})
export class ChTypeRelSourceCodeComponent extends ChTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<ChTypeToSourceDTO, ChTypeDomain, ChTypeRelSourceCodeService> {

    selectedRelationIndex: number;
    selectedRelation: ChTypeToSourceDTO;
    selectedRelationOriginalData: ChTypeToSourceDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    messageDialogBoxService: MessageDialogBoxService;
    gridData: ChTypeToSourceDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<ChTypeToSourceDTO>;
    gridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridContainerGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    sourceCodeFindFormComponent= new LazyLoadedChildHelper<SourceCodeFindFormComponent>();

    @ViewChild(SourceCodeFindFormComponent) set sourceCodeFindFormInit(element: SourceCodeFindFormComponent) {
        this.sourceCodeFindFormComponent.componentSetter(element);
    }

    constructor(public relationService: ChTypeRelSourceCodeService, public domain: ChTypeDomain,
        public chTypeService: ChTypeService, public tipSharedService: TipSharedService) {
        super("ChTypeRelSourceCode", domain, tipSharedService);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_TYPE_REL_SOURCE_CODE_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_TYPE_REL_SOURCE_CODE_GRID_GENERIC_NAME;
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
            let params: ChTypeToSourceListRequestDTO = {
                "chType": this.domain.currentSelectedRecord.chType,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.chTypeToSourceList != null) {
                        this.gridData = data.chTypeToSourceList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig(): TipGridConfig<ChTypeToSourceDTO> {
        let gridColumns: Array<TipGridColumn> = this.relationService.getGridColumns(this.vari[0]);
        let gridConfig: TipGridConfig<ChTypeToSourceDTO> = GenericRelationTabUtils.getDefaultRelationTabGridConfig<ChTypeToSourceDTO,
            ChTypeDomain, ChTypeRelSourceCodeService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            // TODO: Fix hlog usage - $log.info('onCellClick', e);
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("sourceCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("sourceCode", "allowEditing", true);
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
            if (e.dataField == 'sourceCode') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.sourceCode = args.value;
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

    openGridSourceCodeFindForm(index: number): void {
        let datagrid: dxDataGrid = this.dataGrid.getGridInstance();
        let record: ChTypeToSourceDTO = datagrid.getKeyByRowIndex(index);
        if (!(this.domain.relationDataEdited && !lodash.isEqual(record, this.selectedRelation))) {
            this.selectMultipleRelation = false;
            if (!this.domain.relationDataEdited || lodash.isEqual(this.gridData[index], this.selectedRelation)) {
                this.sourceCodeFindFormComponent.loadComponent().then(component => {
                    component.showFindForm(this.selectMultipleRelation);
                })
            }
        }
    }

    insertMultipleRelation(): void {
        this.selectMultipleRelation = true;
        this.sourceCodeFindFormComponent.loadComponent().then(component => {
            component.showFindForm(this.selectMultipleRelation);
        })
    }

    sourceCodeFindFormGridMutipleClickOK(selectedRows: ChSource[]): void {
        if (lodash.size(selectedRows) > 0) {
            let exist: boolean = selectedRows.some(item => this.gridData.some(item2 => item2.sourceCode == item.sourceCode));
            if (exist) {
                this.messageDialogBoxService.show(this.getVariMessage('DUPLICATE_CH_TYPE_TO_SOURCE_CD_REL'), MESSAGE_DIALOG_BOX.OK);
            } else {
                let relationList: ChTypeToSourceDTO[] = [];
                selectedRows.forEach((element: ChSource) => {
                    if (element.sourceCode) {
                        let relationRecord: ChTypeToSourceDTO = {
                            "chType":           this.domain.currentSelectedRecord.chType,
                            "sourceCode":       element.sourceCode,
                            "origBusinessUnit": element.businessUnit,
                            "businessUnit":     this.userData.businessUnit
                        };
                        relationList.push(relationRecord);
                    }
                });
                let params: ChTypeToSourceSaveUpdateRequestDTO = {
                    "chTypeToSourceList": relationList,
                    "businessUnit":      this.userData.businessUnit
                };
                this.saveRelations(params);
            }
        }
    }

    sourceCodeFindFormGridClickOK(selectedRows: ChSource[]): void {
        if(this.selectMultipleRelation) {
            this.sourceCodeFindFormGridMutipleClickOK(selectedRows);
        }
        else {
            if (lodash.size(selectedRows) > 0 && selectedRows[0].sourceCode) {
                this.selectedRelation.sourceCode = selectedRows[0].sourceCode;
                this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
                this.selectedRelation.description = selectedRows[0].sourceLongDesc;
                this.domain.relationDataEdited = true;
            }
        }
    }

    onSourceCodeValueChanged(e: ValueChangedEvent): void {
        // TODO: Fix hlog usage - $log.info('onSourceCodeValueChanged: ', e);
        this.selectedRelation.sourceCode = lodash.toUpper(e.value);
        this.domain.relationDataEdited = true;
    }

    addRelation(): void {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: ChTypeToSourceDTO = {
            "chType":           this.domain.currentSelectedRecord.chType,
            "sourceCode":       null,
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
        let params: ChTypeToSourceSaveUpdateRequestDTO = {
            "chTypeToSourceList": [this.selectedRelation],
            "businessUnit":      this.userData.businessUnit
        };
        if (this.selectedRelation.sourceCode) {
            if (this.gridData.map(item => item.sourceCode).indexOf(this.selectedRelation.sourceCode) ==
                this.gridData.map(item => item.sourceCode).lastIndexOf(this.selectedRelation.sourceCode)) {
                this.saveRelations(params);
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('DUPLICATE_CH_TYPE_TO_SOURCE_CD_REL'), MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_SOURCE_CODE"), MESSAGE_DIALOG_BOX.OK);
        }
    }

    saveRelations(params: ChTypeToSourceSaveUpdateRequestDTO): void {
        this.relationService.updateSaveRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                if (lodash.size(data.chTypeToSourceList) > 0) {
                    if (this.selectMultipleRelation) {
                        this.gridData.push(...data.chTypeToSourceList);
                    } else {
                        let index: number = this.gridData.indexOf(this.selectedRelation);
                        if (index != -1) {
                            this.selectedRelation = data.chTypeToSourceList[0];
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
        let params: ChTypeToSourceDeleteRequestDTO = {
            "chTypeToSource": this.selectedRelation,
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
