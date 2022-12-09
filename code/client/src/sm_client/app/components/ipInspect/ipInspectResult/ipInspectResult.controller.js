// LINT_TAG 1A3E6E1EBF5541D1503816CA23906238B8C3274BEDD6FBA9ED95BE26C54C1BEA
'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, gridGetSelectedRowsData } from '../../grid/grid.controller';
import lodash from 'lodash';
import { openOperationFindForm } from '../../common/operationFindForm/operationFindForm.controller';
import { openMemoTextFindForm } from '../../common/memoTextFindForm/memoTextFindForm.controller';
import { openStandaloneSpcPastResultsDetails } from '../../statisticalProcessControl/spcProcess/spcPastResults/spcPastResultsDetails/spcPastResultsDetailsStandalone.controller';
import { runClockOff } from '../../common/sfeClock/sfeClock.controller';
import { openUidForm } from '../../common/uidForm/uidForm.controller';
import { openZoomMemoForm } from '../../common/zoomMemoForm/zoomMemoForm.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import { downloadFileFromServer } from '../../common/downloadFile/downloadFile.controller';

class IpInspectResultController extends IpInspectController {
    constructor ( ipInspectResultService, dataService, $state, ipinspectdomain, $stateParams, $q, $scope, $compile, $location, $timeout, restService, tcDetailService, messageDialogBoxService, notificationService ) {
        super( 'ipInspectResult', dataService, ipinspectdomain, ipInspectResultService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, notificationService );

        this.domain = ipinspectdomain;
        this.restService = restService;
        this.state = $state;
        this.$scope = $scope;
        this.$compile = $compile;
        this.timeout = $timeout;

        this.ipInspectResultService = ipInspectResultService;
        this.tcDetailService = tcDetailService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.fromState = this.$state.previousState.name;
        this.ipInspectResultGridContainer = this.enums.IP_RESULT_TRACEABLE_CONTAINER;
        this.ipInspectResultNonTraceGridContainer = 'ipInspectResultNonTraceGridContainer';
        this.selectCriteriaGridContainer = 'selectCriteriaGridContainer';
        this.createNcPromptGridContainer = 'createNcPromptGridContainer';
        this.ncTypeListGridContainer = 'ncTypeListGridContainer';
        this.traceableHistoryListGridContainer = 'traceableHistoryListGridContainer';
        this.traceableRecord = false;
        this.modalContinue = () => null;
        this.modalNo = () => null;
        this.allowPrintLabel = false;
        this.inspectionViewOnly = false;
        this.serializedRecord = false;
        this.isCreateNcDisable = false;
        this.originalInspectorRemarks = "";
        this.currentInspectorRemarks = "";
        this.findFormLoaded = {};
        this.totalNcQtyInLinkedNC = 0;
        this.disableIpCompletionButtons = false;
        this.quantities = {
            "openQuantity":       0,
            "qtyAcceptedChanged": 0,
            "qtyScrapChanged":    0,
            "qtyMrbChanged":      0,
            "qtyAcceptedNew":     0,
            "qtyScrapNew":        0,
            "qtyMrbNew":          0
        };
        this.attachmentBarSetup();
        this.activate();
        this.getData();
        //this.bindDataToScreen();
        this.getTotalNcQtyForLinkedNC();
        this.getSnSetup();
        this.getPwadmin();
        this.initGrids();
        this.ncExists = false;
        this.serialList = [];
        this.failedCriteria = [];
        this.criteriaSelectGridData = [];
        this.ncTypeListGridData = [];
        this.failedCritList = [];
        this.selectedCriteria = [];
        this.openNcList = [];
        this.hasSelected = false;
        this.ipInspectResultgridCanEdit = (this.canEditIP() && this.domain.inspectDetails.ipRec.inspStatus == 'C' && this.domain.inspectDetails.ipPwadmin.editClosedSerial === 'T');
        this.ipInspectResultGridConfig = this.getIpInspectResultGridConfig( this.vari[0] );
        this.ipInspectResultGridData = [];
        this.ipInspectResultNonTracegridCanEdit = false;
        this.ipInspectResultNonTraceGridConfig = this.getIpInspectResultNonTraceGridConfig( this.vari[0] );
        this.ipInspectResultNonTraceGridData = [];
        this.tOpen = false;
        this.tScrap = false;
        this.tNcr = false;
        this.tAccept = false;
        this.canCreateConfig = true;
        this.uidEnabled = false;

        this.faiPartTypes = [ { "id": 'D', "name": this.vari[0].DETAIL }, { "id": 'A', "name": this.vari[0].ASSEMBLY } ];
        this.faiFaiTypes = [ { "id": 'P', "name": this.vari[0].PARTIAL }, { "id": 'F', "name": this.vari[0].FULL } ];
        this.saveFai = false;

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

        $scope.$on( 'IP_RECORD_CHANGED', function () {
            self.unlockIP( false );
            self.getData();
        } );

        $scope.$on( 'IP_RECORD_SAVE', function () {
            self.saveIpRecord();
        } );

        $scope.$on( 'IP_RECORD_CANCEL', function () {
            self.resetToOrig();
        } );

        this.instructionRemarksEdited = () => {
            this.updateInstructionRemarks();
        };
        this.ignoreActionItemValidationWhenCompleting = false;
    }

    initGrids () {
        this.selectBOMPartRevContainer = this.enums.SELECT_BOM_PART_REVISION_CONTAINER;
        this.selectBOMPartRev = this.enums.SELECT_BOM_PART_REVISION;
        this.bomPartRevGridConfig = this.getBomPartRevisionGrid( this.vari[0] );
    }

