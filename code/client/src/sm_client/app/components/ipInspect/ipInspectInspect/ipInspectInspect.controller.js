'use strict';
import $log from 'hlog';
import IpInspectController from '../ipInspect.controller';
import moment from 'moment';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDeleteRow,  gridGetRowIndexByKey, gridGetSelectedRowsDataAll, gridSelectRows, gridSaveEditData, initGridStateStoring, getToolBarConfig } from '../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';
import { openMemoTextFindForm } from '../../common/memoTextFindForm/memoTextFindForm.controller';

class IpInspectInspectController extends IpInspectController{
    constructor(ipInspectInspectService, dataService, $state, ipinspectdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ipInspectInspect', dataService, ipinspectdomain, ipInspectInspectService, $state, $stateParams, $q, $scope, $timeout);


        this.ipInspectService = ipInspectInspectService;
        this.ipInspectInspectionGridContainer = 'ipInspectInspectionGridContainer';
        this.ipFaiDetailGridContainer = 'ipFaiDetailGridContainer';
        this.selectedCriteria = [];
        this.selectedRowIndex = 0;

        this.transparentImage = "R0lGODlhAQABAPAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
        this.inspectionImage = this.transparentImage;
        this.zoom = 1;
        
        this.ipInspectInspectiongridCanEdit = true;

        if(this.domain.inspectDetails){
            this.inspectionData = this.domain.inspectDetails;
            this.activate(); 
        }else{
            this.getInspectionData()
        }
        
    }

    activate(){

        $( "#ipInspectionImageDiv" ).draggable({
            handle: 'img',
        });

        this.ipInspectInspectionGridData = this.inspectionData.specificCriteriaDTOList;
        this.ipFaiDetailGridData = [];
        this.selectedRowIndex = 0;
        this.ipType = this.inspectionData.ipTypeObj; 
        this.ipInspectInspectionGridConfig = this.getGridConfig(this.vari[0]);
        this.attachmentBarSetup();
    }

    getInspectionData() {
        if ( this.domain.ipSelectRow && this.domain.ipSelectRow.ipRecordPk ) {
            let params = {
                "ipRecordPk": this.domain.ipSelectRow.ipRecordPk,
                "lockRecord": this.canEditIP()
            }
            var self = this;
            this.ipInspectService.getIPInspectDTO(params).then( data => {
                $log.info("getInspectionData: ", data);
                if ( data.message ) {
                    if ( self.vari[0][data.message] ) {
                        self.warningMessage = vari[0][data.message];
                    } else {
                        self.warningMessage = data.message;
                    }
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.inspectDetails = data; // TODO
                    angular.copy(this.domain.inspectDetails, this.domain.origDetails);
                    this.inspectionData = this.domain.inspectDetails;
                    this.modified = false;
                    this.activate();
                }
            });
        }
    }

