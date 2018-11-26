// LINT_TAG 757E29956D4A9B2AD19BF25AA090FC68203D02417D613A7A9CB00B53563C3575
'use strict';
import $log from 'hlog';
import DMVoidDocumentController from './dmVoidDocument.controller';

class DMVoidDocumentStateController extends DMVoidDocumentController{
      constructor(dataService, dmvoiddocumentdomain,dmvoiddocumentservice, $state, $stateParams, $q, $scope, $timeout){
        super('dmVoidDocument', dataService, dmvoiddocumentdomain,dmvoiddocumentservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default DMVoidDocumentStateController;