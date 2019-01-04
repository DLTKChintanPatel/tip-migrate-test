// LINT_TAG AC60FE6A5B559D834C5841B6035FA4DDCAD969BD8C3027311840A87486005EFA
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class AssetRepairController extends CodeMaintenanceController {
    constructor(assetrepairservice, dataService, $state, assetrepairdomain, $stateParams, $q, $scope) {
        super('assetsStatus', dataService, assetrepairdomain, $state, $stateParams, $q, $scope);
        this.domain = assetrepairdomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.assetRepairService = assetrepairservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        if($stateParams && $stateParams.accessType && $stateParams.accessType == "E"){
            this.domain.viewOnly = false;
        }else{
            this.domain.viewOnly = true;
        }
        
        let self = this;
        $scope.$on('UPDATE_LANG', function ( ) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', ( ) => {
            $log.info("OperationCodeController tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

    }

    triggerSave(){
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    saveData(record){
        let params = {
            //isNew: this.domain.newRecord,
            isNew: false,
            businessUnit: this.userData.businessUnit,
            toolNum: this.record.toolNum,
            repairStartDate: this.record.repairStartDate,
            repairHrs: this.record.repairHrs,
            repairEndDate: this.record.repairEndDate,
            repairCost:this.record.repairCost,
            repairCode:this.record.repairCode,
            loginid:this.record.loginid,
            repairMtsn:this.record.repairMtsn,
            ncsn:this.record.ncsn,
            repairedBy:this.record.repairedBy,
            repairSn:this.record.repairSn,
            businessUnit :this.record.businessUnit,
            workOrder: this.record.workOrder,
            attachmentGrp:this.record.attachmentGrp,
            gtype:this.record.gtype,
            replaceByToolNum: this.record.replaceByToolNum,
            purchaseOrder:this.record.purchaseOrder,
            ncRequired:this.record.ncRequired,
            replaceAction:this.record.replaceAction,

        }
        
            this.saveUpdateAssetRepair(params)
            .then(data => {
                $log.info('saveUpdateAssetRepair: ', data);
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessassetRepairFormView').modal('show');
                } else {
                    if (this.domain.newRecord == true) {
                        this.domain.originalGridData.push(data.classificationRecord);
                        this.domain.currentRecordIndex = (this.domain.originalGridData.length - 1);
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex].toolClass   = data.toolClass;
                        this.domain.originalGridData[this.domain.currentRecordIndex].toolClassDesc   = data.toolClassDesc;
                    }
                    this.domain.currentSelectedRecord.toolClass = data.toolClass;
                    this.domain.currentSelectedRecord.toolClassDesc = data.toolClassDesc;
                     //this.domain.viewOnly = true;
                    this.domain.saveCancel();
                    this.segmentScope.$broadcast('RECORD_CHANGED');
                }

            });

                 
    }

    cancelData(){
        if(this.domain.newRecord){
            if(this.domain.currentSelectedRecord){
                this.domain.saveCancel();
                this.segmentScope.$broadcast('CANCEL_DATA');
            }else{
                this.domain.saveCancel();
                this.navToQueryTab();
            }
        }else{
            this.domain.saveCancel();
            this.segmentScope.$broadcast('CANCEL_DATA');
        }
        
    }

    createNewSegment(){
        this.domain.createRecord();
        this.navToFormViewTab();
        this.segmentScope.$broadcast('CREATE_DATA');
    }

    triggerDelete(){
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#cmWarningDelete').modal('show');
    }

    deleteSegment(){

        let params = {
            isNew: false,
            businessUnit: this.userData.businessUnit,
            toolClass : this.domain.currentSelectedRecord.toolClass,
            toolClassDesc : this.domain.currentSelectedRecord.toolClassDesc,
            status : "I",
        }
      //  params.classificationRecord.RStatus = "I";

        this.deleteAssetRepair( params )
            .then( data => {
                $log.info( 'deleteAssetRepair: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessassetRepairFormView').modal('show');
                } else {
                    this.domain.originalGridData.splice(this.domain.currentRecordIndex,1);
                    if(this.domain.originalGridData.length > 0){
                        if(this.domain.currentRecordIndex == 0){
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        }else{
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        }
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('DELETE_DATA');
                    }else{
                        this.domain.currentSelectedRecord = null;
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    reactivateSegment(){

        let params = {
            isNew: false,
            toolClass : this.domain.currentSelectedRecord.toolClass,
            toolClassDesc : this.domain.currentSelectedRecord.toolClassDesc,
            businessUnit: this.userData.businessUnit,
            status : "A",
        }

        this.deleteAssetRepair( params )
            .then( data => {
                $log.info( 'deleteAssetRepair: ', data );
                if ( 1 === 0 ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessassetRepairFormView').modal('show');
                } else {
                    this.domain.originalGridData.splice(this.domain.currentRecordIndex,1);
                    if(this.domain.originalGridData.length > 0){
                        if(this.domain.currentRecordIndex == 0){
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        }else{
                            this.domain.currentRecordIndex--;
                            this.domain.currentSelectedRecord = this.domain.originalGridData[this.domain.currentRecordIndex];
                        }
                        this.domain.saveCancel();
                        this.segmentScope.$broadcast('DELETE_DATA');
                    }else{
                        this.domain.currentSelectedRecord = null;
                        this.domain.saveCancel();
                        this.navToQueryTab();
                    }
                }
            } );
    }

    prevRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1 && this.domain.currentRecordIndex < this.domain.originalGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.originalGridData && this.domain.originalGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.originalGridData.length - 1;
            this.setRecord(this.domain.originalGridData[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }

    navToListTab(){
        this.$state.go('app.assetrepair.assetrepairlist');
    }

    navToQueryTab(){
        this.$state.go('app.assetrepair.assetrepairquery');
    }

    navToFormViewTab(){
        this.$state.go('app.assetrepair.assetrepairformview');
    }

    convertCheckbox(value) {
        if (value == true) {
            return 'T';
        } else if (value == false) {
            return 'F';
        } else {
            return null;
        }
    }

    saveUpdateAssetRepair(params) {
        return this.dataService.saveUpdateAssetRepair(params).then(result => result.data);
    }

    deleteAssetRepair(params) {
        return this.dataService.deleteAssetRepair(params).then(result => result.data);
    }
}

export default AssetRepairController;