    getGridConfig(lang) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ipInspectService.getIpInspectInspectionColumns(lang,this.ipType);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['editing'] = {
            mode: 'cell',
            allowUpdating: true,
        }
        gridConfig['paging'] = {
            pageSize: 10
        }
        gridConfig['customizeColumns'] = (columns) => {
            $.each(columns, function (index, col) {
                if (col.dataField === 'defectCode') {
                    col.lookup = {
                        dataSource: self.inspectionData.defectCodeList,
                        valueExpr: 'defectCode',
                        displayExpr: 'defectCode'
                    }
                }
            });
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
            this.gridInstance = getGridInstance(this.ipInspectInspectionGridContainer);
            var keys = this.gridInstance.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.selectedRowIndex = 0;
            }
        }        
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e); 
            if (e.selectedRowsData.length > 0) {
                let currentRow = gridGetRowIndexByKey(this.ipInspectInspectionGridContainer, e.selectedRowsData[0]);
                this.selectedCriteria = this.ipInspectInspectionGridData[currentRow];
                this.selectedRowIndex = currentRow;
                this.loadInspectionData();
            }    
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
            ipsn: this.inspectionData.ipRec.ipsn,                                          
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
        };
        this.instructionEditAttachSettings = {
            isViewOnly: false,
            moduleType: "IP",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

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
        this.zoom = 1;
        this.loadCriteriaViewableAttachment();
        this.loadInstructionsMemo();
        this.loadResultsMemo();
    }

    loadCriteriaViewableAttachment(){ 
        let params = {
            moduleType: 'IP',                
            rStatus: 'A',                   
            businessUnit: this.userData.businessUnit,           
            atSn: 0,
            atRev: 0,
            attachmentGrp: this.selectedCriteria.attachmentGrpViewable,
        }
        this.ipInspectService.getAttachment(params).then(data =>{
            if(data.attachment){
                this.inspectionImage = data.attachment; 
            }else{
                this.inspectionImage = this.transparentImage;
            } 
        });
    }

    loadInstructionsMemo(){
        this.instructionAttachSettings.attachmentGrp = this.selectedCriteria.attachmentGrp

        let params = {
            moduleType: 'IP',                        
            rStatus: 'A',                           
            mtsn: this.selectedCriteria.instructionsMTSN,                             
            businessUnit: this.userData.businessUnit
        }

        this.ipInspectService.getMemoHistText(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message
                angular.element("#warningModalParent").modal("show")
            } else {
                this.instructionsMemo = data.text;
            }
        });
    }

    loadResultsMemo(){
        this.resultRemarksAttachSettings.attachmentGrp = this.selectedCriteria.resultAttachmentGrp;

        let params = {
            moduleType: 'IP',                        
            rStatus: 'A',                           
            mtsn: this.selectedCriteria.resultMtsn,                             
            businessUnit: this.userData.businessUnit
        }

        this.ipInspectService.getIpMemoText(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message
                angular.element("#warningModalParent").modal("show")
            } else {
                this.resultMemo = data.text;
            }
        });
    }

    openInsertCriteria(){
        this.insertCriteriaObj = [];
        angular.element("#ipInsertCriteria").modal("show")
    }

    insertCriteriaType(common){
        this.insertCriteriaObj = [];
        if(common == true){
            this.insertCriteriaObj.insertCommon = true;
        }else{
            this.insertCriteriaObj.insertBlank = true;
        }
    }

    insertCriteriaDone(){
        if(this.insertCriteriaObj.commonCriteria != null){
            // let params = {
            //     ipsn: this.inspectionData.ipRec.ipsn,                        
            //     ipCrit: this.insertCriteriaObj.commonCriteria,                           
            //     serialNumbers: this.inspectionData.serialList, 
            //     lotQty: this.insertCriteriaObj.commonCriteria.,
            //     requireSerialMeasurements: this.insertCriteriaObj.commonCriteria.measurementReq ,                         
            //     businessUnit: this.userData.businessUnit
            // }
    
            // this.ipInspectService.ipInsertCommonCriteria(params).then(data =>{
            //     if (data.message) {
            //         this.warningMessage = data.message
            //         angular.element("#warningModalParent").modal("show")
            //     } else {
            //         this.resultMemo = data.text;
            //     }
            // });

            this.inspectionData.specificCriteriaDTOList.push(this.insertCriteriaObj.commonCriteria);
        }else if(this.insertCriteriaObj.blankCriteria != null){
            let blankCriteria = {
                critType: 'X',
                critDesc: this.insertCriteriaObj.blankCriteria,
                critCode: this.selectedCriteria.critCode,
                passQty: 0,
                failQty: 0
            }
            this.inspectionData.specificCriteriaDTOList.push(blankCriteria);
        }else if(this.insertCriteriaObj.blankDescription != null){
            //this.selectedCriteria 
        }
    }

    editCriteria(description){
        this.insertCriteriaObj = [];
        if(description == true){
            this.insertCriteriaObj.editBlank = true;
        }else{
            this.insertCriteriaObj.editInstructions = true;
        }
    }

    findFormCommonCrit(){
        angular.element('#commonCriteriaQuery').modal('show');
        openCommonCriteriaFindForm(this, "IP");
    }

    commonCriteriaFindFormGridClickOK(rowData){
        angular.element('#commonCriteriaQuery').modal('hide');
        this.insertCriteriaObj.commonCriteria = rowData;
    }

    deleteCriteria(){
        let params = {
            deleteCriteria: true,
            businessUnit: this.userData.businessUnit,
            ipsn: this.inspectionData.ipRec.ipsn,
            numResultSn: this.selectedCriteria.numResultSn,
            critCode: this.selectedCriteria.critCode,
            critRev: this.selectedCriteria.critRev,
            critSn: this.selectedCriteria.critSN,
            critType: this.selectedCriteria.critType,
        }

        this.ipInspectService.ipDeleteCriteria(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message
                angular.element("#warningModalParent").modal("show")
            } else {
                this.ipInspectInspectionGridData.splice(this.selectedRowIndex,1);
                this.inspectionData.specificCriteriaDTOList.splice(this.selectedRowIndex,1);
            }
        });
    }

    openStandardRemarks(){
        angular.element('#memoTextQuery').modal('show');
        openMemoTextFindForm(this, "appliesToIpCriteria");
    }

    memoTextFindFormGridClickOK(data){
        angular.element("#memoTextQuery").modal("hide");

        if(this.resultMemo){
            this.resultMemo = data + this.resultMemo;
        }
        else{
            this.resultMemo = data;
        }
    }

    createTimeStamp() {
        $log.info('createTimeStamp()');
        let currentTime = moment().format("MMM DD, YYYY") + " at " + moment().format("h:mm:ss A");

        let userData = super.getUser().getUserData();
        var timeStamp = userData.firstName + ' ' + userData.lastName + ' ' + currentTime;
        var input = document.getElementById("resultRemarks");

        if (input == undefined) { return; }
        var scrollPos = input.scrollTop;
        var pos = 0; // holds current cursor position
        var browser = ((input.selectionStart || input.selectionStart == "0") ?
            "ff" : (document.selection ? "ie" : false));
        if (browser == "ie") { // pre IE9
            input.focus();
            var range = document.selection.createRange();
            range.moveStart("character", -input.value.length);
            pos = range.text.length;
        }
        else { pos = input.selectionStart };

        // if the text in this.resultRemarks does not have a line break 
        // at the end, put one there.
        let remarks = this.resultMemo;
        if (remarks && remarks.indexOf('\n') < remarks.length - 1) {
            remarks = remarks + '\n';
            if (pos != 0) {
                pos++; // add 1 to the cursor position for the line break
            }
        }
        var front = remarks ? remarks.substring(0, pos) : '';  // text before the cursor (plus \n)
        var back = remarks ? remarks.substring(pos, remarks.length) : '';  // text after the cursor
        input.value = front + timeStamp + "\n" + back; // new text with time stamp

        pos = pos + timeStamp.length;
        if (browser == "ie") { // pre IE9
            input.focus();
            var range = document.selection.createRange();
            range.moveStart("character", -input.value.length);
            range.moveStart("character", pos);
            range.moveEnd("character", 0);
            range.select();
        }
        else {
            // put cursor at next position after time stamp
            input.selectionStart = pos + 1;
            input.selectionEnd = pos + 1;
            input.focus();
        }
        input.scrollTop = scrollPos;
        $log.info(angular.element(input).val());
        this.resultMemo = input.value || ''
    }

}

export default IpInspectInspectController;
    