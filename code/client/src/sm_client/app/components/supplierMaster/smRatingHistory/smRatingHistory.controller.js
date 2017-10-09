'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class SmRatingHistoryController extends SupplierMasterController {
    constructor(smRatingHistoryService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location) {
        super('smRatingHistory', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location);

        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.supplierMasterDomain = suppliermasterdomain;
        this.smRatingHistoryService = smRatingHistoryService;
        this.smRatingHistoryGridContainer = 'smRatingHistoryGridContainer';
//        this.smTypeListGridContainer = 'smTypeListGridContainer';
        this.smRatingHistoryGridConfig = this.getListGridConfig();
        this.suppliermasterSelectedRow = this.supplierMasterDomain.getSmRecord();

        if(this.domain.getSmRatingHistory().length > 0){
            this.smRatingHistoryGridData = this.domain.getSmRatingHistory();
        }else{
            // this.loadSMListGrid();
            this.loadRatingHistoryGrid(this.suppliermasterSelectedRow);
        }
}

  getListGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smRatingHistoryService.getListGridColumns(this.vari[0]);
        gridConfig['editing'] =  {
            mode: 'row'
        }
        gridConfig['bindingOptions'] =  {
            dataSource: 'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding': false,
        }

        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['scrolling'] = true;

        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            var dataGrid = getGridInstance(this.smRatingHistoryGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if(keys.length == 0){
                e.component.selectRowsByIndexes(0);
                this.smRowData = e.component.getSelectedRowsData(0)[0];
                if(this.smRowData){
                    let defer = this.getSM(this.smRowData);
                    defer.then(data => {
                        if (!data.message) {
                            this.domain.setDomainData(data);
                            let rowData = data.smResults;
                            super.setHeaderInfo(rowData.revision, rowData.smStatus, rowData.whoModified, rowData.dateModified, rowData.smWhoResp, rowData.businessUnit, rowData.smnumber);

                        }
                    });
                }
            }
        }
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            let defer = this.getSM(e.data);
            defer.then(data => {
                $log.info('Received Selected Row Data: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });
                }else{
                    if(data){
                        this.domain.setDomainData(data);
                        this.navigateToIdentificationTab(data.smResults);
                    }
                }
            });
        }
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);
        }
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
        }
        return gridConfig;
    }

    loadRatingHistoryGrid(params) {
        $log.info('loadRatingHistoryGrid');
        this.smRatingHistoryGridData = this.smRatingHistoryService.getSMRatingHistoryData(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });
                }else{
                    this.smRatingHistoryGridData = data.supplierRatingList;
                    // this.smPwadmin = data.smPwadmin;
                    this.domain.setSmRatingHistory(this.smRatingHistoryGridData);
                    // this.domain.setSmPwadmin(this.smPwadmin);
                    // this.domain.setCAList(this.caListGridData);
                }
            });
    }

    navigateToIdentificationTab(rowData) {
        $log.info('navigateToIdentificationTab');
        var params = {auditDTO: rowData, fromState: this.fromState};
        $log.info('navigateToCaIdentification', params);
        super.setHeaderInfo(rowData.revision, rowData.smStatus, rowData.whoModified, rowData.dateModified, rowData.smWhoResp, rowData.businessUnit, rowData.smnumber);
        this.navigateToIdentification(params);
    }

}

export default SmRatingHistoryController;
