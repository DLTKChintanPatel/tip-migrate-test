'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';

class SmListController extends SupplierMasterController {
    constructor(smPartCertificationService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location) {
        super('smPartCertification', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location);

        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.supplierMasterDomain = suppliermasterdomain;
        this.smPartCertificationService = smPartCertificationService;
        this.smPartCertificationGridContainer = 'smPartCertificationGridContainer';
        this.smPartCertificationGridConfig = this.getPartCertGridConfig();

        // if (this.domain.getSMList().length > 0) {
        //     this.smPartCertificationGridData = this.domain.getSMList();
        // } else {
        //     this.loadSMListGrid();
        // }
        let self = this;
        $scope.$on('SITE_CODE_CHANGED',function(event,arg){
            //self variable is a workaround to access scope variable in events
            if(self.suppliermasterSelectedRow){
                self.loadSupplierCertification();
            }
        });
    }

    getPartCertGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smPartCertificationService.getListGridColumns(this.vari[0]);
        gridConfig['editing'] = {
            mode: 'row'
        }

        gridConfig['bindingOptions'] = {
            dataSource: 'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding': false,
        }

        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['scrolling'] = true;

        // gridConfig['onContentReady'] = (e) => {
        //     $log.info('onContentReady', e);
        //     var dataGrid = getGridInstance(this.smPartCertificationGridContainer);
        //     var keys = dataGrid.getSelectedRowKeys();
        //     if (keys.length == 0) {
        //         e.component.selectRowsByIndexes(0);
        //         this.smRowData = e.component.getSelectedRowsData(0)[0];
        //         if (this.smRowData) {
        //             let defer = this.getSM(this.smRowData);
        //             defer.then(data => {
        //                 if (!data.message) {
        //                     this.domain.setDomainData(data);
        //                     let rowData = data.smResults;
        //                     super.setHeaderInfo(rowData.revision, rowData.smStatus, rowData.whoModified, rowData.dateModified, rowData.smWhoResp, rowData.businessUnit, rowData.smnumber);

        //                 }
        //             });
        //         }
        //     }
        // }
        return gridConfig;
    }

    loadSMSupplierCertData() {
        if(this.suppliermasterSelectedRow){
            this.loadSupplierCertification();
        }
    }

    loadSupplierCertification() {
        let params = {
            loginId : this.userData.loginId,
            supplier : this.suppliermasterSelectedRow.supplier,
            siteCode : this.domain.getCurrentSiteCode()? this.domain.getCurrentSiteCode(): null,
            businessUnit : this.userData.businessUnit,
            masterBusinessUnit : this.userData.masterBusinessUnit,
            manageBySiteCode : this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true: false
        }
        this.currentRating = {};
        this.smPartCertificationService.getSMPartCertificationData(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });
                }else{
                    // this.currentRating = data;
                    // this.assingViewDataSources(this.criticalView, this.ratingSummary, this.adminDrawerView);
                }
            });
    }

}

export default SmListController;