    activate () {
        super.activate();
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
                if ( event ) {
                    //Need to show warning when user wants to navigate to different screen without saving
                    if ( this.domain.getFlagChange() ) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        this.warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        angular.element( '#warnOnUnSavedData' ).modal( 'show' );
                        break;
                    }
                }
                super.cleanup();
                let goingTo = super.getGoingToState();
                $log.info( "goingtostate=", goingTo );
                if (this.inspectionData && this.inspectionData.ipRec && this.inspectionData.ipRec.ipsn > 0) {
                    this.unlockIP( false );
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
        angular.element( '#warnOnUnSavedData' ).modal( 'hide' );
        if ( this.goingToStateWithoutSaving ) {
            cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                this.$state.go( this.goingToStateWithoutSaving, {} );
            });
        }
    }

    getData () {
        if ( this.domain.ipSelectRow && this.domain.ipSelectRow.ipRecordPk && !this.domain.getIsStateFromIpUIConfig() ) {
            var self = this;
            this.getInspectionData().then( data => {
                $log.info( "getData: ", data );
                self.traceableRecord = ( self.domain.inspectDetails.serialList && self.domain.inspectDetails.serialList.length > 0 ) ? true : false; //to decide which is traceable
                if ( self.traceableRecord ) {
                    for ( let i = 0; i < self.domain.inspectDetails.serialList.length; i++ ) {
                        if ( self.domain.inspectDetails.serialList[i].serialNum ) {
                            self.serializedRecord = true; // are we serialized?
                            break;
                        }
                    }
                }
                this.getIpInspectorMemo();
                this.calculateOpenQuantity();
                self.inspectionData = self.domain.inspectDetails;
                this.specificCriteriaDTOList = this.inspectionData.specificCriteriaDTOList;
                this.serialList = this.inspectionData.serialList;
                this.ipInspectResultGridData = this.serialList;
                this.ipInspectResultNonTraceGridData = this.inspectionData.linkedNcRecords;
                self.allowPrintLabel = self.inspectionData.ipTypeObj.labelSn === 1 && this.domain.inspectDetails.ipRec.dateCompleted;
                this.bindDataToScreen();
                this.inspectorRemarksAttachSettings.attachmentGrp = self.inspectionData.ipRec.attachmentGrp;
                this.getTotalNcQtyForLinkedNC();
                this.ipInspectResultgridCanEdit = (this.canEditIP() && this.domain.inspectDetails.ipRec.inspStatus == 'C' && this.domain.inspectDetails.ipPwadmin.editClosedSerial === 'T');
                this.checkNcWorkFlowValidation();
                this.checkToDisableIpCompletionButtons();
            } );
        }
    }

    async checkToDisableIpCompletionButtons() {
        let partNumber = lodash.get(this.inspectionData, 'ipRec.partNumber');
        let businessUnit = lodash.get(this.inspectionData, 'ipRec.businessUnit');
        let holdItemMasterData = await this.getItemMasterHoldData(partNumber, businessUnit);
        this.disableIpCompletionButtons = !this.isNullOrUndefined(holdItemMasterData)
            && holdItemMasterData.partIsOnHold == 'T'
            && holdItemMasterData.holdCompleteInspect == 'T';
        this.timeout(() => {}, 0);
    }

    getIpInspectResultGridConfig ( lang ) {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ipInspectResultService.getDispositionListColumns( lang, this, this.$scope, this.$compile );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode":          'cell',
            'allowUpdating': (self.canEditIP() && self.domain.inspectDetails.ipRec.inspStatus == 'C' && self.domain.inspectDetails.ipPwadmin.editClosedSerial === 'T'),
            'allowDeleting': false,
            'allowAdding':   false,
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e, true );
            var dataGrid = e.component;
            var lastSelectedRow = self.ipResultTransRow;
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 && lastSelectedRow == null ) {
                e.component.selectRowsByIndexes( 0 );
                if ( e.component.getSelectedRowsData( 0 )[0] ) {
                    e.component.selectRowsByIndexes( 0 );
                    //self.setHeaderInfo(e.component.getSelectedRowsData(0)[0], this.parentScope);
                    self.ipResultTransRow = e.component.getSelectedRowsData( 0 )[0];
                    self.updateUidEnabled();
                }
            } else if ( keys.length < 1 && lastSelectedRow ) {
                e.component.selectRowsByIndexes( e.component.getRowIndexByKey( lastSelectedRow ) );
            }
            self.multipleSelected = e.component.getSelectedRowsData().length;
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    let rowData = e.data;
                    if (rowData && rowData.childNcsn) {
                        self.$state.go("app.nonconformance.ncidentification", { "ncsn": rowData.childNcsn, "stateToReturn": this.$state.current.name });
                    }
                } else {
                    if ( e.key ) {
                        self.ipResultTransRow = e.key;
                        e.component.selectRows(e.key, false);
                    }
                }
            }
        };
        gridConfig.onSelectionChanged = ( selectedRows ) => {
            self.canCreateConfig = self.canCreateConfiguration( selectedRows.selectedRowsData );
            self.updateUidEnabled();
        };
        gridConfig.onRowUpdated = (e) => {
            $log.info("onRowUpdated", e);
            self.setHasChanged();
        };

        return gridConfig;
    }

    getIpInspectResultNonTraceGridConfig ( lang ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ipInspectResultService.getIpResultLinkedNcGridColumns( lang );
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                let rowData = e.data;
                if (rowData && rowData.ncsn) {
                    this.$state.go("app.nonconformance.ncidentification", { "ncsn": rowData.ncsn, "stateToReturn": this.$state.current.name });
                }
            }
        };
        return gridConfig;
    }

    updateUidEnabled () {
        let dataGrid = getGridInstance(this.ipInspectResultGridContainer);
        let rows = dataGrid.getSelectedRowsData();
        if (rows.length === 0) {
            this.uidEnabled = false;
            return;
        }
        for (let row of rows) {
            if (!row.serialNum) {
                this.uidEnabled = false;
                return;
            }
        }
        this.uidEnabled = true;
    }

    getBomPartRevisionGrid ( lang ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ipInspectResultService.getBomPartRevListColumns( lang, this.$scope, this.$compile );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
                this.BOMPartRevRowSelectedData = e.component.getSelectedRowsData( 0 )[0];
                if ( this.multipleTCBom ) {
                    this.configurationPartRev = this.BOMPartRevRowSelectedData.ulPartRev;
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.BOMPartRevRowSelectedData = e.data;
                if ( this.multipleTCBom ) {
                    this.configurationPartRev = this.BOMPartRevRowSelectedData.ulPartRev;
                }
            }
        };
        return gridConfig;
    }

    nonOpenAllowed () {
        let dataGrid = getGridInstance(this.ipInspectResultGridContainer);
        if (dataGrid) {
            for (let row of dataGrid.getSelectedRowsData()) {
                if (row.mrpStatus != 'O') {
                    return false;
                }
            }
            return true;
        }
    }

    openAllowed () {
        let dataGrid = getGridInstance(this.ipInspectResultGridContainer);
        if (dataGrid) {
            for (let row of dataGrid.getSelectedRowsData()) {
                if (!row.mrpStatus || (row.mrpStatus == 'O') || (row.mrpStatus == 'N' && row.childNcsn)) {
                    return false;
                }
            }
            return true;
        }
    }

    calculateOpenQuantity () {
        let totRem = this.getNum( this.domain.inspectDetails.ipRec.qtyAccepted );
        totRem += this.getNum( this.domain.inspectDetails.ipRec.qtyScrap );
        totRem += this.getNum( this.domain.inspectDetails.ipRec.qtyMrb );
        totRem += this.getNum( this.quantities.qtyAcceptedChanged );
        totRem += this.getNum( this.quantities.qtyScrapChanged );
        totRem += this.getNum( this.quantities.qtyMrbChanged );
        this.quantities.openQuantity = this.getNum( this.domain.inspectDetails.ipRec.lotQty ) - totRem;
    }

    getNum ( val ) {
        val = +val || 0;
        return val;
    }

    getIpInspectorMemo () {
        if ( this.domain.inspectDetails.ipRec.lotResultMtsn ) {
            let ipParams = {
                "businessUnit": this.domain.inspectDetails.ipRec.businessUnit,
                "moduleType":   'IP',
                "rStatus":      'A',
                "mtsn":         this.domain.inspectDetails.ipRec.lotResultMtsn
            };
            this.dataService.getMemoText( ipParams ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    if ( data.data ) {
                        this.currentInspectorRemarks = data.data.text;
                        this.originalInspectorRemarks = angular.copy(this.currentInspectorRemarks);
                    }
                }
            } );
        } else {
            this.currentInspectorRemarks = "";
            this.originalInspectorRemarks = "";
        }
    }

    bindDataToScreen () {
        this.loadUILayout();
    }

    loadUILayout () {
        if (this.iptypeparamsdomain && this.isFromIpUiConfig) {
            this.myType =  this.iptypeparamsdomain.selectedListRow ? this.iptypeparamsdomain.selectedListRow : null;
        } else {
            this.myType = this.domain.getIsStateFromIpUIConfig() ? this.domain.ipType : this.domain.inspectDetails ? this.domain.inspectDetails.ipTypeObj : null;
        }
        this.defaultUiFields();
        this.formatDate();
        this.assignViewDataSources( this.traceableRecord );
        if (this.inspectionData && this.inspectionData.ipRec && this.inspectionData.ipRec.ipsn > 0) {
            if (this.canEditIP()) {
                //Check the lock status, Subscribe to lock status update if record is unlock, make screen ready only if locked
                this.checkRecordLockStatus(this.inspectionData.ipRec.ipsn).then( data => {
                    if (!this.objectIsEmpty(data)) {
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            angular.element('#warningMess').modal('show');
                        } else if ( data.isLocked && this.domain.lockedByOther) {
                            //Only two fields are editable in screen
                            this.setScreenViewOnly();
                            if (data.lockedBy != this.userData.loginId) {
                                this.warningMessage = this.generateRecordLockInfoMessage(data);
                                angular.element('#warningMess').modal('show');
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
    assignViewDataSources ( traceableRecord ) {
        this.combinedArrayofAllSection = [];

        var i = 0;
        if ( traceableRecord ) {
            for ( i = 0; i < this.traceableViewList.length; i++ ) {
                this.combinedArrayofAllSection = this.combinedArrayofAllSection.concat( this.traceableViewList[i] );
                this.assignUILayoutDataSources( this.traceableViewList[i] );
            }
        } else {
            for ( i = 0; i < this.nonTraceableViewList.length; i++ ) {
                this.combinedArrayofAllSection = this.combinedArrayofAllSection.concat( this.nonTraceableViewList[i] );
                this.assignUILayoutDataSources( this.nonTraceableViewList[i] );
            }
        }

        this.lookUpUIElementById = super.createAndLoadLookUpMap( this.combinedArrayofAllSection );
        super.setScreenViewOnly( this.combinedArrayofAllSection );
    }

    assignViewList () {
        for ( var i = 0; i < this.viewList.length; i++ ) {
            this.combinedArrayofAllSection = this.combinedArrayofAllSection.concat( this.viewList[i] );
            this.assignUILayoutDataSources( this.viewList[i] );
        }
    }
    formatDate () {
        this.domain.inspectDetails.ipRec.dateInsp = this.domain.inspectDetails.ipRec.dateInsp ? this.frmtDateToDate(this.domain.inspectDetails.ipRec.dateInsp, true) : null;
        this.domain.inspectDetails.ipRec.dateCompleted = this.domain.inspectDetails.ipRec.dateCompleted ? this.frmtDateToDate(this.domain.inspectDetails.ipRec.dateCompleted, true) : null;
    }

    drilldownInspectedBy () {
        this.viewInfoDrilldown( this.domain.inspectDetails.ipRec.inspBy, this.vari[0].INSPECTED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }

    defaultUiFields () {
        //traceableview, has SN
        if ( this.traceableRecord ) {
            this.traceableViewList = [
                this.traceableView1 = [
                    {
                        "id":             "inspQuantity",
                        "elementType":    "number",
                        "displayLabelID": "INSPQTY",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSourceName": "domain.inspectDetails.ipRec",
                        "bindValue":      "lotQty",
                    },
                    {
                        "id":             "openQuantity",
                        "elementType":    "number",
                        "displayLabelID": "OPEN_QTY",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSourceName": "quantities",
                        "bindValue":      "openQuantity",
                    },
                    {
                        "id":             "AcceptedQuantity",
                        "elementType":    "number",
                        "displayLabelID": "QUANTITY_ACCEPTED",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSourceName": "domain.inspectDetails.ipRec",
                        "bindValue":      "qtyAccepted",
                    },
                    {
                        "id":             "scrapQuantity",
                        "elementType":    "number",
                        "displayLabelID": "QUANTITY_SCRAPPED",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSourceName": "domain.inspectDetails.ipRec",
                        "bindValue":      "qtyScrap",
                    },
                    {
                        "id":             "nonconformQuantity",
                        "elementType":    "number",
                        "displayLabelID": "QUANTITY_NCR",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSourceName": "domain.inspectDetails.ipRec",
                        "bindValue":      "qtyMrb",
                    },
                ],
                this.traceableView2 = [
                    {
                        "id":                "inspectStartDate",
                        "elementType":       "date",
                        "displayLabelID":    "DATE_INSP_STARTED",
                        "isVisible":         true,
                        "isReadOnly":        !this.canEditIP() || (this.domain.inspectDetails.ipRec.inspStatus === 'C' && this.domain.inspectDetails.ipPwadmin.editClosedInsp !== 'T') || this.domain.lockedByOther,
                        "ngChangeEventName": "setHasChanged",
                        "dataSourceName":    "domain.inspectDetails.ipRec",
                        "bindValue":         "dateInsp"
                    },
                    {
                        "id":             "inspectCompleteDate",
                        "elementType":    "date",
                        "displayLabelID": "DATE_INSP_COMPLETE",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSourceName": "domain.inspectDetails.ipRec",
                        "bindValue":      "dateCompleted"
                    },
                    {
                        "id":                      "inspectedBy",
                        "elementType":             "lowercaseinput",
                        "displayLabelID":          "INSPECTED_BY",
                        "isVisible":               true,
                        "isReadOnly":              !this.canEditIP() || this.domain.inspectDetails.ipRec.inspStatus == 'C' || this.domain.inspectDetails.ipPwadmin.allowEditInspectBy != 'T',
                        "dataSourceName":          "domain.inspectDetails.ipRec",
                        "bindValue":               "inspBy",
                        "ngChangeEventName":       "inspByChanged",
                        "isDrilldown":             true,
                        "drilldownClickEventName": "drilldownInspectedBy"
                    },
                    {
                        "id":                "countryOrigin",
                        "maxlength":         3,
                        "elementType":       "input",
                        "displayLabelID":    "COUNTRY_ORIGIN",
                        "isVisible":         true,
                        "isReadOnly":        !this.canEditIP() || (this.domain.inspectDetails.ipRec.inspStatus === 'C' && this.domain.inspectDetails.ipPwadmin.editClosedInsp !== 'T'),
                        "ngChangeEventName": "countryOfOriginChanged",
                        "dataSourceName":    "domain.inspectDetails.ipRec",
                        "bindValue":         "country"
                    },
                    {
                        "id":                "additionalChanges",
                        "elementType":       "input",
                        "displayLabelID":    "ADDITIONAL_CHANGES",
                        "isVisible":         true,
                        "isReadOnly":        !this.canEditIP() || (this.domain.inspectDetails.ipRec.inspStatus === 'C' && this.domain.inspectDetails.ipPwadmin.editClosedInsp !== 'T'),
                        "ngChangeEventName": "additionalChanged",
                        "dataSourceName":    "domain.inspectDetails.ipRec",
                        "bindValue":         "additionalChanges"
                    },
                ]
            ];
        } else {
            //nontraceable view, no SN
            this.nonTraceableViewList = [
                this.nonTraceableView1 = [
                    {
                        "id":             "inspQuantity",
                        "elementType":    "number",
                        "displayLabelID": "INSPQTY",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSourceName": "domain.inspectDetails.ipRec",
                        "bindValue":      "lotQty"
                    },
                    {
                        "id":             "openQuantity",
                        "elementType":    "number",
                        "displayLabelID": "QUANTITY_OPEN",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSourceName": "quantities",
                        "bindValue":      "openQuantity",
                        "defaultValue":   0
                    },
                ],
                this.nonTraceableView2 = [
                    {
                        "id":             "AcceptedQuantity",
                        "elementType":    "number",
                        "displayLabelID": "QUANTITY_ACCEPTED",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSourceName": "domain.inspectDetails.ipRec",
                        "bindValue":      "qtyAccepted",
                        "defaultValue":   0
                    },
                    {
                        "id":              "AcceptedQuantityChanged",
                        "elementType":     "number",
                        "className":       "no-spin",
                        "displayLabelID":  "ACCEPTED_QUANTITY_CHANGED",
                        "isVisible":       true,
                        "isReadOnly":      !this.canEditIP() || (this.domain.inspectDetails.ipRec.inspStatus === 'C' && this.domain.inspectDetails.ipPwadmin.editClosedQty !== 'T'),
                        "dataSourceName":  "quantities",
                        "bindValue":       "qtyAcceptedChanged",
                        "ngBlurEventName": "updateNewAcceptedQuantity",
                        "defaultValue":    0
                    },
                    {
                        "id":             "AcceptedQuantityNew",
                        "elementType":    "number",
                        "displayLabelID": "ACCEPTED_QUANTITY_NEW",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSourceName": "quantities",
                        "bindValue":      "qtyAcceptedNew",
                        "defaultValue":   0
                    },
                    {
                        "id":             "ScrappedQuantity",
                        "elementType":    "number",
                        "displayLabelID": "QUANTITY_SCRAPPED",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSourceName": "domain.inspectDetails.ipRec",
                        "bindValue":      "qtyScrap",
                        "defaultValue":   0
                    },
                    {
                        "id":              "ScrappedQuantityChanged",
                        "elementType":     "number",
                        "className":       "no-spin",
                        "displayLabelID":  "SCRAPPED_QUANTITY_CHANGED",
                        "isVisible":       true,
                        "isReadOnly":      !this.canEditIP() || (this.domain.inspectDetails.ipRec.inspStatus === 'C' && this.domain.inspectDetails.ipPwadmin.editClosedQty !== 'T'),
                        "dataSourceName":  "quantities",
                        "bindValue":       "qtyScrapChanged",
                        "ngBlurEventName": "updateNewScrappedQuantity",
                        "defaultValue":    0
                    },
                    {
                        "id":             "ScrappedQuantityNew",
                        "elementType":    "number",
                        "displayLabelID": "SCRAPPED_QUANTITY_NEW",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSourceName": "quantities",
                        "bindValue":      "qtyScrapNew",

                    },
                    {
                        "id":             "NonconformingQuantity",
                        "elementType":    "number",
                        "displayLabelID": "QUANTITY_NONCONFORMING",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSourceName": "domain.inspectDetails.ipRec",
                        "bindValue":      "qtyMrb",
                        "defaultValue":   0
                    },
                    {
                        "id":              "NonconformingQuantityChanged",
                        "elementType":     "number",
                        "className":       "no-spin",
                        "displayLabelID":  "NONCONFORMING_QUANTITY_CHANGED",
                        "isVisible":       true,
                        "isReadOnly":      !this.canEditIP() || (this.domain.inspectDetails.ipRec.inspStatus === 'C' && this.domain.inspectDetails.ipPwadmin.editClosedQty !== 'T'),
                        "dataSourceName":  "quantities",
                        "bindValue":       "qtyMrbChanged",
                        "ngBlurEventName": "updateNewNonconformQuantity",
                        "defaultValue":    0
                    },
                    {
                        "id":             "NonconformingQuantityNew",
                        "elementType":    "number",
                        "displayLabelID": "NONCONFORMING_QUANTITY_NEW",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSourceName": "quantities",
                        "bindValue":      "qtyMrbNew",
                        "defaultValue":   0
                    },
                ],
                this.nonTraceableView3 = [
                    {
                        "id":                "inspectStartDate",
                        "elementType":       "datetime",
                        "displayLabelID":    "DATE_INSPECTION_STARTED",
                        "isVisible":         true,
                        "isReadOnly":        !this.canEditIP() || (this.domain.inspectDetails.ipRec.inspStatus === 'C' && this.domain.inspectDetails.ipPwadmin.editClosedInsp !== 'T'),
                        "ngChangeEventName": "setHasChanged",
                        "dataSourceName":    "domain.inspectDetails.ipRec",
                        "bindValue":         "dateInsp"
                    },
                    {
                        "id":             "inspectCompleteDate",
                        "elementType":    "datetime",
                        "displayLabelID": "DATE_INSP_COMPLETE",
                        "isVisible":      true,
                        "isReadOnly":     true,
                        "dataSourceName": "domain.inspectDetails.ipRec",
                        "bindValue":      "dateCompleted"
                    },
                    {
                        "id":                      "inspectedBy",
                        "elementType":             "lowercaseinput",
                        "displayLabelID":          "INSPECTED_BY",
                        "isVisible":               true,
                        "isReadOnly":              !this.canEditIP() || this.domain.inspectDetails.ipRec.inspStatus == 'C' || this.domain.inspectDetails.ipPwadmin.allowEditInspectBy != 'T',
                        "dataSourceName":          "domain.inspectDetails.ipRec",
                        "bindValue":               "inspBy",
                        "ngChangeEventName":       "inspByChanged",
                        "isDrilldown":             true,
                        "drilldownClickEventName": "drilldownInspectedBy"
                    },
                    {
                        "id":                "countryOrigin",
                        "elementType":       "input",
                        "maxlength":         3,
                        "displayLabelID":    "COUNTRY_ORIGIN",
                        "isVisible":         true,
                        "isReadOnly":        !this.canEditIP() || (this.domain.inspectDetails.ipRec.inspStatus === 'C' && this.domain.inspectDetails.ipPwadmin.editClosedInsp !== 'T') || this.domain.lockedByOther,
                        "ngChangeEventName": "countryOfOriginChanged",
                        "dataSourceName":    "domain.inspectDetails.ipRec",
                        "bindValue":         "country"
                    },
                    {
                        "id":                "additionalChanges",
                        "elementType":       "input",
                        "displayLabelID":    "ADDITIONAL_CHANGES",
                        "isVisible":         true,
                        "isReadOnly":        !this.canEditIP() || (this.domain.inspectDetails.ipRec.inspStatus === 'C' && this.domain.inspectDetails.ipPwadmin.editClosedInsp !== 'T'),
                        "ngChangeEventName": "additionalChanged",
                        "dataSourceName":    "domain.inspectDetails.ipRec",
                        "bindValue":         "additionalChanges"
                    },
                ]
            ];
        }
    }

    attachmentBarSetup () {
        this.inspectorRemarksAttachSettings = {
            "isViewOnly":          !this.canEditIP() || this.domain.lockedByOther,
            "moduleType":          "IP",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.traceHistoryAttachSettings = {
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
        this.setupAttachBars( this.inspectorRemarksAttachSettings );
        this.setupAttachBars( this.traceHistoryAttachSettings );
        this.domain.allAttachmentBarSettings = [ this.inspectorRemarksAttachSettings, this.traceHistoryAttachSettings ];
    }

    doFocus () {
        if ( this.focusId ) { //set focus for validation.
            setTimeout( "$( '#" + this.focusId + "' ).focus()", 10 );
            this.focusId = "";
        }
    }

    canSplitRecord () {
        let dataGrid = getGridInstance( this.ipInspectResultGridContainer );
        //        if(dataGrid) {
        let selectedRows = dataGrid ? dataGrid.getSelectedRowsData() : null;
        if ( selectedRows && selectedRows[0] && selectedRows[0].mrpStatus === "O" && selectedRows[0].quantity > 1 ) {
            return true;
        }
        //        }
        return false;
    }

    splitRecord () {
        angular.element( '#splitCountForm' ).modal( 'show' );
    }

    executeSplit () {
        let dataGrid = getGridInstance( this.ipInspectResultGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        let selectedQty = selectedRows[0].quantity;
        let key = selectedRows[0].ipTransactSn;
        // validate
        if ( this.splitCount >= selectedQty ) {
            let str = this.vari[0].TRACEABLE_SPLIT_ERR;
            this.warningMessage = str.replace( "%1%", selectedQty );
            angular.element( '#ipWarningMessageResult' ).modal( 'show' );
            this.domain.focusId = "splitCount";
            this.warnDispatch = "split";
            return;
        }
        angular.element( '#splitCountForm' ).modal( 'hide' );
        // do split
        let newQty = selectedQty - this.splitCount;
        // create duplicate record
        // find record
        let exist = this.domain.inspectDetails.serialList.find ( function ( item ) {
            return item.ipTransactSn == key;
        } );
        // copy
        let newTrans = angular.copy( exist );
        // update values
        newTrans.quantity = this.splitCount;
        newTrans.ipTransactSn = 0;
        delete newTrans.ipTransactPk;
        // add to list
        this.domain.inspectDetails.serialList.push( newTrans );

        // update existing record
        exist.quantity = newQty;
        this.dataModified();
    }

    warnClick () {
        switch ( this.warnDispatch ) {
            case "split":
                setTimeout( "$( '#splitCountInput' ).focus()", 10 );
                break;
            default:
                break;
        }
        this.warnDispatch = null;
        this.doFocus();
    }

    enableDisableFields () {
        if ( this.inspectionData.ipTypeObj.lockInspectedBy == "F" ) {
            this.lookUpUIElementById.inspectedBy.isReadOnly = false;
        }

        //Todo find inspect start date in typeObject
        if ( this.inspectionData.ipTypeObj.alwDtEntOnLot == "T" ) {
            this.lookUpUIElementById.inspectStartDate.isReadOnly = false;
        }
        this.lookUpUIElementById.partRevision.isReadOnly = this.snSetup.revFromBomRecv == "N" ? false : true;
    }

    AcceptAllTraceable () {
        $log.info( "AcceptAllTraceable" );
        for ( var i = 0;i < this.ipInspectResultGridData.length;i++ ) {
            if (this.ipInspectResultGridData[i].mrpStatus == "O") {
                let qty = this.ipInspectResultGridData[i].quantity;
                this.ipInspectResultGridData[i].mrpStatus = "A";
                this.domain.inspectDetails.ipRec.qtyAccepted += qty;
            }
        }
        this.calculateOpenQuantity();
        this.completionsClick();
    }

    AcceptAllNonTraceable() {
        $log.info( "AcceptAllNonTraceable" );
        this.quantities = {
            "openQuantity":       0,
            "qtyAcceptedChanged": 0,
            "qtyScrapChanged":    0,
            "qtyMrbChanged":      0,
            "qtyAcceptedNew":     0,
            "qtyScrapNew":        0,
            "qtyMrbNew":          0
        };
        let openQty =  this.inspectionData.ipRec.lotQty - (this.inspectionData.ipRec.qtyMrb + this.inspectionData.ipRec.qtyScrap);
        this.inspectionData.ipRec.qtyAccepted = openQty;
        this.completionsClick();
    }

    inspByChanged() {
        this.inspByFlag = true;
        this.dataModified();
        this.setHasChanged();
    }

    countryOfOriginChanged() {
        this.dataModified();
        this.setHasChanged();
    }

    completionsClick(ignoreRequiredToolValidation, ignorePassFailValidation) {
        $log.info("completionsClick openQuantity: ", this.quantities.openQuantity);

        // SFE Action Item validation
        if (this.domain.isShopFloorIP && !this.ignoreActionItemValidationWhenCompleting) {
            let actionItem = lodash.find(this.domain.externalDomain.workOrderActionItemList, (record) => {
                return record.status !== 'CLS' &&
                    record.stepOrder === this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.stepOrder &&
                    record.stepOrderSub === this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.stepOrderSub &&
                    record.operationCode === this.domain.externalDomain.currentOperationInfo.woOperationStepRecord.operationCode;
            });
            if (actionItem) {
                if (this.domain.externalDomain.currentOperationInfo.operation.alwProcOpenActionItem == 'P') {
                    this.messageDialogBoxService.show(this.getVariMessage("PLEASE_CLOSE_ACTION_ITEMS"), this.enums.MESSAGE_DIALOG_BOX.OK);
                    return;
                } else if (this.domain.externalDomain.currentOperationInfo.operation.alwProcOpenActionItem == 'M') {
                    this.messageDialogBoxService.show(this.getVariMessage("ONE_OR_MORE_ACTION_ITEMS_NOT_CLOSED"), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.ignoreActionItemValidationWhenCompleting = true;
                            this.completionsClick(ignoreRequiredToolValidation, ignorePassFailValidation);
                        }
                    });
                    return;
                }
            }
        } else {
            this.ignoreActionItemValidationWhenCompleting = false;
        }

        if (this.inspectionData.ipTypeObj.preventCompleteWoNc == "T") {
            this.getAvailableNcCriteria();
            if (this.failedCriteria.length > 0) {
                this.messageDialogBoxService.show(this.getVariMessage("A_LINKED_NC_IS_REQUIRED_FOR_THIS_INSPECTION_AS_ONE_OR_MORE_CRITERIA_HAVE_A_FAIL_QTY"), this.enums.MESSAGE_DIALOG_BOX.OK);
                this.resetToOrig();
                return;
            }
        }
        if (this.quantities.openQuantity < 1) {
            if (!this.performMilStd1916Validation()) {
                this.resetToOrig();
                return;
            }
            if (ignoreRequiredToolValidation || this.domain.ipSetup.toolNumbersEntered === 'N'
                || this.validateRequiredTools(false)) {
                if (ignorePassFailValidation || this.performPassFailValidation(false)) {
                    if (this.requireTextValidation(this.inspectionData.ipTypeObj, this.inspectionData.specificCriteriaDTOList).then(res => {
                        if (this.completionValidations() == true) {
                            //check Open nc's then save
                            this.checkOpenUnlinkedNc();
                            // this.checkOpenNc();
                        } else {
                            this.resetToOrig();
                            angular.element('#ipWarningMessageResult').modal('show');
                        }
                    }, reason => {
                        if (reason) {
                            this.resetToOrig();
                            this.messageDialogBoxService.show(reason, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                    }));
                }
            }
        } else {
            this.resetToOrig();
            this.warningMessage = this.vari[0].INSPECTION_OPEN_QTY_GREATER_THEN_ZERO;
            angular.element( '#ipWarningMessageResult' ).modal( 'show' );
        }
    }

    additionalChanged() {
        this.dataModified();
        this.setHasChanged();
    }

    performPassFailValidation(warnContinue) {
        let isValid = true;
        //Check for Req Pass Fail Validation
        if (("M" == this.inspectionData.ipTypeObj.reqPassFail)) {
            let specificCriteriaList = this.domain.inspectDetails.specificCriteriaDTOList;
            let failedCritCodes = this.requirePassFailValidation(specificCriteriaList);
            if (failedCritCodes.length > 0) {
                isValid = false;
                let warningMessage = this.vari[0].PASS_FAIL_QTY_LESS_THEN_SAMPLE_SIZE_CONTINUE.replace("%1%", failedCritCodes);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                    .then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.completionsClick(true, true);
                        } else {
                            this.resetToOrig();
                        }
                    });
            }
        }
        return isValid;
    }

    performMilStd1916Validation() {
        let isValid = true;
        let specificCriteriaList = this.domain.inspectDetails.specificCriteriaDTOList;
        let failedcriteriaCodes = [];

        for (var i = 0; i < specificCriteriaList.length; i++) {
            if (specificCriteriaList[i].planCode == "1916" && specificCriteriaList[i].measurementType == "V" && specificCriteriaList[i].critIs100PctRequired == "T" && (specificCriteriaList[i].passQty + specificCriteriaList[i].failQty) < this.inspectionData.ipRec.lotQty) {
                failedcriteriaCodes = specificCriteriaList[i].critCode;
            }
        }
        if (failedcriteriaCodes.length > 0) {
            isValid = false;
            let warningMessage = this.vari[0].PREVENT_COMPLETION_1916.replace("%1%", failedcriteriaCodes);
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }

        return isValid;
    }

    //Validate required tools usage
    validateRequiredTools(warnContinue) {
        let isValid = true;
        let toolNumberRequiredValid = true;
        let ipToolUsageData = this.domain.inspectDetails.ipToolUsageData;
        let critRequiredTools = angular.copy(this.domain.inspectDetails.critRequiredTools);
        let specificCriteriaList = this.domain.inspectDetails.specificCriteriaDTOList;

        if (!warnContinue) {
            this.critListMessage = "";
            this.warnMessage = "";
            let validateToolsEntered = this.domain.ipSetup.toolNumbersEntered ? this.domain.ipSetup.toolNumbersEntered : null;
            for (let i = 0; i < specificCriteriaList.length; i++) {
                if (specificCriteriaList[i].toolNumbersRequired == "T") {
                    let toolUsedCount = 0;
                    for (let j = 0; j < this.inspectionData.ipToolUsageData.length; j++) {
                        if (this.inspectionData.ipToolUsageData[j].critSn == specificCriteriaList[i].critSN) {
                            toolUsedCount++;
                        }
                    }
                    if (specificCriteriaList[i].minimumNumberToolsRequired && toolUsedCount < specificCriteriaList[i].minimumNumberToolsRequired) {
                        //criteria.SerialNumber, in case we need to include the SN
                        this.critListMessage += this.vari[0].CRITERIA_CODE + ": " + specificCriteriaList[i].critCode + ", " +
                            this.vari[0].DESCRIPTION + ": " + specificCriteriaList[i].critDesc + "\n";
                    }
                }
            }
            if (this.critListMessage && validateToolsEntered) {
                if (validateToolsEntered == "M") {
                    this.warningMessage = this.vari[0].CRITERIA_MINIMUM_TOOLS_WARN;
                    angular.element('#validateToolsWarnModal').modal("show");
                } else if (validateToolsEntered == "P") {
                    this.warningMessage = this.vari[0].CRITERIA_MINIMUM_TOOLS_PREVENT;
                    angular.element('#validateToolsPreventModal').modal("show");
                    // this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                }
                toolNumberRequiredValid = false;
                isValid = false;
            }
        }

        if (toolNumberRequiredValid) {
            this.reqToolSatisfied(ipToolUsageData, critRequiredTools, specificCriteriaList);
            let unSatisfiedRequiredTools = critRequiredTools.filter(item => item.req_satisfied == false);
            if (unSatisfiedRequiredTools.length > 0) {
                let criteriaCodes = unSatisfiedRequiredTools.map(item => item.critCode).join(", ");
                if (this.domain.ipSetup.toolNumbersEntered == 'P') {
                    let warningMessage = this.getVariMessage("NOT_ALL_REQUIRED_TOOLS_HAVE_BEEN_RECORDED_SOFT_WARN");
                    warningMessage = warningMessage.replace("%1%", criteriaCodes);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (this.domain.ipSetup.toolNumbersEntered == 'M') {
                    let warningMessage = this.getVariMessage("NOT_ALL_REQUIRED_TOOLS_HAVE_BEEN_RECORDED_PREVENT_WARN");
                    warningMessage = warningMessage.replace("%1%", criteriaCodes);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                        .then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.completionsClick(true);
                            }
                        });
                }
                isValid = false;
            }
        }
        return isValid;
    }

    reqToolSatisfied(toolUsageData, critRequiredToolsData, specificCriteriaList) {
        this.normalizeAllReqAsset(critRequiredToolsData);
        if (specificCriteriaList.length > 0 && toolUsageData.length > 0 && critRequiredToolsData.length > 0) {
            specificCriteriaList.forEach(item => {
                let filteredToolUsageData = toolUsageData.filter(item2 => {
                    return ( item.critCode === item2.critCode ) && ( item.critSn === item2.critSN ) && ( item.critType === item2.critType );
                });
                let filteredCritRequiredToolsData = critRequiredToolsData.filter(item2 => {
                    return (item.critCode === item2.critCode) && (item.critSn === item2.critSN) && (item.critRev === item2.critRev) && (item.businessUnit === item2.businessUnit);
                });
                this.compareToolNumAndAssetNum(filteredToolUsageData, filteredCritRequiredToolsData);
            });
        }
    }

    normalizeAllReqAsset(critRequiredToolsData) {
        critRequiredToolsData.forEach(item => {
            item.req_satisfied = false;
        });
    }

    compareToolNumAndAssetNum(toolUsageData, critRequiredToolsData) {
        for (let item of toolUsageData) {
            let flag = false;
            for (let item2 of critRequiredToolsData) {
                if (item.critSn == item2.critSn
                    && item.critCode == item2.critCode
                    && item.businessUnit == item2.businessUnit
                    && item.toolNum == item2.assetName
                    && item2.assetType === 'N'
                    && item2.req_satisfied == false) {
                    item2.req_satisfied = true;
                    flag = true;
                    break;
                }
            }
            if (!flag) {
                this.compareToolFamilyAndAssetFamily(item, critRequiredToolsData);
            }
        }
    }

    compareToolFamilyAndAssetFamily(element, critRequiredToolsData) {
        for (let item of critRequiredToolsData) {
            if (element.toolFamily != null
                && element.critSn == item.critSn
                && element.critCode == item.critCode
                && element.businessUnit == item.businessUnit
                && element.toolFamily == item.assetName
                && item.assetType === 'F'
                && item.req_satisfied == false) {
                item.req_satisfied = true;
                break;
            }
        }
    }

    completionValidations (fromCreateNc) {
        $log.info( "completionValidations" );
        var ok = true;
        this.warningMessage = "";

        // inspector remarks are not currently being brought in
        if ( this.inspectionData.ipTypeObj.reqInspectRemarkAttach == "T" && this.inspectorRemarksAttachSettings.attachmentGrp == 0 ) {
            ok = false;
            this.warningMessage = this.vari[0].REQ_ONE_ATTACHMENT + "\n\n" + this.warningMessage;
        }

        // Check NRC QTY  this is checked by this.checkOpenNc() method
        if ( !fromCreateNc && this.inspectionData.ipTypeObj.prvntCmpltOnNcr == "T" && this.inspectionData.ipRec.qtyMrb > 0) {
            ok = false;
            this.warningMessage = this.vari[0].THE_IN_PROCESS_INSPECTION_CANNOT_BE_COMPLETED + " " + this.vari[0].QUANTITY_NONCONFORMING_IS_GREATER_THAN_ZERO + "\n\n" + this.warningMessage;
        }

        //Check for missing criteria status
        if ( this.inspectionData.ipTypeObj.statusRequired == "T" ) {
            let criteriaCodes = [];
            for ( let b = 0;b < this.inspectionData.specificCriteriaDTOList.length;b++ ) {
                if ( this.inspectionData.specificCriteriaDTOList[b].operationStatus == null ) {
                    criteriaCodes.push( this.inspectionData.specificCriteriaDTOList[b].critCode );
                }
            }
            if ( criteriaCodes.length > 0 ) {
                this.warningMessage = this.vari[0].CANNOT_COMPLETE_INSP_WITH_NO_CRIT_STATUS.replace( "%1%", criteriaCodes ) + "\n\n" + this.warningMessage;
                ok = false;
            }
        }

        //check for failed criteria without open nc's
        if ( !fromCreateNc && this.inspectionData.ipTypeObj.preventCompleteWoNc == "T" ) {
            let criteriaCodes = [];
            for ( let c = 0;c < this.ipInspectResultGridData.length;c++ ) {
                for ( var a = 0;a < this.inspectionData.specificCriteriaDTOList.length;a++ ) {
                    if ( this.ipInspectResultGridData[c].serialNum == this.inspectionData.specificCriteriaDTOList[a].critSN && this.inspectionData.specificCriteriaDTOList[a].failQty > 0  && (this.ipInspectResultGridData[c].childNcsn == null || this.ipInspectResultGridData[c].childNcsn == 0)) {
                        criteriaCodes.push( this.inspectionData.specificCriteriaDTOList[a].critCode );
                    }
                }
            }
            if ( criteriaCodes.length > 0 ) {
                this.warningMessage = this.vari[0].CANNOT_COMPLETE_INSP_WITH_FAILED_CRIT.replace( "%1%", criteriaCodes ) + "\n\n" + this.warningMessage;
                ok = false;
            }
        }

        //validate Measurement
        if ( !fromCreateNc ) {
            let failedMeasurementCritCodes = this.measurementsValidation(this.inspectionData.specificCriteriaDTOList);
            if ( failedMeasurementCritCodes.length > 0) {
                this.warningMessage = this.vari[0].MEASUREMENT_REQUIRED.replace("%1%", failedMeasurementCritCodes) + "\n\n" + this.warningMessage;
                ok = false;
            }
        }

        //Check for Req Pass Fail Validation
        if ( !fromCreateNc && "P" == this.inspectionData.ipTypeObj.reqPassFail) { //No need to do anything for parameter "M" since we already do this in performPassFailValidation()
            let failedCritCodes = this.requirePassFailValidation(this.inspectionData.specificCriteriaDTOList);
            if (failedCritCodes.length > 0) {
                this.warningMessage = this.vari[0].PASS_FAIL_QTY_LESS_THEN_SAMPLE_SIZE.replace("%1%", failedCritCodes) + "\n\n" + this.warningMessage;
                ok = false;
            }
        }

        return ok;
    }

    checkOpenUnlinkedNc() {
        $log.info("checkOpenUnlinkedNc", this.inspectionData.ipTypeObj.checkForOpenNc);

        let params = {
            "workOrder":    this.inspectionData.ipRec.workOrder,
            "ncPartNumber": this.inspectionData.ipRec.partNumber,
            "stepOrder":    this.inspectionData.ipRec.stepOrder,
            "businessUnit": this.userData.businessUnit,
        };

        if ( this.inspectionData.ipTypeObj.checkForOpenNc == 'M' ||
             this.inspectionData.ipTypeObj.checkForOpenNc == 'P' ) {
            this.ipInspectResultService.getNonconformListByWorkorder( params ).then( data => {
                if ( data.message ) {
                    this.warningMessage = this.getVariMessage( data.message );
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    if (data.ncList && data.ncList.length > 0) {
                        let openNcList = data.ncList.filter((record) => record.ncStatus != 'CLS');
                        if (openNcList.length > 0) {
                            let openNcnumberumberList = [];
                            for (let i = 0; i < openNcList.length; i++) {
                                openNcnumberumberList.push(openNcList[i].ncnumber);
                            }
                            if (this.inspectionData.ipTypeObj.checkForOpenNc == 'M' )  {
                                this.warningMessage = this.vari[0].OPEN_NC_EXIST_FOR_INSPECTION_CONTINUE_NO_SERIAL.replace( "%1%", openNcnumberumberList );
                                this.modalContinue = () => {
                                    this.modalContinue = () => null;
                                    this.modalNo = () => null;
                                    this.continueWithOpenUnlinkedNc();
                                };
                                angular.element( '#warningMessageYesNo' ).modal( 'show' );
                            } else if (this.inspectionData.ipTypeObj.checkForOpenNc == 'P' ) {
                                this.warningMessage = this.vari[0].OPEN_NC_EXIST_FOR_INSPECTION_NO_SERIAL.replace( "%1%", openNcnumberumberList );
                                angular.element( '#ipWarningMessageResult' ).modal( 'show' );
                            } else {
                                this.checkOpenNc();
                            }
                        } else {
                            this.checkOpenNc();
                        }
                    } else {
                        this.checkOpenNc();
                    }
                }
            });
        } else {
            this.inspectionCompletion();
        }
    }

    continueWithOpenUnlinkedNc () {
        $log.info( "continueWithOpenNc" );
        angular.element( '#ipWarningMessageResult' ).modal( 'hide' );
        this.checkOpenNc();
    }

    checkOpenNc () {
        $log.info( "checkOpenNc", this.inspectionData.ipTypeObj.checkForOpenNc );
        //Check for open Nc's

        let params = {
            "partNumber":   this.inspectionData.ipRec.partNumber,
            "serialNumber": this.ipResultTransRow ? this.ipResultTransRow.serialNum : null,
            "businessUnit": this.userData.businessUnit
        };

        if ( this.inspectionData.ipTypeObj.checkForOpenNc == 'M' ||
             this.inspectionData.ipTypeObj.checkForOpenNc == 'P' ) {
            this.ipInspectResultService.getNonconformList( params ).then( data => {
                $log.info( "result getNonconformList: ", data );
                if ( data.message ) {
                    this.warningMessage = this.getVariMessage( data.message );
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    if ( data.ncList && data.ncList.length > 0 ) {
                        let ncsnList = [];
                        let serialList = [];
                        for ( let i = 0 ; i < data.ncList.length ; i++ ) {
                            if (data.ncList[i].ncStatus != "CLS") {
                                ncsnList.push( data.ncList[i].ncsn );
                                //TODO message indicates serial numbers, but we don't have them in this result set
                            }
                        }
                        for (let i = 0 ; i < data.serialMasterList.length ; i++ ) {
                            serialList.push(data.serialMasterList[i].sn);
                        }
                        serialList = serialList.filter( function( item, index, inputArray ) {
                            return inputArray.indexOf(item) == index;
                        });
                        if (this.domain.locus == "SFE" && this.domain.externalDomain.currentOperationInfo.operation.allowProWOpennc == 'F' && ncsnList.length > 0) {
                            this.checkSerialsForNcHoldStatus(ncsnList);
                        } else {
                            if (ncsnList.length > 0) {
                                if (this.inspectionData.ipTypeObj.checkForOpenNc == 'M' )  {
                                    this.warningMessage = this.vari[0].OPEN_NC_EXIST_FOR_INSPECTION_CONTINUE.replace( "%1%", ncsnList ).replace( "%2%", serialList );
                                    this.modalContinue = () => {
                                        this.modalContinue = () => null;
                                        this.modalNo = () => null;
                                        this.continueWithOpenNc();
                                    };
                                    angular.element( '#warningMessageYesNo' ).modal( 'show' );
                                } else if (this.inspectionData.ipTypeObj.checkForOpenNc == 'P' ) {
                                    this.warningMessage = this.vari[0].OPEN_NC_EXIST_FOR_INSPECTION.replace( "%1%", ncsnList ).replace( "%2%", serialList );
                                    angular.element( '#ipWarningMessageResult' ).modal( 'show' );
                                } else {
                                    this.inspectionCompletion();
                                }
                            } else {
                                this.inspectionCompletion();
                            }
                        }
                    } else {
                        //check for failed criteria without open nc's for nonTraceable because other check wont catch it
                        if (this.inspectionData.ipRec.qtyMrb > 0 && this.inspectionData.ipTypeObj.preventCompleteWoNc == "T") {
                            this.warningMessage = this.vari[0].CANNOT_COMPLETE_INSP_WITH_FAILED_CRIT_NONTRACE;
                            angular.element( '#ipWarningMessageResult' ).modal( 'show' );
                        } else {
                            this.inspectionCompletion();
                        }
                    }
                }
            } );
        } else {
            this.inspectionCompletion();
        }
    }

    checkSerialsForNcHoldStatus(ncsnList) {
        let params = {
            "operationCode": this.inspectionData.ipRec.operationCode,
            "stepOrder":     this.inspectionData.ipRec.stepOrder,
            "stepOrderSub":  this.inspectionData.ipRec.stepOrderSub,
            "businessUnit":  this.userData.businessUnit,
            "ncsnList":      ncsnList
        };
        this.ipInspectResultService.checkSerialsForNcHoldStatus(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.serialList && data.serialList.length > 0) {
                let index = data.serialList.findIndex(row => row.hold == true);
                if (index < 0) {
                    this.inspectionCompletion();
                } else {
                    let warningMessage = this.vari[0].ONE_OR_MORE_OPEN_NC_EXIST_IN_INSPECTION;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    continueWithOpenNc () {
        $log.info( "continueWithOpenNc" );
        angular.element( '#ipWarningMessageResult' ).modal( 'hide' );
        this.inspectionCompletion();
    }

    inspectionCompletion () {
        // check for fai
        if ( "F" == this.inspectionData.ipRec.iptype &&
                "T" == this.domain.inspectDetails.ipTypeObj.firstReceipt &&
                "A" == this.domain.inspectDetails.ipTypeObj.faiProcessType ) {
            let hasFailedCriteria = false;
            for (let result of this.inspectionData.specificCriteriaDTOList) {
                if (result.failQty && result.failQty > 0) {
                    hasFailedCriteria = true;
                }
            }
            // populate data
            this.faiComplete = hasFailedCriteria ? false : true;
            this.faiPartType = "D";
            this.faiFaiType = hasFailedCriteria ? "P" : "F";
            if ( this.inspectionData.ipRec.lotQty == 1 &&
                  this.inspectionData.serialList != null &&
                  this.inspectionData.serialList.length == 1
            ) {
                this.faiSerialNumber = this.inspectionData.serialList[0].serialNum;
            }
            // show modal
            angular.element( '#faiCompletionModal' ).modal( 'show' );
        } else {
            this.submitSpcData().then(() => {
                this.saveCompletion();
            }).catch((err) => {
                let warningMessage = this.vari[0][err] ? this.vari[0][err] : err;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            });
        }
    }

    submitSpcData() {
        return new Promise((resolve, reject) => {
            this.getSpcSetup().then(success => {
                if (success) {
                    let spcCritSnMap = new Map();
                    let promises = [];
                    for (let result of this.specificCriteriaDTOList) {
                        if (result.spcCritSn && !(!result.measure && result.measure != 0)) {
                            if (!spcCritSnMap.has(result.spcCritSn)) {
                                promises.push(this.initializeSpcSession(result));
                                spcCritSnMap.set(result.spcCritSn, [ result.measure ]);
                            } else {
                                spcCritSnMap.get(result.spcCritSn).push(result.measure);
                            }
                        }
                    }
                    Promise.all(promises).then((sessions) => {
                        let sessionMap = new Map();
                        promises = [];
                        for (let session of sessions) {
                            sessionMap.set(session.spcCritSn, session.sessionSn);
                        }
                        let promises1 = [];
                        spcCritSnMap.forEach((measures, spcCritSn) => {
                            promises1.push(this.actuallySubmitSpcData(spcCritSn, sessionMap.get(spcCritSn), measures));
                        });
                        Promise.all(promises1).then(() => {
                            resolve(true);
                        });
                    }).catch((err) => {
                        reject(err);
                    });
                } else {
                    resolve(true);
                }
            }).catch((err) => {
                reject(err);
            });
        });
    }

    initializeSpcSession(result) {
        return new Promise((resolve, reject) => {
            let params = {
                "spcSession": {
                    "workOrder":     this.inspectionData.ipRec.workOrder,
                    "operationCode": this.inspectionData.ipRec.operationCode,
                    "partNumber":    this.inspectionData.ipRec.partNumber,
                    "partRevision":  this.inspectionData.ipRec.partRevision,
                    "machine":       'FROMIP',
                    "businessUnit":  this.inspectionData.ipRec.businessUnit,
                    "modLinkSn":     this.inspectionData.ipRec.ipsn,
                    "modLinkFrom":   'IP',
                    "workCenter":    this.inspectionData.ipRec.workCenter,
                },
                "businessUnit": this.inspectionData.ipRec.businessUnit,
                "isNew":        true
            };
            this.ipInspectResultService.saveOrUpdateSpcSession(params).then(data => {
                if (data.message) {
                    reject(data.message);
                } else {
                    resolve({ "spcCritSn": result.spcCritSn, "sessionSn": data.spcSession.sessionSn });
                }
            });
        });
    }

    actuallySubmitSpcData(critSn, sessionSn, measures) {
        return new Promise((resolve, reject) => {
            let params = {
                "sessionSn":    sessionSn,
                "critSn":       critSn,
                "measures":     measures,
                "businessUnit": this.inspectionData.ipRec.businessUnit,
            };
            this.ipInspectResultService.registerSpcNumResults(params).then(data => {
                if (data.message) {
                    reject(data.message);
                } else {
                    if (data.results && data.results.length > 0) {
                        for (let result of data.results) {
                            if (result.wecoResult) {
                                let rulesViolated = [];
                                if (result.wecoResult.xbar1OutsideZoneA === 'T' || result.wecoResult.range1OutsideZoneA === 'T') {
                                    rulesViolated.push(this.vari[0].A_SINGLE_POINT_FALLS_OUTSIDE_THE_3_SIGMA_LIMIT);
                                }
                                if (result.wecoResult.xbar2Of3SuccInZoneA === 'T' || result.wecoResult.range2Of3SuccInZoneA === 'T') {
                                    rulesViolated.push(this.vari[0].SUCCESSIVE_POINTS_FALL_IN_ZONE_A_OR_BEYOND_THE_ODD_POINT_MAY_BE_ANYWHERE);
                                }
                                if (result.wecoResult.xbar4Of5SuccInZoneB === 'T' || result.wecoResult.range4Of5SuccInZoneB === 'T') {
                                    rulesViolated.push(this.vari[0].SUCCESSIVE_POINTS_FALL_IN_ZONE_B_OR_BEYOND_THE_ODD_POINT_MAY_BE_ANYWHERE);
                                }
                                if (result.wecoResult.xbar8SuccInZoneC === 'T' || result.wecoResult.range8SuccInZoneC === 'T') {
                                    rulesViolated.push(this.vari[0].SUCCESSIVE_POINTS_FALL_IN_ZONE_C_OR_BEYOND);
                                }
                                if (result.wecoResult.xbar9SuccInZoneC === 'T' || result.wecoResult.range9SuccInZoneC === 'T') {
                                    rulesViolated.push(this.vari[0].NINE_SUCCESSIVE_POINTS_FALL_IN_ZONE_C_OR_BEYOND);
                                }
                                if (result.wecoResult.xbar6ConsTrend === 'T' || result.wecoResult.range6ConsTrend === 'T') {
                                    rulesViolated.push(this.vari[0].SIX_CONSECUTIVE_POINTS_TRENDING_UP_OR_DOWN);
                                }
                                if (result.wecoResult.xbar14ConsAlt === 'T' || result.wecoResult.range14ConsAlt === 'T') {
                                    rulesViolated.push(this.vari[0].FOURTEEN_CONSECUTIVE_POINTS_TRENDING_UP_OR_DOWN);
                                }
                                if (result.wecoResult.xbar8ConsNotInZoneC === 'T' || result.wecoResult.range8ConsNotInZoneC === 'T') {
                                    rulesViolated.push(this.vari[0].MORE_CONSECUTIVE_POINTS_OCCURRING_ON_EITHER_SIDE_OF_THE_CENTER_LINE_AND_DO_NOT_ENTER_ZONE_C);
                                }
                                if (result.wecoResult.xbar15ConsInZoneC === 'T' || result.wecoResult.range15ConsInZoneC === 'T') {
                                    rulesViolated.push(this.vari[0].MORE_CONSECUTIVE_POINTS_OCCURRING_IN_THE_ZONE_C);
                                }
                                let rulesViolatedMessage;
                                if (rulesViolated.length > 0) {
                                    let rulesViolatedText = rulesViolated.join(', ');
                                    if (this.spcSetup.sendIpViolationEmail === 'T' && this.spcSetup.ipEmailRecipient) {
                                        let params_ = {
                                            "loginid":      this.spcSetup.ipEmailRecipient,
                                            "businessUnit": this.userData.businessUnit
                                        };
                                        this.dataService.getLoginIdQueryResult(params_).then(result => result.data).then(data_ => {
                                            if (data_.message) {
                                                reject(data_.message);
                                                return;
                                            } else {
                                                if (data_.loginIdList && data_.loginIdList.length > 0) {
                                                    let item = data_.loginIdList.find(item => item.businessUnit == this.userData.businessUnit);
                                                    let name = '';
                                                    if (item) {
                                                        if (item.firstname) {
                                                            if (item.lastname) {
                                                                name = `${item.firstname} ${item.lastname}`;
                                                            } else {
                                                                name = item.firstname;
                                                            }
                                                        } else if (item.lastname) {
                                                            name = item.lastname;
                                                        }
                                                    }
                                                    if (name) {
                                                        rulesViolatedMessage = this.vari[0].SPC_RULE_VIOLATION_WITH_USER_AND_NAME
                                                            .replace('%1%', rulesViolatedText)
                                                            .replace('%2%', this.spcSetup.ipEmailRecipient)
                                                            .replace('%3%', name);
                                                    } else {
                                                        rulesViolatedMessage = this.vari[0].SPC_RULE_VIOLATION_WITH_USER.replace('%1%', rulesViolatedText).replace('%2%', this.spcSetup.ipEmailRecipient);
                                                    }
                                                } else {
                                                    rulesViolatedMessage = this.vari[0].SPC_RULE_VIOLATION_WITH_USER.replace('%1%', rulesViolatedText).replace('%2%', this.spcSetup.ipEmailRecipient);
                                                }
                                                this.messageDialogBoxService.show(rulesViolatedMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                                    resolve([]);
                                                });
                                            }
                                        });
                                    } else {
                                        rulesViolatedMessage = this.vari[0].SPC_RULE_VIOLATION.replace('%1%', rulesViolatedText);
                                        this.messageDialogBoxService.show(rulesViolatedMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                            resolve([]);
                                        });
                                    }
                                } else {
                                    resolve([]);
                                }
                            } else {
                                // reject('SPC_NO_CRITERIA');
                                resolve([]);    //Do not prevent from completing inspection if there are invalid SPC criteia out there// TODO: In order to handle invalid spc criteria we need to add validation where we create the SPC session
                            }
                        }
                    } else {
                        resolve([]);
                    }
                }
            }).catch(err => reject(err));
        });
    }

    getSpcSetup() {
        return this.$q((resolve, reject) => {
            if (this.spcSetup) {
                resolve(true);
            } else {
                let params = { "businessUnit": this.userData.businessUnit };
                this.ipInspectResultService.getSpcSetup(params).then(data => {
                    if (data.message) {
                        reject(data.message);
                    } else if (data.spcSetupList.length > 0) {
                        this.spcSetup = data.spcSetupList[0];
                        resolve(true);
                    } else {
                        resolve(false);
                    }
                }).catch(err => reject(err));
            }
        });
    }

    faiCompletionCancel () {
        this.saveFai = false;
    }

    faiCompletionOK () {
        // validate
        if ( this.faiValidate() ) {
            angular.element( '#faiCompletionModal' ).modal( 'hide' );
            // save
            this.saveFai = true;
            this.saveCompletion();
        }
    }

    faiValidate () {
        if ( this.isSerialized() ||
                ( this.inspectionData.serialList != null && this.inspectionData.serialList.filter( row => row.serialNum != null).length > 0 ) ) {
            if ( !this.faiSerialNumber ) {
                this.warningMessage = this.vari[0].ENTER_VALID_SERIAL_NUMBER;
                this.focusId = "faiSerialNumber";
                angular.element( '#ipWarningMessageResult' ).modal( 'show' );
                return false;
            }
        }
        if ( this.faiFaiType == "P" && !this.faiPartialReason ) {
            this.warningMessage = this.vari[0].PARTIALREASON_REQUIRED;
            this.focusId = "faiPartialReason";
            angular.element( '#ipWarningMessageResult' ).modal( 'show' );
            return false;
        }
        return true;
    }

    saveCompletion () {
        let params = {
            "ipsn":                this.inspectionData.ipRec.ipsn,
            "isCompleting":        true,
            "inspStatus":          this.inspectionData.ipRec.inspStatus,
            "qtyAccepted":         this.traceableRecord ? this.inspectionData.ipRec.qtyAccepted : (this.quantities.qtyAcceptedChanged == 0 ? this.inspectionData.ipRec.qtyAccepted : this.quantities.qtyAcceptedNew),
            "qtyRejected":         this.traceableRecord ? this.inspectionData.ipRec.qtyScrap : (this.quantities.qtyScrapChanged == 0 ? this.inspectionData.ipRec.qtyScrap : this.quantities.qtyScrapNew),
            "qtyMrb":              this.traceableRecord ? this.inspectionData.ipRec.qtyMrb : (this.quantities.qtyMrbChanged == 0 ? this.inspectionData.ipRec.qtyMrb : this.quantities.qtyMrbNew),
            //whoModified: ,
            "hostOrderNumber":     this.inspectionData.ipRec.hostOrderNumber,
            "serialNumbers":       this.inspectionData.serialList,
            "inspBy":              this.userData.loginId,
            "businessUnit":        this.userData.businessUnit,
            "remarksUpdated":      this.inspectionData.ipRec.remarksUpdated == true ? true : false,
            "inspectorRemarks":    this.currentInspectorRemarks,
            "inspectorAttachment": this.inspectionData.ipRec.attachmentGrp,
            "dateInsp":            this.inspectionData.ipRec.dateInsp ? this.dateToFrmtDateDetailedWithoutAmPm(new Date(this.inspectionData.ipRec.dateInsp)) : null,
            "country":             this.inspectionData.ipRec.country,
            "additionalChanges":   this.inspectionData.ipRec.additionalChanges,
            "fromSFE":             this.domain.locus == "SFE"
        };
        if ( this.saveFai ) {
            params.faiComplete = this.faiComplete ? "T" : "F";
            params.faiPartType = this.faiPartType;
            params.faiFaiType = this.faiFaiType;
            params.faiSerialNum = this.faiSerialNumber;
            params.faiOrgCode = this.faiSupplierCode;
            params.faiPoNumber = this.faiPONumber;
            params.faiReason = this.faiPartialReason;
        }

        this.ipInspectResultService.ipInspectionSave( params ).then( data => {
            console.log( "saveCompletion", data );
            if ( data.message ) {
                this.handleValidationErrors( data.message );
                angular.element( '#ipWarningMessageResult' ).modal( 'show' );
            } else {
                this.quantities = {
                    "openQuantity":       0,
                    "qtyAcceptedChanged": 0,
                    "qtyScrapChanged":    0,
                    "qtyMrbChanged":      0,
                    "qtyAcceptedNew":     0,
                    "qtyScrapNew":        0,
                    "qtyMrbNew":          0
                };
                this.domain.setFlagChange( false );
                this.unlockIP( false );
                if (data && data.allOpStepsCompleted && this.isNullOrEmpty(data.woCloseVerificationMsg)) {
                    this.$scope.$emit("TAKE_CONFIRMATION_TO_CLOSE_WORK_ORDER");
                }

                let woCloseVerificationMsgPromise = Promise.resolve(this.enums.MESSAGE_DIALOG_BOX.OK);
                if (data && !this.isNullOrEmpty(data.woCloseVerificationMsg)) {
                    woCloseVerificationMsgPromise = this.messageDialogBoxService.show(data.woCloseVerificationMsg, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                woCloseVerificationMsgPromise.then(modalCloseAction => {
                    this.getUserPreference().then(() => {
                        if (this.domain.locus == "SFE") {
                            if (this.ClockOffCompletingSFEOP) {
                                this.domain.externalDomain.offClockOffWarn = true;
                                runClockOff(this.userData.loginId, this.domain.externalDomain, this).then(result => {
                                    this.domain.externalDomain.offClockOffWarn = false;
                                    if ( result.clockedOff ) {
                                        this.getFinalClockState();
                                    }
                                });
                            }
                            if (data.operationStepComplete != true) {
                                this.$scope.$emit('UPDATE_STEP_NC_STATUS');
                            } else {
                                this.$scope.$emit('REFRESH_CURRENT_DATA');
                            }
                        }
                    });
                });
                //need to add in flag for operation not being complete
                if (this.domain.locus != "SFE" || data.operationStepComplete != true) {
                    this.getData();
                }
            }
        } );
    }

    getFinalClockState() {
        let self = this;
        this.clockStatePromise = this.dataService.getSfeClockState().then(data => {
            $log.info('getClockState: ', data);
            if (data.data.message) {
                self.warningMessage = self.getVariMessage(data.data.message);
                angular.element('#warningMess').modal('show');
            } else {
                self.domain.externalDomain.sfeClockState = data.data.clock;
            }
        });
    }

    handleValidationErrors ( message ) {
        let errors;
        let isJson = true;
        var self = this;
        try {
            errors = JSON.parse( message );
        } catch ( e ) {
            isJson = false;
        }
        if ( message.indexOf( "exception" ) >= 0 || !isJson ) {
            this.warningMessage = this.getVariMessage( message );
        } else {
            this.warningMessage = '';
            this.focusId = "";
            this.validData = true;
            this.savedDataWarningMsgs = [];

            let str = "";
            let errorMsg = "";
            let ekey = "";

            Object.keys( errors ).forEach( key => {
                ekey = errors[key][1];
                str = self.vari[0][ekey];
                errorMsg += ( str.replace( "%1%", key ) + '\n' );
            } );
            this.warningMessage = errorMsg;
        }
    }

    updateNewAcceptedQuantity () {
        if ( !Number.isInteger( this.quantities.qtyAcceptedChanged ) ) {
            this.quantities.qtyAcceptedChanged = 0;
            this.quantities.qtyAcceptedNew = 0;
        } else if ((this.domain.inspectDetails.ipRec.qtyAccepted + this.quantities.qtyAcceptedChanged) < 0) {
            this.warningMessage = this.vari[0].NEW_LESS_THEN_ZERO;
            angular.element( '#warningMess' ).modal( 'show' );
            this.quantities.qtyAcceptedChanged = 0;
        } else if ( this.currentSetQuantity() <= this.domain.inspectDetails.ipRec.lotQty ) {
            this.quantities.qtyAcceptedNew = parseInt( this.quantities.qtyAcceptedChanged ) + parseInt( this.domain.inspectDetails.ipRec.qtyAccepted );
        } else {
            this.warningMessage = this.vari[0].NEW_GREATER_THAN_OPEN;
            angular.element( '#warningMess' ).modal( 'show' );
            this.quantities.qtyAcceptedChanged = 0;
        }
        this.calculateOpenQuantity();
        this.dataModified();
        this.setHasChanged();
    }

    updateNewScrappedQuantity () {
        if ( !Number.isInteger( this.quantities.qtyScrapChanged )) {
            this.quantities.qtyScrapChanged = 0;
            this.quantities.qtyScrapNew = 0;
        } else if ((this.domain.inspectDetails.ipRec.qtyScrap + this.quantities.qtyScrapChanged) < 0) {
            this.warningMessage = this.vari[0].NEW_LESS_THEN_ZERO;
            angular.element( '#warningMess' ).modal( 'show' );
            this.quantities.qtyAcceptedChanged = 0;
        } else if ( this.currentSetQuantity() <= this.domain.inspectDetails.ipRec.lotQty ) {
            this.quantities.qtyScrapNew = parseInt( this.quantities.qtyScrapChanged ) + parseInt( this.domain.inspectDetails.ipRec.qtyScrap );
        } else {
            this.warningMessage = this.vari[0].NEW_GREATER_THAN_OPEN;
            angular.element( '#warningMess' ).modal( 'show' );
            this.quantities.qtyScrapChanged = 0;
        }
        this.calculateOpenQuantity();
        this.dataModified();
        this.setHasChanged();
    }

    updateNewNonconformQuantity () {
        if ( !Number.isInteger( this.quantities.qtyMrbChanged )) {
            this.quantities.qtyMrbChanged = 0;
            this.quantities.qtyMrbNew = 0;
        } else if ((this.domain.inspectDetails.ipRec.qtyMrb + this.quantities.qtyMrbChanged) < 0) {
            this.warningMessage = this.vari[0].NEW_LESS_THEN_ZERO;
            angular.element( '#warningMess' ).modal( 'show' );
            this.quantities.qtyAcceptedChanged = 0;
        } else if ( this.currentSetQuantity() <= this.domain.inspectDetails.ipRec.lotQty ) {
            this.quantities.qtyMrbNew = parseInt( this.quantities.qtyMrbChanged ) + parseInt( this.domain.inspectDetails.ipRec.qtyMrb );
        } else {
            this.warningMessage = this.vari[0].NEW_GREATER_THAN_OPEN;
            angular.element( '#warningMess' ).modal( 'show' );
            this.quantities.qtyMrbChanged = 0;
        }
        this.calculateOpenQuantity();
        this.dataModified();
        this.setHasChanged();
    }

    currentSetQuantity () {
        return ( parseInt( this.quantities.qtyAcceptedChanged ) + parseInt( this.quantities.qtyScrapChanged )
              + parseInt( this.quantities.qtyMrbChanged ) + parseInt( this.domain.inspectDetails.ipRec.qtyAccepted )
              + parseInt( this.domain.inspectDetails.ipRec.qtyScrap ) + parseInt( this.domain.inspectDetails.ipRec.qtyMrb ) );
    }

    updateFormFields () {
        //TODO, calculate all rows to populate values properly
    }

    actionOnTraceable(action, varName) {
        let dataGrid = getGridInstance( this.ipInspectResultGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows.length > 0) {
            for (let selectedRow of selectedRows) {
                let qty = selectedRow.quantity;
                this.domain.inspectDetails.ipRec[varName] += qty;
                this.calculateOpenQuantity();
                //this.domain.inspectDetails.ipRec.openQuantity -= qty;
            }
            this.timeout(() => {
                for (let selectedRow of selectedRows) {
                    selectedRow.mrpStatus = action;
                }
                if (selectedRows.length > 1) {
                    dataGrid.selectRows(selectedRows, false);
                } else {
                    this.timeout(() => {
                        dataGrid.selectRows(selectedRows[0], false);
                    }, 0);
                    dataGrid.repaint();
                }
            }, 0);
            this.domain.setFlagChange(true);

            this.dataModified();
            this.setHasChanged();
        }
    }

    openTraceable() {
        let dataGrid = getGridInstance( this.ipInspectResultGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows.length > 0) {
            for (let selectedRow of selectedRows) {
                let qty = selectedRow.quantity;
                this.decrementQtyBasedOnAction(selectedRow.mrpStatus, qty);
                this.calculateOpenQuantity();
                //this.domain.inspectDetails.ipRec.openQuantity += qty;
            }
            this.timeout(() => {
                for (let selectedRow of selectedRows) {
                    selectedRow.mrpStatus = 'O';
                }
                if (selectedRows.length > 1) {
                    dataGrid.selectRows(selectedRows, false);
                } else {
                    this.timeout(() => {
                        dataGrid.selectRows(selectedRows[0], false);
                    }, 0);
                    dataGrid.repaint();
                }
            }, 0);
            this.dataModified();
            this.setHasChanged();
        }
    }

    decrementQtyBasedOnAction(action, qty) {
        switch (action) {
            case 'A':
                this.domain.inspectDetails.ipRec.qtyAccepted -= qty;
                break;
            case 'N':
                this.domain.inspectDetails.ipRec.qtyMrb -= qty;
                break;
            case 'S':
                this.domain.inspectDetails.ipRec.qtyScrap -= qty;
                break;
            default:
                break;
        }
    }

    getTotalNcQtyForLinkedNC () {
        if ( this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.inspectDetails.ipRec.ipsn > 0 ) {
            let params = {
                "modLinkFrom":  "IP",
                "modLinkSN":    this.domain.inspectDetails.ipRec.ipsn,
                "businessUnit": this.domain.inspectDetails.ipRec.businessUnit
            };

            this.ipInspectResultService.getTotalNcQtyForLinkedNC( params ).then( data =>{
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#warningMess" ).modal( "show" );
                } else {
                    this.totalNcQtyInLinkedNC = data.totalNcQty;
                    this.createNcEnableDisable();
                }
            } );
        }
    }
    completeInspection () {
        this.critListMessage = "";
        this.warnMessage = "";
        let validateToolsEntered = this.domain.ipSetup.toolNumbersEntered ? this.domain.ipSetup.toolNumbersEntered : null;
        for ( criteria in this.specificCriteriaDTOList ) {
            if ( criteria.toolNumbersRequired == "T" ) {
                let toolCount = 0;
                for ( ipToolUsage in this.inspectionData.ipToolUsageData ) {
                    if ( ipToolUsage.critSN == criteria.critSN ) {
                        toolUsedCount++;
                    }
                }
                if ( criteria.minimumNumberToolsRequired && toolCount < criteria.minimumNumberToolsRequired ) {
                    //criteria.SerialNumber, in case we need to include the SN
                    this.critListMessage += this.vari[0].CRITERIA_CODE + ": " + criteria.critCode + ", " +
                                            this.vari[0].DESCRIPTION + ": " + criteria.critDesc + "\n";
                }
            }
        }
        if ( this.critListMessage && validateToolsEntered ) {
            if ( validateToolsEntered == "M" ) {
                this.warnMessage = this.vari[0].CRITERIA_MINIMUM_TOOLS_WARN;
                angular.element( '#validateToolsWarnModal' ).modal( "show" );
            } else if ( validateToolsEntered == "P" ) {
                this.warnMessage = this.vari[0].CRITERIA_MINIMUM_TOOLS_PREVENT;
                angular.element( '#validateToolsPreventModal' ).modal( "show" );
            } else {
                this.saveInspectionRecord(); // change this to the function that records the completed inspection
            }
        } else {
            this.saveInspectionRecord(); //change this to the function that records the completed inspection
        }
    }

    saveIpRecord() {
        let dataGrid = getGridInstance(this.ipInspectResultGridContainer);
        if ( dataGrid ) {
            dataGrid.saveEditData().then( () => {
                this.saveInspectionRecord();
            });
        } else {
            this.saveInspectionRecord();
        }
    }

    saveInspectionRecord () {
        let params = {
            "ipsn":                this.inspectionData.ipRec.ipsn,
            "isCompleting":        false,
            "isSaving":            true,
            "inspStatus":          this.inspectionData.ipRec.inspStatus,
            "qtyAccepted":         this.traceableRecord ? this.inspectionData.ipRec.qtyAccepted : (this.quantities.qtyAcceptedChanged == 0 ? this.inspectionData.ipRec.qtyAccepted : this.quantities.qtyAcceptedNew),
            "qtyRejected":         this.traceableRecord ? this.inspectionData.ipRec.qtyScrap : (this.quantities.qtyScrapChanged == 0 ? this.inspectionData.ipRec.qtyScrap : this.quantities.qtyScrapNew),
            "qtyMrb":              this.traceableRecord ? this.inspectionData.ipRec.qtyMrb : (this.quantities.qtyMrbChanged == 0 ? this.inspectionData.ipRec.qtyMrb : this.quantities.qtyMrbNew),
            "hostOrderNumber":     this.inspectionData.ipRec.hostOrderNumber,
            "serialNumbers":       this.inspectionData.serialList,
            "inspBy":              this.userData.loginId,
            "businessUnit":        this.userData.businessUnit,
            "remarksUpdated":      this.inspectionData.ipRec.remarksUpdated == true ? true : false,
            "inspectorRemarks":    this.currentInspectorRemarks,
            "inspectorAttachment": this.inspectionData.ipRec.attachmentGrp,
            "dateInsp":            this.inspectionData.ipRec.dateInsp ? this.dateToFrmtDateDetailedWithoutAmPm(this.inspectionData.ipRec.dateInsp) : null,
            "country":             this.inspectionData.ipRec.country,
            "additionalChanges":   this.inspectionData.ipRec.additionalChanges
        };
        if (this.inspByFlag) {
            params.inspBy = this.inspectionData.ipRec.inspBy;
            this.inspByFlag = false;
        }
        if ( this.saveFai ) {
            params.faiComplete = this.faiComplete ? "T" : "F";
            params.faiPartType = this.faiPartType;
            params.faiFaiType = this.faiFaiType;
            params.faiSerialNum = this.faiSerialNumber;
            params.faiOrgCode = this.faiSupplierCode;
            params.faiPoNumber = this.faiPONumber;
            params.faiReason = this.faiPartialReason;
        }

        this.ipInspectResultService.ipInspectionSave( params ).then( data => {
            console.log( "saveCompletion", data );
            if ( data.message ) {
                this.handleValidationErrors( data.message );
                angular.element( '#ipWarningMessageResult' ).modal( 'show' );
            } else {
                this.quantities = {
                    "openQuantity":       0,
                    "qtyAcceptedChanged": 0,
                    "qtyScrapChanged":    0,
                    "qtyMrbChanged":      0,
                    "qtyAcceptedNew":     0,
                    "qtyScrapNew":        0,
                    "qtyMrbNew":          0
                };
                this.domain.setFlagChange( false );
                this.unlockIP( false );
                this.serialUpdated = false;
                this.getData();
            }
        } );
    }
    createNcEnableDisable () {
        this.isCreateNcDisable = false;
        if ( this.domain.ncPwAdmin.allowDocumentCreation == "F" || !this.domain.inspectDetails.ipRec.qtyMrb || this.domain.inspectDetails.ipRec.qtyMrb <= 0
            || ( this.domain.inspectDetails.ipRec.qtyMrb <= this.totalNcQtyInLinkedNC ) || this.domain.inspectDetails.ipTypeObj.usingNcTrace == "F" ) {
            this.isCreateNcDisable = true;
        }
    }

    printLabel () {
        if ( this.domain.inspectDetails.ipTypeObj.labelPrompt === "T" ) {
            this.messageDialogBoxService.show("PRINT_A_LABEL", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    if (this.userData.businessUnitObj.printCsvLblFile == 'C') {
                        this.doDownload();
                    } else if (this.userData.businessUnitObj.printCsvLblFile == 'P') {
                        //this.messageDialogBoxService.show("NO_LABELS_DEFINED", this.enums.MESSAGE_DIALOG_BOX.OK);
                        this.doLabelDownload();
                    } else {
                        this.saveLabelData();
                    }
                }
            });
        } else {
            if (this.userData.businessUnitObj.printCsvLblFile == 'C') {
                this.doDownload();
            } else if (this.userData.businessUnitObj.printCsvLblFile == 'P') {
                this.doLabelDownload();
            } else {
                this.saveLabelData();
            }
        }
    }

    doDownload () {
        this.messageDialogBoxService.show(this.getVariMessage('CSV_CREATED'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            downloadFileFromServer('POST', 'ip/downloadCSV', { 'data': JSON.stringify(this.prepParamsForReport()) });
        });
        // let form = this.constructDownloadForm();
        // form.submit();
        // document.body.removeChild( form );
    }

    doLabelDownload() {
        downloadFileFromServer('PUT', 'ip/downloadPDFlabel', this.prepParamsForLabel());
    }

    saveLabelData() {
        let ipInspectCSVData = this.prepParamsForReport();
        let params = {
            "businessUnit":     this.userData.businessUnit,
            "ipInspectCSVData": ipInspectCSVData
        };

        this.ipInspectService.saveLabelData(params).then(data => {
            if ( data.message ) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.messageDialogBoxService.show(this.vari[0].IP_INSP_LABEL_RECORD_SAVED, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    prepParamsForLabel() {
        let params = {};
        params.workOrder = this.inspectionData.ipRec.workOrder;
        params.partNumber = this.inspectionData.ipRec.partNumber;
        params.partRevision = this.inspectionData.ipRec.partRevision;
        params.businessUnit = this.inspectionData.ipRec.businessUnit;
        params.qtyAccept = this.inspectionData.ipRec.qtyAccepted;
        params.qtyLot = this.inspectionData.ipRec.lotQty;
        params.project = this.inspectionData.ipRec.project;
        params.inspectDate = this.dateToFrmtDateDetailedWithoutAmPm(this.inspectionData.ipRec.dateInsp);
        params.inspectBy = this.inspectionData.ipRec.inspBy;
        return params;
    }

    // constructDownloadForm () {
    //     this.API_BASE_URL = this.restService.getUrl();
    //     var url = this.API_BASE_URL + 'ip/downloadCSV';
    //     var form = document.createElement( "form" );
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     this.addFieldsToDownloadForm( form );

    //     document.body.appendChild( form );
    //     this.warningMessage = this.vari[0].CSV_CREATED;
    //     angular.element( '#warningMess' ).modal( 'show' );

    //     return form;
    // }

    // addFieldsToDownloadForm ( form ) {
    //     let data = JSON.stringify( this.prepParamsForReport() );
    //     let hiddenField = document.createElement( "input" );
    //     hiddenField.setAttribute( "type", "hidden" );
    //     hiddenField.setAttribute( "name", "data" );
    //     hiddenField.setAttribute( "value", data );
    //     form.appendChild( hiddenField );
    // }

    prepParamsForReport () {
        return {
            "workOrder":     this.inspectionData.ipRec.workOrder,
            "partNumber":    this.inspectionData.ipRec.partNumber,
            "partDesc":      this.inspectionData.ipRec.partDesc,
            "lotQty":        this.inspectionData.ipRec.lotQty,
            "qtyAccepted":   this.inspectionData.ipRec.qtyAccepted,
            "loginId":       this.userData.loginId,
            "remarks":       this.currentInspectorRemarks,
            "etiHours":      "",
            "modifications": "",
            "serialList":    this.inspectionData.serialList.map( entry => {
                return {
                    "serialNumber":    entry.serialNum,
                    "childNcsn":       entry.childNcsn,
                    "childNcsnStatus": entry.childNcsnStatus
                };
            } )
        };
    }

    getAvailableNcCriteria () {
        this.ncExists = false;
        let failedCriteriaTemp = [];
        this.failedCriteria = [];
        //Create list of all failed criteria not already used in a NC.
        let critList = this.specificCriteriaDTOList.filter( c => {
            let serialAvailable = false;
            //JPC 4/7/16 ID#31949 if serialized then find the criteria's serial number in seriallist
            if ( this.traceableRecord ) {
                //if the serial number doesn't have a childncsn then the criteria can be used for nc generation.
                let childNcsn = 0;
                let found = false;
                for ( let i = 0; i < this.serialList.length && !found; i++ ) {
                    if ( this.serialList[i].serialNum === c.serialNumber ) {
                        found = true;
                        childNcsn = this.serialList[i].childNcsn;
                        if (childNcsn == null) {
                            childNcsn = 0;
                        }
                    }
                }
                serialAvailable = childNcsn <= 0 ;
            }
            //set ncExists parameter to true if there is a NC associated to the criteria
            if ( c.childNcsn > 0 ) {
                this.ncExists = true;
            }
            let criteriaHasNoChildNcsn = angular.isUndefined( c.childNcsn ) || c.childNcsn == null || c.childNcsn <= 0;
            //return c.defectCode && c.failQty > 0 && ( criteriaHasNoChildNcsn || serialAvailable ) && !c.failed; //JPC 4/6/16 ID#31949
            if (c.failQty > 0 && ( criteriaHasNoChildNcsn || serialAvailable )) {
                failedCriteriaTemp.push(c);
            }
        } );
        //this.failedCritList = critList;
        let prevCrit = {};
        //Only one row per criteria.  So only unique serialNumber, critCode, critSN, and critType combinations.
        failedCriteriaTemp.forEach( c => {
            let crit = {
                "critCode":   c.critCode,
                "critSN":     c.critSN,
                "critType":   c.critType,
                "critSerial": c.serialNumber
            };
            let diff = !angular.equals( crit, prevCrit );
            if ( diff ) {
                prevCrit = crit;
                c.consumed = false; //Mark criteria as not yet used in a NC.
                this.failedCriteria.push( c );
            }
        } );
    }

    createNCFromIP () {
        if (this.domain.inspectDetails &&
            this.domain.inspectDetails.ipTypeObj &&
            this.domain.inspectDetails.ipTypeObj.warnIpCantComplete === 'T') {
            // Do not remove flag from this.completionValidations call
            if (!this.completionValidations(true)) {
                this.messageDialogBoxService.show(this.vari[0].IP_NONCONFORMANCE_CAN_NOT_BE_GENERATED, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        return;
                    });
                });
            } else {
                this.continueNcCreate();
            }
        } else {
            this.continueNcCreate();
        }
    }

    continueNcCreate() {
        this.getAvailableNcCriteria();
        if ( this.failedCriteria.length > 0 ) {
            if ( this.traceableRecord && this.serialList.length === 1 ) {
                this.ipInspectResultService.getOpenNcData( this.domain.inspectDetails.ipRec.workOrder, this.serialList[0].serialNum, this.domain.inspectDetails.ipRec.businessUnit ).then( result => {
                    if ( result.nonconformanceList && result.nonconformanceList.length > 0 && this.domain.ncPwAdmin.allowLinkIpToNc == "T" ) {
                        this.openNcList = result.nonconformanceList;
                        this.promptForNcCreation( "save" );
                    } else {
                        setTimeout( () => {
                            this.openIpNcCriteriaSelect( "save", null, null, null, "save" );
                        }, 250 );
                    }
                } );
            } else {
                setTimeout( () => {
                    this.openIpNcCriteriaSelect( "save", null, null, null, "save" );
                }, 250 );
            }
        } else {
            this.messageDialogBoxService.show("NO_FAILED_CRITERIA", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    promptForNcCreation ( saveMode ) {
        $log.info( 'IpInspectionDetailController::promptForNcCreation()' );
        this.createNcPromptGridConfiguration = this.getCreateNcPromptGridConfiguration();
        this.saveMode = saveMode;
        angular.element( '#createNcPrompt' ).modal( 'show' );
    }

    getCreateNcPromptGridConfiguration () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ipInspectResultService.getCreateNcPromptGridColumns( this.vari[0], this.$scope, this.$compile );
        gridConfig.columnAutoWidth = true;
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 200;
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        gridConfig.onRowUpdating = ( e ) => {
            $log.info( 'onRowUpdating', e );
        };
        return gridConfig;
    }

    // if the user clicks the add to existing button on the promptForNcCreation popup,
    //get the NC data for the selected row and opent the ipnccriteriaselect screen in update mode
    addToExistingNc () {
        let dataGrid = getGridInstance( this.createNcPromptGridContainer );
        let rows = dataGrid.getSelectedRowsData();
        let currentRow = rows[0];
        if ( currentRow ) {
            angular.element( '#createNcPrompt' ).modal( 'hide' );
            setTimeout( () => {
                this.openIpNcCriteriaSelect( "update", currentRow.ncStatus, currentRow.ncnumber, currentRow.ncsn, this.saveMode );
            }, 250 );
        } else {
            this.warningMessage = "Cannot add to existing NC.  A Nonconformance record was not selected.";
            angular.element( '#warningMess' ).modal( 'show' );
        }
    }

    //When there are existing NCs give the user a choice to create a standalone instead of adding defects to an existing NC.
    createNewNC () {
        angular.element( '#createNcPrompt' ).modal( 'hide' );
        setTimeout( () => {
            this.openIpNcCriteriaSelect( "save", null, null, null, this.saveMode );
        }, 250 );
    }

    //Added the parameters - processMode (can be save or update - update indicates we want to update an existing NC),
    //ncStatus is the status of the NC we want to update, ncNumber is the number of the NC we want to update, and saveMode
    //is used to indicate if we are saving the inspection or trying to complete the inspection.
    openIpNcCriteriaSelect ( processMode, ncStatus, ncNumber, ncsn, saveMode ) {
        this.ncStatus = ncStatus;
        this.ncNumber = ncNumber;
        this.processMode = processMode;
        this.ncsn = ncsn;
        //If we are looping back from NC Create, exculde NCs already used.
        let unUsed = this.failedCriteria.filter( row =>{
            return row.consumed === false;
        } );
        this.criteriaSelectGridData = unUsed;
        if ( this.traceableRecord && this.criteriaSelectGridData && this.criteriaSelectGridData.length > 1 ) {
            angular.element( '#ipCriteriaSelectModal' ).modal( 'show' );
            this.selectCriteriaGridConfig = this.getSelectCriteriaGridConfig();
            this.timeout( () => {
                getGridInstance( this.selectCriteriaGridContainer ).refresh();
            }
                , 2000 );
        }

        // const param = {
        //     ipDetailEntryStateParameters: this.entryStateParameters,
        //     saveInspectionRowRequestDTO: null,
        //     failedCriteria: this.failedCriteria,
        //     ipRecordData: {
        //         operationCode: this.data.operation,
        //         stepOrder: this.data.stepOrder,
        //         stepOrderSub: this.data.subStepOrder,
        //         serialList: this.data.serialList,
        //         isSerialized: this.isSerialized,
        //         lotQty: this.data.lotQty,
        //         businessUnit: this.data.businessUnit,
        //         loginId: this.data.loginId,
        //         ipsn: this.data.ipsn,
        //         factoryCode: this.data.factoryCode, //JPC 4/12/16 ID#32343 use IP fields to create NC.
        //         location: this.data.location,
        //         programCode: this.data.programCode,
        //         workCenter: this.data.workCenter,
        //         contract: this.data.contract,
        //         commRefNum: this.data.commRefNum,
        //         project: this.data.project,
        //         partCriticalityCode: this.data.partCriticalityCode,
        //         drawingRev: this.data.drawingRev,
        //         ipSetup: {    //JPC 4/4/16 ID#32281 make sure it picks up the correct memo.
        //             reqCritApproval: this.data.ipSetup.reqCritApproval
        //         },
        //         ipTypeObj: {
        //             critRmrkToNc: this.data.ipTypeObj.critRmrkToNc,
        //             critInstToNc: this.data.ipTypeObj.critInstToNc,
        //             critInstHeaderToNc: this.data.ipTypeObj.critInstHeaderToNc,
        //             critRmrkHeaderToNc: this.data.ipTypeObj.critRmrkHeaderToNc
        //         }
        //     },
        //     measurementRows: this.failedCritList,
        //     allCriteriaUsed: false,
        //     //mwi 6/8/2016 #31965 - used in the nc create screens to determine if we can complete the inspection
        //     //we do not want to complete the inspection if we have not processed all of the criteria
        //     allCriteriaProcessed: critList.length == 0,
        //     //mwi 6/6/2016 - added new parameters for use in ipnccriteriaselect
        //     processMode: processMode,
        //     ncStatus: ncStatus,
        //     ncNumber: ncNumber,
        //     saveMode: saveMode
        // }

        this.allCriteriaUsed = false;
        if ( !this.traceableRecord ) { //For Non-serialized W/O all criteria are used to generate the NC.
            this.allCriteriaUsed = true;
            this.selectedCriteria = angular.merge( [], this.criteriaSelectGridData );
            this.addToExistingNcOrCreateNC();
        } else {
            if ( this.criteriaSelectGridData && this.criteriaSelectGridData.length == 1 ) {
                this.addToExistingNcOrCreateNC();
            } else {
                //JPC 3/14/16 ID#32159 Had to use this timeout solution with dxdatagrid version 15.2.5 and 15.2.7. With 15.2.4 the onInitialized event was used.
                setTimeout( ()=>{
                    getGridInstance( this.selectCriteriaGridContainer ).selectAll();
                }, 250 );
            }
        }
    }

    getSelectCriteriaGridConfig () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.bindingOptions = {
            "dataSource":                    'vm.results',
            'editing.allowColumnResizing':   true,
            'editing.allowColumnReordering': true
        };
        gridConfig.columns = this.ipInspectResultService.getSelectCriteriaGridColumns( this.vari[0], this.traceableRecord, this.$scope, this.$compile );
        gridConfig.columnAutoWidth = true;
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 200;
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            this.hasSelected = e.selectedRowsData.length > 0;
            this.selectAllRelated( e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        gridConfig.onRowUpdating = ( e ) => {
            $log.info( 'onRowUpdating', e );
        };
        return gridConfig;
    }

    selectAllRelated ( e ) { //JPC 4/7/16 ID#31949 select all criteria and serials related to the currently selected or deselected.
        let keyList = [];
        //Create a list of keys and tracked if used in the relation.
        this.criteriaSelectGridData.forEach( row =>{
            row.marked = false;
            keyList.push( row );
        } );
        if ( e.currentSelectedRowKeys.length > 0 ) {
            this.searchRelations( keyList, e.currentSelectedRowKeys );
            let keys = [];
            keyList.filter( row => {
                if ( row.marked ) {
                    keys.push( row );
                }
            } );
            getGridInstance( this.selectCriteriaGridContainer ).selectRows( keys, true );
        } else {
            this.searchRelations( keyList, e.currentDeselectedRowKeys );
            let keys = [];
            keyList.filter( row => {
                if ( row.marked ) {
                    keys.push( row );
                }
            } );
            getGridInstance( this.selectCriteriaGridContainer ).deselectRows( keys, true );
        }
    }
    searchRelations ( keyList, snList ) { //JPC 4/7/16 ID#31949 recurse through all relations.
        let allDone = true;
        let critList = [];
        snList.forEach( sn =>{
            keyList.forEach( row =>{
                if ( !row.marked && row.serialNumber === sn.serialNumber ) {
                    critList.push( row.critCode );
                    row.marked = true;
                    allDone = false;
                }
            } );
        } );
        snList = [];
        if ( !allDone ) {
            allDone = true;
            critList.forEach( critCode =>{
                keyList.forEach( row =>{
                    if ( !row.marked && row.critCode === critCode ) {
                        snList.push( row );
                        row.marked = true;
                        allDone = false;
                    }
                } );
            } );
        }
        if ( !allDone ) {
            this.searchRelations( keyList, snList );
        }
    }

    addToExistingNcOrCreateNC () {
        if ( this.processMode == "save" ) {
            this.getNcTypeListForNCCreation();
        } else {
            if ( this.traceableRecord ) {
                this.onclickCreateNC();
            } else {
                this.generateNC();
            }
        }
    }

    ncTypeSelectClickOk () {
        if ( this.traceableRecord ) {
            this.onclickCreateNC();
        } else {
            this.generateNC();
        }
    }

    getNcTypeListForNCCreation () {
        angular.element( "#ipCriteriaSelectModal" ).modal( "hide" );
        this.ncTypeListGridConfig = this.getNcTypeListGridConfigs();
        let typeSrClass = this.domain.isShopFloorIP ? "P" : ""; // rjw: may or may not need to be assigned, depending on where/how we're creating NC.
        let modLinkFrom = "IP"; // rjw: this will need to be assigned in some places. ie. creating NC from RI should assign RI, NC from IP = IP, etc. Only use NC when we're doing a failchaing (creating child NC from existing NC)

        this.ipInspectResultService.getNcTypeList( modLinkFrom, typeSrClass )
            .then( data => {
                if ( data.message ) {
                    this.warningMessage = data.message;
                    angular.element( "#ncTypeSelectModal" ).modal( "show" );
                } else {
                    if ( data.ncTypeList ) {
                        this.ncTypeListGridData = data.ncTypeList;
                        if (this.domain.isShopFloorIP) {
                            this.ncTypeListGridData = this.ncTypeListGridData.filter(function(obj) {
                                if (obj.appliesToSfeIp == 'T') {
                                    return obj;
                                }
                            });
                        }
                        if ( data.ncTypeList.length > 1 || data.ncTypeList.length == 0 ) {
                            angular.element( '#ncTypeSelectModal' ).modal( 'show' );
                        } else if ( data.ncTypeList.length == 1 ) {
                            this.selectedNcType = this.ncTypeListGridData[0];
                            this.ncTypeSelectClickOk();
                        }
                    } else {
                        this.ncTypeListGridData = [];
                        angular.element( '#ncTypeSelectModal' ).modal( 'show' );
                    }
                }
            } );
    }

    getNcTypeListGridConfigs () {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ipInspectResultService.getNcTypeListGridColumns( this.vari[0], this.$scope, this.$compile );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e, true);
            var dataGrid = getGridInstance( this.ncTypeListGridContainer );
            var keys = dataGrid.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( 0 );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.ncTypeSelectOkClick();
            }
        };
        gridConfig.onKeyDown = ( e ) => {
            $log.info( 'onKeyDown', e.jQueryEvent.key );
            switch ( e.jQueryEvent.key ) {
                case "Enter":
                    e.handled = true;
                    this.ncTypeSelectOkClick();
                    break;
                case "Escape":
                    e.handled = true;
                    angular.element( '#ncTypeSelectModal' ).modal( 'hide' );
                    break;
            }
        };
        return gridConfig;
    }

    onclickCreateNC () {
        if ( this.ncTypeListGridData.length > 0) {
            let ncTypes = gridGetSelectedRowKeys( this.ncTypeListGridContainer );
            if (ncTypes && ncTypes.length) {
                this.selectedNcType = ncTypes[0];
            }
        }
        $log.info( 'Create NC Onclick' );
        let selectedKeys = [];
        if ( this.criteriaSelectGridData && this.criteriaSelectGridData.length == 1 ) {
            selectedKeys = this.criteriaSelectGridData;
        } else {
            selectedKeys = gridGetSelectedRowKeys( this.selectCriteriaGridContainer ); //Only gives the Key row.
        }

        $log.info( 'Selected key row: ', selectedKeys );
        if ( selectedKeys.length > 0 ) {
            //Get the rest of the criteria rows from the serial key.
            this.selectedCriteria = [];
            let crits = [];
            selectedKeys.forEach( key =>{
                if ( this.traceableRecord ) {
                    crits = this.criteriaSelectGridData.filter( row =>{
                        if ( row.serialNumber == key.serialNumber ) {
                            row.consumed = true;
                        }
                        return row.serialNumber === key.serialNumber;
                    } );
                } else {
                    crits = this.criteriaSelectGridData.filter( row =>{
                        if ( row.critCode === key.critCode ) {
                            row.consumed = true;
                        }
                        return row.critCode === key.critCode;
                    } );
                }
                if ( angular.isArray( crits ) ) {
                    this.selectedCriteria = this.selectedCriteria.concat( crits );
                } else {
                    this.selectedCriteria.push( crits );
                }
            } );
            //Has the user selected all the criteria?
            this.allCriteriaUsed = this.criteriaSelectGridData.every( row => {
                return row.consumed === true;
            } );
            $log.info( 'All criteria used? ', this.allCriteriaUsed );
            this.generateNC();
        }
    }

    generateNC () {
        if ( this.ncTypeListGridData.length > 0) {
            let ncTypes = gridGetSelectedRowKeys( this.ncTypeListGridContainer );
            if (ncTypes && ncTypes.length) {
                this.selectedNcType = ncTypes[0];
            }
        }
        $log.info( 'Selected Criteria: ', this.selectedCriteria );
        //Get each criteria as a NC Defect letter. Serialized may have multiple rows per criteria/defect
        let prevCrit = {};
        var uniqueCriteriaList = [];
        //JPC 4/8/16 ID#31949 Sort criteria by critCode, critSn, and critType so finding unique list works.
        this.sortSelectedByCriteria();
        this.selectedCriteria.forEach( row => {
            var crit = {
                "critCode": row.critCode,
                "critSN":   row.critSN,
                "critType": row.critType
            };
            var diff = !angular.equals( crit, prevCrit );
            if ( diff ) {
                prevCrit = crit;
                var currentCriteria = this.selectedCriteria.filter( r =>{
                    return ( r.critCode === row.critCode ) && ( r.critSN === row.critSN ) && ( r.critType === row.critType ) && ( r.serialNumber );
                } );
                var serials = [];
                if ( this.traceableRecord ) {
                    currentCriteria.forEach( r =>{
                        serials.push( r.serialNumber );
                    } );
                    serials = lodash.uniq( serials );
                }
                row.serials = serials;
                uniqueCriteriaList.push( row );
            }
        } );

        $log.info( 'GenerateNC, unique Criteria selected: ', uniqueCriteriaList );
        if ( this.inspectionData.ipTypeObj.critInstToNc === 'T' ) {
            //Get instructions for each unique criteria.
            let insturctionsListRequest = {
                "instructions": []
            };
            //Build the request for each row.  Only one call to the server for all the Instruction memo text.
            uniqueCriteriaList.forEach( row =>{
                if ( row.instructionsMTSN != null && row.instructionsMTSN > 0 ) {
                    let instructionParams = {
                        "critType":        row.critType,
                        "critSN":          row.critSN,
                        "critCode":        row.critCode,
                        "critRev":         row.critRev,
                        "businessUnit":    row.originatingBusinessUnit,
                        "reqCritApproval": this.inspectionData.ipSetup.reqCritApproval,
                        "memoRequestDTO":  {
                            "rStatus":    'A',
                            "mtsn":       row.instructionsMTSN,
                            "moduleType": 'IP'
                        }
                    };
                    insturctionsListRequest.instructions.push( instructionParams );
                }
            } );
            //Call server using insturctionsListRequest.
            this.dataService.getIPInstructionsTextList( insturctionsListRequest ).then( response =>{
                if ( response.data.message ) {
                    this.warningMessage = response.message;
                    angular.element( '#warningMessage' ).modal( 'show' );
                } else {
                    this.createNC( uniqueCriteriaList, response.data );
                }
            } );
        } else {
            this.createNC( uniqueCriteriaList, null );
        }
    }

    createNC ( uniqueCriteriaList, instructionsList, isSerialNumValidated ) {
        //JPC 4/7/16 ID#31949 If all criteria are used then complete the IP.  Nonserialized is handled in ncQtySelect.
        //mwi 6/6/2106 #31965 - added check for allCriteriaProcessed - we only want to run this code if we have populated all the criteria in the inspection
        // if (this.traceableRecord && this.allCriteriaUsed && this.allCriteriaProcessed) {
        //     this.entryStateParams.saveInspectionRowRequestDTO.isCriteriaRowSaving = false;
        //     this.entryStateParams.saveInspectionRowRequestDTO.isSaving = true;
        //      this.entryStateParams.saveInspectionRowRequestDTO.isCompleting = true;
        //     this.dataService.saveInspection(this.entryStateParams.saveInspectionRowRequestDTO, true);  //Don't wait for this to finish.
        // }
        let mrbSerials = this.getSelectedMrbSerials();

        if (!isSerialNumValidated && mrbSerials.length > 0) {
            this.validateSerialNumForNC(mrbSerials, uniqueCriteriaList, instructionsList);
            return;
        }

        //Make a list of unique serial numbers for the TraceableElements.
        let traceableElements = [];
        mrbSerials.forEach( row => {
            let transactSN;

            if (row.serialNum) {
                transactSN = lodash.find( this.serialList, { 'serialNum': row.serialNum } );
            } else if (row.lotCode) {
                transactSN = lodash.find( this.serialList, { 'lotCode': row.lotCode, 'ipTransactPk': row.ipTransactPk } );
            } else if (row.dateCode) {
                transactSN = lodash.find( this.serialList, { 'dateCode': row.dateCode, 'ipTransactPk': row.ipTransactPk } );
            } else if (row.heatCode) {
                transactSN = lodash.find( this.serialList, { 'heatCode': row.heatCode, 'ipTransactPk': row.ipTransactPk } );
            } else if (row.traceCode) {
                transactSN = lodash.find( this.serialList, { 'traceCode': row.traceCode, 'ipTransactPk': row.ipTransactPk } );
            }
            if (transactSN) {
                traceableElements.push( {
                    "businessUnit":      this.inspectionData.ipRec.businessUnit,
                    "transactSn":        0,
                    "serialNumber":      row.serialNum,
                    "dateCode":          row.dateCode,
                    "heatCode":          row.heatCode,
                    "lotCode":           row.lotCode,
                    "traceCode":         row.traceCode,
                    "quantity":          row.quantity ? row.quantity : 1,
                    "modLinkTransactSn": transactSN.ipTransactSn,
                    "modLinkFrom":       "IP"
                } );
            }
        } );

        var defects = [];

        uniqueCriteriaList.forEach( row =>{
            if ( instructionsList ) { //null because this.ipRecordData.ipTypeObj.critInstToNc is "F"alse.
                const arow = instructionsList.instructions.filter( textRow =>{
                    return textRow.critType === row.critType && textRow.critSN === row.critSN && textRow.critCode === row.critCode && textRow.critRev === row.critRev;
                } );
                row.instructions = "";
                if ( angular.isArray( arow ) && arow.length > 0 ) {
                    if ( this.inspectionData.ipTypeObj.critInstHeaderToNc === 'T' ) {
                        row.instructions = "Criteria Instructions: \n";
                    }
                    let htmlText = arow[0].memoHtml;
                    let wrapped = $( "<div>" + htmlText + "</div>" );
                    wrapped.find( "meta" ).remove();
                    wrapped.find( "title" ).remove();
                    row.instructions = row.instructions.concat( wrapped.html() );
                }
            } else {
                row.instructions = "";
            }
            let resultText = "";
            if ( this.inspectionData.ipTypeObj.critRmrkToNc === 'T' ) {
                if ( this.inspectionData.ipTypeObj.critRmrkHeaderToNc ) {
                    resultText = "Remarks: \n";
                }
                resultText = resultText.concat( row.result ? row.result : "" );
            }
            let serials_ = null;
            serials_ = row.serials; //Pass serials for A or V measurementType.
            var critHeader = "";
            if (this.inspectionData.ipTypeObj.critRmrkToNc === 'T' && row.measurementType === 'V' && row.measurementRequired) {
                //                serials = row.serials;
                critHeader = "<p>Criteria Measurements: \n</p>";
                critHeader = critHeader.concat("<p>Criteria Code: ").concat( row.critCode ).concat( " | Criteria Description: " )
                    .concat( row.critDesc ).concat( " | Min: " ).concat( row.specMin ).concat( " | Target: " ).concat( row.target )
                    .concat( " | Max: " ).concat( row.specMax ).concat( "</p>\n" );
                let measurements = this.domain.inspectDetails.specificCriteriaDTOList.filter( c => {
                    return c.critCode === row.critCode && c.critSN === row.critSN && c.critType === row.critType;
                } );
                measurements.forEach( m =>{
                    if ( m.serialNumber ) {
                        critHeader = critHeader.concat( "<p>SN: " ).concat(m.serialNumber && m.serialNumber != "" ? m.serialNumber : "<blank>").concat( " | " );
                    }
                    critHeader = critHeader.concat( "Piece: " ).concat( m.piece )
                        .concat( " |  Variable: " ).concat( m.measure ).concat( "</p>\n" );
                } );
                critHeader = critHeader.concat("\n");
            }
            defects.push( {
                "critCode":        row.critCode,
                "critSN":          row.critSN,
                "critType":        row.critType,
                "defectCode":      row.defectCode,
                "failQty":         row.failQty,
                "instructions":    row.instructions,
                "defectLocation":  "",
                "remarks":         resultText,
                "measurementText": critHeader,
                "loginId":         this.inspectionData.ipRec.loginId,
                "modLinkFrom":     "IP",
                "modLinkSn":       this.inspectionData.ipRec.ipsn,
                "serials":         serials_
            } );
        } );
        const nonconformanceListDto = {
            "ncsn":                this.ncsn ? this.ncsn : 0,
            "modLinkSn":           this.inspectionData.ipRec.ipsn,
            "modLinkFrom":         "IP",
            // "isSerialized":        this.domain.inspectDetails.ipRec.isSerialized == "T",
            "isSerialized":        this.isSerialControlled(mrbSerials),
            "lotControlled":       this.isLotControlled(mrbSerials),
            "lotQty":              this.inspectionData.ipRec.lotQty,
            "ncType":              this.selectedNcType ? this.selectedNcType.typeCode : "",
            "ncTypeRev":           this.selectedNcType ? this.selectedNcType.typeRev : 0,
            "traceableElements":   traceableElements,
            "defects":             defects,
            "factoryCode":         this.inspectionData.ipRec.factoryCode, //JPC 4/12/16 ID#32343 use IP fields to create NC.
            "location":            this.inspectionData.ipRec.location,
            "programCode":         this.inspectionData.ipRec.programCode,
            "workCenter":          this.inspectionData.ipRec.workCenter,
            "contract":            this.inspectionData.ipRec.contract,
            "commRefNum":          this.inspectionData.ipRec.commRefNum,
            "project":             this.inspectionData.ipRec.project,
            "partCriticalityCode": this.inspectionData.ipRec.partCriticalityCode,
            "drawingRev":          this.inspectionData.ipRec.drawingRev,
            "transactionList":     this.getSelectedMrbSerials()
        };
        if ( traceableElements.length > 0 ) {
            //mwi 6/6/2016 #31965 - if we are trying to update an NC then call updateNC otherwise open the NC create screen
            if ( this.processMode == "update" ) {
                this.updateNC( defects, traceableElements, nonconformanceListDto, this.ncStatus, this.ncNumber, this.inspectionData.ipRec.businessUnit, this.dataService.getUser().getLoginId(), this.inspectionData.ipRec.ipsn, this.inspectionData, this.selectedNcType );
            } else {
                this.createNewNCFromIP( this.ncNumber, this.inspectionData, nonconformanceListDto, this.selectedNcType );
                // this.navigateToCreate(null, nonconformanceListDto, null, this.inspectionData, this.selectedNcType);
            }
        } else {
            //JPC 4/15/16 ID#32326 If non-serialized then
            // for a single criteria fail, the nc's qty nc is the fail qty of the single criteria.
            if ( nonconformanceListDto.defects.length == 1 ) {
                nonconformanceListDto.ncQty = nonconformanceListDto.defects[0].failQty;
            } else { //For lot qty > 1, if any failed criteria has failed the entire lot, then the NC's qty NC will be the lot qty.
                let failedFullQty = nonconformanceListDto.defects.some( defect =>{
                    return defect.failQty == this.inspectionData.ipRec.lotQty;
                } );
                if ( failedFullQty ) {
                    nonconformanceListDto.ncQty = this.inspectionData.ipRec.lotQty;
                }
            }

            if ( nonconformanceListDto.lotQty == 1 ) {
                nonconformanceListDto.ncQty = 1;
                nonconformanceListDto.inspectionQty = 1;
                if ( this.processMode == "update" ) {
                    this.updateNC( defects, traceableElements, nonconformanceListDto, this.ncStatus, this.ncNumber, this.inspectionData.ipRec.businessUnit, this.dataService.getUser().getLoginId(), this.inspectionData.ipRec.ipsn, this.inspectionData, this.selectedNcType );
                } else {
                    this.createNewNCFromIP( this.ncNumber, this.inspectionData, nonconformanceListDto, this.selectedNcType );
                }
            } else {
                this.quantitySelectPrompt( this.ncNumber, this.inspectionData, nonconformanceListDto, this.selectedNcType );
            }

            // this.entryStateParams.businessUnit = this.ipRecordData.businessUnit;
            // this.entryStateParams.ipsn = this.ipRecordData.ipsn;
        }
    }

    isSerialControlled(mrbSerials) {
        let isSerialControlled = false;
        if (mrbSerials && mrbSerials.length > 0) {
            for (let index in mrbSerials) {
                if (mrbSerials[index].serialNum) {
                    isSerialControlled = true;
                    break;
                }
            }
        }
        return isSerialControlled;
    }

    isLotControlled(mrbSerials) {
        let isLotControlled = false;
        if (mrbSerials && mrbSerials.length > 0) {
            for (let index in mrbSerials) {
                if (mrbSerials[index].lotCode || mrbSerials[index].dateCode || mrbSerials[index].heatCode) {
                    isLotControlled = true;
                    break;
                }
            }
        }
        return isLotControlled;
    }

    sortSelectedByCriteria () { //JPC 4/6/16 ID#31949
        this.selectedCriteria.sort( ( a, b ) =>{
            let v1 = 0;
            if ( a.critCode > b.critCode ) {
                v1 = 1;
            }
            if ( a.critCode < b.critCode ) {
                v1 = -1;
            }
            if ( v1 === 0 ) {
                let v2 = a.critSN - b.critSN;
                if ( v2 === 0 ) {
                    if ( a.critType > b.critType ) {
                        return 1;
                    }
                    if ( a.critType < b.critType ) {
                        return -1;
                    }
                    return 0;
                } else {
                    return v2;
                }
            }
            return v1;
        } );
    }

    quantitySelectPrompt ( ncNumber, inspectionData, nonconformanceListDto, selectedNcType ) {
        angular.element( "#ncQtySelect" ).modal( "show" );
        this.lotQty = 0;
        this.inspectionQty = 0;
        this.ncQty = 0;
        if ( nonconformanceListDto && nonconformanceListDto.lotQty ) {
            $log.info( "using Lot Qty from IP record." );
            this.lotQty = nonconformanceListDto.lotQty;
            if ( nonconformanceListDto.ncQty ) {
                $log.info( "using NC Qty from IP record." );
                this.ncQty = nonconformanceListDto.ncQty;
            }
        }

        this.inspectionQty = this.lotQty;
        this.tempNonconformanceListDto = nonconformanceListDto;
    }

    createNonSNNCFromIP () {
        $log.info( 'Create NC Onclick' );
        let errorMessage = "";
        if ( this.inspectionQty < 1 ) {
            errorMessage = errorMessage.concat( "Inspection Quantity must be greater than zero. \n" );
        }
        if ( this.ncQty < 1 ) {
            errorMessage = errorMessage.concat( "Nonconforming Quantity must be greater than zero. \n" );
        }
        if ( this.inspectionQty > this.lotQty ) {
            errorMessage = errorMessage.concat( "Inspection Quantity must be less than or equal to the Lot Quantity." );
        }
        if ( this.ncQty > this.lotQty ) {
            errorMessage = errorMessage.concat( "Nonconforming Quantity must be less than or equal to the Lot Quantity." );
        }
        if ( errorMessage === "" ) {
            angular.element( "#ncQtySelect" ).modal( "hide" );
            if ( this.tempNonconformanceListDto ) {
                this.tempNonconformanceListDto.inspectionQty = this.inspectionQty;
                this.tempNonconformanceListDto.ncQty = this.ncQty;
            }
            //mwi 6/7/2016 #31965 - call updateNC to update an existing Nc if we are in update mode
            if ( this.processMode == "update" ) {
                this.updateNC( this.tempNonconformanceListDto.defects, this.tempNonconformanceListDto.traceableElements, this.tempNonconformanceListDto, this.ncStatus, this.ncNumber, this.inspectionData.ipRec.businessUnit, this.dataService.getUser().getLoginId(), this.inspectionData.ipRec.ipsn, this.inspectionData, this.selectedNcType );
            } else {
                this.createNewNCFromIP( this.ncNumber, this.inspectionData, this.tempNonconformanceListDto, this.selectedNcType );
            }
        } else {
            this.warningMessage = errorMessage;
            angular.element( "#warningMessage" ).modal( "show" );
        }
    }

    openIpNcHist () {
        this.findFormLoaded.ipNcHistory = true;
        this.timeout(() => {
            this.scope.$emit("OPEN_IP_NC_HIST");
        }, 0);
    }

    closeHistoryModal() {
        this.findFormLoaded.ipNcHistory = false;
        angular.element( "#historyModal" ).modal( "hide" );
    }

    canCreateConfiguration ( selectedRows ) {
        let canUpdate = false;
        let canCreate = false;
        if ( selectedRows.length > 1 ) {
            canCreate = ( !this.inspectionViewOnly && this.isConfigurationRequired() && this.hasAllSerialsWithoutConfiguration( selectedRows ) );
        } else if ( selectedRows.length == 1 ) {
            canCreate = ( !this.inspectionViewOnly && this.isConfigurationRequired() && this.hasAllSerialsWithoutConfiguration( selectedRows ) );
            canUpdate = ( selectedRows[0].configCreated === 'T' && this.domain.inspectDetails.ipPwadmin.allowConfigUpdate === 'T' && this.snSetup.enableConfigUpdate === 'T') ? true : false;
        } else  {
            canCreate = this.isConfigurationRequired();
        }
        return canCreate || canUpdate;
    }

    hasAllSerialsWithoutConfiguration ( selectedRows ) {
        let createConfig = true;
        for ( let i = 0; i < selectedRows.length && createConfig; i++ ) {
            createConfig = selectedRows[i].configCreated === 'T' ? false : true;
        }
        if ( createConfig && selectedRows.length == 0 ) {
            createConfig = false;
        }
        return createConfig;
    }

    isConfigurationRequired () {
        if ( this.domain.inspectDetails.ipPwadmin.allowConfigCreate === 'T' ) {
            return true;
        } else {
            return false;
        }
    }

    clickOnNonTraceableConfiguration () {
        let params = {
            "workOrder":    this.domain.inspectDetails.ipRec.workOrder,
            "partNumber":   this.domain.inspectDetails.ipRec.partNumber,
            "businessUnit": this.userData.businessUnit,
        };
        return this.ipInspectResultService.getConfigurationForNonTraceableIP( params ).then( data =>{
            if ( data.message ) {
                if ( data.message == "NO_RECORD_FOUND" ) {
                    this.createTcForNonTraceableIp();
                } else {
                    this.warningMessage = data.message;
                    angular.element( '#warningMess' ).modal( 'show' );
                }
            } else {
                if ( data.snUpperLevel) {
                    let params = {
                        "workOrder":  this.domain.inspectDetails.ipRec.workOrder,
                        "partNumber": this.domain.inspectDetails.ipRec.partNumber,
                        "snSetup":    this.snSetup,
                        "snPwadmin":  this.snPwadmin,
                        "accessType": "E"
                    };
                    if ( this.fromState.indexOf( 'shopfloorexecution' ) !== -1 ) {
                        this.$state.go( 'app.shopfloorexecution.sfetraceableconfiguration.sfetcdetail', params );
                    } else {
                        this.$state.go( 'app.traceableconfiguration.tcdetail', params );
                    }
                } else {
                    this.createTcForNonTraceableIp();
                }
            }
        } );
    }

    createTcForNonTraceableIp () {
        this.tccTopView = this.ipInspectResultService.getTccTop();
        this.tccMiddleView = this.tcDetailService.getTccMiddle(true);
        this.tccBottomView = this.tcDetailService.getTccBottom();
        let combinedArrayOfAllSection = [ this.tccTopView, this.tccMiddleView, this.tccBottomView ];
        this.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
        this.startCreateConfigForNonTraceableIp();
        this.assignViewDataSourcesTc( this.tccTopView, this.tccMiddleView, this.tccBottomView );
        angular.element( '#sfeSnCreateConfigModal' ).modal( 'show' );
    }

    startCreateConfigForNonTraceableIp () {
        this.tccData = {};
        this.tccData.workOrder = this.domain.inspectDetails.ipRec.workOrder;
        this.tccData.partNumber = this.domain.inspectDetails.ipRec.partNumber;
        this.tccData.partRevision = this.domain.inspectDetails.ipRec.partRevision ? this.domain.inspectDetails.ipRec.partRevision : this.snSetup ? this.snSetup.substPartRev : 'N/A';
        this.tccData.quantity = this.domain.inspectDetails.ipRec.lotQty;
        this.tccData.ipsn = this.domain.inspectDetails.ipRec.ipsn;
        this.lookUpUIElementById.tccOperationCode.isRequired = this.snSetup && this.snSetup.operationValidate == 'V' ? true : false;
        this.tccData.useTraceBom = 'T';
        this.tccData.usePickList = 'T';
        this.tccData.lotCode = '';
        this.getWorkOrderLotCode();
        this.tccData.ulComments = '';
        let self = this;
        this.defaultOperationWarningMessage = self.vari[0].USE_DEFAULT_OPERATION_CODE_FOR_TC;
        this.assignViewDataSourcesTc( this.tccTopView, this.tccMiddleView, this.tccBottomView );
        this.getUserPreference().then( () => {
            if ( self.enableDefaultOperationCodeForNewTC && self.promptWhenSNAssignTCCreateIsInited ) {
                angular.element( '#warningMessYesNoUseDefaultOperation' ).modal( 'show' );
                self.defaultOperationWarningMessage = self.vari[0].USE_DEFAULT_OPERATION_CODE_FOR_TC;
            } else if ( self.enableDefaultOperationCodeForNewTC ) {
                self.useDefaultOpCode( true );
            } else if ( !self.enableDefaultOperationCodeForNewTC ) {
                self.useDefaultOpCode( false );
            }
        } );
    }

    getWorkOrderLotCode() {
        if (this.tccData.workOrder) {
            let params = {
                "workOrder":    this.tccData.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            return this.dataService.getWorkOrder(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    if (data.data.workOrder) {
                        this.tccData.lotCode = data.data.workOrder.lotCode;
                    }
                }
            });
        }
    }

    navigateToTc ( selectedRow ) {
        let params = {
            "serialNum":  selectedRow.serialNum,
            "partNumber": selectedRow.partNumber,
            "workOrder":  this.domain.inspectDetails.workOrder.workOrder,
            "snSetup":    this.snSetup,
            "snPwadmin":  this.snPwadmin,
            "lotCode":    selectedRow.lotCode,
            "dateCode":   selectedRow.dateCode,
            "traceCode":  selectedRow.traceCode,
            "heatCode":   selectedRow.heatCode,
            "ipsn":       this.domain.inspectDetails.ipRec.ipsn,
            "accessType": "E"
        };
        if ( this.fromState.indexOf( 'shopfloorexecution' ) !== -1 ) {
            this.$state.go( 'app.shopfloorexecution.sfetraceableconfiguration.sfetcdetail', params );
        } else {
            this.$state.go( 'app.traceableconfiguration.tcdetail', params );
        }
    }

    clickConfiguration () {
        let dataGrid = getGridInstance( this.ipInspectResultGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        if ( selectedRows.length > 1 ) {
            this.createTc();
        } else if ( selectedRows.length == 1 ) {
            if ( selectedRows[0].configCreated === 'T' ) {
                this.navigateToTc( selectedRows[0] );
            } else {
                this.createTc();
            }
        }
    }

    createTc () {
        this.tccTopView = this.tcDetailService.getTccTop();
        this.tccMiddleView = this.tcDetailService.getTccMiddle(true);
        this.tccBottomView = this.tcDetailService.getTccBottom();
        let combinedArrayOfAllSection = [ this.tccTopView, this.tccMiddleView, this.tccBottomView ];
        this.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
        let dataGrid = getGridInstance( this.ipInspectResultGridContainer );
        let selectedRows = dataGrid.getSelectedRowsData();
        this.initCreateConfig( selectedRows );
        this.assignViewDataSourcesTc( this.tccTopView, this.tccMiddleView, this.tccBottomView );
        angular.element( '#sfeSnCreateConfigModal' ).modal( 'show' );
    }

    assignViewDataSourcesTc ( tccTopView, tccMiddleView, tccBottomView ) {
        this.assignUILayoutDataSources( tccTopView );
        this.assignUILayoutDataSources( tccMiddleView );
        this.assignUILayoutDataSources( tccBottomView );
    }

    initCreateConfig ( selectedRows ) {
        //check for Part Revision
        this.createConfigRowsData = selectedRows;
        this.startCreateConfig();
    }

    startCreateConfig () {
        this.tccData = {};
        let selectedRows = this.createConfigRowsData;
        this.tccData.workOrder = this.domain.inspectDetails.ipRec.workOrder;
        this.tccData.partNumber = this.domain.inspectDetails.ipRec.partNumber;
        this.tccData.ipsn = this.domain.inspectDetails.ipRec.ipsn;
        this.tccData.partRevision = this.domain.inspectDetails.ipRec.partRevision ? this.domain.inspectDetails.ipRec.partRevision : this.snSetup ? this.snSetup.substPartRev : 'N/A';
        this.tccData.serialNumberList = [];
        //When only one row is selected
        if ( selectedRows.length == 1 && selectedRows[0].serialNum ) {
            this.tccData.serialNumber = selectedRows[0].serialNum;
            this.tccData.serialNumberList.push( this.tccData.serialNumber );
            this.lookUpUIElementById.tccSerialNumber.isVisible = true;
            this.tccData.quantity = selectedRows[0].quantity;
        } else if ( selectedRows ) {
            this.tccData.serialNumber = "";
            for ( let key in selectedRows ) {
                if ( selectedRows[key].serialNum ) {
                    this.tccData.serialNumberList.push( selectedRows[key].serialNum );
                }
                this.tccData.quantity = selectedRows[key].quantity ? selectedRows[key].quantity : 1;
            }
        }
        this.tccData.lotCode = lodash.toUpper(selectedRows[0].lotCode);
        this.tccData.serialListToSkipValidation = [];
        this.tccData.dateCode = lodash.toUpper(selectedRows[0].dateCode);
        this.tccData.heatCode = lodash.toUpper(selectedRows[0].heatCode);
        this.tccData.traceCode = lodash.toUpper(selectedRows[0].traceCode);
        this.lookUpUIElementById.tccOperationCode.isRequired = this.snSetup && this.snSetup.operationValidate == 'V' ? true : false;
        if ( this.snSetup && this.snSetup.activateTraceItemConfig == 'T' ) {
            //TODO enable this in future sprint as per req WR-III-35482-0107.15
        } else {
            this.lookUpUIElementById.tccLotCode.isReadOnly = false;
            this.lookUpUIElementById.tccDateCode.isReadOnly = false;
            this.lookUpUIElementById.tccHeatCode.isReadOnly = false;
            this.lookUpUIElementById.tccTraceCode.isReadOnly = false;
        }
        this.tccData.useTraceBom = 'T';
        this.tccData.usePickList = 'T';
        this.tccData.ulComments = '';
        let self = this;
        this.defaultOperationWarningMessage = self.vari[0].USE_DEFAULT_OPERATION_CODE_FOR_TC;
        this.assignViewDataSourcesTc( this.tccTopView, this.tccMiddleView, this.tccBottomView );
        this.getUserPreference().then( () => {
            if ( self.enableDefaultOperationCodeForNewTC && self.promptWhenSNAssignTCCreateIsInited ) {
                angular.element( '#warningMessYesNoUseDefaultOperation' ).modal( 'show' );
                self.defaultOperationWarningMessage = self.vari[0].USE_DEFAULT_OPERATION_CODE_FOR_TC;
            } else if ( self.enableDefaultOperationCodeForNewTC ) {
                self.useDefaultOpCode( true );
            } else if ( !self.enableDefaultOperationCodeForNewTC ) {
                self.useDefaultOpCode( false );
            }
        } );
    }

    validateData() {
        if (!this.tccData.partNumber || !this.tccData.workOrder) {
            let warningMessage = this.getVariMessage('PLEASE_ENTER_A_WORK_ORDER_AND_PART_NUMBER_BEFORE_CONTINUING');
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        } else if (!this.tccData.operationCode) {
            let warningMessage = this.getVariMessage('PLEASE_ENTER_AN_OPERATION_CODE_BEFORE_CONTINUING');
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(choice => {
                this.timeout(() => {
                    $('#tccOperationCode').focus();
                }, 100);
            });
            return false;
        }
        return true;
    }

    retrivePartRev () {
        if (!this.validateData()) {
            return;
        }
        angular.element( '#sfeSnCreateConfigModal' ).modal( 'hide' );
        let params = {
            "loginId":      this.userData.loginId,
            "workOrder":    this.domain.inspectDetails.ipRec.workOrder,
            "partNumber":   this.domain.inspectDetails.ipRec.partNumber,
            "businessUnit": this.userData.businessUnit,
            "partRevision": this.domain.inspectDetails.ipRec.partRevision
        };
        return this.ipInspectResultService.getConfigurationPartRev( params ).then( data =>{
            this.configurationPartRev = data.partRev ? data.partRev : this.domain.inspectDetails.ipRec.partRevision ? this.domain.inspectDetails.ipRec.partRevision : this.snSetup.substPartRev;
            if ( data.message ) {
                if ( data.message == "NO_TC_BOM_FOUND" ) {
                    this.partRevWarningMessage = this.vari[0].NO_TC_BOM_FIND_WANT_TO_YES_NO;
                    angular.element( '#noTcBomWarningMessYesNo' ).modal( 'show' );
                } else if ( data.message == "SINGLE_TC_BOM_FOUND" ) {
                    this.partRevWarningMessage = this.vari[0].SINGLE_TC_BOM_FIND_WANT_TO_YES_NO;
                    this.partRevWarningMessage = this.partRevWarningMessage.replace( "%1%", this.configurationPartRev );
                    angular.element( '#singleTcBomWarningMessYesNo' ).modal( 'show' );
                } else if ( data.message == "MULTIPLE_TC_BOM_FOUND" ) {
                    this.snBOMUpperList = data.snBOMUpperList;
                    this.multipleTCBom = true;
                    angular.element( '#bomPartRevisionModal' ).modal( 'show' );
                    if (this.snBOMUpperList.length > 0) {
                        getGridInstance(this.selectBOMPartRevContainer).selectRows(this.snBOMUpperList[0], false);
                    }
                } else {
                    this.warningMessage = data.message;
                    angular.element( '#warningMess' ).modal( 'show' );
                }
            } else {
                this.createTCConfig();
            }
        } );
    }

    noTcBomModalResponseYes () {
        this.onlyCreateSNUpper = true;
        this.createTCConfig();
    }

    noTcBomWarningResponse () {
        angular.element( '#noTcBomWarningMessYesNo' ).modal( 'hide' );
        angular.element( '#sfeSnCreateConfigModal' ).modal( 'hide' );
    }

    singleTcBomWarningResponse () {
        angular.element( '#singleTcBomWarningMessYesNo' ).modal( 'hide' );
        angular.element( '#sfeSnCreateConfigModal' ).modal( 'hide' );
    }

    singleTcBomModalResponseYes () {
        this.createTCConfig();
    }

    getUserPreference () {
        let params = {
            "loginId": this.userData.loginId,
        };
        return this.dataService.getUserPref( params ).then( result =>{
            if ( result.data.ldata ) {
                let userPrefdata = JSON.parse( result.data.ldata );
                this.enableDefaultOperationCodeForNewTC = userPrefdata.enableDefaultOperationCodeForNewTC;
                this.defaultOperationCode = userPrefdata.defaultOperationCode;
                this.promptWhenSNAssignTCCreateIsInited = userPrefdata.promptWhenSNAssignTCCreateIsInited;
                this.ClockOffCompletingSFEOP = userPrefdata.ClockOffCompletingSFEOP;
            } else {
                this.enableDefaultOperationCodeForNewTC = false;
                this.defaultOperationCode = '';
                this.promptWhenSNAssignTCCreateIsInited = false;
                this.ClockOffCompletingSFEOP = false;
            }
        } );
    }

    useTraceableBOM ( confirmUse ) {
        if ( !confirmUse ) {
            this.tccData.useTraceBom = "F";
        } else {
            this.tccData.useTraceBom = "T";
        }
        angular.element( '#warningMessYesNoUseTraceableBom' ).modal( 'hide' );
        this.createConfig( true );
    }

    useDefaultOpCode ( confirmUse ) {
        if ( !confirmUse ) {
            this.tccData.operationCode = this.snSetup.defaultOpcodeConfig;
        } else {
            this.tccData.operationCode = this.defaultOperationCode;
        }
        this.assignViewDataSourcesTc( this.tccTopView, this.tccMiddleView, this.tccBottomView );
        angular.element( '#warningMessYesNoUseDefaultOperation' ).modal( 'hide' );
    }

    createTCConfig () {
        // if ( this.snSetup.useAllRevsWhenUsingBom == "T" && this.tccData.workOrder == "N/A" ) {
        //     let params = {
        //         "workOrder":    this.tccData.workOrder,
        //         "businessUnit": this.userData.businessUnit,
        //         "partNumber":   this.tccData.partNumber
        //     };
        //     this.ipInspectResultService.getTraceableBOMUpper( params ).then ( ( data ) => {
        //         if ( data.message ) {
        //             this.warningMessage = data.message;
        //             angular.element( '#warningMess' ).modal( 'show' );
        //         } else {
        //             if ( data.snBOMUpperList.length > 0 ) {
        //                 this.snBOMUpperList = data.snBOMUpperList;
        //                 this.bomPartRevExits = true;
        //                 angular.element( '#bomPartRevisionModal' ).modal( 'show' );
        //             } else {
        //                 this.createConfig();
        //             }
        //         }
        //     } );
        // } else {
        this.createConfig();
        // }
    }

    createConfig ( useTraceableBomConfirmed ) {
        $log.info( "createConfig" );
        //Ask user to use traceable config BOM
        if ( !useTraceableBomConfirmed ) {
            if ( this.tccData.useTraceBom === 'F' && this.snPwadmin.promptUserForBom === 'T' ) {
                angular.element( '#warningMessYesNoUseTraceableBom' ).modal( 'show' );
                this.warningMessage = this.vari[0].DO_YOU_WANT_TO_USE_BOM;
                return;
            }
            //  else if (this.snPwadmin.promptUserForBom === 'F') {
            //     this.tccData.useTraceBom = 'T';
            // }
        }
        let self = this;
        let params = angular.copy( this.tccData );
        if ( this.bomPartRevExits ) {
            params.partRevision = this.BOMPartRevRowSelectedData.ulPartRev;
            this.bomPartRevExits = false;
        } else {
            params.partRevision = this.configurationPartRev ? this.configurationPartRev : (this.snSetup ? this.snSetup.substPartRev : 'N/A');
        }
        params.skipOperationCodeValidation = this.skipOperationCodeValidation ? this.skipOperationCodeValidation : false;
        params.skipBomUpperLevelValidation = this.skipBomUpperLevelValidation ? this.skipBomUpperLevelValidation : false;
        params.onlyCreateSNUpper = this.onlyCreateSNUpper ? this.onlyCreateSNUpper : false;
        params.loginId = this.userData.loginId;
        params.businessUnit = this.userData.businessUnit;
        this.ipInspectResultService.createTc( params ).then ( ( data ) => {
            self.failedSerialList = [];
            if ( data.message ) {
                if ( data.message == "INVALID_OPERATION_CODE" ) {
                    if ( self.snSetup.operationValidate === 'V' || self.snSetup.operationValidate === 'N' ) {
                        self.validationWarningMessage = self.vari[0].WARNING_ENTER_VALID_OPERATION_CODE;
                        self.tccData.operationCode = "";
                        self.operationCodeField = true;
                        angular.element( '#validationWarningMess' ).modal( 'show' );
                    }
                    if ( self.snSetup.operationValidate === 'L' ) {
                        self.validationWarningMessage = self.vari[0].SOFT_OPERATION_CODE_YES_NO;
                        self.operationCodeField = true;
                        angular.element( '#validationWarningMessYesNo' ).modal( 'show' );
                    }
                } else if ( data.message == "NO_TRACEABLE_BOM_FOR_PN" ) {
                    self.validationWarningMessage = self.vari[0].NO_TC_BOM_FIND_WANT_TO_YES_NO;
                    self.NO_TRACEABLE_BOM_FOR_PN = true;
                    angular.element( '#validationWarningMessYesNo' ).modal( 'show' );
                } else if ( data.message == "INVALID_SERIAL_NUM" ) {
                    self.failedSerialList = data.invalidSerialList;
                    let serial = null;
                    if ( self.failedSerialList.length > 0 ) {
                        serial = self.failedSerialList[0]; //Always display error for first failed serial in list
                    }
                    if ( self.snSetup.cnfgUSnValidate === 'V' ) {
                        self.validationWarningMessage = self.vari[0].PREVENT_INVALID_SERIAL_NUM;
                        self.serialNumberValidationFailed = true;
                        self.validationWarningMessage = self.validationWarningMessage.replace( "%1%", self.tccData.partNumber );
                        self.validationWarningMessage = self.validationWarningMessage.replace( "%2%", serial );
                        angular.element( '#validationWarningMess' ).modal( 'show' );
                    }
                    if ( self.snSetup.cnfgUSnValidate === 'L' ) {
                        self.validationWarningMessage = self.vari[0].WARN_INVALID_SERIAL_NUM;
                        self.serialNumberValidationFailed = true;
                        self.validationWarningMessage = self.validationWarningMessage.replace( "%1%", self.tccData.partNumber );
                        self.validationWarningMessage = self.validationWarningMessage.replace( "%2%", serial );
                        angular.element( '#validationWarningMessYesNo' ).modal( 'show' );
                    }
                } else if ( self.vari[0][data.message] ) {
                    self.warningMessage = self.vari[0][data.message];
                    angular.element( '#warningMess' ).modal( 'show' );
                } else {
                    self.warningMessage = data.message;
                    angular.element( '#warningMess' ).modal( 'show' );
                }
            } else {
                // angular.element( '#sfeSnCreateConfigModal' ).modal( 'hide' );
                for ( let responseRows in data.assignedTransectionList ) {
                    for ( let rows in self.ipInspectResultGridData ) {
                        if (self.ipInspectResultGridData[rows].serialNum == data.assignedTransectionList[responseRows].serialNum &&
                            self.ipInspectResultGridData[rows].lotCode == data.assignedTransectionList[responseRows].lotCode &&
                            self.ipInspectResultGridData[rows].heatCode == data.assignedTransectionList[responseRows].heatCode &&
                            self.ipInspectResultGridData[rows].dateCode == data.assignedTransectionList[responseRows].dateCode) {
                            self.ipInspectResultGridData[rows].configCreated = data.assignedTransectionList[responseRows].configCreated;
                        }
                    }
                }
            }
        } );
    }

    cancelPartRevSelect () {
        angular.element( '#bomPartRevisionModal' ).modal( 'hide' );
        angular.element( '#sfeSnCreateConfigModal' ).modal( 'hide' );
    }

    partRevFromModal () {
        // if ( this.multipleTCBom ) {
        //     this.startCreateConfig();
        // }
        this.createConfig(true);
    }

    warningResponse () {
        if ( this.operationCodeField ) {
            if ( this.snSetup.operationValidate === 'L' ) {
                angular.element( '#validationWarningMessYesNo' ).on( 'hidden.bs.modal', ( e ) => {
                    $( '#operationCode' ).focus();
                } );
            } else {
                angular.element( '#validationWarningMess' ).on( 'hidden.bs.modal', ( e ) => {
                    $( '#operationCode' ).focus();
                } );
            }
            this.tccData.operationCode = "";
            this.skipOperationCodeValidation = false;
            this.operationCodeField = false;
        }
        if ( this.serialNumberValidationFailed ) {
            //Auto select first row with invalid serial number
            let dataGrid = getGridInstance( this.ipInspectResultGridContainer );
            let selectedRows = dataGrid.getSelectedRowsData();
            if ( this.failedSerialList.length > 0 ) {
                for ( let i = 0; i < selectedRows.length ; i++ ) {
                    if ( selectedRows[i].serialNum == this.failedSerialList[0] ) {
                        dataGrid.selectRows( selectedRows[i], false );
                    }
                }
            }
            this.tccData.skipSerialPartValidation = false;
            this.serialNumberValidationFailed = false;
        }
        if ( this.NO_TRACEABLE_BOM_FOR_PN ) {
            angular.element( '#validationWarningMessYesNo' ).modal( 'hide' );
            this.NO_TRACEABLE_BOM_FOR_PN = false;
            this.skipBomUpperLevelValidation = false;
        }
    }

    modalResponseYes () {
        if ( this.operationCodeField ) {
            angular.element( '#validationWarningMessYesNo' ).on( 'hidden.bs.modal', ( e ) => {
                $( '#operationCode' ).blur();
            } );
            this.skipOperationCodeValidation = true;
            this.operationCodeField = false;
        }
        if ( this.serialNumberValidationFailed ) {
            if ( this.failedSerialList.length > 0 ) {
                this.tccData.serialListToSkipValidation.push( this.failedSerialList[0] );
            }
            // this.tccData.skipSerialPartValidation = true;
            this.serialNumberValidationFailed = false;
            this.createConfig(true);
        }
        if ( this.NO_TRACEABLE_BOM_FOR_PN ) {
            angular.element( '#validationWarningMessYesNo' ).modal( 'hide' );
            this.NO_TRACEABLE_BOM_FOR_PN = false;
            this.skipBomUpperLevelValidation = true;
            this.createConfig(true);
        }
    }

    getSnSetup () {
        let self = this;
        return this.dataService.getSnSetup().then( data => {
            $log.info( 'getSnSetup: ', data );
            let message = data.data.message;
            if ( message ) {
                self.warningMessage = self.vari[0][message] ? self.vari[0][message] : message;
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                self.snSetup = data.data.snSetup;
            }
        } );
    }

    //get SN PwAdmin Data
    getPwadmin () {
        let self = this;
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getSnPwAdmin( params )
            .then( data => {
                $log.info( 'getSnPwAdmin: ', data.data );
                if ( data.data.message ) {
                    self.warningMessage = data.data.message;
                    angular.element( "#warningMess" ).modal( "show" );
                } else {
                    self.snPwadmin = data.data.snPwadmin;
                }
            } );
    }

    openOperationFind () {
        let opFindParams = {};
        opFindParams.appliesTo = [ "APPLIES_TO_ROUTING" ];
        angular.element( '#OperationFind' ).modal( 'show' );
        openOperationFindForm ( this, opFindParams );
    }

    selectOperationFind ( selectedRow ) {
        angular.element( '#OperationFind' ).modal( 'hide' );
        if ( selectedRow ) {
            this.tccData.operationCode = selectedRow[0].operationCode;
        }
    }

    canEditIP () {
        let returnVal = true;
        if (this.domain.lockedByOther) {
            returnVal = false;
        } else if ( this.domain.IPAccess !== 'E' ) {
            returnVal = false;
        } else if ( this.domain.locus === 'SFE' ) {
            returnVal = this.domain.sfePwAdmin.shopFloorInspection === 'T' && !(this.domain.externalDomain && this.domain.externalDomain.sfeViewOnly) && !this.domain.ncHoldStatusWorkflow;
        } else if (this.domain.ncHoldStatusWorkflow) {
            returnVal = false;
        }
        return returnVal;
    }

    drilldownRevisedBy ( index ) {
        let datagrid = getGridInstance( this.ipInspectResultGridContainer );
        let key = datagrid.getKeyByRowIndex( index );
        if ( key ) {
            datagrid.byKey( key ).then( data => {
                this.viewInfoDrilldown( data.whoResp, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
            } );
        }
    }

    updateInstructionRemarks() {
        this.dataModified();
        this.setHasChanged();
        this.inspectionData.ipRec.remarksUpdated = true;
    }

    saveinspectorRemarksAttachments(attachment) {
        this.inspectionData.ipRec.attachmentGrp = attachment;
        this.dataModified();
        this.setHasChanged();
    }

    resetToOrig () {
        $log.info( "resetToOrig" );
        this.setFlagChange( false );
        this.unlockIP( false );
        this.getData();
    }

    addStandardRemarks () {
        angular.element( '#memoTextQuery' ).modal( 'show' );
        openMemoTextFindForm( this, "appliesToIpCriteria", true);
    }

    memoTextFindFormGridClickOK ( data, attachmentGrp, memoFindFormAttachSettings, textAction) {
        angular.element( "#memoTextQuery" ).modal( "hide" );

        if (textAction == 'P' && this.currentInspectorRemarks ) {
            this.currentInspectorRemarks = data + "\n" + this.currentInspectorRemarks;
        } else if (textAction == 'A' && this.currentInspectorRemarks ) {
            this.currentInspectorRemarks = this.currentInspectorRemarks + "\n" + data;
        } else {
            this.currentInspectorRemarks = data;
        }
        this.inspectionData.ipRec.remarksUpdated = true;
        this.dataModified();
        this.setHasChanged();
    }

    viewSpcPastResults() {
        if (this.domain.inspectDetails.ipRec.inspStatus == 'C') {
            this.actuallyViewSpcPastResults();
        } else {
            this.warningMessage = this.vari[0].INSPECTION_NOT_COMPLETE_SPC_WILL_NOT_INCLUDE_DATA;
            this.modalContinue = () => {
                this.modalContinue = () => null;
                this.modalNo = () => null;
                this.actuallyViewSpcPastResults();
            };
            angular.element('#warningMessageYesNo').modal('show');
        }
    }

    actuallyViewSpcPastResults() {
        this.findFormLoaded.spcPastResultsDetails = true;
        let spcCritSn =  this.getCritSnForSpc();
        this.timeout(() => {
            let params = {
                "partNumber":    this.inspectionData.ipRec.partNumber,
                "machine":       'FROMIP',
                "businessUnit":  this.inspectionData.ipRec.businessUnit,
                "workCenter":    this.inspectionData.ipRec.workCenter,
                "operationCode": this.inspectionData.ipRec.operationCode,
                "critSn":        spcCritSn
            };
            openStandaloneSpcPastResultsDetails(params);
        }, 0);
    }

    getCritSnForSpc() {
        let critSn = [];
        let mp = new Map();
        for (let i = 0;i < this.specificCriteriaDTOList.length;i++) {
            let sn = this.specificCriteriaDTOList[i].spcCritSn;
            if (!mp.has(sn)) {
                mp.set(sn, 1);
                critSn.push(sn);
            }
        }
        return critSn;
    }

    openTraceableHistory() {
        this.traceableHistoryListGridConfig = this.getTraceableHistoryListGridConfig();
        let params = {
            "workOrder":    this.inspectionData.ipRec.workOrder,
            "serialNumber": this.ipResultTransRow.serialNum,
            "partNumber":   this.ipResultTransRow.partNumber,
            "businessUnit": this.userData.businessUnit
        };
        this.ipInspectResultService.getTraceHistoryList(params).then(result => {
            if (result.message) {
                this.warningMessage = data.data.message;
                angular.element( "#warningMess" ).modal( "show" );
            } else {
                this.traceableHistoryListGridData = result.ipTraceHistsList;
                angular.element( '#traceableHistoryModal' ).modal( 'show' );
            }
        });
    }

    getTraceableHistoryListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.ipInspectResultService.getTraceHistoryGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 300;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            getGridInstance( this.traceableHistoryListGridContainer ).option( 'selection.mode', 'single' );
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.component.getSelectedRowsData() && e.component.getSelectedRowsData()[0]) {
                this.selectTraceHistRow = e.component.getSelectedRowsData()[0];
                this.traceHistoryAttachSettings.attachmentGrp = this.selectTraceHistRow.attachmentGrp;
                this.getMemoText(this.selectTraceHistRow);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        return gridConfig;
    }

    getMemoText(row) {
        let memoParams = {
            "moduleType":   "IP",
            "rStatus":      "A",
            "businessUnit": this.userData.businessUnit,
            "mtsn":         row.transHistMtsn
        };
        this.dataService.getMemoText(memoParams).then(res => {
            if (res.data.message) {
                this.warningMessage = res.data.message;
                angular.element( "#warningMess" ).modal( "show" );
            } else {
                this.traceHistoryMemoText = res.data.text;
            }
        });
    }

    getEditorConfigForInspRem() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 150;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.updateInstructionRemarks();
                }
            });
        };
        editorConfig.readOnly = '!vm.canEditIP() || (vm.domain.inspectDetails.ipRec.inspStatus == "C" && vm.domain.inspectDetails.ipPwadmin.editClosedInsp !== "T")';
        editorConfig.bindingOptions = {
            "value":    'vm.currentInspectorRemarks',
            "readOnly": '!vm.canEditIP() || (vm.domain.inspectDetails.ipRec.inspStatus == "C" && vm.domain.inspectDetails.ipPwadmin.editClosedInsp == "F") || vm.domain.lockedByOther',
            "disabled": 'false'
        };
        return editorConfig;
    }

    openZoomMemo(id) {
        let inspectorRemarksElement = {
            "id":            id,
            "dataSource":    this,
            "bindValue":     'currentInspectorRemarks',
            "ngChangeEvent": this.instructionRemarksEdited,
        };
        this.zoomElement = inspectorRemarksElement;
        angular.element("#zoomMemo").modal("show");
        openZoomMemoForm(this, this.vari[0].INSPECTOR_REMARKS);
    }

    dataModified() {
        this.domain.setFlagChange(true);
        if (this.domain.inspectDetails && this.domain.inspectDetails.ipRec && this.domain.lockedSn != this.domain.inspectDetails.ipRec.ipsn) {
            super.lockRecord(this.domain.inspectDetails.ipRec.ipsn);
        }
    }

    setScreenViewOnly() {
        let combinedArrayOfAllSection = [ this.traceableView1, this.traceableView2, this.nonTraceableView1, this.nonTraceableView2, this.nonTraceableView3 ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    isCreateNcDisabled() {
        return this.isCreateNcDisable || !this.traceableRecord || this.getSelectedMrbSerials().length == 0;
    }

    getSelectedMrbSerials () {
        let serials = [];
        let dataGrid = getGridInstance(this.ipInspectResultGridContainer);
        if (dataGrid) {
            let selectedSerials = dataGrid.getSelectedRowsData();
            for (let serial of selectedSerials) {
                if (serial.mrpStatus == 'N' && !serial.childNcsn) {
                    serials.push(serial);
                }
            }
        }
        return serials;
    }

    validateSerialNumForNC(mrbSerials, uniqueCriteriaList, instructionsList) {
        let failedSerials = [];
        mrbSerials.forEach(serial => {
            // TWJ-4901 issue is one or the other serial numbers when trace by is lot could be null or blank string
            let index = this.selectedCriteria.findIndex(row => ((row.serialNumber === serial.serialNum) || ((row.serialNumber == null || row.serialNumber == "") && (serial.serialNum == null || serial.serialNum == ""))));
            if (index < 0) {
                failedSerials.push(serial.serialNum);
            }
        });
        if (failedSerials.length > 0) {
            let warningMessage = this.getVariMessage('ONE_OR_MORE_SERIAL_NUMBERS_NOT_ASSOCIATED_TO_FAILED_CRITERIA_CODE');
            warningMessage += "\n";
            failedSerials.forEach(serial => warningMessage += "\n" + serial);
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.createNC(uniqueCriteriaList, instructionsList, true);
                    }
                });
        } else {
            this.createNC(uniqueCriteriaList, instructionsList, true);
        }
    }

    openUidForm () {
        let dataGrid = getGridInstance(this.ipInspectResultGridContainer);
        let rows = dataGrid.getSelectedRowsData();
        for (let row of rows) {
            if (!row.serialNum) {
                return;
            }
        }
        rows = rows.map(row => angular.copy(row));
        for (let row of rows) {
            row.partNumber = this.domain.inspectDetails.ipRec.partNumber;
            row.serialNumber = row.serialNum;
            row.dateUidConfirmed = row.dateConfirmed;
            row.whoUidConfirmed = row.whoConfirmed;
        }
        this.findFormLoaded.uidForm = true;
        this.timeout(() => {
            openUidForm(this, rows, true);
        }, 0);
    }

    uidFormGridClickOK () {
    }

    saveUidRow (row) {
        this.updateUidRows([ row ]);
    }

    updateUidRows (rows) {
        let serialMap = new Map();
        for (let row of this.ipInspectResultGridData) {
            serialMap.set(row.serialNum, row);
        }
        for (let row of rows) {
            let rowPart = {
                "storedUid":       row.storedUid,
                "rawUid":          row.rawUid,
                "concatenatedUid": row.concatenatedUid,
                "uidConfirmed":    row.uidConfirmed,
                "whoConfirmed":    row.whoUidConfirmed,
                "dateConfirmed":   row.dateUidConfirmed
            };
            let foundRow = serialMap.get(row.serialNumber);
            if (foundRow) {
                angular.merge(foundRow, rowPart);
            }
        }
        this.saveIpRecord();
    }
}

export default IpInspectResultController;
