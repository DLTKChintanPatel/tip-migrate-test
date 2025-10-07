'use strict';
import * as lodash from 'lodash';
import { Component, OnDestroy, OnInit, ViewChild, AfterViewInit, ElementRef } from '@angular/core';
import { ReassigneeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { Router } from '@angular/router';import { ValueChangedEvent } from 'devextreme/ui/text_box';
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
import { isNullOrEmptyString, isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { LocationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import DataSource from "devextreme/data/data_source";
import { TipTwoPaneFormComponent } from "src/sm_client/app/components/common/tipTwoPaneForm/tipTwoPaneForm.component";
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';

@Component({
    selector: 'nc-type-setup-approval',
    templateUrl: './ncTypeSetupApprovalGroup.html',
    standalone: true,
    imports: [
        CommonModule,
        ReassigneeFindFormComponent,
        GridComponent,
        FormsModule,
        TipTwoPaneFormComponent,
        LocationFindFormComponent,
        DxTextBoxModule,
        TipTrueFalseValueDirective
    ],    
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
    originalGridData: NcApprovals[];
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
    mapSource: DataSource;

    constructor(relationService: NcTypeSetupApprovalGroupService, nctypeSetupDomain: NcTypeSetupDomain,
        ncTypeSetupService: NcTypeSetupService, tipSharedService: TipSharedService, router: Router) {
        super("ncTypeSetupApprovalGroup", ncTypeSetupService, nctypeSetupDomain, tipSharedService, router);
        this.relationService = relationService;
        this.domain = nctypeSetupDomain;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    ngOnInit(): void {
        super.onInit();
        this.parentScope = this;
        this.gridData = [];
        this.originalGridData = [];
        this.selectedRelation = {};
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.APPROVAL_GROUP_NC_TYPE_LIST_GRID_CONTAINER;
        this.gridContainerGenericName = GRID_CONTAINERS_GENERIC_NAMES.APPROVAL_GROUP_NC_TYPE_LIST_GRID_GENERIC_NAME;
        this.selectedRelationIndex = 0;
        this.isCreatingNewRelation = false;
        this.domain.relationDataEdited = false;
        this.fromModuleScreen = "NC_TYPE_APPR";
        this.moduleType = "NC";
        this.setEditingAccess();

        this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", () => {
            this.vari = this.tipSharedService.angularDataService.returnLanguage();
            this.gridConfig = this.getGridConfig();
        });
        
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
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
                        this.originalGridData = data.approvalGroupList;
                        if (!isObjectNullOrEmpty(this.selectedRelation)) {       
                            this.originalGridData.forEach((item) => {
                                if (item.approvalGroup === this.selectedRelation.approvalGroup && item.disposition === this.selectedRelation.disposition) {
                                    this.selectedRelation = item;
                                    return;
                                }
                            });
                        } else {
                            this.selectedRelation = this.originalGridData[0];
                        }                        
                    } else {
                        this.originalGridData = [];
                    }
                    this.refereshMapsource();
                    this.dataGrid.getGridInstance().refresh();
                }
            });
        }
    }

    refereshMapsource() {
        this.mapSource = new DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
    }

    getGridConfig() {
        let gridColumns = this.relationService.getGridColumns(this.vari[0], this.domain);
        let gridConfig = GenericRelationTabUtils.getDefaultRelationTabGridConfig<NcApprovals,
            NcTypeSetupDomain, NcTypeSetupApprovalGroupService>(this, gridColumns, this.domain);

        gridConfig.scrolling = {
            "mode": "standard"
        };

        gridConfig.editing.allowUpdating = !this.relationIsScreenReadOnly;

        let superOnContentReady = gridConfig.onContentReady;

        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();
            let keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && (!this.selectedRelationIndex || this.selectedRelationIndex < 0)) {
                dataGrid.columnOption( "locateCode", "visible",  this.domain.ncType.enableApprovalRelation == "T" );
            } 

            let filter = dataGrid.getCombinedFilter();
            let sortOptions = dataGrid.getDataSource() ? this.dataGrid.getGridInstance().getDataSource().sort() : null;
            this.gridData  = this.mapSource.store() ? (this.mapSource.store() as any)._array.slice() : [];
            if (filter || sortOptions) {
                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);
                this.mapSource.load()
                    .then((items) => {
                        this.gridData = items;
                        this.selectedRelationIndex = this.gridData.indexOf(this.selectedRelation);
                        if (this.selectedRelationIndex == -1) {
                            this.selectedRelationIndex = 0;
                            this.selectedRelation = this.gridData[this.selectedRelationIndex];
                        }
                        dataGrid.selectRows([this.selectedRelation], false);
                    });
            } else if (this.selectedRelation) {
                this.selectedRelationIndex = this.gridData.indexOf(this.selectedRelation);
                dataGrid.selectRows([this.selectedRelation], false);
            }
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
                    this.selectedRelation = e.data;
                    this.selectedRelationIndex = this.gridData.indexOf(e.data);
                    e.component.selectRows([this.selectedRelation], false);
                }
                this.selectedRelationOriginalData = lodash.cloneDeep(this.selectedRelation);
            }
        };

        // Remove if not necessary
        gridConfig.onEditorPreparing = (e) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );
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
            // TODO: Fix hlog usage - $log.info('onValueChanged', args);
            e.row.data[fieldName] = args.value;
            e.row.data.isEdited = "T";
            this.selectedRelation = e.row.data;
            this.dataChangedInGrid();
            if (fieldName === "disposition" || fieldName === "approvalGroup") {
                this.dispositionOrApprovalGrpChanged = true;
            }
        };
    }
    
    dataChangedInGrid() {
        this.domain.relationDataEdited = true;
        this.dataGrid.getGridInstance().refresh();
    }

    enableDisableLocation() {
        this.domain.relationDataEdited = true;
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
        this.domain.relationDataEdited = false;
    }

    activateApprovalRelationUncheckedModalClickCancel() {
        this.domain.ncType.enableApprovalRelation = 'T';
        this.enableDisableLocation();
        this.domain.relationDataEdited = false;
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
        let newRelation: NcApprovals = {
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
        this.originalGridData.push(newRelation);
        this.refereshMapsource();
        this.selectedRelation = newRelation;
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.selectedRelation], false);
        // Findform to insert single row if necessary
    }

    cancelRelationChanges() {
        if (this.isCreatingNewRelation) {
            this.originalGridData.splice(this.originalGridData.length - 1, 1);
            if (this.gridData.length > 0) {
                this.selectedRelationIndex = 0;
                this.selectedRelation = this.gridData[this.selectedRelationIndex];
            }
        } else {
            let index = this.originalGridData.indexOf(this.selectedRelation);
            this.selectedRelation = this.selectedRelationOriginalData;
            this.originalGridData[index] = this.selectedRelationOriginalData;
        }
        this.refereshMapsource();
        this.dataGrid.getGridInstance().refresh();
        this.isCreatingNewRelation = false;
        setTimeout(()=> {
            this.domain.relationDataEdited = false;
        }, 1000);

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
            let index = this.originalGridData.indexOf(this.selectedRelation);
            let index2 = this.gridData.indexOf(this.selectedRelation);
            if (index != -1) {
                this.originalGridData.splice(index, 1);
                this.gridData.splice(index2, 1);
                if (this.gridData.length > 0) {
                    if (this.gridData.length == index2) {
                        this.selectedRelationIndex--;
                    }
                    this.selectedRelation = this.gridData[this.selectedRelationIndex];
                } else {
                    this.selectedRelationIndex = 0;
                    this.selectedRelation = {};
                }
                this.refereshMapsource();
                this.dataGrid.getGridInstance().refresh();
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
        // TODO: Fix hlog usage - $log.info( "cleanup eventType =" + eventType );
        let doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState);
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
                // TODO: Fix hlog usage - $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
