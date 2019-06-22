'use strict';
import $log from 'hlog';
import DocumentViewerController from './documentViewer.controller';

//This controller is used by the documentViewer directive.  It just passes the name to documentViewerController
//Place any required functionality for documentViewer state in documentViewerController, not here. 
class DocumentViewerStateController extends DocumentViewerController{
      constructor(dataService, documentviewerdomain, documentviewerservice, $state, $stateParams, $q, $scope, $timeout){
        super('documentviewer', dataService, documentviewerdomain, documentviewerservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default DocumentViewerStateController;