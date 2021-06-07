// LINT_TAG FB2459D7B4191BECEAC9EE137827780455B8038D28A1CF4E9462A3A04B3AE21B
'use strict';
import $log from 'hlog';
import AssetStatusController from '../assetStatus.controller';
/*import { timingSafeEqual } from 'crypto';*/

class AssetStatusQueryController extends AssetStatusController {
    constructor(assetStatusQueryService, dataService, $state, assetstatusdomain, $stateParams, $q, $scope, messageDialogBoxService, $location, $timeout, assetstatusservice) {
        super(assetStatusQueryService, dataService, $state, assetstatusdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetStatusQueryService = assetStatusQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetStatusService = assetstatusservice;
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain = assetstatusdomain;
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
