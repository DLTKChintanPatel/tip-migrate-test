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
import { CaTypeRelStandardTextService } from './caTypeRelStandardText.service';
import { CaProcessReport } from 'src/sm_client/app/common/dataservice/domain/caProcessReport.model';
import { CaStdTextsFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/caStdTextsFindForm/caStdTextsFindForm.component';
import { CaTypeStdLnRelDTO } from 'src/sm_client/app/common/dataservice/dto/caTypeStdLnRelDTO.model';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { NavigationService } from '../../../../../../../services/navigation.service';

@Component({
    selector: 'ca-type-rel-standard-text',
    templateUrl: './catypeRelStandardText.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        CaStdTextsFindFormComponent
    ],    
})

export class CaTypeRelStandardText extends CaTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<CaTypeStdLnRelDTO, CaTypeDomain, CaTypeRelStandardTextService> {

    domain: CaTypeDomain;
    relationService: CaTypeRelStandardTextService;
    selectedRelationIndex: number;
    selectedRelation: CaTypeStdLnRelDTO;
    selectedRelationOriginalData: CaTypeStdLnRelDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: CaTypeStdLnRelDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<CaTypeStdLnRelDTO>;
    gridContainer: string;
    gridContainerGenericName: string;
    parentScope: CaTypeRelStandardText;

    @ViewChild("caTypeRelStandardTextGrid") dataGrid: GridComponent;
    @ViewChild(CaStdTextsFindFormComponent) caStdTextsFindForm: CaStdTextsFindFormComponent;
    userData: any;

    constructor(relationService: CaTypeRelStandardTextService, caTypeDomain: CaTypeDomain,
        caTypeService: CaTypeService, navigationService: NavigationService, tipSharedService: TipSharedService) {
        super("caTypeRelStandardText", caTypeService, caTypeDomain, navigationService, tipSharedService);
        this.relationService = relationService;
        this.domain = caTypeDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.parentScope = this;
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer =  GRID_CONTAINERS_GENERIC_NAMES.CA_TYPE_REL_STANDARD_TEXT_LIST_GRID_CONTAINER;
        this.gridContainerGenericName =  GRID_CONTAINERS_GENERIC_NAMES.CA_TYPE_REL_STANDARD_TEXT_LIST_GRID_GENERIC_NAME;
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
        if (this.userData.menuAccessMap.CAtsStandardTextRelations182 && this.userData.menuAccessMap.CAtsStandardTextRelations182.accessType == 'E') {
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
                    if (data.caTypeStdLnRelList != null) {
                        this.gridData = data.caTypeStdLnRelList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig() {
        let gridColumns = this.relationService.getGridColumns(this.vari[0]);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<CaTypeStdLnRelDTO,
            CaTypeDomain, CaTypeRelStandardTextService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("messagenum", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("messagenum", "allowEditing", false);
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

    openGridStandardTextFindForm(index) {
        this.selectMultipleRelation = false;
        if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            this.caStdTextsFindForm.showFindForm(this.selectMultipleRelation);
        }
    }

    insertMultipleRelation() {
        this.selectMultipleRelation = true;
        this.caStdTextsFindForm.showFindForm(this.selectMultipleRelation);
    }

    showFindFormEllipsis(data) {
        return !(this.relationIsScreenReadOnly || data.businessUnit !== this.userData.businessUnit);
    }

    onStandardTextValueChanged(e: ValueChangedEvent) {
        this.selectedRelation.messagenum = e.value.toUpperCase();
        this.domain.relationDataEdited = true;
    }

    standardTextClickedOk(selectedRows) {
        if (this.selectMultipleRelation) {
            if (selectedRows && selectedRows.length > 0) {
                let exist = selectedRows.some(item => this.gridData.some(item2 => item2.messagenum == item.messagenum));
                if (exist) {
                    let warningMessage = this.vari[0].DUPLICATE_CA_TYPE_TO_STD_LN_REL;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let self = this;
                    selectedRows.forEach(function (element) {
                        if (element.messagenum) {
                            let params = {
                                "caTypeStdLnRelRecord": {
                                    "caType": self.domain.currentSelectedRecord.type,
                                    "messagenum": element.messagenum,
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
                                    self.gridData.push(data.caTypeStdLnRelRecord);
                                }
                            });
                        }
                    });
                }
            }
        } else {
            if (selectedRows && selectedRows[0] && selectedRows[0].messagenum) {
                this.selectedRelation.messagenum = selectedRows[0].messagenum;
                this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit,
                this.domain.relationDataEdited = true;
            }
        }
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "caType": this.domain.currentSelectedRecord.type,
            "messagenum": null,
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit": this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
        this.openGridStandardTextFindForm(this.selectedRelationIndex);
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
            "caTypeStdLnRelRecord": this.selectedRelation,
            "isNew": this.isCreatingNewRelation
        };

        if (params.caTypeStdLnRelRecord.messagenum) {
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.caTypeStdLnRelRecord;
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        } else {
            let warningMessage = this.vari[0].ENTER_VALID_STANDARD_TEXT;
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
            "messagenum": this.selectedRelation.messagenum,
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
}// Missing CommonModule export
export class CaStdTextsFindFormModule {}
