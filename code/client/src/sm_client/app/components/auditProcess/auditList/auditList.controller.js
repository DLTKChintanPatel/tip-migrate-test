'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class AuditListController extends AuditProcessController {
    constructor(auditListService, dataService, $state, auditprocessdomain, $stateParams, $q, $scope) {
        super('auditList', dataService, $state, $stateParams, $q, $scope);
        
        $("#auditIdentification").removeClass("active");
        $("#auditList").addClass("active");
        $("#auditResults").removeClass("active");
        this.gridContainer = 'gridContainer';
        this.gridInstance = null;
        this.gridConfig = null;
        this.auditListService = auditListService;
        this.fromState = $stateParams.fromState;
        var self = this;
        this.domain = auditprocessdomain;
        this.activate(self);
        if(this.domain.getAuditList().length > 0){
            this.auditListGridData = this.domain.getAuditList();
        }else{
            this.loadAuditList();
        }
        this.navigateBasedOnStatus = (auditDTO) => {
            var status = auditDTO.auditStatus.toLowerCase();
            switch (status) {
                case 'w':
                    this.navigateToIdentificationTab(auditDTO);
                    break;
                case 's':
                    this.navigateToIdentificationTab(auditDTO);
                    break;
                case 'c':
                    this.navigateToIdentificationTab(auditDTO);
                    break;
                default:
                    $log.error("navigateBasedOnStatus: Navigation didn't occur since the status of the audit has no associated business rules for navigation");
                    break;
            }
        }

        this.navigateToIdentificationTab = ( auditDTO ) => {
            var params = { auditDTO: auditDTO, fromState: this.fromState };
            $log.info('navigateToAuditIdentification', params);
            self.domain.setAuditIdetificationParams(auditDTO);
            this.$state.go('app.auditprocess.auditidentification', params);
        }
    }

    activate(self) {
        super.activate();
        this.gridConfig = new GridController().getGridDefaultConfig();      //Load default config from Grid Component
       
        this.gridConfig['columns'] = this.auditListService.getAuditListGridColumns();
        this.gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick');
            this.navigateBasedOnStatus(e.data, this.fromState);
        }       
        this.gridConfig['onInitialized'] = (e) =>{
            if(self.domain.getAuditListState() != ""){
                e.component.state(self.domain.getAuditListState());
            }
        }
        this.gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady');
            var dataGrid = getGridInstance(this.gridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if(keys.length == 0){
                e.component.selectRowsByIndexes(0);
                self.domain.setAuditIdetificationParams(e.component.getSelectedRowsData(0)[0]);
            }
        }
        this.gridConfig['selectedRowKeys'] = [1];
        this.gridConfig['onDisposing'] = (e) =>{
            self.domain.setAuditListState(e.component.state());
        }
    }

    loadAuditList() {
        this.auditListGridData = this.auditListService.getAuditListData()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }
                this.auditListGridData = data.auditResponseDTO;
                if(this.auditListGridData){
                    this.domain.setAuditList(this.auditListGridData);
                }
                $log.info('RESULTS: ', this.auditListGridData);
            });
    }

}

export default AuditListController;
