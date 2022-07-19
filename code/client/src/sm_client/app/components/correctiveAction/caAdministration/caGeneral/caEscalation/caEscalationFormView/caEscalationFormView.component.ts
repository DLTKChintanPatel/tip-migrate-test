import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { UIRouter } from '@uirouter/angular';
import { CaEscalationFormViewService } from './caEscalationFormView.service';
import { CaEscalationDomain } from '../caEscalation.domain';
import $log from 'hlog';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController, { StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { Correct } from 'src/sm_client/app/common/dataservice/domain/correct.model';
import { CaTaskPlanDTO } from 'src/sm_client/app/common/dataservice/dto/caTaskPlanDTO.model';
import lodash from 'lodash';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ValueChangedEvent } from 'devextreme/ui/text_box';

@Component({
    selector: 'ca-escalation-form-view',
    templateUrl: './caEscalationFormView.html'
})
export class CaEscalationFormView extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    dataService: DataService;
    domain: CaEscalationDomain;
    uiRouter: UIRouter;
    record: Correct;
    vari: any[];
    readOnly: boolean;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldown: TipInfoDrilldownComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    openFromGrid: boolean;
    caTaskPlanGridData: CaTaskPlanDTO[];
    orignalCaTaskPlanGridData: CaTaskPlanDTO[];
    currentSelectedRecord: CaTaskPlanDTO;
    currentSelectedRecordIndex: number;
    gridConfig: TipGridConfig<CaTaskPlanDTO> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;
    gridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    gridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    gridHelper: GridHelper;
    taskPlanIndex: number;

    constructor(private caEscalationFormViewService: CaEscalationFormViewService, dataService: DataService,
        caEscalationDomain: CaEscalationDomain, private messageDialogBoxService: MessageDialogBoxService,
        uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("caEscalationFormView", dataService, uiRouter, caEscalationDomain, tipSharedService)

        
        this.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.CA_TASK_PLAN_GRID_CONTAINER;
        this.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.CA_TASK_PLAN_LIST_GENERIC_NAME;
        this.domain = caEscalationDomain;
        this.dataService = dataService;
        this.record = {};
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.dataService, this.gridContainer, this.gridGenericName, this.dataGrid.getGridInstance());
        this.gridConfig = this.getTaskPlanGridConfig();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getTaskPlanGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridContainer);
        gridConfig.columns = this.caEscalationFormViewService.getListGridColumns( this.vari[0], this.readOnly );
        gridConfig.editing = {
            "mode": 'cell',
            allowUpdating: !this.readOnly,
        };
        gridConfig.scrolling = {
            "mode": 'infinite',
        };
        gridConfig.height = 400;
        gridConfig.paging = {
            "pageSize": 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady' );
            superOnContentReady( e );
            let dataGrid = this.dataGrid.getGridInstance();
            let keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( [0] );
                e.component.getSelectedRowsData()[0];
                if (this.caTaskPlanGridData) {
                    this.currentSelectedRecord = this.caTaskPlanGridData[0];
                    this.currentSelectedRecordIndex = 0;
                    e.component.selectRowsByIndexes([0]);
                }
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );
            if (e.dataField == "nextEscDate" || e.dataField == "lastEscLoginid") {
                e.editorOptions.onValueChanged = (args) => {
                    if (!this.domain.recordEdited || lodash.isEqual(e.row.data, this.currentSelectedRecord)) {
                        if (e.dataField == "nextEscDate") {
                            e.row.data.nextEscDate = args.value;
                        }
                        this.codeMaintenanceFormViewComponent.valueChanged();
                        this.setCurrentSelectedRecord(e.row.data);
                        e.component.selectRowsByIndexes([e.row.rowIndex]);
                    } else {
                        e.cancel;
                    }
                };
            }
        };
        gridConfig.onCellClick = ( e ) =>{
            $log.info( 'onCellClick ', e );
            if ( e.columnIndex != 0 ) {
                e.component.selectRows( e.key, false );
                this.setCurrentSelectedRecord(e.key);
            }
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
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
        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns)
        return gridConfig;
    }

    setCurrentSelectedRecord(record) {
        this.currentSelectedRecordIndex = this.caTaskPlanGridData.findIndex(item => record.tpsn == item.tpsn &&
            record.businessUnit == item.businessUnit);
        this.caTaskPlanGridData[this.currentSelectedRecordIndex] = record;
        this.currentSelectedRecord = this.caTaskPlanGridData[this.currentSelectedRecordIndex];
    }

    loadTaskPlanGridData () {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "casn":         this.record.casn,
            "letter":       null //Don't send anything if tasks are consolidated into one letter
        };
        this.caEscalationFormViewService.getCaTaskPlans( params )
            .subscribe( data => {
                $log.info( 'Received: ', data );
                if ( data.message && data.messageType === 'ERROR' ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);

                } else {
                    this.caTaskPlanGridData = data.caTaskPlans;
                    this.orignalCaTaskPlanGridData = lodash.cloneDeep(this.caTaskPlanGridData);
                    if ( data.message && data.messageType === 'INFO' ) {
                        let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                }
            } );
    }

    validateEscalationId(loginId: string, fromGrid?: boolean) {
        return new Promise<boolean>((resolve) => {
            if ((this.domain.isRecordEdited() || fromGrid) && loginId) {
                let params = {
                    "loginId":      loginId,
                    "businessUnit": this.userData.businessUnit
                };
                this.caEscalationFormViewService.validateAssignToData( params )
                    .subscribe( data =>{
                        if ( data.message ) {
                            if ( data.message.includes( "INVALID" ) ) {
                                let warningMessage = this.vari[0].ENTER_VALID_LOGINID;
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                                resolve(false);
                            }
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
        this.validateEscalationId(this.record.lastEscLoginid)
            .then((isResolved: boolean) => {
                if (isResolved) {
                    this.caTaskPlanGridData.forEach(item => {
                        item.nextEscDate = dateToFrmtDate(item.nextEscDate);
                    });
                    let recordServ = lodash.cloneDeep(this.record);
                    recordServ.whoModified = this.userData.loginId;
                    recordServ.dateModified = this.getCurrentDate();
                    recordServ.nextEscDate =  dateToFrmtDate(recordServ.nextEscDate);
                    recordServ.caFlwActionDue = dateToFrmtDate(recordServ.caFlwActionDue);
                    recordServ.caDateReq = dateToFrmtDate(recordServ.caDateReq);
                    recordServ.caExtension = dateToFrmtDate(recordServ.caExtension);
                    recordServ.customerDueDate = dateToFrmtDate(recordServ.customerDueDate);
                    let params = {
                        "correct":          recordServ,
                        "caType":           this.domain.queryData.caType ? this.domain.queryData.caType : null,
                        "canumber":         this.domain.queryData.canumber ? this.domain.queryData.canumber : null,
                        "nextEscDate":      this.domain.queryData.nextEscDate ? dateToFrmtDate(this.domain.queryData.nextEscDate) : null,
                        "businessUnit":     this.userData.businessUnit,
                        "selectedNcStatus": this.domain.queryData.selectedStatus,
                        "caTaskPlans":      this.caTaskPlanGridData
                    };
                    this.caEscalationFormViewService.saveCaEscalationData(params)
                        .subscribe(data => {
                            $log.info('saveUpdateCaEscalation: ', data);
                            if (data.message) {
                                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                                warningMessage = warningMessage.replace("%1%", this.vari[0].CA_ESCALATION);
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
                                this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
                                this.domain.clearFlags();
                            }
                        });
                }
            });
    }

    getCurrentDate(): string {
        let currentDate = new Date();
        return dateToFrmtDate(currentDate);
    }
    
    filterBy(record: Correct, item: Correct) {
        return item.canumber == record.canumber;
    }

    cleanup(eventType: string, transitionInfo?: StateTransitionInfo) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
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
        this.record = record;
        if (!this.domain.isNewRecord()) {
            this.loadTaskPlanGridData();
        }
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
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
            this.record.lastEscLoginid = rows[0].loginId;
            this.codeMaintenanceFormViewComponent.valueChanged();
        } else {
            let index = this.taskPlanIndex;
            let datagrid = this.dataGrid.getGridInstance();
            let row = datagrid.getVisibleRows()[index];
            if (rows && rows[0].loginId) {
                row.data.lastEscLoginid = rows[0].loginId;
                this.currentSelectedRecord.lastEscLoginid = rows[0].loginId;
                this.codeMaintenanceFormViewComponent.valueChanged();
                this.dataGrid.getGridInstance().selectRows( [this.currentSelectedRecord], false );
            }
        }
    }

    onLoginIdValueChanged(e: ValueChangedEvent) {
		this.currentSelectedRecord.lastEscLoginid = e.value.toLowerCase();
        this.validateEscalationId(this.currentSelectedRecord.lastEscLoginid, true)
            .then((isResolved: boolean) => {
                this.dataGrid.getGridInstance().selectRows( [this.currentSelectedRecord], false );
                if (isResolved) {
                    this.codeMaintenanceFormViewComponent.valueChanged();
                }
            });
	}

     drilldownEscalationId () {
        this.infoDrilldown.viewInfoDrilldown( this.record.lastEscLoginid, this.vari[0].LAST_ESC_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }
}
