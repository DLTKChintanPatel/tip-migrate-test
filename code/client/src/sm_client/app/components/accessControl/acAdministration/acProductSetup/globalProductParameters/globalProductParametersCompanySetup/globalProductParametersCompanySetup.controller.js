// LINT_TAG FFEBB62B3DC3D102C233545C99F06A341CB77447B28B5E865612D568A8B575C1
'use strict';
//import $log from 'hlog';
import globalProductParametersController from '../globalProductParameters.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../../../grid/grid.controller';

class globalProductParametersCompanySetupController extends globalProductParametersController {
    constructor(globalProductParametersCompanySetupService, dataService, $state, globalproductparametersdomain, $stateParams, $q, $scope, $timeout) {
        super('globalProductParametersCompanySetup', dataService, globalproductparametersdomain, globalProductParametersCompanySetupService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = globalproductparametersdomain;
        this.globalProductParametersCompanySetupService = globalProductParametersCompanySetupService;
        this.userData = this.dataService.getUser().getUserData();
        let self = this;

        this.enabledModulesGridCanEdit = this.domain.isVewOnly ? false : true;
        // this.enabledModulesListGridData = [];
        this.enabledModulesListGridContainer = "enabledModulesListGridContainer";
        this.enabledModulesListGridConfig = this.getListGridConfig(this);

        if ( !this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.gsetupSn) {
            this.getGSetup();
        }

        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            // if(self.record.securityGroup && self.record.securityGroup != ""){
            //     self.saveSecurityGroup(self.record);
            // }else{
            //     self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_SECURITY_GROUP);
            //     angular.element('#warningMess').modal('show');
            // }
        } );

        // $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
        //     if ( self.domain.recordEdited ) {
        //         event.preventDefault();
        //         self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
        //         angular.element('#warningMess').modal('show');
        //     }
        // } );
    }

    getGSetup() {
        let params = {
        };
        this.dataService.getGSetup(params)
            .then(result => {
                if (result.data.message) {
                    this.warningMessage = result.data.message;
                    angular.element('#globalCompanySetupWarningModal').modal('show');
                } else {
                    if (result.data.gsetupSn) {
                        this.domain.currentSelectedRecord = result.data;
                    } else {
                        this.secGrpToSprTypeRelationGridData = [];
                    }
                    this.domain.currentSelectedRecordOriginal = angular.copy(this.domain.currentSelectedRecord);
                }
            });
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.globalProductParametersCompanySetupService.getListGridColumns(this.vari[0], self.domain.viewOnly);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            // $log.info('onContentReady');
            superOnContentReady(e);
        };
        gridConfig.onCellClick = (e) =>{
            // $log.info('onCellClick ', e);
            e.component.selectRows(e.key, false);
        };
        gridConfig.onRowUpdated = (e) => {
            // $log.info('onRowUpdated', e);
            this.domain.recordIsEdited();
        };

        return gridConfig;
    }

    colorIsChanged() {
        this.domain.recordIsEdited();
        // let root = document.querySelector(':root');
        // root.style.setProperty('--mega-color', this.domain.currentSelectedRecord.backgroundColor);
    }
}

export default globalProductParametersCompanySetupController;