// LINT_TAG 4E8C20E88F14EEC1ED7BB0CDA0E7AB7EDDD4D7A243E800306D8DA0F1D52DE43E
'use strict';
import $log from 'hlog';
import FindingCodeController from '../findingCode.controller';

class FindingCodeQueryController extends FindingCodeController {
    constructor(findingCodeQueryService, dataService, $state, findingCodeDomain, $stateParams, $q, $scope, $location, $timeout, findingCodeService, messageDialogBoxService) {
        super("findingCodeQuery", findingCodeService, dataService, $state, findingCodeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.findingCodeQueryService = findingCodeQueryService;
        this.parentScope = $scope.$parent.$parent;
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = {
            "includeChild": false,
            "active":       true
        };
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "findingCode":              this.domain.queryData.findingCode,
            "findingCodeDesc":          this.domain.queryData.findingCodeDesc,
            "isReplacementFinding":     this.domain.queryData.isReplacementFinding == null ? null : (this.domain.queryData.isReplacementFinding == true ? "T" : "F"),
            "isDfltReplacementFinding": this.domain.queryData.isDfltReplacementFinding == null ? null : (this.domain.queryData.isDfltReplacementFinding == true ? "T" : "F"),
            "RStatus":                  this.domain.queryData.active == true ? "A" : "I",
            "businessUnit":             this.userData.businessUnit,
            "queryLbu":                 this.domain.queryData.includeChild
        };
        this.findingCodeQueryService.getFindingCodeList( params )
            .then( data => {
                $log.info( 'findingCodeList: ', data );
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    let modifiedData = [];
                    if (data.findingCodeList != null) {
                        modifiedData = data.findingCodeList.map(row => {
                            this.convertDataForUI(row);
                            return row;
                        });
                    }
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.codemaintenance.findingcode.findingcodelist');
                }
            } );
    }
}

export default FindingCodeQueryController;
