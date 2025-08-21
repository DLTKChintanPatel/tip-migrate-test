// LINT_TAG 4D2A125474AAE63BDCCBE8088D488E641BAD8F23F864CA88F8C2167D028B74B
'use strict';
// MIGRATION: Replaced hlog with custom logger service
// MIGRATION: Fixed lodash import for esModuleInterop compatibility
import * as lodash from "lodash";
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
// MIGRATION: UI-Router replaced with NavigationService
import { NavigationService } from '../../../services/navigation.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TempEmptyRelationService } from './tempEmptyRelation.service';
import { TempEmptyParentService } from '../tempEmptyParent.service';
import { TempEmptyParentDomain } from '../tempEmptyParent.domain';
// Module Specific common controler that extends BaseComponentController can be used
import BaseComponentController from 'src/sm_client/app/components/baseComponent.controller';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { TempEmptyDataClass } from 'src/sm_client/app/common/dataservice/dto/tempEmptyDataClass.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Component({
    selector: 'temp-empty-relation',
    templateUrl: './tempEmptyRelation.html'
})
export class TempEmptyRelation extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<TempEmptyDataClass, TempEmptyParentDomain, TempEmptyRelationService> {

    domain: TempEmptyParentDomain;
    relationService: TempEmptyRelationService;
    selectedRelationIndex: number;
    selectedRelation: TempEmptyDataClass;
    selectedRelationOriginalData: TempEmptyDataClass;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: TempEmptyDataClass[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<TempEmptyDataClass>;
    gridContainer: string;
    gridContainerGenericName: string;
    @ViewChild("tempEmptyRelationGrid") dataGrid: GridComponent;

    constructor(relationService: TempEmptyRelationService, tempEmptyParentDomain: TempEmptyParentDomain,
        tempEmptyParentService: TempEmptyParentService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("tempEmptyRelation", tipSharedService.angularDataService, navigationService, tempEmptyParentDomain, tipSharedService);
        this.relationService = relationService;
        this.domain = tempEmptyParentDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TEMP_EMPTY_RELATION_LIST_GRID_CONTAINER;
        this.gridContainerGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.TEMP_EMPTY_RELATION_LIST_GRID_GENERIC_NAME;
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.setEditingAccess();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });
        
        this.subscribeToEventQueueService(this.domain, "TEMP_EMPTY_PARENT_RECORD_CHANGED", () => {
            this.loadGridData();
            this.setEditingAccess();
        });
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getGridConfig();
        this.loadGridData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess() {
        // Use Appropriate menu item key for relation tab
        if (this.userData?.menuAccessMap?.tempEmptyRelationKey?.accessType == 'E') {
            if (this.domain.currentSelectedRecord) {
                this.relationIsScreenReadOnly = this.domain.showHistory || (this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit && this.userData.businessUnit == this.userData.masterBusinessUnit);
            } else {
                this.relationIsScreenReadOnly = true;
            }
        } else {
            this.relationIsScreenReadOnly = true;
        }
    }

    loadGridData() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params = {
                "type": this.domain.currentSelectedRecord.type,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.tempEmptyRelationData != null) {
                        this.gridData = data.tempEmptyRelationData;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig() {
        let gridColumns = this.relationService.getGridColumns(this.vari[0]);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<TempEmptyDataClass,
            TempEmptyParentDomain, TempEmptyRelationService>(this, gridColumns, this.domain);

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
            if (e.dataField == 'tempWmptyEditField') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.tempWmptyEditField = args.value;
                    this.domain.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    // Remove if not necessary to add findforms to any of the columns
    showFindFormEllipsis(data) {
        return !(this.relationIsScreenReadOnly || data.businessUnit !== this.userData.businessUnit);
    }

    // Remove if not necessary
    insertMultipleRelation() {
        this.selectMultipleRelation = true;
        // Findform to insert multiple rows
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        // populate with necesary fields
        let newRelation = {};
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
        // Findform to insert single row if necessary
    }

    cancelRelationChanges() {
        if (this.isCreatingNewRelation) {
            this.gridData.splice(this.gridData.length - 1, 1);
            if (this.gridData.length > 0) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.gridData[this.selectedRelationIndex];
                let dataGrid = this.dataGrid.getGridInstance();
                dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
            }
        } else {
            this.selectedRelation = this.selectedRelationOriginalData;
            this.gridData[this.selectedRelationIndex] = this.selectedRelationOriginalData;
        }
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
    }

    saveRelationChanges() {
        // Use appropriate params
        let params = {
            "tempEmptyRelationRecord": this.selectedRelation
        };
        // Remove validation if not necessary
        if (params.tempEmptyRelationRecord.tempEmptyField) {
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.tempEmptyRelationRecord;
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        } else {
            // Use appropriate language key
            this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_TEMP_EMPTY_FIELD"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        // Use appropriate params
        let params = {
            "tempEmptyRelationRecord": this.selectedRelation,
            "businessUnit": this.selectedRelation.businessUnit
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromRelationGrid();
            }
        });
    }

    removeFromRelationGrid() {
        if (this.gridData && this.gridData.length > 0) {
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
    }
}
