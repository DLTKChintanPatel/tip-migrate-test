// LINT_TAG B26DAB00AF236818B01F67FA64370C6CEB9CC52387666C797400944E3DE8080B
'use strict';
import $log from 'hlog';
import TmPersonnelClassController from '../tmPersonnelClass.controller';

class TmPersonnelClassQueryController extends TmPersonnelClassController {
    constructor(tmPersonnelClassQueryService, dataService, $state, tmpersonnelclassdomain, $stateParams, $q, $scope, $location, $timeout, tmpersonnelclassservice, messageDialogBoxService) {
        super(tmPersonnelClassQueryService, dataService, $state, tmpersonnelclassdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.tmPersonnelClassQueryService = tmPersonnelClassQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmPersonnelClassService = tmpersonnelclassservice;
        this.domain = tmpersonnelclassdomain;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            $log.info( 'recordChanged' );
        } );
    }

    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            "personnelClass":     this.domain.queryData.personnelClass,
            "personnelClassDesc": this.domain.queryData.personnelClassDesc,
            "rStatus":            this.domain.active == true ? "A" : "I",
            "businessUnit":       this.userData.businessUnit
        };
        this.dataService.getTmPersonnelClassList( params )
            .then( data => {
                $log.info( 'getTmPersonnelClassList: ', data );
                if ( data.data.message ) {
                    this.scope.$emit("SET_WARNING_MESS", data.data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.originalGridData = data.data.personnelClassList;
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

export default TmPersonnelClassQueryController;
