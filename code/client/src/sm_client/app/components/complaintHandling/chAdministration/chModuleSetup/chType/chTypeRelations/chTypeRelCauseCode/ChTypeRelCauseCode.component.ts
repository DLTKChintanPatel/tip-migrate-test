// LINT_TAG 4D2A125474AAE63BDCCBE8088D488E641BAD8F23F864CA88F8C2167D028B74B
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ChTypeRelCauseCodeService } from './ChTypeRelCauseCode.service';
import { ChTypeService } from '../../chType.service';
import { ChTypeDomain } from '../../chType.domain';
// Module Specific common controler that extends BaseComponentController can be used
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { ChTypeToCauseDTO } from 'src/sm_client/app/common/dataservice/dto/ChTypeToCauseDTO.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { ChTypeCommonController } from '../../chTypeCommon.controller';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { ChTypeToCauseCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToCauseCodeListRequestDTO.model';
import { CauseCodeFindFormComponent, CauseCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/causeCodeFindForm/causeCodeFindForm.component';
import dxDataGrid, { CellClickEvent, EditorPreparingEvent } from 'devextreme/ui/data_grid';
import { GCauseCodes } from 'src/sm_client/app/common/dataservice/domain/gCauseCodes.model';
import { ChTypeToCauseCodeSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToCauseCodeSaveRequestDTO.model';
import { ChTypeToCauseCodeDeleteDTO } from 'src/sm_client/app/common/dataservice/dto/chTypeToCauseCodeDeleteDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
    selector: 'ch-type-rel-cause-code',
    templateUrl: './ChTypeRelCauseCode.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,        FormsModule,
        CauseCodeFindFormComponent
    ],    
})
export class ChTypeRelCauseCodeComponent extends ChTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<ChTypeToCauseDTO, ChTypeDomain, ChTypeRelCauseCodeService> {

    messageDialogBoxService: MessageDialogBoxService;
    selectedRelationIndex: number;
    selectedRelation: ChTypeToCauseDTO;
    selectedRelationOriginalData: ChTypeToCauseDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: ChTypeToCauseDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<ChTypeToCauseDTO>;
    gridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridContainerGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    causeCodeFindForm = new LazyLoadedChildHelper<CauseCodeFindFormComponent>();

    @ViewChild(CauseCodeFindFormComponent) set causeCodeFindFormInit(element: CauseCodeFindFormComponent) {
        this.causeCodeFindForm.componentSetter(element);
    };

