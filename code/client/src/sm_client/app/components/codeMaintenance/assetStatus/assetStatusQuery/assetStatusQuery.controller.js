// LINT_TAG 5F5E88AD09EDAB15B49287894016A8C5E2DF0B7BF3F30DADBC6BE59804925A4A
'use strict';
import $log from 'hlog';
import AssetStatusController from '../assetStatus.controller';
/*import { timingSafeEqual } from 'crypto';*/

class AssetStatusQueryController extends AssetStatusController {
    constructor(assetStatusQueryService, dataService, $state, assetstatusdomain, $stateParams, $q, $scope, $location, $timeout, assetstatusservice, messageDialogBoxService) {
        super(assetStatusQueryService, dataService, $state, assetstatusdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetStatusQueryService = assetStatusQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetStatusService = assetstatusservice;
        this.domain = assetstatusdomain;
        $scope.$on( 'RECORD_CHANGED', function ( ) {
            $log.info( 'recordChanged' );
        } );
    }
    clearQuery () {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData () {
        $log.info( 'queryData' );
        let params = {
            "gtStatusCode":           this.domain.queryData.gtStatusCode,
            "statusDesc":             this.domain.queryData.statusDesc,
            "preventModUsage":        this.convertCheckbox(this.domain.queryData.preventModUsage),
            "businessUnit":           this.userData.businessUnit,
            "preventTransChkOut":     this.convertCheckbox(this.domain.queryData.preventTransChkOut),
            "recalcCalDueChkOutEmp":  this.convertCheckbox(this.domain.queryData.recalcCalDueChkOutEmp),
            "recalcCalDueChkOutSup":  this.convertCheckbox(this.domain.queryData.recalcCalDueChkOutSup),
            "recalcCalDueTransOut":   this.convertCheckbox(this.domain.queryData.recalcCalDueTransOut),
            "status":                 this.domain.active == true ? "A" : "I",
            "preventToolsFromReport": this.convertCheckbox(this.domain.queryData.preventToolsFromReport),
            "isNew":                  this.domain.isNew

        };
        this.listAssetStatus( params )
            .then( data => {
                $log.info( 'listAssetStatus: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.gtAssetStatusQueryScreen;
                    for (let item of this.domain.originalGridData) {
                        item.dateRevised = this.frmtDateToDate(item.dateRevised);
                    }
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listAssetStatus( params ) {
        return this.dataService.listAssetStatus(params).then(result => result.data);
    }
}

export default AssetStatusQueryController;
