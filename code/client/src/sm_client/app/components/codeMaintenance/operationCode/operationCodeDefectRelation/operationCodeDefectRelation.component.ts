// LINT_TAG A69DF2BFB942AEF8B0E8A3B0974E44FE11C46DFFE120B6FC3DDA7C578F75DCBC
import $log from 'hlog';
import lodash from 'lodash';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, computed, effect, Inject, OnDestroy, OnInit, signal, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { OperationCodeDefectRelationService } from './operationCodeDefectRelation.service';
import { OperationCodeDomain } from '../operationCode.domain';
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { GRID_CONTAINERS_GENERIC_NAMES, MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { hideModal, showModal } from '../../../../utils/htmlComponentUtils';
import { getGridInstance, GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { OperationCodeCommonController } from '../operationCodeCommon.controller';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import BaseComponentController from '../../../baseComponent.controller';
import { OperationDefectRelationDTO } from 'src/sm_client/app/common/dataservice/dto/operationDefectRelationDTO.model';
import { DefectCodeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/defectCodeFindForm/defectCodeFindForm.component';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { MdManufacturingPlanDomain } from '../../../masterData/mdManufacturingPlan/mdManufacturingPlan.domain';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
	selector: 'operation-code-defect-relation',
    templateUrl: './operationCodeDefectRelation.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        DefectCodeFindFormComponent
    ],  })
export class OperationCodeDefectRelationComponent extends OperationCodeCommonController implements OnInit, OnDestroy {
    operationCodeDefectRelationService: OperationCodeDefectRelationService;
    domain: OperationCodeDomain;
    warningMessage = signal<string>("");
    qyeryButton: boolean;
    operationCodeDefectRelationListGridContainer = signal<string>("");
    operationCodeDefectRelationListGenericName = signal<string>("");
    operationCodeDefectRelationListData = signal<OperationDefectRelationDTO[]>([]);
    isDataModified: boolean;
    angularDataService: AngularDataService;
    operationCodeDefectRelationListGridConfig = signal<TipGridConfig<any>>(null);
    findFormComponent = viewChild(DefectCodeFindFormComponent);
    gridHelper = signal<GridHelper>(null);
    screenIsViewOnly = signal<boolean>(false);
    originalDefectRelationData: OperationDefectRelationDTO[];
    defectRelationSetGrid = viewChild<GridComponent>('defectRelationSetGrid');
    messageDialogBoxService: MessageDialogBoxService;

    // ✅ FIX: Computed signals for button states (consolidates all disable logic)
    createDisable = computed(() =>
        this.screenIsViewOnly()
    );

    deleteDisable = computed(() =>
        this.screenIsViewOnly() || this.operationCodeDefectRelationListData().length == 0
    );

    // ✅ Component-specific refresh signal (not shared!)
    private readonly refreshDefectGrid = signal<number>(0);

