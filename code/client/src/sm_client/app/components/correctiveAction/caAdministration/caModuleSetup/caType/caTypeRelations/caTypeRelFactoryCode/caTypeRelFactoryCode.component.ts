// LINT_TAG 6A63B3F1725B22D190618D968A8B43E2677D32BB4B70A3FD534BF8964E3BA1C6
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CaTypeDomain } from '../../caType.domain';
import { CaTypeService } from '../../caType.service';
import CaTypeCommonController from '../../caTypeCommonController';
import { RelationTabInterface } from '../../../../../../../interfaces/relationTabInterfaces/relationTab.interface';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { FactoryFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { CaTypeRelFactoryCodeService } from './caTypeRelFactoryCode.service';
import { CaTypeFactoryCdRelDTO } from 'src/sm_client/app/common/dataservice/dto/caTypeFactoryCdRelDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { NavigationService } from '../../../../../../../services/navigation.service';

@Component({
    selector: 'ca-type-rel-factory-code',
    templateUrl: './catypeRelFactoryCode.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        FactoryFindFormComponent
    ],    
})
export class CaTypeRelFactoryCode extends CaTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<CaTypeFactoryCdRelDTO, CaTypeDomain, CaTypeRelFactoryCodeService> {

    domain: CaTypeDomain;
    relationService: CaTypeRelFactoryCodeService;
    selectedRelationIndex: number;
    selectedRelation: CaTypeFactoryCdRelDTO;
    selectedRelationOriginalData: CaTypeFactoryCdRelDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: CaTypeFactoryCdRelDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<CaTypeFactoryCdRelDTO>;
    gridContainer: string;
    gridContainerGenericName: string;
    parentScope: CaTypeRelFactoryCode;

    @ViewChild("caTypeRelFactoryCodeGrid") dataGrid: GridComponent;
    @ViewChild(FactoryFindFormComponent) factoryFindForm: FactoryFindFormComponent;
    userData: any;

    constructor(relationService: CaTypeRelFactoryCodeService, caTypeDomain: CaTypeDomain,
        caTypeService: CaTypeService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("caTypeRelFactoryCode", caTypeService, caTypeDomain, navigationService, tipSharedService);
        this.relationService = relationService;
        this.domain = caTypeDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.parentScope = this;
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = "caTypeRelFactoryCode";
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.CA_TYPE_REL_FACTORY_CODE_GENERIC_NAME;
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.setEditingAccess();

        this.subscribeToEventQueueService(this.domain, "CA_TYPE_RECORD_CHANGED", () => {
            this.loadGridData();
            this.setEditingAccess();
        });

        this.subscribeToEventQueueService(this.domain, "CA_SHOW_HISTORY_CHANGED", () => {
            this.setEditingAccess();
        });
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.angularDataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.loadGridData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess() {
        if (this.userData.menuAccessMap.CAtsFactoryCodeRelations182 && this.userData.menuAccessMap.CAtsFactoryCodeRelations182.accessType == 'E') {
            if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit) {
                this.relationIsScreenReadOnly = this.domain.showHistory;
            } else {
                this.relationIsScreenReadOnly = true;
            }
        } else {
            this.relationIsScreenReadOnly = true;
        }
    }

    loadGridData() {
        this.gridConfig = this.getGridConfig();
        if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.type) {
            let params = {
                "type": this.domain.currentSelectedRecord.type,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
            };

            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.caTypeFactoryCdRelList != null) {
                        this.gridData = data.caTypeFactoryCdRelList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig() {
        let gridColumns = this.relationService.getGridColumns(this.vari[0]);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<CaTypeFactoryCdRelDTO,
            CaTypeDomain, CaTypeRelFactoryCodeService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("factoryCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("factoryCode", "allowEditing", true);
            }
            if (this.domain.relationDataEdited == false) {
                if (e.data) {
                    this.selectedRelationIndex = this.gridData.indexOf(e.data);
                    e.component.selectRowsByIndexes([this.selectedRelationIndex]);
                }
                this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
            }
        };

        return gridConfig;
    }

    showFindFormEllipsis(data) {
        return !(this.relationIsScreenReadOnly || data.businessUnit !== this.userData.businessUnit);
    }

    onFactoryCodeValueChanged(e: ValueChangedEvent) {
        this.selectedRelation.factoryCode = e.value.toUpperCase();
        this.domain.relationDataEdited = true;
    }

    openGridFactoryCodeFindForm(index) {
        this.selectMultipleRelation = false;
        if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            this.factoryFindForm.showFindForm("CA", this.selectMultipleRelation);
        }
    }

    insertMultipleRelation() {
        this.selectMultipleRelation = true;
        this.factoryFindForm.showFindForm("CA", this.selectMultipleRelation);
    }

    factoryCodeClickedOk(selectedRows) {
        if (this.selectMultipleRelation) {
            if (selectedRows && selectedRows.length > 0) {
                let exist = selectedRows.some(item => this.gridData.some(item2 => item2.factoryCode == item.factoryCode));
                if (exist) {
                    let warningMessage = this.vari[0].DUPLICATE_CA_TYPE_TO_FACTORY_CD_REL;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let self = this;
                    selectedRows.forEach(function (element) {
                        if (element.factoryCode) {
                            let params = {
                                "caTypeFactoryCdRelRecord": {
                                    "caType": self.domain.currentSelectedRecord.type,
                                    "factoryCode": element.factoryCode,
                                    "origBusinessUnit": element.businessUnit,
                                    "businessUnit": self.userData.businessUnit
                                },
                                "isNew": true
                            };

                            self.relationService.updateSaveRelationRecord(params).subscribe(data => {
                                if (data.message) {
                                    let warningMessage = self.vari[0][data.message] ? self.vari[0][data.message] : data.message;
                                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    self.gridData.push(data.caTypeFactoryCdRelRecord);
                                }
                            });
                        }
                    });
                }
            }
        } else {
            if (selectedRows && selectedRows[0] && selectedRows[0].factoryCode) {
                this.selectedRelation.factoryCode = selectedRows[0].factoryCode;
                this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
                this.selectedRelation.factoryDesc = selectedRows[0].factoryDesc;
                this.domain.relationDataEdited = true;
            }
        }
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "caType": this.domain.currentSelectedRecord.type,
            "factoryCode": null,
            "factoryDesc": null,
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit": this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
        this.openGridFactoryCodeFindForm(this.selectedRelationIndex);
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
        let params = {
            "caTypeFactoryCdRelRecord": this.selectedRelation,
            "isNew": this.isCreatingNewRelation
        };

        if (params.caTypeFactoryCdRelRecord.factoryCode) {
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.caTypeFactoryCdRelRecord;
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        } else {
            let warningMessage = this.vari[0].ENTER_VALID_FACTORY_CODE;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteRelation();
                }
            });
    }

    deleteRelation() {
        let params = {
            "caType": this.selectedRelation.caType,
            "factoryCode": this.selectedRelation.factoryCode,
            "businessUnit": this.selectedRelation.businessUnit
        };

        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
export class FactoryFindFormModule {}
