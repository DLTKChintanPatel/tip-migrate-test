// LINT_TAG 6C613F48EB21AE43944424F13D4302603C86B9263933A05208E7BBD99900B940
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../components.controller';
import GridController from '../../../grid/grid.controller';

class DMTypeController extends ComponentController {
    constructor ( name, dataService, dmtypedomain, dmtypeservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = dmtypedomain;
        this.dmtypeservice = dmtypeservice;
        this.dataService = dataService;
        this.ncscope = $scope;
        this.Scope = $scope.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.useHistory = false;
        
        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        $scope.$on( 'tip:logout', () => {
            $log.info( "ncCauseCorrective tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );
        
        this.getNcProcessReportTypeList();
    }

    // save data
    saveData(){
        let dmTypeReq = {}
        this.setCommentTextInReqObj(dmTypeReq)
        // this.ncscope.$broadcast('SAVE_DATA');
        
        if( !this.domain.dmType.dmTypePk){
            if(!this.domain.dmType.typeCode || this.domain.dmType.typeCode.length < 2){
                this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_NC_TYPE;
                angular.element("#parentWarningMess").modal("show")
                this.preventWarningMessageClickOk = function(){ 
                    setTimeout( function () {
                        $("#dmTypeFld").focus();
                }, 300 );}
                return;
            }
            else if(!this.validateDispositionForce()){
                return;
            }
            dmTypeReq = this.domain.dmType
            dmTypeReq.dmTypePk = this.domain.dmType.dmTypePk? this.domain.dmType.dmTypePk : 0;
        }
        else{
            if(!this.validateDispositionForce()){
                return;
            }
            dmTypeReq.dmTypePk = this.domain.dmType.dmTypePk? this.domain.dmType.dmTypePk : 0;
            dmTypeReq.typeCode = this.domain.dmType.typeCode;
            dmTypeReq.typeRev = this.domain.dmType.typeRev;
            dmTypeReq.businessUnit = this.domain.dmType.businessUnit;
            for(var prop in this.domain.dmType){
                if(this.domain.dmType[prop] != this.domain.originalDMType[prop] ){
                    dmTypeReq[prop] = this.domain.dmType[prop];
                }
            }
        }

        let params = {
            dmType :        dmTypeReq,
            newDMType:      dmTypeReq.dmTypePk? false: true,
            historyRecord:  (dmTypeReq.dmTypePk == 0 && dmTypeReq.typeRev > 0)? true:false,
            useHistory:     this.useHistory
        }
        this.dataService.saveOrUpdateDMType(params).then(data =>{
            if(data.data.message == "NC_TYPE_EXIST"){
                this.warningMessage = this.vari[0].NC_TYPE_EXIST;
                angular.element("#parentWarningMess").modal("show")
                this.preventWarningMessageClickOk = null
            }
            else if(data.data.message == "NC_TYPE_HIST_EXIST"){
                this.warningYesNoMessage = this.vari[0].NC_TYPE_HIST_EXIST;
                angular.element("#warningMessYesNo").modal("show")
                this.typeHist = data.data.dmTypeHist;
                this.domain.dmType.typeRev = this.typeHist.typeRev;
                this.clickWarningYes = this.setHistoryToData;
                this.clickWarningNo = this.saveData;
            }
            else if(data.data.message){
                this.warningMessage = data.data.message;
                angular.element("#parentWarningMess").modal("show")
                this.preventWarningMessageClickOk = null
            }
            else{
                if(data.data.dmType){
                    this.useHistory = false
                    this.domain.dmType = data.data.dmType;
                    this.domain.dmType.isCommentRevised = "F";
                    this.domain.dmType.isAttachmentModified = "F";
                    this.domain.dmType.commentText ="";
                    this.domain.originalDMType = angular.copy(this.domain.dmType);
                    if ( !params.newDMType ) {
                        this.domain.dmTypeListGridData[this.domain.currentRecordIndex] = data.data.dmType;
                    } else {
                        this.domain.dmTypeListGridData.push( data.data.dmType );
                        this.domain.currentRecordIndex = this.domain.dmTypeListGridData.length - 1;
                    }
                    this.domain.createNewDisable = false;
                    this.domain.deleteDisable = false;
                    this.domain.saveDataDisable = true;
                }
            }
        })
    }
    
    cancelData(){
        this.domain.resetDMType();
        this.ncscope.$broadcast('CANCEL_DATA');
    }

    createNewDMType(){
        this.domain.setDefaults(this.userData);
        this.dataModified();
        this.$state.go( 'app.dmtype.dmtypeactivation.general', { "focus": "dmTypeFld" }, { "reload": 'app.dmtype.dmtypeactivation.general' });
    }

    deleteRecord(){
        if(this.domain.dmType && this.domain.dmType.dmTypePk > 0){
            this.warningYesNoMessage = this.vari[0].DELETE_RECORD
            angular.element( "#warningMessYesNo" ).modal( "show" );
            this.clickWarningYes = this.deleteDMType
            this.clickWarningNo = null
        }
    }

    deleteDMType(){
        // this.ncscope.$broadcast('DELETE_NC_TYPE');
        let params ={
            businessUnit:   this.domain.dmType.businessUnit,
            typeCode:       this.domain.dmType.typeCode,
        }
        this.dataService.deleteDMType(params).then(data =>{
            if(data.data.message){
                if(data.data.message == "NC_TYPE_NOT_FOUND"){
                    this.warningMessage = this.vari[0][data.data.message]
                }
                else if(data.data.message.includes("NC_TYPE:")){
                    this.warningMessage = this.vari[0].NC_TYPE_IS_CHILD_DOC_TYPE
                    this.warningMessage = this.warningMessage.replace( "%1%", data.data.message );
                    this.warningMessage = this.warningMessage.replace( "NC_TYPE:", "" );
                }
                else{
                    this.warningMessage = data.data.message;
                }
                angular.element("#parentWarningMess").modal("show");
                this.preventWarningMessageClickOk = null
            }
            else{
                if ( this.domain.dmTypeListGridData && this.domain.dmTypeListGridData.length > 0 ) {
                    let rowIndex = this.domain.dmTypeListGridData.indexOf( this.domain.dmType );
                    if ( rowIndex > -1 ) {
                        this.domain.dmTypeListGridData.splice( rowIndex, 1 );
                    }
                    this.domain.dmType = null;
                    this.$state.go( 'app.dmtype.dmtypelist', {}, { "reload": 'app.dmtype.dmtypelist' });
                }
            }
        })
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
        this.domain.dmType = record;
        this.domain.dmTypeOriginal = angular.copy(this.domain.dmType);
        this.domain.originalDMType = angular.copy(this.domain.dmType);
        this.ncscope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.originalGridData && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.originalGridData.length - 1 ) ) ? true : false;
    }

    dataModified() {
        this.domain.saveDataDisable = false;
    }

    getNcProcessReportTypeList(){
        if(this.domain.dmType && this.domain.dmType.typeCode){
            let params = {
                businessUnit: this.domain.dmType.businessUnit
            }
            this.dataService.getNcProcessReportTypeRecordsList(params).then(data =>{
                if(data.data.message){
                    this.warningMessage = data.data.message;
                    angular.element( "#parentWarningMess" ).modal( "show" );
                    this.preventWarningMessageClickOk = null
                }
                else{
                    this.domain.processReportList = data.data.processReportList ? data.data.processReportList :  [];
                }
            });
        }
    }

    setHistoryToData(){
        this.useHistory = true;
        this.saveData();
    }

    isDMTypeModuleViewOnly(){
        if(this.domain.dmType.dmTypePk != 0 && this.domain.saveDataDisable == true){
            if(this.domain.accessType != "E" || this.domain.dmType.businessUnit != this.userData.businessUnit){
                this.domain.screenIsViewOnly = true;
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
                this.domain.saveDataDisable = true;
                return true;
            }
            else{
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
                this.domain.saveDataDisable = true;
                this.domain.screenIsViewOnly = false;
                return false;
            }
        }
        else{
            this.domain.screenIsViewOnly = false;
            return false;
        }
    }

    removeHeadAndBodyTagsFromHTML ( memoText ) {
        if(memoText){
            let htmlText = memoText;
            $log.info( 'Original text :' + htmlText );
            let wrapped = $( "<div>" + htmlText + "</div>" );
            wrapped.find( "meta" ).remove();
            wrapped.find( "title" ).remove();
            memoText = wrapped.html();
            $log.info( 'Modified text with Head and Body removed :' + memoText );
            return memoText;
        }
        else{
            return memoText;
        }
    }

    setCommentTextInReqObj(dmTypeReq){
        dmTypeReq.isCommentRevised = this.domain.dmType.isCommentRevised;
        if(this.domain.dmType && this.domain.dmType.isCommentRevised == "T"){
            dmTypeReq.commentText = this.removeHeadAndBodyTagsFromHTML(this.domain.dmType.commentText);
        }
    }

    checkGoingIsTotallyNewState () {
        let goingToState = super.getGoingToState();
        if ( !goingToState.includes("app.dmtype")) {
            return true;
        }
        return false;
    }

    validateDispositionForce(){
        if(this.domain.dmType.fillDisNew == "T" || this.domain.dmType.fillDisWpd == "T" || 
            this.domain.dmType.fillDisSpr == "T" || this.domain.dmType.fillDisWd == "T"){
                return true;
        }
        this.warningMessage = this.vari[0].DISPOSITION_CODE_REQUIRED;
        angular.element("#parentWarningMess").modal("show")
        this.preventWarningMessageClickOk = function(){ 
            this.$state.go( 'app.dmtype.dmtypecodeusage.force');
        }
        return false
    }
}

export default DMTypeController;