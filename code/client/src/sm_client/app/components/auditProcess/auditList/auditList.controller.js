'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class AuditListController extends AuditProcessController {
    constructor(auditListService, dataService, $state, auditprocessdomain, $stateParams, $q, $scope, $timeout) {
        super('auditList', dataService, auditprocessdomain, $state, $stateParams, $q, $scope, $timeout);

        this.gridContainer = this.enums.AUDIT_LIST_GRID_CONTAINER;
        this.auditListGenericName = this.enums.AUDIT_LIST_GRID_GENERIC_NAME;
        this.gridInstance = null;
        this.gridConfig = null;
        this.auditListService = auditListService;
        this.fromState = $stateParams.fromState;
        this.qyeryButton = (this.userData.restrictSupplier == null ? true : false);
        var self = this;
        this.parentScope = $scope.$parent.$parent.vm;
        this.parent = AuditProcessController;
        if (this.vari) {
            this.activate(self);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.activate(self);;
            });
        }
        
        this.loadAuditList();
        
        $scope.$on('tip:logout', (event) => {
            $log.info("auditList tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

    }
    navigateBasedOnStatus(rowData) {
        this.domain.setSelectedListRow(rowData);
        var status = rowData.auditStatus.toLowerCase();
        switch (status) {
            case 'w':
                this.navigateToIdentificationTab(rowData);
                break;
            case 's':
                this.navigateToIdentificationTab(rowData);
                break;
            case 'c':
                this.navigateToIdentificationTab(rowData);
                break;
            default:
                $log.error("navigateBasedOnStatus: Navigation didn't occur since the status of the audit has no associated business rules for navigation");
                break;
        }
    }
    navigateToIdentificationTab(rowData) {
        var params = { auditDTO: rowData, fromState: this.fromState };
        $log.info('navigateToAuditIdentification', params);
        //self.domain.setAuditIdetificationParams(rowData);
        this.setHeaderInfo(rowData);
        this.navigateToIdentification(params);
        //this.$state.go('app.auditprocess.auditidentification', params);
    }


    activate(self) {
        super.activate();
        this.gridConfig = new GridController().getGridDefaultConfig();      //Load default config from Grid Component

        this.gridConfig['columns'] = this.auditListService.getAuditListGridColumns(self.vari[0]);
        this.gridConfig['columnResizingMode'] = 'widget';
        this.gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick');
            this.navigateBasedOnStatus(e.data, this.fromState);
        }
        /*this.gridConfig['onInitialized'] = (e) =>{
            if(self.domain.getAuditListState() != ""){
                e.component.state(self.domain.getAuditListState());
            }
        }*/
        this.gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            var dataGrid = getGridInstance(this.gridContainer);

          //  let filter =  dataGrid.getCombinedFilter();
         //   $log.info('filter', filter);
         //   filter = ['auditStatus', '<>', 'C'];
          //  dataGrid.dataSource.filter(['auditStatus', '<>', 'C']);

            var lastSelectedRow = this.domain.getSelectedListRow();
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && lastSelectedRow == null){
                e.component.selectRowsByIndexes(0);
                if (e.component.getSelectedRowsData(0)[0]) {
                    self.domain.setAuditIdentificationParams(e.component.getSelectedRowsData(0)[0]);
                    self.setHeaderInfo(e.component.getSelectedRowsData(0)[0]);
                }
            } else if (lastSelectedRow){
                e.component.selectRowsByIndexes(e.component.getRowIndexByKey(lastSelectedRow));
                self.setHeaderInfo(lastSelectedRow);
            }
        }   
        this.gridConfig['selectedRowKeys'] = [1];
        /*this.gridConfig['onDisposing'] = (e) =>{
            self.domain.setAuditListState(e.component.state());
        }*/
        this.gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.auditListGenericName);
        this.gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.auditListGenericName, this.gridConfigList, this.vari[0], this.qyeryButton);

       // this.gridConfig['filter'] = ['auditStatus', '!=', 'C'];

       // var dataGrid = getGridInstance(this.gridContainer);

    }

    loadAuditList() {
        this.auditListGridData = this.auditListService.getAuditListData()
            .then(data => {
                $log.info('loadAuditList Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });
                }
                this.auditListGridData = data.auditResponseDTO;
                if (this.auditListGridData) {
                    this.domain.setAuditList(this.auditListGridData);
                }
                $log.info('RESULTS: ', this.auditListGridData);
            });
    }

    setHeaderInfo(rowData){
        this.parentScope.sequenceNumber = rowData.amSn;
        this.parentScope.auditType = rowData.auditType;
        this.parentScope.auditStatus = rowData.auditStatus;
        this.parentScope.businessUnit = rowData.businessUnit;
        this.parentScope.assignedTo = rowData.assignedTo;
        this.parentScope.dateAuditDue = rowData.scheduledDate;
    }
}

export default AuditListController;
