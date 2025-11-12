'use strict';
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { FmeTypeRelCaTypeService } from './fmeTypeRelCaType.service';
import { FmeTypeService } from './../../fmeType.service';
import { FmeTypeDomain } from '../../fmeType.domain';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FmeTypeCaTypeRel } from 'src/sm_client/app/common/dataservice/domain/fmeTypeCaTypeRel.model';
import { CaTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/caTypeRequestDTO.model';
import { CaType } from 'src/sm_client/app/common/dataservice/domain/caType.model';
import { FmeCaTypeRelSaveUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeCaTypeRelSaveUpdateRequestDTO.model';
import { FmeCaTypeRelListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeCaTypeRelListRequestDTO.model';
import { FmeTypeCommonController } from './../../fmeTypeCommon.controller';
import { DevExtremeModule } from 'devextreme-angular';

interface ExtendedFmeTypeCaTypeRel extends FmeTypeCaTypeRel {
    description?: string
}

@Component({
    selector: 'fme-type-rel-ca-type',
    templateUrl: './fmeTypeRelCaType.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DevExtremeModule
    ]
})
export class FmeTypeRelCaTypeComponent extends FmeTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<FmeTypeCaTypeRel, FmeTypeDomain, FmeTypeRelCaTypeService> {

    domain: FmeTypeDomain;
    relationService: FmeTypeRelCaTypeService;
    selectedRelationIndex: number;
    selectedRelation: FmeTypeCaTypeRel;
    selectedRelationOriginalData: FmeTypeCaTypeRel;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    gridData: ExtendedFmeTypeCaTypeRel[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<FmeTypeCaTypeRel>;
    gridContainer: string;
    gridContainerGenericName: string;
    caTypeList: CaType[];
    @ViewChild("fmeTypeRelCaTypeGrid") dataGrid: GridComponent;

    constructor(relationService: FmeTypeRelCaTypeService, FmeTypeDomain: FmeTypeDomain,
        FmeTypeService: FmeTypeService, tipSharedService: TipSharedService, router: Router) {
        super("fmeTypeRelCaType", FmeTypeDomain, tipSharedService, FmeTypeService, router);
        this.relationService = relationService;
        this.domain = FmeTypeDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FME_TYPE_REL_CA_TYPE_LIST_GRID_CONTAINER;
        this.gridContainerGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FME_TYPE_REL_CA_TYPE_LIST_GENERIC_NAME;
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });
        
        this.subscribeToEventQueueService(this.domain, "FME_TYPE_RECORD_CHANGED", () => {
            this.loadGridData();
            this.setEditingAccess();
        });
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getGridConfig();
        this.loadCaTypeList(); 
        this.setEditingAccess();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess() {
        this.relationIsScreenReadOnly = this.domain.isScreenReadOnly || !this.domain.currentSelectedRecord || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }

    loadCaTypeList() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params: CaTypeRequestDTO = {
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.relationService.getCaTypeCurrentList(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.caTypeList != null) {
                        this.caTypeList = data.caTypeList;
                    } else {
                        this.caTypeList = [];
                    }
                    this.loadGridData();
                }
            });
        } else {
            this.caTypeList = [];
            this.loadGridData();
        }
    }

    loadGridData() {
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params: FmeCaTypeRelListRequestDTO = {
                "fmeType":      this.domain.currentSelectedRecord.type,
                "businessUnit": this.domain.currentSelectedRecord.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.fmeTypeCaTypeRelList != null) {
                        this.gridData = data.fmeTypeCaTypeRelList;
                    } else {
                        this.gridData = [];
                    }
                    for (let data of this.gridData) {
                        let caType = this.caTypeList.find(item => item.type == data.caType);
                        if (caType) {
                            data.description = caType.typeDesc;
                        } else {
                            data.description = null;
                        }
                    }
                }
            });
        }
    }

    getGridConfig() {
        let gridColumns = this.relationService.getGridColumns(this);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<FmeTypeCaTypeRel,
            FmeTypeDomain, FmeTypeRelCaTypeService>(this, gridColumns, this.domain);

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

        gridConfig.onEditorPreparing = (e) => {
            if (e.dataField == 'caType') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.caType = args.value;
                    this.domain.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: ExtendedFmeTypeCaTypeRel = {
            "fmeType":      this.domain.currentSelectedRecord.type,
            "caType":       "",
            "businessUnit": this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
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
        let params: FmeCaTypeRelSaveUpdateRequestDTO = {
            "fmeTypeCaTypeRelRecord": this.selectedRelation,
            "businessUnit":           this.selectedRelation.businessUnit
        };
        if (params.fmeTypeCaTypeRelRecord.caType) {
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService
                        .show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(() => {
                            this.focusToCATypeColumnInGrid();
                        });
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.fmeTypeCaTypeRelRecord;
                        let caType = this.caTypeList.find(item => item.type == this.gridData[index].caType);
                        if (caType) {
                            this.gridData[index].description = caType.typeDesc;
                        } else {
                            this.gridData[index].description = null;
                        }
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        } else {
            this.tipSharedService.messageDialogBoxService
                .show(this.getVariMessage("PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => {
                    this.focusToCATypeColumnInGrid();
                });
        }
    }

    focusToCATypeColumnInGrid(){
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.focus(dataGrid.getCellElement(this.selectedRelationIndex, "caType"));
        dataGrid.editCell(this.selectedRelationIndex, 'caType');
    }

    openDeleteRelationConfirmation() {
        this.tipSharedService.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params: FmeCaTypeRelSaveUpdateRequestDTO = {
            "fmeTypeCaTypeRelRecord": this.selectedRelation,
            "businessUnit":           this.selectedRelation.businessUnit
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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
