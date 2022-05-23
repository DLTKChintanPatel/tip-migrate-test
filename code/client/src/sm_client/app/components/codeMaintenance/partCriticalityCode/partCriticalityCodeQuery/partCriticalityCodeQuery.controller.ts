// LINT_TAG CAC9C353995C0435AD5F41A06B7C73987C8253F63305581C424C2A236C2AD2D6
'use strict';
import $log from 'hlog';
import PartCriticalityCodeController from '../partCriticalityCode.controller';

class PartCriticalityCodeQueryController extends PartCriticalityCodeController {
    partCriticalityCodeQueryService: any;
    parentScope: any;
    location: any;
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
            "queryLbu":            this.domain.query.usingChildren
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
