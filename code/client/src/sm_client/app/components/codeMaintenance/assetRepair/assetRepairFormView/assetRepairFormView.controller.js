// LINT_TAG 814C2EC9DD66224DCFC49B2DE18314B9A8202B6613F35EB0B4D93570DAB756DD
'use strict';
import AssetRepairController from '../assetRepair.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import {openWorkOrderFindForm} from '../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openCaCategoryFindForm} from '../../../common/caCategoryFindForm/caCategoryFindForm.controller';
import { openPoNumberFindForm } from '../../../common/poNumberFindForm/poNumberFindForm.controller';
import { openAssetNumberFindForm } from '../../../common/assetNumberFindForm/assetNumberFindForm.controller';

class assetRepairFormViewController extends AssetRepairController {
    constructor(assetRepairFormViewService, dataService, $state, assetrepairdomain, $stateParams, $q, $scope, $location, $timeout, assetrepairservice) {
        super(assetRepairFormViewService, dataService, $state, assetrepairdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetRepairFormViewService = assetRepairFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetRepairService = assetrepairservice;
        this.domain = assetrepairdomain;
        this.warningMessOkClickAction = null;
        this.DisToolNum=false;
        this.GenerateNc=true;
        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.domain.saveDataDisable=false;
            this.domain.viewOnly=false;
            this.domain.newRecord=true;
            this.DisToolNum=true;
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.updateDateFormatsToJSFormat(this);
        }

        $( "#commentsText" ).prop('contenteditable', !this.domain.viewOnly );

        if(this.domain.recordEdited){
            this.record = {
                businessUnit: this.userData.businessUnit
             }
        }

        this.commentAttachmentSetting = {
            "isViewOnly":          false,
            "moduleType":          "GT",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.setupAttachBars( this.commentAttachmentSetting );

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.updateDateFormatsToJSFormat(self);
            self.commentAttachmentSetting.attachmentGrp = self.record.attachmentGrp;
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if(self.record.toolNum && self.record.toolNum != ""){
                self.saveData(self.record);
            }else{
                self.warningMessage = self.vari[0].ENTER_CLASSIFICATION;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => { $('#toolClass').focus(); }, 500);
                }
                angular.element('#warningMessassetRepairFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.updateDateFormatsToJSFormat(self);
            self.commentAttachmentSetting.attachmentGrp = self.record.attachmentGrp;
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                businessUnit: self.userData.businessUnit
            }
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
            self.updateDateFormatsToJSFormat(self);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessassetRepairFormView').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }
    loginIdFindFormGridClickOK(rowData){
        angular.element('#loginIdQuery').modal('hide');
       this.record.loginid=rowData[0].loginId;
       this.recordEdited();
        
    }
    openWorkOrderFindForm(){
        angular.element('#WorkOrderFind').modal('show');
        openWorkOrderFindForm(this);
    }
    selectWorkOrderFind(rowData){
        angular.element('#WorkOrderFind').modal('hide');
        this.record.workOrder = rowData.workOrder;
        this.recordEdited();
    }
    openCaCategoryFindForm(){
        angular.element('#caCategoryQuery').modal('show');
        openCaCategoryFindForm(this);
    }
    caCategoryFindFormGridClickOK(rowData){
        angular.element('#caCategoryQuery').modal('hide');
        this.record.categoryCode=rowData.caCategory;
        this.recordEdited();
    }
    openPoNumberFindForm(){
        angular.element('#poNumberQuery').modal('show');
        openPoNumberFindForm(this);
    }

    poNumberFindFormGridClickOK(rows){
        angular.element('#poNumberQuery').modal('hide');
        this.record.poNumber = rows[0].poNumber;
        this.recordEdited();
    }

    openToolNumberFindForm(){
        angular.element('#assetNumberQuery').modal('show');
        openAssetNumberFindForm(this);
    }

    assetNumberFindFormGridClickOK(rows, multi){
        angular.element('#assetNumberQuery').modal('hide');
        this.record.toolNum = rows[0].toolNum;
        this.recordEdited();
    }

    commentAttachmentSaveEvent(attachment){
        this.recordEdited();
        this.record.attachmentGrp = attachment;
    }
    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if(action) {
            action();
        }
    }

    recordEdited(){
         this.domain.saveDataDisable = false;
         this.domain.recordEdited = true;
    }

    updateDateFormatsToJSFormat(selfRef) {
        selfRef.record.repairStartDate = selfRef.frmtDateToDate(selfRef.record.repairStartDate);
        selfRef.record.repairEndDate = selfRef.frmtDateToDate(selfRef.record.repairEndDate);
    }
}

export default assetRepairFormViewController;

