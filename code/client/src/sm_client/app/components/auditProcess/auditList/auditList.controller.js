'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';
import GridController from '../../grid/grid.controller';

class AuditListController extends AuditProcessController {
    constructor(auditListService, dataService, $state, auditprocessdomain, $stateParams, $q, $scope) {
        super('auditList', dataService, auditprocessdomain, $state, $stateParams, $q, $scope);
        
        // $("#auditIdentification").removeClass("active");
        // $("#auditList").addClass("active");
        // $("#auditResults").removeClass("active");
        this.gridContainer = 'gridContainer';
        this.gridInstance = null;
        this.gridConfig = null;
        this.auditListService = auditListService;
        this.fromState = $stateParams.fromState;
        var self = this;
        this.parent = AuditProcessController;
        this.activate();
        if(this.domain.getAuditList().length > 0){
            this.auditListGridData = this.domain.getAuditList();
        }else{
            this.loadAuditList();
        }
    }
    activate() {
        super.activate();
        this.gridConfig = new GridController().getGridDefaultConfig();      //Load default config from Grid Component
       
        this.gridConfig['columns'] = this.auditListService.getAuditListGridColumns();
        this.gridConfig['onRowClick'] = (e) => {
            this.navigateBasedOnStatus(e.data);
        }
    }
    navigateBasedOnStatus(rowData) {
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
        var params = {auditDTO: rowData, fromState: this.fromState};
        $log.info('navigateToAuditIdentification', params);
        //self.domain.setAuditIdetificationParams(rowData);
        super.setHeaderInfo(rowData.auditType, rowData.auditStatus, rowData.amSn, this.dataService.getUser().getUserData().businessUnit);
        this.navigateToIdentification(params);
        //this.$state.go('app.auditprocess.auditidentification', params);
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
