'use strict';
import * as lodash from 'lodash';
import { Router } from '@angular/router';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { StateInfoService } from 'src/sm_client/app/common/stateInfoService/stateInfoService.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { RiMaintenanceDomain } from '../riMaintenance.domain';
import { RiMaintenanceDateDetailService } from './riMaintenanceDateDetail.service';
import { ReceivingMaintenanceService } from '../riMaintenance.service';
import { RiMaintenanceCommonController } from '../riMaintenanceCommon.controller';
import { RiParametersDomain } from '../../riAdministration/riParameters/riParameters.domain';
import DataSource from 'devextreme/data/data_source';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { TipQaUiModule } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.module';
import { TipUiSortableModule } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.module';
import { TipAdminUiDrawerModule } from 'src/sm_client/app/components/tipBasicComponents/tip-admin-ui-drawer/tip-admin-ui-drawer.module';
import { TipValidationTypeInfoModule } from 'src/sm_client/app/components/tipBasicComponents/tip-validation-type-info/tip-validation-type-info.module';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { dateToFrmtDateDetailed} from 'src/sm_client/app/utils/dateUtils';
import { TipUiSortableOptions } from 'src/sm_client/app/components/tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { SrReceiver } from 'src/sm_client/app/common/dataservice/domain/srReceiver.model';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

@Component({
    selector: 'ri-maintenance-date-detail',
    templateUrl: './riMaintenanceDateDetail.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        TipQaUiModule,
        TipUiSortableModule,
        TipAdminUiDrawerModule,
        TipValidationTypeInfoModule
    ]
})
export class RiMaintenanceDateDetail extends RiMaintenanceCommonController implements OnInit, OnDestroy, AfterViewInit {
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    stateInfoService: StateInfoService;
    navigationService: NavigationService;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    riMaintenanceDateDetailGridHelper: GridHelper;
    riMaintenanceDateDetailListGridContainer: string;
    riMaintenanceDateDetailListGenericName: string;
    riMaintenanceDateDetailListGridConfig: TipGridConfig<SrReceiver>;
    riMaintenanceDateDetailListData:  SrReceiver[] = [];
    currentDateDetailGridResults:  SrReceiver[] = [];
    currentSelectedDateDetail:  SrReceiver = {};
    currentDateDetailIndex: number;
    editedDateDetail: SrReceiver;
    isRecordCreating: boolean;
    commentsSaved: boolean;
    origDateDetail: SrReceiver;
    usedLotQty: number;
    isFromRiUIConfig: boolean;
    editAccessBasedOnModuleSetup: boolean;
    mapSource: DataSource;
    RIDrawerView: TipQaUiElement[] = [];
    criticalView: TipQaUiElement[] = [];
    lotQty: number;
    lookUpUIElementById: Map<string|number, TipQaUiElement>;
    firstLoad: boolean;
    sortableOptionsRIDrawer: TipUiSortableOptions;
    sortableOptionsRevisionView: TipUiSortableOptions;
    receiving: boolean;
    updating: boolean;
    @ViewChild('deleteCommentsModal') deleteCommentsModal: ElementRef;
    @ViewChild('commentsModal') commentsModal: ElementRef;
    riMaintenanceDateDetailDataSource:TipGridDataSource<SrReceiver>;
    gridSettings:any;

    constructor(public domain: RiMaintenanceDomain, receivingMaintenanceService: ReceivingMaintenanceService, 
        public riMaintenanceDateDetailService: RiMaintenanceDateDetailService, public riParametersDomain: RiParametersDomain, public tipSharedService: TipSharedService, router: Router) {
		super('riMaintenanceDateDetail', receivingMaintenanceService, domain, tipSharedService, router);

        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        // Removed UI-Router reference - replaced with NavigationService
        this.navigationService = tipSharedService.navigationService;
        this.stateInfoService = tipSharedService.stateInfoService;
    }

