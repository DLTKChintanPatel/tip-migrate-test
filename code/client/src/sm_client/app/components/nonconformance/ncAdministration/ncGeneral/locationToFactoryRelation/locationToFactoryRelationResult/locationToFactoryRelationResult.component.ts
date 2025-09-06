import * as lodash from 'lodash';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import { LocationToFactoryRelationDomain } from "../locationToFactoryRelation.domain";
import { LocationToFactoryRelationService } from "../locationToFactoryRelation.service";
import { LocationToFactoryRelationCommonController } from "../locationToFactoryRelationCommon.controller";
import { LocationToFactoryRelationResultService } from "./locationToFactoryRelationResult.service";
import { FactoryFindFormComponent, FactoryFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { DOMAIN_EVENT_TYPES, GRID_CONTAINERS_GENERIC_NAMES } from "src/sm_client/app/components/common/enums-angular";
import { LocationCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model";
import { LocationFactoryRelDTO } from "src/sm_client/app/common/dataservice/dto/locationFactoryRelDTO.model";
import { LocationFactoryRelSaveUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/locationFactoryRelSaveUpdateRequestDTO.model";
import { ValueChangedEvent } from "devextreme/ui/text_box";
import dxDataGrid, { CellClickEvent, ColumnEditCellTemplateData, ContentReadyEvent, EditingStartEvent, SelectionChangedEvent } from "devextreme/ui/data_grid";
import { LocationFactoryRelDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/locationFactoryRelDeleteRequestDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "src/sm_client/app/components/baseComponent.controller";
import { isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { GLocationFactoryRel } from 'src/sm_client/app/common/dataservice/domain/gLocationFactoryRel.model';

@Component({
    selector: 'location-to-factory-relation-result',
    templateUrl: './locationToFactoryRelationResult.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],    
})
export class LocationToFactoryRelationResultComponent extends LocationToFactoryRelationCommonController implements OnInit, OnDestroy, AfterViewInit {
    relationGridHelper: GridHelper;
    relationGridConfig: TipGridConfig<LocationFactoryRelDTO>;
    relationGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    relationGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    relationGridData: LocationFactoryRelDTO[];
    selectedRelationIndex: number;
    selectedRelation: LocationFactoryRelDTO;
    selectedRelationOriginalData: LocationFactoryRelDTO;
    relationNewRecord: boolean;
    relationDataEdited: boolean;
    insertMultiple: boolean;
    disableDeleteButton: boolean;
    duplicateFactoryList: string[];
    factoryFindForm = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    @ViewChild(FactoryFindFormComponent) set factoryCodeFindFormInit(element: FactoryFindFormComponent) {
        this.factoryFindForm.componentSetter(element);
    }
    @ViewChild("relationGrid") relationGrid: GridComponent;

    constructor(public relationService: LocationToFactoryRelationResultService, locationToFactoryRelationService: LocationToFactoryRelationService, 
        locationToFactoryRelationDomain: LocationToFactoryRelationDomain, tipSharedService: TipSharedService, router: Router) {
        super('locationToFactoryRelationResult', locationToFactoryRelationDomain, locationToFactoryRelationService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.relationGridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOCATION_TO_FACTORY_RELATION_GRID_CONTAINER;
        this.relationGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOCATION_TO_FACTORY_RELATION_GRID_GENERIC_NAME;
        this.relationGridData = [];
        this.selectedRelation = {};
        this.duplicateFactoryList = [];
        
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
                "queryLbu":     this.domain.userData.usingChildren
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.relationGridData = data.locationFactoryRelList ?? [];
                }
            });
        }
    }

    getRelationGridConfig(): TipGridConfig<LocationFactoryRelDTO> {
        let gridConfig: TipGridConfig<LocationFactoryRelDTO> = GridComponent.getGridDefaultConfig(this.relationGridContainer);
        gridConfig.columns = this.relationService.getRelationListGridColumns(this.vari[0]);
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };

        let superOnContentReady: any = gridConfig.onContentReady;
        gridConfig.onContentReady = (e: ContentReadyEvent<LocationFactoryRelDTO, LocationFactoryRelDTO>) => {
            // TODO: Fix hlog usage - $log.info('onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e);
            if (lodash.size(this.relationGridData)) {
                let keys: LocationFactoryRelDTO[] = e.component.getSelectedRowKeys();
                if (!lodash.size(keys) && (!this.selectedRelationIndex || this.selectedRelationIndex < 0)) {
                    e.component.selectRowsByIndexes([0]);
                } else {
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                }
            }
            e.component.endUpdate();
        };

        gridConfig.onSelectionChanged = (e: SelectionChangedEvent<LocationFactoryRelDTO, LocationFactoryRelDTO>) => {
            // TODO: Fix hlog usage - $log.info('onSelectionChanged', e);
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
                    e.component.columnOption("factoryCode", "allowEditing", false);
                } else {
                    this.disableDeleteButton = false;
                    e.component.columnOption("factoryCode", "allowEditing", true);
                    e.component.columnOption("factoryCode", "cssClass", '');
                }
            } else {
                this.disableDeleteButton = true;
                e.component.columnOption("factoryCode", "allowEditing", false);
            }
        };
        
        gridConfig.onCellClick = (e: CellClickEvent<LocationFactoryRelDTO, LocationFactoryRelDTO>) => {
            if (!this.relationDataEdited && e.data) {
                this.selectedRelationIndex = this.relationGridData.indexOf(e.data);
                e.component.selectRowsByIndexes([this.selectedRelationIndex]);
            }
        };

        gridConfig.onEditingStart = (e: EditingStartEvent<LocationFactoryRelDTO, LocationFactoryRelDTO>) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            let index = this.relationGridData.indexOf(e.data);
            if (this.relationDataEdited && index != this.selectedRelationIndex) {
                e.cancel = true;
            }
        };

        gridConfig.stateStoring = this.relationGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.relationGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    showFindFormEllipsis(data: LocationFactoryRelDTO): boolean {
        return !this.domain.isViewOnly() && data.businessUnit == this.userData.businessUnit;
    }

    openGridFactoryFindForm(index: number): void {
        this.insertMultiple = false;
        if (!this.relationDataEdited || this.relationGridData[index] == this.selectedRelation) {
            this.factoryFindForm.loadComponent().then(element => {
                element.showFindForm(null, this.insertMultiple);
            });
        }
    }

    insertMultipleRelation(): void {
        this.insertMultiple = true;
        this.factoryFindForm.loadComponent().then(element => {
            element.showFindForm(null, this.insertMultiple);
        });
    }

    factoryFindFormGridClickOK(selectedRows: FactoryFindFormEvent): void {
        if (this.insertMultiple) {
            if (lodash.size(selectedRows)) {
                let relListToSave: GLocationFactoryRel[] = [];
                selectedRows.forEach(gfactoryCode => {
                    let exist: boolean = this.relationGridData.some(rel => rel.factoryCode == gfactoryCode.factoryCode);
                    if (exist) {
                        this.duplicateFactoryList.push(gfactoryCode.factoryCode);
                    } else {
                        let newRelation: GLocationFactoryRel = {
                            "locateCode":       this.domain.currentSelectedRecord.locateCode,
                            "factoryCode":      gfactoryCode.factoryCode,
                            "businessUnit":     this.userData.businessUnit
                        };
                        relListToSave.push(newRelation);
                    }
                });
                this.saveRelationChanges(relListToSave);
            }
        } else {
            if (lodash.size(selectedRows)) {
                this.selectedRelation.factoryCode = selectedRows[0].factoryCode;
                this.selectedRelation.factoryDesc = selectedRows[0].factoryDesc;
                this.selectedRelation.businessUnit = this.userData.businessUnit;
                this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
                this.selectedRelation.whoModified = this.userData.loginId;
                this.selectedRelation.dateModified = dateToFrmtDate(new Date());
                this.relationDataEdited = true;
            }
        }
    }

    saveRelationChanges(relList: GLocationFactoryRel[]) : void {
        let params: LocationFactoryRelSaveUpdateRequestDTO = {
            "locateCode":             this.domain.currentSelectedRecord.locateCode,
            "locationFactoryRelList": relList,
            "businessUnit":           this.userData.businessUnit == this.userData.masterBusinessUnit ? 
                                      this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "queryLbu":               this.domain.userData.usingChildren
        };
        this.relationService.updateSaveRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (lodash.size(data.duplicateFactoryList)) {
                    this.duplicateFactoryList = this.duplicateFactoryList.concat(data.duplicateFactoryList);
                }
                let promise: Promise<string> = Promise.resolve(this.enums.MESSAGE_DIALOG_BOX.OK);
                if (lodash.size(data.factoryListNotSharingModule)) {
                    let message: string = "";
                    if (this.insertMultiple) {
                        message = this.getVariMessage("ONE_OR_MORE_FACTORY_CODES_DO_NOT_SHARE_MODULE_WITH_LOCATION_CODE");
                        message = message.replace("%1%", data.factoryListNotSharingModule.join(", "));
                    } else {
                        message = "LOCATION_AND_FACTORY_CODE_DO_NOT_SHARE_MODULE";
                    }
                    promise = this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                if (lodash.size(this.duplicateFactoryList)) {
                    let message: string = "";
                    if (this.insertMultiple) {
                        this.relationGridData = data.locationFactoryRelList ?? [];
                        message = this.getVariMessage("DUPLICATE_FACTORY_CODES_ARE_NOT_ADDED");
                        message = message.replace("%1%", this.duplicateFactoryList.join(", "));
                    } else {
                        message = "DUPLICATE_LOCATION_FACTORY_REL_EXIST";
                    }
                    promise.then(res => this.showMessageBox(message, this.enums.MESSAGE_DIALOG_BOX.OK));
                    this.duplicateFactoryList = [];
                } else {
                    this.relationGridData = data.locationFactoryRelList ?? [];
                    this.relationNewRecord = false;
                    this.relationDataEdited = false;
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
        let newRelation: LocationFactoryRelDTO = {
            "locateCode":       this.domain.currentSelectedRecord.locateCode,
            "businessUnit":     this.userData.businessUnit,
            "whoModified":      this.userData.loginId,
            "dateModified":     dateToFrmtDate(new Date()),
        };
        this.relationGridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.relationGridData.length - 1;
        let dataGrid: dxDataGrid = this.relationGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
        this.openGridFactoryFindForm(this.selectedRelationIndex);
    }

    cancelRelationChanges(): void {
        if (this.relationNewRecord) {
            this.relationGridData.splice(this.relationGridData.length - 1, 1);
            if (lodash.size(this.relationGridData)) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.relationGridData[this.selectedRelationIndex];
                let dataGrid: dxDataGrid = this.relationGrid.getGridInstance();
                dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
            }
        } else {
            this.selectedRelation = this.selectedRelationOriginalData;
            this.relationGridData[this.selectedRelationIndex] = this.selectedRelationOriginalData;
        }
        this.relationNewRecord = false;
        this.relationDataEdited = false;
    }

    saveButtonClicked(): void {
        if (isNullOrEmptyString(this.selectedRelation.factoryCode)) {
            this.showMessageBox("ENTER_VALID_FACTORY_CODE", this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (this.relationGridData.map(rel => rel.factoryCode).indexOf(this.selectedRelation.factoryCode) != 
                   this.relationGridData.map(rel => rel.factoryCode).lastIndexOf(this.selectedRelation.factoryCode)) {
            this.showMessageBox("DUPLICATE_LOCATION_FACTORY_REL_EXIST", this.enums.MESSAGE_DIALOG_BOX.OK);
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
        let params: LocationFactoryRelDeleteRequestDTO = {
            "locationFactoryRel": this.selectedRelation,
            "businessUnit":       this.userData.businessUnit == this.userData.masterBusinessUnit ? 
                                  this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
        });
    }

    removeFromRelationGrid(): void {
        if (lodash.size(this.relationGridData)) {
            let index = this.relationGridData.indexOf(this.selectedRelation);
            if (index != -1) {
                this.relationGridData.splice(index, 1);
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

    onFactoryValueChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData): void {
        options.data.factoryCode = lodash.toUpper(e.value);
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
}// Missing CommonModule export
