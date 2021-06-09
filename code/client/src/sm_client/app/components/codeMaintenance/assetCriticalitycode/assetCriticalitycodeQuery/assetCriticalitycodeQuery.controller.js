// LINT_TAG 91C5353A69B80758A681F2523E7977A4B13CBC43D67F218A8BB195FD90D3C020
'use strict';
import $log from 'hlog';
import AssetCriticalitycodeController from '../assetCriticalitycode.controller';

class AssetCriticalitycodeQueryController extends AssetCriticalitycodeController {
    constructor(assetCriticalitycodeQueryService, dataService, $state, assetcriticalitycodedomain, $stateParams, $q, $scope, messageDialogBoxService, $location, $timeout, assetcriticalitycodeservice) {
        super(assetCriticalitycodeQueryService, dataService, $state, assetcriticalitycodedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetcriticalitycodeQueryService = assetCriticalitycodeQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetCriticalitycodeService = assetcriticalitycodeservice;
        this.domain = assetcriticalitycodedomain;
        this.messageDialogBoxService = messageDialogBoxService;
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
    }
    test() {
        console.log('ButtonClcicked');
    }
    queryData() {
        $log.info( 'queryData' );
        let params = {
            "toolCriticalityCode": this.domain.queryData.toolCriticalityCode,
            "toolCriticalityDesc": this.domain.queryData.toolCriticalityDesc,
            "status":              this.domain.active == true ? "A" : "I",
            "businessUnit":        this.userData.businessUnit,
            "isDefault":           this.convertCheckbox(this.domain.queryData.isDefault),
            "isNew":               this.domain.isNew,
            "priority":            this.domain.queryData.priority,
        };
        this.listAssetCriticality( params )
            .then( data => {
                $log.info( 'listAssetCriticality: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMesslistAssetCriticalityQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.toolCriticalities;
                    for (let item of this.domain.originalGridData) {
                        item.dateRevised = this.frmtDateToDate(item.dateRevised);
                    }
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listAssetCriticality( params ) {
        return this.dataService.listAssetCriticality(params).then(result => result.data);
    }
}

export default AssetCriticalitycodeQueryController;
