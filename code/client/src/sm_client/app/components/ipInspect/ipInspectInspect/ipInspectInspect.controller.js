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

        this.transparentImage = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
        this.inspectionImage = this.transparentImage;
        this.zoom = 1;
        
        this.activate();
    }

    activate(){

        $( "#ipInspectionImageDiv" ).draggable({
            handle: 'img',
        });

        this.ipInspectInspectionGridData = [];
        this.ipFaiDetailGridData = [];
        this.ipType = []; //need to get type
        this.ipInspectInspectionGridConfig = this.getGridConfig(this.vari[0]);
        this.attachmentBarSetup();

        //move to onclick for crit
        this.loadInspectionData();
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
        let params = {                                           //                       //
            ipsn: 561,                                          //  Currently Hard Coded //
            businessUnit: this.userData.businessUnit           //                       //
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
            businessUnit: this.userData.businessUnit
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
        this.instructionAttachSettings = {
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
        this.resultRemarksAttachSettings = {
            isViewOnly: false,
            moduleType: "IP",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        }

        this.setupAttachBars(this.faiAttachSettings);
        this.setupAttachBars(this.instructionAttachSettings);
        this.setupAttachBars(this.resultRemarksAttachSettings);
    }

    zoomIn(){
        this.zoom++;
        $('#ipImageDiv img').css('transform', 'scale(' + this.zoom + ')');
    }

    zoomOut(){
        if(this.zoom > 0){
            this.zoom--;
            $('#ipImageDiv img').css('transform', 'scale(' + this.zoom + ')');
        }

    }

    loadInspectionData(){
        this.loadCriteriaViewableAttachment();
        this.loadInstructionsMemo();
        this.loadResultsMemo();
    }

    loadCriteriaViewableAttachment(){ 
        let params = {
            moduleType: 'IP',                //                       //
            rStatus: 'A',                   //  Currently Hard Coded //
            businessUnit: 'ORA',           //                       //
            atSn: 0,
            atRev: 0,
            attachmentGrp: 10,
        }
        this.ipInspectService.getAttachment(params).then(data =>{
            if (data.message && data.message != "Success: ") {
                this.warningMessage = data.message
                angular.element("#warningModalParent").modal("show")
            } else {
                if(data.attachment){
                   this.inspectionImage = data.attachment; 
                }else{
                    this.inspectionImage = this.transparentImage;
                }
                
            }
        });
    }

    loadInstructionsMemo(){
        this.instructionAttachSettings.attachmentGrp = 12  //attachgroup

        let params = {
            moduleType: 'IP',                        //                       //
            rStatus: 'A',                           //  Currently Hard Coded //
            mtsn: 174,                             //                       //
            businessUnit: 'ORA'
        }

        this.ipInspectService.getIpMemoText(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message
                angular.element("#warningModalParent").modal("show")
            } else {
                this.instructionsMemo = data.text;
            }
        });
    }

    loadResultsMemo(){

    }


}

export default IpInspectInspectController;
    