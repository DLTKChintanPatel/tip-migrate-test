'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../../common/reassigneeFindForm/reassigneeFindForm.controller';

class NcApprovalsController extends NonconformanceController {
    constructor(ncApprovalsService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ncApprovals', dataService, nonconformancedomain, $state, $stateParams, $q, $scope, $timeout, $location);
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.ncApprovalsService = ncApprovalsService;
        this.ncApprovalsGridContainer = 'ncApprovalsGridContainer';
        this.ncIdentificationData = this.domain.getNcData();
        // this.ncPwadmin = this.domain.getNcPwadmin();
        this.ncRecord = this.ncIdentificationData.ncRecord;
        this.ncIdentificationData.descriptionText= "";
        this.viewOnly = true;
        this.ncType = this.ncIdentificationData.ncTypeObject? this.ncIdentificationData.ncTypeObject:this.domain.getNcType();
        this.parentScope = $scope.$parent.$parent.vm;
        this.internalUser = (this.userData.restrictSupplier == null? true:false);
        this.ncApprovalsgridCanEdit = false;
        this.internalUser = (this.userData.restrictSupplier == null? true:false);
        if (this.vari){
            this.ncApprovalsGridConfig = this.getApprovalsGridConfig(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY',function(event,arg){
                self.vari = self.dataService.returnLanguage();
                self.ncApprovalsGridConfig = self.getApprovalsGridConfig(self.vari);
            });
        }    
        this.commentsAttachSettings = {
            isViewOnly: true,
            moduleType: "NC",
            canInsertAttachment: false,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };
        
        this.updatecommentsAttachSettings = {
            isViewOnly: false,
            moduleType: "NC",
            canInsertAttachment: true,
            maxAttachmentSize: 0,
            allowProprietary: false,
            canShowProprietary: false,
            businessUnit: "",
            attachmentGrp: 0,
            viewingDoc: false
        };

    this.setupAttachBars(this.commentsAttachSettings);
    this.setupAttachBars(this.updatecommentsAttachSettings);

