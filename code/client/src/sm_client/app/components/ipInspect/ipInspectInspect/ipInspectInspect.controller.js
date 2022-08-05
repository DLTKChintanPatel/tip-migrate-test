// LINT_TAG C93F7AE89FA0966D5A3B341A7D605BC0ED4BB504AEDA8D2536293F154702AD35
'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';
import moment from 'moment';
import lodash from 'lodash';
import GridController from '../../grid/grid.controller';
import { getGridInstance, gridDeleteRow, gridGetRowIndexByKey, initGridStateStoring, getToolBarConfig, gridGetSelectedRowsDataAll, gridSelectRowsByIndexes, gridSaveEditData, gridRefresh } from '../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';
import { openMemoTextFindForm } from '../../common/memoTextFindForm/memoTextFindForm.controller';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { checkSkillValidation } from '../../common/skillValidation/skillValidation.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import { openCritRecMeasurementPopUp } from '../../common/critRecMeasurementsPopUp/critRecMeasurementsPopUp.controller';
import { openSkillLevelOverride } from "../../common/skillLevelOverride/skillLevelOverride.controller";

var inputElem = null;

class IpInspectInspectController extends IpInspectController {
    constructor ( ipInspectInspectService, dataService, $state, ipinspectdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService, notificationService ) {
        super( 'ipInspectInspect', dataService, ipinspectdomain, ipInspectInspectService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService );
        this.$scope = $scope;
        this.$compile = $compile;
        this.timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;

        this.state = $state;
        this.ipInspectService = ipInspectInspectService;
        this.ipInspectInspectionGridContainer = 'ipInspectInspectionGridContainer';
        this.ipInspectInspectionGridGenericName = 'ipInspectInspectionGridGenericName';
        this.ipFaiDetailGridContainer = 'ipFaiDetailGridContainer';
        this.ipToolUsageGridContainer = 'ipToolUsageGridContainer';
        this.RIToolListingGridContainer = this.enums.RI_TOOL_USAGE_GRID_CONTAINER;
        this.RIToolUsageGridGenericName = this.RI_TOOL_USAGE_GRID_GENERIC_NAME;
        this.selectedCriteria = [];
        this.selectedRowIndex = 0;
        this.reqToolListingData = [];

        this.transparentImage = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
        this.inspectionImage = this.transparentImage;
        this.zoom = 1;
        this.showInspectionText = true;
        this.validationData = null;
        this.validatingSkillLevel = false;
        this.validatingSkillLevelValue = null;
        this.validatingSkillLevelValueSn = null;
        this.findFormLoaded = {};

        this.isReload = false;
        this.domain.setFlagChange( false );
        this.sfeRO = ( this.domain.locus === 'SFE' ? true : false );

        this.ipInspectInspectiongridCanEdit = this.canEditIP() && this.domain.inspectDetails && (this.domain.inspectDetails.ipRec.inspStatus != 'C' || this.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F');

        // this.isRecordToolsHidden = true;
        this.ipToolUsageData = [];
        this.critRequiredTools = [];
        this.toolNumEntry = { "toolNum": "", "toolNumDesc": "", "toolBeingValidated": false }; //Tool entered on record tools dialog
        this.criteriaToolUsageData = []; //Dataset used by the record tools grid.
        this.focusId = "";
        this.attachmentBarSetup();

        if ( this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn &&
            this.domain.ipSelectRow && (this.domain.ipSelectRow.ipRecordPk == this.domain.inspectDetails.ipRec.ipRecordPk)) {
            this.inspectionData = this.domain.inspectDetails;
            this.ipToolUsageData = this.domain.inspectDetails.ipToolUsageData;
            this.critRequiredTools = angular.copy(this.domain.inspectDetails.critRequiredTools);
            this.domain.setFlagChange( false );
            this.activate();
        } else {
            this.getData();
        }

        var self = this;

        $scope.$on( 'tip:logout', ( event ) => {
            $log.info( "auditident tip:logout", event );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        $scope.$on( 'IP_RECORD_SAVE', function () {
            let rows = [];
            for (var i = 0; i < self.ipInspectInspectionGridData.length; i++) {
                if (self.ipInspectInspectionGridData[i].pk == self.selectedCriteria.pk) {
                    rows.push(self.ipInspectInspectionGridData[i]);
                }
                if (self.isInAutoAcceptMode) {
                    for (var j = 0 ; j < self.ipInspectInspectionGridData.length ; j++) {
                        if (self.ipInspectInspectionGridData[j].machineDataChanged) {
                            if (!rows.includes(self.ipInspectInspectionGridData[j])) {
                                rows.push(self.ipInspectInspectionGridData[j]);
                            }
                        }
                    }
                }
            }
            self.validateCriteria(rows).then( data => {
                $log.info("data: ", data);
                var saveDefer = self.saveMultiRow( rows );
                saveDefer.then( () => {
                    self.loadInspectionData();
                });
            }, reason => {
                $log.info("validateCriteria reason: ", reason);
                if (reason) {
                    self.messageDialogBoxService.show(reason, self.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        } );

        $scope.$on( 'IP_RECORD_CANCEL', function () {
            self.resetToOrig();
            self.isReload = true;
        } );

        $scope.$on( 'IP_RECORD_CHANGED', function () {
            self.unlockIP( false );
            self.selectedRowIndex = -1;
            self.getData();
        } );

        this.retrievalMethods = [
            {
                "Method": "Entry"
            },
            {
                "Method": "Formula"
            },
            {
                "Method": "Polling"
            },
            {
                "Method": "Static"
            },
            {
                "Method": "Text"
            }
        ];
        this.customDataCalcGridContainer = "ipInspectCustomDataCalcGridContainer";
        this.customDataCalcGridConfig = this.getCustomDataCalcGridConfig(this);
        this.contractInstructions();
        this.loadFindings();
        this.loadActionCodes();
    }

    activate () {
        $( "#ipInspectionImageDiv" ).draggable( {
            "handle": 'img',
        } );

        this.restrictCriteriaOpForNotWaitingInsp = this.domain.inspectDetails.ipRec.inspStatus != 'W' && this.domain.inspectDetails.ipPwadmin.insertCriteria == 'F';

        this.ipInspectInspectiongridCanEdit = this.canEditIP() && this.domain.inspectDetails && (this.domain.inspectDetails.ipRec.inspStatus != 'C' || this.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F');
        this.ipInspectInspectionGridData = this.inspectionData.specificCriteriaDTOList;
        // $('#resultRemarks').attr('contenteditable', this.canEditIP() && !(this.domain.inspectDetails.ipRec.inspStatus == 'C' && this.domain.inspectDetails.ipPwadmin.editClosedInsp == 'F'));
        this.ipFaiDetailGridData = [];
        //this.selectedRowIndex = 0;
        this.ipType = this.inspectionData.ipTypeObj;
        this.setMeasurementFailed();
        this.ipInspectInspectionGridConfig = this.getGridConfig( this.vari[0] );
        if (this.inspectionData.ipRec && this.inspectionData.ipRec.ipsn > 0) {
            if (this.canEditIP()) {
                //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                this.checkRecordLockStatus(this.inspectionData.ipRec.ipsn).then( data => {
                    if (!this.objectIsEmpty(data)) {
                        if (data.message) {
                            let warningMessage = this.getVariMessage(data.message);
                            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else if ( data.isLocked && this.domain.lockedByOther) {
                            //Only two fields are editable in screen
                            this.setScreenViewOnly();
                            if (data.lockedBy != this.userData.loginId) {
                                let warningMessage = this.generateRecordLockInfoMessage(data);
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                        } else {
                            this.subscribeRecordLockUpdate(this.inspectionData.ipRec);
                        }
                    }
                });
            }
        }

        if (!this.canEditIP()) {
            this.setScreenViewOnly();
        }
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange": {
                $log.info( "cleanup event: ", event );
                if ( event ) {
                    //Need to show warning when user wants to navigate to different screen without saving
                    if ( this.domain.getFlagChange() ) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        let rows = [];
                        for (var i = 0; i < this.ipInspectInspectionGridData.length; i++) {
                            if (this.ipInspectInspectionGridData[i].pk == this.selectedCriteria.pk) {
                                rows.push(this.ipInspectInspectionGridData[i]);
                            }
                        }
                        this.validateCriteria(rows).then(data => {
                            $log.info("data: ", data);
                            var saveDefer = this.saveMultiRow(rows);
                            saveDefer.then(() => {
                                this.changeState();
                            });
                        }, reason => {
                            $log.info("validateCriteria reason: ", reason);
                            if (reason) {
                                this.messageDialogBoxService.show(reason, this.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                        });
                        // let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        // this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        //     if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        //         this.changeState();
                        //     }
                        // });
                        break;
                    }
                }
                super.cleanup();
                let goingTo = super.getGoingToState();
                $log.info( "goingtostate=", goingTo );
                if (this.inspectionData && this.inspectionData.ipRec && this.inspectionData.ipRec.ipsn > 0) {
                    this.unlockIP();
                    this.domain.lockedByOther = false;
                    this.notificationService.unsubscribe("IP" + this.inspectionData.ipRec.ipsn + this.userData.businessUnit, this);
                }
                doLogout = false;
                break;
            }
            case "tip:download":
                if ( this.standardAuditObjectiveAttachSettings.viewingDoc ) {
                    this.standardAuditObjectiveAttachSettings.viewingDoc = false;
                    doLogout = false;
                }
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                this.unlockIP( true );
                if (this.inspectionData && this.inspectionData.ipRec && this.inspectionData.ipRec.ipsn > 0) {
                    this.notificationService.unsubscribe("IP" + this.inspectionData.ipRec.ipsn + this.userData.businessUnit, this);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    changeState () {
        this.domain.setFlagChange( false );
        if ( this.goingToStateWithoutSaving ) {
            this.$state.go( this.goingToStateWithoutSaving, {} );
        }
    }

    doFocus () {
        if ( this.focusId ) {
            $( '#' + this.focusId ).focus();
            this.focusId = "";
        }
    }

    getData () {
        if ( this.domain.ipSelectRow && this.domain.ipSelectRow.ipRecordPk && !this.domain.getIsStateFromIpUIConfig() ) {
            this.getInspectionData().then( data => {
                $log.info( "getData: ", data );
                this.inspectionData = this.domain.inspectDetails;
                this.ipToolUsageData = this.domain.inspectDetails.ipToolUsageData;
                this.critRequiredTools = angular.copy(this.domain.inspectDetails.critRequiredTools);
                this.activate();
                this.checkNcWorkFlowValidation();
            } );
        }
    }

    getGridConfig ( lang ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ipInspectService.getIpInspectInspectionColumns( lang, this.ipType, this.inspectionData.ipRec, this.domain.inspectDetails.ipPwadmin, this.$scope, this.$compile, self);
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.ipInspectInspectiongridCanEdit,
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.sorting = {
            "mode": 'none'
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
            // "editing.allowUpdating": 'vm.gridcanedit'
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if ( refreshColumnOnly ) {
                return;
            }
            $.each( columns, function ( index, col ) {
                if ( col.dataField === 'defectCode' ) {
                    let defectCodeList = angular.copy(self.inspectionData.defectCodeList);
                    defectCodeList.push({ "defectCode": '' });
                    col.lookup = {
                        "dataSource": function (options) {
                            return {
                                "store": defectCodeList
                            };
                        },
                        "valueExpr":   'defectCode',
                        "displayExpr": (item) => {
                            if (item) {
                                return item.defectCode + (item.defLongDesc ? " - " + item.defLongDesc : "");
                            }
                        }
                    };
                }
                if ( col.dataField === 'serialNumber' ) {
                    let serialList = angular.copy(self.inspectionData.serialList);
                    serialList.push({ "serialNum": '' });
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": serialList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'serialNum',
                        "displayExpr": 'serialNum'
                    };
                }
                if ( col.dataField === 'attribute' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'PASS', "value": 'PASS' },
                            { "key": 'FAIL', "value": 'FAIL' },
                            { "key": '', "value": '' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if ( col.dataField === 'operationStatus' ) {
                    let gOperationStatusList = angular.copy(self.inspectionData.gOperationStatusList);
                    gOperationStatusList.push({ "statusCode": '' });
                    col.lookup = {
                        "dataSource": function (options) {
                            return {
                                "store": gOperationStatusList
                            };
                        },
                        "valueExpr":   'statusCode',
                        "displayExpr": 'statusCode'
                    };
                }
                if (col.dataField === 'actionCode') {
                    col.lookup = {
                        "dataSource": function (options) {
                            let dataSourceConfiguration = {
                                "store": self.actionList ? self.actionList : []
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'actionCode',
                        "displayExpr": 'actionCode'
                    };
                }
                if (col.dataField === 'findingCode') {
                    col.lookup = {
                        "dataSource": function (options) {
                            let dataSourceConfiguration = {
                                "store": self.findingList ? self.findingList : []
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'findingCode',
                        "displayExpr": 'findingCode'
                    };
                }
            } );
        };
        gridConfig.onRowPrepared = ( e ) => {
            $log.info( 'onRowPrepared', e );
            if ( e.rowType == 'data' ) {
                if (  self.inspectionData && self.inspectionData.ipTypeObj && self.inspectionData.ipTypeObj.activateFaiButton && self.inspectionData.ipTypeObj.activateFaiButton == 'T' && e.data.faiComplete == 'T' ) {
                    $log.info( 'faiComplete', e );
                    e.rowElement.addClass('tip-yellow-background');
                }
            }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e );
            self.gridInstance = e.component;
            var keys = self.gridInstance.getSelectedRowKeys();
            if (keys.length == 0 || this.selectedRowIndex < 0) {
                this.selectedRowIndex = (this.selectedRowIndex && this.selectedRowIndex > 0) ? this.selectedRowIndex : 0;
                if (this.selectedRowIndex >= this.ipInspectInspectionGridData.length) {
                    this.selectedRowIndex = this.ipInspectInspectionGridData.length > 0 ? 0 : -1;
                }
                if (this.selectedRowIndex >= 0) {
                    this.selectedCriteria = this.ipInspectInspectionGridData[this.selectedRowIndex];
                } else {
                    this.selectedCriteria = null;
                }
            } else if (self.isReload) {
                this.selectedCriteria = this.ipInspectInspectionGridData[this.selectedRowIndex];
            }
            e.component.selectRowsByIndexes(this.selectedRowIndex);
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.tmpSelectedCriteria = e.component.getSelectedRowsData()[0];
            this.handleSelection(e.component.getSelectedRowsData());
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        gridConfig.onEditorPreparing = ( e ) => {
            let self = this;
            if (e.parentType == 'dataRow') {
                $log.info( 'onEditorPreparing', e );
                if (e.dataField == 'defectCode' && e.parentType == 'dataRow' && !(e.row.data.isMeasurementFailed || (e.row.data.measurementType == 'A' && e.row.data.attribute == 'FAIL'))) {
                    e.cancel = true;
                    return;
                }
                // if (e.dataField == 'operationStatus' && e.parentType == 'dataRow' && !(e.row.data.attribute || (e.row.data.measure !== null && e.row.data.measure !== undefined))) {
                //     e.cancel = true;
                //     return;
                // }
                // if (e.dataField == 'passQty' && e.parentType == 'dataRow' && !(e.row.data.sampleSize > 1 && e.row.data.measurementType == 'A' && self.countResultRows(e.row.data.pk) == 1)) {
                //     e.cancel = true;
                //     return;
                // }
                // if (e.dataField == 'failQty' && e.parentType == 'dataRow' && !(e.row.data.sampleSize > 1 && e.row.data.measurementType == 'A' && self.countResultRows(e.row.data.pk) == 1)) {
                //     e.cancel = true;
                //     return;
                // }
                if (e.dataField == "attribute" || e.dataField == "operationStatus" || e.dataField == "defectCode") {
                    e.editorOptions.onFocusIn = function (e1) {
                        if (!(e1.component.option("opened")) && !self.hasValidationFailed(e.row.data.critCode, e.row.data.pk)) {
                            e1.component.open();
                            if (!self.hasTriedValidation(e.row.data.critCode, e.row.data.pk) && (self.domain.inspectDetails.ipRec.inspStatus != 'C' || self.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F')) {
                                let params = {
                                    "value":       e.row.data.critCode,
                                    "valueSn":     e.row.data.pk,
                                    "valueType":   "ipCriteria",
                                    "modLinkFrom": "IP_RESULT",
                                    "module":      "IP"
                                };
                                this.validationData = e.row.data;
                                self.checkSkillValidation(params);
                            }
                        }
                    };
                } else if (e.dataField == "measure") {
                    e.editorOptions.onKeyDown = (args) => {
                        if (args.event.keyCode == 38 || args.event.keyCode == 40 || args.event.keyCode == 13) {
                            e.row.data.measure = parseFloat(args.event.target.value);
                            if (isNaN(e.row.data.measure)) {
                                e.row.data.measure = null;
                            }
                            self.dataModified();
                            self.calculatePassFailQty(e.row.data);
                            self.handleKeys(e, args);
                        }
                    };
                } else if (e.dataField == 'passQty' || e.dataField == 'failQty') {
                    e.editorOptions.onKeyDown = (args) => {
                        if (args.event.keyCode == 38 || args.event.keyCode == 40 || args.event.keyCode == 13) {
                            e.row.data[e.dataField] = args.event.target.value;
                            self.dataModified();
                            for (let c = 0; c < self.ipInspectInspectionGridData.length; c++) {
                                if (self.ipInspectInspectionGridData[c].pk == e.row.data.pk) {
                                    self.criteriaStatusUpdate(self.ipInspectInspectionGridData[c]);
                                    self.attributeUpdate(self.ipInspectInspectionGridData[c]);
                                }
                            }
                            self.handleKeys(e, args);
                        }
                    };
                } else if (e.dataField === 'actionCode') {
                    let selectedFinding = self.findingList.filter( item => {
                        return item.findingCode === self.selectedCriteria.findingCode;
                    });
                    e.editorOptions.dataSource = {
                        "store":  self.actionList,
                        "filter": e.row.data.findingCode ? (selectedFinding[0].isReplacementFinding === "T" ?
                            [ [ "isReplacementAction", "=", "T" ] ] : null) : (e.row.data.findingCode === "" ?
                            [ [ "isReplacementAction", "<>", "F" ], "and", [ "isReplacementAction", "<>", "T" ] ] :
                            [ [ "isReplacementAction", "=", "F" ], "and", [ "isReplacementAction", "=", "T" ] ])
                    };
                }
                e.editorOptions.onValueChanged = function (args) {
                    if (self.hasValidationPassed(e.row.data.critCode, e.row.data.pk)) {
                        if ( e.dataField == "serialNumber" ) {
                            $log.info( 'onValueChanged', args );
                            if (self.checkPieceSerialCombo(args.value, e.row.data.piece, e.row.data.critCode, e.row.data.critType)) {
                                e.row.data.serialNumber = args.value;
                                self.setHasChanged();
                                self.dataModified();
                            }
                        }

                        if ( e.dataField == "piece" ) {
                            $log.info( 'onValueChanged', args );
                            if (self.checkPieceSerialCombo(e.row.data.serialNumber, args.value, e.row.data.critCode, e.row.data.critType)) {
                                e.row.data.piece = args.value;
                                self.setHasChanged();
                                self.dataModified();
                                for (let row of self.ipInspectInspectionGridData) {
                                    self.calculatePassFailQty(row);
                                }
                            }
                        }

                        if ( e.dataField == "measure" ) {
                            $log.info( 'onValueChanged', args );
                            if ( e.row.data.measurementType === 'A' ) {
                                e.cancel = true;
                            }
                            e.row.data.measure = args.value !== '' ? args.value : null;
                            self.setHasChanged();
                            self.dataModified();
                            self.calculatePassFailQty(e.row.data);
                        }

                        if ( e.dataField == "attribute" ) {
                            $log.info( 'onValueChanged', args );
                            if ( e.row.data.measurementType === 'V' ) {
                                e.cancel = true;
                            }
                            e.row.data.attribute = args.value;
                            if ( args.value != args.previousValue ) {
                                self.setHasChanged();
                                self.dataModified();
                            }
                            self.calculatePassFailQty(e.row.data);
                        }

                        if ( e.dataField == "dateCapture" ) {
                            $log.info( 'onValueChanged', args );
                            if ( e.row.data.measurementType != 'V' || e.row.data.toleranceType != 'K' ) {
                                e.cancel = true;
                            }
                            e.row.data.dateCapture = args.value;
                            if ( args.value != args.previousValue ) {
                                self.setHasChanged();
                                self.dataModified();
                            }
                            self.calculatePassFailQty(e.row.data);
                        }

                        if ( e.dataField == "dataCollection" ) {
                            $log.info( 'onValueChanged', args );
                            if ( e.row.data.measurementType != 'V' || e.row.data.toleranceType != 'A' ) {
                                e.cancel = true;
                            }
                            e.row.data.dataCollection = args.value;
                            if ( args.value != args.previousValue ) {
                                self.setHasChanged();
                                self.dataModified();
                            }
                            self.calculatePassFailQty(e.row.data);
                        }

                        if ( e.dataField == "passQty" ) {
                            self.showWarningMessageAndUpdateValue(e, args, self, "passQty");
                            // $log.info( 'onValueChanged', args );
                            // if (self.ipType.alwPfEdAftMeas == 'P') {
                            //     self.warningMessage = self.getVariMessage("PASS_FAIL_CRITERIA_CODE_SHOULD_ONLY_ONLY_BE_CHANGED_VIA_THE_ENTRY_OF_A_VARIABLE_VALUE_SOFT_WARNING");
                            //     self.warningMessage = self.warningMessage.replace("%1%", e.row.data.critCode);
                            //     self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                            // } else if (self.ipType.alwPfEdAftMeas == 'M') {
                            //     self.warningMessage = self.getVariMessage("PASS_FAIL_CRITERIA_CODE_SHOULD_ONLY_ONLY_BE_CHANGED_VIA_THE_ENTRY_OF_A_VARIABLE_VALUE");
                            //     self.warningMessage = self.warningMessage.replace("%1%", e.row.data.critCode);
                            //     self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            //         if (response == self.enums.MESSAGE_DIALOG_BOX.YES) {
                            //             e.row.data.passQty = args.value;
                            //             self.dataModified();
                            //             self.setHasChanged();
                            //             for (let i = 0; i < self.ipInspectInspectionGridData.length; i++) {
                            //                 if (self.ipInspectInspectionGridData[i].pk == e.row.data.pk) {
                            //                     self.ipInspectInspectionGridData[i].passQty = args.value;
                            //                     self.criteriaStatusUpdate(self.ipInspectInspectionGridData[i]);
                            //                     self.attributeUpdate(self.ipInspectInspectionGridData[i]);
                            //                 }
                            //             }
                            //         }
                            //     });
                            // }
                        }
                        if ( e.dataField == "failQty" ) {
                            self.showWarningMessageAndUpdateValue(e, args, self, "failQty");
                            // $log.info( 'onValueChanged', args );
                            // e.row.data.failQty = args.value;
                            // self.dataModified();
                            // self.setHasChanged();
                            // for ( let i = 0; i < self.ipInspectInspectionGridData.length; i++ ) {
                            //     if ( self.ipInspectInspectionGridData[i].pk == e.row.data.pk ) {
                            //         self.ipInspectInspectionGridData[i].failQty = args.value;
                            //         self.criteriaStatusUpdate(self.ipInspectInspectionGridData[i]);
                            //         self.attributeUpdate(self.ipInspectInspectionGridData[i]);
                            //     }
                            // }
                        }
                        if ( e.dataField == "operationStatus" ) {
                            $log.info( 'onValueChanged', args );
                            e.row.data.operationStatus = args.value;
                            self.dataModified();
                            self.setHasChanged();
                            for ( let i = 0; i < self.ipInspectInspectionGridData.length; i++ ) {
                                if ( self.ipInspectInspectionGridData[i].pk == e.row.data.pk ) {
                                    self.ipInspectInspectionGridData[i].operationStatus = args.value;
                                }
                            }
                        }
                        if ( e.dataField == "defectCode" ) {
                            $log.info( 'onValueChanged', args );
                            e.row.data.defectCode = args.value;
                            self.dataModified();
                            self.setHasChanged();
                            for ( let i = 0; i < self.ipInspectInspectionGridData.length; i++ ) {
                                if ( self.ipInspectInspectionGridData[i].pk == e.row.data.pk ) {
                                    self.ipInspectInspectionGridData[i].defectCode = args.value;
                                }
                            }
                        }
                        if (e.dataField == "faiComplete") {
                            $log.info('onValueChanged', args);
                            if (e.component.hasEditData()) {
                                e.component.saveEditData();
                            }
                            for (let c = 0; c < self.ipInspectInspectionGridData.length; c++) {
                                if (self.ipInspectInspectionGridData[c].ipNumResultPk == e.row.data.ipNumResultPk) {
                                    self.selectedCriteria = angular.copy(self.ipInspectInspectionGridData[self.selectedRowIndex]);
                                    e.component.selectRowsByIndexes(c);
                                    self.selectedRowIndex = c;
                                    break;
                                }
                            }
                            e.row.data.faiComplete = args.value ? 'T' : 'F';
                            for ( let i = 0; i < self.ipInspectInspectionGridData.length; i++ ) {
                                if ( self.ipInspectInspectionGridData[i].ipNumResultPk == e.row.data.ipNumResultPk ) {
                                    self.ipInspectInspectionGridData[i].defectCode = args.value;
                                }
                            }
                            self.dataModified();
                            self.setHasChanged();
                        }
                        if (e.dataField == "actionCode") {
                            $log.info('onValueChanged', args);
                            e.row.data.actionCode = args.value;
                            self.dataModified();
                            self.setHasChanged();
                        }
                        if (e.dataField == "findingCode") {
                            $log.info('onValueChanged', args);
                            e.row.data.findingCode = args.value;
                            e.row.data.actionCode = null;
                            self.setHasChanged();
                        }
                    } else {
                        if (!self.hasTriedValidation(e.row.data.critCode, e.row.data.pk) && (self.domain.inspectDetails.ipRec.inspStatus != 'C' || self.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F')) {
                            let params = {
                                "value":       e.row.data.critCode,
                                "valueSn":     e.row.data.pk,
                                "valueType":   "ipCriteria",
                                "modLinkFrom": "IP_RESULT",
                                "module":      "IP"
                            };
                            self.validationData = e.row.data;
                            self.checkSkillValidation(params);
                        }
                    }
                };
            }
        };
        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );
            if (this.hasValidationFailed(e.data.critCode, e.data.pk)) {
                e.cancel = true;
            } else if ( e.column.dataField == "measure" ) {
                if ( e.data.measurementType === 'A' ) {
                    e.cancel = true;
                }
                if (e.data.measurementType === 'V' && (e.data.toleranceType === 'C' || e.data.toleranceType == 'A' || e.data.toleranceType == 'K')) {
                    e.cancel = true;
                }
            } else if ( e.column.dataField == "attribute" ) {
                if ( e.data.measurementType === 'V' ) {
                    e.cancel = true;
                }
            } else if ( e.column.dataField == 'dataCollection' ) {
                if (e.data.measurementType != 'V' || e.data.toleranceType != 'A') {
                    e.cancel = true;
                }
            } else if ( e.column.dataField == 'dateCapture' ) {
                if (e.data.measurementType != 'V' || e.data.toleranceType != 'K') {
                    e.cancel = true;
                }
            } else if (e.column.dataField === 'passQty' || e.column.dataField === 'failQty') {
                let overrideNoEdit = false;
                if (self.userData.consolidatedSecurityGroup.allowIpUseCriteriaStatus == 'T') {
                    let statusCode = e.data.operationStatus;
                    let opStatus = self.inspectionData.gOperationStatusList.find( item => {
                        return item.statusCode == statusCode;
                    });
                    if ( opStatus && opStatus.suppressCriteriaMeasureIp == 'T') {
                        overrideNoEdit = true;
                    }
                }
                // 42913 - This condition preventing user to enter Pass/Fail Qty for serialize IP
                // if (self.inspectionData.ipRec.isSerialized == 'T' && !overrideNoEdit) {
                //     e.cancel = true;
                // }
                if ((e.data.measurementType === 'V' || (e.data.measurementType === 'A' && (this.countResultRows(e.data.pk) != 1)))
                            && !overrideNoEdit) {
                    e.cancel = true;
                }
            }
            // this.timeout(() => {
            //     e.component.selectRows([ e.data ], false);
            // }, 100);
            if (e.column.dataField != 'faiComplete') {
                if (e.cancel != true) {
                    if (e.component.hasEditData()) {
                        e.component.saveEditData();
                    }
                    if (!self.hasTriedValidation(e.data.critCode, e.data.pk)) {
                        if (self.domain.inspectDetails.ipRec.inspStatus != 'C' || self.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F') {
                            let params = {
                                "value":       e.data.critCode,
                                "valueSn":     e.data.pk,
                                "valueType":   "ipCriteria",
                                "modLinkFrom": "IP_RESULT",
                                "module":      "IP"
                            };
                            this.validationData = e.data;
                            self.checkSkillValidation(params);
                        }
                    }
                }
            }
        };
        gridConfig.onCellClick = ( e ) => {
            $log.info( 'onCellClick', e );
            e.component.selectRowsByIndexes( e.rowIndex );
        };
        gridConfig.onRowUpdating = (e) => {
            $log.info( 'onRowUpdated', e );
        };
        gridConfig.onRowUpdated = ( e ) => {
            $log.info( 'onRowUpdated', e );
            self.dataModified();
        };
        gridConfig.onRowRemoved = (e) => {
            for (let row of self.ipInspectInspectionGridData) {
                self.calculatePassFailQty(row);
            }
            e.component.refresh();
            e.component.repaint();
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.ipInspectInspectionGridContainer, self.ipInspectInspectionGridGenericName);
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e, self, self.ipInspectInspectionGridContainer, self.ipInspectInspectionGridGenericName, self.gridConfigList, self.vari[0]);
        return gridConfig;
    }

    countResultRows(pk) {
        let count = 0;
        let self = this;
        for (let i = 0; i < self.ipInspectInspectionGridData.length; i++) {
            if (self.ipInspectInspectionGridData[i].pk == pk) {
                count++;
            }
        }
        return count;
    }

    handleSelection (data) {
        $log.info("handleSelection: ", data);
        let selectedRowsData = data;
        if (this.isViewOnly) {
            this.selectedCriteria = selectedRowsData[0];
            this.loadInspectionData();
        } else if (this.reqSerialMeasurement() && this.domain.getFlagChange() == false && selectedRowsData.length > 0) {
            let currentRow = this.ipInspectInspectionGridData.indexOf(selectedRowsData[0]);
            if (currentRow != -1) {
                //$( "#instructionsMemo" ).html( this.selectedCriteria.instructions );
                this.validatedCriteria = false;

                if (!this.hasValidationPassed(selectedRowsData[0].critCode, selectedRowsData[0].pk) && !this.isReload && (this.domain.inspectDetails.ipRec.inspStatus != 'C' || this.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F')) {
                    let params = {
                        "value":       selectedRowsData[0].critCode,
                        "valueSn":     selectedRowsData[0].pk,
                        "valueType":   "ipCriteria",
                        "modLinkFrom": "IP_RESULT",
                        "module":      "IP"
                    };
                    this.validationData = selectedRowsData[0];
                    this.checkSkillValidation(params);
                }
                this.selectedCriteria = this.ipInspectInspectionGridData[currentRow];
                this.selectedRowIndex = currentRow;
                this.loadInspectionData();
            }
        } else if (selectedRowsData.length > 0) {
            // dxdatagrid.selectRowsByIndexes(this.selectedRowIndex);
            let futureRowIndex = this.ipInspectInspectionGridData.indexOf(selectedRowsData[0]);
            if (futureRowIndex != this.selectedRowIndex) {
                if (this.selectedCriteria.ipNumResultPk != this.ipInspectInspectionGridData[futureRowIndex].ipNumResultPk) {
                    let rows = [];
                    for (var i = 0; i < this.ipInspectInspectionGridData.length; i++) {
                        if (this.ipInspectInspectionGridData[i].ipNumResultPk == this.selectedCriteria.ipNumResultPk) {
                            rows.push(this.ipInspectInspectionGridData[i]);
                        }
                    }
                    this.validateCriteria(rows).then(data => {
                        $log.info("data: ", data);
                        this.saveMultiRow(rows).then(() => {
                            let currentRow = this.ipInspectInspectionGridData.indexOf(selectedRowsData[0]);
                            this.selectedCriteria = this.ipInspectInspectionGridData[currentRow];
                            //$( "#instructionsMemo" ).html( this.selectedCriteria.instructions );
                            this.selectedRowIndex = currentRow;
                            // dxdatagrid.selectRowsByIndexes(this.selectedRowIndex);
                            this.loadInspectionData();
                            this.validatedCriteria = false;
                            if (!this.hasValidationPassed(selectedRowsData[0].critCode, selectedRowsData[0].pk) && !this.isReload && (this.domain.inspectDetails.ipRec.inspStatus != 'C' || this.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F')) {
                                // Begin newly added code
                                let params = {
                                    "value":       selectedRowsData[0].critCode,
                                    "valueSn":     selectedRowsData[0].pk,
                                    "valueType":   "ipCriteria",
                                    "modLinkFrom": "IP_RESULT",
                                    "module":      "IP"
                                };
                                this.validationData = selectedRowsData[0];
                                this.checkSkillValidation(params);
                                // End newly added code
                            }
                        });
                    }, reason => {
                        $log.info("validateCriteria reason: ", reason);
                        if (reason) {
                            this.messageDialogBoxService.show(reason, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    });
                } else {
                    this.validateSingleRow(this.selectedCriteria).then(data => {
                        $log.info("data: ", data);
                        let currentRow = this.ipInspectInspectionGridData.indexOf(selectedRowsData[0]);
                        this.selectedCriteria = this.ipInspectInspectionGridData[currentRow];
                        this.selectedRowIndex = currentRow;
                        // dxdatagrid.selectRowsByIndexes(this.selectedRowIndex);
                        this.validatedCriteria = false;
                        // if (this.domain.inspectDetails.ipRec.inspStatus != 'C' || this.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F') {
                        //     let params = {
                        //         "value":     selectedRowsData[0].critCode,
                        //         "valueSn":   selectedRowsData[0].pk,
                        //         "valueType": "ipCriteria"
                        //     };
                        //     this.validationData = selectedRowsData[0];
                        //     this.checkSkillValidation(params);
                        // }
                        this.loadInspectionData();
                    }, reason => {
                        $log.info("validateSingleRow reason: ", reason);
                        if (reason) {
                            this.messageDialogBoxService.show(reason, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    });
                }
            } else {
                this.loadInspectionData();
            }
        }
        if (selectedRowsData && selectedRowsData.length > 0 && selectedRowsData[0]) {
            this.loadInspectionData();
            //this.calculatePassFailQty(selectedRowsData[0]);
        }
        this.isReload = false;
    }

    checkPieceSerialCombo(serialNumber, piece, critCode, critType) {
        let result = true;
        if (this.inspectionData.ipRec.isSerialized === "T") {
            for (var i = 0; i < this.ipInspectInspectionGridData.length; i++) {
                if (this.ipInspectInspectionGridData[i].piece == piece && this.ipInspectInspectionGridData[i].piece != null
                    && this.ipInspectInspectionGridData[i].piece != "" && this.ipInspectInspectionGridData[i].critCode == critCode
                    && this.ipInspectInspectionGridData[i].serialNumber == serialNumber && this.ipInspectInspectionGridData[i].serialNumber != ""
                    && this.ipInspectInspectionGridData[i].serialNumber != null && this.selectedRowIndex != i && critType != "X" && critType != "I"
                    && this.ipInspectInspectionGridData[i].critType != "X" && this.ipInspectInspectionGridData[i].critType != "I") {
                    result = false;
                    this.ipInspectInspectionGridData[i].serialNumber = "";
                    let message = this.vari[0].DUPLICATE_SN_PIECE_COMBO;
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    break;
                }
                if (this.ipInspectInspectionGridData[i].piece == piece && this.ipInspectInspectionGridData[i].piece != ""
                    && this.ipInspectInspectionGridData[i].piece != null && piece != "" && piece != null
                    && this.ipInspectInspectionGridData[i].serialNumber != serialNumber && this.ipInspectInspectionGridData[i].serialNumber != ""
                    && this.ipInspectInspectionGridData[i].serialNumber != null  && serialNumber != "" && serialNumber != null && this.selectedRowIndex != i) {
                    result = false;
                    let message = this.vari[0].INVALID_SN_PIECE_COMBO;
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    break;
                }
            }
        }
        return result;
    }

    skillValidationDone(validation, overrideComments, attachmentGrp, whoApproved) {
        this.validatingSkillLevel = false;
        this.validatingSkillLevelValue = null;
        this.validatingSKillLevelValueSn = null;
        this.validatedCriteria = validation;
        let key = `${this.validationData.critCode}:${this.validationData.pk}`;
        let mapEntry = {
            "critCode":  this.validationData.critCode,
            "pk":        this.validationData.pk,
            "validated": this.validatedCriteria
        };
        this.domain.validationMap.set(key, mapEntry);
        if (validation) {
            getGridInstance(this.ipInspectInspectionGridContainer).selectRows([ this.validationData ], false);
            this.validationData.hasBeenOverridden = this.validationData.skillLevel ? (whoApproved ? true : false) : false;   //Set to true only if criteria require skill level
            if (this.validationData.hasBeenOverridden) {
                for (let i = 0; i < this.ipInspectInspectionGridData.length; i++) {
                    if (this.ipInspectInspectionGridData[i].pk == this.validationData.pk) {
                        this.ipInspectInspectionGridData[i].hasBeenOverridden = true;
                        this.ipInspectInspectionGridData[i].overrideComments = overrideComments;
                        this.ipInspectInspectionGridData[i].overrideAttachmentGrp = attachmentGrp;
                        this.ipInspectInspectionGridData[i].whoApprovedOverride =  whoApproved;
                    }
                }
            }
        }
        this.attachmentBarSetup();
    }

    checkSkillValidation(params) {
        if (!this.validatingSkillLevel || params.value != this.validatingSkillLevelValue || params.valueSn != this.validatingSkillLevelValueSn) {
            this.validatingSkillLevel = true;
            this.validatingSkillLevelValue = params.value;
            this.validatingSkillLevelValueSn = params.valueSn;
            params.screenIsViewOnly = this.domain.IPAccess != 'E';
            this.findFormLoaded.skillValidation = true;
            this.timeout(() => {
                checkSkillValidation(this, params);
            }, 0);
        }
    }

    hasTriedValidation (critCode, pk) {
        return this.domain.validationMap.has(`${critCode}:${pk}`);
    }

    hasValidationPassed (critCode, pk) {
        let entry = this.domain.validationMap.get(`${critCode}:${pk}`);
        if (entry) {
            return entry.validated;
        } else {
            return false;
        }
    }

    hasValidationFailed (critCode, pk) {
        let entry = this.domain.validationMap.get(`${critCode}:${pk}`);
        if (entry) {
            return !entry.validated;
        } else {
            return false;
        }
    }

    criteriaStatusUpdate ( row ) {
        if (!row.operationStatus) {
            if (row.failQty > 0) {
                row.operationStatus = this.ipType.dfltCritStatusOnFail ? this.ipType.dfltCritStatusOnFail : this.ipType.dfltCritStatus;
            } else if (row.failQty < 1 && row.passQty > 0) {
                row.operationStatus = this.ipType.dfltCritStatusOnPass ? this.ipType.dfltCritStatusOnPass : this.ipType.dfltCritStatus;
            }
        } else if (row.operationStatus == this.ipType.dfltCritStatusOnFail && row.failQty < 1 && row.passQty > 0) {
            row.operationStatus = this.ipType.dfltCritStatusOnPass ? this.ipType.dfltCritStatusOnPass : this.ipType.dfltCritStatus;
        } else if ((row.operationStatus == this.ipType.dfltCritStatusOnPass || row.operationStatus == this.ipType.dfltCritStatus) && row.failQty > 0) {
            row.operationStatus = this.ipType.dfltCritStatusOnFail ? this.ipType.dfltCritStatusOnFail : this.ipType.dfltCritStatus;
        } else if ((row.operationStatus == this.ipType.dfltCritStatusOnFail || row.operationStatus == this.ipType.dfltCritStatusOnPass || row.operationStatus == this.ipType.dfltCritStatus) && row.failQty == 0 && row.passQty == 0) {
            //The Application shall remove the "Default Criteria Status for Pass Quantity" Criteria Status from the criteria rows  if the Pass qty is edited and the after value = '0'
            row.operationStatus = "";
        }
    }

    criteriaStatusUpdateForCustomData ( rowData ) {
        if ( rowData.failQty > 0 ) {
            rowData.operationStatus = this.ipType.dfltCritStatusOnFail ? this.ipType.dfltCritStatusOnFail : this.ipType.dfltCritStatus;
        } else if ( rowData.failQty < 1 && rowData.passQty > 0 ) {
            rowData.operationStatus = this.ipType.dfltCritStatusOnPass ? this.ipType.dfltCritStatusOnPass : this.ipType.dfltCritStatus;
        } else if ( rowData.failQty == 0 && rowData.passQty == 0 ) {
            rowData.operationStatus = "";
        }
    }

    attributeUpdate (row) {
        if (row.measurementType == 'A' && row.sampleSize > 1 && this.countResultRows(row.pk) == 1) {
            if (row.failQty && row.failQty > 0) {
                row.attribute = 'FAIL';
            } else if (row.passQty && row.passQty > 0) {
                row.attribute = 'PASS';
            } else {
                row.attribute = null;
            }
        }
    }

    reqSerialMeasurement () {
        var canContinue = true;
        if ( this.inspectionData.ipRec.isSerialized == 'T' && this.ipType.requireSerialMeasurements == 'T' ) {
            if ( this.selectedCriteria.serialNumber === 'undefined' || this.selectedCriteria.serialNumber == null ) {
                if ( this.selectedCriteria.measure ) {
                    canContinue = false;
                    let message = this.vari[0].ENTER_SERIAL_FOR_VARIABLE_CRITERIA;
                    this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        }

        return canContinue;
    }

    //on rowChange with same criteria
    validateSingleRow (rows) {
        let plist = [];
        // let p = this.measurementsValidation( this, rows );
        // plist.push(p);
        // p = this.duplicateSnCheckValidation( this );
        // plist.push(p);
        return Promise.all(plist);
    }

    //save on change criteria. Validates all rows for criteria
    validateCriteria (rows) {
        let plist = [];
        let p = this.forceDefectValidation( this, rows );
        plist.push(p);
        p = this.requireTextValidation( this.ipType, rows );
        plist.push(p);
        // p = this.requirePassFailValidation( this, rows );
        // plist.push(p);
        // p = this.measurementsValidation( this, rows );
        // plist.push(p);
        p = this.duplicateSnCheckValidation( this );
        plist.push(p);
        p = this.validatePassFailQty(rows);
        plist.push(p);
        return Promise.all(plist);
    }

    validatePassFailQty(rows) {
        if (rows) {
            // reference: RI validateCriteria logic in server
            const criteriaGroup = lodash.groupBy(rows, (criteria) => lodash.join([ criteria.critSN, criteria.originatingBusinessUnit, criteria.critCode ], '#'));
            const ipInspectInspectWarningData = lodash
                .values(criteriaGroup)
                .filter(sameCriteriaRows => this.doesCriteriaListExceedLotQty(sameCriteriaRows))
                .map(sameCriteriaRows => sameCriteriaRows[0].critCode);
            if (ipInspectInspectWarningData.length) {
                const message = this.getVariMessage("PASS_FAIL_QTY_GREATER_THAN_LOT_QTY").replace("%1%", ipInspectInspectWarningData);
                return Promise.reject(message);
            }
        }
        return Promise.resolve();
    }

    doesCriteriaListExceedLotQty(criteriaList) {
        if (criteriaList && criteriaList.length) {
            const firstCriteria = criteriaList[0];
            let numberRowsPerPiece = lodash.get(firstCriteria, "numberRowsPerPiece", 1);
            if (numberRowsPerPiece < 0) {
                numberRowsPerPiece = 1;
            }
            const lotQty = numberRowsPerPiece * lodash.get(this, "inspectionData.ipRec.lotQty", 0);
            const totalQty = criteriaList
                .filter(criteria => criteria.critType != 'X')
                .map(criteria => this.getTotalQtyOfCriteriaRow(criteria))
                .reduce((total, current) => total + current, 0);

            return firstCriteria.critType != 'X' && totalQty > lotQty;
        }
        return false;
    }

    getTotalQtyOfCriteriaRow(criteria) {
        if (criteria && this.countResultRows(criteria.pk) == 1) {
            return lodash.get(criteria, "passQty", 0) + lodash.get(criteria, "failQty", 0);
        }
        // followed logic in validateCriteriaList for RI
        // if fail then increase fail qty otherwise increase passQty, to sum up always increase total qty by 1
        return 1;
    }

    forceDefectValidation (self, rows) {
        //Force Defect Code For Failed Criteria
        return new Promise( ( resolve, reject ) => {
            if ( self.ipType.frcDefectCodeFailCrit == "M" || self.ipType.frcDefectCodeFailCrit == "P" ) {
                self.ipInspectInspectWarningData = [];

                for ( var i = 0; i < rows.length; i++) {
                    if ( rows[i].operationStatus == 'FAIL' && rows[i].defectCode == null ) {
                        self.ipInspectInspectWarningData = rows[i].critCode;
                    }
                }

                if ( self.ipInspectInspectWarningData.length > 0 && self.ipType.frcDefectCodeFailCrit == "M" ) {
                    let message = self.vari[0].ENTER_DEFECT_ON_FAILED_CRITERIA.replace( "%1%", self.ipInspectInspectWarningData );
                    self.messageDialogBoxService.show(message, self.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == self.enums.MESSAGE_DIALOG_BOX.YES) {
                            resolve( true );
                        } else {
                            reject( "" );
                        }
                    });
                } else if ( self.ipInspectInspectWarningData.length > 0 && self.ipType.frcDefectCodeFailCrit == "P" ) {
                    let message = self.vari[0].DEFECT_CODE_HAS_NOT_BEEN_ENTERED_ON_THE_FAILED_CRITERIA.replace( "%1%", self.ipInspectInspectWarningData );
                    reject( message );
                } else {
                    resolve( true );
                }
            } else {
                resolve( true );
            }
        });
    }

    requirePassFailValidation (self, rows) {
        //Require Pass or Fail Total to be Greater than or equal to the Recommended Sample Size
        return new Promise( ( resolve, reject ) => {
            if ( self.ipType.reqPassFail == "M" || self.ipType.reqPassFail == "P" ) {
                self.ipInspectInspectWarningData = [];

                for ( var i = 0; i < rows.length; i++) {
                    if ( ( rows[i].passQty + rows[i].failQty ) < rows[i].sampleSize ) {
                        self.ipInspectInspectWarningData = rows[i].critCode;
                    }
                }

                if ( self.ipInspectInspectWarningData.length > 0 && self.ipType.reqPassFail == "M" ) {
                    let message = self.vari[0].PASS_FAIL_QTY_LESS_THEN_SAMPLE_SIZE_CONTINUE.replace( "%1%", self.ipInspectInspectWarningData );
                    self.messageDialogBoxService.show(message, self.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == self.enums.MESSAGE_DIALOG_BOX.YES) {
                            resolve( true );
                        } else {
                            reject("");
                        }
                    });
                } else if ( self.ipInspectInspectWarningData.length > 0 && self.ipType.reqPassFail == "P" ) {
                    let message = self.vari[0].PASS_FAIL_QTY_LESS_THEN_SAMPLE_SIZE.replace( "%1%", self.ipInspectInspectWarningData );
                    reject( message );
                } else {
                    resolve( true );
                }
            } else {
                resolve( true );
            }
        });
    }

    measurementsValidation (self, rows) {
        //Suppress required Criteria Measurements when used
        return new Promise( ( resolve, reject ) => {
            self.ipInspectInspectWarningData = [];

            for ( var i = 0; i < rows.length; i++) {
                if ( rows[i].measurementRequired == true ) {
                    if ( rows[i].measure == '' || rows[i].measure == null ) {
                        self.ipInspectInspectWarningData = rows[i].critCode;
                    }
                }
            }

            if ( self.ipInspectInspectWarningData.length > 0 ) {
                let message = self.vari[0].MEASUREMENT_REQUIRED.replace( "%1%", self.ipInspectInspectWarningData );
                reject( message );
            } else {
                resolve( true );
            }
        });
    }

    duplicateSnCheckValidation (self) {
        //Duplicate SN Check on Crit
        return new Promise( ( resolve, reject ) => {
            self.ipInspectInspectWarningData = [];
            if ( self.inspectionData.ipRec.isSerialized == 'T' ) {
                if ( self.ipInspectInspectionGridData.length > 2 ) {
                    for ( let i = 0; i <= self.ipInspectInspectionGridData.length - 1; i++ ) {
                        for ( let a = 1; a <= self.ipInspectInspectionGridData.length - 1; a++ ) {
                            if ( self.ipInspectInspectionGridData[i].pk == self.ipInspectInspectionGridData[a].pk && i != a) {
                                if ( self.ipInspectInspectionGridData[i].serialNumber && self.ipInspectInspectionGridData[a].serialNumber && self.ipInspectInspectionGridData[i].serialNumber == self.ipInspectInspectionGridData[a].serialNumber && self.ipInspectInspectionGridData[i].piece != self.ipInspectInspectionGridData[a].piece ) {
                                    self.ipInspectInspectWarningData.push( self.ipInspectInspectionGridData[i].serialNumber );
                                }
                            }
                        }
                    }
                }
            }
            var warningmess = [];
            $.each( self.ipInspectInspectWarningData, function ( j, col ) {
                if ( $.inArray( col, warningmess ) === -1 ) {
                    warningmess.push( col );
                }
            } );
            self.ipInspectInspectWarningData = warningmess;
            if ( self.ipInspectInspectWarningData.length > 0 ) {
                let message = self.vari[0].SERIAL_NUMBER_RECORDED_ON_CRITERIA_WITH_DIFFERENT_PIECE_NUMBER.replace( "%1%", self.ipInspectInspectWarningData );
                reject( message );
            } else {
                resolve( true );
            }
        });
    }

    faiDetailOpen () {
        angular.element( '#ipFaiDetail' ).modal( 'show' );
        this.ipFaiDetailGridConfig = this.getFaiGridConfig( this.vari[0] );
        this.getFaiDetailList();
    }

    getFaiDetailList () {
        let params = {
            "ipsn":         this.inspectionData.ipRec.ipsn,
            "businessUnit": this.userData.businessUnit
        };
        let self = this;
        this.ipInspectService.getIpFaiDetailList( params ).then( data =>{
            if ( data.message ) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.ipFaiDetailGridData = data.faiDetailList;
            }
        } );
    }

    getFaiTextArea ( selectedRow ) {
        this.faiAttachSettings.attachmentGrp = selectedRow.data.faiScopeAttachGrp;

        let params = {
            "moduleType":   'IP',
            "rStatus":      'A',
            "mtsn":         selectedRow.data.faiScopeMtsn,
            "businessUnit": this.userData.businessUnit
        };

        this.ipInspectService.getIpMemoText( params ).then( data =>{
            if ( data.message ) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.faiTextArea = data.text;
            }
        } );
    }

    getFaiGridConfig ( lang ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ipInspectService.getIpFaiColumns( lang, this.$scope, this.$compile );
        gridConfig.columnAutoWidth = true;
        gridConfig.paging = {
            "pageSize": 5
        };
        gridConfig.height = 200;
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.getFaiTextArea( e );
            }
        };
        return gridConfig;
    }

    attachmentBarSetup () {
        this.faiAttachSettings = {
            "isViewOnly":          !(this.canEditIP() && (this.domain.inspectDetails.ipRec.inspStatus != 'C' || this.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F')),
            "moduleType":          "IP",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.instructionAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "IP",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.resultRemarksAttachSettings = {
            "isViewOnly":          !(this.canEditIP() && (this.domain.inspectDetails.ipRec.inspStatus != 'C' || this.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F')),
            "moduleType":          "IP",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       this.selectedCriteria ? this.selectedCriteria.resultAttachmentGrp : 0,
            "viewingDoc":          false
        };
        this.instructionEditAttachSettings = {
            "isViewOnly":          !(this.canEditIP() && (this.domain.inspectDetails.ipRec.inspStatus != 'C' || this.domain.inspectDetails.ipPwadmin.editClosedInsp != 'F')),
            "moduleType":          "IP",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        this.setupAttachBars( this.faiAttachSettings );
        this.setupAttachBars( this.instructionAttachSettings );
        this.setupAttachBars( this.resultRemarksAttachSettings );
        this.setupAttachBars( this.instructionEditAttachSettings );
        this.domain.allAttachmentBarSettings = [
            this.faiAttachSettings,
            this.instructionAttachSettings,
            this.resultRemarksAttachSettings,
            this.instructionEditAttachSettings
        ];
    }

    zoomIn () {
        this.zoom++;
        $( '#ipImageDiv img' ).css( 'transform', 'scale(' + this.zoom + ')' );
    }

    zoomOut () {
        if ( this.zoom > 0 ) {
            this.zoom--;
            $( '#ipImageDiv img' ).css( 'transform', 'scale(' + this.zoom + ')' );
        }
    }

    loadInspectionData () {
        $log.info("loadInspectionData");
        this.zoom = 1;
        this.loadMemoTexts();
        this.resultRemarksAttachSettings.attachmentGrp = this.selectedCriteria.resultAttachmentGrp;
        this.instructionAttachSettings.attachmentGrp = this.selectedCriteria.attachmentGrp;
        if ( this.selectedCriteria.attachment != null ) {
            this.inspectionImage = this.selectedCriteria.attachment;
        } else {
            this.inspectionImage = this.transparentImage;
        }
        this.tryAutoExpandInstructions();
    }

    openInsertCriteria () {
        this.insertCriteriaObj = [];
        this.updateBlankCriteria = false;
        this.insertCriteriaObj.isBlankInstRevised = false;
        this.insertCriteriaObj.blankInstAttachRevised = false;
        angular.element( "#ipInsertCriteria" ).modal( "show" );
    }

    insertCriteriaType ( common ) {
        this.insertCriteriaObj = [];
        if ( common == true ) {
            this.insertCriteriaObj.insertCommon = true;
        } else {
            this.insertCriteriaObj.insertBlank = true;
        }
    }

    changedBlankInstText() {
        this.updateBlankCriteria = true;
        this.insertCriteriaObj.isBlankInstRevised = true;
    }

    saveEditInstructionsAttachments(attachmentGrp) {
        this.updateBlankCriteria = true;
        this.insertCriteriaObj.blankInstAttachRevised = true;
        this.insertCriteriaObj.attachmentGrp = attachmentGrp;
    }

    insertCriteriaDone () {
        if ( this.insertCriteriaObj.commonCriteria) {
            //this.insertCriteriaObj.commonCriteria.isNewCriteriaRow = true;
            //this.inspectionData.specificCriteriaDTOList.push(this.insertCriteriaObj.commonCriteria);
            let params = {
                "ipsn":          this.inspectionData.ipRec.ipsn,
                "critCode":      this.insertCriteriaObj.commonCriteria,
                "businessUnit":  this.userData.businessUnit,
                "serialNumbers": this.inspectionData.serialList
            };
            let self = this;
            this.ipInspectService.addIpCommonCriteria( params ).then( data =>{
                $log.info("addIpCommonCriteria result: ", data);
                if ( data.message ) {
                    let warningMessage = self.getVariMessage(data.message);
                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.commonCritRequiredTools && data.commonCritRequiredTools.length > 0) {
                        data.commonCritRequiredTools.forEach(item => {
                            this.domain.inspectDetails.critRequiredTools.push(item);
                        });
                    }
                    this.critRequiredTools = angular.copy(this.domain.inspectDetails.critRequiredTools);
                    data.ipCrit.forEach( row =>{
                        row.passQty = 0;
                        row.failQty = 0;
                        this.ipInspectInspectionGridData.splice( this.selectedRowIndex++, 0, row );
                    } );
                }
            } );
        } else if ( this.insertCriteriaObj.blankCriteria != null ) {
            let blankCriteria = {
                "critType":                     'X',
                "critDesc":                     this.insertCriteriaObj.blankCriteria,
                "critCode":                     this.selectedCriteria.critCode,
                "blankCritDesc":                this.insertCriteriaObj.blankCriteria,
                "blankInstructions":            "",
                "passQty":                      0,
                "failQty":                      0,
                "isNewCriteriaRow":             true,
                "measure":                      null,
                "attribute":                    "",
                "businessUnit":                 this.selectedCriteria.businessUnit,
                "instAttachmentGrp":            0,
                "intCritType":                  "N",
                "originatingBusinessUnit":      this.selectedCriteria.originatingBusinessUnit,
                "resultAttachmentGrp":          0,
                "revision":                     1,
                "critRev":                      1,
                "isSuppressedCriteriaClearing": true,
                "newBlankCriteria":             true

            };
            this.saveRow( blankCriteria );
        } else {
            this.modifyBlankIpCriteria();
        }
    }

    modifyBlankIpCriteria() {
        let params = {
            "inspectionSaveCritDTO": this.selectedCriteria,
            "businessUnit":          this.userData.businessUnit
        };
        if (this.insertCriteriaObj.blankDescription) {
            params.blankCritDesc = this.insertCriteriaObj.blankDescription;
        }
        if (this.insertCriteriaObj.isBlankInstRevised) {
            params.blankInstText = this.instructionsEditMemo;
            params.blankInstChanged = true;
        }
        if (this.insertCriteriaObj.blankInstAttachRevised) {
            params.instAttachmentGrp = this.insertCriteriaObj.attachmentGrp;
        }
        this.ipInspectService.modifyBlankIpCriteria(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.inspectionCriteria) {
                this.ipInspectInspectionGridData[this.selectedRowIndex] = data.inspectionCriteria;
                this.inspectionData.specificCriteriaDTOList[this.selectedRowIndex] = data.inspectionCriteria;
                this.selectedCriteria = this.ipInspectInspectionGridData[this.selectedRowIndex];
                this.loadInspectionData();
            }
        });
    }

    editCriteria ( description ) {
        this.insertCriteriaObj = [];
        if ( description == true ) {
            this.insertCriteriaObj.editBlank = true;
        } else {
            this.insertCriteriaObj.editInstructions = true;
            this.instructionsEditMemo = this.selectedCriteria.instructions;
        }
    }

    findFormCommonCrit () {
        this.findFormLoaded.commonCriteriaFindForm = true;
        this.timeout(() => {
            angular.element( '#commonCriteriaQuery' ).modal( 'show' );
            openCommonCriteriaFindForm( this, "IP" );
        }, 0);
    }

    commonCriteriaFindFormGridClickOK ( rowData ) {
        angular.element( '#commonCriteriaQuery' ).modal( 'hide' );
        this.insertCriteriaObj.commonCriteria = rowData[0].critCode;
    }

    deleteCriteria () {
        let params = {
            "deleteCriteria": true,
            "businessUnit":   this.userData.businessUnit,
            "ipsn":           this.inspectionData.ipRec.ipsn,
            "numResultSn":    this.selectedCriteria.numResultSn,
            "critCode":       this.selectedCriteria.critCode,
            "critRev":        this.selectedCriteria.critRev,
            "critSn":         this.selectedCriteria.critSN,
            "critType":       this.selectedCriteria.critType,
        };
        let self = this;
        this.ipInspectService.ipDeleteCriteria( params ).then( data =>{
            if ( data.message ) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.ipInspectInspectionGridData.splice( this.selectedRowIndex, 1 );
                // this.inspectionData.specificCriteriaDTOList.splice( this.selectedRowIndex, 1 );
                for (let row of this.ipInspectInspectionGridData) {
                    this.calculatePassFailQty(row);
                }
            }
        } );
    }

    openStandardRemarks () {
        angular.element( '#memoTextQuery' ).modal( 'show' );
        openMemoTextFindForm( this, "appliesToIpCriteria" );
    }

    memoTextFindFormGridClickOK ( data ) {
        angular.element( "#memoTextQuery" ).modal( "hide" );

        if ( this.ipInspectInspectionGridData[this.selectedRowIndex].result ) {
            this.ipInspectInspectionGridData[this.selectedRowIndex].result = data + this.ipInspectInspectionGridData[this.selectedRowIndex].result;
        } else {
            this.ipInspectInspectionGridData[this.selectedRowIndex].result = data;
        }

        this.processResultsRemarks(this.ipInspectInspectionGridData[this.selectedRowIndex]);
        this.dataModified();
        this.setHasChanged();
    }

    createTimeStamp () {
        $log.info( 'createTimeStamp()' );
        let currentTime = moment().format( "MMM DD, YYYY" ) + " at " + moment().format( "h:mm:ss A" );

        let userData = super.getUser().getUserData();
        var timeStamp = userData.firstName + ' ' + userData.lastName + ' ' + currentTime + "\n\n";

        this.resultEditor.insertText(0, timeStamp, {});
        this.changedMemotext();
    }

    saveResultRemarksAttachments ( attachmentGrp ) {
        this.dataModified();
        this.setHasChanged();
        this.selectedCriteria.resultAttachmentGrp = attachmentGrp;
        this.processResultsAttachment( this.ipInspectInspectionGridData[this.selectedRowIndex] );
    }

    processResultsAttachment ( rowData ) {
        var critList = this.ipInspectInspectionGridData.filter( c =>{
            return ( c.pk === rowData.pk ) && ( c.critSN === rowData.critSN ) && ( c.critType === rowData.critType );
        } );
        critList.forEach( e => {
            e.resultAttachmentGrp = rowData.resultAttachmentGrp;
        } );
    }

    tryAutoExpandInstructions () {
        if (this.domain.ipSetup.autoExpCritInstr == 'T') {
            this.timeout(() => {
                let quill = $('#instructionsMemoContainer').dxHtmlEditor('instance').getQuillInstance();
                if (quill.getLines().length > 13) {
                    this.expandInstructions();
                }
            }, 300);
        }
    }

    loadMemoTexts() {
        /*if (!this.selectedCriteria.isTextRevised) {
            this.selectedCriteria.result = '';
            this.getMemoText(this.selectedCriteria.resultMtsn).then(data => {
                this.timeout(() => {
                    this.selectedCriteria.result = data;
                }, 0);
            }, message => {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            });
        }*/

        let params = {
            "critType":        this.selectedCriteria.critType,
            "critSN":          this.selectedCriteria.critSN,
            "critCode":        this.selectedCriteria.critCode,
            "critRev":         this.selectedCriteria.critRev,
            "businessUnit":    this.userData.businessUnit,
            "reqCritApproval": this.domain.ipSetup.reqCritApproval,
            "memoRequestDTO":  {
                "moduleType":   "IP",
                "rStatus":      "A",
                "mtsn":         this.selectedCriteria.critType == 'X' ? this.selectedCriteria.blankInstructionsMTSN : this.selectedCriteria.instructionsMTSN,
                "businessUnit": this.userData.businessUnit
            }
        };
        this.dataService.getIpInspectionDetailsMemo(params).then(data => {
            if (data.data.message) {
                this.messageDialogBoxService(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.selectedCriteria.instructions = data.data.memoHtml;
                this.tryAutoExpandInstructions();
            }
        });
    }

    getMemoText(mtsn) {
        let deferred = this.$q.defer();
        if (!mtsn || mtsn == 0) {
            deferred.resolve('');
        } else {
            let riMemoTextRequestDTO = {
                "moduleType":   "IP",
                "rStatus":      "A",
                "mtsn":         mtsn,
                "businessUnit": this.userData.businessUnit
            };
            this.ipInspectService.getIpMemoText(riMemoTextRequestDTO).then(data => {
                if (data.message) {
                    deferred.reject(data.message);
                } else {
                    deferred.resolve(data.memoHtml);
                }
            });
        }
        return deferred.promise;
    }

    changedMemotext () {
        this.dataModified();
        this.setHasChanged();
        this.processResultsRemarks( this.ipInspectInspectionGridData[this.selectedRowIndex] );
        this.ipInspectInspectionGridData[this.selectedRowIndex].isTextRevised = true;
        this.processResultsRemarks( this.ipInspectInspectionGridData[this.selectedRowIndex] );
    }

    getIPRecordToolsGridSettings () {
        $log.info( 'IpInspectionDetailController.getIPRecordToolsGridSettings()' );

        this.ipToolUsageGridConfiguration = this.getIpToolUsageGridConfig( this.vari[0] );
        this.RIToolListingGridConfiguration = this.getRIToolListingGridConfig(this);
        //mwi 4/15/2016 #31946 - auto focus does not work in modal windows, so we need to set
        //focus on the window is shown instead of using auto focus in the html
        $( '#ipRecordTools' ).on( 'shown.bs.modal', function () {
            $( '#txtToolNumber' ).focus();
            // $('#ipToolUsageGridContainer').dxDataGrid('instance').option('height', 300);
        } );
        //mwi 4/15/2016 #31946 - if we are in the tool number text box, we want to tab (keyCode 9) and enter (keyCode 13)
        //keys to process the tool number entered in the text box
        $( document ).delegate( '#txtToolNumber', 'keydown', ( e ) => {
            var keyCode = e.keyCode || e.which;
            if ( keyCode == 9 || keyCode == 13 ) {
                e.preventDefault(); //stops the tab key from moving to the next field
                // if(!this.recordIsViewOnly){
                this.addTool();
                // }
            }
        } );
    }

    ipRecordToolsClick () {
        this.getIPRecordToolsGridSettings();
        //JPC 8/18/16 ID#31946
        //Filter by current criteria.
        let rows = getGridInstance( this.ipInspectInspectionGridContainer ).getSelectedRowsData();
        let currRow = rows[0];
        this.criteriaToolUsageData = this.ipToolUsageData.filter( row => {
            return ( row.critCode === currRow.critCode ) && ( row.critSn === currRow.critSN ) && ( row.critType === currRow.critType );
        } );
        this.reqToolListingData = this.critRequiredTools.filter( row => {
            return (row.critCode === currRow.critCode) && (row.critSn === currRow.critSN) && (row.critRev === currRow.critRev) && (row.businessUnit === currRow.businessUnit);
        });
        this.reqToolSatisfied();
        $log.info( "criteriaToolUsageData", this.criteriaToolUsageData );
        //modal is already launched by button click.
    }

    reqToolSatisfied() {
        this.normalizeAllReqAsset();
        if (this.criteriaToolUsageData.length > 0 && this.reqToolListingData.length > 0) {
            this.compareToolNumAndAssetNum();
        }
    }

    normalizeAllReqAsset() {
        this.reqToolListingData.forEach(item => {
            item.req_satisfied = false;
        });
    }

    compareToolNumAndAssetNum() {
        for (let item of this.criteriaToolUsageData) {
            let flag = false;
            for (let item2 of this.reqToolListingData) {
                if (item.toolNum == item2.assetName && item2.assetType === 'N' && item2.req_satisfied == false) {
                    item2.req_satisfied = true;
                    flag = true;
                    break;
                }
            }
            if (!flag) {
                this.compareToolFamilyAndAssetFamily(item);
            }
        }
    }

    compareToolFamilyAndAssetFamily(element) {
        for (let item of this.reqToolListingData) {
            if (element.toolFamily != null && element.toolFamily == item.assetName && item.assetType === 'F' && item.req_satisfied == false) {
                item.req_satisfied = true;
                break;
            }
        }
    }

    getIpToolUsageGridConfig ( lang ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ipInspectService.getIpToolUsageColumns( lang, this.$scope, this.$compile );
        gridConfig.columnAutoWidth = true;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit',
        };
        gridConfig.height = 300;
        // let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            this.gridInstance = getGridInstance( this.ipToolUsageGridContainer );
            var keys = this.gridInstance.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        return gridConfig;
    }

    getRIToolListingGridConfig (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getRIToolGridColumns( self.vari[0] );
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'req_satisfied') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.req_satisfied) {
                            container.append(self.$compile(`<i class="glyphicon glyphicon-ok
                         noMargin pull-right" style="color:green"></i>`)(self.scope));
                        } else {
                            container.append(self.$compile(`<i class=" glyphicon glyphicon-remove
                            noMargin pull-right" style="color:red"></i>`)(self.scope));
                        }
                    };
                }
            });
        };
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit',
        };
        gridConfig.height = 300;
        return gridConfig;
    }
    getRIToolGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'assetName',
                "caption":   lang.ASSET_NUMBER_ASSET_FAMILY
            },
            {
                "alignment": 'center',
                "dataField": 'req_satisfied',
                "caption":   "Req Satisfied"
            } ];
        return columns;
    }

    addTool () { //Validate entered Tool Number and save.
        if ( this.toolNumEntry.toolNum && !this.toolNumEntry.toolBeingValidated ) {
            this.toolNumEntry.toolNum = lodash.toUpper( this.toolNumEntry.toolNum );
            this.validateAndSaveToolNumberEntry();
        }
    }

    validateAndSaveToolNumberEntry () {
        //Check for duplicate entry for this criteria.
        this.toolNumEntry.toolBeingValidated = true;
        this.ipInspectService.validateToolNumber( this.toolNumEntry.toolNum, this.selectedCriteria, this.ipToolUsageData, this.inspectionData.gSkillsToEmpList, this.inspectionData.ipTypeObj.gageValidate, this.vari[0] ).then( validation => {
            this.toolNumEntry.toolNumDesc = validation.toolNumDesc;
            $( '#txtToolNumber' ).focus();
            this.focusId = "txtToolNumber";
            if ( !validation.validated ) {
                this.toolNumEntry.toolBeingValidated = false;
                let warningMessage = validation.message.replace('%1%', this.vari[0].TOOL_NUMBER + " " + this.toolNumEntry.toolNum);
                if ( validation.askToContinue ) {
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.saveToolNumEntered();
                        }
                        this.doFocus();
                    });
                } else {
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.toolNumEntry.toolNum = "";
                    this.toolNumEntry.toolNumDesc = "";
                }
            } else {
                this.saveToolNumEntered();
            }
        } );
    }

    saveToolNumEntered () {
        this.ipInspectService.saveToolNumEntered( this.toolNumEntry, this.selectedCriteria, this.inspectionData.ipRec.ipsn, this.inspectionData.ipRec.businessUnit, this.userData.loginId, this.ipToolUsageData, this.criteriaToolUsageData ).then( () => {
            let dataGrid = getGridInstance( this.ipToolUsageGridContainer );
            dataGrid.refresh();
            this.reqToolSatisfied();
            this.toolNumEntry.toolBeingValidated = false;
            $( '#txtToolNumber' ).focus();
        } );
        this.toolNumEntry.toolNum = ""; //clear tool entered so the user can scan another tool.
        this.toolNumEntry.toolNumDesc = "";
    }

    deleteTool () {
        let rows = getGridInstance( this.ipToolUsageGridContainer ).getSelectedRowsData();
        let toolRow = rows[0];
        if ( toolRow ) {
            this.ipInspectService.deleteTool( toolRow.toolNum, this.criteriaToolUsageData, this.ipToolUsageData );
            this.reqToolSatisfied();
        }
    }

    addRemainingMeasurement () {
        //get critlist to tell amount of current rows;
        this.ipInspectInspectionGridData.filter( c =>{
            return ( c.critCode === rowData.critCode ) && ( c.critSN === rowData.critSN ) && ( c.critType === rowData.critType );
        } );
    }

    addMeasurement () {
        //Find current row
        let row = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer );
        // let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
        let insertCopyRow = row[0];

        //copy the values from the current row.
        $log.info( "Insert row.  Previous row is:", insertCopyRow );
        let rowIndex = this.ipInspectInspectionGridData.indexOf( insertCopyRow );
        var newRow = angular.merge( {}, this.ipInspectInspectionGridData[rowIndex] ); //SHALLOW COPY the row.
        this.appendMeasurement( newRow );
        newRow.isNewMeasurement = true;
        this.calculatePassFailQty(newRow);
        this.saveRow( newRow, true ).then( ()=> {
            this.recalculateRowOrder();
        } );
    }

