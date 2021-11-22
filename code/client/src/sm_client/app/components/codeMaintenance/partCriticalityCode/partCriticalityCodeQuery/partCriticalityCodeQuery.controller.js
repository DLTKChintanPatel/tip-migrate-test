// LINT_TAG ADA2B34053BCAA00891773E5232BCE6491DE886B2AC63082A00F008D0C9C2D57
'use strict';
import $log from 'hlog';
import PartCriticalityCodeController from '../partCriticalityCode.controller';

class PartCriticalityCodeQueryController extends PartCriticalityCodeController {
    constructor(partCriticalityCodeQueryService, dataService, $state, partCriticalityCodeDomain, $stateParams, $q, $scope, $location, $timeout, partCriticalityCodeService, messageDialogBoxService) {
        super("partCriticalityCodeQuery", partCriticalityCodeService, dataService, $state, partCriticalityCodeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.partCriticalityCodeQueryService = partCriticalityCodeQueryService;
        this.parentScope = $scope.$parent.$parent;
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.query = {
            "active":        true,
            "usingChildren": false
        };
    }

    query() {
        $log.info( 'query' );
        let params = {
            "partCriticalityCode": this.domain.query.partCriticalityCode,
            "partCriticalityDesc": this.domain.query.partCriticalityDesc,
            "RStatus":             this.domain.query.active == true ? "A" : "I",
            "businessUnit":        this.userData.businessUnit,
            "queryLbu":            this.domain.queryData.usingChildren
        };
        this.partCriticalityCodeQueryService.listPartCriticalities( params )
            .then( data => {
                $log.info( 'partCriticalityCodeList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.partCriticalityList != null) {
                        this.domain.originalGridData = data.partCriticalityList;
                    } else {
                        this.domain.originalGridData = [];
                    }
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.codemaintenance.partcriticalitycode.partcriticalitycodelist');
                }
            });
    }
}

export default PartCriticalityCodeQueryController;