    constructor(operationCodeDefectRelationService : OperationCodeDefectRelationService, angularDataService : AngularDataService, operationcodedomain : OperationCodeDomain, messageDialogBoxService : MessageDialogBoxService, navigationService: NavigationService, tipSharedService : TipSharedService, public mdManufacturingPlanDomain : MdManufacturingPlanDomain, public notificationService: NotificationService, protected router: Router, private cdr: ChangeDetectorRef) {
        super("operationCodeDefectRelation", angularDataService, navigationService, operationcodedomain, tipSharedService, router);
        super.activate();
        this.operationCodeDefectRelationService = operationCodeDefectRelationService;
        this.domain = operationcodedomain;
        this.warningMessage.set("");
        this.domain.firstLoad = false;
        this.qyeryButton = false;
        this.operationCodeDefectRelationListGridContainer.set(GRID_CONTAINERS_GENERIC_NAMES.OPERATION_CODE_DEFECT_RELATION_LIST_GRID_CONTAINER);
        this.operationCodeDefectRelationListGenericName.set(GRID_CONTAINERS_GENERIC_NAMES.OPERATION_CODE_DEFECT_RELATION_LIST_GENERIC_NAME);
        this.operationCodeDefectRelationListData.set([]);
        //this.gridConfig = this.getGridConfig();
        this.domain.saveDataDisable.set(true);
        this.isDataModified = false;
        this.domain.createNewDisable.set(false);
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = messageDialogBoxService;
        let self_ = this;

        this.subscribeToEventQueueService(this.domain, 'OPERATION_RECORD_CHANGED', () => {
            self_.initializeVariables();
            self_.loadDefectRelationList();
            if (self_.domain?.currentSelectedOperationRecord?.goperationPk) {
                self_.lockStatusCheck(self_.domain.currentSelectedOperationRecord.goperationPk, self_.notificationService, self_.domain);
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
            this.refreshDefectGrid();  // Track THIS component's signal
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
        this.gridHelper.set(new GridHelper(this.angularDataService, this.operationCodeDefectRelationListGridContainer(), this.operationCodeDefectRelationListGenericName(), this.defectRelationSetGrid()?.getGridInstance()));
        this.loadData();
    }

    loadData () {
        this.loadDefectRelationList();
        this.operationCodeDefectRelationListGridConfig.set(this.defectRelationSetGridConfig( this ));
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
        this.openDefectFindForm();
        //TODO: complete add with create/update function
    }
    openDefectFindForm () {
        $log.info( 'OPEN_DEFECT_POPUP' );
        showModal("#defectcodeQuery");
       // angular.element( '#defectCodeQuery' ).modal( 'show' );
        let findFormParams = { moduleType : ""};
        findFormParams.moduleType = "SN";
        this.findFormComponent()?.showFindForm(false,"");
        //openDefectCodeFindForm( this, findFormParams );
    }
    clickDelete () {
        $log.info( "clickDelete" );
        //TODO: complete delete with create/update function
    }
    clickCancel () {
        //simply refreshes the page, should remove temporary rows.
        this.loadData();
    }

    defectRelationSetGridConfig ( self ) {
        let gridConfig = GridComponent.getGridDefaultConfig(self.operationCodeDefectRelationListGridContainer());
        gridConfig.columns = this.operationCodeDefectRelationService.getDefectRelationGridColumns( this.lang() );
        // gridConfig['selection'] = { mode: "multiple" };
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
            let dataGrid = this.defectRelationSetGrid()?.getGridInstance();
            let selectedRows = dataGrid.getSelectedRowsData();
            if ( selectedRows && selectedRows.length > 0 ) {
                dataGrid.selectRows( selectedRows[0], false );
            } else {
                e.component.selectRowsByIndexes([0]);
            }
        };

        gridConfig.stateStoring = this.gridHelper().initGridStateStoring();
        gridConfig.toolbar = this.gridHelper().getToolBarConfig(gridConfig['columns']);

        return gridConfig;
    }

    loadDefectRelationList () {
        this.screenIsViewOnly.set(!this.domain.isRecordEditableBasedOnOpMethod());
        // ✅ FIX: Use optional chaining for consistency and safety
        if ( !this.domain.currentSelectedOperationRecord || this.domain.currentSelectedOperationRecord?.rstatus == "I" || this.domain.currentSelectedOperationRecord?.businessUnit != this.userData.businessUnit || this.domain.accessType == "V" || (!this.navigationService.getCurrentState().name.includes("/app/masterdata/mdmanufacturingplan/mdmanufacturingplanoperationcode") && this.domain.currentSelectedOperationRecord?.planNumber)
        || this.viewOnlyCheckForMfgPlan()) {
            this.screenIsViewOnly.set(true);
            this.domain.deleteDisable.set(true);
            this.domain.saveDataDisable.set(true);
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
            this.operationCodeDefectRelationService.getOperationDefectRelationList( params ).subscribe( data =>{
                if ( data.message ) {
                    this.warningMessage.set(data.message);
                    showModal("#operationCodeDefectRelationWarningModal");
                    //angular.element( "#operationCodeDefectRelationWarningModal" ).modal( "show" );
                } else {
                    if ( data.defectRelationList ) {
                        this.operationCodeDefectRelationListData.set(data.defectRelationList);
                    } else {
                        this.operationCodeDefectRelationListData.set([]);
                    }
                    this.originalDefectRelationData = lodash.cloneDeep( this.operationCodeDefectRelationListData() );
                    // ✅ Trigger refresh for THIS component
                    this.refreshDefectGrid.update(v => v + 1);
                }
                if (this.domain.currentSelectedOperationRecord && this.domain.currentSelectedOperationRecord.goperationPk > 0) {
                    this.lockStatusCheck(this.domain.currentSelectedOperationRecord.goperationPk, this.notificationService, this.domain)
                }
            } );
        }
    }

    openDefectCodeFindForm () {
        this.findFormComponent()?.showFindForm(false,"");
        //openDefectCodeFindForm( this, "" );
    }

    defectCodeFindFormGridClickOK ( selectedRows ) {
       // angular.element( "#defectCodeFindForm" ).modal( "hide" );
        hideModal("#defectCodeFindForm");
        //valid
        if ( selectedRows ) {
            //self = this;
            let isDefectExist = false;
            let duplicateDefect = "";
            parentLoop: for ( let j = 0;j < selectedRows.length;j++ ) {
                for ( let i = 0;i < this.operationCodeDefectRelationListData().length; i++ ) {
                    if ( selectedRows[j].defectCode == this.operationCodeDefectRelationListData()[i].gOperationDefect.defectCode ) {
                        isDefectExist = true;
                        duplicateDefect = selectedRows[j].defectCode;
                        break parentLoop;
                    }
                }
            }

            if ( isDefectExist ) {
                this.warningMessage.set("A duplicate Defect Code (" + duplicateDefect + ") already exists in the database. Please re-enter.");
                showModal("#operationCodeDefectRelationWarningModal");
            } else {
                //save grid data
                for ( let i = 0;i < selectedRows.length;i++ ) {
                    let opCodeToDefectRel = {
                        "defectCode":             selectedRows[i].defectCode,
                        "operationCode":          this.domain.currentSelectedOperationRecord.operationCode,
                        "businessUnit":           this.userData.businessUnit,
                        "GOperationToSnDefectPk": 0,
                        "origBusinessUnit":       selectedRows[i].businessUnit
                    };
                    let desc = selectedRows[i].defLongDesc;
                    let element = {
                        "gOperationDefect": opCodeToDefectRel,
                        "defectCodeDesc":   desc
                    };
                    this.operationCodeDefectRelationListData.update(list => [...list, element]);
                }
                // ✅ Trigger refresh for THIS component
                this.refreshDefectGrid.update(v => v + 1);
                this.dataModified();
            }
        }
    }

    saveData () {
        if ( this.isDataModified ) {
            this.domain.currentSelectedOperationRecord.operationCode = this.domain.currentSelectedOperationRecord.operationCode.toUpperCase();
            let params = {
                "isOperationCodeDetailUpdated":   false,
                "isOpCodeToSkillLevelRelUpdated": false,
                "isOpCodeToDefectCodeRelUpdated": true,
                "operationRecord":                this.domain.currentSelectedOperationRecord,
                "opeartionCodeToSkillLevelList":  [],
                "operationCodeToDefectCodeList":  this.operationCodeDefectRelationListData()
            };
            this.operationCodeDefectRelationService.saveOrUpdateOperationCodeData( params ).subscribe( data =>{
                if ( data.message ) {
                    this.warningMessage.set(data.message);
                    showModal("#operationCodeDefectRelationWarningModal");
                    //angular.element( "#operationCodeDefectRelationWarningModal" ).modal( "show" );
                } else {
                    if ( data.opDefectRelationList ) {
                        this.operationCodeDefectRelationListData.set(data.opDefectRelationList);
                    } else {
                        this.operationCodeDefectRelationListData.set([]);
                    }
                    this.originalDefectRelationData = lodash.cloneDeep( this.operationCodeDefectRelationListData() );
                    // ✅ Trigger refresh for THIS component
                    this.refreshDefectGrid.update(v => v + 1);
                    this.isDataModified = false;
                    this.domain.saveDataDisable.set(true);
                    if (this.domain?.currentSelectedOperationRecord?.goperationPk > 0) {
                        this.unlockRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.domain);
                    }
                }
            } );
        }
    }

    deleteDefectCode () {
        let dataGrid = this.defectRelationSetGrid()?.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows && this.domain.currentSelectedOperationRecord && this.domain.currentSelectedOperationRecord.operationCode ) {
            $log.info( 'clickDelete getSelectedRowKeys', dataGrid.getSelectedRowKeys() );
            let rowKeys = dataGrid.getSelectedRowKeys();
            if ( rowKeys && rowKeys.length > 0 ) {
                this.dataModified();
            }
            let self = this;
            lodash.forEach( rowKeys, ( row, key ) => {
                $log.info( 'clickDelete row', row );
                let rIndex = dataGrid.getRowIndexByKey( row);
                dataGrid.deleteRow(rIndex);
            } );
        }
    }

    cancelData () {
        this.operationCodeDefectRelationListData.set(this.originalDefectRelationData);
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
            this.mdManufacturingPlanDomain.isPlanUpdated.set(true);
            return;
        }
        this.isDataModified = true;
        this.domain.saveDataDisable.set(false);

        if (this.domain?.currentSelectedOperationRecord?.goperationPk > 0) {
            this.lockRecord(this.domain.currentSelectedOperationRecord.goperationPk, this.domain);
        }
    }

}


