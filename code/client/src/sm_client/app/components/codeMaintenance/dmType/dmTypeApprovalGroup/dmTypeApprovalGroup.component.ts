import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DmTypeApprovalGroupService } from './dmTypeApprovalGroup.service';
import { DmTypeDomain } from '../dmType.domain';
import { CleanUpEvents, StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DmTypeToAprovals } from 'src/sm_client/app/common/dataservice/domain/dmTypeToAprovals.model';
import { DmTypeCommonController } from '../dmTypeCommon.controller';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { DmTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeRequestDTO.model';
import { DmTypeToAprovalsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeToAprovalsRequestDTO.model';
import { listNullOrEmpty } from 'src/sm_client/app/utils/listUtils';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { DmTypeService } from '../dmType.service';

@Component({
    selector: 'dm-type-approval-group',
    templateUrl: './dmTypeApprovalGroup.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        ReassigneeFindFormComponent
    ]
})
export class DmTypeApprovalGroup extends DmTypeCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<DmTypeToAprovals, DmTypeDomain, DmTypeApprovalGroupService> {

    domain: DmTypeDomain;
    relationService: DmTypeApprovalGroupService;
    selectedRelationIndex: number;
    selectedRelation: DmTypeToAprovals;
    selectedRelationOriginalData: DmTypeToAprovals;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: DmTypeToAprovals[];
    originalGridData: DmTypeToAprovals[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<DmTypeToAprovals>;
    gridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridContainerGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    thisContext: DmTypeApprovalGroup;
    @ViewChild("dmTypeApprovalGroupGrid") dataGrid: GridComponent;
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
	@ViewChild(ReassigneeFindFormComponent) set partNumberFindFormInit(element: ReassigneeFindFormComponent) {
        this.reassignFindForm.componentSetter(element);
    }

    constructor(relationService: DmTypeApprovalGroupService, dmTypeDomain: DmTypeDomain, 
        tipSharedService: TipSharedService, dmTypeService: DmTypeService, router: Router) {
        super("dmTypeApprovalGroup", dmTypeDomain, tipSharedService, dmTypeService, router);
        this.relationService = relationService;
        this.domain = dmTypeDomain;
        this.thisContext = this;
    }

    ngOnInit(): void {
        super.onInit();
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.APPROVAL_GROUP_DM_TYPE_LIST_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.APPROVAL_GROUP_DM_TYPE_LIST_GRID_CONTAINER;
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
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.dmTypeToAprovalsList != null) {
                        this.gridData = data.dmTypeToAprovalsList;
                        this.originalGridData = lodash.cloneDeep(this.gridData);
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig(): TipGridConfig<DmTypeToAprovals> {
        let gridColumns = this.relationService.getGridColumns(this.vari[0]);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<DmTypeToAprovals,
            DmTypeDomain, DmTypeApprovalGroupService>(this, gridColumns, this.domain);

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
            if (e.dataField == 'asmntOrder') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.asmntOrder = args.value;
                    this.domain.relationDataEdited = true;
                };
            }
            if (e.dataField == 'approvalGroup') {
                e.editorOptions.onValueChanged = (args) => {
                    // TODO: Fix hlog usage - $log.info('onValueChanged', args);
                    e.row.data.approvalGroup = args.value;
                    this.domain.relationDataEdited = true;
                };
            }
            if(e.dataField == 'approvals'){
                e.editorOptions.onValueChanged = (args) => {
                    if(args.value == true){
                        e.row.data.approvals = 'T';
                    }else{
                        e.row.data.approvals = 'F';
                    }
                    this.domain.relationDataEdited = true;
                }
            }
            if(e.dataField == 'notification'){
                e.editorOptions.onValueChanged = (args) => {
                    if(args.value == true){
                        e.row.data.notification = 'T';
                    }else{
                        e.row.data.notification = 'F';
                    }
                    this.domain.relationDataEdited = true;
                }
            }
        };

        return gridConfig;
    }

    showFindFormEllipsis(data: DmTypeToAprovals): boolean {
        return !(this.relationIsScreenReadOnly || data.businessUnit !== this.userData.businessUnit);
    }

    addRelation(): void {
        this.isCreatingNewRelation = true;
        this.domain.relationDataEdited = true;
        let newRelation: DmTypeToAprovals = {
            "dmTypeToAprovalsPk": 0,
            "approvalGroup":      "",
            "asmntOrder":         null,
            "approvals":          "T",
            "notification":       "T",
            "businessUnit":       this.domain.dmType.businessUnit,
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
    }

    saveRelationChanges(): void {
        let params: DmTypeToAprovalsRequestDTO = {
            "dmTypeToAprovalsList": [ this.selectedRelation ],
            "dmTypeCode":           this.domain.dmType.dmTypeCode
        };
        if (!params.dmTypeToAprovalsList[0].approvalGroup) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_VALID_APPROVAL_GROUP"), MESSAGE_DIALOG_BOX.OK);
        } else if (params.dmTypeToAprovalsList[0].asmntOrder == 0 || params.dmTypeToAprovalsList[0].asmntOrder < 0 ) {
            this.messageDialogBoxService.show(this.getVariMessage("PLEASE_ENTER_POSITIVE_ASMNT_ORDER"), MESSAGE_DIALOG_BOX.OK);
        } else {
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message && data.message != "RECORD_UPDATE") {
                    this.showSavedFailedWarning(data.message);
                } else {
                    this.loadGridData();
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        }
    }

    showSavedFailedWarning(message: string): void {
        let warningMessage;
        if ( message == "DUPLICATE_APPROVALS_CODE" ) {
            warningMessage = this.vari[0].DUPLICATE_APPROVAL_RECORD_EXIST;
        } else if ( message == "INVALID_DISPOSITION" ) {
            warningMessage = this.vari[0].PLEASE_ENTER_VALID_DISPOSITION;
        } else if ( message == "INVALID_LOGINID" || message == "INVALID_APPR_GROUP" || message == "INVALID_MIXED" ) {
            warningMessage = this.vari[0][message];
        } else if ( message == "INVALID_LOCATION_CODE" ) {
            warningMessage = this.vari[0].PLEASE_ENTER_VALID_LOCATION_CODE;
        } else if ( message == "INVALID_WA" ) {
            warningMessage = this.vari[0].PLEASE_ENTER_VALID_APPLY_TO_WA;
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

    openGridPersonApprovalGroupModal(index: number): void {
        if (!this.relationIsScreenReadOnly) {      
            let datagrid = this.dataGrid.getGridInstance();
            this.selectedRelation = datagrid.getKeyByRowIndex(index);
            this.selectMultipleRelation = false;
            if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
                this.reassignFindForm.loadComponent().then(element => {
                    element.showPersonApprovalFindForm(false, null);
                });
            }
        }
    }
    
    approvalGroupClickOk(apprGroup: string): void {
        if (apprGroup) {
            this.selectedRelation.approvalGroup = apprGroup;
            this.domain.relationDataEdited = true;
        }
    }

    onGroupIdValueChanged(e: ValueChangedEvent): void {
        this.selectedRelation.approvalGroup = e.value.toUpperCase();
        this.domain.relationDataEdited = true;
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
