'use strict';
import $log from 'hlog';
import DocumentViewerController from '../documentViewer.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';

class DocumentViewerQueryController extends DocumentViewerController {
    constructor(documentViewerQueryService, dataService, $state, documentviewerdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('documentViewerQuery', dataService, documentviewerdomain,documentViewerQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain.clear();
        this.documentViewerQueryService = documentViewerQueryService;
        this.parentScope = $scope.$parent.$parent.vm;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("documentViewerQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

    }
    
  
}

export default DocumentViewerQueryController;
