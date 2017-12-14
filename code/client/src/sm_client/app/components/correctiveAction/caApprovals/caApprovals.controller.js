'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../grid/grid.controller';
import { openReassignModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';

class CaApprovalsController extends CorrectiveActionController {
    constructor(caApprovalsService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('caApprovals', dataService, correctiveactiondomain, $state, $stateParams, $q, $scope, $timeout, $location);
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.caApprovalsService = caApprovalsService;
        this.caApprovalsGridContainer = 'caApprovalsGridContainer';
        this.caApprovalsgridCanEdit = false;
        this.internalUser = (this.userData.restrictSupplier == null? true:false);
        if (this.vari){
                this.caApprovalsGridConfig = this.getApprovalsGridConfig(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY',function(event,arg){
                self.vari = self.dataService.returnLanguage();
                self.caApprovalsGridConfig = self.getApprovalsGridConfig(self.vari);
            });       
        }
    this.activate();
    this.loadCAApprovalsGrid();    

}

activate() {
    super.activate();
    this.userData = this.dataService.getUser().getUserData();
    this.caApprovalsData = this.domain.getDomainData();
}


getApprovalsGridConfig(vari){
    let self = this;
    let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
    gridConfig['columns'] = this.caApprovalsService.getApprovalsGridColumns(vari[0]);
    gridConfig['columnAutoWidth'] = true;
    gridConfig['editing'] =  {
        mode: 'row'
    }
    gridConfig['bindingOptions'] =  {
        dataSource: 'vm.results',
        'editing.allowUpdating': false,  
        'editing.allowDeleting': false, 
        'editing.allowAdding': false, 
    }
    gridConfig['onContentReady'] = (e) => {    
        $log.info('onContentReady', e);
    }        
    gridConfig['onSelectionChanged'] = (e) => {    
        $log.info('onSelectionChanged', e);      
    }
    gridConfig['onRowClick'] = (e) => {
        $log.info('onRowClick', e);
    }        
    //gridConfig['stateStoring'] = initGridStateStoring(this, this.caListGridContainer, this.caListConfigGenericName);                                                    
   // gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.caListGridContainer, this.caListConfigGenericName, this.gridConfigList, this.vari[0], this.qyeryButton);
    return gridConfig;   
}

loadCAApprovalsGrid() {
    let param = {
    "casn": this.caApprovalsData.caResults.casn,
    "businessUnit": this.userData.businessUnit,
}
    this.caApprovalsGridData = this.caApprovalsService.getCAApprovalsData(param)
        .then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.$state.go('error', { data: data.message });                    
            }else{
                this.caApprovalsGridData = data.approvalsResponseDTO;
            }
        });
}

    
}

export default CaApprovalsController;
