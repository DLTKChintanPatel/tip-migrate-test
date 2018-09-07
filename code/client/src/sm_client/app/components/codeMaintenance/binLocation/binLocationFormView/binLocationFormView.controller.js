'use strict';
import $log from 'hlog';
import BinLocationController from '../binLocation.controller'

class BinLocationFormViewController extends BinLocationController {
    constructor(binLocationFormViewService, dataService, $state, binlocationdomain, $stateParams, $q, $scope, $location, $timeout, binlocationservice) {
        super(binLocationFormViewService, dataService, $state, binlocationdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.binLocationFormViewService = binLocationFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.binLocationService = binlocationservice;
        this.domain = binlocationdomain;

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
        } );
        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
        } );

    } 
  
}

export default BinLocationFormViewController;
