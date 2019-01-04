// LINT_TAG 2E8994C7C3337BA82C387A1069678AC2BAB70B56D7890D6EBE92DBAC417F53D3
'use strict';
import $log from 'hlog';
import DocumentManagementController from './documentManagement.controller';

    class DocumentManagementStateController extends DocumentManagementController{
      constructor(dataService, documentManagementdomain,documentManagementservice, $state, $stateParams, $q, $scope, $compile, $timeout, $location){
        super('documentManagement', dataService, documentManagementdomain,documentManagementservice, $state, $stateParams, $q, $scope, $compile, $timeout, $location);
        this.scope = $scope;
        this.activate();
        if( this.userData.moduleId == this.enums.MODULE_NAME.SFE ){
            this.scope.$emit('SFE_SPLITTER_LOAD');
        }
    }   
    activate() {      
        super.activate();        
    }    
}

export default DocumentManagementStateController;