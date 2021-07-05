// LINT_TAG 2358BBBE54C969F1E918608E56515D5A311719CB02B4EBCA88E0FE40A7C58A8D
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
    }

    clearQuery () {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.active = true;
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
