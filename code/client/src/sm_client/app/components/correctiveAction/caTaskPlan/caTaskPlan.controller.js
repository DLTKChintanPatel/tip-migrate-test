'use strict';
import $log from 'hlog';
import CorrectiveActionController from '../correctiveAction.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class CaTaskPlanController extends CorrectiveActionController {
    constructor(caTaskPlanService, dataService, $state, correctiveactiondomain, $stateParams, $q, $scope, $location) {
        super('caTaskPlan', dataService, correctiveactiondomain, $state, $stateParams, $q, $scope, $location);
        
        this.fromState = $stateParams.fromState;
        this.caTaskPlanService = caTaskPlanService;
        this.caTaskPlanGridContainer = 'caTaskPlanGridContainer';
        this.caTaskPlanGridConfig = this.getTaskPlanGridConfig();
        this.gridCanEdit = true;
        this.activate();
    }
    
    activate() {
        super.activate();
        this.caDomainData = this.domain.getDomainData();
        this.caPwadmin = this.domain.getCaPwadmin();
        this.caRecord = this.caDomainData.caResults;
        this.initAttachmentBars();
        this.loadTaskPlanGrid();
    }

    initAttachmentBars() {
        this.capaAttachSettings = {
            isViewOnly: this.caRecord.caStatus !== 'WCA'? true : false,
            moduleType: "CA",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        this.followUpAttachSettings = {
            isViewOnly: this.caRecord.caStatus !== 'WFL'? true : false,
            moduleType: "CA",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        this.setupAttachBars(this.capaAttachSettings);
        this.setupAttachBars(this.followUpAttachSettings);
    }

    getTaskPlanGridConfig(){
            let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
            gridConfig['columns'] = this.caTaskPlanService.getTaskPlanGridColumns(this.vari[0]);
            gridConfig['editing'] =  {
                mode: 'cell'
            }
            gridConfig['bindingOptions'] =  {
                dataSource: 'vm.results',
                'editing.allowUpdating': 'vm.gridcanedit',  
                'editing.allowDeleting': false, 
                'editing.allowAdding': false, 
            }
            gridConfig['onContentReady'] = (e) => {    
                $log.info('onContentReady', e);
                var dataGrid = getGridInstance(this.caTaskPlanGridContainer);
                var keys = dataGrid.getSelectedRowKeys();
                if(keys.length == 0){
                    e.component.selectRowsByIndexes(0);
                    this.caRowData = e.component.getSelectedRowsData(0)[0];
                    // if(this.caRowData){
                    //     let defer = this.getCA(this.caRowData);
                    //     defer.then(data => {
                    //         if (!data.message) {
                    //             this.domain.setDomainData(data);
                    //             let rowData = data.caResults;
                    //             super.setHeaderInfo(rowData.revision, rowData.caStatus, rowData.whoModified, rowData.dateModified, rowData.caWhoResp, rowData.businessUnit, rowData.canumber);

                    //         }
                    //     });
                    // }
                }         
            }
            gridConfig['onSelectionChanged'] = (e) => {    
                $log.info('onSelectionChanged', e);  
                this.updateMemoText(e.selectedRowsData[0]);
                this.capaAttachSettings.attachmentGrp =   e.selectedRowsData[0].attachGrpTaskPlan;
                this.followUpAttachSettings.attachmentGrp =   e.selectedRowsData[0].attachGrpFollowup;   
            }
            gridConfig['onRowClick'] = (e) => {
                $log.info('onRowClick', e);
                // let defer = this.getCA(e.data);
                // defer.then(data => {
                //     $log.info('Received Selected Row Data: ', data);
                //     if (data.message) {                    
                //         this.$state.go('error', { data: data.message }); 
                //     }else{
                //         if(data){
                //             this.domain.setDomainData(data);
                //             this.navigateToIdentificationTab(data.caResults);
                //         }
                //     }
                // });
            }
            gridConfig['onRowRemoving'] = (e) => {
                $log.info('onRowRemoving', e);            
            }
            gridConfig['onInitNewRow'] = (e) => {
                $log.info('onInitNewRow', e);            
            }
            return gridConfig;   
        }

        loadTaskPlanGrid() {
            let params = {
                businessUnit : this.userData.businessUnit,
                casn: this.caRecord.casn,
                letter: this.caDomainData.caTypes.consolidateTaskPlan === 'T'? ['A', 'B'] : ['A']
            }
            this.caTaskPlanGridData = this.caTaskPlanService.caTaskPlanGridData(params)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.$state.go('error', { data: data.message });                    
                    }else{
                        this.caTaskPlanGridData = data.caTaskPlans;
                    }
                });
        }

        saveAndNavBack() {
            this.$state.go('app.correctiveaction.cacausecorrectiveaction', {});
        }
        
        cancelAndNavBack() {
            this.$state.go('app.correctiveaction.cacausecorrectiveaction', {});
        }

        updateMemoText(rowData) {
            let taskPlanTextReqDto = {
                moduleType: "CA",
                rStatus: "A",
                mtsn: rowData.taskPlanMtsn,
                businessUnit: this.userData.businessUnit
            };
            if (taskPlanTextReqDto.mtsn != null && taskPlanTextReqDto.mtsn != 0) {
                this.caTaskPlanService.getMemoText(taskPlanTextReqDto)
                    .then(data => {
                        this.caTaskPlanGridData.taskPlanText = data.text;
                    });
            } else {
                this.caTaskPlanGridData.taskPlanText = '';
            }

            let followupTextReqDto = {
                moduleType: "CA",
                rStatus: "A",
                mtsn: rowData.followupMtsn,
                businessUnit: this.userData.businessUnit
            };
            if (followupTextReqDto.mtsn != null && followupTextReqDto.mtsn != 0) {
                this.caTaskPlanService.getMemoText(followupTextReqDto)
                    .then(data => {
                        this.caTaskPlanGridData.followupText = data.text;
                    });
            } else {
                this.caTaskPlanGridData.followupText = '';
            }
        }

}

export default CaTaskPlanController;
