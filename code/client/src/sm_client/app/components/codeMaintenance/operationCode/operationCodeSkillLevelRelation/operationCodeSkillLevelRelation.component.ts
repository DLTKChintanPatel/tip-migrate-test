// LINT_TAG BDFFAFC3FDAA61BAC921A01F3C8D9FA3388047E764C7D2412614131A7A7E5B20
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, computed, effect, OnDestroy, OnInit, signal, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { OperationCodeSkillLevelRelationService } from './operationCodeSkillLevelRelation.service';
import { OperationCodeDomain } from '../operationCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { hideModal, showModal } from '../../../../utils/htmlComponentUtils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { OperationCodeCommonController } from '../operationCodeCommon.controller';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { InspectionSkillLevelFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/inspectionSkillLevelFindForm/inspectionSkillLevelFindForm.component";
import { OperationSkillRelationDTO } from 'src/sm_client/app/common/dataservice/dto/operationSkillRelationDTO.model';
import { ParentChileBuListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/parentChileBuListResponseDTO.model';
import { SkillLevelFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/skillLevelFindForm/skillLevelFindForm.component';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { MdManufacturingPlanDomain } from '../../../masterData/mdManufacturingPlan/mdManufacturingPlan.domain';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
	selector: 'operation-code-skill-level-relation',
    templateUrl: './operationCodeSkillLevelRelation.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        InspectionSkillLevelFindFormComponent
    ]
})
export class OperationCodeSkillLevelRelationComponent extends OperationCodeCommonController implements OnInit, OnDestroy {
    operationCodeSkillLevelRelationService : OperationCodeSkillLevelRelationService;
    angularDataService : AngularDataService;
    domain : OperationCodeDomain;
    messageDialogBoxService : MessageDialogBoxService;
    navigationService : NavigationService;
    tipSharedService : TipSharedService;
    qyeryButton: boolean;
    isDataModified: boolean;
    operationCodeSkillLevelRelationListGridContainer = signal<string>("");
    operationCodeSkillLevelRelationListGenericName = signal<string>("");
    operationCodeSkillRelationListData = signal<OperationSkillRelationDTO[]>([]);
    currentBuData: ParentChileBuListResponseDTO;
    deleteDisbaleForSkillLevelBu = signal<boolean>(true);
    operationCodeSkillLevelRelationListGridConfig = signal<TipGridConfig<any>>(null);
    gridHelper = signal<GridHelper>(null);
    screenIsViewOnly = signal<boolean>(false);
    originalSkillRelationData: OperationSkillRelationDTO[];
    warningMessage = signal<string>("");
    skillRelationGrid = viewChild<GridComponent>('skillRelationGrid');
    findFormComponent = viewChild(InspectionSkillLevelFindFormComponent);
    skillLevelFindFormComponent = viewChild(SkillLevelFindFormComponent);

    // Computed signal for delete button state
    deleteDisable = computed(() =>
        this.screenIsViewOnly() || this.deleteDisbaleForSkillLevelBu()
        || (!this.operationCodeSkillRelationListData() || this.operationCodeSkillRelationListData().length == 0)
    );

    // ✅ Computed signal for create/add button state (matches original design before signal migration)
    createDisable = computed(() =>
        this.screenIsViewOnly()
    );

    // ✅ Component-specific refresh signal (not shared!)
    private readonly refreshSkillGrid = signal<number>(0);

