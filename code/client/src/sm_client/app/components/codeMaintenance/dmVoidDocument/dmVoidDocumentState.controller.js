// LINT_TAG 5D82DCECBABC3D60583B22ABCC87B2F1C3E9B798852A6A04E017942517056EBF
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