import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { GtEscalationFormViewService } from './gtEscalationFormView.service';
import { GtEscalationDomain } from '../gtEscalation.domain';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController, { StateTransitionInfo } from 'src/sm_client/app/components/baseComponent.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GenericCodeMaintenanceFormViewComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.component';
import MessageDialogBoxService from 'src/sm_client/app/components/messageDialogBox/messageDialogBox.service';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { GenericCodeMaintenanceListComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { GtMasterResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterResponseDTO.model';
import { GtPreventMaintenance } from 'src/sm_client/app/common/dataservice/domain/gtPreventMaintenance.model';
import { SaveGtEscalationDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveGtEscalationDataRequestDTO.model';
import { NcBaseDTO } from 'src/sm_client/app/common/dataservice/dto/ncBaseDTO.model';
import { GtPreventMaintenanceRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtPreventMaintenanceRequestDTO.model';
import { GenericCodeMaintenanceComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.component';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { GenericCodeMaintenanceQueryButtonRowComponent } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceQuery/genericCodeMaintenanceQueryButtonRow/genericCodeMaintenanceQueryButtonRow.component';

@Component({
    selector: 'gt-escalation-form-view',
    templateUrl: './gtEscalationFormView.html',
    standalone: true,
    imports: [
    GenericCodeMaintenanceFormViewComponent,
    LoginIdFindFormModule,
    TipDateFieldModule,
    FormsModule,
    CommonModule,
    DxTextBoxModule,
    GridComponent,
    LoginIdFindFormComponent,
    GenericCodeMaintenanceQueryButtonRowComponent,
    TipInfoDrilldownComponent,
    GenericCodeMaintenanceListComponent
  ]
})
export class GtEscalationFormView extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit {
    angularDataService: AngularDataService;
    domain: GtEscalationDomain;
    navigationService: NavigationService;
    record: GtMasterResponseDTO;
    vari: any[];
    readOnly: boolean;
    @ViewChild(GenericCodeMaintenanceFormViewComponent) codeMaintenanceFormViewComponent: GenericCodeMaintenanceFormViewComponent;
    @ViewChild(LoginIdFindFormComponent) loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(TipInfoDrilldownComponent) infoDrilldown: TipInfoDrilldownComponent;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    openFromGrid: boolean;
    gtPreventiveMaintenanceGridData: GtPreventMaintenance[];
    currentSelectedRecord: GtPreventMaintenance;
    currentSelectedRecordIndex: number;
    preventiveMaintenanceGridConfig: TipGridConfig<GtPreventMaintenance> = {};
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;
    preventiveMaintenanceGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    preventiveMaintenanceGridGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    preventiveMaintenanceGridHelper: GridHelper;
    findFormOpenFrom: string;
    gridIndex: number;

    constructor(private gtEscalationFormViewService: GtEscalationFormViewService, angularDataService: AngularDataService,
        gtEscalationDomain: GtEscalationDomain, private messageDialogBoxService: MessageDialogBoxService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("gtEscalationFormView", angularDataService, navigationService, gtEscalationDomain, tipSharedService, router);

        this.preventiveMaintenanceGridContainer = GRID_CONTAINERS_GENERIC_NAMES.GT_PREVENTIVE_MAINTENANCE_GRID_CONTAINER;
        this.preventiveMaintenanceGridGenericName = GRID_CONTAINERS_GENERIC_NAMES.GT_PREVENTIVE_MAINTENANCE_GRID_GENERIC_NAME;
        this.domain = gtEscalationDomain;
        this.angularDataService = angularDataService;
        this.record = {};
    }

    ngAfterViewInit(): void {
        this.preventiveMaintenanceGridHelper = new GridHelper(this.angularDataService, this.preventiveMaintenanceGridContainer, this.preventiveMaintenanceGridGenericName, this.dataGrid.getGridInstance());
        this.preventiveMaintenanceGridConfig = this.getGtPreventiveMaintenanceGridConfig();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    getGtPreventiveMaintenanceGridConfig () {
        let gridConfig = GridComponent.getGridDefaultConfig(this.preventiveMaintenanceGridContainer);
        gridConfig.columns = this.gtEscalationFormViewService.getListGridColumns( this.vari[0], this.readOnly );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            allowUpdating: !this.readOnly,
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
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( [0] );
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
        gridConfig.onRowUpdated = ( e ) =>{
            // TODO: Fix hlog usage - $log.info( 'onRowUpdated', e );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );
            if (e.dataField == "escPmDate" || e.dataField == "escPmLoginid") {
                e.editorOptions.onValueChanged = (args) => {
                    if (e.dataField == "escPmDate") {
                        e.row.data.escPmDate = args.value;
                    }
                    if (e.dataField == "escPmLoginid") {
                        e.row.data.escPmLoginid = args.value;
                    }
                    this.codeMaintenanceFormViewComponent.valueChanged();
                    this.setCurrentSelectedRecord(e.row.data);
                    e.component.selectRowsByIndexes([e.row.rowIndex]);
                };
            }
        };
        
        gridConfig.stateStoring = this.preventiveMaintenanceGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.preventiveMaintenanceGridHelper.getToolBarConfig(gridConfig.columns)
        return gridConfig;
    }

    setCurrentSelectedRecord(record: GtPreventMaintenance) {
        if (record) {
            this.currentSelectedRecordIndex = this.gtPreventiveMaintenanceGridData.findIndex(item => record.gtPreventMaintenancePk == item.gtPreventMaintenancePk);
            this.currentSelectedRecord = this.gtPreventiveMaintenanceGridData[this.currentSelectedRecordIndex];
        }
    }

    loadGtPreventiveMaintenanceGridData () {
        let params: GtPreventMaintenanceRequestDTO = {
            "toolNum":      this.record.toolNum,
            "businessUnit": this.userData.businessUnit
        };
        this.gtEscalationFormViewService.getGtMasterPreventiveMaintenance( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'Received: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gtPreventiveMaintenanceGridData = data.gtPreventMaintenanceList;
                    this.currentSelectedRecord = this.gtPreventiveMaintenanceGridData ? this.gtPreventiveMaintenanceGridData[0] : {};
                }
            });
    }

    validateEscalationId(loginId: string, fromGrid?: boolean) {
        return new Promise<boolean>((resolve) => {
            if ((this.domain.isRecordEdited() || fromGrid) && loginId) {
                let params: NcBaseDTO = {
                    "loginId":      loginId,
                    "businessUnit": this.userData.businessUnit
                };
                this.gtEscalationFormViewService.validateAssignToData( params )
                    .subscribe( data =>{
                        if ( data.message ) {
                            if ( data.message.includes( "INVALID" ) ) {
                                let warningMessage = this.vari[0].ENTER_VALID_LOGINID;
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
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
        this.prepareDateFieldsForServer();
        let params: SaveGtEscalationDataRequestDTO = {
            "gtype":                 this.userData.gtData.gtype,
            "stockRoom":             this.userData.gtData.stockRoom,
            "toolNum":               this.record.toolNum ? this.record.toolNum : null,
            "businessUnit":          this.userData.businessUnit,
            "escCalibLoginid":       this.record.escCalibLoginid,
            "escCalibDate":          this.record.escCalibDate ? dateToFrmtDate( this.record.escCalibDate) : null,
            "escTransLoginid":       this.record.escTransLoginid,
            "escTransDate":          this.record.escTransDate ? dateToFrmtDate( this.record.escTransDate) : null,
            "gtPreventMaintenances": this.gtPreventiveMaintenanceGridData,
            "escalationModified":    this.domain.isRecordEdited(),
        };
        this.gtEscalationFormViewService.saveGtEscalationData(params)
            .subscribe(data => {
                // TODO: Fix hlog usage - $log.info('saveUpdateGtEscalation: ', data);
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].GT_ESCALATION);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.codeMaintenanceFormViewComponent.updateRecordInGrid(this.record, this.filterBy.bind(this));
                    this.codeMaintenanceFormViewComponent.changeRecordTo(this.record);
                    this.domain.clearFlags();
                }
            });
    }

    prepareDateFieldsForServer() {
        this.gtPreventiveMaintenanceGridData.forEach(item => {
            item.escPmDate = dateToFrmtDate(item.escPmDate);
        });
    }
    
    filterBy(record: GtMasterResponseDTO, item: GtMasterResponseDTO) {
        return item.toolNum == record.toolNum;
    }

    cleanup(eventType: string, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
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

    recordChanged(record: GtMasterResponseDTO) {
        this.record = record;
        if (!this.domain.isNewRecord() && this.domain.originalGridData && this.domain.originalGridData.length > 0) {
            this.loadGtPreventiveMaintenanceGridData();
        }
        this.readOnly = this.domain.isViewOnly() || (objectIsEmpty(record) && !this.domain.isNewRecord());
    }

    openLoginIdFindForm(openFrom: string, index?: number) {
        this.findFormOpenFrom = openFrom;
        this.gridIndex = index;
        this.loginIdFindFormComponent.showFindForm();
    }
     
    findFormOkClicked(rows: LoginIdFindFormEvent) {
        if (this.findFormOpenFrom == "CalibId") {
            this.record.escCalibLoginid = rows[0].loginId;
            this.codeMaintenanceFormViewComponent.valueChanged();
        } else if (this.findFormOpenFrom == "Trans") {
            this.record.escTransLoginid = rows[0].loginId;
            this.codeMaintenanceFormViewComponent.valueChanged();
        } else if (this.findFormOpenFrom == "PM") {
            let index = this.gridIndex;
            let datagrid = this.dataGrid.getGridInstance();
            let preventiveMaintenanceRow = datagrid.getVisibleRows()[index];
            if (rows && rows[0].loginId) {
                preventiveMaintenanceRow.data.escPmLoginid = rows[0].loginId;
                this.currentSelectedRecord.escPmLoginid = rows[0].loginId;
                this.codeMaintenanceFormViewComponent.valueChanged();
                this.dataGrid.getGridInstance().selectRows( [this.currentSelectedRecord], false );
            }
        }
    }

    onLoginIdValueChanged(e: ValueChangedEvent) {
		this.currentSelectedRecord.escPmLoginid = e.value.toLowerCase();
        this.validateEscalationId(this.currentSelectedRecord.escPmLoginid, true)
            .then((isResolved: boolean) => {
                if (isResolved) {
                    this.codeMaintenanceFormViewComponent.valueChanged();
                } else {
                    this.currentSelectedRecord.escPmLoginid = e.previousValue;
                }
            });
	}

    drilldownEscalationLoginId (loginId: string) {
        this.infoDrilldown.viewInfoDrilldown( loginId, this.vari[0].LAST_ESC_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }
}
