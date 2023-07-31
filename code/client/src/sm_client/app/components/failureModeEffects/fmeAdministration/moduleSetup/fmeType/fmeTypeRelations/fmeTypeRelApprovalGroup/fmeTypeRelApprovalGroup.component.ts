'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { FmeTypeRelApprovalGroupService } from './fmeTypeRelApprovalGroup.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { FmeTypeApprGroupRelDTO } from 'src/sm_client/app/common/dataservice/dto/FmeTypeApprGroupRelDTO.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { FmeTypeDomain } from '../../fmeType.domain';
import { FmeTypeCommonController } from '../../fmeTypeCommon.controller';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { FmeTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/fmeTypeRequestDTO.model';
import { FmeTypeApprGroupRelUpdateSaveRequestDTO } from './../../../../../../../common/dataservice/dto/fmeTypeApprGroupRelUpdateSaveRequestDTO.model';
import { FmeTypeService } from './../../fmeType.service';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { ValueChangedEvent } from 'devextreme/ui/text_box';

@Component({
    selector: 'fme-type-rel-approval-group',
    templateUrl: './fmeTypeRelApprovalGroup.html'
})
export class FmeTypeRelApprovalGroupComponent extends FmeTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<FmeTypeApprGroupRelDTO, FmeTypeDomain, FmeTypeRelApprovalGroupService> {

    domain: FmeTypeDomain;
    relationService: FmeTypeRelApprovalGroupService;
    selectedRelationIndex: number;
    selectedRelation: FmeTypeApprGroupRelDTO;
    selectedRelationOriginalData: FmeTypeApprGroupRelDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: FmeTypeApprGroupRelDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<FmeTypeApprGroupRelDTO>;
    gridContainer: string;
    gridContainerGenericName: string;
    thisContext = this;
    @ViewChild("fmeTypeRelApprovalGroupGrid") dataGrid: GridComponent;

    locationCodeFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    reassigneeFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    isAddingApprovalGroupRelation: boolean;
    @ViewChild(LocationFindFormComponent) set locationCodeFindFormInit(element: LocationFindFormComponent) {
        this.locationCodeFindForm.componentSetter(element);
    }
    @ViewChild(ReassigneeFindFormComponent) set reassigneeFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassigneeFindForm.componentSetter(element);
    }

    constructor(relationService: FmeTypeRelApprovalGroupService, FmeTypeDomain: FmeTypeDomain,
        FmeTypeService: FmeTypeService, tipSharedService: TipSharedService) {
        super("fmeTypeRelApprovalGroup", FmeTypeDomain, tipSharedService, FmeTypeService);
        this.relationService = relationService;
        this.domain = FmeTypeDomain;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FME_TYPE_REL_APPROVAL_GROUP_LIST_GRID_CONTAINER;
        this.gridContainerGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.FME_TYPE_REL_APPROVAL_GROUP_LIST_GRID_GENERIC_NAME;
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.setEditingAccess();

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
        this.loadGridData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess() {
        if (this.userData?.menuAccessMap?.FMEfrmFmeType1111?.accessType == 'E') {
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
            let params: FmeTypeRequestDTO = {
                "type": this.domain.currentSelectedRecord.type,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.fmeTypeApprGroupRelList != null) {
                        this.gridData = data.fmeTypeApprGroupRelList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig() {
        let gridColumns = this.relationService.getGridColumns(this.vari[0]);
        if (!this.domain.currentSelectedRecord.enableApprovalRelationValue) {
            let locationCodeColumnIndex = gridColumns.findIndex(item => item["dataField"] == 'locateCode');
            if (locationCodeColumnIndex != -1) {
                gridColumns.splice(locationCodeColumnIndex, 1);
            }
        }
        
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<FmeTypeApprGroupRelDTO,
            FmeTypeDomain, FmeTypeRelApprovalGroupService>(this, gridColumns, this.domain);

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("groupId", "allowEditing", false);
                e.component.columnOption("asmntOrder", "allowEditing", false);     
                e.component.columnOption("asmntOrder", "cssClass", "readOnly");
                e.component.columnOption("locateCode", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("groupId", "allowEditing", true);
                e.component.columnOption("asmntOrder", "allowEditing", true);    
                e.component.columnOption("asmntOrder", "cssClass", "");
                e.component.columnOption("locateCode", "allowEditing", true);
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
            if (e.dataField == 'asmntOrder') {
                e.editorOptions.onValueChanged = (args) => {
                    $log.info('onValueChanged', args);
                    e.row.data.asmntOrder = args.value >= 0 ? (args.value <= 9999999999 ? args.value : 9999999999) : 0;
                    this.domain.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    showFindFormEllipsis(data: FmeTypeApprGroupRelDTO) {
        return !this.relationIsScreenReadOnly && data.businessUnit == this.userData.businessUnit;
    }

    insertMultipleRelation() {
        this.selectMultipleRelation = true;
        this.isAddingApprovalGroupRelation = true;
        this.reassigneeFindForm.loadComponent().then(element => {
            element.showPersonApprovalFindForm(this.selectMultipleRelation);
        });
    }

    openGridApprovalGroupFindForm(index: number) {
        this.selectMultipleRelation = false;
        this.isAddingApprovalGroupRelation = true;
        if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            this.reassigneeFindForm.loadComponent().then(element => {
                element.showPersonApprovalFindForm(this.selectMultipleRelation);
            });
        }
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation = {
            "fmeType":          this.domain.currentSelectedRecord.type,
            "groupId":          null,
            "asmntOrder":       null,
            "groupDesc":        null,
            "locateCode":       null,
            "dateModifiedText": null,
            "whoModified":      null,
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit
        };
        this.gridData.push(newRelation);
        this.selectedRelation = newRelation;
        this.selectedRelationIndex = this.gridData.length - 1;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.selectedRelationIndex]);
        this.openGridApprovalGroupFindForm(this.selectedRelationIndex);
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
        let params: FmeTypeApprGroupRelUpdateSaveRequestDTO = {
            "fmeTypeApprGroupRelRecord": this.selectedRelation
        };
        if (params.fmeTypeApprGroupRelRecord.groupId) {
            if (this.gridData.map(item => {
                return item.groupId;
            }).indexOf(this.selectedRelation.groupId) != this.gridData.map(item => {
                return item.groupId;
            }).lastIndexOf(this.selectedRelation.groupId)) {
                let warningMessage = this.vari[0].DUPLICATE;
                this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.fmeTypeApprGroupRelRecord;
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_A_VALUE_BEFORE_CONTINUING"), this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    openDeleteRelationConfirmation() {
        this.tipSharedService.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params: FmeTypeApprGroupRelUpdateSaveRequestDTO = {
            "fmeTypeApprGroupRelRecord": this.selectedRelation,
            "businessUnit": this.selectedRelation.businessUnit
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

    openLocationCodeFindForm(index: number) {     
        if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            this.locationCodeFindForm.loadComponent().then(element => {
                element.showFindForm();
            });
        }
    }

    locationFindFormGridClickOK(selectedRows: LocationFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].locateCode) {
            this.selectedRelation.locateCode = selectedRows[0].locateCode;
            this.domain.relationDataEdited = true;
        }
    }

    approvalGroupFindFormGridClickOK(selectedRows: AssigneeRecordDataDTO[]) {
        if (this.selectMultipleRelation) {
            if (selectedRows && selectedRows.length > 0) {
                let exist = selectedRows.some(item => this.gridData.some(item2 => item2.groupId == item.apprGrp));
                if (exist) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage("DUPLICATE"), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    selectedRows.forEach((element) => {
                        if (element.apprGrp) {
                            let params: FmeTypeApprGroupRelUpdateSaveRequestDTO = {
                                "fmeTypeApprGroupRelRecord": {
                                    "fmeType":          this.domain.currentSelectedRecord.type,
                                    "groupId":          element.apprGrp,
                                    "origBusinessUnit": element.businessUnit,
                                    "businessUnit":     this.userData.businessUnit
                                }
                            };
                            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                                if (data.message) {
                                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                                    this.tipSharedService.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    this.gridData.push(data.fmeTypeApprGroupRelRecord);
                                }
                            });
                        }
                    });
                }
            }
        } else {
            if (selectedRows && selectedRows[0] && selectedRows[0].apprGrp) {
                this.selectedRelation.groupId = selectedRows[0].apprGrp;
                this.selectedRelation.origBusinessUnit = selectedRows[0].businessUnit;
                this.selectedRelation.groupDesc = selectedRows[0].description;
                this.domain.relationDataEdited = true;
            }
        }
    }

    onGroupIdValueChanged(event: ValueChangedEvent, options: any){
        options.setValue(event.value ? event.value.toUpperCase() : '');
        this.domain.relationDataEdited = true;
    }

}
