// LINT_TAG 399F76636B96724DC4C3D5E1D0609AC01721FE0E56703BA890DB7ACC1F27FD6D
'use strict';
import $log from 'hlog';
import IntervalTypeController from '../intervalType.controller';

class IntervalTypeQueryController extends IntervalTypeController {
    constructor(intervalTypeQueryService, dataService, $state, intervaltypedomain, $stateParams, $q, $scope, messageDialogBoxService, $location, $timeout, intervaltypeservice) {
        super(intervalTypeQueryService, dataService, $state, intervaltypedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.messageDialogBoxService = messageDialogBoxService;
        this.fromState = $stateParams.fromState;
        this.intervalTypeQueryService = intervalTypeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.intervalTypeService = intervaltypeservice;
        this.domain = intervaltypedomain;
        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );
        if (this.domain.deleteOrReactivateDataFinished == true) {
            this.showRecordsNotFoundWarning();
        }
    }

    showRecordsNotFoundWarning() {
        let warningMessage = this.getVariMessage('NO_RECORDS_FOUND_TRY_BROADENING_YOUR_SEARCH_BEFORE_CONTINUING');
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        this.domain.deleteOrReactivateDataFinished = false;
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.active = true;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "intervalType":             this.domain.queryData.intervalType,
            "intervalDesc":             this.domain.queryData.intervalDesc,
            "status":                   this.domain.active == true ? "A" : "I",
            "businessUnit":             this.userData.businessUnit,
            "alwInterQtyCheckInUpdate": this.domain.queryData.alwInterQtyCheckInUpdate == true ? 'T' : this.domain.queryData.alwInterQtyCheckInUpdate == false ? 'F' : null,
            "alwInterQtyPmUpdate":      this.domain.queryData.alwInterQtyPmUpdate == true ? 'T' : this.domain.queryData.alwInterQtyPmUpdate == false ? 'F' : null
        };
        this.listIntervalType( params )
            .then( data => {
                $log.info( 'listIntervalType: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessIntervalTypeQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtIntervalList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.domain.createMapSource();
                    this.navToListTab();
                }
            } );
    }
    listIntervalType( params ) {
        return this.dataService.listIntervalType(params).then(result => result.data);
    }
}
export default IntervalTypeQueryController;
