// LINT_TAG 4D2A125474AAE63BDCCBE8088D488E641BAD8F23F864CA88F8C2167D028B74B
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit, ElementRef } from '@angular/core';
import { UIRouter } from '@uirouter/angular';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { NcTypeSetupApprovalGroupService } from './ncTypeSetupApprovalGroup.service';
import { NcTypeSetupService } from '../ncTypeSetup.service';
import { NcTypeSetupDomain } from '../ncTypeSetup.domain';
import { NcTypeSetupCommonController } from 'src/sm_client/app/components/nonconformance/ncAdministration/ncTypeSetup/ncTypeSetupCommonController';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { NcApprovals } from 'src/sm_client/app/common/dataservice/domain/ncApprovals.model';
import { RelationTabInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTab.interface';
import { GenericRelationTabUtils } from 'src/sm_client/app/components/common/genericRelationTabUtils/genericRelationTab.utils';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { LocationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';

@Component({
    selector: 'nc-type-setup-approval',
    templateUrl: './ncTypeSetupApprovalGroup.html'
})
export class NcTypeSetupApprovalGroup extends NcTypeSetupCommonController implements OnInit, OnDestroy, AfterViewInit,
    RelationTabInterface<NcApprovals, NcTypeSetupDomain, NcTypeSetupApprovalGroupService> {

    domain: NcTypeSetupDomain;
    relationService: NcTypeSetupApprovalGroupService;
    selectedRelationIndex: number;
    selectedRelation: NcApprovals;
    selectedRelationOriginalData: NcApprovals;
    relationIsScreenReadOnly: boolean;
    isCreatingNewRelation: boolean;
    disableDeleteButton: boolean;
    selectMultipleRelation: boolean;
    gridData: NcApprovals[];
    gridHelper: GridHelper;
    gridConfig: TipGridConfig<NcApprovals>;
    gridContainer: string;
    gridContainerGenericName: string;
    messageDialogBoxService: MessageDialogBoxService;
    lastChangedMinMax: string;
    dispositionOrApprovalGrpChanged: boolean;
    fromModuleScreen: string;
    moduleType: string;
    parentScope: NcTypeSetupApprovalGroup;
    @ViewChild("ncTypeSetupApprovalGroupGrid") dataGrid: GridComponent;
    @ViewChild("activateApprovalRelationCheckedModal") approvalRelationCheckedModal : ElementRef;
    @ViewChild("activateApprovalRelationUncheckedModal") approvalRelationUnCheckedModal : ElementRef;
    @ViewChild(LocationFindFormComponent) locationCodeFindForm: LocationFindFormComponent;
    @ViewChild(ReassigneeFindFormComponent) reassigneeFindForm: ReassigneeFindFormComponent;

    constructor(relationService: NcTypeSetupApprovalGroupService, nctypeSetupDomain: NcTypeSetupDomain,
        ncTypeSetupService: NcTypeSetupService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("ncTypeSetupApprovalGroup", ncTypeSetupService, nctypeSetupDomain, uiRouter, tipSharedService);
        this.relationService = relationService;
        this.domain = nctypeSetupDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.parentScope = this;
        this.gridData = [];
        this.selectedRelation = {};
        this.gridContainer = this.enums.APPROVAL_GROUP_NC_TYPE_LIST_GRID_CONTAINER;
        this.gridContainerGenericName = this.enums.APPROVAL_GROUP_NC_TYPE_LIST_GRID_GENERIC_NAME;
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.fromModuleScreen = "NC_TYPE_APPR";
        this.moduleType = "NC";
        this.setEditingAccess();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.dataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });
        
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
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
        // Use Appropriate menu item key for relation tab
        if (this.isNcTypeModuleViewOnly()) {
            this.relationIsScreenReadOnly = true;
        } else {
            if (this.domain.getCurrentSelectedRecord()) {
                this.relationIsScreenReadOnly = false;
            } else {
                this.relationIsScreenReadOnly = true;
            }
        }
    }

    loadGridData() {
        if (this.domain.getCurrentSelectedRecord() && this.domain.getCurrentSelectedRecord().typeCode) {
            let params = {
                "typeCode": this.domain.getCurrentSelectedRecord().typeCode,
                "businessUnit": this.userData.businessUnit
            };
            this.relationService.getRelationRecordList(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.approvalGroupList != null) {
                        this.gridData = data.approvalGroupList;
                    } else {
                        this.gridData = [];
                    }
                }
            });
        }
    }

    getGridConfig() {
        let gridColumns = this.relationService.getGridColumns(this.vari[0], this.domain);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<NcApprovals,
            NcTypeSetupDomain, NcTypeSetupApprovalGroupService>(this, gridColumns, this.domain);

        gridConfig.editing.allowUpdating = !this.relationIsScreenReadOnly;

        let superOnContentReady = gridConfig.onContentReady;

        gridConfig.onContentReady = (e) => {
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && (!this.selectedRelationIndex || this.selectedRelationIndex < 0)) {
                this.dataGrid.getGridInstance().columnOption( "locateCode", "visible",  this.domain.ncType.enableApprovalRelation == "T" );
            }
            superOnContentReady(e);
        }

        gridConfig.onCellClick = (e) => {
            if (this.relationIsScreenReadOnly || (e.data && e.data.businessUnit != this.userData.businessUnit)) {
                this.disableDeleteButton = true;
                e.component.columnOption("disposition", "allowEditing", false);
                e.component.columnOption("approvalGroup", "allowEditing", false);
                e.component.columnOption("applyToWa", "allowEditing", false);
                e.component.columnOption("asmntOrder", "allowEditing", false);
                e.component.columnOption("applyToPopup", "allowEditing", false);
                e.component.columnOption("locateCode", "allowEditing", false);
                e.component.columnOption("minimumExtendedCost", "allowEditing", false);
                e.component.columnOption("maximumExtendedCost", "allowEditing", false);
            } else {
                this.disableDeleteButton = false;
                e.component.columnOption("disposition", "allowEditing", true);
                e.component.columnOption("approvalGroup", "allowEditing", true);
                e.component.columnOption("applyToWa", "allowEditing", true);
                e.component.columnOption("asmntOrder", "allowEditing", true);
                e.component.columnOption("applyToPopup", "allowEditing", true);
                e.component.columnOption("locateCode", "allowEditing", this.domain.ncType.enableApprovalRelation == "T");
                e.component.columnOption("minimumExtendedCost", "allowEditing", true);
                e.component.columnOption("maximumExtendedCost", "allowEditing", true);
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
                    $log.info('onValueChanged', args);
                    e.row.data.tempWmptyEditField = args.value;
                    this.domain.relationDataEdited = true;
                };
            }
            $log.info( 'onEditorPreparing', e );
            if ( e.parentType != 'filterRow' ) {
                if ( e.dataField == 'disposition' ) {
                    e.editorElement.classList.add("uppercase");
                    e.editorOptions.maxLength = 3;
                    this.columnValueChanged(e, "disposition");
                }
                if ( e.dataField == 'approvalGroup' ) {
                    e.editorElement.classList.add("uppercase");
                    e.editorOptions.maxLength = 8;
                    this.columnValueChanged(e, "approvalGroup");
                }
                if ( e.dataField == 'asmntOrder' ) {
                    this.columnValueChanged(e, "asmntOrder");
                }
                if ( e.dataField == 'applyToWa' ) {
                    this.columnValueChanged(e, "applyToWa");
                }
                if ( e.dataField == 'applyToPopup' ) {
                    this.columnValueChanged(e, "applyToPopup");
                }
                if ( e.dataField == 'locateCode' ) {
                    this.columnValueChanged(e, "locateCode");
                }
                if ( e.dataField == 'minimumExtendedCost') {
                    this.lastChangedMinMax = "min";
                    this.columnValueChanged(e, "minimumExtendedCost");
                }
                if ( e.dataField == 'maximumExtendedCost') {
                    this.lastChangedMinMax = "max";
                    this.columnValueChanged(e, "maximumExtendedCost");
                }
            }
        };

        gridConfig.onRowUpdating = ( e ) => {
            if ( e.newData.disposition ) {
                e.newData.disposition = e.newData.disposition ? e.newData.disposition.toUpperCase() : null;
            }
            if ( e.newData.approvalGroup ) {
                e.newData.approvalGroup = e.newData.approvalGroup ? e.newData.approvalGroup.toUpperCase() : null;
            }
        };

        return gridConfig;
    }

    columnValueChanged(e, fieldName) {
        e.editorOptions.onValueChanged = (args) => {
            $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value;
            e.row.data.isEdited = "T";
            this.dataChangedInGrid();
            if (fieldName === "disposition" || fieldName === "approvalGroup") {
                this.dispositionOrApprovalGrpChanged = true;
            }
        };
    }
    
    dataChangedInGrid() {
        this.domain.relationDataEdited = true;
    }

    enableDisableLocation() {
        this.dataGrid.getGridInstance().columnOption( "locateCode", "visible",  this.domain.ncType.enableApprovalRelation == "T" );
        this.dataGrid.getGridInstance().refresh();
    }

    enableApprovalRelationEdit(val) {
        if (val == 'T') {
            showModal(this.approvalRelationCheckedModal.nativeElement);
        } else if (val == 'F') {
            showModal(this.approvalRelationUnCheckedModal.nativeElement);
        }
        this.enableDisableLocation();
    }

    activateApprovalRelationCheckedModalClickCancel() {
        this.domain.ncType.enableApprovalRelation = 'F';
        this.enableDisableLocation();
    }

    activateApprovalRelationUncheckedModalClickCancel() {
        this.domain.ncType.enableApprovalRelation = 'T';
        this.enableDisableLocation();
    }

    activateApprovalRelationModalClickYes() {
        this.domain.setNcTypeAndEditedType('enableApprovalRelation', this.domain.ncType.enableApprovalRelation);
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
        let newRelation = {
            "ncApprovalsPk": 0,
            "ncType":        this.domain.ncType.typeCode,
            "approvalGroup": "",
            "disposition":   "",
            "asmntOrder":    null,
            "applyToWa":     "T",
            "applyToPopup":  "F",
            "businessUnit":  this.domain.ncType.businessUnit,
            "locateCode":    "",
            "dateModified":  null,
            "whoModified":   this.userData.loginId,
            "isEdited":      "F",
            "isNew":         "T",
            "isDelete":      "F"
        };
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
            "ncApprovalsList": [this.selectedRelation],
            "businessUnit": this.selectedRelation.businessUnit,
            "typeCode": this.selectedRelation.ncType
        };
        // Remove validation if not necessary
        if (!this.isApprovalGridInvalid()) {
            this.relationService.updateSaveRelationRecord(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.loadGridData();
                    this.isCreatingNewRelation = false;
                    this.domain.relationDataEdited = false;
                }
            });
        } 
    }

    isApprovalGridInvalid() {
        let error = false;
        let warningMessage = null;
        for (let i = 0;i < this.gridData.length;i++) {
            if (!this.gridData[i].disposition) {
                warningMessage = this.vari[0].PLEASE_ENTER_VALID_DISPOSITION;
                error = true;
                break;
            } else if (!this.gridData[i].approvalGroup) {
                warningMessage = this.vari[0].PLEASE_ENTER_VALID_APPROVAL_GROUP;
                error = true;
                break;
            } else if (this.gridData[i].applyToWa != "T" && this.gridData[i].applyToWa != "F") {
                warningMessage = this.vari[0].PLEASE_ENTER_VALID_APPLY_TO_WA;
                error = true;
                break;
            } else if (this.gridData[i].asmntOrder == 0 || this.gridData[i].asmntOrder < 0 ) {
                warningMessage = this.vari[0].PLEASE_ENTER_POSITIVE_ASMNT_ORDER;
                error = true;
                break;
            } else if (!this.isValidMinMaxExtendedCost(this.gridData[i])) {
                if (this.lastChangedMinMax == "max") {
                    warningMessage = this.vari[0].THE_MAXIMUM_EXTENDED_COST_NEEDS_TO_BE_GREATER_THAN_THE_MINIMUM_EXTENDED_COST_OR_BLANK;
                } else {
                    warningMessage = this.vari[0].THE_MINIMUM_EXTENDED_COST_NEEDS_TO_BE_LESS_THAN_THE_MAXIMUM_EXTENDED_COST_OR_BLANK;
                }
                
                error = true;
                break;
            }
        }

        if(!isNullOrEmptyString(warningMessage)) {
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
        return error;
    }

    isValidMinMaxExtendedCost(approvalGroup: NcApprovals) {
        return ((!approvalGroup.minimumExtendedCost && approvalGroup.minimumExtendedCost != 0)
            || (!approvalGroup.maximumExtendedCost && approvalGroup.maximumExtendedCost != 0)
            || (approvalGroup.minimumExtendedCost < approvalGroup.maximumExtendedCost));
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
        this.selectedRelation.isDelete = "T";
        let params = {
            "ncApprovalsList": [this.selectedRelation],
            "businessUnit": this.selectedRelation.businessUnit,
            "typeCode": this.selectedRelation.ncType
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

    openLocationCodeFindForm(index) {
        if (this.domain.ncType.enableApprovalRelation == "T" && !this.relationIsScreenReadOnly) {
            let datagrid = this.dataGrid.getGridInstance();
            this.selectedRelation = datagrid.getKeyByRowIndex(index);
            let params = {
                "moduleType": "NC"
            };
            if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
                this.locationCodeFindForm.showFindForm(params);
            }
        }

    }

    locationFindFormGridClickOK(selectedRowData) {
        if (selectedRowData && selectedRowData[0].locateCode) {
            this.selectedRelation.locateCode = selectedRowData[0].locateCode;
            this.selectedRelation.isEdited = "T";
            this.dataChangedInGrid();
        }
    }

    openGridPersonApprovalGroupModal(index) {
        if (!this.relationIsScreenReadOnly) {      
            let datagrid = this.dataGrid.getGridInstance();
            this.selectedRelation = datagrid.getKeyByRowIndex(index);
            this.selectMultipleRelation = false;
            if (!this.domain.relationDataEdited || this.gridData[index] == this.selectedRelation) {
                this.reassigneeFindForm.showPersonApprovalFindForm(this.selectMultipleRelation);
            }
        }
    }
    

    approvalGroupClickOk(apprGroup) {
        if (apprGroup) {
            this.selectedRelation.approvalGroup = apprGroup;
            this.selectedRelation.isEdited = "T";
            this.dataChangedInGrid();
        }
    }

    onGroupIdValueChanged(e: ValueChangedEvent) {
        this.selectedRelation.approvalGroup = e.value.toUpperCase();
        this.selectedRelation.isEdited = 'T';
        this.domain.relationDataEdited = true;
        this.dispositionOrApprovalGrpChanged = true;
        this.dataChangedInGrid();
    }

    onLocateCodeValueChanged(e: ValueChangedEvent) {
        this.selectedRelation.locateCode = e.value.toUpperCase();
        this.selectedRelation.isEdited = 'T';
        this.domain.relationDataEdited = true;
        this.dispositionOrApprovalGrpChanged = true;
        this.dataChangedInGrid();
    }

    cleanup ( eventType, transitionInfo ) {
        $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", transitionInfo.goingToState);
                if (this.domain.relationDataEdited) {
                    this.messageDialogBoxService.show('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK);
                    doLogout = false;
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
