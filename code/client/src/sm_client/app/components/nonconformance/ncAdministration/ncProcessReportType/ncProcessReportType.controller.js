// LINT_TAG E437A7BC680AEF762D5D9A806C891EEDF2DDD1A854CC1E38A3949BA02FACDC05
'use strict';
import ComponentController from '../../../components.controller';

class NcProcessReportTypeController extends ComponentController {
    constructor(name, dataService, ncprocessreporttypedomain, ncprocessreporttypeservice, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = ncprocessreporttypedomain;
        this.ncprocessreporttypeservice = ncprocessreporttypeservice;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.segmentScope = $scope;

        if ($stateParams && $stateParams.accessType && $stateParams.accessType == "E") {
            this.domain.viewOnly = false;
        } else {
            this.domain.viewOnly = true;
        }

        this.vari = this.dataService.returnLanguage();
        this.timeout = $timeout;
        var self = this;
        $scope.$on('tip:logout', () => {
            $log.info("ncProcessReportTypeList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    triggerSave(){
        this.segmentScope.$broadcast('SAVE_DATA');
    }

    saveData(record, headerMemo, headerEdited, introductionMemo, introductionEdited, closingMemo, closingEdited, footerMemo, footerEdited){

        let params = {
            isNew: this.domain.newRecord,
            delete: false,
            processRecord: record,
            headerMemo: headerMemo,
            headerEdited: headerEdited,
            introductionMemo: introductionMemo,
            introductionEdited: introductionEdited,
            closingMemo: closingMemo,
            closingEdited: closingEdited,
            footerMemo: footerMemo,
            footerEdited: footerEdited,
            businessUnit: this.userData.businessUnit,
        }

        this.dataService.saveUpdateNcProcessReportType( params )
            .then( data => {
                $log.info( 'saveUpdateNcProcessReportType: ', data );
                if ( data.data.message ) {
                    if ( data.data.message == "DUPLICATE_NC_PROCESS_REPORT_TYPE" ) {
                        this.segmentScope.$emit("SET_WARNING_MESS",this.vari[0].DUPLICATE_NC_PROCESS_REPORT_TYPE);
                        angular.element('#warningMess').modal('show');
                    }else{
                        this.segmentScope.$emit("SET_WARNING_MESS",data.data.message);
                        angular.element('#warningMess').modal('show');
                    }
                } else {
                    this.domain.currentSelectedRecord = data.data.processRecord;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.data.processRecord );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex] = data.data.processRecord;
                    }
                    this.domain.saveCancel();
                    this.segmentScope.$broadcast('RECORD_CHANGED');
                }
            } );
        
    }

    triggerDelete(){
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        angular.element('#ncTypeWarningDelete').modal('show');
    }

    deleteSegment(){

        let params = {
            isNew: false,
            delete: true,
            processRecord: this.domain.currentSelectedRecord,
            headerMemo: "",
            headerEdited: false,
            introductionMemo: "",
            introductionEdited: false,
            closingMemo: "",
            closingEdited: false,
            footerMemo: "",
            footerEdited: false,
            businessUnit: this.userData.businessUnit,
        }

        this.dataService.saveUpdateNcProcessReportType( params )
            .then( data => {
                $log.info( 'saveUpdateNcProcessReportType: ', data );
                if ( data.data.message ) {
                    if(data.data.message == "NC_REPORT_USED_IN_TYPE"){
                        var message = this.vari[0].NC_REPORT_USED_IN_TYPE;
                        message = message.replace("%1%", data.data.typeList);
                        this.segmentScope.$emit("SET_WARNING_MESS",message);
                        angular.element('#warningMess').modal('show');
                    }else{
                        this.segmentScope.$emit("SET_WARNING_MESS",data.data.message);
                        angular.element('#warningMess').modal('show');
                    }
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
                        this.segmentScope.$broadcast('RECORD_CHANGED');
                    }else{
                        this.domain.currentSelectedRecord = null;
                        this.domain.saveCancel();
                    }
                }
            } );
    }

    cancelData(){
        if(this.domain.newRecord){
            if(this.domain.currentSelectedRecord){
                this.domain.saveCancel();
                this.segmentScope.$broadcast('RECORD_CHANGED');
            }else{
                this.domain.saveCancel();
            }
        }else{
            this.domain.saveCancel();
            this.segmentScope.$broadcast('RECORD_CHANGED');
        }
        
    }

    createNewSegment(){
        this.domain.createRecord();
        this.navToGeneralTab();
        this.segmentScope.$broadcast('CREATE_DATA');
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
        this.$state.go('app.ncprocessreporttype.ncprocessreporttypelist');
    }

    navToGeneralTab(){
        this.$state.go('app.ncprocessreporttype.ncprocessreporttypegeneral');
    }

    navToBodyTab(){
        this.$state.go('app.ncprocessreporttype.ncprocessreporttypebody');
    }

    navToIntroductionTab(){
        this.$state.go('app.ncprocessreporttype.ncprocessreporttypeinstruction');
    }

}
export default NcProcessReportTypeController;