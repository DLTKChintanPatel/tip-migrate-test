import * as lodash from 'lodash';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import { LocationToWorkCenterRelationDomain } from '../locationToWorkCenterRelation.domain'; 
import { LocationToWorkCenterRelationService } from '../locationToWorkCenterRelation.service';
import { LocationToWorkCenterRelationCommonController } from '../locationToWorkCenterRelationCommon.component'; 
import { LocationToWorkCenterRelationResultService } from './locationToWorkCenterRelationResult.service'; 
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { LocationCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model";
import { LocationWorkCenterRelDTO } from 'src/sm_client/app/common/dataservice/dto/locationWorkCenterRelDTO.model'; 
import { LocationWorkCenterRelSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locationWorkCenterRelSaveUpdateRequestDTO.model';
import { ValueChangedEvent } from "devextreme/ui/text_box";
import dxDataGrid, { CellClickEvent, ColumnEditCellTemplateData, ContentReadyEvent, EditingStartEvent, SelectionChangedEvent } from "devextreme/ui/data_grid";
import { LocationWorkCenterRelDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locationWorkCenterRelDeleteRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from "src/sm_client/app/components/baseComponent.controller";
import { isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { GLocationWorkCenterRel } from 'src/sm_client/app/common/dataservice/domain/gLocationWorkCenterRel.model';
import { DxTextBoxModule } from 'devextreme-angular';

@Component({
    selector: 'location-to-work-center-relation-result',
    templateUrl: './locationToWorkCenterRelationResult.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        DxTextBoxModule,
        GridComponent,
        WorkCenterFindFormComponent
    ],    
})
export class LocationToWorkCenterRelationResultComponent extends LocationToWorkCenterRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    relationGridHelper: GridHelper;
    relationGridConfig: TipGridConfig<LocationWorkCenterRelDTO>;
    relationGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    relationGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    relationGridData: LocationWorkCenterRelDTO[];
    selectedRelationIndex: number;
    selectedRelation: LocationWorkCenterRelDTO;
    selectedRelationOriginalData: LocationWorkCenterRelDTO;
    relationNewRecord: boolean;
    relationDataEdited: boolean;
    insertMultiple: boolean;
    disableDeleteButton: boolean;
    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    duplicateWorkCenterList: string[];
    @ViewChild(WorkCenterFindFormComponent) set workCenterCodeFindFormInit(element: WorkCenterFindFormComponent) {
        this.workCenterFindForm.componentSetter(element);
    }
    @ViewChild("relationGrid") relationGrid: GridComponent;

    constructor(public relationService: LocationToWorkCenterRelationResultService, locationToWorkCenterRelationService: LocationToWorkCenterRelationService, 
        locationToWorkCenterRelationDomain: LocationToWorkCenterRelationDomain, tipSharedService: TipSharedService, router: Router) {
        super('locationToWorkCenterRelationResult', locationToWorkCenterRelationDomain, locationToWorkCenterRelationService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.relationGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOCATION_TO_WORK_CENTER_RELATION_GRID_CONTAINER;
        this.relationGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOCATION_TO_WORK_CENTER_LIST_GRID_GENERIC_NAME;
        this.relationGridData = [];
        this.selectedRelation = {};
        this.duplicateWorkCenterList = [];
        
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadRelationGridData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.relationGridHelper = new GridHelper(this.angularDataService, this.relationGridContainer, this.relationGridGenericName, this.relationGrid.getGridInstance());
        this.relationGridConfig = this.getRelationGridConfig();
        this.loadRelationGridData();
    }

    loadRelationGridData(): void {
        if (this.domain.currentSelectedRecord?.locateCode) {
            let params: LocationCodeListRequestDTO = {
                "locateCode":   this.domain.currentSelectedRecord.locateCode,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? 
                                this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
                "queryLbu":     this.domain.queryData.usingChildren
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.relationGridData = data.locationWorkCenterRelList ?? [];
                    this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.GRID_DATA_CHANGED);
                }
            });
        }
    }

    getRelationGridConfig(): TipGridConfig<LocationWorkCenterRelDTO> {
        let gridConfig: TipGridConfig<LocationWorkCenterRelDTO> = GridComponent.getGridDefaultConfig(this.relationGridContainer);
        gridConfig.columns = this.relationService.getRelationListGridColumns(this.lang());
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };

        let superOnContentReady: any = gridConfig.onContentReady;
        gridConfig.onContentReady = (e: ContentReadyEvent<LocationWorkCenterRelDTO, LocationWorkCenterRelDTO>) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            if (lodash.size(this.relationGridData)) {
                let keys: LocationWorkCenterRelDTO[] = e.component.getSelectedRowKeys();
                if (!lodash.size(keys) && (!this.selectedRelationIndex || this.selectedRelationIndex < 0)) {
                    e.component.selectRowsByIndexes([0]);
                } else {
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                }
            }
            e.component.endUpdate();
        };

        gridConfig.onSelectionChanged = (e: SelectionChangedEvent<LocationWorkCenterRelDTO, LocationWorkCenterRelDTO>) => {
            if (lodash.size(e.selectedRowsData)) {
                if (!this.relationDataEdited) {
                    this.selectedRelationIndex = this.relationGridData.indexOf(e.selectedRowsData[0]);
                    this.selectedRelation = this.relationGridData[this.selectedRelationIndex];
                    this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
                } else {
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                }
                if (this.domain.isViewOnly() || (e.selectedRowsData[0].businessUnit != this.userData.businessUnit)) {
                    this.disableDeleteButton = true;
                    e.component.columnOption("workCenter", "allowEditing", false);
                } else {
                    this.disableDeleteButton = false;
                    e.component.columnOption("workCenter", "allowEditing", true);
                    e.component.columnOption("workCenter", "cssClass", '');
                }
            } else {
                this.disableDeleteButton = true;
                e.component.columnOption("workCenter", "allowEditing", false);
            }
        };
        
        gridConfig.onCellClick = (e: CellClickEvent<LocationWorkCenterRelDTO, LocationWorkCenterRelDTO>) => {
            if (!this.relationDataEdited && e.data) {
                this.selectedRelationIndex = this.relationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([this.selectedRelationIndex]);
            }
        };

        gridConfig.onEditingStart = (e: EditingStartEvent<LocationWorkCenterRelDTO, LocationWorkCenterRelDTO>) => {
            let index = this.relationGridData.indexOf(e.data);
            if (this.relationDataEdited && index != this.selectedRelationIndex) {
                e.cancel = true;
            }
        };

        gridConfig.stateStoring = this.relationGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.relationGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    showFindFormEllipsis(data: LocationWorkCenterRelDTO): boolean {
        return !this.domain.isViewOnly() && data.businessUnit == this.userData.businessUnit;
    }

    openGridWorkCenterFindForm(index: number): void {
        this.insertMultiple = false;
        if (!this.relationDataEdited || this.relationGridData[index] == this.selectedRelation) {
            this.workCenterFindForm.loadComponent().then(element => {
                element.showFindForm(this.insertMultiple);
            });
        }
    }

    insertMultipleRelation(): void {
        this.insertMultiple = true;
        this.workCenterFindForm.loadComponent().then(element => {
            element.showFindForm(this.insertMultiple);
        });
    }

    workCenterFindFormGridClickOK(selectedRows: WorkCenterFindFormEvent): void {
        if (this.insertMultiple) {
            if (lodash.size(selectedRows)) {
                let relListToSave: GLocationWorkCenterRel[] = [];
                selectedRows.forEach(gworkCenterCode => {
                    let exist: boolean = this.relationGridData.some(rel => rel.workCenter == gworkCenterCode.workCenter);
                    if (exist) {
                        this.duplicateWorkCenterList.push(gworkCenterCode.workCenter);
                    } else {
                        let newRelation: GLocationWorkCenterRel = {
                            "locateCode":       this.domain.currentSelectedRecord.locateCode,
                            "workCenter":      gworkCenterCode.workCenter,
                            "businessUnit":     this.userData.businessUnit
                        };
                        relListToSave.push(newRelation);
                    }
                });
                this.saveRelationChanges(relListToSave);
            }
        } else {
            if (lodash.size(selectedRows)) {
                this.selectedRelation.workCenter = selectedRows[0].workCenter;
                this.selectedRelation.wcDesc = selectedRows[0].wcDesc;
                this.selectedRelation.businessUnit = this.userData.businessUnit;
                this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
                this.selectedRelation.whoModified = this.userData.loginId;
                this.selectedRelation.dateModified = dateToFrmtDate(new Date());
                this.relationDataEdited = true;
            }
        }
    }

    saveRelationChanges(relList: GLocationWorkCenterRel[]) : void {
        let params: LocationWorkCenterRelSaveUpdateRequestDTO = {
            "locateCode":             this.domain.currentSelectedRecord.locateCode,
            "locationWorkCenterRelList": relList,
            "businessUnit":           this.userData.businessUnit == this.userData.masterBusinessUnit ? 
                                      this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "queryLbu":               this.domain.queryData.usingChildren
        };
        this.relationService.updateSaveRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (lodash.size(data.duplicateWorkCenterList)) {
                    this.duplicateWorkCenterList = this.duplicateWorkCenterList.concat(data.duplicateWorkCenterList);
                }
                if (lodash.size(this.duplicateWorkCenterList)) {
                    let message: string = "";
                    if (this.insertMultiple) {
                        this.relationGridData = data.locationWorkCenterRelList ?? [];
                        this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.GRID_DATA_CHANGED);
                        message = this.getVariMessage("DUPLICATE_WORK_CENTERS_ARE_NOT_ADDED");
                        message = message.replace("%1%", this.duplicateWorkCenterList.join(", "));
                    } else {
                        message = "DUPLICATE_LOCATION_WORK_CENTER_REL_EXIST";
                    }
                    this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.duplicateWorkCenterList = [];
                } else {
                    this.relationGridData = data.locationWorkCenterRelList ?? [];
                    this.relationNewRecord = false;
                    this.relationDataEdited = false;
                    this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.GRID_DATA_CHANGED);
                }
                if (this.selectedRelationIndex > -1 && this.selectedRelationIndex < this.relationGridData.length) {
                    this.selectedRelation = this.relationGridData[this.selectedRelationIndex];
                }
            }
        });
    }

    addRelation(): void {
        this.relationNewRecord = true;
        this.relationDataEdited = true;
        let newRelation: LocationWorkCenterRelDTO = {
            "locateCode":       this.domain.currentSelectedRecord.locateCode,
            "businessUnit":     this.userData.businessUnit,
            "whoModified":      this.userData.loginId,
            "dateModified":     dateToFrmtDate(new Date()),
        };
        this.relationGridData = [...this.relationGridData, newRelation];
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.relationGridData.length - 1;
        let dataGrid: dxDataGrid = this.relationGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
        this.openGridWorkCenterFindForm(this.selectedRelationIndex);
    }

    cancelRelationChanges(): void {
        if (this.relationNewRecord) {
            this.relationGridData = this.relationGridData.slice(0, -1);
            if (lodash.size(this.relationGridData)) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.relationGridData[this.selectedRelationIndex];
                let dataGrid: dxDataGrid = this.relationGrid.getGridInstance();
                dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
            }
        } else {
            this.selectedRelation = this.selectedRelationOriginalData;
            const restored = [...this.relationGridData];
            restored[this.selectedRelationIndex] = this.selectedRelationOriginalData;
            this.relationGridData = restored;
        }
        this.relationNewRecord = false;
        this.relationDataEdited = false;
    }

    saveButtonClicked(): void {
        if (isNullOrEmptyString(this.selectedRelation.workCenter)) {
            this.showMessageBox("ENTER_VALID_WORK_CENTER", this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (this.relationGridData.map(rel => rel.workCenter).indexOf(this.selectedRelation.workCenter) != 
                   this.relationGridData.map(rel => rel.workCenter).lastIndexOf(this.selectedRelation.workCenter)) {
            this.showMessageBox("DUPLICATE_LOCATION_WORK_CENTER_REL_EXIST", this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.saveRelationChanges([this.selectedRelation]);
        }

    }

    openDeleteRelationConfirmation(): void {
        this.showMessageBox("DELETE_RECORD_CONFIRM", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation(): void {
        let params: LocationWorkCenterRelDeleteRequestDTO = {
            "locationWorkCenterRel": this.selectedRelation,
            "businessUnit":       this.userData.businessUnit == this.userData.masterBusinessUnit ? 
                                  this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
                this.domain.dispatchEvent(DOMAIN_EVENT_TYPES.GRID_DATA_CHANGED);
            }
        });
    }

    removeFromRelationGrid(): void {
        if (lodash.size(this.relationGridData)) {
            let index = this.relationGridData.indexOf(this.selectedRelation);
            if (index != -1) {
                this.relationGridData = this.relationGridData.filter((_, i) => i !== index);
                if (lodash.size(this.relationGridData)) {
                    if (this.relationGridData.length == index) {
                        this.selectedRelationIndex--;
                    }
                    let dataGrid: dxDataGrid = this.relationGrid.getGridInstance();
                    dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
                    this.selectedRelation = this.relationGridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = {};
                }
            }
        }
    }

    onWorkCenterValueChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData): void {
        options.data.workCenter = lodash.toUpper(e.value);
        this.relationDataEdited = true;
    }

    disabledCreateRelation(): boolean {
        return !this.domain.currentSelectedRecord || this.relationDataEdited || this.domain.isViewOnly()
            || !this.canEditRelationRecordBasedOnBu(this.domain.currentSelectedRecord.businessUnit);
    }

    disabledDeleteRelation(): boolean {
        return !this.domain.currentSelectedRecord || this.relationDataEdited  || this.domain.isViewOnly() 
            || this.disableDeleteButton || (this.userData.businessUnit != this.selectedRelation?.businessUnit);
    }

    disableSaveRelation(): boolean {
        return !this.relationDataEdited || this.domain.isViewOnly();
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.relationDataEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    this.showMessageBox("SAVE_DATA_WARNING", this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}