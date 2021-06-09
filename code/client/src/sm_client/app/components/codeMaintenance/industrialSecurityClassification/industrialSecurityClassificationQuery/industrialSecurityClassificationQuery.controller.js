// LINT_TAG BE555EB2E55EB486330137D6BBC80AB20AE8405CF1CB1F14361C09C675316DAA
'use strict';
import $log from 'hlog';
import IndustrialSecurityClassificationController from '../industrialSecurityClassification.controller';

class IndustrialSecurityClassificationQueryController extends IndustrialSecurityClassificationController {
    constructor(industrialSecurityClassificationQueryService, dataService, $state, industrialsecurityclassificationdomain, $stateParams, $q, $scope, messageDialogBoxService, $location, $timeout, industrialsecurityclassificationservice) {
        super(industrialSecurityClassificationQueryService, dataService, $state, industrialsecurityclassificationdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.messageDialogBoxService = messageDialogBoxService;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.industrialSecurityClassificationQueryService = industrialSecurityClassificationQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.industrialSecurityClassificationService = industrialsecurityclassificationservice;
        this.domain = industrialsecurityclassificationdomain;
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
            "industrialSecClass":     this.domain.queryData.industrialSecClass,
            "industrialSecClassDesc": this.domain.queryData.industrialSecClassDesc,
            "status":                 this.domain.active == true ? "A" : "I",
            "businessUnit":           this.userData.businessUnit,

        };
        this.listIndustrialSecurityClassification( params )
            .then( data => {
                $log.info( 'listIndustrialSecurityClassification: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessIndustrialSecurityClassificationQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtIndustrialSecClassList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.domain.createMapSource();
                    this.navToListTab();
                }
            } );
    }

    listIndustrialSecurityClassification( params ) {
        return this.dataService.listIndustrialSecurityClassification(params).then(result => result.data);
    }
}

export default IndustrialSecurityClassificationQueryController;
