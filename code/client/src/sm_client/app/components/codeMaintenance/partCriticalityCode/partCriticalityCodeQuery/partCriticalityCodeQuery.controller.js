// LINT_TAG 84170208780D845C0B1273F85D1FF732446CEBDB403CD3242AC4A0C8AED18C1F
'use strict';
import $log from 'hlog';
import PartCriticalityCodeController from '../partCriticalityCode.controller'

class PartCriticalityCodeQueryController extends PartCriticalityCodeController {
    constructor(partCriticalityCodeQueryService, dataService, $state, partCriticalityCodeDomain, $stateParams, $q, $scope, $location, $timeout, partCriticalityCodeService, messageDialogBoxService) {
        super("partCriticalityCodeQuery", partCriticalityCodeService, dataService, $state, partCriticalityCodeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.partCriticalityCodeQueryService = partCriticalityCodeQueryService;
        this.parentScope = $scope.$parent.$parent;
    } 

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            active: true
        };
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            findingCode: this.domain.queryData.findingCode,
            findingCodeDesc: this.domain.queryData.findingCodeDesc,
            RStatus: this.domain.queryData.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit
        };
        this.partCriticalityCodeQueryService.getPartCriticalityCodeList( params )
            .then( data => {
                $log.info( 'partCriticalityCodeList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if(data.findingCodeList != null) {
                        this.domain.originalGridData = data.findingCodeList;
                    } else {
                        this.domain.originalGridData = [];
                    }
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.partcriticalitycode.partcriticalitycodelist');
                }
            });
    }  
}

export default PartCriticalityCodeQueryController;
