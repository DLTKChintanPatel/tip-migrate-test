// LINT_TAG E04FA540EF013E858DB4537497DFC7345B92B24A78687319D58540862B91A74E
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
        this.domain = traceablebomdomain;
        this.stateName = $state.current.name;
        this.dataService = dataService
        this.state = $state;
        this.stateParams = $stateParams;
        this.location = $location;
        this.traceableBOMService = traceableBOMService;
        this.traceableBOMQueryService = traceableBOMQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.softwareTypes = {};
        this.itemTypes = {};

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
    }

    performQuery() {
        const params = {
            ...this.domain.query,
            businessUnit: this.userData.businessUnit
        }

        this.transformTraceCodeStates(params);

        return this.traceableBOMQueryService.getTraceableBOMList(params).then(data => {
            if (data.message) {
                this.warningMessage = this.vari[0][data.message] || data.message;
                angular.element('#traceableBOMQueryWarningMessage').modal('show');
            } else {
                if (data.snBOMUpperList) {
                    this.domain.traceableBOMUpperListGridData = data.snBOMUpperList;
                    this.domain.traceableBOMUpperListOriginalGridData = angular.copy(data.snBOMUpperList);
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = this.domain.traceableBOMUpperListGridData[0];
                } else {
                    this.domain.traceableBOMUpperListGridData = [];
                }
                this.$state.go('app.traceablebom.traceablebomupperlist');
            }
        })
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
            'llTraceByUid'
        ]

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
        const softwareTypeList = ['N', 'C', 'I'];

        this.domain.query.llSoftwareType = softwareTypeList.filter(type => this.softwareTypes[type]);
    }

    updateItemTypes() {
        const itemTypeList = ['E', 'M', 'P'];

        this.domain.query.llItemType = itemTypeList.filter(type => this.itemTypes[type]);
    }

    openUlPartNumberFind() {
        this.domain.queryPartNumberSelector = 'UL';
        openPartNumberFindForm(this, true);
        angular.element('#partNumberQuery').modal('show')
    }

    openLlPartNumberFind() {
        this.domain.queryPartNumberSelector = 'LL';
        openPartNumberFindForm(this, true);
        angular.element('#partNumberQuery').modal('show')
    }

    openUlWorkOrderFind() {
        angular.element( '#WorkOrderFind' ).modal( 'show' );
        openWorkOrderFindForm( this );
    }

    openPhantomPartNumberFind() {
        this.domain.queryPartNumberSelector = 'PH';
        openPartNumberFindForm(this, true);
        angular.element('#partNumberQuery').modal('show')
    }

    openUlPartCriticalityFind() {
        this.domain.queryPartCriticalitySelector = 'UL';
        angular.element('partCriticalityQuery').modal( 'show' );
        openPartCriticalityFindForm(this);
    }

    openLlPartCriticalityFind() {
        this.domain.queryPartCriticalitySelector = 'LL';
        angular.element('partCriticalityQuery').modal( 'show' );
        openPartCriticalityFindForm(this);
    }

    clear() {
        this.domain.query = {};
    }
}


export default TraceableBOMQueryController;
