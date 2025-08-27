// LINT_TAG 4D2A125474AAE63BDCCBE8088D488E641BAD8F23F864CA88F8C2167D028B74B
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChTypeRelCaTypeService } from './ChTypeRelCaType.service';
// Module Specific common controler that extends BaseComponentController can be used
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ChTypeCaTypeDTO } from 'src/sm_client/app/common/dataservice/dto/ChTypeCaTypeDTO.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { ChTypeService } from '../../chType.service';
import { ChTypeDomain } from '../../chType.domain';
import { ChTypeCommonController } from '../../chTypeCommon.controller';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { CaType } from 'src/sm_client/app/common/dataservice/domain/caType.model';
import { ChTypeToCaTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToCaTypeListRequestDTO.model';
import { CaTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caTypeRequestDTO.model';
import { ChTypeToCaTypeSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToCaTypeSaveUpdateRequestDTO.model';
import dxDataGrid, { CellClickEvent, EditorPreparingEvent } from 'devextreme/ui/data_grid';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';

@Component({
    selector: 'ch-type-rel-ca-type',
    templateUrl: './ChTypeRelCaType.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule
    ],    
})
export class ChTypeRelCaTypeComponent extends ChTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<ChTypeCaTypeDTO, ChTypeDomain, ChTypeRelCaTypeService> {

    selectedRelationIndex: number;
    selectedRelation: ChTypeCaTypeDTO;
    selectedRelationOriginalData: ChTypeCaTypeDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    
    gridData: ChTypeCaTypeDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<ChTypeCaTypeDTO>;
    gridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridContainerGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    messageDialogBoxService: MessageDialogBoxService;
    caTypeLookUpData: string[];
    caTypeDataMap: CaType;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(public relationService: ChTypeRelCaTypeService, public domain: ChTypeDomain,
        public chTypeService: ChTypeService, public tipSharedService: TipSharedService) {
        super("ChTypeRelCaType", domain, tipSharedService);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_TYPE_REL_CA_TYPE_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_TYPE_REL_CA_TYPE_GRID_GENERIC_NAME;
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.caTypeLookUpData = [];
        this.setEditingAccess();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });
        
        this.subscribeToEventQueueService(this.domain, "CH_SHOW_HISTORY_CHANGED", () => {
            this.setEditingAccess();
        })

        this.subscribeToEventQueueService(this.domain, "CH_TYPE_RECORD_CHANGED", () => {
            if(!this.domain.showHistory) {
                this.loadGridData();
            }
            this.setEditingAccess();
        });
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        // this.gridConfig = this.getGridConfig();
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
        if (lodash.size(this.caTypeLookUpData) < 1) {
            let params: CaTypeRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            this.relationService.getCATypeList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.caTypeDataMap = data.caTypeList.reduce((acc, item) => Object.assign(acc, { [item.type]: item }), {});
                    this.caTypeLookUpData = data.caTypeList.map(item => item.type);
                    this.gridConfig = this.getGridConfig();
                }
            });
        } else {
            this.gridConfig = this.getGridConfig();
        }
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.chType) {
            let params: ChTypeToCaTypeListRequestDTO = {
                "chType":       this.domain.currentSelectedRecord.chType,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };

            this.relationService.getChTypeToCaTypeList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.caTypeRelList != null) {
                        this.gridData = data.caTypeRelList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig(): TipGridConfig<ChTypeCaTypeDTO> {
        let gridColumns: Array<TipGridColumn> = this.relationService.getGridColumns(this.vari[0], this.caTypeLookUpData);
        let gridConfig: TipGridConfig<ChTypeCaTypeDTO> = GenericRelationTabUtils.getDefaultRelationTabGridConfig<ChTypeCaTypeDTO,
            ChTypeDomain, ChTypeRelCaTypeService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e: CellClickEvent) => {
            if (this.domain.relationDataEdited == false) {
                if (e.data) {
                    this.selectedRelationIndex = this.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                    this.selectedRelation = e.data;
                }
                this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
            }
            if (this.relationIsScreenReadOnly || (this.selectedRelation.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("caType", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("caType", "allowEditing", true);
            }
        };

        gridConfig.onEditorPreparing = (e: EditorPreparingEvent) => {
            if (e.dataField == 'caType') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.caType = args.value;
                    this.domain.relationDataEdited = true;
                    this.populateCaTypeDesc(args.value, e);
                };
            }
        };

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridColumns);

        return gridConfig;
    }

    addRelation(): void {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: ChTypeCaTypeDTO = {
            "chType":       this.domain.currentSelectedRecord.chType,
            "description":  null,
            "businessUnit": this.userData.businessUnit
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
    }

    saveRelationChanges(): void {
        let params: ChTypeToCaTypeSaveUpdateRequestDTO = {
            "chTypeCaTypeRel": this.selectedRelation,
            "businessUnit":    this.userData.businessUnit
        };
        if (params.chTypeCaTypeRel.caType) {
            if (this.gridData.map(item => item.caType).indexOf(this.selectedRelation.caType) ==
            this.gridData.map(item => item.caType).lastIndexOf(this.selectedRelation.caType)) {
                this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let index: number = this.gridData.indexOf(this.selectedRelation);
                        if (index != -1) {
                            this.selectedRelation = data.chTypeCaTypeRelWithDesc;
                            this.gridData[index] = this.selectedRelation;
                        }
                        this.isCreatingNewRelation = false;
                        this.domain.relationDataEdited = false;
                    }
                });
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('DUPLICATE_CH_TYPE_TO_CA_TYPE_REL'), MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_CA_TYPE"), MESSAGE_DIALOG_BOX.OK);
        }
    }

    openDeleteRelationConfirmation(): void {
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_RECORD_CONFIRM'), MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation(): void {
        let params: ChTypeToCaTypeSaveUpdateRequestDTO = {
            "chTypeCaTypeRel": this.selectedRelation,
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
        if (lodash.size(this.gridData) > 0) {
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

    populateCaTypeDesc(caType: string, e: EditorPreparingEvent<any, any>): void {
        if (caType)
            e.row.data.description = this.caTypeDataMap[caType].typeDesc;
        else
            e.row.data.description = "";
    }
}