    this.activate();
    
    }

    activate() {
        super.activate();
        this.userData = this.dataService.getUser().getUserData();
        this.ncApprovalsData = this.domain.getNcData(); 
        if(this.ncApprovalsData.ncRecord){
            this.loadNCApprovalsGrid();
            this.commentsAttachSettings.attachmentGrp = this.ncRecord.attachGrpAppr;    
        }
        this.addApprovalGrp = false;
        if(this.ncRecord){
            this.allowAccess();
            this.loadCommentMemoText();
        }
    }

    allowAccess(){
        if(this.userData.menuAccessMap.NCtsApprovals349){
            if(this.userData.menuAccessMap.NCtsApprovals349.accessType == 'E'){
                this.viewOnly = false;
            }
        }
        if((this.ncRecord.ncStatus != "WA") || (this.ncIdentificationData.recordAlreadyLocked)){
            this.viewOnly = true;
        }
     
    }

    getApprovalsGridConfig(vari){
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.ncApprovalsService.getApprovalsGridColumns(vari[0]);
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
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);      
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            this.selectedRowData = e.data;
        }
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);
            var dataGrid = getGridInstance(this.ncApprovalsGridContainer);
            if(dataGrid){
                var keys = dataGrid.getSelectedRowKeys();
                if(keys.length == 0){
                    e.component.selectRowsByIndexes(0);
                    this.ncRowData = e.component.getSelectedRowsData(0)[0];
                    this.selectedRowData = this.ncRowData;
                }
            }
            // if(this.ncPwadmin.alwApprGroupAdd === "T"){
            //     this.initDragging(e.element, this); 
            // }

            if(this.ncApprovalsGridData){
                if(this.ncApprovalsGridData.length > 0 && this.ncRecord.ncStatus == "WA"){
                    this.process(); 
                }      
            }
             
        }
        gridConfig['forceIsoDateParsing'] = false;
        gridConfig['onRowPrepared'] = (e) => {
            $log.info('rowPrepared', e);
            if (e.rowType != 'data')
                return;
            e.rowElement.addClass('myRow').data('keyValue', e.key);
        }
        gridConfig['hoverStateEnabled'] = true; 
        //gridConfig['stateStoring'] = initGridStateStoring(this, this.caListGridContainer, this.caListConfigGenericName);                                                    
       // gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.caListGridContainer, this.caListConfigGenericName, this.gridConfigList, this.vari[0], this.qyeryButton);
        return gridConfig;   
    }
    
    loadNCApprovalsGrid() {
        let param = {
        "ncsn": this.ncApprovalsData.ncRecord.ncsn,
        "businessUnit": this.userData.businessUnit,
    }
        this.ncApprovalsGridData = this.ncApprovalsService.getNCApprovalsData(param)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });                    
                }else{
                    this.ncApprovalsGridData = data.approvalsResponseDTO;
                }
            });
    }

    loadCommentMemoText(){
        let descriptionMemoReqDto = {
            moduleType: "NC",
            rStatus: "A",
            mtsn: this.ncRecord.approvalMtsn,
            businessUnit: this.userData.businessUnit
        };
        this.ncApprovalsService.getMemoText(descriptionMemoReqDto)
        .then(data => {
            this.ncIdentificationData.descriptionText = data.text;
        });
    }

    addMemoText(){
        this.updatecommentsAttachSettings.attachmentGrp = this.ncRecord.attachGrpAppr;
        angular.element('#approvalCommentsModel').modal('show'); 
    }

    saveComments(){
        let coRecordParams = angular.copy(this.ncRecord);
        coRecordParams.ncDateCreat = coRecordParams.ncDateCreat ? this.dateToFrmtDate(coRecordParams.ncDateCreat) : null;
        coRecordParams.ncDateReq = coRecordParams.ncDateReq ? this.dateToFrmtDate(coRecordParams.ncDateReq) : null;
        let descriptionMemoReqDto = {
            ncsn: this.ncRecord.ncsn,
            approvalDescription: this.ncIdentificationData.descriptionText,
            approvalMtsn: this.ncRecord.approvalMtsn,
            businessUnit: this.userData.businessUnit,
            ncRecord: coRecordParams
        };
        this.ncApprovalsService.updateApprovalComment(descriptionMemoReqDto)
        .then(data => {
            this.ncRecord = data.ncRecord;
            this.domain.ncData.ncRecord = this.ncRecord;
            angular.element('#approvalCommentsModel').modal('hide');
        });
        
    }

    saveCommentAttachments(attachmentGrp) {
        this.commentsAttachSettings.attachmentGrp = attachmentGrp;
        this.ncRecord.attachGrpAppr = attachmentGrp;
    }

    apprModelClear(){
        this.ApprUserName = null;
        this.ApprPassword = null;
    }

    process(){
        let approvedList = [];
        for(let i=0; i<this.ncApprovalsGridData.length; i++){
            approvedList.push(this.ncApprovalsGridData[i].datetimeAppr);
        }
        let count = 0;
        for(let j=0; j<approvedList.length; j++){
            if(approvedList[j] == null){
                count = count + 1;
            }
        }
        if(count == 0){
            this.processToNextStatus();
        }
    }
    
    processToNextStatus(){
        let params = {
            ncsn: this.ncRecord.ncsn,
            businessUnit: this.userData.businessUnit,
            loginId: this.userData.loginId
        }
        this.ncCaCoService.processToNextNcStatus(params)
            .then(data =>{
                if(data.message){
                    this.warningMessage = this.vari[0].COULD_NOT_MOVE_TO_NEXT_NC_STATUS;
                    angular.element('#warningMess').modal('show');
                }
                else{
                    let reqParams = {
                            ncnumber:data.ncRecord.ncnumber,
                            loginId:this.userData.loginId,
                            businessUnit:this.userData.businessUnit,
                            ncsn: data.ncRecord.ncsn,
                            siteCode: data.ncRecord.siteCode,
                            supplierNumber: data.ncRecord.ncSupplier,
                            securityGroups: this.userData.securityGroups
                        }
                        this.ncCaCoService.getNcRecord(reqParams).
                            then(ncData => {
                                if(ncData.message){

                                }else{
                                    this.domain.setNcData(ncData);
                                    this.ncRecord = ncData.ncRecord;
                                    super.setHeaderInfo(this.ncRecord, this.parentScope);
                                    // this.eraseRedBorders();
                                    // Based on NC status change the state
                                    this.changeState();
                                }
                            })
                }
            });
    }

    changeState(){
        if(this.ncRecord.ncStatus == 'WPD'){
            this.$state.go('app.nonconformance.ncdiscrepancy');
        }
        else if(this.ncRecord.ncStatus == 'WD'){
            // this.$state.go('app.nonconformance.nccausecorrectiveaction');
        }
        else if(this.ncRecord.ncStatus == 'WA'){
            // this.$state.go('app.nonconformance.nccausecorrectiveaction');
        }
        else if(this.ncRecord.ncStatus == 'WCL'){
            // this.$state.go('app.nonconformance.nccausecorrectiveaction');
        }
    }

}
export default NcApprovalsController;
