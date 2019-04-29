// LINT_TAG 6A01813404F138F30D4AFFB340F27FB30468B0DE1539790768892C26D8590A87
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class FracasController extends ComponentController {
    constructor(name, dataService, fracasDomain, fracasservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);

        this.dataService = dataService;
        
        this.domain = fracasDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.timeout = $timeout;
        this.$state = $state;
        this.$stateParams = $stateParams;
        

        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
    }
}
 
export default FracasController;