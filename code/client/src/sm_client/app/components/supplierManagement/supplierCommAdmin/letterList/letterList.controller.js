// LINT_TAG 1FB9807318922163AA05450EF09FF7558DF5B33A5F8D7ECDEA48329D66F8B301
'use strict';
import $log from 'hlog';
import SupplierCommAdminController from '../supplierCommAdmin.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance } from '../../../grid/grid.controller';

class LetterListController extends SupplierCommAdminController{
    constructor(letterListService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout){
        super(letterListService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $timeout);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;  
        this.letterListService = letterListService;   
        this.vari = this.dataService.returnLanguage();    
        
        $log.info('letterListService', letterListService); 

        this.gridContainer = 'gridContainer';
        let self = this;
        if (this.vari) {
            this.gridConfig = this.listGridConfig(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.gridConfig = self.listGridConfig(self.vari);
            });
        }
        this.gridcanedit = false;

        this.letterListService.addLetter = false; 
        this.letterListService.isLetterUpdated = false;

        this.loadData();
        
        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });          
                          
    }

    listGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.letterListService.getLetterListGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e); 
            var dataGrid = getGridInstance(this.gridContainer);
            if(this.letterSetupListData){
                if(this.letterSetupListData.length > 0){
                    e.component.selectRowsByIndexes(0);
                    this.letterListService.commAdminData = e.component.getSelectedRowsData(0)[0];
                    this.getLetterSetupDetails(this.letterListService.commAdminData);
                    this.letterListService.isLetterReadOnly = !(this.letterListService.commAdminData.businessUnit == this.userData.businessUnit);
                    this.letterListService.origIsLetterReadOnly = this.letterListService.isLetterReadOnly; 
                } else {
                    this.letterListService.isLetterReadOnly = true;
                    this.letterListService.origIsLetterReadOnly = true;
                }
            } else {
                this.letterListService.isLetterReadOnly = true;
                this.letterListService.origIsLetterReadOnly = true;
            } 

        }
        gridConfig['onRowClick'] = (e) => {    
            $log.info('onRowClick', e);
            var dataGrid = getGridInstance(this.gridContainer);
            this.letterListService.commAdminData = e.data;
            this.getLetterSetupDetails(this.letterListService.commAdminData);
            this.letterListService.isLetterReadOnly = !(this.letterListService.commAdminData.businessUnit == this.userData.businessUnit);
            this.letterListService.origIsLetterReadOnly = this.letterListService.isLetterReadOnly;
            this.navigateToHeader();
        }
        return gridConfig;   
    }

    loadData(){
        var params = {
            "businessUnit" : this.userData.businessUnit,
            "allowQueryLbu" : this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
        }
        this.letterListService.letterSetupData = this.letterListService.getLetterSetupListData(params)
        .then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.$state.go('error', { data: data.message });                    
            }
            this.letterListService.letterSetupData = data.letterSetupList;
            this.letterSetupListData = this.letterListService.letterSetupData;
        });
    }

    getLetterSetupDetails(rowData){
        if (!this.letterListService.addLetter){
            var params = {
                "configName" : rowData.configName,
                "businessUnit" : rowData.businessUnit,
                "srVendorLetterPk" : rowData.srVendorLetterPk,
                "addressMtsn" : rowData.addressMtsn,
                "introMtsn" : rowData.introMtsn,
                "trendsMtsn" : rowData.trendsMtsn,
                "goalsMtsn" : rowData.goalsMtsn,
                "closeMtsn" : rowData.closeMtsn
            }
            this.letterListService.getLetterSetupDetails(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message){
                    this.$state.go('error', { data: data.message });
                }
                this.letterListService.letterSetupQmData = data.letterSetupQm;
                this.letterListService.commAdminMemoData = data.memoText;
                this.letterListService.origCommAdminData = JSON.stringify(this.letterListService.commAdminData);
                this.letterListService.origCommAdminMemoData = JSON.stringify(this.letterListService.commAdminMemoData);
                this.letterListService.origLetterSetupQmData = JSON.stringify(this.letterListService.letterSetupQmData); 
            });
        }
    }
    
}

export default LetterListController;
