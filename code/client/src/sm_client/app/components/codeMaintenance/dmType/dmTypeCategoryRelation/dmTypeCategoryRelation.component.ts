import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmTypeCategoryRelationService } from './dmTypeCategoryRelation.service';
import { DmTypeDomain } from '../dmType.domain';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DmTypeCommonController } from '../dmTypeCommon.controller';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { DmTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeRequestDTO.model';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { DmTypeToCategoryRelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeToCategoryRelRequestDTO.model';
import { isNullOrEmpty, isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import { DMCategoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmCategoryRequestDTO.model';
import { DmTypeToCatRelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeToCatRelRequestDTO.model';
import { DmCategoryFindFormComponent, DmCategoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/dmCategoryFindForm/dmCategoryFindForm.component';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { DmTypeService } from '../dmType.service';

@Component({
    selector: 'dm-type-category-relation',
    templateUrl: './dmTypeCategoryRelation.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DmCategoryFindFormComponent
    ]
})
export class DmTypeCategoryRelation extends DmTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<DmTypeToCategoryRelRequestDTO, DmTypeDomain, DmTypeCategoryRelationService> {

    domain: DmTypeDomain;
    relationService: DmTypeCategoryRelationService;
    selectedRelationIndex: number;
    selectedRelation: DmTypeToCategoryRelRequestDTO;
    selectedRelationOriginalData: DmTypeToCategoryRelRequestDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: DmTypeToCategoryRelRequestDTO[];
    originalGridData: DmTypeToCategoryRelRequestDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<DmTypeToCategoryRelRequestDTO>;
    gridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridContainerGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    thisContext: DmTypeCategoryRelation;
    invalidDMCategoryCode: boolean;
    @ViewChild("dmTypeCategoryRelationGrid") dataGrid: GridComponent;
    dmCategoryFindForm = new LazyLoadedChildHelper<DmCategoryFindFormComponent>();
	@ViewChild(DmCategoryFindFormComponent) set partNumberFindFormInit(element: DmCategoryFindFormComponent) {
        this.dmCategoryFindForm.componentSetter(element);
    }

    constructor(relationService: DmTypeCategoryRelationService, dmTypeDomain: DmTypeDomain,
        tipSharedService: TipSharedService, dmTypeService: DmTypeService, router: Router) {
        super("dmTypeCategoryRelation", dmTypeDomain, tipSharedService, dmTypeService, router);
        this.relationService = relationService;
        this.domain = dmTypeDomain;
        this.thisContext = this;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CATEGORY_DM_TYPE_LIST_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.CATEGORY_DM_TYPE_TYPE_LIST_GRID_GENERIC_NAME;
        this.clearEditFlags();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
            this.setEditingAccess();
        });
        
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.clearEditFlags();
            this.loadGridData();
            this.setEditingAccess();
        });
        
        this.subscribeToEventQueueService(this.domain, "CANCEL_DATA", () => {
            this.clearEditFlags();
            this.loadGridData();
        });

        this.subscribeToEventQueueService(this.domain, "SAVE_DATA", () => {
            this.clearEditFlags();
            this.loadGridData();
        });
    }

    clearEditFlags(): void {
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getGridConfig();
        this.setEditingAccess();
        this.loadGridData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess(): void {
        this.relationIsScreenReadOnly = this.domain.screenIsViewOnly;
        // Use Appropriate menu item key for relation tab
        if (!this.domain.dmType || this.userData.businessUnit != this.domain.dmType.businessUnit) {
            this.relationIsScreenReadOnly = true;
        }

        if(this.relationIsScreenReadOnly) {
            this.gridConfig.editing = {
                "mode": 'cell',
                "allowUpdating": false
            };
        } else {
            this.gridConfig.editing = {
                "mode": 'cell',
                "allowUpdating": true
            };
        } 
    }

    loadGridData(): void {
        if (this.domain.dmType && this.domain.dmType.dmTypeCode) {
            let params: DmTypeRequestDTO = {
                "dmType": this.domain.dmType.dmTypeCode,
                "businessUnit": this.domain.dmType.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                
                if (data != null) {
                    this.gridData = data;
                    this.originalGridData = lodash.cloneDeep(this.gridData);
                } else {
                    this.gridData = [];
                }
                
            });
        }
    }

    getGridConfig(): TipGridConfig<DmTypeToCategoryRelRequestDTO> {
        let gridColumns = this.relationService.getGridColumns(this.vari[0]);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<DmTypeToCategoryRelRequestDTO,
            DmTypeDomain, DmTypeCategoryRelationService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
            } else {
                this.disableDeleteButton = false;
            }
            if (this.domain.relationDataEdited == false) {
                if (e.data) {
                    this.selectedRelationIndex = this.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                }
                this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
            }
        };

        // Remove if not necessary
        gridConfig.onEditorPreparing = (e) => {
            if (e.dataField == 'dmCategory') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.dmCategory = args.value;
                    this.domain.relationDataEdited = true;
                    if (!isNullOrEmpty(args.value)) {
                        this.findCategoryDescription(args.value);
                    }
                };
            }
        };

        return gridConfig;
    }

    showFindFormEllipsis(data: DmTypeToCategoryRelRequestDTO): boolean {
        return !(this.relationIsScreenReadOnly || data.businessUnit !== this.userData.businessUnit);
    }

    addRelation(): void {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: DmTypeToCategoryRelRequestDTO = {
            "dmTypeToCatRelPk": 0,
            "dmTypeCode":       this.domain.dmType.dmTypeCode,
            "businessUnit":     this.domain.dmType.businessUnit,
            "dmCategory":       "",
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
    }

    cancelRelationChanges(): void {
        this.gridData = lodash.cloneDeep(this.originalGridData);
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.refresh();
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.invalidDMCategoryCode = false;
    }

    saveRelationChanges(): void {
        let exist = this.gridData.findIndex(row => row.dmTypeToCatRelPk != this.selectedRelation.dmTypeToCatRelPk && row.dmCategory == this.selectedRelation.dmCategory);
        if (exist > -1) {
            this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_DMCATEGORY_CODE"), MESSAGE_DIALOG_BOX.OK);
            return ;
        }

        if (isNullOrEmptyString(this.selectedRelation.dmCategory)) {
            this.invalidDMCategoryCode = true;
        }
        
        if (this.invalidDMCategoryCode) {
            this.messageDialogBoxService.show(this.getVariMessage("INVALID_DMCATEGORY_CODE"), this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        let params: DmTypeToCatRelRequestDTO = {
            "dmTypeCode":         this.domain.dmType.dmTypeCode,
            "businessUnit":       this.domain.dmType.businessUnit,
            "dmTypeToCatRelList": [this.selectedRelation],
        };

        this.relationService.updateSaveRelationRecord(params).subscribe(data => {
            if (data.message && data.message != "RECORD_UPDATE") {
                this.showSavedFailedWarning(data.message);
            } else {
                let index = this.gridData.findIndex(record => record.dmCategory == this.selectedRelation.dmCategory);
                if (index > -1) {
                    this.gridData[index].dmTypeToCatRelPk = data.pkValue;
                }
                this.originalGridData = lodash.cloneDeep(this.gridData);
                this.isCreatingNewRelation = false;
                this.domain.relationDataEdited = false;
            }
        });
    }

    showSavedFailedWarning(message: string): void {
        let warningMessage;
        if ( message == "DUPLICATE_DMCATEGORY_CODE" ) {
            warningMessage = this.vari[0].DUPLICATE_DMCATEGORY_CODE;
        } else if ( message == "INVALID_DISPOSITION" ) {
            warningMessage = this.vari[0].PLEASE_ENTER_VALID_DISPOSITION;
        } else if ( message == "INVALID_TASK_PLAN_TEMPLATE" ) {
            warningMessage = this.vari[0].INVALID_TASK_PLAN_TEMPLATE;
        } else {
            warningMessage = message;
        }
        this.messageDialogBoxService.show(this.getVariMessage(warningMessage), MESSAGE_DIALOG_BOX.OK);
    }

    openDeleteRelationConfirmation(): void {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation(): void {
        if (this.selectedRelation) {
            this.relationService.deleteRelationRecord(this.selectedRelation).subscribe(data => {
                if (data.message && data.message != "RECORD_DELETED") {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.removeFromRelationGrid();
                }
            });
        }
    }

    removeFromRelationGrid(): void {
        if (!listNullOrEmpty(this.gridData)) {
            let index = this.gridData.indexOf(this.selectedRelation);
            if (index != -1) {
                this.gridData.splice(index, 1);
                if (this.gridData.length > 0) {
                    if (this.gridData.length == index) {
                        this.selectedRelationIndex--;
                    }
                    let dataGrid = this.dataGrid.getGridInstance();
                    dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
                    this.selectedRelation = this.gridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = {};
                }
            }
        }
        if (!listNullOrEmpty(this.originalGridData)) {
            let index = this.originalGridData.indexOf(this.selectedRelation);
            if (index != -1) { 
                this.originalGridData.splice(index, 1);
            }
        }
    }

    isRowSelected(): boolean {
        if (this.dataGrid) {
            return this.dataGrid.getGridInstance().getSelectedRowKeys().length > 0;
        } else {
            return false;
        }
    }
    
    findCategoryDescription(dmCategory: string): void {
        let params: DMCategoryRequestDTO = {
            "dmCategory":     dmCategory,
            "dmCategoryDesc": "",
            "rstatus":        "A",
            "businessUnit":   this.userData.businessUnit
        };

        this.tipSharedService.angularDataService.getDmCategoryList(params)
            .subscribe(data => {
                if (data.message) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.dmCategoryList && data.dmCategoryList.length > 0) {
                        this.gridData[this.selectedRelationIndex].categoryDesc = data.dmCategoryList[0].dmCategoryDesc;
                        this.gridData[this.selectedRelationIndex].origBusinessUnit = data.dmCategoryList[0].businessUnit;
                        this.invalidDMCategoryCode = false;
                    } else {
                        this.gridData[this.selectedRelationIndex].categoryDesc = "";
                        this.invalidDMCategoryCode = true;
                    }
                }
            });
    }

    openDmCategoryFormView(): void {
        this.dmCategoryFindForm.loadComponent().then(element => {
            element.showFindForm();
        });
    }

    dmCategoryFindFormGridClickOK(selectedRows: DmCategoryFindFormEvent): void {
        let exist = this.gridData.findIndex(row => row.dmCategory == selectedRows[0].dmCategory);
        if (exist > -1) {
            this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_DMCATEGORY_CODE"), MESSAGE_DIALOG_BOX.OK);
            return;
        }
        if (selectedRows != null && selectedRows[0] != null) {
            this.gridData[this.selectedRelationIndex].dmCategory = selectedRows[0].dmCategory;
            this.gridData[this.selectedRelationIndex].categoryDesc = selectedRows[0].dmCategoryDesc;
            this.gridData[this.selectedRelationIndex].origBusinessUnit = selectedRows[0].businessUnit;
            this.domain.relationDataEdited = true;
        }
    }

    onCategoryValueChanged(e: ValueChangedEvent): void {
        this.selectedRelation.dmCategory = e.value.toUpperCase();
        this.domain.relationDataEdited = true;
        this.findCategoryDescription(this.selectedRelation.dmCategory);
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        switch ( eventType ) {
            case "stateChange": {
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState );
                if (this.domain.relationDataEdited == true) {
                    this.showWarningMessage("SAVE_DATA_WARNING");
                    return false;
                }
            }
            break;
        }
        return true;
    }
}