    constructor(public relationService: ChTypeRelCauseCodeService, public domain: ChTypeDomain,
        public chTypeService: ChTypeService, public tipSharedService: TipSharedService) {
        super("ChTypeRelCauseCode", domain, tipSharedService);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CH_TYPE_REL_CAUSE_CODE_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.CH_TYPE_REL_CAUSE_CODE_GRID_GENERIC_NAME;
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.setEditingAccess();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });
        
        this.subscribeToEventQueueService(this.domain, "CH_TYPE_RECORD_CHANGED", () => {
            this.loadGridData();
            this.setEditingAccess();
        });

        this.subscribeToEventQueueService(this.domain, "CH_SHOW_HISTORY_CHANGED", () => {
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
            let params: ChTypeToCauseCodeListRequestDTO = {
                "chType": this.domain.currentSelectedRecord.chType,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.chTypeToCauseList != null) {
                        this.gridData = data.chTypeToCauseList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig(): TipGridConfig<ChTypeToCauseDTO> {
        let gridColumns: Array<TipGridColumn> = this.relationService.getGridColumns(this.vari[0]);
        let gridConfig: TipGridConfig<ChTypeToCauseDTO> = GenericRelationTabUtils.getDefaultRelationTabGridConfig<ChTypeToCauseDTO,
            ChTypeDomain, ChTypeRelCauseCodeService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e: CellClickEvent) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("causeCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("causeCode", "allowEditing", true);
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
            // TODO: Fix hlog usage - $log.info('onEditorPreparing', e);
            if(e.parentType != 'filterRow') {
                if (e.dataField == 'causeCode') {
                    e.editorElement.classList.add("uppercase");
                    e.editorOptions.maxLength = 8;
                    e.editorOptions.onValueChanged = (args) => {
                        // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                        e.row.data["causeCode"] = args.value;
                        e.row.data.isEdited = "T";
                        this.domain.relationDataEdited = true;
                    };
                }
            }
        };

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridColumns);

        return gridConfig;
    }

    showFindFormEllipsis(data): boolean {
        return !(this.relationIsScreenReadOnly || data.businessUnit !== this.userData.businessUnit);
    }

    openGridCauseCodeFindForm(index: number): void {
        let datagrid: dxDataGrid = this.dataGrid.getGridInstance();
        let record: ChTypeToCauseDTO = datagrid.getKeyByRowIndex(index);
        if (!(this.domain.relationDataEdited && !lodash.isEqual(record, this.selectedRelation))) {
            this.selectMultipleRelation = false;
            if (!this.domain.relationDataEdited || lodash.isEqual(this.gridData[index], this.selectedRelation)) {
                this.causeCodeFindForm.loadComponent().then(component => {
                    component.showFindForm('CH', this.selectMultipleRelation);
                })
            }
        }
    }

    insertMultipleRelation(): void {
        this.selectMultipleRelation = true;
        this.causeCodeFindForm.loadComponent().then(component => {
            component.showFindForm('CH', this.selectMultipleRelation);
        })
    }

    causeCodeFindFormGridMutipleClickOK(selectedRows: CauseCodeFindFormEvent): void {
        if (lodash.size(selectedRows) > 0) {
            let exist: boolean = selectedRows.some(item => this.gridData.some(item2 => item2.causeCode == item.causeCode));
            if (exist) {
                this.messageDialogBoxService.show(this.getVariMessage('DUPLICATE_CH_TYPE_TO_CAUSE_CD_REL'), MESSAGE_DIALOG_BOX.OK);
            } else {
                let relationList: ChTypeToCauseDTO[] = [];
                selectedRows.forEach((element: GCauseCodes) => {
                    if (element.causeCode) {
                        let relationRecord: ChTypeToCauseDTO = {
                            "chType":           this.domain.currentSelectedRecord.chType,
                            "causeCode":        element.causeCode,
                            "origBusinessUnit": element.businessUnit,
                            "businessUnit":     this.userData.businessUnit
                        };
                        relationList.push(relationRecord);
                    }
                });
                let params: ChTypeToCauseCodeSaveRequestDTO = {
                    "chTypeToCauseList": relationList,
                    "businessUnit":      this.userData.businessUnit
                };
                this.saveRelations(params);
            }
        }
    }

    causeCodeFindFormGridClickOK(selectedRows: CauseCodeFindFormEvent): void {
        if(this.selectMultipleRelation) {
            this.causeCodeFindFormGridMutipleClickOK(selectedRows);
        }
        else {
            if (lodash.size(selectedRows) > 0 && selectedRows[0].causeCode) {
                this.selectedRelation.causeCode = selectedRows[0].causeCode;
                this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
                this.selectedRelation.description = selectedRows[0].causeLongDesc;
                this.domain.relationDataEdited = true;
            }
        }
    }

    onCauseCodeValueChanged(e: ValueChangedEvent): void {
        // TODO: Fix hlog usage - $log.info('onCauseCodeValueChanged: ', e);
        this.selectedRelation.causeCode = lodash.toUpper(e.value);
        this.domain.relationDataEdited = true;
    }

    addRelation(): void {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: ChTypeToCauseDTO = {
            "chType":           this.domain.currentSelectedRecord.chType,
            "causeCode":        null,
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
        let params: ChTypeToCauseCodeSaveRequestDTO = {
            "chTypeToCauseList": [this.selectedRelation],
            "businessUnit":      this.userData.businessUnit
        };
        if (this.selectedRelation.causeCode) {
            if (this.gridData.map(item => item.causeCode).indexOf(this.selectedRelation.causeCode) ==
                this.gridData.map(item => item.causeCode).lastIndexOf(this.selectedRelation.causeCode)) {
                this.saveRelations(params);
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('DUPLICATE_CH_TYPE_TO_CAUSE_CD_REL'), MESSAGE_DIALOG_BOX.OK);
            }
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_CAUSE_CODE"), MESSAGE_DIALOG_BOX.OK);
        }
    }

    saveRelations(params: ChTypeToCauseCodeSaveRequestDTO): void {
        this.relationService.updateSaveRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.chTypeToCauseList && lodash.size(data.chTypeToCauseList) > 0) {
                    if (this.selectMultipleRelation) {
                        this.gridData.push(...data.chTypeToCauseList);
                    } else {
                        let index: number = this.gridData.indexOf(this.selectedRelation);
                        if (index != -1) {
                            this.selectedRelation = data.chTypeToCauseList[0];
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
        let params: ChTypeToCauseCodeDeleteDTO = {
            "chTypeToCause": this.selectedRelation,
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
