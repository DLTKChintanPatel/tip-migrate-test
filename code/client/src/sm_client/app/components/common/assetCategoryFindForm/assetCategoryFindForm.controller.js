// LINT_TAG 2E2E88491A55260FD01389000E2C3DB1C56BC673E59BCEFA4F9B17C230F76BFC
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';

var parentScope = {};
var controller = {};
var multiSelect = false;

class AssetCategoryFindFormController{
	constructor($stateParams, $state, $q, $scope, dataService){
        this.$state = $state
        this.name = 'assetCategoryFindForm';
        this.dataService = dataService
        this.caCategoryListGridContainer = 'assetCategoryListGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.initialize();
    }
    
    initialize(){
        this.caCategoryListGridConfig = this.getCaCategoryListGridConfig();
        this.caCategoryListGridData = [];
        this.findForm = {};
        this.caCategoryMRUValues = this.dataService.getMRUList("caCategoryMRU");
    }

    findCaCategory(){
        document.getElementById('findCaCategoryQueryResultTab').click();
        if(this.findForm.caCategory) {
            this.dataService.addMRUEntry("caCategoryMRU", this.findForm.caCategory);
        }

        this.caCategoryListGridData = [];
        let params = {
            caCategory: this.findForm.caCategory || null,
            caCategoryDesc: this.findForm.caCategoryDesc || null,
            businessUnit: this.userData.businessUnit,
            RStatus: 'A'
        };

        this.dataService.getCaCategoryList(params).then(data =>{
            if(data.data.message){
                this.warningMessage = data.data.message;
                angular.element('#warningMessCaFindForm').modal('show');
            }
            else{
                this.caCategoryListGridData = data.data.caCategoryList;
            }
        });
    }

    getCaCategoryListGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getCaCategoryListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results'
        };
        gridConfig['height'] = 320
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {   
            $log.info('onContentReady');
            superOnContentReady(e);
            if ( multiSelect ) {
                getGridInstance( this.caCategoryListGridContainer ).option( 'selection.mode', 'multiple' );
            } else {
                getGridInstance( this.caCategoryListGridContainer ).option( 'selection.mode', 'single' );
            }
            var dataGrid = getGridInstance(this.caCategoryListGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }     
        };
        return gridConfig; 
    }

    getCaCategoryListGridColumns(lang){
        this.columns = [
            {
                alignment: 'center',
                dataField: 'caCategory',
                caption: lang.CATEGORY
            },
            {
                alignment: 'center',
                dataField: 'caCategoryDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            }
        ];

        return this.columns;
    }

    caCategoryGridClickOK(){
        let rows = getGridInstance(this.caCategoryListGridContainer).getSelectedRowsData();
        if(multiSelect) {
            parentScope.assetCategoryFindFormGridMutipleClickOK(rows);
        } else {
            parentScope.assetCategoryFindFormGridClickOK(rows[0]);
        }
    }

    caCategoryGridClickCancel(){
        this.clearFields();
    }

    clearFields(){
        this.findForm = {};
        this.caCategoryListGridData = [];
    }
}

export function openAssetCategoryFindForm(pageScope, selectMultiple){
    multiSelect = selectMultiple;
    angular.element('#assetCategoryQuery').modal('show');
    angular.element('#assetCategoryQueryTab').trigger('click');
    parentScope = pageScope;
}

export default AssetCategoryFindFormController;
