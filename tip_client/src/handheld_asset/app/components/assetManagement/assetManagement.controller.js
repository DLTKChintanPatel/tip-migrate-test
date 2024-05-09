'use strict';
import $log from 'src/client/hiram-logger.js';
import ComponentController from '../components.controller';

class AssetManagementController extends ComponentController{
      constructor (name, dataService, $state, $stateParams, $q, assetManagementDomain, $scope){
        super(name, dataService, $state, $q, $scope);
        this.assetManagementDomain = assetManagementDomain;
        this.$stateParams = $stateParams;
    }
}

export default AssetManagementController;
