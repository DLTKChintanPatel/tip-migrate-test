// LINT_TAG A5081335FC3D5610C6492CF1D343B0CE7A475BE6D55C074B1D180AD685AAEA21
'use strict';
import $log from 'hlog';
import RiMaintenanceController from '../riMaintenance.controller';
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

import { openRISerialNumberModal } from '../../receivingInspection/receivingInspectionModals/RISerialNumber/RISerialNumber.controller';
import { openRITraceabilityModal } from '../../receivingInspection/receivingInspectionModals/RITraceability/RITraceability.controller';

import lodash from 'lodash';
class ReceivingInspectionDateDetailController extends RiMaintenanceController {
    constructor(riMaintenanceDateDetailService, dataService, $state, riMaintenanceDomain, $stateParams, $q, $scope, $location, $timeout, riMaintenanceService, messageDialogBoxService, riParametersDomain) {
        super("riMaintenanceDateDetail", riMaintenanceDateDetailService, dataService, $state, riMaintenanceDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.riMaintenanceDateDetailService = riMaintenanceDateDetailService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riMaintenanceService = riMaintenanceService;
        this.messageDialogBoxService = messageDialogBoxService;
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
        if (this.$state.current.name.includes('uiconfiguration')) {
            this.isFromRiUIConfig = true;
            this.domain.clear();
            this.riParametersDomain = riParametersDomain;
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
        }
        this.editAccessBasedOnModuleSetup = this.domain.allowViewEditInspections || (!this.objectIsEmpty(this.domain.currentSelectedRI)  && this.domain.currentSelectedRI.startedBy == this.userData.loginId);
        let self = this;

        $scope.$on('RI_MAINTENANCE_RECORD_CHANGED', (event, arg) => {
            this.initializeRiDateDetailFields();
        });
        $scope.$on('RI_MAINTENANCE_INITIALIZE_LAYOUT', (event, arg) => {
            this.initializeUILayout();
        });
        $scope.$on('CANCEL_RI_MAINTENANCE_CHANGES', (event, arg) => {
            this.initializeUILayout();
            this.loadRiComment();
        });
        $scope.$on('RI_SETUP_LOADED', () => {
            this.initializeUILayout();
        });
        $scope.$on('CANCEL_RI_PARAMETERS_CHANGES', () => {
            this.initializeUILayout();
            this.domain.clear();
            this.domain.setRiSetup(this.riParametersDomain.currentSelectedRevision);
        });
        $scope.$on('CREATE_RI_PARAMETER_REVISION', () => {
            this.initializeUILayout();
        });
        $scope.$on('SAVE_RI_MAINTENANCE_CHANGES', () => {
            this.initializeUILayout();
        });
        if (this.vari) {
            this.activate(this);
        } else {
            $scope.$on('LANGUAGE_READY', (event, arg) => {
                this.vari = this.dataService.returnLanguage();
                this.activate(this);
            });
        }

        var displayAdminPane = false;
        this.handleAdminUIPaneOpenClose("RIDateDetailParentId", displayAdminPane);

        if ($stateParams.focusId) {
            this.timeout(() => {
                $(`#${$stateParams.focusId}`).focus();
            }, 500);
        }
        this.createMapSource();
    }

    createMapSource () {
        this.mapSource = new DevExpress.data.DataSource({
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
        this.loadUILayout().then(()=>{
            this.initUISortingOptions();
            this.assignUILayoutDataSources(this.RIDrawerView);
            this.assignUILayoutDataSources(this.criticalView);
            let combinedArrayOfAllSection = [ this.RIDrawerView,  this.criticalView ];
            this.lookUpUIElementById = super.createAndLoadLookUpMap(combinedArrayOfAllSection);
            if (this.isFromRiUIConfig) {
                this.uiConfigSetup(); //Only for Ri Setup
            } else {
                this.enableDisableFields();
            }
        });
    }

    enableDisableFields() {
    }

    loadUILayout() {
        let self = this;
        this.getDefaultUIConfig();
        if (self.isFromRiUIConfig && self.riParametersDomain.datedetailUILayoutChanged) {
            let uiLayoutObj = angular.fromJson(self.riParametersDomain.datedetailUILayout);
            self.processUILayoutString(uiLayoutObj);
            return new Promise((resolve, reject) => {
                resolve();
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
            if (result && angular.isString(result.layoutObject)) {
                let uiLayoutObj = angular.fromJson(result.layoutObject);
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
        let allSavedElements = super.createAndLoadLookUpMap([ uiLayoutObj.RIDrawerView, uiLayoutObj.criticalView, uiLayoutObj.criticalView ]);
        let allDefaultElements = super.createAndLoadLookUpMap([ this.RIDrawerView, this.criticalView, this.criticalView ]);
        if (uiLayoutObj.RIDrawerView) {
            this.RIDrawerView = this.mergeUiLayout(uiLayoutObj.RIDrawerView, this.RIDrawerView, allSavedElements, allDefaultElements);
        }
        if (uiLayoutObj.criticalView) {
            this.criticalView = this.mergeUiLayout(uiLayoutObj.criticalView, this.criticalView, allSavedElements, allDefaultElements);
        }
    }

    initUISortingOptions() {
        let self = this;
        this.sortableOptionsRIDrawer = {
            "connectWith": '#RIDateDetailParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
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
            "connectWith": '#RIDateDetailParentId .tipitem',
            'ui-floating': true,
            "helper":      'clone',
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
        let RIDrawerView = this.getViewWithoutDataSources(this.RIDrawerView);
        let criticalView = this.getViewWithoutDataSources(this.criticalView);

        let uiLayout = {
            "RIDrawerView": RIDrawerView,
            "criticalView": criticalView,
        };
        let uiLayoutString = angular.toJson(uiLayout);
        self.riParametersDomain.datedetailUILayout = uiLayoutString;
        self.riParametersDomain.datedetailUILayoutChanged = true;
    }

    listGetDeliveryDateDetailGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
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
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
        };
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
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    let dateDetail = e.component.getSelectedRowsData(0)[0];
                    if (dateDetail) {
                        this.currentSelectedDateDetail = lodash.cloneDeep(dateDetail);
                    }
                } else if (lastSelectedRow) {
                    e.component.selectRowsByIndexes(this.currentDateDetailIndex);
                }

                this.mapSource.filter(filter ? filter : null);
                this.mapSource.sort(sortOptions ? sortOptions : null);

                this.currentDateDetailGridResults = this.mapSource.store()._array;

                if (filter || sortOptions) {
                    this.mapSource.load()
                        .done((items) => {
                            $log.info('My filtered datasource', items);
                            this.currentDateDetailGridResults = items;
                            if (!this.firstLoad) {
                                if (this.currentDateDetailGridResults) {
                                    if (this.currentSelectedDateDetail) {
                                        this.currentDateDetailIndex =  this.currentDateDetailGridResults.findIndex(rec => rec.srReceiverId === this.currentSelectedDateDetail.srReceiverId);
                                    } else {
                                        this.currentDateDetailIndex = 0;
                                    }
                                    this.currentDateDetailIndex = (this.currentDateDetailIndex === -1) ? 0 : this.currentDateDetailIndex;
                                    this.setDateDetail(this.currentDateDetailGridResults[this.currentDateDetailIndex]);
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
            e.component.selectRowsByIndexes(this.currentDateDetailIndex);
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
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.riMaintenanceDateDetailListGridContainer, this.riMaintenanceDateDetailListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, this, this.riMaintenanceDateDetailListGridContainer, this.riMaintenanceDateDetailListGenericName, this.gridConfigList, this.vari[0], this.qyeryButton );
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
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
                angular.element('#deleteCommentsModel').modal('show');
                return;
            }
            this.messageDialogBoxService.show(this.vari[0].DELETE_RECORD_CONFIRM, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let params = {
                        "srReceiverRecord": this.currentSelectedDateDetail,
                        "isNew":            false,
                        "businessUnit":     this.userData.businessUnit
                    };
                    params.srReceiverRecord.scheduleDate = params.srReceiverRecord.scheduleDate ? this.dateToFrmtDateDetailed(params.srReceiverRecord.scheduleDate) : null;
                    params.srReceiverRecord.dateOrgPromised = params.srReceiverRecord.dateOrgPromised ? this.dateToFrmtDateDetailed(params.srReceiverRecord.dateOrgPromised) : null;
                    params.srReceiverRecord.rstatus = 'I';
                    this.riMaintenanceDateDetailService.updateSaveSrReceiver(params).then(data => {
                        if (data.message) {
                            this.handleSaveError(data.message);
                        } else {
                            for (let i = 0; i < this.riMaintenanceDateDetailListData.length; i++) {
                                if (this.riMaintenanceDateDetailListData[i].srReceiverId == this.currentSelectedDateDetail.srReceiverId) {
                                    this.riMaintenanceDateDetailListData.splice(i, 1);
                                }
                            }
                            this.getUsedLotQty();
                            this.timeout(() => {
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
                    angular.element( '#commentsModel' ).modal( 'show' );
                    return;
                }
                let rowIndex = this.riMaintenanceDateDetailListData.indexOf(this.editedDateDetail);
                let params = {
                    "srReceiverRecord": angular.copy(this.editedDateDetail),
                    "isNew":            !this.editedDateDetail.srReceiverPk,
                    "businessUnit":     this.userData.businessUnit
                };
                params.srReceiverRecord.scheduleDate = params.srReceiverRecord.scheduleDate ? this.dateToFrmtDateDetailed(params.srReceiverRecord.scheduleDate) : null;
                params.srReceiverRecord.dateOrgPromised = params.srReceiverRecord.dateOrgPromised ? this.dateToFrmtDateDetailed(params.srReceiverRecord.dateOrgPromised) : null;
                if (!this.validateLotQty()) {
                    this.riMaintenanceDateDetailService.updateSaveSrReceiver(params).then(data => {
                        if (data.message) {
                            this.handleSaveError(data.message);
                        } else if (data.srReceiverRecord) {
                            if (Object.prototype.toString.call(data.srReceiverRecord.scheduleDate) !== "[object Date]") {
                                data.srReceiverRecord.scheduleDate = new Date(data.srReceiverRecord.scheduleDate);
                            }
                            if (Object.prototype.toString.call(data.srReceiverRecord.dateOrgPromised) !== "[object Date]") {
                                data.srReceiverRecord.dateOrgPromised = new Date(data.srReceiverRecord.dateOrgPromised);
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
                            this.timeout(() => {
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
            this.riMaintenanceDateDetailService.saveRiComment(params).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.vari[0][data.message] ? this.vari[0][data.message] : data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.riCommentOld = this.domain.modifiedRiIdentRec.riRecord.riComment;
                    this.domain.modifiedRiIdentRec.riRecord.auditCommentsMtsn = data.auditCommentsMtsn;
                    this.domain.riIdentRec.riRecord.auditCommentsMtsn =  data.auditCommentsMtsn;
                    this.commentsSaved = true;
                    if (eventName == 'save') {
                        angular.element('#saveCommentsModel').modal('hide');
                        this.saveDateDetailChanges();
                    } else if (eventName == 'delete') {
                        angular.element('#deleteCommentsModel').modal('hide');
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
            angular.element('#RIDateDetailWarningModal').modal('show');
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
        this.messageDialogBoxService.show(this.vari[0][message] ? this.vari[0][message] : message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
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
            this.timeout(() => {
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
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "bindValue":               "dateRec",
                "ngChangeEventName":       "valueChanged",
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
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "bindValue":               "dateInsp",
                "ngChangeEventName":       "valueChanged",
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
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "bindValue":               "dueDate",
                "ngChangeEventName":       "valueChanged",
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
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "bindValue":               "dateCompleted",
                "ngChangeEventName":       "valueChanged",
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
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "bindValue":               "srcDateInserted",
                "ngChangeEventName":       "valueChanged",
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
                "dataSourceName":          "domain.modifiedRiIdentRec.riRecord",
                "bindValue":               "dateSourceInspDue",
                "ngChangeEventName":       "valueChanged",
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

    // cleanup(eventType, event) {
    //     $log.info("cleanup eventType =" + eventType);
    //     var doLogout = true;
    //     switch (eventType) {
    //         case "stateChange":
    //             $log.info("goingtostate=", super.getGoingToState());
    //             if (this.editedDateDetail) {
    //                 this.removeOrAddListeners(false);
    //                 event.preventDefault();
    //                 this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
    //                 this.openSaveCancelWarningModal();
    //             } else {
    //                 super.cleanup(eventType, event);
    //             }
    //             doLogout = false;
    //             break;
    //         case "tip:download":
    //             super.cleanup(eventType, event);
    //             doLogout = false;
    //             break;
    //         case "unloadHandler":
    //             super.cleanup(eventType, event);
    //         case "tip:logout":
    //             super.cleanup(eventType, event);
    //             $log.info("unloadHandler");
    //             doLogout = false;
    //             break;
    //     }
    // }
}

export default ReceivingInspectionDateDetailController;
