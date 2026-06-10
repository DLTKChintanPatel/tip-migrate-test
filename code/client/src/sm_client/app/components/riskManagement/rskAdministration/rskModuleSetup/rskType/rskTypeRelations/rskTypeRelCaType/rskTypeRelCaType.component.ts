'use strict';
import * as lodash from 'lodash';
import { Router } from '@angular/router';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { RskTypeRelCaTypeService } from './rskTypeRelCaType.service';
import { RskTypeService } from '../../rskType.svc';
import { RskTypeDomain } from '../../rskType.domain';
import { RskTypeCommonController } from '../../rskTypeCommon.controller';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RskTypeCaTypeRel } from 'src/sm_client/app/common/dataservice/domain/rskTypeCaTypeRel.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import dxDataGrid from 'devextreme/ui/data_grid';
import { CaType } from 'src/sm_client/app/common/dataservice/domain/caType.model';
import { RskCaTypeRelSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskCaTypeRelSaveUpdateRequestDTO.model';
import { CaTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caTypeRequestDTO.model';
import { RskCaTypeRelListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/rskCaTypeRelListRequestDTO.model';

interface ExtendedRskTypeCaTypeRel extends RskTypeCaTypeRel {
    description?: string;
}

@Component({
    selector: 'rsk-type-rel-ca-type',
    templateUrl: './rskTypeRelCaType.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ],    
})
export class RskTypeRelCaType extends RskTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<ExtendedRskTypeCaTypeRel, RskTypeDomain, RskTypeRelCaTypeService> {

    selectedRelationIndex: number;
    selectedRelation: ExtendedRskTypeCaTypeRel;
    selectedRelationOriginalData: ExtendedRskTypeCaTypeRel;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: ExtendedRskTypeCaTypeRel[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<ExtendedRskTypeCaTypeRel>;
    gridContainer: string;
    gridContainerGenericName: string;
    riskImpactList: string[];
    caTypeList: CaType[];
    @ViewChild("rskTypeRelCaTypeGrid") dataGrid: GridComponent;

    constructor(public relationService: RskTypeRelCaTypeService, domain: RskTypeDomain, RskTypeService: RskTypeService, tipSharedService: TipSharedService, router: Router) {
        super("rskTypeRelCaType", domain, RskTypeService, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.RSK_TYPE_REL_CA_TYPE_LIST_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.RSK_TYPE_REL_CA_TYPE_LIST_GENERIC_NAME;
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.riskImpactList = [
            this.getVariMessage('RISK_IMPACT_LOW'),
            this.getVariMessage('RISK_IMPACT_MEDIUM'),
            this.getVariMessage('RISK_IMPACT_HIGH'),
            this.getVariMessage('RISK_IMPACT_EXTREME')
        ]
        this.setEditingAccess();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });
        
        this.subscribeToEventQueueService(this.domain, "RSK_TYPE_RECORD_CHANGED", () => {
            this.loadGridData();
            this.setEditingAccess();
        });
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.loadData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess(): void {
        if (this.userData?.menuAccessMap?.RSKfrmRskType1124?.accessType == 'E') {
            if (this.domain.currentSelectedRecord) {
                this.relationIsScreenReadOnly = this.domain.showHistory || this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit;
            } else {
                this.relationIsScreenReadOnly = true;
            }
        } else {
            this.relationIsScreenReadOnly = true;
        }
    }

    async loadData(): Promise<void> {
        await this.loadCaTypeList();
        this.gridConfig = this.getGridConfig();
        this.loadGridData();
    }

    async loadCaTypeList(): Promise<void> {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params: CaTypeRequestDTO = {
                "businessUnit": this.userData.businessUnit
            };
            await this.relationService.getCaTypeCurrentList(params).toPromise().then(data => {
                if (data.message) {
                    this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (this.userData.businessUnit == this.userData.masterBusinessUnit &&
                        this.userData.businessUnit == this.domain.currentSelectedRecord.businessUnit) {
                            this.caTypeList = data.caTypeList ? data.caTypeList.filter(item => item.businessUnit == this.userData.businessUnit) : [];
                        } else {
                            this.caTypeList = data.caTypeList ?? [];
                        }
                }
            });
        } else {
            this.caTypeList = [];
        }
    }

    loadGridData(): void {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            this.loadCaTypeList();
            let params: RskCaTypeRelListRequestDTO = {
                "rskType":      this.domain.currentSelectedRecord.type,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gridData = data.rskTypeCaTypeRelList ?? [];
                    this.gridData.forEach(data => this.updateCaDescription(data));
                }
            });
        }
    }

    updateCaDescription(row: ExtendedRskTypeCaTypeRel): void {
        let caType: CaType = this.caTypeList.find(item => item.type == row.caType);
        row.description = caType?.typeDesc;
    }

    getGridConfig(): TipGridConfig<ExtendedRskTypeCaTypeRel> {
        let gridColumns: TipGridColumn[] = this.relationService.getGridColumns(this.vari[0], this.caTypeList, this.riskImpactList);
        let gridConfig: TipGridConfig<ExtendedRskTypeCaTypeRel> = GenericRelationTabUtils.getDefaultRelationTabGridConfig<ExtendedRskTypeCaTypeRel,
            RskTypeDomain, RskTypeRelCaTypeService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("caType", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("caType", "allowEditing", true);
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
            if (e.parentType == 'dataRow') {
                if (e.dataField == 'caType') {
                    e.editorOptions.onValueChanged = (args) => {
                        e.row.data.caType = args.value;
                        this.domain.relationDataEdited = true;
                        this.updateCaDescription(e.row.data);
                    };
                } else if (e.dataField == 'riskImpact') {
                    e.editorOptions.onValueChanged = (args) => {
                        e.row.data.riskImpact = args.value;
                        this.domain.relationDataEdited = true;
                    };
                }
            }
        };

        return gridConfig;
    }

    addRelation(): void {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: ExtendedRskTypeCaTypeRel = {
            "rskType":      this.domain.currentSelectedRecord.type,
            "caType":       "",
            "riskImpact":   "",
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
        let params: RskCaTypeRelSaveUpdateRequestDTO = {
            "rskTypeCaTypeRelRecord": this.selectedRelation,
            "businessUnit":           this.selectedRelation.businessUnit
        };
        if (params.rskTypeCaTypeRelRecord.caType && params.rskTypeCaTypeRelRecord.riskImpact) {
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    if (data.message != 'DUPLICATE') {
                        this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK).then(() => {
                            this.focusOnGridCell(this.dataGrid.getGridInstance(), this.selectedRelationIndex, "caType");
                        });
                    }
                } else {
                    this.updateCaDescription(data.rskTypeCaTypeRelRecord);
                    let index: number = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.rskTypeCaTypeRelRecord;
                    } else {
                        this.gridData.push(data.rskTypeCaTypeRelRecord);
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        } else {
            this.showMessage("INVALID_CA_TYPE_RISK_IMPACT_COMBINATION", MESSAGE_DIALOG_BOX.OK).then(() => {
                this.focusOnGridCell(this.dataGrid.getGridInstance(), this.selectedRelationIndex, "caType");
            });
        }
    }

    openDeleteRelationConfirmation(): void {
        this.showMessage("DELETE_RECORD_CONFIRM", MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation(): void {
        let params: RskCaTypeRelSaveUpdateRequestDTO = {
            "rskTypeCaTypeRelRecord": this.selectedRelation,
            "businessUnit": this.selectedRelation.businessUnit
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.showMessage(data.message, MESSAGE_DIALOG_BOX.OK);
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
