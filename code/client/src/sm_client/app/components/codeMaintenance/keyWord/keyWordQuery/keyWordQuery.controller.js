// LINT_TAG 4AD5151E1C64B4F0EAB8317B9A269F0BC4D574B710CBF72AAB607C8173A9CC05
'use strict';
import $log from 'hlog';
import KeywordController from '../keyword.controller'

class KeywordQueryController extends KeywordController {
    constructor(keywordQueryService, dataService, $state, keywordDomain, $stateParams, $q, $scope, $location, $timeout, keywordService, messageDialogBoxService) {
        super("keywordquery", keywordQueryService, dataService, $state, keywordDomain, $stateParams, $q, $scope, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.keywordQueryService = keywordQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.keywordService = keywordService;
        this.domain = keywordDomain;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );

    }

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = {};
    }

    queryData(){
        $log.info( 'queryData' );
        let params = {
            keyCode: this.domain.queryData.keyCode,
            deptNumber: this.domain.queryData.deptNumber,
            deptName: this.domain.queryData.deptName,
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            includeChild: this.domain.includeChild
        };
        this.dataService.getKeywordList( params )
            .then( data => {
                $log.info( 'keywordList: ', data );
                if ( data.message ) {
                    let warningMessage = data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    // let modifiedData = data.keywordList.map(row => {
                    //     row.appliesToDmViewer = row.appliesToDmViewer == 'T' ? true: false;
                    //     return row;
                    // });
                    this.domain.originalGridData = data.data.gKeywordList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.$state.go('app.keyword.keywordlist');
                }
            } );
    }

}

export default KeywordQueryController;
