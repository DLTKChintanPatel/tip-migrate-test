'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';

class CaApprovalsController extends CorrectiveActionController {
    constructor(caApprovalsService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('caApprovals', dataService, correctiveactiondomain, $state, $stateParams, $q, $scope, $timeout, $location);
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.caApprovalsService = caApprovalsService;
        this.caApprovalsGridContainer = 'caApprovalsGridContainer';
        this.caIdentificationData = this.domain.getDomainData();
        this.caPwadmin = this.domain.getCaPwadmin();
        this.caRecord = this.caIdentificationData.caResults;
        this.caType = this.caIdentificationData.caTypes? this.caIdentificationData.caTypes: this.domain.getCaType();
        this.parentScope = $scope.$parent.$parent.vm;
        this.internalUser = (this.userData.restrictSupplier == null? true:false);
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
    this.addApprovalGrp = false;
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

addRequirement(){
    this.addApprovalGrp = true;
    openPersonApprovalGroupModal(this,"CA");
}

createCAApprovalGroup(newWhoResp){
    let params = {

            casn: this.caRecord.casn,
            caType: this.caType.type,
            enableApprovalByLocateCode: this.caType.enableApprovalRelation == 'T'? true : false,
            locateCode: this.caRecord.caLocation,
            businessUnit: this.userData.businessUnit,   
            loginId: this.userData.loginId,
            groupId: newWhoResp,
            isInternalUser: this.isInternalUser

    }
    this.createApproval(params).then(data => {
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element('#warningMess').modal('show');
            } else {
                angular.element('#findAssigneeModel').modal('hide'); 
                this.caIdentificationData.caResults = data.caRecord;
                super.setHeaderInfo(this.caIdentificationData.caResults, this.parentScope);
                this.$state.go('app.correctiveaction.caapprovals', {}, {reload: 'app.correctiveaction.caapprovals'});
            }    
    });    
    
}

createApproval(params){
    return this.dataService.createApproval(params).then(result => result.data);
}

    
}

export default CaApprovalsController;