    constructor(operationCodeSkillLevelRelationService : OperationCodeSkillLevelRelationService, angularDataService : AngularDataService, operationcodedomain : OperationCodeDomain, messageDialogBoxService : MessageDialogBoxService, navigationService: NavigationService, tipSharedService : TipSharedService, public mdManufacturingPlanDomain : MdManufacturingPlanDomain, public notificationService: NotificationService, protected router: Router, private cdr: ChangeDetectorRef) {
        super("operationCodeSkillLevelRelation", angularDataService, navigationService, operationcodedomain, tipSharedService, router);
        super.activate();

        // Initialize all objects to prevent undefined errors (Phase 3.1)
        this.operationCodeSkillLevelRelationService = operationCodeSkillLevelRelationService;
        this.domain = operationcodedomain;
        this.warningMessage.set("");
        this.qyeryButton = false;
        this.domain.firstLoad = false;
        this.isDataModified = false;
        this.operationCodeSkillLevelRelationListGridContainer.set(GRID_CONTAINERS_GENERIC_NAMES.OPERATION_CODE_SKILL_LEVEL_RELATION_LIST_GRID_CONTAINER);
        this.operationCodeSkillLevelRelationListGenericName.set(GRID_CONTAINERS_GENERIC_NAMES.OPERATION_CODE_SKILL_LEVEL_RELATION_LIST_GENERIC_NAME);
        this.operationCodeSkillRelationListData.set([]);
        this.domain.saveDataDisable.set(true);
        this.currentBuData = {};
        this.deleteDisbaleForSkillLevelBu.set(true);
        this.domain.createNewDisable.set(false);
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        let self_ = this;
        this.subscribeToEventQueueService(this.domain, 'OPERATION_RECORD_CHANGED', () => {
            self_.initializeVariables();
            self_.loadSkillLevelRelationList();
            if (this.domain?.currentSelectedOperationRecord?.goperationPk) {
                this.lockStatusCheck(this.domain.currentSelectedOperationRecord.goperationPk, this.notificationService, this.domain);
            }
        });
        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            self_.saveData();
        });
        this.subscribeToEventQueueService(this.domain, 'CANCEL_DATA', () => {
            self_.cancelData();
        });
        this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
            this.screenIsViewOnly.set(true);
            this.domain.deleteDisable.set(true);
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            console.log('Record Refreshed');
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });

        this.subscribeToEventQueueService(this.mdManufacturingPlanDomain, 'MANUFACTURING_PLAN_RECORD_CHANGED', () => {
            this.domain.clearDomain();
            this.domain.dispatchEvent('SUBSCRIBE_PLAN_UPDATE');
            this.navigate(["/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode/mdmanufacturingplanoperationcodelist"]);
        });

        // ✅ Watch ONLY this component's signal
        effect(() => {
            this.refreshSkillGrid();  // Track THIS component's signal
            // ✅ Just mark for check - let Angular handle the update naturally
            this.cdr.markForCheck();
        });
    }

    ngOnInit(): void {
        super.onInit();
        this.initializeVariables();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit(): void {
        this.gridHelper.set(new GridHelper(this.angularDataService, this.operationCodeSkillLevelRelationListGridContainer(), this.operationCodeSkillLevelRelationListGenericName(), this.skillRelationGrid()?.getGridInstance()));
        this.getParentOrChildBuAndLoadData(this.userData.businessUnit);
    }

    loadData () {
        this.loadSkillLevelRelationList();
        this.operationCodeSkillLevelRelationListGridConfig.set(this.skillRelationSetGridConfig( this ));
    }

    initializeVariables() {
        // ✅ FIX: Add optional chaining for OnPush timing safety
        if ( this.domain.currentSelectedOperationRecord?.rstatus == "I" || this.domain.currentSelectedOperationRecord?.businessUnit != this.userData.businessUnit || this.domain.accessType == "V" || !this.domain.accessType || (!this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode") && this.domain.currentSelectedOperationRecord?.planNumber)) {
            this.domain.deleteDisable.set(true);
            if ( !this.domain.accessType ) {
                this.warningMessage.set(this.lang().NOT_AUTHORIZED_G_OPERATION);
                this.navigate(['error'], { "data": this.warningMessage() });
            } else if ( this.domain.accessType == "V" ) {
                this.domain.createNewDisable.set(true);
            }
        } else {
            this.domain.deleteDisable.set(false);
            this.domain.createNewDisable.set(false);
        }
    }

    clickAdd () {
        $log.info( "clickAdd" );
        this.openSkillLevelForm();
    }
    clickDelete () {
        $log.info( "clickDelete" );
        //TODO: complete delete with create/update function
    }
    clickCancel () {
        this.loadData();
    }
    skillLevelFindFormGridClickOK ( data ) {
        $log.info( 'queryhit: ', data );
        //TODO: take data from find form query and use create/update function
    }
    openSkillLevelForm () {
        // showModal('#skillLevelQuery');
        // openSkillLevelFindForm( this, 'SN' );
        this.skillLevelFindFormComponent()?.showFindForm();
    }
    skillRelationSetGridConfig ( self ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.operationCodeSkillLevelRelationListGridContainer());
        gridConfig.columns = this.operationCodeSkillLevelRelationService.getSkillRelationGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            let dataGrid = this.skillRelationGrid()?.getGridInstance();
            let selectedRows = dataGrid.getSelectedRowsData();
            if ( selectedRows && selectedRows.length > 0 ) {
                dataGrid.selectRows( selectedRows[0], false );
            } else {
                e.component.selectRowsByIndexes( [0] );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // Check if selectedRowsData exists, has at least one element, and has the gOperationToSkill property
            if (e.selectedRowsData && e.selectedRowsData.length > 0 && e.selectedRowsData[0]?.gOperationToSkill) {
                if (e.selectedRowsData[0].gOperationToSkill.businessUnit == this.userData.businessUnit) {
                    this.deleteDisbaleForSkillLevelBu.set(false);
                } else {
                    this.deleteDisbaleForSkillLevelBu.set(true);
                }
            } else {
                // Default to disabled if no valid selection
                this.deleteDisbaleForSkillLevelBu.set(true);
            }
        };

        gridConfig.stateStoring = this.gridHelper().initGridStateStoring();
        gridConfig.toolbar =  this.gridHelper().getToolBarConfig(gridConfig['columns']);

        return gridConfig;
    }
    getParentOrChildBuAndLoadData (businessUnit) {
        let params = {
            "businessUnit": businessUnit
        };
        this.operationCodeSkillLevelRelationService.getParentAndChildBuList(params).subscribe( data =>{
            this.currentBuData = (data as ParentChileBuListResponseDTO);
            this.loadData();
        });
    }

    disabledButton() {
        this.domain.deleteDisable.set(true);
        this.domain.saveDataDisable.set(true);
        if ( !this.domain.accessType ) {
            this.warningMessage.set(this.lang().NOT_AUTHORIZED_G_OPERATION);
            this.navigate(['error'], { "data": this.warningMessage() });
        }
    }
    loadSkillLevelRelationList () {
        this.screenIsViewOnly.set(!this.domain.isRecordEditableBasedOnOpMethod());
        // ✅ FIX: Use optional chaining for consistency and safety
        if ( !this.domain.currentSelectedOperationRecord || this.domain.currentSelectedOperationRecord?.rstatus == "I" || !this.domain.accessType || this.domain.accessType == "V" || (!this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode") && this.domain.currentSelectedOperationRecord?.planNumber)
        || this.viewOnlyCheckForMfgPlan()) {
            this.screenIsViewOnly.set(true);
            this.disabledButton();
        } else if ( this.domain.currentSelectedOperationRecord.businessUnit != this.userData.businessUnit) {
            if (this.currentBuData.parentChildBuList.indexOf( this.domain.currentSelectedOperationRecord.businessUnit ) == -1) {
                this.screenIsViewOnly.set(true);
            } else if (this.currentBuData.parentBu) {
                this.screenIsViewOnly.set(true);
            }
            this.disabledButton();
        }
        if (this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode")) {
            if (!isObjectNullOrEmpty(this.domain.currentSelectedOperationRecord)) {
                if (this.domain.currentSelectedOperationRecord.planApprovalStatus != "NEW") {
                    this.screenIsViewOnly.set(true);
                }
            }
        }
        if ( this.domain.currentSelectedOperationRecord && this.domain.currentSelectedOperationRecord.operationCode ) {
            let params = {
                "operationCode": this.domain.currentSelectedOperationRecord.operationCode,
                "businessUnit":  this.domain.currentSelectedOperationRecord.businessUnit,
                "planNumber":    this.domain.currentSelectedOperationRecord.planNumber,
                "planRevision":  this.domain.currentSelectedOperationRecord.planRevision,
            };
            this.operationCodeSkillLevelRelationService.getOperationSkillRelationList( params ).subscribe( data =>{
                if ( data.message ) {
                    this.warningMessage.set(data.message);
                    showModal("#operationCodeSkillRelationWarningModal");

                } else {
                    if ( data.opSkillRelationList ) {
                        this.operationCodeSkillRelationListData.set(data.opSkillRelationList);
                    } else {
                        this.operationCodeSkillRelationListData.set([]);
                    }
                    this.originalSkillRelationData = lodash.cloneDeep( this.operationCodeSkillRelationListData() );
                    // ✅ Trigger refresh for THIS component
                    this.refreshSkillGrid.update(v => v + 1);
                }
                if (this.domain.currentSelectedOperationRecord && this.domain.currentSelectedOperationRecord.goperationPk > 0) {
                    this.lockStatusCheck(this.domain.currentSelectedOperationRecord.goperationPk, this.notificationService, this.domain)
                }
            } );
        }
    }

    openInspSkillLevelFindForm () {
        this.findFormComponent()?.showFindForm();
    }

    inspSkillLevelFindFormGridClickOK ( selectedRows ) {
        hideModal("#inspSkillLevelQuery");
        //angular.element( "#inspSkillLevelQuery" ).modal( "hide" );
        //valid
        if ( selectedRows ) {
           // self = this;
            let isSkillLevelExist = false;
            let duplicateSkill = "";
            parentLoop: for ( let j = 0;j < selectedRows.length;j++ ) {
                for ( let i = 0;i < this.operationCodeSkillRelationListData().length; i++ ) {
                    if ( selectedRows[j].skillLevel == this.operationCodeSkillRelationListData()[i].gOperationToSkill.skillLevel
                        && selectedRows[j].businessUnit == this.operationCodeSkillRelationListData()[i].gOperationToSkill.businessUnit) {
                        isSkillLevelExist = true;
                        duplicateSkill = selectedRows[j].skillLevel;
                        break parentLoop;
                    }
                }
            }

            if ( isSkillLevelExist ) {
                this.warningMessage.set("A duplicate Skill Level (" + duplicateSkill + ") already exists in the database. Please re-enter.");
               // angular.element( "#operationCodeSkillRelationWarningModal" ).modal( "show" );
               showModal("#operationCodeSkillRelationWarningModal");
            } else {
                //save grid data
                for ( let i = 0;i < selectedRows.length;i++ ) {
                    let opCodeToSkillRel = {
                        "skillLevel":          selectedRows[i].skillLevel,
                        "operationCode":       this.domain.currentSelectedOperationRecord.operationCode,
                        "businessUnit":        this.userData.businessUnit,
                        "origBusinessUnit":    selectedRows[i].businessUnit,
                        "GOperationToSkillPk": 0
                    };
                    let desc = selectedRows[i].skillDesc;
                    let element = {
                        "gOperationToSkill": opCodeToSkillRel,
                        "skillDesc":         desc
                    };
                    this.operationCodeSkillRelationListData.update(list => [...list, element]);
                }
                // ✅ Trigger refresh for THIS component
                this.refreshSkillGrid.update(v => v + 1);
                this.dataModified();
            }
        }
    }

    saveData () {
        if ( this.isDataModified ) {
            this.domain.currentSelectedOperationRecord.operationCode = this.domain.currentSelectedOperationRecord.operationCode.toUpperCase();
            let params = {
                "isOperationCodeDetailUpdated":   false,
                "isOpCodeToSkillLevelRelUpdated": true,
                "isOpCodeToDefectCodeRelUpdated": false,
                "operationRecord":                this.domain.currentSelectedOperationRecord,
                "opeartionCodeToSkillLevelList":  this.operationCodeSkillRelationListData(),
                "operationCodeToDefectCodeList":  []
            };
            this.operationCodeSkillLevelRelationService.saveOrUpdateOperationCodeData( params ).subscribe( data =>{
                if ( data.message ) {
                    this.warningMessage.set(data.message);
                    showModal("#operationCodeSkillRelationWarningModal");
                  //  angular.element( "#operationCodeSkillRelationWarningModal" ).modal( "show" );
                } else {
                    if ( data.opSkillRelationList ) {
                        this.operationCodeSkillRelationListData.set(data.opSkillRelationList);
                    } else {
                        this.operationCodeSkillRelationListData.set([]);
                    }
                    this.originalSkillRelationData = lodash.cloneDeep( this.operationCodeSkillRelationListData() );
                    // ✅ Trigger refresh for THIS component
                    this.refreshSkillGrid.update(v => v + 1);
                    this.isDataModified = false;
                    this.domain.saveDataDisable.set(true);
                    if (this.domain?.currentSelectedOperationRecord?.goperationPk > 0) {
                        this.unlockRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.domain);
                    }
                }
            } );
        }
    }

    deleteSkillLevel () {
        let dataGrid = this.skillRelationGrid()?.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows && this.domain.currentSelectedOperationRecord && this.domain.currentSelectedOperationRecord.operationCode ) {
            $log.info( 'clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys() );
            let rowKeys = dataGrid.getSelectedRowKeys();
            if ( rowKeys && rowKeys.length > 0 ) {
                this.dataModified();
            }
            let self = this;
            lodash.forEach( rowKeys, ( row, key ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = dataGrid.getRowIndexByKey( row );
                dataGrid.deleteRow(rIndex);
            } );
        }
    }

    cancelData () {
        this.operationCodeSkillRelationListData.set(this.originalSkillRelationData);
        this.isDataModified = false;
        this.domain.saveDataDisable.set(true);

        if (this.domain?.currentSelectedOperationRecord?.goperationPk > 0) {
            this.unlockRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.domain);
        }
    }

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if ( this.isDataModified && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.lang().SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                if(transitionInfo.goingToState != transitionInfo.leavingState && this.domain?.currentSelectedOperationRecord?.goperationPk > 0) {
                    this.unsubscribeRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.notificationService, this.domain);
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                this.saveData();
                if (this.domain?.currentSelectedOperationRecord?.goperationPk > 0) {
                    if (this.domain.lockedSn > 0) {
                        this.unlockRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.domain);
                    }
                    this.unsubscribeRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.notificationService, this.domain);
                }
                break;
        }
        return true;
    }

    dataModified () {
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            this.cancelData();
            this.screenIsViewOnly.set(true);
            return;
        }
        this.isDataModified = true;
        this.domain.saveDataDisable.set(false);

        if (this.domain?.currentSelectedOperationRecord?.goperationPk > 0) {
            this.lockRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.domain);
        }
    }

}


