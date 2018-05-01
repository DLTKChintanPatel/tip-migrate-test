'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';


class IpInspectListController extends IpInspectController{
    constructor(ipInspectListService, dataService, $state, ipinspectdomain, $stateParams, $q, $scope, $location, $timeout, shopfloorexecutiondomain) {
        super('ipInspectList', dataService, ipinspectdomain, ipInspectListService, $state, $stateParams, $q, $scope, $timeout);
        
        this.$stateParams = $stateParams;
        $log.info("IPInspect Constructor for[",name,"]");

        this.domain = ipinspectdomain;
        
        if ($state.current.name.includes('shopfloorexecution') && shopfloorexecutiondomain) {
            this.sfedomain = shopfloorexecutiondomain;
            this.sfedomain.tab = 'IP';
            this.domain.locus = 'SFE';
        } else {
            this.sfedomain = null;
            this.domain.locus = 'IP';
        }
        $log.info("locus: ", this.domain.locus);

        if ( this.domain.locus === 'SFE' ) {
            this.domain.sfePwAdmin = this.sfedomain.sfePwAdmin;
            if ( this.sfedomain.currentOperationInfo && this.sfedomain.currentOperationInfo.woOperationStepRecord ) {
                this.domain.step = this.sfedomain.currentOperationInfo.woOperationStepRecord;
            }
            if ( this.sfedomain.current && this.sfedomain.current.gridResults ) {
                this.domain.woInfo = this.sfedomain.current.gridResults[this.sfedomain.current.recordIndex];
            }
        } else {
            //TODO get sfePwAdmin? will depend on standalone IP reqs
        }
        
        
        this.parentScope = $scope.$parent.$parent.vm;
        this.ipListService = ipInspectListService;
        this.ipInspectListGridContainer = 'ipInspectListGridContainer';
        this.ipInspectListgridCanEdit = false;
        this.partOnHold = false;
        this.selectedPartNumber = null;
        this.selectedDescription = null;
        this.userHasSkillLevel = false;
        this.selectedPartOnHold = false;
        this.results = null;
        this.disabledMessage = null;
        var self = this;
        if (this.vari){
            this.ipInspectListGridConfig = this.getListGridConfig(this.vari[0]);
            this.getGridData(this.vari[0]);
        } else {
            $scope.$on('LANGUAGE_READY',function(event,arg){
                self.vari = self.dataService.returnLanguage();
                self.ipInspectListGridConfig = self.getListGridConfig(self.vari[0]);
                this.getGridData(self.vari[0]);
            });       
        }

        this.activate();
    }

    activate() {
        super.activate();
    }

    getListGridConfig(lang) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ipListService.getIpInspectListColumns(lang);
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
        gridConfig['paging'] = {
            pageSize: 10
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
        }        
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);     
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.key) {
                self.domain.selectRow = e.key;
                self.navigateToTab();
            }
        }        
        return gridConfig;   
    }

    getGridData(lang) {
        var self = this;
        if(this.domain.locus === 'SFE') {
            if( this.domain.step) {
                let params = {
                    "workOrder": this.domain.step.workOrder,
                    "operation": this.domain.step.operationCode,
                    "stepOrder": this.domain.step.stepOrder,
                    "stepOrderSub": this.domain.step.stepOrderSub                   
                };
                this.ipListService.getIpInspectionListing(params).then(data => {
                    $log.info('IpInspectList Received: ', data);
                    if ( data.message ) {
                        // error message
                        if ( lang[data.message] ) {
                            self.warningMessage = lang[data.message];
                        } else {
                            self.warningMessage = data.message;
                        }
                        angular.element('#warningMess').modal('show');
                    } else {
                        self.domain.ipInspectListGridData = data.records;
                    }
                    
                });
            
            }
        } else {
            //TODO standalone ?
        }
    }

    
    navigateToTab() {
        let ipType = null;
        if ( this.domain.selectRow.typeCode ) {
            ipType = this.getIPType(this.domain.selectRow.typeCode)
        }
        let base = this.domain.locus === 'SFE' ? 'app.shopfloorexecution.sfeipinspect.sfe' : 'app.ipinspect.';
        let dest;
        if ( ipType && ipType.dispIpNcBthHst ) {
            switch ( ipType.dispIpNcBthHst ) {
                case 'N':
                    dest = base + 'ipinspectident';
                    break;
                case 'I':
                case 'C':
                case 'B':
                    dest = base + 'ipinspectident';
                    break;
                default:
                    break;
            }
            this.$state.go(dest);
        }
    }


}

export default IpInspectListController;
