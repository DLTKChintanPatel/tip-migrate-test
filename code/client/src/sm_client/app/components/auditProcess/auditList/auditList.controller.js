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
        this.fromState = $stateParams.fromState;
        this.activate();

        // this.navigateBasedOnStatus = (auditListDTO) => {
        //     console.log(auditListDTO);
        //     var status = auditListDTO.auditStatus.toLowerCase();
        //     switch (status) {
        //         case 'w':
        //             this.navigateToIdentificationTab(auditListDTO);
        //             break;
        //         case 's':
        //             this.navigateToIdentificationTab(auditListDTO);
        //             break;
        //         case 'c':
        //             this.navigateToIdentificationTab(auditListDTO);
        //             break;
        //         default:
        //             $log.error("navigateBasedOnStatus: Navigation didn't occur since the status of the audit has no associated business rules for navigation");
        //             break;
        //     }
        // };
        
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
            this.$state.go('app.auditprocess.auditidentification', params);
        }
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
        this.gridConfig['onRowClick'] = (e) => {
            this.navigateBasedOnStatus(e.data, this.fromState);
        }
    }

}

export default AuditListController;
