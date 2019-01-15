// LINT_TAG DDCEF5165AF8C3EBA721CAF7AB9BF18E5ED19ABCBBF65F673A892BAFF852A0FB
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';

class DmHeaderPageController extends CodeMaintenanceController {
    constructor(dmheaderpageservice, dataService, $state, dmheaderpagedomain, $stateParams, $q, $scope) {
        super('dmHeaderPage', dataService, dmheaderpagedomain, $state, $stateParams, $q, $scope);
        this.domain = dmheaderpagedomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.dmHeaderPageService = dmheaderpageservice;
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
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('tip:logout', (event) => {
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
            dmProcessReportPk:this.domain.queryData.dmProcessReportPk,
            rptHeader: this.domain.queryData.rptHeader,
            rptOrder: this.domain.queryData.rptOrder,
            dfltLinesHeader: this.domain.queryData.dfltLinesHeader,
            dfltLinesBody: this.domain.queryData.dfltLinesBody,
            dfltLinesFooter: this.domain.queryData.dfltLinesFooter,
            showReportTitle: this.domain.queryData.showReportTitle,
            reportTitle:this.domain.queryData.reportTitle,
            showAuthor:this.domain.queryData.showAuthor,
            showOwner:this.domain.queryData.showOwner,
            showTitle:this.domain.queryData.showTitle,
            showProject:this.domain.queryData.showProject,
            showType:this.domain.queryData.showType,
            showCategory:this.domain.queryData.showCategory,
            showDepartment:this.domain.queryData.showDepartment,
            showRevision:this.domain.queryData.showRevision,
            showDateReleased:this.domain.queryData.showDateReleased,
            addPageHeader:this.domain.queryData.addPageHeader,
            addPageFooter:this.domain.queryData.addPageFooter,
            showApprovals:this.domain.queryData.showApprovals,
            businessUnit:this.userData.businessUnit,
            reportApprovalType:this.domain.queryData.reportApprovalType,
            pageHeaderMtsn:this.domain.queryData.pageHeaderMtsn,
            pageFooterMtsn:this.domain.queryData.pageFooterMtsn,
            showChkoutinDetails:this.domain.queryData.showChkoutinDetails,
            showDmRevision:this.domain.queryData.showDmRevision
        }

        this.dataService.saveUpdateDmHeaderPage( params )
            .then( data => {
                $log.info( 'saveUpdateDmHeaderPage: ', data );
                if ( data.data.message ) {
                    if ( data.data.message == "DUPLICATE_AM_HEADER_PAGE" ) {
                        this.segmentScope.$emit("SET_WARNING_MESS",this.vari[0].DUPLICATE_DISPOSITION_CODE);
                        this.segmentScope.$emit("SET_WARNING_MESS",this.vari[0].DUPLICATE_DISPOSITION_CODE);
                        angular.element('#warningMess').modal('show');
                    }else{
                        this.segmentScope.$emit("SET_WARNING_MESS",data.data.message);
                        angular.element('#warningMess').modal('show');
                    }
                } else {
                    this.domain.currentSelectedRecord = data.data.dispositionRecord;
                    if ( this.domain.newRecord == true ) {
                        this.domain.originalGridData.push( data.data.dispositionRecord );
                        this.domain.currentRecordIndex = ( this.domain.originalGridData.length - 1 );
                    } else {
                        this.domain.originalGridData[this.domain.currentRecordIndex] = data.data.dispositionRecord;
                    }
                    this.domain.saveCancel();
                    this.segmentScope.$broadcast('RECORD_CHANGED');
                }
            } );
        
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
            dmProcessReportPk: this.domain.queryData.dmProcessReportPk
        }
        //params.dispositionRecord.RStatus = "I";

        this.dataService.deleteDmHeaderPage( params )
            .then( data => {
                $log.info( 'deleteDmHeaderPage: ', data );
                if ( data.data.message ) {
                    this.segmentScope.$emit("SET_WARNING_MESS",data.data.message);
                    angular.element('#warningMess').modal('show');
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
            dispositionRecord: this.domain.currentSelectedRecord,
            businessUnit: this.userData.businessUnit
        }
        params.dispositionRecord.RStatus = "A";

        this.dataService.saveUpdateDmHeaderPage( params )
            .then( data => {
                $log.info( 'saveUpdateDmHeaderPage: ', data );
                if ( data.data.message ) {
                    this.segmentScope.$emit("SET_WARNING_MESS",data.data.message);
                    angular.element('#warningMess').modal('show');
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
        this.$state.go('app.dmheaderpage.dmheaderpagelist');
    }

    navToQueryTab(){
        this.$state.go('app.dmheaderpage.dmheaderpagequery');
    }

    navToFormViewTab(){
        this.$state.go('app.dmheaderpage.dmheaderpageformview');
    }


}

export default DmHeaderPageController;
