import $log from 'hlog';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from "@angular/core";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { LocationToFactoryRelationDomain } from "../locationToFactoryRelation.domain";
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
import { ColumnEditCellTemplateData } from "devextreme/ui/data_grid";
import { LocationFactoryRelDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/locationFactoryRelDeleteRequestDTO.model";
import { CleanUpEvents, StateTransitionInfo } from "src/sm_client/app/components/baseComponent.controller";
import { isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { GLocationFactoryRel } from 'src/sm_client/app/common/dataservice/domain/gLocationFactoryRel.model';
import lodash from 'lodash';

@Component({
    selector: 'location-to-factory-relation-result',
    templateUrl: './locationToFactoryRelationResult.html'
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
    factoryCodeFindForm = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    @ViewChild(FactoryFindFormComponent) set factoryCodeFindFormInit(element: FactoryFindFormComponent) {
        this.factoryCodeFindForm.componentSetter(element);
    }
    @ViewChild("relationGrid") relationGrid: GridComponent;

    constructor(public relationService: LocationToFactoryRelationResultService, locationToFactoryRelationService: LocationToFactoryRelationService, locationToFactoryRelationDomain: LocationToFactoryRelationDomain, tipSharedService: TipSharedService) {
        super('locationToFactoryRelationResult', locationToFactoryRelationDomain, locationToFactoryRelationService, tipSharedService);
    }

    ngOnInit(): void {
        super.onInit();
        super.activate();
        this.relationGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CM_TYPE_REL_APPROVAL_GROUP_LIST_GRID_CONTAINER;
        this.relationGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CM_TYPE_REL_APPROVAL_GROUP_LIST_GRID_GENERIC_NAME;
        this.relationGridData = [];
        this.selectedRelation = {};
        this.relationNewRecord = false;
        this.relationDataEdited = false;
        
        this.subscribeToEventQueueService(this.domain, DOMAIN_EVENT_TYPES.RECORD_CHANGED, () => {
            this.loadRelationGridData();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.relationGridHelper = new GridHelper(this.angularDataService, this.relationGridContainer, 
            this.relationGridGenericName, this.relationGrid.getGridInstance());
        this.relationGridConfig = this.getRelationGridConfig();
        this.loadRelationGridData();
    }

    loadRelationGridData(): void {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.locateCode) {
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
                    this.relationGridData = data.locationFactoryRelList ? data.locationFactoryRelList : [];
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

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e);
            if (this.relationGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                if (keys.length == 0 && (!this.selectedRelationIndex || this.selectedRelationIndex < 0)) {
                    $log.info("Selecting First Row");
                    e.component.selectRowsByIndexes([0]);
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = this.relationGridData[this.selectedRelationIndex];
                } else {
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                }
            }
            e.component.endUpdate();
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (this.relationDataEdited == false) {
                this.selectedRelationIndex = this.relationGridData.indexOf(e.selectedRowsData[0]);
                this.selectedRelation = this.relationGridData[this.selectedRelationIndex];
            } else {
                e.component.selectRowsByIndexes([this.selectedRelationIndex]);
            }
            if (this.domain.isViewOnly() || (e.selectedRowsData.length > 0 && e.selectedRowsData[0].businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
            } else {
                this.disableDeleteButton = false;
            }
        };
        
        gridConfig.onCellClick = (e) => {
            if (this.domain.isViewOnly() || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("factoryCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("factoryCode", "allowEditing", true);
            }
            if (this.relationDataEdited == false) {
                if (e.data) {
                    this.selectedRelationIndex = this.relationGridData.indexOf(e.data);
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                }
                this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
            }
        };

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            let index = this.relationGridData.indexOf(e.data);
            if (this.relationDataEdited == true && index != this.selectedRelationIndex) {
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
            this.factoryCodeFindForm.loadComponent().then(element => {
                element.showFindForm(null, this.insertMultiple);
            });
        }
    }

    insertMultipleRelation(): void {
        this.insertMultiple = true;
        this.factoryCodeFindForm.loadComponent().then(element => {
            element.showFindForm(null, this.insertMultiple);
        });
    }

    factoryFindFormGridClickOK(selectedRows: FactoryFindFormEvent): void {
        if (this.insertMultiple) {
            if (selectedRows && selectedRows.length > 0) {
                // let exist = selectedRows.some(item => this.relationGridData.some(item2 => item2.factoryCode == item.factoryCode));
                let duplicateList: string[] = [];
                let relListToSave: GLocationFactoryRel[] = [];
                selectedRows.forEach(gfactoryCode => {
                    let exist: boolean = this.relationGridData.some(rel => rel.factoryCode == gfactoryCode.factoryCode);
                    if (exist) {
                        duplicateList.push(gfactoryCode.factoryCode)
                    } else {
                        let newRelation: GLocationFactoryRel = {
                            "locateCode":       this.domain.currentSelectedRecord.locateCode,
                            "factoryCode":      gfactoryCode.factoryCode,
                            "businessUnit":     this.userData.businessUnit
                        };
                        relListToSave.push(newRelation);
                    }
                })
                if (lodash.size(duplicateList)) {
                    let warningMessage: string = this.getVariMessage(this.vari[0].DUPLICATE_FACTORY_EXIST);
                    warningMessage = warningMessage.replace("%1%", duplicateList.join());
                    this.showMessageBox(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                this.saveRelationChanges(relListToSave);
            }
        } else {
            if (selectedRows && selectedRows[0] && selectedRows[0].factoryCode) {
                this.selectedRelation.factoryCode = selectedRows[0].factoryCode;
                this.selectedRelation.factoryDesc = selectedRows[0].factoryDesc;
                this.selectedRelation.businessUnit = this.userData.businessUnit;
                this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
                // this.selectedRelation.whoModified = this.userData.loginId;
                // this.selectedRelation.dateModified = dateToFrmtDate(new Date());
                this.relationDataEdited = true;
            }
        }
    }

    addRelation(): void {
        this.relationNewRecord = true;
        this.relationDataEdited = true;
        let newRelation: LocationFactoryRelDTO = {
            "locateCode":       this.domain.currentSelectedRecord.locateCode,
            "businessUnit":     this.userData.businessUnit,
            "origBusinessUnit": null,
            // "whoModified":      this.userData.loginId,
            // "dateModified":     dateToFrmtDate(new Date()),
        };
        this.relationGridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.relationGridData.length - 1;
        let dataGrid = this.relationGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
        this.openGridFactoryFindForm(this.selectedRelationIndex);
    }

    cancelRelationChanges(): void {
        if (this.relationNewRecord) {
            this.relationGridData.splice(this.relationGridData.length - 1, 1);
            if (this.relationGridData.length > 0) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.relationGridData[this.selectedRelationIndex];
                let dataGrid = this.relationGrid.getGridInstance();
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
            this.showMessageBox("DUPLICATE_LOCATION_TO_FACTORY_REL_EXIST", this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.saveRelationChanges([this.selectedRelation]);
        }

    }

    saveRelationChanges(relList: GLocationFactoryRel[]) : void {
        let params: LocationFactoryRelSaveUpdateRequestDTO = {
            "locateCode":             this.domain.currentSelectedRecord.locateCode,
            "locationFactoryRelList": relList
        };
        this.relationService.updateSaveRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.relationGridData = data.locationFactoryRelList;
                this.relationNewRecord = false;
                this.relationDataEdited = false;
            }
        });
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
            "locationFactoryRel": this.selectedRelation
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
        if (this.relationGridData && this.relationGridData.length > 0) {
            let index = this.relationGridData.indexOf(this.selectedRelation);
            if (index != -1) {
                this.relationGridData.splice(index, 1);
                if (this.relationGridData.length > 0) {
                    if (this.relationGridData.length == index) {
                        this.selectedRelationIndex--;
                    }
                    let dataGrid = this.relationGrid.getGridInstance();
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
        options.data.factoryCode = e.value ? e.value.toUpperCase() : "";
        this.relationDataEdited = true;
    }

    disabledCreateRelation() {
        return !this.domain.currentSelectedRecord || this.relationDataEdited || this.domain.isViewOnly()
            || !this.canEditRelationRecordBasedOnBu(this.domain.currentSelectedRecord.businessUnit);
    }

    disabledDeleteRelation() {
        return !this.domain.currentSelectedRecord || this.relationDataEdited  || this.domain.isViewOnly() 
            || this.disableDeleteButton || (this.userData.businessUnit != this.selectedRelation?.businessUnit);
    }

    disableSaveRelation() {
        return !this.relationDataEdited || this.domain.isViewOnly();
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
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