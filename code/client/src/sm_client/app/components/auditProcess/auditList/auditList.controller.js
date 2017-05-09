'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';
import GridController from '../../grid/grid.controller';
class AuditListController extends AuditProcessController {
    constructor(auditListService, dataService, $state, $stateParams, $q, $scope) {
        super('auditList', dataService, $state, $stateParams, $q, $scope);
        
        $("#auditIdentification").removeClass("active");
        $("#auditList").addClass("active");
        $("#auditResults").removeClass("active");
        this.gridContainer = 'gridContainer';
        this.gridInstance = null;
        this.gridConfig = null;
        this.auditListService = auditListService;
        this.activate();
    }

    activate() {
        super.activate();
        this.gridConfig = new GridController().getGridDefaultConfig();      //Load default config from Grid Component
        this.results = this.auditListService.getAuditListData()
        .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }
                this.results = data.auditResponseDTO;
                $log.info('RESULTS: ', this.results);
            });
        this.gridConfig['bindingOptions'] = {       
                dataSource: 'vm.results'
            };
            
        this.gridConfig['columns'] = this.auditListService.getAuditListGridColumns();
    }

}

export default AuditListController;
