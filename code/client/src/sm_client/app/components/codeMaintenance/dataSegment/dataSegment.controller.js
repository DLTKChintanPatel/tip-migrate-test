// LINT_TAG C13D79C4308AD26E505A7D03656241E6D22C2DC8AB530B94A1B1AAA69781B232
'use strict';
import $log from 'hlog';
import ComponentController from './../../components.controller';
import GridController from './../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from './../../grid/grid.controller';

class DataSegmentController extends ComponentController {
    constructor ( name, dataService, datasegmentdomain, datasegmentservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = datasegmentdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.dataSegmentService = datasegmentservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        
        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

    }

    // save data
    saveData(){
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    cancelData(){
        this.segmentScope.$broadcast('CANCEL_DATA');
    }

    createNewSegment(){
        this.segmentScope.$broadcast('CREATE_SEGMENT');
    }

    deleteSegment(){
        this.segmentScope.$broadcast('DELETE_SEGMENT');
    }


}

export default DataSegmentController;