    addRemainingMeasureRows () {
        //Find current row
        let row = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer );
        // let rows = $('#gridContainer').dxDataGrid('instance').getSelectedRowsData();
        let insertCopyRow = row[0];
        //copy the values from the current row.
        $log.info( "Insert row.  Previous row is:", insertCopyRow );
        let rowIndex = this.ipInspectInspectionGridData.indexOf( insertCopyRow );
        var newRow = lodash.merge( {}, this.ipInspectInspectionGridData[rowIndex] ); //SHALLOW COPY the row.

        //get total number of rows
        var critList = this.ipInspectInspectionGridData.filter( c =>{
            return ( c.critCode === newRow.critCode ) && ( c.critSN === newRow.critSN ) && ( c.critType === newRow.critType );
        } );

        var rowList = [];
        var remainingRows = this.inspectionData.ipRec.lotQty - critList.length;
        for ( var i = 0; i < remainingRows; i++ ) {
            newRow = lodash.merge( {}, this.ipInspectInspectionGridData[rowIndex] );
            this.appendMeasurement( newRow );
            newRow.isNewMeasurement = true;
            rowList.push( newRow );
        }

        if ( rowList.length > 0 ) {
            this.saveMultiRow( rowList, true ).then( ()=> {
                this.recalculateRowOrder();
            } );
        }
    }

    appendMeasurement ( newRow ) {
        newRow.numResultSn = 0; // this will be added at the server
        newRow.attribute = "";
        newRow.measure = null;
        newRow.passQty = 0;
        newRow.failQty = 0;
        newRow.serialNumber = null;
        newRow.piece = null;
        //newRow.serialNumber = "";
        //Auto fill serial number if serial count = 1.
        if ( this.serialList ) {
            if ( this.serialList.length === 1 && this.data.ipTypeObj.requireSerialMeasurements === 'T' ) {
                newRow.serialNumber = this.serialList[0].serialNum;
            }
        }
        // if (addToGrid) {
        //     this.ipInspectInspectionGridData.splice( rowIndex + 1, 0, newRow ); //Insert row into the grid after the selected row.
        //     this.recalculateRowOrder();
        // }
    }
    deleteMeasurement () {
        //Calculate the minium number of rows for this currently selected criteria. if serialized skip preload type 1.
        //Find current row
        // let dataGrid = $('#gridContainer').dxDataGrid('instance');
        let rows = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer ); //dataGrid.getSelectedRowsData();
        let selectedRow = rows[0];
        let numRows = this.getMeasurementQtyRows( selectedRow ).numRows;
        let measurementRows = 0;
        this.ipInspectInspectionGridData.forEach( c =>{
            if ( ( c.pk === selectedRow.pk ) && ( c.critSN === selectedRow.critSN ) && ( c.critType === selectedRow.critType ) ) {
                measurementRows++;
            }
        } );
        //Allow delete if the number of rows for the criteria is above the minimum requirement.
        if ( measurementRows > numRows ) {
            let deleteRequest = {
                "deleteCriteria": false, //Delete row not the entire criteria.
                "businessUnit":   this.inspectionData.ipRec.businessUnit,
                "ipsn":           this.inspectionData.ipRec.ipsn,
                "numResultSn":    selectedRow.numResultSn,
                "critCode":       selectedRow.critCode,
                "critRev":        selectedRow.critRev,
                "critSn":         selectedRow.critSN,
                "critType":       selectedRow.critType
            };
            this.ipInspectService.ipDeleteCriteria( deleteRequest );

            let rowIndex = gridGetRowIndexByKey( this.ipInspectInspectionGridContainer, selectedRow ); //dataGrid.getRowIndexByKey(selectedRow);
            gridDeleteRow( this.ipInspectInspectionGridContainer, rowIndex ); //dataGrid.deleteRow(rowIndex);
            gridSaveEditData( this.ipInspectInspectionGridContainer ); //dataGrid.saveEditData();
            let indexes = [];
            indexes.push( rowIndex - 1 );
            this.recalculateRowOrder();
            gridRefresh( this.ipInspectInspectionGridContainer ); //dataGrid.refresh();
            gridSelectRowsByIndexes( this.ipInspectInspectionGridContainer, indexes ); //dataGrid.selectRowsByIndexes(indexes);
        } else {
            let warningMessage = this.vari[0].ROW_CAN_NOT_BE_DELETED;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    saveRow ( rowData, gridAdd ) {
        $log.info( 'saveRow', rowData );

        let saveInspectionRowRequestDTO = {
            "ipsn":                this.inspectionData.ipRec.ipsn,
            "businessUnit":        this.inspectionData.ipRec.businessUnit,
            "isCompleting":        false,
            "isSaving":            false,
            "isCriteriaRowSaving": false,
            "inspStatus":          this.inspectionData.ipRec.inspStatus,
            "qtyAccepted":         this.inspectionData.ipRec.qtyAccepted,
            "qtyRejected":         this.inspectionData.ipRec.qtyScrap,
            "qtyMrb":              this.inspectionData.ipRec.qtyMrb,
            "whoModified":         this.userData.loginId,
            //dateModified: null,
            "hostOrderNumber":     this.inspectionData.ipRec.hostOrganization,
            "ipCrit":              [],
            "serialNumbers":       this.inspectionData.serialList,
            "inspBy":              this.inspectionData.ipRec.inspBy,
            "isUpdatingOperation": true,
        };

        if ( rowData ) {
            var saveChecks = {
                "isNewCriteriaRow":             false,
                "isNewMeasurement":             false,
                "isTextRevised":                false,
                "isBlankInstRevised":           false,
                "isSuppressedCriteriaClearing": false
            };
            if ( !rowData.isNewCriteriaRow ) {
                rowData.isNewCriteriaRow = false;
            }
            if ( !rowData.isNewMeasurement ) {
                rowData.isNewMeasurement = false;
            }
            if ( !rowData.isTextRevised ) {
                rowData.isTextRevised = false;
            }
            if ( !rowData.isBlankInstRevised ) {
                rowData.isBlankInstRevised = false;
            }
            if ( !rowData.isSuppressedCriteriaClearing ) {
                rowData.isSuppressedCriteriaClearing = false;
            }

            this.processResultsRemarks( rowData );

            saveInspectionRowRequestDTO.isCriteriaRowSaving = true;

            rowData = angular.merge( {}, saveChecks, rowData ); //set some defaults.
            $log.info( "rowData: ", rowData );
            saveInspectionRowRequestDTO.ipCrit.push( rowData );
        }
        $log.info( 'this.saveInspectionRowRequestDTO', saveInspectionRowRequestDTO );
        //$log.info('this.rowDelta', this.rowDelta); //could be useful
        return this.ipInspectService.ipInspectionSave( saveInspectionRowRequestDTO ).then( result =>{
            if (result.message) {
                this.messageDialogBoxService.show(this.getVariMessage(result.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                saveInspectionRowRequestDTO.isCriteriaRowSaving = false;
                if ( rowData && !gridAdd ) {
                    if ( angular.isArray( result.ipCrit ) ) {
                        this.inspectionData.specificCriteriaDTOList.push(result.ipCrit[0]);
                        angular.merge( rowData, result.ipCrit[0] );
                    }
                } else if (rowData && gridAdd) {
                    if ( angular.isArray( result.ipCrit ) ) {
                        this.ipInspectInspectionGridData.push(result.ipCrit[0]);
                        angular.merge( rowData, result.ipCrit[0] );
                    }
                }
                rowData.isSuppressedCriteriaClearing = false;
                angular.merge( rowData, saveChecks ); //Reset criteria save state.
                this.domain.setFlagChange( false );
                this.unlockIP( false );
                this.resetSaveChecks();
                super.ipDataWasSaved();
            }
        } );
    }

    saveMultiRow ( rowData, gridAdd ) {
        return saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            $log.info( 'saveMultiRow' );

            let saveInspectionRowRequestDTO = {
                "ipsn":                this.inspectionData.ipRec.ipsn,
                "businessUnit":        this.inspectionData.ipRec.businessUnit,
                "isCompleting":        false,
                "isSaving":            false,
                "isCriteriaRowSaving": false,
                "inspStatus":          this.inspectionData.ipRec.inspStatus,
                "qtyAccepted":         this.inspectionData.ipRec.qtyAccepted,
                "qtyRejected":         this.inspectionData.ipRec.qtyScrap,
                "qtyMrb":              this.inspectionData.ipRec.qtyMrb,
                "whoModified":         this.userData.loginId,
                //dateModified: null,
                "hostOrderNumber":     this.inspectionData.ipRec.hostOrganization,
                "ipCrit":              [],
                "serialNumbers":       this.inspectionData.serialList,
                "inspBy":              this.inspectionData.ipRec.inspBy,
                "isUpdatingOperation": true
            };
            let findingPopulatedWithoutAction = false;

            for ( let i = 0;i < rowData.length; i++ ) {
                if (rowData[i].findingCode && rowData[i].findingCode !== "" && !rowData[i].actionCode) {
                    findingPopulatedWithoutAction = true;
                    break;
                }
                if ( rowData[i] ) {
                    var saveChecks = {
                        "isNewCriteriaRow":             false,
                        "isNewMeasurement":             false,
                        "isTextRevised":                false,
                        "isBlankInstRevised":           false,
                        "isSuppressedCriteriaClearing": false
                    };
                    if ( !rowData[i].isNewCriteriaRow ) {
                        rowData[i].isNewCriteriaRow = false;
                    }
                    if ( !rowData[i].isNewMeasurement ) {
                        rowData[i].isNewMeasurement = false;
                    }
                    if ( !rowData[i].isTextRevised ) {
                        rowData[i].isTextRevised = false;
                    }
                    if ( !rowData[i].isBlankInstRevised ) {
                        rowData[i].isBlankInstRevised = false;
                    }
                    if ( !rowData[i].isSuppressedCriteriaClearing ) {
                        rowData[i].isSuppressedCriteriaClearing = false;
                    }

                    this.processResultsRemarks( rowData[i] );

                    saveInspectionRowRequestDTO.isCriteriaRowSaving = true;

                    rowData[i] = lodash.merge( {}, saveChecks, rowData[i] ); //set some defaults.
                    saveInspectionRowRequestDTO.ipCrit.push( rowData[i] );
                }
                $log.info( 'this.saveInspectionRowRequestDTO', saveInspectionRowRequestDTO );
                //$log.info('this.rowDelta', this.rowDelta); //could be useful
            }

            if (findingPopulatedWithoutAction) {
                let message = this.vari[0].PLEASE_ENTER_ACTION;
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                return this.ipInspectService.ipInspectionSave( saveInspectionRowRequestDTO ).then( result =>{
                    if (result.message) {
                        let warningMessage = this.getVariMessage(result.message);
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        saveInspectionRowRequestDTO.isCriteriaRowSaving = false;
                        if (gridAdd) {
                            if ( angular.isArray( result.ipCrit ) ) {
                                for (let i = 0; i < result.ipCrit.length; i++) {
                                    this.ipInspectInspectionGridData.push(result.ipCrit[i]);
                                    angular.merge( rowData, result.ipCrit[i] );
                                }
                            }
                        }
                        if (rowData) {
                            if (angular.isArray(result.ipCrit)) {
                                for (let i = 0; i < rowData.length; i++) {
                                    angular.merge(rowData[i], result.ipCrit[i]);
                                    angular.merge(rowData[i], saveChecks); //Reset criteria save state.
                                }
                                for (let i = 0; i < result.ipCrit.length; i++) {
                                    for (let j = 0; j < this.inspectionData.specificCriteriaDTOList.length; j++) {
                                        if (result.ipCrit[i].numResultSn) {
                                            if (this.inspectionData.specificCriteriaDTOList[j].numResultSn == result.ipCrit[i].numResultSn &&
                                                this.inspectionData.specificCriteriaDTOList[j].businessUnit == result.ipCrit[i].businessUnit) {
                                                this.inspectionData.specificCriteriaDTOList[j].kQualityIndex = result.ipCrit[i].kQualityIndex;
                                                this.inspectionData.specificCriteriaDTOList[j].fValue = result.ipCrit[i].fValue;
                                                this.inspectionData.specificCriteriaDTOList[j].critIs100PctRequired = result.ipCrit[i].critIs100PctRequired;
                                            }
                                        } else {
                                            if (this.inspectionData.specificCriteriaDTOList[j].riResultPk == result.ipCrit[i].riResultPk) {
                                                this.inspectionData.specificCriteriaDTOList[j].kQualityIndex = result.ipCrit[i].kQualityIndex;
                                                this.inspectionData.specificCriteriaDTOList[j].fValue = result.ipCrit[i].fValue;
                                                this.inspectionData.specificCriteriaDTOList[j].critIs100PctRequired = result.ipCrit[i].critIs100PctRequired;
                                            }
                                        }
                                    }
                                }
                            }
                            let milStd1916Message = "";
                            if (result.criterionFailedCritList && result.criterionFailedCritList.length > 0) {
                                milStd1916Message = (this.vari[0].K_OR_F_FAILURE_1916.replace("%1%", result.criterionFailedCritList.toString()).concat("\n"));
                            }
                            if (result.failedCritList && result.failedCritList.length > 0) {
                                if (milStd1916Message.length > 0) {
                                    milStd1916Message = milStd1916Message.concat(this.vari[0].FAILED_CRITERIA_1916.replace("%1%", result.failedCritList.toString()).concat("\n"));
                                } else {
                                    milStd1916Message = (this.vari[0].FAILED_CRITERIA_1916.replace("%1%", result.failedCritList.toString()).concat("\n"));
                                }
                            }
                            if (result.passedCritList && result.passedCritList.length > 0) {
                                if (milStd1916Message.length > 0) {
                                    milStd1916Message = milStd1916Message.concat(this.vari[0].FAILED_CRITERIA_UNDONE_1916.replace("%1%", result.passedCritList.toString()).concat("\n"));
                                } else {
                                    milStd1916Message = (this.vari[0].FAILED_CRITERIA_UNDONE_1916.replace("%1%", result.passedCritList.toString()).concat("\n"));
                                }
                            }
                            if (milStd1916Message.length > 0) {
                                this.messageDialogBoxService.show(milStd1916Message, this.enums.MESSAGE_DIALOG_BOX.OK);
                            }
                        }
                        if (rowData.length > 0 && this.tmpSelectedCriteria && this.tmpSelectedCriteria.ipNumResultPk == rowData[0].ipNumResultPk) {
                            this.domain.setFlagChange(false);
                            this.unlockIP( false );
                            this.resetSaveChecks();
                            super.ipDataWasSaved();
                            this.isInAutoAcceptMode = false;
                        }
                    }
                } );
            }
        });
    }

    resetToOrig () {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            $log.info( "resetToOrig" );
            this.unlockIP( false );
            this.setFlagChange( false );
            this.getData();
        });
    }

    recalculateRowOrder () {
        for ( let i = 0; i < this.ipInspectInspectionGridData.length; i++ ) {
            this.ipInspectInspectionGridData[i].rowOrder = i + 1;
        }
    }

    getMeasurementQtyRows ( criteria ) {
        let preLoad = "";
        if ( criteria.preloadQtyType ) {
            preLoad = criteria.preloadQtyType.toUpperCase();
        }
        let sampleSize = criteria.sampleSize < 1 ? 1 : criteria.sampleSize;
        let rowsPerPiece = criteria.numberRowsPerPiece ? criteria.numberRowsPerPiece : 0;
        let numRows = 0;
        let rpp = 1;
        switch ( preLoad ) {
            case "1":
                numRows = ( this.inspectionData.ipRec.isSerialized === 'T' ) ? sampleSize : 1;
                break;
            case "M":
                numRows = sampleSize;
                break;
            case "S":
                numRows = sampleSize * rowsPerPiece;
                rpp = rowsPerPiece;
                break;
            default:
                $log.warn( "Unknown preloadQtyType value when evaluating deletion of measurement row." );
        }
        if ( numRows < 1 ) {
            numRows = 1;
        }
        let response = {
            "numRows":      numRows,
            "rowsPerPiece": rpp //For looping, to count pieces.
        };
        return response;
    }

    processResultsRemarks ( rowData ) {
        rowData.isTextRevised = true;
        //set text to all other criteria lines?  Work around for master/detail issue.
        var critList = this.ipInspectInspectionGridData.filter( c =>{
            return ( c.pk === rowData.pk ) && ( c.critSN === rowData.critSN ) && ( c.critType === rowData.critType );
        } );
        critList.forEach( e => {
            e.result = rowData.result;
        } );
    }

    resetSaveChecks () {
        this.ipInspectInspectionGridData = this.inspectionData.specificCriteriaDTOList;
        for ( var i = 0;i < this.ipInspectInspectionGridData.length;i++ ) {
            var saveChecks = {
                "isNewCriteriaRow":             false,
                "isNewMeasurement":             false,
                "isTextRevised":                false,
                "isBlankInstRevised":           false,
                "isSuppressedCriteriaClearing": false
            };
            this.ipInspectInspectionGridData[i] = angular.merge( this.ipInspectInspectionGridData[i], saveChecks );
        }
    }

    manageRows () {
        if (this.selectedCriteria.critIs100PctRequired == "T") {
            let message = this.vari[0].MANAGE_ROWS_FAILED_CRITERIA_1916.replace( "%1%", this.selectedCriteria.critCode );
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.addRemainingMeasureRows();
                }
            });
        } else {
            angular.element( '#ipInspectManageRows' ).modal( 'show' );
        }
    }

    saveRecordRow () {
        var saveDefer = this.saveRow( this.selectedCriteria );
        saveDefer.then( () => {
            this.setFlagChange( false );
            this.unlockIP( false );
        } );
    }

    drilldownRevisedBy ( index ) {
        let datagrid = getGridInstance( this.ipFaiDetailGridContainer );
        let key = datagrid.getKeyByRowIndex( index );
        if ( key ) {
            datagrid.byKey( key ).then( data => {
                this.viewInfoDrilldown( data.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            } );
        }
    }

    drilldownReviewedBy ( index ) {
        let datagrid = getGridInstance( this.ipFaiDetailGridContainer );
        let key = datagrid.getKeyByRowIndex( index );
        if ( key ) {
            datagrid.byKey( key ).then( data => {
                this.viewInfoDrilldown( data.reviewedBy, this.vari[0].REVIEWED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            } );
        }
    }

    drilldownCompletedBy ( index ) {
        let datagrid = getGridInstance( this.ipFaiDetailGridContainer );
        let key = datagrid.getKeyByRowIndex( index );
        if ( key ) {
            datagrid.byKey( key ).then( data => {
                this.viewInfoDrilldown( data.completedBy, this.vari[0].COMPLETED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            } );
        }
    }

    setMeasurementFailed() {
        for (let row of this.ipInspectInspectionGridData) {
            if (row.measurementType == "V") {
                if ((row.measure != null || row.dataCollection || row.dateCapture) && this.isMeasurementPass(row.measure, row.specMin, row.specMax, row.target, row.toleranceType, row.validateAlphanumVal, row.alphaNumericTarget, row.dataCollection, row.dateCapture)) {
                    row.isMeasurementFailed = false;
                } else if (row.measure != null || (row.validateAlphanumVal == 'T' && row.dataCollection)) {
                    row.isMeasurementFailed = true;
                }
            }
        }
    }

    isSerialPiecePairMember(array, pair) {
        for (let i = 0; i < array.length; i++) {
            if (array[i].serialNumber == pair.serialNumber && array[i].piece == pair.piece) {
                return true;
            }
        }
        return false;
    }

    removeSerialPiecePairFromArray(array, pair) {
        for (let i = 0; i < array.length; i++) {
            if (array[i].serialNumber == pair.serialNumber && array[i].piece == pair.piece) {
                array.splice(i, 1);
                break;
            }
        }
    }

    handleKeys(e, args) {
        let selKey = e.component.getSelectedRowKeys();
        e.component.saveEditData().done(() => {
            if (selKey.length) {
                var currentKey = selKey[0];
                var index = e.component.getRowIndexByKey(currentKey);
                if (args.event.keyCode == 38) {
                    e.component.cancelEditData();
                    index--;
                } else if (args.event.keyCode == 40 || args.event.keyCode == 13) {
                    e.component.cancelEditData();
                    index++;
                }
                if (index >= 0 && index < e.component.totalCount()) {
                    this.timeout(() => {
                        e.component.beginUpdate();
                        e.component.selectRowsByIndexes([ index ]);
                        $log.info('Cell Component', e.component.getCellElement(index, e.dataField));
                        e.component.focus(e.component.getCellElement(index, e.dataField));
                        if (e.dataField == 'measure' && e.row.data.measurementType == 'V') {
                            e.component.editCell(index, e.dataField);
                        } else if (e.dataField == 'passQty' || e.dataField == 'failQty') {
                            let overrideNoEdit = false;
                            if (this.userData.consolidatedSecurityGroup.allowRiUseCriteriaStatus == 'T') {
                                let statusCode = e.data.operationStatus;
                                let opStatus = this.inspectionData.operationStati.find(item => {
                                    return item.statusCode == statusCode;
                                });
                                if (opStatus && opStatus.suppressCriteriaMeasureRi == 'T') {
                                    overrideNoEdit = true;
                                }
                            }
                            if (!((e.row.data.measurementType === 'V' || (e.row.data.measurementType === 'A' && (this.countResultRows(e.row.data.pk) != 1 || e.row.data.sampleSize <= 1)))
                                && !overrideNoEdit)) {
                                e.component.editCell(index, e.dataField);
                            }
                        }
                        e.component.endUpdate();
                    }, 0);
                }
            }
        });
        args.event.preventDefault();
        args.event.stopPropagation();
    }

    calculatePassFailQty(data) {
        if (data.critType == "X") {
            if (data.attribute == "PASS") {
                data.passQty = 1;
                data.failQty = 0;
            } else if (data.attribute == "FAIL") {
                data.passQty = 0;
                data.failQty = 1;
            } else {
                data.passQty = 0;
                data.failQty = 0;
            }
        } else if (data.measurementType == "V") {
            //Variable Actual
            let dupRows = [];
            for (let i = 0; i < this.ipInspectInspectionGridData.length; i++) {
                if (this.ipInspectInspectionGridData[i].pk == data.pk) {
                    dupRows.push(this.ipInspectInspectionGridData[i]);
                }
            }
            if (dupRows.length > 1) {
                //one row per piece
                if (dupRows.length == data.sampleSize) {
                    let multiComplete = 0;
                    let multiFailed = 0;
                    if ((data.measure != null || data.dataCollection || data.dateCapture) && this.isMeasurementPass(data.measure, data.specMin, data.specMax, data.target, data.toleranceType, data.validateAlphanumVal, data.alphaNumericTarget, data.dataCollection, data.dateCapture)) {
                        data.isMeasurementFailed = false;
                    } else if (data.measure != null || (data.validateAlphanumVal == 'T' && data.dataCollection)) {
                        data.isMeasurementFailed = true;
                    }
                    for (let j = 0; j < dupRows.length; j++) {
                        if ((dupRows[j].measure != null || dupRows[j].dataCollection || dupRows[j].dateCapture) && this.isMeasurementPass(dupRows[j].measure, dupRows[j].specMin, dupRows[j].specMax, dupRows[j].target, dupRows[j].toleranceType, dupRows[j].validateAlphanumVal, dupRows[j].alphaNumericTarget, dupRows[j].dataCollection, dupRows[j].dateCapture)) {
                            multiComplete++;
                        } else if (dupRows[j].measure != null || (dupRows[j].validateAlphanumVal == 'T' && dupRows[j].dataCollection)) {
                            multiFailed++;
                        }
                    }
                    data.passQty = multiComplete;
                    data.failQty = multiFailed;
                } else { //multiple rows per piece
                    let passes = [];
                    let failures = [];
                    for (let j = 0; j < dupRows.length; j++) {
                        let pair = {
                            "serialNumber": dupRows[j].serialNumber,
                            "piece":        dupRows[j].piece
                        };
                        if ((dupRows[j].measure != null || dupRows[j].dataCollection || dupRows[j].dateCapture) && this.isMeasurementPass(dupRows[j].measure, dupRows[j].specMin, dupRows[j].specMax, dupRows[j].target, dupRows[j].toleranceType, dupRows[j].validateAlphanumVal, dupRows[j].alphaNumericTarget, dupRows[j].dataCollection, dupRows[j].dateCapture)) {
                            dupRows[j].isMeasurementFailed = false;
                            if (!this.isSerialPiecePairMember(failures, pair) && !this.isSerialPiecePairMember(passes, pair)) {
                                passes.push(pair);
                            }
                        } else if (dupRows[j].measure != null || (dupRows[j].validateAlphanumVal == 'T' && dupRows[j].dataCollection)) {
                            dupRows[j].isMeasurementFailed = true;
                            if (this.isSerialPiecePairMember(passes, pair)) {
                                this.removeSerialPiecePairFromArray(passes, pair);
                            }
                            if (!this.isSerialPiecePairMember(failures, pair)) {
                                failures.push(pair);
                            }
                        } else {
                            dupRows[j].isMeasurementFailed = false;
                        }
                    }
                    data.passQty = passes.length;
                    data.failQty = failures.length;
                }
            } else { //one row per criteria
                if ((data.measure != null || data.dataCollection || data.dateCapture) && this.isMeasurementPass(data.measure, data.specMin, data.specMax, data.target, data.toleranceType, data.validateAlphanumVal, data.alphaNumericTarget, data.dataCollection, data.dateCapture)) {
                    data.passQty = data.sampleSize;
                    data.failQty = 0;
                    data.isMeasurementFailed = false;
                } else if ((data.toleranceType == 'A' && !data.dataCollection) || (data.toleranceType == 'K' && !data.dateCapture)) {
                    data.passQty = 0;
                    data.failQty = 0;
                    data.isMeasurementFailed = false;
                } else if (data.measure != null || (data.validateAlphanumVal == 'T' && data.dataCollection)) {
                    data.passQty = 0;
                    data.failQty = data.sampleSize;
                    data.isMeasurementFailed = true;
                }
            }
        } else if (data.measurementType == "A") {
            //Pass/Fail
            let dupRows = [];
            for (let i = 0; i < this.ipInspectInspectionGridData.length;i++) {
                if (this.ipInspectInspectionGridData[i].pk == data.pk) {
                    dupRows.push(this.ipInspectInspectionGridData[i]);
                }
            }
            if (dupRows.length > 1) {
                //one row per piece
                if (dupRows.length == data.sampleSize) {
                    let multiComplete = 0;
                    let multiFailed = 0;
                    for (let j = 0; j < dupRows.length; j++) {
                        if (dupRows[j].attribute == "PASS") {
                            multiComplete++;
                        } else if (dupRows[j].attribute == "FAIL") {
                            multiFailed++;
                        }
                    }
                    data.passQty = multiComplete;
                    data.failQty = multiFailed;
                } else { //multiple rows per piece
                    let passes = [];
                    let failures = [];
                    for (let j = 0; j < dupRows.length; j++) {
                        let pair = {
                            "serialNumber": dupRows[j].serialNumber,
                            "piece":        dupRows[j].piece
                        };
                        if (dupRows[j].attribute == "PASS") {
                            dupRows[j].isMeasurementFailed = false;
                            if (!this.isSerialPiecePairMember(failures, pair) && !this.isSerialPiecePairMember(passes, pair)) {
                                passes.push(pair);
                            }
                        } else if (dupRows[j].attribute == "FAIL") {
                            dupRows[j].isMeasurementFailed = true;
                            if (this.isSerialPiecePairMember(passes, pair)) {
                                this.removeSerialPiecePairFromArray(passes, pair);
                            }
                            if (!this.isSerialPiecePairMember(failures, pair)) {
                                failures.push(pair);
                            }
                        } else {
                            dupRows[j].isMeasurementFailed = false;
                        }
                    }
                    data.passQty = passes.length;
                    data.failQty = failures.length;
                }
            } else { //one row per criteria
                if (data.attribute == "PASS") {
                    data.passQty = data.sampleSize;
                    data.failQty = 0;
                } else if (data.attribute == "FAIL") {
                    data.passQty = 0;
                    data.failQty = data.sampleSize;
                } else {
                    data.passQty = 0;
                    data.failQty = 0;
                }
            }
        }
        let differ = false;
        for (let c = 0; c < this.ipInspectInspectionGridData.length; c++) {
            if (this.ipInspectInspectionGridData[c].pk == data.pk) {
                if (this.ipInspectInspectionGridData[c].passQty != data.passQty) {
                    differ = true;
                }
                this.ipInspectInspectionGridData[c].passQty = data.passQty;
                if (this.ipInspectInspectionGridData[c].failQty != data.failQty) {
                    differ = true;
                }
                this.ipInspectInspectionGridData[c].failQty = data.failQty;
            }
        }
        for (let c = 0; c < this.ipInspectInspectionGridData.length; c++) {
            if (this.ipInspectInspectionGridData[c].pk == data.pk) {
                this.criteriaStatusUpdate(this.ipInspectInspectionGridData[c]);
            }
        }
        if (differ) {
            this.setHasChanged();
            this.dataModified();
        }
    }

    // calculatePassFailQty(data) {
    //     //Variable Actual
    //     if (data.measurementType == "V") {
    //         let dupRows = [];
    //         for (let i = 0; i < this.ipInspectInspectionGridData.length;i++) {
    //             if (this.ipInspectInspectionGridData[i].critCode == data.critCode) {
    //                 dupRows.push(this.ipInspectInspectionGridData[i]);
    //             }
    //         }
    //         if (dupRows.length > 1) {
    //             //one row per piece
    //             if (dupRows.length == data.sampleSize) {
    //                 let multiComplete = 0;
    //                 let multiFailed = 0;
    //                 for (let i = 0;i < dupRows.length;i++) {
    //                     if (dupRows[i].measure != null && this.isMeasurementPass(dupRows[i].measure, dupRows[i].specMin, dupRows[i].specMax, dupRows[i].toleranceType) ) {
    //                         multiComplete++;
    //                         data.isMesurementFailed = false;
    //                     } else if (dupRows[i].measure != null) {
    //                         multiFailed++;
    //                         data.isMesurementFailed = true;
    //                         // this.setFailedMeasurementToRed(dupRows[i]);
    //                     }
    //                 }
    //                 data.passQty = multiComplete;
    //                 data.failQty = multiFailed;
    //             }
    //             //multiple rows per piece
    //             else {
    //                 let totalDone = 0;
    //                 for (let i = 0;i < dupRows.length;i++) {
    //                     if (dupRows[i].serialNumber == data.serialNumber && dupRows[i].piece == data.piece && dupRows[i].measure != null) {
    //                         totalDone++;
    //                     }
    //                 }
    //                 if (totalDone < 2) {
    //                     if (data.measure != null && this.isMeasurementPass(data.measure, data.specMin, data.specMax, data.toleranceType) ) {
    //                         data.passQty++;
    //                         data.isMesurementFailed = false;
    //                     } else if (data.measure != null) {
    //                         data.failQty++;
    //                         data.isMesurementFailed = true;
    //                         // this.setFailedMeasurementToRed(data);
    //                     }
    //                 }
    //             }
    //         }
    //         //one row per criteria
    //         else {
    //             if (data.measure >= data.specMin && data.measure <= data.specMax) {
    //                 data.passQty = data.sampleSize;
    //                 data.failQty = 0;
    //                 data.isMesurementFailed = false;
    //             } else {
    //                 data.passQty = 0;
    //                 data.failQty = data.sampleSize;
    //                 data.isMesurementFailed = true;
    //                 // this.setFailedMeasurementToRed(data);
    //             }
    //         }
    //     }

    //     //Pass/Fail
    //     if (data.measurementType == "A") {
    //         let dupRows = [];
    //         for (let i = 0; i < this.ipInspectInspectionGridData.length;i++) {
    //             if (this.ipInspectInspectionGridData[i].critCode == data.critCode) {
    //                 dupRows.push(this.ipInspectInspectionGridData[i]);
    //             }
    //         }
    //         if (dupRows.length > 1) {
    //             //one row per piece
    //             if (dupRows.length == data.sampleSize) {
    //                 let multiComplete = 0;
    //                 let multiFailed = 0;
    //                 for (let i = 0;i < dupRows.length;i++) {
    //                     if (dupRows[i].attribute == "PASS") {
    //                         multiComplete++;
    //                     } else if (dupRows[i].attribute == "FAIL") {
    //                         multiFailed++;
    //                     }
    //                 }
    //                 data.passQty = multiComplete;
    //                 data.failQty = multiFailed;
    //             }
    //             //multiple rows per piece
    //             else {
    //                 let totalDone = 0;
    //                 for (let i = 0;i < dupRows.length;i++) {
    //                     if (dupRows[i].serialNumber == data.serialNumber && dupRows[i].piece == data.piece && dupRows[i].attribute != null) {
    //                         totalDone++;
    //                     }
    //                 }
    //                 if (totalDone < 2) {
    //                     if (data.attribute == "PASS") {
    //                         data.passQty++;
    //                     } else if (data.attribute == "FAIL") {
    //                         data.failQty++;
    //                     }
    //                 }
    //             }
    //         }
    //         //one row per criteria
    //         else {
    //             if (data.attribute == "PASS") {
    //                 data.passQty = data.sampleSize;
    //                 data.failQty = 0;
    //             } else if (data.attribute == "FAIL") {
    //                 data.passQty = 0;
    //                 data.failQty = data.sampleSize;
    //             } else {
    //                 data.passQty = 0;
    //                 data.failQty = 0;
    //             }
    //         }
    //     }

    //     for ( let c = 0; c < this.ipInspectInspectionGridData.length; c++ ) {
    //         if ( this.ipInspectInspectionGridData[c].critCode == data.critCode ) {
    //             this.ipInspectInspectionGridData[c].passQty = data.passQty;
    //             this.ipInspectInspectionGridData[c].failQty = data.failQty;
    //         }
    //     }
    // }

    isMeasurementPass(measure, specMin, specMax, target, toleranceType, validateAlphanumVal, alphaNumericTarget, dataCollection, dateCapture) {
        let measurementPass = true;
        if (toleranceType == null) toleranceType = "T"; //JPC - Inserted blank criteria have no tolernace type and the client receives blank instead of null. In web we will treat it as "T".
        switch (toleranceType.toUpperCase()) {
            case "B":
            case "U":
            case "M": // Strict
                measurementPass = ((specMin <= measure) && (measure <= specMax)); // || (measure == target);
                break;
            case "N": //Min only
                measurementPass = (measure >= specMin); // || (measure == target);
                break;
            case "X": //Max only
                measurementPass = (measure <= specMax); // || (measure == target);
                break;
            case "T":
            case "D":
                measurementPass = true;
                break;
            case "A":
                if (validateAlphanumVal == 'T') {
                    if (alphaNumericTarget) {
                        measurementPass = dataCollection === alphaNumericTarget;
                    } else {
                        measurementPass = true;
                    }
                } else {
                    measurementPass = dataCollection ? true : false;
                }
                break;
            case "K":
                measurementPass = dateCapture ? true : false;
                break;
            default:
                $log.warn("Unknown Tolernace type when evaluating new measurement.");
        }
        return measurementPass;
    }

    // isMeasurementPass(measure, specMin, specMax, toleranceType) {
    //     let measurementPass = true;
    //     if (toleranceType == null) {
    //         toleranceType = "T"; //JPC - Inserted blank criteria have no tolernace type and the client receives blank instead of null. In web we will treat it as "T".
    //     }
    //     switch (toleranceType.toUpperCase()) {
    //         case "B":
    //         case "U":
    //         case "M": // Strict
    //             measurementPass = ((specMin <= measure) && (measure <= specMax));
    //             break;
    //         case "N": //Min only
    //             measurementPass = (measure >= specMin);
    //             break;
    //         case "X": //Max only
    //             measurementPass = (measure <= specMax);
    //             break;
    //         case "T":
    //         case "D":
    //             measurementPass = true;
    //             break;
    //         default:
    //             $log.warn("Unknown Tolernace type when evaluating new measurement.");
    //     }
    //     return measurementPass;
    // }

    // setFailedMeasurementToRed(rowData) {
    //     let dataGrid = getGridInstance( this.ipInspectInspectionGridContainer );
    //     let rowIndex = dataGrid.getRowIndexByKey( rowData );
    //     if ( dataGrid.getCellElement( rowIndex, 'measure' ) ) {
    //         dataGrid.getCellElement( rowIndex, 'measure' ).addClass( "tip-red-background" );
    //     }
    // }

    expandIPInspectGrid() {
        this.showInspectionText = false;
        getGridInstance(this.ipInspectInspectionGridContainer).option('height', 750);
    }

    shrinkIPInspectGrid() {
        this.showInspectionText = true;
        getGridInstance(this.ipInspectInspectionGridContainer).option('height', 500);
    }

    openAssetNumberFindForm() {
        if (!this.toolNumEntry.toolBeingValidated) {
            this.findFormLoaded.assetNumberFindForm = true;
            this.timeout(() => {
                angular.element('#assetNumberQuery').modal('show');
                openAssetNumberFindForm(this, false, null, null);
            }, 0);
        }
    }

    assetNumberFindFormGridClickOK(dataList, multiple) {
        if (dataList && dataList.length > 0) {
            this.toolNumEntry.toolNum = dataList[0].toolNum;
        }
        angular.element('#assetNumberQuery').modal('hide');
    }

    importIpCriteriaResults() {
        if ( inputElem == null ) {
            inputElem = document.createElement( "INPUT" );
            inputElem.setAttribute( "type", "file" );
            inputElem.setAttribute( "ng-model", "file" );
            inputElem.setAttribute( "ng-change", "uploadCriteriaResultsFile()" );
            inputElem.setAttribute( "accept", ".qif, .xml" );

            var self = this;
            inputElem.addEventListener( 'change', function ( evt ) {
                var selectedFiles = evt.target.files;
                var fileRef = selectedFiles[0];
                self.uploadCriteriaResultsFile(fileRef);
                evt.target.value = null;
            }, false );
        }
        inputElem.click();
    }

    uploadCriteriaResultsFile(file) {
        let saveInspectionRowRequestDTO = {
            "ipsn":                this.inspectionData.ipRec.ipsn,
            "businessUnit":        this.inspectionData.ipRec.businessUnit,
            "isCompleting":        false,
            "isSaving":            false,
            "isCriteriaRowSaving": false,
            "inspStatus":          this.inspectionData.ipRec.inspStatus,
            "qtyAccepted":         this.inspectionData.ipRec.qtyAccepted,
            "qtyRejected":         this.inspectionData.ipRec.qtyScrap,
            "qtyMrb":              this.inspectionData.ipRec.qtyMrb,
            "whoModified":         this.userData.loginId,
            "hostOrderNumber":     this.inspectionData.ipRec.hostOrganization,
            "ipCrit":              [],
            "serialNumbers":       this.inspectionData.serialList,
            "inspBy":              this.inspectionData.ipRec.inspBy,
            "isUpdatingOperation": true,
        };

        if ( !file ) {
            return;
        }
        var reader = new FileReader();
        reader.onload = (e) => {
            var xmlData = e.target.result;
            let params = {
                "businessUnit":   this.userData.businessUnit,
                "loginId":        this.userData.loginId,
                "xmlString":      xmlData,
                "inspectionData": saveInspectionRowRequestDTO
            };
            let self = this;
            this.dataService.uploadIpCriteriaResults(params).then( data => {
                if ( data.data.message ) {
                    let warningMessage = self.getVariMessage(data.data.message);
                    warningMessage = warningMessage.replace("%1%", file.name);
                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.getData();
                }
            });
        };
        reader.readAsText(file);
    }

    showWarningMessage(msg, decision) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    getCustomDataCalcGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'identifier',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.IDENTIFIER
            },
            {
                "alignment":    'center',
                "dataField":    'testName',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TEST_NAME
            },
            {
                "alignment":          'center',
                "dataField":          'finalChekbox',
                "dataType":           "boolean",
                "cssClass":           'readonly',
                "allowEditing":       false,
                "caption":            lang.FINAL,
                "calculateCellValue": function (data) {
                    let cellvalue = data.finalChekbox == 'T' ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue);
                },
            },
            {
                "alignment":    'center',
                "dataField":    'valueDesc',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.VALUE_DESCRIPTION
            },
            {
                "alignment":    "center",
                "dataField":    'measure',
                "caption":      lang.VARIABLE_ACTUAL,
                "cellTemplate": function ( container, options ) {
                    container[0].innerText = Number(options.data.measure).toFixed(options.data.minimumDecimalPrecision);
                    if ( options.data.retrievalMethod == 'Formula' ) {
                        container.addClass('readonly');
                    } else {
                        container.addClass('tip-yellow-background');
                    }
                    if (options.data.toleranceMin && options.data.toleranceMax) {
                        if (options.data.measure) {
                            let measureVar = options.data.measure ? Number(options.data.measure) : 0;
                            let minVar = Number(options.data.toleranceMin);
                            let maxVar = Number(options.data.toleranceMax);
                            if (measureVar >= minVar
                                && measureVar <= maxVar) {
                                container.addClass('tip-green-background');
                            } else {
                                container.addClass('tip-red-background');
                            }
                        } else  {
                            if (options.data.retrievalMethod != 'Formula') {
                                container.addClass('tip-yellow-background');
                            }
                        }
                    }
                }
            },
            {
                "alignment":    'center',
                "dataField":    "retrievalMethod",
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.RETRIEVAL_METHOD,
                "lookup":       {
                    "dataSource":  this.retrievalMethods,
                    "valueExpr":   "Method",
                    "displayExpr": "Method"
                },
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'deviceId',
            //     "caption":   lang.DEVICE_ID
            // },
            {
                "alignment":    'center',
                "dataField":    'toleranceMin',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TOLERANCE_MIN
            },
            {
                "alignment":    'center',
                "dataField":    'toleranceMax',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang.TOLERANCE_MAX
            },
            {
                "alignment":    'center',
                "dataField":    'formula',
                "caption":      lang.FORMULA,
                "cssClass":     'readonly',
                "allowEditing": false,
                "minWidth":     300
            }
        ];
        return columns;
    }

    getCustomDataCalcGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getCustomDataCalcGridColumns(this.vari ? this.vari[0] : {});
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit'
        };
        gridConfig['selection'] = { "mode": 'single' };
        gridConfig['editing'] =  { "mode": 'cell' };
        gridConfig.onContentReady = ( e ) => {
            var dataGrid = getGridInstance(this.customDataCalcGridContainer);
            self.customDataCalcGridInstance = e.component;
        };
        gridConfig['onEditorPreparing'] = (e) => {
            if (e.row && e.row.data) {
                e.component.selectRowsByIndexes([ e.row.dataIndex ]);
                if (e.row.data.retrievalMethod == "Formula") {
                    if (e.dataField == "measure") {
                        e.editorOptions.readOnly = true;
                    }
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
        };

        gridConfig['onRowUpdated'] = (e) => {
            self.editCustomDataRow = true;
            this.evaluateFormula();
        };

        // gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        // gridConfig.onToolbarPreparing = (e) => {
        //     getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        // };

        return gridConfig;
    }

    cancelCustomDataChanges() {
        this.customDataCalcGridData = angular.copy(this.currentCustomGrid);
        this.editCustomDataRow = false;
    }

    showWarnForToleranceOutOfRange() {
        let rows = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer );
        for (let index = 0; index < this.customDataCalcGridData.length ; index++) {
            let row = this.customDataCalcGridData[index];
            if (row.measure && row.toleranceMin && row.toleranceMax) {
                if (Number(row.measure) < Number(row.toleranceMin) || Number(row.measure) > Number(row.toleranceMax)) {
                    let warningMessage = this.vari[0].ONE_OR_MORE_CUSTOM_DATA_CALCULATIONS_ARE_NOT_WITHIN_TOLERANCE;
                    warningMessage = warningMessage.replace("%1%", rows[0].critCode);
                    return this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK)
                        .then(res => res == this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        }
        return Promise.resolve(true);
    }

    saveCustomDataChanges() {
        this.showWarnForToleranceOutOfRange().then(continueSaving => {
            if (continueSaving) {
                getGridInstance(this.customDataCalcGridContainer).saveEditData().then(() => {
                    this.saveCustomDataToDb();
                });
            }
        });
    }

    saveCustomDataToDb() {
        let rows = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer );
        let customDataCalc = {};
        customDataCalc.customGrid = this.customDataCalcGridData;
        let gridString = JSON.stringify(customDataCalc);
        let ipNumCustomDataCalc = this.currentIpNumCustomData ? this.currentIpNumCustomData : null;
        if (ipNumCustomDataCalc) {
            ipNumCustomDataCalc.customDataCalc = gridString;
        }
        let params = {
            "ipNumCustDataCalc": ipNumCustomDataCalc,
            "businessUnit":      this.userData.businessUnit
        };
        this.ipInspectService.saveIpNumCustomDataCalcHist(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.currentIpNumCustomData = data.ipNumCustDataCalcHist;
                let customData = data.ipNumCustDataCalcHist.customDataCalc;
                let gridData = JSON.parse(customData).customGrid;
                var i = 0;
                if (gridData && gridData.length > 0) {
                    gridData.sort((a, b)=>{
                        if (a.displayOrder < b.displayOrder) {
                            return -1;
                        }
                        if (a.displayOrder > b.displayOrder) {
                            return 1;
                        }
                        return 0;
                    });
                }
                for (;i < gridData.length;i++) {
                    if (gridData[i].finalChekbox == "T") {
                        gridData[i].toleranceMin = rows[0].specMin;
                        gridData[i].toleranceMax = rows[0].specMax;
                    } else {
                        gridData[i].measure = gridData[i].measure ? gridData[i].measure : "";
                    }
                }
                this.customDataCalcGridData = gridData;
                this.currentCustomGrid = angular.copy(this.customDataCalcGridData);
                this.editCustomDataRow = false;
            }
        });
    }

    disableCustomButton() {
        let dataGrid = getGridInstance( this.ipInspectInspectionGridContainer );
        if (dataGrid) {
            let row = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer );
            if (row && row.length > 0) {
                return !(row[0].measurementType == 'V' && row[0].toleranceType == 'C');
            } else {
                return true;
            }
        } else {
            return true;
        }
    }

    customDataCalc() {
        this.editCustomDataRow = false;
        this.customDataCalcGridData = [];
        this.currentCustomGrid = angular.copy(this.customDataCalcGridData);
        let rows = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer );
        this.critCodeDesc = rows[0].critDesc;
        let params = {
            "ipNumResultPk": rows[0].ipNumResultPk,
            "businessUnit":  rows[0].businessUnit
        };
        this.ipInspectService.getCustomDataCalcRunTimeData(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.customData) {
                this.currentIpNumCustomData = data.customData;
                let customData = data.customData.customDataCalc;
                let gridData = JSON.parse(customData).customGrid;
                var i = 0;
                if (gridData && gridData.length > 0) {
                    gridData.sort((a, b)=>{
                        if (a.displayOrder < b.displayOrder) {
                            return -1;
                        }
                        if (a.displayOrder > b.displayOrder) {
                            return 1;
                        }
                        return 0;
                    });
                }
                for (;i < gridData.length;i++) {
                    if (gridData[i].finalChekbox == "T") {
                        gridData[i].measure = rows[0].measure;
                        gridData[i].toleranceMin = rows[0].specMin;
                        gridData[i].toleranceMax = rows[0].specMax;
                    } else {
                        gridData[i].measure = gridData[i].measure ? gridData[i].measure : "";
                    }
                    gridData[i].minimumDecimalPrecision = rows[0].minimumDecimalPrecision == null ? 2 : rows[0].minimumDecimalPrecision;
                }
                this.customDataCalcGridData = gridData;
                this.numOfCustomRows = this.customDataCalcGridData.length;
                this.currentCustomGrid = angular.copy(this.customDataCalcGridData);
                angular.element('#ipCustomModal').modal('show');
            }
        });
    }

    customModalClickOk() {
        if (this.editCustomDataRow) {
            let warningMessage = this.vari[0].SAVE_DATA_WARNING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        } else {
            let rows = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer );
            let finalRow = {};
            var i = 0;
            for (;i < this.customDataCalcGridData.length ; i++) {
                if (this.customDataCalcGridData[i].finalChekbox == "T") {
                    finalRow = this.customDataCalcGridData[i];
                }
            }
            let prevMeasure = rows[0].measure;
            rows[0].measure = finalRow && finalRow.measure ? finalRow.measure : rows[0].measure;
            if (rows[0].measure && rows[0].measure != prevMeasure) {
                this.dataModified();
                this.calculatePassFailQty(rows[0]);
                this.criteriaStatusUpdateForCustomData(rows[0]);
            }
            angular.element('#ipCustomModal').modal('hide');
        }
    }

    goBackCustom() {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer );
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                if (rowIndex != 0) {
                    rowIndex = rowIndex - 1;
                    dataGrid.selectRowsByIndexes([ rowIndex ]);
                }
            }
        }
    }

    goForwardCustom() {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer );
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                if (rowIndex != (rows.length - 1)) {
                    rowIndex = rowIndex + 1;
                    dataGrid.selectRowsByIndexes([ rowIndex ]);
                }
            }
        }
    }

    goFirstCustom() {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer );
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let rowIndex = 0;
            dataGrid.selectRowsByIndexes([ rowIndex ]);
        }
    }

    goLastCustom() {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer );
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let rowIndex = rows.length - 1;
            dataGrid.selectRowsByIndexes([ rowIndex ]);
        }
    }

    disableForwardCustom() {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer );
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                return (rowIndex == rows.length - 1);
            }
            return true;
        } else {
            return true;
        }
    }

    disableBackCustom() {
        let dataGrid = getGridInstance( this.customDataCalcGridContainer );
        if (dataGrid) {
            let rows = dataGrid.getVisibleRows();
            let keys = dataGrid.getSelectedRowKeys();
            if (keys && keys.length > 0) {
                let rowIndex = dataGrid.getRowIndexByKey(keys[0]);
                return (rowIndex == 0);
            }
            return true;
        } else {
            return true;
        }
    }

    evaluateFormula() {
        for (let item in this.customDataCalcGridData) {
            if (!this.isNullOrEmpty(this.customDataCalcGridData[item].formula)) {
                let identifierValues = {};
                this.customDataCalcGridData.forEach(element => {
                    identifierValues[element.identifier] = element.measure ? Number(element.measure) : 0;
                });
                let currentFormula = this.customDataCalcGridData[item].formula;
                for (let key in identifierValues) {
                    currentFormula = currentFormula.split(key).join(identifierValues[key]);
                }
                this.customDataCalcGridData[item].measure = eval(currentFormula);
            }
        }
        getGridInstance(this.customDataCalcGridContainer).refresh();
    }

    disableMachineButton(whereFrom) {
        if (whereFrom == 'inspCriteria') {
            let dataGrid = getGridInstance( this.ipInspectInspectionGridContainer );
            if (dataGrid && this.disableCustomButton()) {
                let row = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer );
                if (row && row.length > 0 && this.domain.ipSelectRow) {
                    return !(row[0].machineCapable == 'T' && this.domain.ipSelectRow.inspStatus == 'S');
                } else {
                    return true;
                }
            } else {
                return true;
            }
        } else if (whereFrom == 'customDataCalc') {
            let dataGrid = getGridInstance(this.customDataCalcGridContainer);
            if (dataGrid) {
                let rows = gridGetSelectedRowsDataAll(this.customDataCalcGridContainer);
                if (rows && rows.length > 0) {
                    return (rows[0].retrievalMethod == 'Formula' || rows[0].retrievalMethod == 'Entry');
                } else {
                    return true;
                }
            } else {
                return true;
            }
        }
    }

    machine(whereFrom) {
        angular.element("#ipMachineModal").modal('show');
        this.customDataMachineFunctioning = false;
        this.isInPollingMode = false;
        this.isInAutoAcceptMode = false;
        var inspRows = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer );
        this.machineVariableActual = null;
        if (whereFrom == 'inspCriteria') {
            this.currentCritCodeMachineDataRetrievalMethod = inspRows ? inspRows[0].machineDataRetrievalMethod : 'S';
            this.currentCritCodeDeviceId = inspRows ? inspRows[0].machineDataDeviceId : "";
        } else if (whereFrom == 'customDataCalc') {
            this.customDataMachineFunctioning = true;
            let rows = gridGetSelectedRowsDataAll( this.customDataCalcGridContainer );
            if (rows) {
                switch (rows[0].retrievalMethod) {
                    case "Formula":
                        this.currentCritCodeMachineDataRetrievalMethod = 'F';
                        break;
                    case "Static":
                        this.currentCritCodeMachineDataRetrievalMethod = 'S';
                        break;
                    case "Polling":
                        this.currentCritCodeMachineDataRetrievalMethod = 'P';
                        break;
                    case "Entry":
                        this.currentCritCodeMachineDataRetrievalMethod = 'E';
                        break;
                    default:
                        this.currentCritCodeMachineDataRetrievalMethod = '';
                        break;
                }
                this.currentCritCodeDeviceId = rows[0].deviceId ? rows[0].deviceId : (inspRows[0].machineDataDeviceId ?
                    inspRows[0].machineDataDeviceId : "");
            }
        }
    }

    disableMachineDataPromptOk() {
        return this.currentCritCodeDeviceId == "" || this.currentCritCodeDeviceId == null
            || (this.customDataMachineFunctioning && !this.machineVariableActual);
    }

    machineDataPromptClickOk() {
        angular.element("#ipMachineModal").modal('hide');
        if (this.customDataMachineFunctioning) {
            this.customDataCalcGridData[this.customDataCalcIndex].measure = this.machineVariableActual;
            getGridInstance(this.customDataCalcGridContainer).saveEditData().then(() => {
                this.evaluateFormula();
            });
            this.isInPollingMode = false;
        } else {
            this.initiateMachineFunction();
        }
    }

    initiateMachineFunction() {
        if (this.vari[0].GET_REQUEST_URL_PREFIX && this.vari[0].GET_REQUEST_URL_PREFIX != null) {
            let url = this.vari[0].GET_REQUEST_URL_PREFIX;
            let rows = gridGetSelectedRowsDataAll( this.ipInspectInspectionGridContainer );
            if (rows && rows.length > 0) {
                let params = {
                    "deviceId":      this.currentCritCodeDeviceId,
                    "testName":      rows[0].machineDataTestName,
                    "orderNumber":   this.domain.ipSelectRow.workOrder,
                    "operationCode": this.domain.ipSelectRow.operationCode,
                    "stepOrder":     this.domain.ipSelectRow.stepOrder,
                    "stepOrderSub":  this.domain.ipSelectRow.stepOrderSub,
                    "serialNumber":  rows[0].serialNumber
                };
                let index;
                if (this.customDataMachineFunctioning) {
                    let rows = gridGetSelectedRowsDataAll( this.customDataCalcGridContainer );
                    index = this.customDataCalcGridData.findIndex(row => row.identifier == rows[0].identifier);
                    this.customDataCalcIndex = index;
                } else {
                    index = this.selectedRowIndex;
                }
                if (this.currentCritCodeMachineDataRetrievalMethod == 'S') {
                    this.machineFunction(url, params, index);
                } else if (this.currentCritCodeMachineDataRetrievalMethod == 'P') {
                    this.isInPollingMode = true;
                    this.machineFunction(url, params, index);
                } else if (this.currentCritCodeMachineDataRetrievalMethod == 'A') {
                    this.isInAutoAcceptMode = true;
                    this.autoAcceptMachineStartIndex = this.selectedRowIndex;
                    this.machineFunction(url, params, index);
                }
            }
        } else {
            return;
        }
    }

    machineFunction(url, params, index) {
        if (this.isInAutoAcceptMode) {
            if ((this.isNullOrEmpty(this.ipInspectInspectionGridData[index].measue)
            && this.ipInspectInspectionGridData[index].machineDataRetrievalMethod == 'A')
            || this.autoAcceptMachineStartIndex == index) {
                params.deviceId = this.ipInspectInspectionGridData[index].machineDataDeviceId;
                params.testName = this.ipInspectInspectionGridData[index].critCode;
            } else {
                index += 1;
                if (index == this.ipInspectInspectionGridData.length) {
                    index = 0;
                }
                if (index == this.autoAcceptMachineStartIndex) {
                    return;
                }
                this.machineFunction(url, params, index);
                return;
            }
        }

        this.dataService.getInspectMachineFuncResponse(url, params).then(data=>{
            if (data.message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.value) {
                    if (this.isInPollingMode || this.isInAutoAcceptMode
                        || this.currentCritCodeMachineDataRetrievalMethod == 'S') {
                        if (this.customDataMachineFunctioning) {
                            this.machineVariableActual = data.value;
                        } else {
                            this.ipInspectInspectionGridData[index].measure = data.value;
                        }
                        if (this.isInAutoAcceptMode) {
                            this.ipInspectInspectionGridData[index].machineDataChanged = true;
                        }
                        if (!this.isInPollingMode) {
                            if (this.customDataMachineFunctioning) {
                                this.editCustomDataRow = true;
                            } else {
                                this.dataModified();
                            }
                        }
                    }
                    if (this.isInPollingMode) {
                        this.timeout(() => {
                            if (this.isInPollingMode) {
                                this.machineFunction(url, params, index);
                            }
                        }, 500);
                    }
                    if (this.isInAutoAcceptMode) {
                        index += 1;
                        if (index == this.ipInspectInspectionGridData.length) {
                            index = 0;
                        }
                        if (index != this.autoAcceptMachineStartIndex) {
                            this.machineFunction(url, params, index);
                        }
                    }
                }
            }
        });
    }

    hideAcceptForMachine() {
        return !(this.isInPollingMode);
    }

    acceptPolingValueForMachineFunction() {
        if (this.customDataMachineFunctioning) {
            this.editCustomDataRow = true;
        } else {
            this.dataModified();
        }
        this.isInPollingMode = false;
    }

    expandInstructions () {
        this.instructionsExpanded = true;
        this.instructionEditorHeight = 700;
        this.resultEditorHeight = 0;
    }

    contractInstructions () {
        this.instructionsExpanded = false;
        this.instructionEditorHeight = 267;
        this.resultEditorHeight = 133;
    }

    expandResultRemarks() {
        this.resultRemarksExpanded = true;
        this.resultEditorHeight = 700;
    }

    contractResultRemarks() {
        this.resultRemarksExpanded = false;
        this.resultEditorHeight = 133;
    }

    getEditorConfigForIns() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
        };
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.selectedCriteria.instructions',
            "readOnly": 'true',
            "disabled": 'false',
            "height":   'vm.instructionEditorHeight'
        };
        return editorConfig;
    }

    getEditorConfigForResult() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.changedMemotext();
                }
            });
        };
        editorConfig.readOnly = '!vm.getResultTextEditingState()';
        editorConfig.bindingOptions = {
            "value":    'vm.selectedCriteria.result',
            "readOnly": '!vm.getResultTextEditingState()',
            "disabled": 'false',
            "height":   'vm.resultEditorHeight'
        };
        editorConfig.onInitialized = (e) => {
            self.resultEditor = e.component;
        };
        return editorConfig;
    }

    getResultTextEditingState() {
        return this.canEditIP() && !(this.domain.inspectDetails.ipRec.inspStatus == 'C' && this.domain.inspectDetails.ipPwadmin.editClosedInsp == 'F');
    }

    dataModified() {
        this.domain.setFlagChange(true);
        if (this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.lockedSn != this.domain.inspectDetails.ipRec.ipsn) {
            super.lockRecord(this.domain.inspectDetails.ipRec.ipsn);
        }
    }

    setScreenViewOnly() {
        let gridInstance = getGridInstance( this.ipInspectInspectionGridContainer );
        if (gridInstance) {
            gridInstance.option("editing.allowUpdating", false);
        }
        this.ipInspectInspectiongridCanEdit = false;
        this.faiAttachSettings.isViewOnly = true;
        this.resultRemarksAttachSettings.isViewOnly = true;
        this.instructionEditAttachSettings.isViewOnly = true;
    }

    openSkillLevelOverride() {
        if (this.selectedCriteria) {
            this.findFormLoaded.skillLevelOverrideModal = true;
            this.timeout(() => {
                openSkillLevelOverride(this, 'IP_RESULT', 'IP', this.selectedCriteria.pk);
            }, 0);
        }
    }

    machineModalClickCancel() {
        this.isInPollingMode = false;
    }

    calculateCellValueForDefectCode(defectCode, businessUnit) {
        if (!this.isNullOrUndefined(this.inspectionData.defectCodeList)) {
            let defectCodeData = this.inspectionData.defectCodeList.filter(item => item.defectCode == defectCode);
            return defectCodeData[0] ? (defectCodeData[0].defectCode + (defectCodeData[0].defLongDesc ? ' - ' + defectCodeData[0].defLongDesc : '')) : '';
        }
    }

    openRecordMeasurementPopUp(rowIndex) {
        let dataGrid = getGridInstance(this.ipInspectInspectionGridContainer);
        let row = dataGrid.getVisibleRows()[rowIndex];
        this.findFormLoaded.critRecordMeasurement = true;
        this.timeout(() => {
            openCritRecMeasurementPopUp(this, "IP", row.data.attachment, JSON.parse(row.data.charDimProperties));
        }, 0);
    }

    recordMeasurementPopUpOkClicked(value, charDimProperties) {
        if (value != this.selectedCriteria.measure) {
            this.selectedCriteria.measure = value != null ? value : null;
            this.setHasChanged();
            this.dataModified();
            this.calculatePassFailQty(this.selectedCriteria);
        }
        if (this.selectedCriteria.charDimProperties != charDimProperties) {
            this.selectedCriteria.charDimProperties = charDimProperties;
            this.dataModified();
        }
    }

    loadActionCodes() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "RStatus":      "A",
        };
        return this.ipInspectService.listActionCodes(params).then(data => {
            let message = data.message;
            if (message) {
                this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.actionList = data.actionCodeList;
                this.actionList.push("");
                this.actionList.sort();
            }
        });
    }

    loadFindings() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "RStatus":      "A"
        };
        return this.ipInspectService.listFindingCodes(params).then(data => {
            let message = data.message;
            if (message) {
                this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.findingList = data.findingCodeList;
                this.findingList.push("");
                this.findingList.sort();
            }
        });
    }
    showWarningMessageAndUpdateValue(e, args, self, key) {
        $log.info( 'onValueChanged', args );
        if (self.ipType.alwPfEdAftMeas == 'P') {
            self.warningMessage = self.getVariMessage("PASS_FAIL_CRITERIA_CODE_SHOULD_ONLY_BE_CHANGED_VIA_THE_ENTRY_OF_A_VARIABLE_VALUE_SOFT_WARNING");
            self.warningMessage = self.warningMessage.replace("%1%", e.row.data.critCode);
            self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (self.ipType.alwPfEdAftMeas == 'M') {
            self.warningMessage = self.getVariMessage("PASS_FAIL_CRITERIA_CODE_SHOULD_ONLY_BE_CHANGED_VIA_THE_ENTRY_OF_A_VARIABLE_VALUE");
            self.warningMessage = self.warningMessage.replace("%1%", e.row.data.critCode);
            self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == self.enums.MESSAGE_DIALOG_BOX.YES) {
                    e.row.data[key] = args.value;
                    self.dataModified();
                    self.setHasChanged();
                    for (let i = 0; i < self.ipInspectInspectionGridData.length; i++) {
                        if (self.ipInspectInspectionGridData[i].pk == e.row.data.pk) {
                            self.ipInspectInspectionGridData[i][key] = args.value;
                            self.criteriaStatusUpdate(self.ipInspectInspectionGridData[i]);
                            self.attributeUpdate(self.ipInspectInspectionGridData[i]);
                        }
                    }
                }
            });
        }
    }
    warningMessageShow() {
        if (this.inspectionData.ipTypeObj.alwPfEdAftMeas == 'P') {
            this.warningMessage = this.getVariMessage("PASS_FAIL_CRITERIA_CODE_SHOULD_ONLY_ONLY_BE_CHANGED_VIA_THE_ENTRY_OF_A_VARIABLE_VALUE_SOFT_WARNING");
            this.warningMessage = this.warningMessage.replace("%1%", this.getVariMessage("ARMAN"));
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then( response =>{
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    return false;
                }
            });
        } else if (this.inspectionData.ipTypeObj.alwPfEdAftMeas == 'M') {
            this.warningMessage = this.getVariMessage("PASS_FAIL_CRITERIA_CODE_SHOULD_ONLY_ONLY_BE_CHANGED_VIA_THE_ENTRY_OF_A_VARIABLE_VALUE");
            this.warningMessage = this.warningMessage.replace("%1%", this.getVariMessage("ANIS"));
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    return true;
                } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                    return false;
                }
            });
        }
    }
}

export default IpInspectInspectController;
