// LINT_TAG 4F27BA683CEB00FF7A0D40E488D8DBCD9E6186F998BF67AF1051EB6C9982F584
'use strict';
import $log from 'hlog';
import AssetLimitationController from '../assetLimitation.controller';

class AssetLimitationQueryController extends AssetLimitationController {
    constructor(assetLimitationQueryService, dataService, $state, assetlimitationdomain, $stateParams, $q, $scope, messageDialogBoxService, $location, $timeout, assetlimitationservice) {
        super(assetLimitationQueryService, dataService, $state, assetlimitationdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.messageDialogBoxService = messageDialogBoxService;
        this.fromState = $stateParams.fromState;
        this.assetLimitationQueryService = assetLimitationQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetLimitationService = assetlimitationservice;
        this.domain = assetlimitationdomain;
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
    clearQuery () {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData () {
        $log.info( 'queryData' );
        let params = {
            "toolLimitationCode": this.domain.queryData.toolLimitationCode,
            "toolLimitationDesc": this.domain.queryData.toolLimitationDesc,
            "status":             this.domain.active == true ? "A" : "I",
            "businessUnit":       this.userData.businessUnit,

        };
        this.listAssetLimitation( params )
            .then( data => {
                $log.info( 'listAssetLimitation: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessAssetLimitationQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtToolLimitationsList;
                    for (let item of this.domain.originalGridData) {
                        item.dateRevised = this.frmtDateToDate(item.dateRevised);
                    }
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listAssetLimitation( params ) {
        return this.dataService.listAssetLimitation(params).then(result => result.data);
    }
}

export default AssetLimitationQueryController;
