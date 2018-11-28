// LINT_TAG F298B82494C9A20BAA47893C65B7D444D694F2EFE9570057F007BEA02F6FCF83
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