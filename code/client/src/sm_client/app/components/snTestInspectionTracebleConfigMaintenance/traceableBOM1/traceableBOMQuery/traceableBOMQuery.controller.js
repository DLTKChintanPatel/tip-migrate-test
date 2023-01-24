// LINT_TAG 4EA35B5295E2F918B9765EDE5756A578BBD02AF74187928E0D79B51A3B6D1D87
'use strict';
import $log from 'hlog';
import TraceableBOMController from '../traceableBOM.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openPartCriticalityFindForm }  from '../../../common/partCriticalityFindForm/partCriticalityFindForm.controller';
import { openWorkOrderFindForm } from '../../../common/workOrderFindForm/workOrderFindForm.controller';

class TraceableBOMQueryController extends TraceableBOMController {
    constructor ( traceableBOMQueryService, traceableBOMService, dataService, $state, traceablebomdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super( 'traceableBOMQuery', traceableBOMService, dataService, traceablebomdomain, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService );
        let self = this;
        this.timeout = $timeout;
        this.domain = traceablebomdomain;
        this.stateName = $state.current.name;
        this.dataService = dataService;
        this.state = $state;
        this.stateParams = $stateParams;
        this.location = $location;
        this.traceableBOMService = traceableBOMService;
        this.traceableBOMQueryService = traceableBOMQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.softwareTypes = {};
        this.findFormLoaded = {};
        this.itemTypes = {};
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.domain.isScreenReadOnly = this.domain.accessType != 'E';

        // $('#ulCommentsMemo').attr('contenteditable', this.domain.newRecord);

        $scope.$on( 'tip:logout', () => {
            $log.info( "traceableBOMQuery tip:logout" );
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

        super.activate();
    }

    performQuery() {
        if (this.domain.query.ulWorkOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.domain.query.ulWorkOrder);
        }
        if (this.domain.query.ulPartNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.query.ulPartNumber);
        }
        if (this.domain.query.llPartNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.query.llPartNumber);
        }
        let params = {
            ...this.domain.query,
            "businessUnit":         this.userData.businessUnit,
            "allowMaxRecordsLimit": true
        };

        params.ulDateRevised = this.dateToFrmtDate(this.domain.query.ulDateRevised);

        this.transformTraceCodeStates(params);