    ngOnInit(): void {
        this.riMaintenanceDateDetailListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_MAINTENANCE_DATE_DETAIL_LIST_GRID_CONTAINER;
        this.riMaintenanceDateDetailListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.RI_MAINTENANCE_DATE_DETAIL_LIST_GENERIC_NAME;
        this.riMaintenanceDateDetailListGridConfig = {};
        this.riMaintenanceDateDetailListData = [];
        this.currentDateDetailGridResults = [];
        this.currentSelectedDateDetail = null;
        this.currentDateDetailIndex = 0;
        this.editedDateDetail = null;
        this.isRecordCreating = false;
        this.domain.subrecordIsEdited = false;
        this.commentsSaved = false;
        this.origDateDetail = null;
        this.usedLotQty = null;
        this.isFromRiUIConfig = false;
        if (this.navigationService.getCurrentState().name.includes('uiconfiguration')) {
            this.isFromRiUIConfig = true;
            this.domain.clear();
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
        }
        this.editAccessBasedOnModuleSetup = this.domain.allowViewEditInspections || (!this.objectIsEmpty(this.domain.currentSelectedRI)  && this.domain.currentSelectedRI.startedBy == this.userData.loginId);

        this.subscribeToEventQueueService(this.domain, 'RI_MAINTENANCE_RECORD_CHANGED', () => {
            this.initializeRiDateDetailFields();
        });
        this.subscribeToEventQueueService(this.domain, 'RI_MAINTENANCE_INITIALIZE_LAYOUT', () => {
            this.initializeUILayout();
        });
        this.subscribeToEventQueueService(this.domain, 'CANCEL_RI_MAINTENANCE_CHANGES', () => {
            this.initializeUILayout();
            this.loadRiComment();
        });
        this.subscribeToEventQueueService(this.domain, 'RI_SETUP_LOADED', () => {
            this.initializeUILayout();
        });
        this.subscribeToEventQueueService(this.domain, 'CANCEL_RI_PARAMETERS_CHANGES', () => {
            this.initializeUILayout();
            this.domain.clear();
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
        });
        this.subscribeToEventQueueService(this.domain, 'CREATE_RI_PARAMETER_REVISION', () => {
            this.initializeUILayout();
        });
        this.subscribeToEventQueueService(this.domain, 'SAVE_RI_MAINTENANCE_CHANGES', () => {
            this.initializeUILayout();
        });
        this.subscribeToEventQueueService(this.domain, 'LANGUAGE_READY', () => {
            this.activate();
        });

        let displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("RIDateDetailParentId", displayAdminPane);

        let currentParams = this.navigationService.getCurrentParams();
        if (currentParams.focusId) {
            setTimeout(() => {
                $(`#${currentParams.focusId}`).focus();
            }, 500);
        }
        
    }

    ngAfterViewInit(): void {
        this.riMaintenanceDateDetailGridHelper = new GridHelper(this.tipSharedService.angularDataService, 
            this.riMaintenanceDateDetailListGridContainer, this.riMaintenanceDateDetailListGenericName, this.dataGrid.getGridInstance());

        this.riMaintenanceDateDetailDataSource = new TipGridDataSource(
            this.getOriginalDateDetailGridData.bind(this),
            this.getCurrentGridDateDetailResults.bind(this),
            this.getCurrentDateDetailSelectedRecord.bind(this),
            this.getCurrentDateDetailRecordIndex.bind(this),
            this.setCurrentDateDetailGridResults.bind(this),
            this.setCurrentDateDetailSelectedRecord.bind(this),
            this.setCurrentDateDetailRecordIndex.bind(this)
        );
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    createMapSource () {
        this.riMaintenanceDateDetailDataSource.refreshMapSource();
    }

    activate() {
        this.riMaintenanceDateDetailListGridConfig = this.listGetDeliveryDateDetailGridConfig();
        if (!this.objectIsEmpty(this.domain.riIdentRec && this.domain.riIdentRec.riRecord)) {
            this.initializeRiDateDetailFields();
        } else {
            this.initializeUILayout();
        }
    }

    initializeRiDateDetailFields() {
        this.riMaintenanceDateDetailListData = [];
        this.currentDateDetailGridResults = [];
        this.currentSelectedDateDetail = null;
        this.currentDateDetailIndex = 0;
        this.editedDateDetail = null;
        this.isRecordCreating = false;
        this.domain.subrecordIsEdited = false;
        this.origDateDetail = null;
        this.domain.isFieldsReadOnly = this.domain.isScreenReadOnly || (this.objectIsEmpty(this.domain.riIdentRec) && this.objectIsEmpty(this.domain.riIdentRec.riRecord)) || this.domain.isRecordInactive();
        if (!this.domain.modifiedRiIdentRec.deliveryDateDetail) {
            this.domain.modifiedRiIdentRec.deliveryDateDetail = [];
        }
        this.clearGridSelection();
        this.riMaintenanceDateDetailListData = this.domain.modifiedRiIdentRec.deliveryDateDetail;
        this.currentDateDetailGridResults = lodash.cloneDeep(this.riMaintenanceDateDetailListData);
        this.createMapSource();
        for (let dateDetail of this.riMaintenanceDateDetailListData) {
            if (Object.prototype.toString.call(dateDetail.scheduleDate) !== "[object Date]") {
                dateDetail.scheduleDate = dateDetail.scheduleDate;
            }
            if (Object.prototype.toString.call(dateDetail.dateOrgPromised) !== "[object Date]") {
                dateDetail.dateOrgPromised = dateDetail.dateOrgPromised;
            }
        }
        this.getUsedLotQty();
        this.initializeUILayout();
    }

    initializeUILayout() {
        this.loadRiMaintenanceDateDetailUILayout().then(()=>{
            this.initUISortingOptions();
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.RIDrawerView);
            uiLayoutUtils.setEmptyDataSourceIfNullAndDefaultValues(this.criticalView);
            let combinedArrayOfAllSection = [ this.RIDrawerView,  this.criticalView ];
            this.lookUpUIElementById = uiLayoutUtils.createAndLoadLookUpMap(combinedArrayOfAllSection);
            if (this.isFromRiUIConfig) {
                // This path is unreachable as no date detail tab exists under ui config.
                // this.uiConfigSetup(); //Only for Ri Setup
            } else {
                this.enableDisableFields();
            }
        });
    }

