import { AfterViewInit, Component, ViewChild, ChangeDetectionStrategy, signal, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { CaEscalationFormViewService } from './caEscalationFormView.service';
import { CaEscalationDomain } from '../caEscalation.domain';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController, { StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { Correct } from 'src/sm_client/app/common/dataservice/domain/correct.model';
import { CaTaskPlanDTO } from 'src/sm_client/app/common/dataservice/dto/caTaskPlanDTO.model';
import * as lodash from 'lodash';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { TipDateFieldComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.component';
import { DevExtremeModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
    selector: 'ca-escalation-form-view',
    templateUrl: './caEscalationFormView.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        GenericCodeMaintenanceFormViewComponent,
        TipDateFieldComponent,
        FormsModule,
        CommonModule,
        DxTextBoxModule,
        GridComponent,
        LoginIdFindFormComponent,
        TipInfoDrilldownComponent,
        TipTrimSpaceModule,
        DevExtremeModule,
        TipAttributeDirectivesModule
    ]
})
export class CaEscalationFormView extends BaseComponentController implements AfterViewInit {
    domain = signal<CaEscalationDomain>(null);
    navigationService: NavigationService;
    record = signal<Correct>({});
    vari = signal<any[]>([]);
    readOnly = signal<boolean>(false);
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldown: TipInfoDrilldownComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    openFromGrid: boolean;
    caTaskPlanGridData = signal<CaTaskPlanDTO[]>([]);
    orignalCaTaskPlanGridData = signal<CaTaskPlanDTO[]>([]);
    currentSelectedRecord = signal<CaTaskPlanDTO>(null);
    currentSelectedRecordIndex: number;
    taskPlanGridConfig = signal<TipGridConfig<CaTaskPlanDTO>>({});
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;
    taskPlanGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    taskPlanGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    taskPlanGridHelper: GridHelper;
    taskPlanIndex: number;
    private isLoadingRecord: boolean = false;

    constructor(private caEscalationFormViewService: CaEscalationFormViewService,
        caEscalationDomain: CaEscalationDomain, private messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router,
        private cdr: ChangeDetectorRef) {
        super("caEscalationFormView", tipSharedService.angularDataService, navigationService, caEscalationDomain, tipSharedService, router);

        this.taskPlanGridContainer = GRID_CONTAINERS_GENERIC_NAMES.CA_TASK_PLAN_GRID_CONTAINER;
        this.taskPlanGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CA_TASK_PLAN_LIST_GENERIC_NAME;
        this.domain.set(caEscalationDomain);
        this.angularDataService = tipSharedService.angularDataService;
        this.vari.set(this.angularDataService.languageObject);
    }

    ngAfterViewInit(): void {
        this.taskPlanGridHelper = new GridHelper(this.angularDataService, this.taskPlanGridContainer, this.taskPlanGridGenericName, this.dataGrid.getGridInstance());
        this.taskPlanGridConfig.set(this.getTaskPlanGridConfig());
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getTaskPlanGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.taskPlanGridContainer);
        gridConfig.columns = this.caEscalationFormViewService.getListGridColumns( this.vari()[0], this.readOnly() );
        gridConfig.editing = {
            "mode": 'cell',
            allowUpdating: !this.readOnly(),
        };
        gridConfig.scrolling = {
            "mode": 'standard',
        };
        gridConfig.height = 400;
        gridConfig.paging = {
            "pageSize": 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady' );
            superOnContentReady( e );
            let keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 && this.caTaskPlanGridData() && this.caTaskPlanGridData().length > 0) {
                this.currentSelectedRecord.set(this.caTaskPlanGridData()[0]);
                this.currentSelectedRecordIndex = 0;
                e.component.selectRowsByIndexes([0]);
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );
            if (e.dataField == "nextEscDate" || e.dataField == "lastEscLoginid") {
                e.editorOptions.onValueChanged = (args) => {
                    if (e.dataField == "nextEscDate") {
                        e.row.data.nextEscDate = args.value;
                    }
                    this.codeMaintenanceFormViewComponent.valueChanged();
                    this.setCurrentSelectedRecord(e.row.data);
                    e.component.selectRowsByIndexes([e.row.rowIndex]);
                };
            }
        };
        gridConfig.onCellClick = ( e ) =>{
            // TODO: Fix hlog usage - $log.info( 'onCellClick ', e );
            if ( e.columnIndex != 0 ) {
                e.component.selectRows( e.key, false );
                this.setCurrentSelectedRecord(e.key);
            }
        };
        gridConfig.onEditingStart = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditingStart', e );
            let currentRow = e.component.getRowIndexByKey( e.key );
            if ( this.currentSelectedRecordIndex !== currentRow ) {
                e.component.selectRows(  e.key, false );
                this.setCurrentSelectedRecord(e.key);
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.setCurrentSelectedRecord(e.data);
            }
        };
        gridConfig.stateStoring = this.taskPlanGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.taskPlanGridHelper.getToolBarConfig(gridConfig.columns)
        return gridConfig;
    }

    setCurrentSelectedRecord(record: CaTaskPlanDTO) {
        if (record) {
            this.currentSelectedRecordIndex = this.caTaskPlanGridData().findIndex(item => record.tpsn == item.tpsn &&
                record.businessUnit == item.businessUnit);
            const gridData = this.caTaskPlanGridData();
            gridData[this.currentSelectedRecordIndex] = record;
            this.caTaskPlanGridData.set(gridData);
            this.currentSelectedRecord.set(this.caTaskPlanGridData()[this.currentSelectedRecordIndex]);
        }
    }

    loadTaskPlanGridData () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "casn":         this.record().casn,
            "letter":       null //Don't send anything if tasks are consolidated into one letter
        };
        this.caEscalationFormViewService.getCaTaskPlans( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                if ( data.message && data.messageType === 'ERROR' ) {
                    let warningMessage = this.vari()[0][data.message] ? this.vari()[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.caTaskPlanGridData.set(data.caTaskPlans);
                    this.orignalCaTaskPlanGridData.set(lodash.cloneDeep(this.caTaskPlanGridData()));
                    if ( data.message && data.messageType === 'INFO' ) {
                        let warningMessage = this.vari()[0][data.message] ? this.vari()[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                }
                this.cdr.markForCheck();
            } );
    }

    validateEscalationId(loginId: string, fromGrid?: boolean) {
        return new Promise<boolean>((resolve) => {
            if ((this.domain().isRecordEdited() || fromGrid) && loginId) {
                let params = {
                    "loginId":      loginId,
                    "businessUnit": this.userData.businessUnit
                };
                this.caEscalationFormViewService.validateAssignToData( params )
                    .subscribe( data =>{
                        if ( data.message ) {
                            if ( data.message.includes( "INVALID" ) ) {
                                let warningMessage = this.vari()[0].ENTER_VALID_LOGINID;
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                let warningMessage = this.vari()[0][data.message] ? this.vari()[0][data.message] : data.message;
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                            resolve(false);
                        } else {
                            resolve(true);
                        }
                    } );
            } else {
                resolve(true);
            }
        });
    }

    saveData() {
        this.validateEscalationId(this.record().lastEscLoginid)
            .then((isResolved: boolean) => {
                if (isResolved) {
                    let recordServ = lodash.cloneDeep(this.record());
                    this.prepareDateFieldsForServer(recordServ);
                    let params = {
                        "correct":          recordServ,
                        "caType":           this.domain().queryData.caType ? this.domain().queryData.caType : null,
                        "canumber":         this.domain().queryData.canumber ? this.domain().queryData.canumber : null,
                        "nextEscDate":      this.domain().queryData.nextEscDate ? dateToFrmtDate(this.domain().queryData.nextEscDate) : null,
                        "businessUnit":     this.userData.businessUnit,
                        "selectedNcStatus": this.domain().queryData.selectedStatus,
                        "caTaskPlans":      this.caTaskPlanGridData()
                    };
                    this.caEscalationFormViewService.saveCaEscalationData(params)
                        .subscribe(data => {
                            // TODO: Fix hlog usage - $log.info('saveUpdateCaEscalation: ', data);
                            if (data.message) {
                                let warningMessage = this.vari()[0][data.message] ? this.vari()[0][data.message] : data.message;
                                warningMessage = warningMessage.replace("%1%", this.vari()[0].CA_ESCALATION);
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record(), this.filterBy.bind(this));
                                this.codeMaintenanceFormViewComponent.changeRecordTo(this.record());
                                this.domain().clearFlags();
                            }
                            this.cdr.markForCheck();
                        });
                }
            });
    }

    prepareDateFieldsForServer(record: Correct) {
        this.domain().dateFields.forEach(dateField => {
            record[dateField] = dateToFrmtDate(record[dateField]);
        });
        this.caTaskPlanGridData().forEach(item => {
            item.nextEscDate = dateToFrmtDate(item.nextEscDate);
        });
    }
    
    filterBy(record: Correct, item: Correct) {
        return item.canumber == record.canumber;
    }

    cleanup(eventType: string, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain().recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari()[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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

    recordChanged(record: Correct) {
        this.isLoadingRecord = true;
        this.record.set(record);
        if (!this.domain().isNewRecord()) {
            this.loadTaskPlanGridData();
        }
        this.readOnly.set(this.domain().isViewOnly() || (objectIsEmpty(record) && !this.domain().isNewRecord()));
        this.cdr.markForCheck();
        // Reset flag after Angular's change detection cycle
        setTimeout(() => {
            this.isLoadingRecord = false;
        }, 0);
    }

    openLoginIdFindForm() {
        this.openFromGrid = false;
        this.loginIdFindFormComponent.showFindForm();
    }

    openLoginIdFindFormGrid(index: number) {
        this.openFromGrid = true;
        this.taskPlanIndex = index;
        this.loginIdFindFormComponent.showFindForm();
    }

    findFormOkClicked(rows) {
        if (!this.openFromGrid) {
            const rec = this.record();
            rec.lastEscLoginid = rows[0].loginId;
            this.record.set(rec);
            this.codeMaintenanceFormViewComponent.valueChanged();
        } else {
            let index = this.taskPlanIndex;
            let datagrid = this.dataGrid.getGridInstance();
            let taskPlanRow = datagrid.getVisibleRows()[index];
            if (rows && rows[0].loginId) {
                taskPlanRow.data.lastEscLoginid = rows[0].loginId;
                const currRec = this.currentSelectedRecord();
                currRec.lastEscLoginid = rows[0].loginId;
                this.currentSelectedRecord.set(currRec);
                this.codeMaintenanceFormViewComponent.valueChanged();
                this.dataGrid.getGridInstance().selectRows( [this.currentSelectedRecord()], false );
            }
        }
        this.cdr.markForCheck();
    }

    onLoginIdValueChanged(e: ValueChangedEvent) {
        const currRec = this.currentSelectedRecord();
		currRec.lastEscLoginid = e.value.toLowerCase();
        this.currentSelectedRecord.set(currRec);
        this.validateEscalationId(this.currentSelectedRecord().lastEscLoginid, true)
            .then((isResolved: boolean) => {
                this.dataGrid.getGridInstance().selectRows( [this.currentSelectedRecord()], false );
                if (isResolved) {
                    this.codeMaintenanceFormViewComponent.valueChanged();
                }
            });
	}

     drilldownEscalationId () {
        this.infoDrilldown.viewInfoDrilldown( this.record().lastEscLoginid, this.vari()[0].LAST_ESC_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    // Helper function for two-way binding with signals
    onRecordPropertyChange(property: string, value: any): void {
        // Don't mark as changed if we're just loading a record during navigation
        if (this.isLoadingRecord) {
            return;
        }
        const rec = this.record();
        rec[property] = value;
        this.record.set(rec);
        this.codeMaintenanceFormViewComponent.valueChanged();
        this.cdr.markForCheck();
    }

    onRecordDateChange(property: string, value: any): void {
        // Don't mark as changed if we're just loading a record during navigation
        if (this.isLoadingRecord) {
            return;
        }
        const rec = this.record();
        rec[property] = value;
        this.record.set(rec);
        this.codeMaintenanceFormViewComponent.valueChanged();
        this.cdr.markForCheck();
    }
}
