'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';


class SfeTransactionsController extends ShopFloorExecutionController {
    constructor(sfeTransactionsService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('sfeTransactions', dataService, shopfloorexecutiondomain, sfeTransactionsService, $state, $stateParams, $q, $scope, $timeout, $location);

        this.sfeTransactionsService = sfeTransactionsService;
        this.transGridContainer = 'transGridContainer';
        this.transGenericName = this.enums.TRANS_GENERIC_NAME;
        this.defaultUiFields();
    }

    listGetGridConfig(self) {
            let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
            gridConfig['columns'] = this.sfeTransactionsService.getListGridColumns(this.vari[0]);
            gridConfig['columnAutoWidth'] = true;
            gridConfig['wordWrapEnabled'] = true;
            gridConfig['editing'] = {
                mode: 'row'
            }
            gridConfig['export'] = {
                enabled: true
            }
            gridConfig['paging'] = {
                pageSize: 10
            }
            gridConfig['height'] = 500
            gridConfig['bindingOptions'] = {
                dataSource: 'vm.results',
            }
            gridConfig['onContentReady'] = (e) => {
                $log.info('onContentReady', e);
            }
            gridConfig['onSelectionChanged'] = (e) => {
                $log.info('onSelectionChanged', e);
               
            }
            gridConfig['onRowClick'] = (e) => {
                $log.info('onRowClick', e);
                let selectedRow = e.data;
            }
            gridConfig['onRowRemoving'] = (e) => {
                $log.info('onRowRemoving', e);
            }
            gridConfig['onInitNewRow'] = (e) => {
                $log.info('onInitNewRow', e);
            }
            gridConfig['stateStoring'] = initGridStateStoring(self, self.transGridContainer, self.transListGenericName);
            // gridConfig['onToolbarPreparing'] = (e) => {
            //     getToolBarConfig(e, self, self.transGridContainer, self.transListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
            // }
            return gridConfig;
        }

        defaultUiFields() {
            this.adminDrawerView = [
                {
                    id: 1,
                    elementType: "input",
                    displayLabelID: "APPROVED_BY",
                    isVisible: true,
                    isReadOnly: false,
                    dataSourceName: "auditIdentificationData.amRecord",
                    bindValue: "whoApproved",
                },
                {
                    id: 2,
                    elementType: "input",
                    displayLabelID: "CUSTOMER",
                    isVisible: true,
                    isReadOnly: false,
                    dataSourceName: "auditIdentificationData.amRecord",
                    bindValue: "whoApproved",
                },
                
            ]
        }
    

}

export default SfeTransactionsController;