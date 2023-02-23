// LINT_TAG C05B9298DCF26227ABA029C4D95BFAB12CED05DBEDF932EC742B785419397AD4
'use strict';
import $log from 'hlog';
// import RiMaintenanceController from '../riMaintenance.controller';
import GridController from '../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig,
    gridSaveEditData
} from '../../grid/grid.controller';

import {
    openPartCriticalityFindForm
} from '../../common/partCriticalityFindForm/partCriticalityFindForm.controller';
import {
    openProjectFindForm
} from '../../common/projectFindForm/projectFindForm.controller';
import {
    openContractFindForm
} from '../../common/contractFindForm/contractFindForm.controller';
import {
    openFactoryFindForm
} from '../../common/factoryFindForm/factoryFindForm.controller';
import {
    openProgramFindForm
} from '../../common/programFindForm/programFindForm.controller';
import {
    openWarehouseFindForm
} from '../../common/warehouseFindForm/warehouseFindForm.controller';
import {
    openLocationFindForm
} from '../../common/locationFindForm/locationFindForm.controller';
import {
    showInfoDrilldown
} from '../../common/infoDrilldownForm/infoDrilldownForm.controller';

import lodash from 'lodash';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';

import { TipGridColumn, TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import messageDialogBoxAngularService from '../../messageDialogBox/messageDialogBox.service';
import { StateInfoService } from 'src/sm_client/app/common/stateInfoService/stateInfoService.service';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { QueryBuilderConfig, QueryBuilderField, QueryBuilderQueryType, QueryParamsType, QuerySourceType } from '../../tipBasicComponents/query-builder/query-builder.types';
import { TipGridDataSource } from '../../tipBasicComponents/grid/gridDataSource.util';
import { RiMaintenanceDomain } from '../riMaintenance.domain';
import { RiMaintenanceDateDetailService } from './riMaintenanceDateDetail.service';
import { ReceivingMaintenanceService } from '../riMaintenance.service';
import { RiMaintenanceCommonController } from '../riMaintenanceCommon.controller';
import { triStateCheckBoxToggled } from 'src/sm_client/app/utils/dxUtils/dxCheckboxUtils';
import { UIRouter } from '@uirouter/core';
import { ReceivingInspectionRecordDTO } from 'src/sm_client/app/common/dataservice/dto/receivingInspectionRecordDTO.model';
import { RiParametersDomain } from '../../riAdministration/riParameters/riParameters.domain';
import DataSource from 'devextreme/data/data_source';
import { TipQaUiElement } from '../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { uiLayoutUtils } from 'src/sm_client/app/utils/uiLayoutUtils';
import { dateToFrmtDateDetailed} from 'src/sm_client/app/utils/dateUtils';
import { TipUiSortableOptions } from '../../tipBasicComponents/tip-ui-sortable/tip-ui-sortable.component';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { MessageDialogBoxAngularService } from '../../messageDialogBoxAngular/messageDialogBoxAngular.service';

@Component({
    templateUrl: './riMaintenanceDateDetail.html',
    selector: 'ri-maintenance-date-detail'
})
export class RiMaintenanceDateDetail extends RiMaintenanceCommonController implements OnInit, OnDestroy, AfterViewInit {
    angularDataService: AngularDataService;
    messageDialogBoxAngularService: MessageDialogBoxAngularService;
    stateInfoService: StateInfoService;
    uiRouter: UIRouter;
    @ViewChild(GridComponent) dataGrid: GridComponent;
    riMaintenanceDateDetailGridHelper: GridHelper;
    riMaintenanceDateDetailListGridContainer: string;
    riMaintenanceDateDetailListGenericName: string;
    riMaintenanceDateDetailListGridConfig: TipGridConfig<any>;
    riMaintenanceDateDetailListData: any[] = [];
    currentDateDetailGridResults: any[] = [];
    currentSelectedDateDetail: any = {};
    currentDateDetailIndex: number;
    editedDateDetail: any;
    isRecordCreating: boolean;
    commentsSaved: boolean;
    origDateDetail: any;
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

    constructor(public domain: RiMaintenanceDomain, receivingMaintenanceService: ReceivingMaintenanceService, 
        public riMaintenanceDateDetailService: RiMaintenanceDateDetailService, public riParametersDomain: RiParametersDomain, public tipSharedService: TipSharedService) {
		super('riMaintenanceDateDetail', receivingMaintenanceService, domain, tipSharedService);

        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxAngularService = tipSharedService.messageDialogBoxAngularService;
        this.uiRouter = tipSharedService.uiRouter;
        this.stateInfoService = tipSharedService.stateInfoService;
    }

    ngOnInit(): void {
        this.riMaintenanceDateDetailListGridContainer = this.enums.RI_MAINTENANCE_DATE_DETAIL_LIST_GRID_CONTAINER;
        this.riMaintenanceDateDetailListGenericName = this.enums.RI_MAINTENANCE_DATE_DETAIL_LIST_GENERIC_NAME;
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
        if (this.uiRouter.globals.current.name.includes('uiconfiguration')) {
            this.isFromRiUIConfig = true;
            this.domain.clear();
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
        }
        this.editAccessBasedOnModuleSetup = this.domain.allowViewEditInspections || (!this.objectIsEmpty(this.domain.currentSelectedRI)  && this.domain.currentSelectedRI.startedBy == this.userData.loginId);
        let self = this;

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
            this.vari = this.dataService.returnLanguage();
            this.activate();
        });

        let displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("RIDateDetailParentId", displayAdminPane);

        if (this.uiRouter.globals.params.focusId) {
            setTimeout(() => {
                $(`#${this.uiRouter.globals.params.focusId}`).focus();
            }, 500);
        }
        
    }

    ngAfterViewInit(): void {
        this.riMaintenanceDateDetailGridHelper = new GridHelper(this.tipSharedService.dataService, 
            this.riMaintenanceDateDetailListGridContainer, this.riMaintenanceDateDetailListGenericName, this.dataGrid.getGridInstance());
        this.activate();
        this.createMapSource();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    createMapSource () {
        this.mapSource = new DataSource({
            "store":    this.riMaintenanceDateDetailListData.slice(),
            "paginate": false
        });
    }

    activate() {
        this.riMaintenanceDateDetailListGridConfig = this.listGetDeliveryDateDetailGridConfig(this);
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
        this.riMaintenanceDateDetailListData = this.domain.modifiedRiIdentRec.deliveryDateDetail;
        for (let dateDetail of this.riMaintenanceDateDetailListData) {
            if (Object.prototype.toString.call(dateDetail.scheduleDate) !== "[object Date]") {
                dateDetail.scheduleDate = new Date(dateDetail.scheduleDate);
            }
            if (Object.prototype.toString.call(dateDetail.dateOrgPromised) !== "[object Date]") {
                dateDetail.dateOrgPromised = new Date(dateDetail.dateOrgPromised);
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
                // TODO: Mahbub - Find usage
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
                    $log.info("Loading custom layout from server");
                    this.processUILayoutString(uiLayoutObj);
                }
            } else {
                if (result && result.message) {
                    $log.warn("Error from server on uiLoad: ", result.message);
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
        let RIDrawerView = uiLayoutUtils.getViewWithoutDataSources(this.RIDrawerView);
        let criticalView = uiLayoutUtils.getViewWithoutDataSources(this.criticalView);

        let uiLayout = {
            "RIDrawerView": RIDrawerView,
            "criticalView": criticalView,
        };
        let uiLayoutString = JSON.stringify(uiLayout);
        self.riParametersDomain.datedetailUILayout = uiLayoutString;
        self.riParametersDomain.datedetailUILayoutChanged = true;
    }

    listGetDeliveryDateDetailGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig(this.riMaintenanceDateDetailListGridContainer);
        gridConfig.columns = this.getListGridColumns(self.vari[0]);
        // gridConfig['selection'] = { mode: "multiple" };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.editing = {
            "mode": 'cell',
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 300;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(this.riMaintenanceDateDetailListGridContainer);

            if (this.riMaintenanceDateDetailListData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = this.currentSelectedDateDetail;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes([0]);
                    let dateDetail = e.component.getSelectedRowsData()[0];
                    if (dateDetail) {
                        this.currentSelectedDateDetail = lodash.cloneDeep(dateDetail);
                    }
                } else if (lastSelectedRow) {
                    e.component.selectRowsByIndexes([this.currentDateDetailIndex]);
                }

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.currentDateDetailGridResults = (this.mapSource.store() as any)._array;

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .then((items) => {
                            $log.info('My filtered datasource', items);
                            this.currentDateDetailGridResults = items;
                            if (!this.firstLoad) {
                                if (this.currentDateDetailGridResults && !this.editedDateDetail) {
                                    if (this.currentSelectedDateDetail) {
                                        this.currentDateDetailIndex =  this.currentDateDetailGridResults.findIndex(rec => rec.srReceiverId === this.currentSelectedDateDetail.srReceiverId);
                                    } else {
                                        this.currentDateDetailIndex = 0;
                                    }
                                    this.currentDateDetailIndex = (this.currentDateDetailIndex === -1) ? 0 : this.currentDateDetailIndex;
                                    e.component.selectRowsByIndexes([this.currentDateDetailIndex]);
                                }
                            } else {
                                this.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if ((this.editedDateDetail && e.key != this.editedDateDetail) || e.key.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
            } else if (!this.editedDateDetail) {
                let index = this.currentDateDetailGridResults.indexOf(e.data);
                if (index != -1) {
                    this.currentDateDetailIndex = index;
                    this.setDateDetail(this.currentDateDetailGridResults[index]);
                }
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
            $log.info( 'onEditorPreparing', e );
            if (e.parentType === "dataRow" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    $log.info( 'onValueChanged', args );
                    e.row.data[e.dataField] = args.value;
                    if (e.row.data.lotQty < 0) {
                        e.row.data.lotQty = 0;
                    }
                    self.setEditedRowData(e.row.data);
                };
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.riMaintenanceDateDetailListGridContainer, this.riMaintenanceDateDetailListGenericName );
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
                "caption":      lang.LOT_QUANTITY,
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'scheduleDate',
                "dataType":     'date',
                "caption":      lang.DATE_SCHEDULED
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'dateOrgPromised',
                "dataType":     'date',
                "caption":      lang.DATE_ORIGINALLY_PROMISED
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'hostOrderNumber',
                "caption":      lang.HOST_ORDER_NUMBER
            },
            {
                "allowEditing": true,
                "alignment":    'center',
                "dataField":    'shipmentNum',
                "caption":      lang.SHIPMENT_NUMBER
            },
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
        this.currentSelectedDateDetail = lodash.cloneDeep(record);
        if (record) {
            this.changeSelectedRow();
        }
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.riMaintenanceDateDetailListGridContainer);
        dataGrid.selectRows(this.currentSelectedDateDetail, false);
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
            this.createMapSource();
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
            this.messageDialogBoxAngularService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "srReceiverRecord": this.currentSelectedDateDetail,
                        "isNew":            false,
                        "businessUnit":     this.userData.businessUnit
                    };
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
        gridSaveEditData(this.riMaintenanceDateDetailListGridContainer).then(() => {
            if (this.canSaveDateDetail()) {
                if (this.domain.riSetup.forceRiMaintCmnts == "T" && (!this.commentsSaved || !this.domain.modifiedRiIdentRec.riRecord.riComment )) {
                    showModal(this.commentsModal.nativeElement);
                    return;
                }
                let rowIndex = this.riMaintenanceDateDetailListData.indexOf(this.editedDateDetail);
                let params = {
                    "srReceiverRecord": lodash.cloneDeep(this.editedDateDetail),
                    "isNew":            !this.editedDateDetail.srReceiverPk,
                    "businessUnit":     this.userData.businessUnit
                };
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
                            // if(params.isNew){
                            this.riMaintenanceDateDetailListData[rowIndex] = data.srReceiverRecord;
                            // }
                            // else{
                            //     for (let i = 0; i < this.riMaintenanceDateDetailListData.length; i++) {
                            //         if (this.riMaintenanceDateDetailListData[i].srReceiverId == data.srReceiverRecord.srReceiverId) {
                            //             this.riMaintenanceDateDetailListData.splice(i, 1, data.srReceiverRecord);
                            //         }
                            //     }
                            // }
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
                    this.messageDialogBoxAngularService.show(this.vari[0][data.message] ? this.vari[0][data.message] : data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.riCommentOld = this.domain.modifiedRiIdentRec.riRecord.riComment;
                    this.domain.modifiedRiIdentRec.riRecord.auditCommentsMtsn = data.auditCommentsMtsn;
                    this.domain.riIdentRec.riRecord.auditCommentsMtsn =  data.auditCommentsMtsn;
                    this.commentsSaved = true;
                    if (eventName == 'save') {
                        // TODO: Mahbub - Use ElementRef - available in traceable code. validate usage
                        // angular.element('#saveCommentsModel').modal('hide');
                        // hideModal(this.saveCommentsModal.nativeElement);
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
            this.warningMessage = this.vari[0].LOT_QUANTITY_SUM_WARNING;
            this.messageDialogBoxAngularService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
        this.messageDialogBoxAngularService.show(this.vari[0][message] ? this.vari[0][message] : message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            if (message == 'PLEASE_ENTER_A_DATE_SCHEDULED_BEFORE_CONTINUING') {
                this.editCellInCurrentRow('scheduleDate');
            } else if (message == 'PLEASE_ENTER_A_DATE_ORIGINALLY_PROMISED_BEFORE_CONTINUING') {
                this.editCellInCurrentRow('dateOrgPromised');
            }
        });
    }

    editCellInCurrentRow(dataField) {
        if (this.editedDateDetail) {
            let datagrid = getGridInstance(this.riMaintenanceDateDetailListGridContainer);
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
                    this.riMaintenanceDateDetailListData.splice(index, 1, this.currentSelectedDateDetail);
                }
                this.getUsedLotQty();
                this.currentDateDetailIndex = index;
            }
            setTimeout(() => {
                this.createMapSource();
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
                "isRequired":              true,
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
            },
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

    }