        return this.traceableBOMQueryService.getTraceableBOMList(params).then(data => {
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType, this.messageDialogBoxService)) {
                this.warningMessage = this.vari[0][data.message] || data.message;
                angular.element('#traceableBOMQueryWarningMessage').modal('show');
            } else {
                if (data.snBOMUpperList) {
                    this.domain.traceableBOMUpperListGridData = data.snBOMUpperList;
                    this.domain.traceableBOMUpperListOriginalGridData = angular.copy(data.snBOMUpperList);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = this.domain.traceableBOMUpperListGridData[0];
                    this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                } else {
                    this.domain.traceableBOMUpperListGridData = [];
                    this.domain.traceableBOMUpperListOriginalGridData = [];
                    this.domain.currentSelectedRecord = {};
                    this.domain.currentSelectedRecordOriginalData = {};
                }
                this.domain.ulCommentsAttachSettings.attachmentGrp = 0;
                this.domain.ulCommentsAttachSettings.isViewOnly = this.upperCommentsDisabled();
                this.domain.lowerLevelGridSettings = {};
                this.$state.go('app.traceablebom.traceablebomupperlist');
                this.loadTraceableConfiguration();
            }
        });
    }

    transformTraceCodeStates(params) {
        const traceCodeStates = [
            'llTraceBySerialNumber',
            'llTraceByTraceCode',
            'llTraceByHeatCode',
            'llTraceByReceiverNumber',
            'llTraceByDateCode',
            'llTraceByWorkOrder',
            'llTraceByLotCode',
            'llTraceByUid',
            'llExternallyManaged',
            'ulExternallyManaged',
        ];

        traceCodeStates.forEach(traceCodeState => {
            if (params.hasOwnProperty(traceCodeState)) {
                switch (params[traceCodeState]) {
                    case true:
                        params[traceCodeState] = 'T';
                        break;
                    case false:
                        params[traceCodeState] = 'F';
                        break;
                    case undefined:
                        params[traceCodeState] = null;
                }
            }
        });
    }

    updateSoftwareTypes() {
        const softwareTypeList = [ 'N', 'C', 'I' ];

        this.domain.query.llSoftwareType = softwareTypeList.filter(type => this.softwareTypes[type]);
    }

    updateItemTypes() {
        const itemTypeList = [ 'E', 'M', 'P' ];

        this.domain.query.llItemType = itemTypeList.filter(type => this.itemTypes[type]);
    }

    openUlPartNumberFind() {
        this.findFormLoaded.partNumberFindForm = true;
        this.timeout(() => {
            this.domain.queryPartNumberSelector = 'ulPartNumber';
            this.domain.queryPartCriticalitySelector = 'ulPartCriticalityCode';
            openPartNumberFindForm(this, true);
        }, 0);
    }

    openLlPartNumberFind() {
        this.findFormLoaded.partNumberFindForm = true;
        this.timeout(() => {
            this.domain.queryPartNumberSelector = 'llPartNumber';
            this.domain.queryPartCriticalitySelector = 'llPartCriticalityCode';
            openPartNumberFindForm(this, true);
        }, 0);
    }

    openPhantomPartNumberFind() {
        this.findFormLoaded.partNumberFindForm = true;
        this.timeout(() => {
            this.domain.queryPartNumberSelector = 'llPhantomNextAssembly';
            this.domain.queryPartCriticalitySelector = '';
            openPartNumberFindForm(this, true);
        }, 0);
    }

    partNumberFindFormGridClickOK([ row ]) {
        this.domain.query[this.domain.queryPartNumberSelector] = row.partNumber;
        if (this.domain.queryPartCriticalitySelector) {
            this.domain.query[this.domain.queryPartCriticalitySelector] = row.partCriticalityCode;
        }
        angular.element('#partNumberQuery').modal('hide');
    }

    openUlWorkOrderFind() {
        this.findFormLoaded.workOrderFindForm = true;
        this.timeout(() => {
            angular.element( '#WorkOrderFind' ).modal( 'show' );
            openWorkOrderFindForm( this, null, null );
        }, 0);
    }

    selectWorkOrderFind(row) {
        this.domain.query.ulWorkOrder = row.workOrder;
        angular.element( '#WorkOrderFind' ).modal( 'hide' );
    }

    openUlPartCriticalityFind() {
        this.findFormLoaded.partCriticalityFindForm = true;
        this.timeout(() => {
            this.domain.queryPartCriticalitySelector = 'ulPartCriticalityCode';
            angular.element('partCriticalityQuery').modal( 'show' );
            openPartCriticalityFindForm(this);
        }, 0);
    }

    openLlPartCriticalityFind() {
        this.findFormLoaded.partCriticalityFindForm = true;
        this.timeout(() => {
            this.domain.queryPartCriticalitySelector = 'llPartCriticalityCode';
            angular.element('partCriticalityQuery').modal( 'show' );
            openPartCriticalityFindForm(this);
        }, 0);
    }

    partCriticalityFindFormGridClickOK (row) {
        this.domain.query[this.domain.queryPartCriticalitySelector] = row.partCriticalityCode;
    }

    clear() {
        this.domain.query = {};
        this.domain.query.active = true;
        this.softwareTypes = {};
        this.itemTypes = {};
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                if (!super.getGoingToState().includes('app.traceablebom') && this.domain.recordEdited) {
                    event.preventDefault();
                    this.messageDialogBoxService.show(this.getVariMessage('SAVE_DATA_WARNING'), this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                super.cleanup();
                doLogout = false;
                break;
            case "tip:download":
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default TraceableBOMQueryController;
