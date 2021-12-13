// LINT_TAG 8923B24323F4904C3DDEE5F1EFB80DB7CEDAA1DE594DAF4A8AA605BBA60DBB00
'use strict';
import $log from 'hlog';
import ChangeClassificationController from '../changeClassification.controller';

class ChangeClassificationQueryController extends ChangeClassificationController {
    constructor(changeClassificationQueryService, dataService, $state, changeClassificationDomain, $stateParams, $q, $scope, $location, $timeout, changeClassificationService, messageDialogBoxService) {
        super('changeClassificationQuery', changeClassificationQueryService, dataService, $state, changeClassificationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.changeClassificationQueryService = changeClassificationQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.changeClassificationService = changeClassificationService;
        this.domain = changeClassificationDomain;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.active = true;
        this.domain.queryData.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "changeClassification":     this.domain.queryData.changeClassification,
            "changeClassificationDesc": this.domain.queryData.changeClassificationDesc,
            "rStatus":                  this.domain.active == true ? "A" : "I",
            "businessUnit":             this.userData.businessUnit,
            "queryLbu":                 this.domain.queryData.usingChildren
        };
        this.changeClassificationQueryService.getChangeClassificationList( params )
            .then( data => {
                $log.info( 'getChangeClassificationList: ', data );
                if ( data.message ) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.changeClassificationRecordList;
                    this.domain.currentRecordIndex = -1;
                    this.domain.currentSelectedRecord = null;
                    this.domain.gridSettings = {};
                    this.navToListTab();
                }
            } );
    }
}

export default ChangeClassificationQueryController;
