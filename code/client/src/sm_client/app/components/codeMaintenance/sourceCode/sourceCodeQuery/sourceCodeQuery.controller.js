// LINT_TAG 77D14BD0758906D2A7B2A63EE73669F1D255465772C0ADEA0C796F96DD1985BE
'use strict';
import $log from 'hlog';
import SourceCodeController from '../sourceCode.controller';

class SourceCodeQueryController extends SourceCodeController {
    constructor(sourceCodeQueryService, dataService, $state, sourceCodeDomain, $stateParams, $q, $scope, $location, $timeout, sourceCodeService, messageDialogBoxService) {
        super("sourceCodeQuery", sourceCodeService, dataService, $state, sourceCodeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.sourceCodeQueryService = sourceCodeQueryService;
        this.parentScope = $scope.$parent.$parent;
    }

    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = {
            "active":        true,
            "usingChildren": false
        };
    }

    queryData() {
        $log.info('queryData');
        let params = {
            "sourceCode":   this.domain.queryData.sourceCode,
            "sourceDesc":   this.domain.queryData.sourceDesc,
            "rStatus":      this.domain.queryData.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.queryData.usingChildren
        };
        this.sourceCodeQueryService.getSourceCodeList(params)
            .then( data => {
                $log.info('sourceCodeList: ', data);
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.sourceList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.codemaintenance.sourcecode.sourcecodelist');
                }
            } );
    }
}

export default SourceCodeQueryController;