    enableDisableFields() {
    }

    loadRiMaintenanceDateDetailUILayout() {
        let self = this;
        this.getDefaultUIConfig();
        if (self.isFromRiUIConfig && self.riParametersDomain.datedetailUILayoutChanged) {
            let uiLayoutObj = JSON.parse(self.riParametersDomain.datedetailUILayout);
            self.processUILayoutString(uiLayoutObj);
            return new Promise((resolve, reject) => {
                resolve([]);
            });
        }
        let params = {
            "loginId":      this.userData.loginId,
            "screenName":   this.name,
            "typeCode":     'RI',
            "typeRev":      this.isFromRiUIConfig ? this.riParametersDomain.currentRiSetupSn : this.domain.riSetup.risetupSn,
            "businessUnit": this.userData.businessUnit
        };
        return super.loadUILayout(params).then(result => {
            if (result && lodash.isString(result.layoutObject)) {
                let uiLayoutObj = JSON.parse(result.layoutObject);
                this.domain.uiLayout = result;
                if (uiLayoutObj) {
                    // TODO: Fix hlog usage - $log.info("Loading custom layout from server");
                    this.processUILayoutString(uiLayoutObj);
                }
            } else {
                if (result && result.message) {
                    // TODO: Fix hlog usage - $log.warn("Error from server on uiLoad: ", result.message);
                }
            }
        });
    }

