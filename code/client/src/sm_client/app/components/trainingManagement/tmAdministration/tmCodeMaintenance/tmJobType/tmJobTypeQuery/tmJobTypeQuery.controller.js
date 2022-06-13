// LINT_TAG 2A852C4C4015A87A534D15845BBA4BEEF13DAC1EDAECB87BC494AB4B76DD174E
'use strict';
import $log from 'hlog';
import MDCategoryController from '../mdCategory.controller';

class MDCategoryQueryController extends MDCategoryController {
    constructor(mdCategoryQueryService, dataService, $state, tmjobtypedomain, $stateParams, $q, $scope, $location, $timeout, tmjobtypeservice, messageDialogBoxService) {
        super(mdCategoryQueryService, dataService, $state, tmjobtypedomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.mdCategoryQueryService = mdCategoryQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.mdCategoryService = tmjobtypeservice;
        this.domain = tmjobtypedomain;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
        this.domain.usingChildren = false;
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "jobCode":      this.domain.queryData.jobCode,
            "jobCodeDesc":  this.domain.queryData.jobCodeDesc,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.domain.usingChildren
        };
        this.dataService.getMDCategoryList( params )
            .then( data => {
                $log.info( 'getMDCategoryList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.jobCodeList;
                    this.domain.currentGridResults = data.data.jobCodeList;
                    for (let item of this.domain.originalGridData) {
                        item.dateRevised = new Date(item.dateRevised);
                    }
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }
}

export default MDCategoryQueryController;
