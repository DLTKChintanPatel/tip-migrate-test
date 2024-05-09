'use strict';
import $log from 'src/client/hiram-logger.js';
import ComponentController from '../../components.controller';
import AssetManagementController from '../assetManagement.controller';
import GridController from '../../grid/grid.controller';
import { gridOption, gridSaveEditData, gridGetSelectedRowsData, gridAddRow, getGridInstance, gridFilter, gridSelectRows, gridSelectRowsByIndexes, gridGetRowIndexByKey, gridByKey, gridEditCell} from '../../grid/grid.controller';
import controller from '../../../app.controller';

class AssetHomeController extends AssetManagementController {
    constructor(assetHomeService, dataService, $state, $stateParams, $q, assetManagementDomain, $scope) {
        super('assetHome', dataService, $state, $stateParams, $q, assetManagementDomain, $scope);
        
        this.$q = $q;
        this.$state = $state;
        this.$scope = $scope;
        this.dataService = dataService;
        $log.info("AssetHomeController!");
        $('#changeBU').attr('disabled',false);
        this.assetHomeService = assetHomeService;
    };

}

export default AssetHomeController;
