'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';


class IpInspectInspectController extends IpInspectController{
    constructor(ipInspectInspectService, dataService, $state, ipinspectdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ipInspectInspect', dataService, ipinspectdomain, ipInspectInspectService, $state, $stateParams, $q, $scope, $timeout);


        this.ipInspectService = ipInspectInspectService;
        this.ipInspectInspectionGridContainer = 'ipInspectInspectionGridContainer';
        this.ipFaiDetailGridContainer = 'ipFaiDetailGridContainer';
        
        this.activate();
    }

    activate(){
        this.ipInspectInspectionGridData = [];
        this.ipFaiDetailGridData = [];
        this.ipType = []; //need to get type
        this.ipInspectInspectionGridConfig = this.getGridConfig(this.vari[0]);
        this.attachmentBarSetup();
    }

    getGridConfig(lang) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ipInspectService.getIpInspectInspectionColumns(lang,this.ipType);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['editing'] =  {
            mode: 'row'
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
        }        
        return gridConfig;   
    }

    faiDetailOpen(){
        this.ipFaiDetailGridConfig = this.getFaiGridConfig(this.vari[0]);
        this.getFaiDetailList();
    }

    getFaiDetailList(){
        let params = {
            ipsn: 561, //currently hardcoded
            businessUnit: this.userData.businessUnit
        }

        this.ipInspectService.getIpFaiDetailList(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message
                angular.element("#warningModalParent").modal("show")
            } else {
                this.ipFaiDetailGridData = data.failDetailList;
                angular.element('#ipFaiDetail').modal('show');
            }
        });
    }

    getFaiTextArea(selectedRow){
        this.faiAttachSettings.attachmentGrp = selectedRow.data.faiScopeAttachGrp;

        let params = {
            moduleType: 'IP',
            rStatus: 'A',
            mtsn: selectedRow.data.faiScopeMtsn,
            businessUnit: 'ORA'
        }

        this.ipInspectService.getIpMemoText(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message
                angular.element("#warningModalParent").modal("show")
            } else {
                this.faiTextArea = data.text;
            }
        });
    }

    getFaiGridConfig(lang) {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ipInspectService.getIpFaiColumns(lang);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['paging'] = {
            pageSize: 5
        }
        gridConfig['height'] = 200
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
        }        
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);     
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.getFaiTextArea(e);
        }        
        return gridConfig;   
    }

    attachmentBarSetup(){

        this.faiAttachSettings = {
            isViewOnly: true,
            moduleType: "IP",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

        this.setupAttachBars(this.faiAttachSettings);
    }


}

export default IpInspectInspectController;
    