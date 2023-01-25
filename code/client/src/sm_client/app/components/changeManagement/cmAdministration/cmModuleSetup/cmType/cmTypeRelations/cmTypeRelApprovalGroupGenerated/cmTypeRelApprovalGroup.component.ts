// LINT_TAG 4D2A125474AAE63BDCCBE8088D488E641BAD8F23F864CA88F8C2167D028B74B
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CmTypeRelApprovalGroupService } from './cmTypeRelApprovalGroup.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { CmTypeApprGroupRelDTO } from 'src/sm_client/app/common/dataservice/dto/CmTypeApprGroupRelDTO.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { CmTypeCommonController } from '../../cmTypeCommon.controller';
import { CmTypeDomain } from '../../cmType.domain';
import { CmTypeService } from '../../cmType.svc';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { CmTypeApprGroupRelUpdateSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTypeApprGroupRelUpdateSaveRequestDTO.model';
import { CmTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/cmTypeRequestDTO.model';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { AssigneeRecordDataDTO } from 'src/sm_client/app/common/dataservice/dto/assigneeRecordDataDTO.model';
import { ColumnEditCellTemplateData } from 'devextreme/ui/data_grid';
import { ValueChangedEvent } from 'devextreme/ui/text_box';

@Component({
    selector: 'cm-type-rel-approval-group',
    templateUrl: './cmTypeRelApprovalGroup.html'
})
export class CmTypeRelApprovalGroupComponent extends CmTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<CmTypeApprGroupRelDTO, CmTypeDomain, CmTypeRelApprovalGroupService> {

    relationService: CmTypeRelApprovalGroupService;
    selectedRelationIndex: number;
    selectedRelation: CmTypeApprGroupRelDTO;
    selectedRelationOriginalData: CmTypeApprGroupRelDTO;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    isAddingApprovalGroupRelation: boolean;
    gridData: CmTypeApprGroupRelDTO[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<CmTypeApprGroupRelDTO>;
    gridContainer: string;
    gridContainerGenericName: string;
    thisContext = this;
    locationCodeFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    reassigneeFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    @ViewChild(LocationFindFormComponent) set locationCodeFindFormInit(element: LocationFindFormComponent) {
        this.locationCodeFindForm.componentSetter(element);
    }
    @ViewChild(ReassigneeFindFormComponent) set reassigneeFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassigneeFindForm.componentSetter(element);
    }
    @ViewChild("cmTypeRelApprovalGroupGrid") dataGrid: GridComponent;

    constructor(relationService: CmTypeRelApprovalGroupService, CmTypeDomain: CmTypeDomain,CmTypeService: CmTypeService, tipSharedService: TipSharedService) {
        super("cmTypeRelApprovalGroup", CmTypeDomain, CmTypeService, tipSharedService);
        this.relationService = relationService;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CM_TYPE_REL_APPROVAL_GROUP_LIST_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.CM_TYPE_REL_APPROVAL_GROUP_LIST_GRID_GENERIC_NAME;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.isAddingApprovalGroupRelation = true;
        this.setEditingAccess();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.dataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });
        
        this.subscribeToEventQueueService(this.domain, "TEMP_EMPTY_PARENT_RECORD_CHANGED", () => {
            this.loadGridData();
            this.setEditingAccess();
        });
    }

    ngAfterViewInit() {
        this.gridHelper = new GridHelper(this.dataService, this.gridContainer, this.gridContainerGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getGridConfig();
        this.loadGridData();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    setEditingAccess() {
        if (this.userData?.menuAccessMap?.CMfrmCmType1135?.accessType == 'E') {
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
            let params: CmTypeRequestDTO = {
                "type": this.domain.currentSelectedRecord.type,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.cmTypeApprGroupRelList != null) {
                        this.gridData = data.cmTypeApprGroupRelList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig() {
        let gridColumns = this.relationService.getGridColumns(this.vari[0]);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<CmTypeApprGroupRelDTO,
            CmTypeDomain, CmTypeRelApprovalGroupService>(this, gridColumns, this.domain);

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
                    e.row.data.asmntOrder = args.value;
                    this.domain.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
    }

    showFindFormEllipsis(data: CmTypeApprGroupRelDTO) {
        return !this.relationIsScreenReadOnly && data.businessUnit == this.userData.businessUnit;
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

    openGridApprovalGroupFindForm(index: number) {
        this.selectMultipleRelation = false;
        if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
            this.reassigneeFindForm.loadComponent().then(element => {
                element.showPersonApprovalFindForm(this.selectMultipleRelation);
            });
        }
    }

    insertMultipleRelation() {
        this.selectMultipleRelation = true;
        this.reassigneeFindForm.loadComponent().then(element => {
            element.showPersonApprovalFindForm(this.selectMultipleRelation);
        });
    }

    approvalGroupFindFormGridClickOK(selectedRows: AssigneeRecordDataDTO[]) {
        if (this.selectMultipleRelation) {
            if (selectedRows && selectedRows.length > 0) {
                let exist = selectedRows.some(item => this.gridData.some(item2 => item2.groupId == item.apprGrp));
                if (exist) {
                    this.messageDialogBoxService.show(this.getVariMessage("DUPLICATE_CM_TYPE_TO_APPR_GROUP_REL"), MESSAGE_DIALOG_BOX.OK);
                } else {
                    selectedRows.forEach((element) => {
                        if (element.apprGrp) {
                            let params: CmTypeApprGroupRelUpdateSaveRequestDTO = {
                                "cmTypeApprGroupRelRecord": {
                                    "cmType":           this.domain.currentSelectedRecord.type,
                                    "groupId":          element.apprGrp,
                                    "origBusinessUnit": element.businessUnit,
                                    "businessUnit":     this.userData.businessUnit
                                }
                            };
                            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                                if (data.message) {
                                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                                } else {
                                    this.gridData.push(data.cmTypeApprGroupRelRecord);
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
                this.selectedRelation.groupDesc = selectedRows[0].groupName;
                this.domain.relationDataEdited = true;
            }
        }
    }

    onGroupIdValueChanged(e: ValueChangedEvent, options: ColumnEditCellTemplateData) {
        options.data.groupId = e.value ? e.value.toUpperCase() : "";
        this.domain.relationDataEdited = true;
    }

    onLocateCodeValueChanged(e: ValueChangedEvent,  options: ColumnEditCellTemplateData) {
        options.data.locateCode = e.value ? e.value.toUpperCase() : "";
        this.domain.relationDataEdited = true;
    }

    addRelation() {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: CmTypeApprGroupRelDTO = {
            "cmType":           this.domain.currentSelectedRecord.type,
            "groupId":          null,
            "asmntOrder":       null,
            "groupDesc":        null,
            "locateCode":       null,
            "dateModified":     null,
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
        let params: CmTypeApprGroupRelUpdateSaveRequestDTO = {
            "cmTypeApprGroupRelRecord": this.selectedRelation
        };
        if (params.cmTypeApprGroupRelRecord.groupId) {
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    let index = this.gridData.indexOf(this.selectedRelation);
                    if (index != -1) {
                        this.gridData[index] = data.cmTypeApprGroupRelRecord;
                    }
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        } else {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_VALID_APPROVAL_GROUP"), MESSAGE_DIALOG_BOX.OK);
        }
    }

    openDeleteRelationConfirmation() {
        this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params: CmTypeApprGroupRelUpdateSaveRequestDTO = {
            "cmTypeApprGroupRelRecord": this.selectedRelation
        };
        this.relationService.deleteRelationRecord(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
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

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.getVariMessage('SAVE_DATA_WARNING');
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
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
