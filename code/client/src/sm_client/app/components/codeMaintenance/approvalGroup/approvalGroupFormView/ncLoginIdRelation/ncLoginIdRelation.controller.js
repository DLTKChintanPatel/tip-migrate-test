// LINT_TAG FCDBDB23E047821E81BFB3B47882C68FE65FEDEA8736E5EFCF18E9FB17735350
'use strict';
import $log from 'hlog';
import ApprovalGroupController from './../../approvalGroup.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../../grid/grid.controller';

class NcLoginIdRelationController extends ApprovalGroupController {
    constructor(ncLoginIdRelationService, dataService, $state, approvalgroupdomain, $stateParams, $q, $scope, $location, $timeout, approvalgroupservice) {
        // super(ncLoginIdRelationService, dataService, $state, approvalgroupdomain, $stateParams, $q, $scope, $location, $timeout, approvalgroupservice);
        super('ncLoginIdRelation', dataService, approvalgroupdomain, ncLoginIdRelationService, $state, $stateParams, $q, $scope, $timeout, $location);
        
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.ncLoginIdRelationService = ncLoginIdRelationService;
        this.approvalGroupService = approvalgroupservice;
        this.domain = approvalgroupdomain;
        this.ncLoginIdRelationGridContainer = 'this.enums.APPROVAL_GROUP_LIST_GRID_CONTAINER';
        this.ncLoginIdRelationGenericName = 'this.enums.APPROVAL_GROUP_LIST_GENERIC_NAME';
        this.ncLoginIdRelationGridCanEdit = false;
        this.ncLoginIdRelationGridData =[]
        this.warningMessage = "";
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        this.loadData();
        let self1 = this
        $scope.$on('LANGUAGE_READY', function ( event ) {
            self1.vari = self.dataService.returnLanguage();
            self1.ncLoginIdRelationGridConfig = self1.listGetGridConfig(self1);
        });
        $scope.$on('RECORD_CHANGED', function( event ){
            self1.changeSelectedRow();
         });

        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.ncLoginIdRelationGridData,
            paginate: false
        });

    }

    loadData(){
        if(this.domain.ncLoginIdRelationGridData){
            this.ncLoginIdRelationGridData = this.domain.ncLoginIdRelationGridData
        }
        else{
            this.ncLoginIdRelationGridData = []
        }
        this.ncLoginIdRelationGridConfig = this.listGetGridConfig(this)
        
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.ncLoginIdRelationService.getListGridColumns(this.vari[0]);
        gridConfig.scrolling = {
            mode: 'virtual'
        }
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {   
            $log.info('onContentReady');
            superOnContentReady(e);
        }
        gridConfig.stateStoring = initGridStateStoring(self, self.ncLoginIdRelationGridContainer, self.ncLoginIdRelationGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.ncLoginIdRelationGridContainer, self.ncLoginIdRelationGenericName, self.gridConfigList, self.vari[0]);
        }
        return gridConfig;
    }
}

export default NcLoginIdRelationController;