    processUILayoutString(uiLayoutObj) {
        let allSavedElements = uiLayoutUtils.createAndLoadLookUpMap([ uiLayoutObj.RIDrawerView, uiLayoutObj.criticalView, uiLayoutObj.criticalView ]);
        let allDefaultElements = uiLayoutUtils.createAndLoadLookUpMap([ this.RIDrawerView, this.criticalView, this.criticalView ]);
        if (uiLayoutObj.RIDrawerView) {
            this.RIDrawerView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.RIDrawerView, this.RIDrawerView, allSavedElements, allDefaultElements);
        }
        if (uiLayoutObj.criticalView) {
            this.criticalView = uiLayoutUtils.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
        }
    }

    initUISortingOptions() {
        let self = this;
        this.sortableOptionsRIDrawer = {
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.RIDrawerView.map(function (i) {
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    self.updateRIDateDetail(self);
                }
                this.updating = false;
            }
        };
        this.sortableOptionsRevisionView = {
            "receive":     () => {
                this.receiving = true;
            },
            "update": () => {
                if (this.receiving) {
                    this.criticalView.map(function (i) {
                        if (i.validationType == 'D') {
                            i.validationType = 'O';
                        }
                        return i.id;
                    });
                    this.receiving = false;
                }
                this.updating = true;
            },
            "stop": () => {
                if (this.updating) {
                    self.updateRIDateDetail(self);
                }
                this.updating = false;
            }
        };
        if (this.userData.isWebAdmin == false || !this.isFromRiUIConfig || !this.riParametersDomain.recordIsEdited) {
            this.sortableOptionsRIDrawer = {
                "disabled": true,
            };
            this.sortableOptionsRevisionView = {
                "disabled": true,
            };
        }
    }

    updateRIDateDetail(self) {
        console.log('updateRiIdentifciation');
        let RIDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.RIDrawerView, true);
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView, true);

        let uiLayout = {
            "RIDrawerView": RIDrawerView,
            "criticalView": criticalView,
        };
        let uiLayoutString = JSON.stringify(uiLayout);
        self.riParametersDomain.datedetailUILayout = uiLayoutString;
        self.riParametersDomain.datedetailUILayoutChanged = true;
    }

    listGetDeliveryDateDetailGridConfig() {
        //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig(this.riMaintenanceDateDetailListGridContainer);
        gridConfig.columns = this.getListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.editing = {
            "mode": 'cell',
        };
        gridConfig.editing.allowUpdating = true;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 300;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            // TODO: Fix hlog usage - $log.info('onContentReady');
            superOnContentReady(e);

            if (this.riMaintenanceDateDetailListData.length > 0) {
                this.riMaintenanceDateDetailDataSource.initializeSelectionOnContentReady(e.component, {
                    forceSelection: true,
                    changeRecordSelection: this.changeSelectedRow.bind(this)
                });
                this.riMaintenanceDateDetailDataSource.applyFilterAndSortingChanges(e.component, {
                    changeRecordSelection: this.changeSelectedRow.bind(this)
                });
            }
            e.component.endUpdate();
            this.riMaintenanceDateDetailDataSource.storeState(e.component, this.setGridSetting.bind(this))
        };
        gridConfig.onEditingStart = (e) => {
            // TODO: Fix hlog usage - $log.info('onEditingStart', e);
            if ((this.editedDateDetail && e.key != this.editedDateDetail) || e.key.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            } else if (!this.editedDateDetail) {
                let index = e.component.getRowIndexByKey(e.key);
                this.origDateDetail = lodash.cloneDeep(e.key);
                this.currentDateDetailIndex = index;
                this.setDateDetail(this.currentDateDetailGridResults[index]);
            }
            e.component.selectRowsByIndexes([this.currentDateDetailIndex]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && !this.editedDateDetail) {
                this.setDateDetail(e.data);
                this.currentDateDetailIndex = e.rowIndex;
            }
        };

        gridConfig.onEditorPreparing = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );
            if (e.parentType === "dataRow" ) {
                e.editorOptions.onValueChanged = ( args ) => {
                    // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );

                    e.row.data[e.dataField] = args.value;
                    if (e.row.data.lotQty < 0) {
                        e.row.data.lotQty = 0;
                    }
                    this.setEditedRowData(e.row.data);
                    e.component.selectRows(e.row.data, false);
                };
            }
        };
        gridConfig.stateStoring = this.riMaintenanceDateDetailGridHelper.initGridStateStoring(this.getGridSetting());
        gridConfig.toolbar = this.riMaintenanceDateDetailGridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "allowEditing": this.domain.riPwAdmin ? (this.domain.riPwAdmin.editQtysOnMaint != 'T' ? false : true) : false,
                "alignment":    'center',
                "dataField":    'lotQty',
                "dataType":     'number',
                "caption":      lang["LOT_QUANTITY"],
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'scheduleDate',
                "dataType":     'date',
                "caption":      lang["DATE_SCHEDULED"]
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'dateOrgPromised',
                "dataType":     'date',
                "caption":      lang["DATE_ORIGINALLY_PROMISED"]
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'hostOrderNumber',
                "caption":      lang["HOST_ORDER_NUMBER"],
                "editorOptions": { "maxLength": 50 }
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'shipmentNum',
                "caption":      lang["SHIPMENT_NUMBER"]
            }
    ];
        return columns;
    }

    allowFirstDateDetail() {
        return this.currentDateDetailIndex != 0 && this.currentDateDetailGridResults.length;
    }

    allowPrevDateDetail() {
        return this.currentDateDetailIndex != 0 && this.currentDateDetailGridResults.length;
    }

    allowNextDateDetail() {
        return this.currentDateDetailIndex != this.currentDateDetailGridResults.length - 1 && this.currentDateDetailGridResults.length;
    }

    allowLastDateDetail() {
        return this.currentDateDetailIndex != this.currentDateDetailGridResults.length - 1 && this.currentDateDetailGridResults.length;
    }

    prevDateDetail() {
        if (this.currentDateDetailGridResults && this.currentDateDetailGridResults.length > 1 && this.currentDateDetailIndex > 0) {
            this.currentDateDetailIndex--;
            this.setDateDetail(this.currentDateDetailGridResults[this.currentDateDetailIndex]);
        }
    }

    nextDateDetail() {
        if (this.currentDateDetailGridResults && this.currentDateDetailGridResults.length > 1 && this.currentDateDetailIndex < this.currentDateDetailGridResults.length - 1) {
            this.currentDateDetailIndex++;
            this.setDateDetail(this.currentDateDetailGridResults[this.currentDateDetailIndex]);
        }
    }

    firstDateDetail() {
        if (this.currentDateDetailGridResults && this.currentDateDetailGridResults.length > 1) {
            this.currentDateDetailIndex = 0;
            this.setDateDetail(this.currentDateDetailGridResults[this.currentDateDetailIndex]);
        }
    }

    lastDateDetail() {
        if (this.currentDateDetailGridResults && this.currentDateDetailGridResults.length > 1) {
            this.currentDateDetailIndex = this.currentDateDetailGridResults.length - 1;
            this.setDateDetail(this.currentDateDetailGridResults[this.currentDateDetailIndex]);
        }
    }

    setDateDetail(record) {
        this.currentSelectedDateDetail = record;
        if (record) {
            this.changeSelectedRow();
        }
    }

    changeSelectedRow() {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRowsByIndexes([this.currentDateDetailIndex]);
    }

    canCreateDateDetail() {
        return !this.editedDateDetail && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.risn > 0;
    }

    createDateDetail() {
        if (this.canCreateDateDetail()) {
            this.getUsedLotQty();
            if (!this.usedLotQty) {
                this.lotQty = this.domain.modifiedRiIdentRec.riRecord.lotQty;
            } else {
                this.lotQty = this.domain.modifiedRiIdentRec.riRecord.lotQty - this.usedLotQty;
            }
            let dateDetail = {
                "businessUnit": this.domain.modifiedRiIdentRec.riRecord.businessUnit,
                "receiverNum":  this.domain.modifiedRiIdentRec.riRecord.receiverNum,
                "lotQty":       this.lotQty,
                "rstatus":      'A',
                "srReceiverPk": 0
            };
            this.riMaintenanceDateDetailListData.push(dateDetail);
            this.currentDateDetailGridResults.push(dateDetail);
            this.currentDateDetailIndex = this.currentDateDetailGridResults.length - 1;
            this.dataGrid.getGridInstance().refresh();
            this.setDateDetail(dateDetail);
            this.editedDateDetail = dateDetail;
            this.domain.subrecordIsEdited = true;
            this.isRecordCreating = true;
        }
    }

    canDeleteDateDetail() {
        return this.currentSelectedDateDetail && !this.editedDateDetail;
    }

    deleteDateDetail() {
        if (this.canDeleteDateDetail()) {
            if (this.domain.riSetup.forceRiMaintCmnts == "T" && (!this.commentsSaved || !this.domain.modifiedRiIdentRec.riRecord.riComment)) {
                showModal(this.deleteCommentsModal.nativeElement);
                return;
            }
            this.messageDialogBoxService.show(this.lang().DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params : any = {
                        "srReceiverRecord": this.currentSelectedDateDetail,
                        "isNew":            false,
                        "businessUnit":     this.userData.businessUnit
                    };
                    if (params.srReceiverRecord.scheduleDate != null && !(params.srReceiverRecord.scheduleDate instanceof Date)) {
                        params.srReceiverRecord.scheduleDate = new Date(params.srReceiverRecord.scheduleDate);
                    }
                    if (params.srReceiverRecord.dateOrgPromised != null && !(params.srReceiverRecord.dateOrgPromised instanceof Date)) {
                        params.srReceiverRecord.dateOrgPromised = new Date(params.srReceiverRecord.dateOrgPromised);
                    }
                    params.srReceiverRecord.scheduleDate = params.srReceiverRecord.scheduleDate ? dateToFrmtDateDetailed(params.srReceiverRecord.scheduleDate) : null;
                    params.srReceiverRecord.dateOrgPromised = params.srReceiverRecord.dateOrgPromised ? dateToFrmtDateDetailed(params.srReceiverRecord.dateOrgPromised) : null;
                    params.srReceiverRecord.rstatus = 'I';
                    this.riMaintenanceDateDetailService.updateSaveSrReceiver(params).subscribe(data => {
                        if (data.message) {
                            this.handleSaveError(data.message);
                        } else {
                            for (let i = 0; i < this.riMaintenanceDateDetailListData.length; i++) {
                                if (this.riMaintenanceDateDetailListData[i].srReceiverId == this.currentSelectedDateDetail.srReceiverId) {
                                    this.riMaintenanceDateDetailListData.splice(i, 1);
                                }
                            }
                            this.getUsedLotQty();
                            setTimeout(() => {
                                if (this.currentDateDetailIndex > 0) {
                                    this.currentDateDetailIndex--;
                                }
                                this.currentDateDetailGridResults = lodash.cloneDeep(this.riMaintenanceDateDetailListData);
                                this.commentsSaved = false;
                                this.createMapSource();
                                if (this.currentDateDetailGridResults[this.currentDateDetailIndex]) {
                                    this.setDateDetail(this.currentDateDetailGridResults[this.currentDateDetailIndex]);
                                } else {
                                    this.currentSelectedDateDetail = null;
                                }
                            }, 0);
                        }
                    });
                }
            });
        }
    }

    canSaveDateDetail() {
        return this.editedDateDetail;
    }

    saveDateDetailChanges() {
            this.dataGrid.getGridInstance().saveEditData().then(() =>{
            if (this.canSaveDateDetail()) {
                if (this.domain.riSetup.forceRiMaintCmnts == "T" && (!this.commentsSaved || !this.domain.modifiedRiIdentRec.riRecord.riComment )) {
                    showModal(this.commentsModal.nativeElement);
                    return;
                }
                let rowIndex = this.riMaintenanceDateDetailListData.indexOf(this.editedDateDetail);
                let params: any = {
                    "srReceiverRecord": lodash.cloneDeep(this.editedDateDetail),
                    "isNew":            !this.editedDateDetail.srReceiverPk,
                    "businessUnit":     this.userData.businessUnit
                };
                if (params.srReceiverRecord.scheduleDate != null && !(params.srReceiverRecord.scheduleDate instanceof Date)) {
                    params.srReceiverRecord.scheduleDate = new Date(params.srReceiverRecord.scheduleDate);
                }
                if (params.srReceiverRecord.dateOrgPromised != null && !(params.srReceiverRecord.dateOrgPromised instanceof Date)) {
                    params.srReceiverRecord.dateOrgPromised = new Date(params.srReceiverRecord.dateOrgPromised);
                }
                params.srReceiverRecord.scheduleDate = params.srReceiverRecord.scheduleDate ? dateToFrmtDateDetailed(params.srReceiverRecord.scheduleDate) : null;
                params.srReceiverRecord.dateOrgPromised = params.srReceiverRecord.dateOrgPromised ? dateToFrmtDateDetailed(params.srReceiverRecord.dateOrgPromised) : null;
                if (!this.validateLotQty()) {
                    this.riMaintenanceDateDetailService.updateSaveSrReceiver(params).subscribe(data => {
                        if (data.message) {
                            this.handleSaveError(data.message);
                        } else if (data.srReceiverRecord) {
                            if (Object.prototype.toString.call(data.srReceiverRecord.scheduleDate) !== "[object Date]") {
                                data.srReceiverRecord.scheduleDate = new Date(data.srReceiverRecord.scheduleDate).toString();
                            }
                            if (Object.prototype.toString.call(data.srReceiverRecord.dateOrgPromised) !== "[object Date]") {
                                data.srReceiverRecord.dateOrgPromised = new Date(data.srReceiverRecord.dateOrgPromised).toString();
                            }
                            this.riMaintenanceDateDetailListData[rowIndex] = data.srReceiverRecord;
                            this.currentDateDetailGridResults[rowIndex] = lodash.cloneDeep(this.riMaintenanceDateDetailListData[rowIndex]);
                            this.getUsedLotQty();
                            setTimeout(() => {
                                this.createMapSource();
                                this.setDateDetail(this.currentDateDetailGridResults[this.currentDateDetailIndex]);
                                this.editedDateDetail = null;
                                this.isRecordCreating = false;
                                this.commentsSaved = false;
                                this.domain.subrecordIsEdited = false;
                                this.origDateDetail = null;
                            }, 0);
                        }
                    });
                }
            }
        });
    }

    saveComments(eventName) {
        if (this.domain.modifiedRiIdentRec != null && this.domain.modifiedRiIdentRec.riRecord != null) {
            let params = {
                "risn":              this.domain.modifiedRiIdentRec.riRecord.risn,
                "auditCommentsText": this.domain.modifiedRiIdentRec.riRecord.riComment,
                "auditCommentsMtsn": this.domain.modifiedRiIdentRec.riRecord.auditCommentsMtsn,
                "businessUnit":      this.domain.modifiedRiIdentRec.riRecord.businessUnit,
            };
            this.riMaintenanceDateDetailService.saveRiComment(params).subscribe(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.lang()[data.message] ? this.lang()[data.message] : data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.riCommentOld = this.domain.modifiedRiIdentRec.riRecord.riComment;
                    this.domain.modifiedRiIdentRec.riRecord.auditCommentsMtsn = data.auditCommentsMtsn;
                    this.domain.riIdentRec.riRecord.auditCommentsMtsn =  data.auditCommentsMtsn;
                    this.commentsSaved = true;
                    if (eventName == 'save') {
                        hideModal(this.commentsModal.nativeElement);
                        this.saveDateDetailChanges();
                    } else if (eventName == 'delete') {
                        hideModal(this.deleteCommentsModal.nativeElement);
                        this.deleteDateDetail();
                    }
                }
            });
        }
    }

    validateLotQty() {
        this.getUsedLotQty();
        if (this.usedLotQty > this.domain.modifiedRiIdentRec.riRecord.lotQty) {
            this.warningMessage = this.lang().LOT_QUANTITY_SUM_WARNING;
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
    }

    getUsedLotQty() {
        let tempLotQty = null;
        for (let i = 0; i < this.riMaintenanceDateDetailListData.length; i++ ) {
            tempLotQty += this.riMaintenanceDateDetailListData[i].lotQty;
        }
        this.usedLotQty = tempLotQty;
        tempLotQty = null;
    }

    handleSaveError(message) {
        this.messageDialogBoxService.show(this.lang()[message] ? this.lang()[message] : message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            if (message == 'PLEASE_ENTER_A_DATE_SCHEDULED_BEFORE_CONTINUING') {
                this.editCellInCurrentRow('scheduleDate');
            } else if (message == 'PLEASE_ENTER_A_DATE_ORIGINALLY_PROMISED_BEFORE_CONTINUING') {
                this.editCellInCurrentRow('dateOrgPromised');
            }
        });
    }

    editCellInCurrentRow(dataField) {
        if (this.editedDateDetail) {
            let datagrid = this.dataGrid.getGridInstance();
            let rowIndex = datagrid.getRowIndexByKey(this.editedDateDetail);
            if (rowIndex != -1) {
                datagrid.editCell(rowIndex, dataField);
            }
        }
    }

    canCancelDateDetail() {
        return this.editedDateDetail;
    }

    cancelDateDetailChanges() {
        if (this.canCancelDateDetail()) {
            if (this.isRecordCreating) {
                let index = this.riMaintenanceDateDetailListData.findIndex(rec => rec.srReceiverPk === 0);
                if (index != -1) {
                    this.riMaintenanceDateDetailListData.splice(index, 1);
                }
                index = (index - 1 < 0) ? 0 : index - 1;
                this.currentDateDetailIndex = index;
            } else {
                let index = this.riMaintenanceDateDetailListData.findIndex(rec => rec.srReceiverId === this.editedDateDetail.srReceiverId);
                if (index != -1) {
                    this.riMaintenanceDateDetailListData.splice(index, 1, this.origDateDetail);
                }
                this.getUsedLotQty();
                this.currentDateDetailIndex = index;
            }
            setTimeout(() => {
                this.createMapSource();
                this.setDateDetail(this.currentDateDetailGridResults[this.currentDateDetailIndex]);
                this.editedDateDetail = null;
                this.isRecordCreating = false;
                this.domain.subrecordIsEdited = false;
                this.origDateDetail = null;
            }, 0);
        }
    }

    valueChanged() {
        this.domain.isDateDetailTabEdited = true;
        super.valueChanged();
    }

    getDefaultUIConfig() {
        this.RIDrawerView = [];
        this.criticalView = [
            {
                "id":                      "dateRec",
                "elementType":             "date",
                "displayLabelID":          "DATE_RECEIVED",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              true,
                "drawRedBorder":           true,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "bindValue":               "dateRec",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "helpdoc_key":             "DATE_RECEIVED"
            },
            {
                "id":                      "dateInsp",
                "elementType":             "date",
                "displayLabelID":          "DATE_INSPECTION_STARTED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "bindValue":               "dateInsp",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "helpdoc_key":             "DATE_STARTED"
            },
            {
                "id":                      "dueDate",
                "elementType":             "date",
                "displayLabelID":          "DATE_MRP_NEEDED",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly,
                "isRequired":              false,
                "drawRedBorder":           true,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "bindValue":               "dueDate",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "helpdoc_key":             "DATE_MRP_NEEDS"
            },
            {
                "id":                      "dateCompleted",
                "elementType":             "date",
                "displayLabelID":          "DATE_INSPECTION_COMPLETED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "bindValue":               "dateCompleted",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "helpdoc_key":             "DATE_COMPLETED"
            },
            {
                "id":                      "srcDateInserted",
                "elementType":             "date",
                "displayLabelID":          "DATE_SOURCE_INSERTED",
                "isVisible":               true,
                "isReadOnly":              true,
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "bindValue":               "srcDateInserted",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "helpdoc_key":             "DATE_INSERTED"
            },
            {
                "id":                      "dateSourceInspDue",
                "elementType":             "date",
                "displayLabelID":          "DATE_SOURCE_INSPECTION_DUE",
                "isVisible":               true,
                "isReadOnly":              this.domain.isFieldsReadOnly || (this.domain.modifiedRiIdentRec && this.domain.modifiedRiIdentRec.riRecord && this.domain.modifiedRiIdentRec.riRecord.inspOrigin !== 'S'),
                "isRequired":              false,
                "drawRedBorder":           false,
                "dataSource":              this.domain.modifiedRiIdentRec.riRecord,
                "bindValue":               "dateSourceInspDue",
                "ngChangeEvent":           this.valueChanged.bind(this),
                "isLockIconVisible":       false,
                "isRequiredIconVisible":   false,
                "isLookupIconVisible":     false,
                "isNullIconVisible":       false,
                "isValidationIconVisible": false,
                "isDrilldown":             true,
                "helpdoc_key":             "DATE_DUE"
            }
    ];
    }

    // Other modals

    // Change size based on Admin UI Pan open/close
    handleAdminUIPaneOpenClose(parentId, panShowHide) {
        $("#openCloseAdminPaneAnchor").click(function () {
            if (panShowHide) {
                panShowHide = false;
                $("#" + parentId).css("width", "100%");
            } else {
                panShowHide = true;
                $("#" + parentId).css("width", "100%").css("width", "-=240px");
            }
        });
    }

    setEditedRowData(data) {
        this.editedDateDetail = data;
        this.domain.subrecordIsEdited = true;
        this.getUsedLotQty();
    }

    getOriginalDateDetailGridData(){
        return this.riMaintenanceDateDetailListData;
    }
    getCurrentGridDateDetailResults(){
        return this.currentDateDetailGridResults;
    }
    getCurrentDateDetailSelectedRecord(){
        return this.currentSelectedDateDetail; 
    }
    getCurrentDateDetailRecordIndex(){
        return this.currentDateDetailIndex;
    }
    setCurrentDateDetailGridResults(data: SrReceiver[]){
        this.currentDateDetailGridResults= data;
    }
    setCurrentDateDetailSelectedRecord(data: SrReceiver){
        this.currentSelectedDateDetail= data;
    }
    setCurrentDateDetailRecordIndex(index: number){
        this.currentDateDetailIndex = index;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }
    clearGridSelection() {
        this.currentDateDetailIndex = -1;
        this.currentSelectedDateDetail = null;
        let dataGrid = this.dataGrid.getGridInstance();
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(keys);
        }
    }
}
