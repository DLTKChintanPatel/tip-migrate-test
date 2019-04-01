// LINT_TAG E84CC7FBFBDF30ED4C70159A2423DF83EAC2893D758AB4733A3EE5F439DB2D9C
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';

class GTTypeController extends ComponentController {
    constructor ( name, dataService, gttypedomain, gttypeservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = gttypedomain;
        this.gttypeservice = gttypeservice;
        this.dataService = dataService;
        this.dmscope = $scope;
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
        let gtTypeReq = {}
        this.setCommentTextInReqObj(gtTypeReq)
        // this.dmscope.$broadcast('SAVE_DATA');
        
        if( !this.domain.gtType.gtTypePk){
            if(!this.domain.gtType.typeCode || this.domain.gtType.typeCode.length < 2){
                this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_GT_TYPE;
                angular.element("#parentWarningMess").modal("show")
                this.preventWarningMessageClickOk = function(){ 
                    setTimeout( function () {
                        $("#gtTypeFld").focus();
                }, 300 );}
                return;
            }
            else if(!this.validateDispositionForce()){
                return;
            }
            gtTypeReq = this.domain.gtType
            gtTypeReq.gtTypePk = this.domain.gtType.gtTypePk? this.domain.gtType.gtTypePk : 0;
        }
        else{
            if(!this.validateDispositionForce()){
                return;
            }
            gtTypeReq.gtTypePk = this.domain.gtType.gtTypePk? this.domain.gtType.gtTypePk : 0;
            gtTypeReq.typeCode = this.domain.gtType.typeCode;
            gtTypeReq.typeRev = this.domain.gtType.typeRev;
            gtTypeReq.businessUnit = this.domain.gtType.businessUnit;
            for(var prop in this.domain.gtType){
                if(this.domain.gtType[prop] != this.domain.originalGTType[prop] ){
                    gtTypeReq[prop] = this.domain.gtType[prop];
                }
            }
        }

        let params = {
            gtType :        gtTypeReq,
            newGTType:      gtTypeReq.gtTypePk? false: true,
            historyRecord:  (gtTypeReq.gtTypePk == 0 && gtTypeReq.typeRev > 0)? true:false,
            useHistory:     this.useHistory
        }
        this.dataService.saveOrUpdateGTType(params).then(data =>{
            if(data.data.message == "NC_TYPE_EXIST"){
                this.warningMessage = this.vari[0].NC_TYPE_EXIST;
                angular.element("#parentWarningMess").modal("show")
                this.preventWarningMessageClickOk = null
            }
            else if(data.data.message == "NC_TYPE_HIST_EXIST"){
                this.warningYesNoMessage = this.vari[0].NC_TYPE_HIST_EXIST;
                angular.element("#warningMessYesNo").modal("show")
                this.typeHist = data.data.gtTypeHist;
                this.domain.gtType.typeRev = this.typeHist.typeRev;
                this.clickWarningYes = this.setHistoryToData;
                this.clickWarningNo = this.saveData;
            }
            else if(data.data.message){
                this.warningMessage = data.data.message;
                angular.element("#parentWarningMess").modal("show")
                this.preventWarningMessageClickOk = null
            }
            else{
                if(data.data.gtType){
                    this.useHistory = false
                    this.domain.gtType = data.data.gtType;
                    this.domain.gtType.isCommentRevised = "F";
                    this.domain.gtType.isAttachmentModified = "F";
                    this.domain.gtType.commentText ="";
                    this.domain.originalGTType = angular.copy(this.domain.gtType);
                    if ( !params.newGTType ) {
                        this.domain.gtTypeListGridData[this.domain.currentRecordIndex] = data.data.gtType;
                    } else {
                        this.domain.gtTypeListGridData.push( data.data.gtType );
                        this.domain.currentRecordIndex = this.domain.gtTypeListGridData.length - 1;
                    }
                    this.domain.createNewDisable = false;
                    this.domain.deleteDisable = false;
                    this.domain.saveDataDisable = true;
                }
            }
        })
    }
    
    cancelData(){
        this.domain.resetGTType();
    }

    createNewGTType(){
        this.domain.setDefaults(this.userData);
        this.dataModified();
        this.$state.go( 'app.gttype.gttypeactivation.general', { "focus": "gtTypeFld" }, { "reload": 'app.gttype.gttypeactivation.general' });
    }

    deleteRecord(){
        if(this.domain.gtType && this.domain.gtType.gtTypePk > 0){
            this.warningYesNoMessage = this.vari[0].DELETE_RECORD
            angular.element( "#warningMessYesNo" ).modal( "show" );
            this.clickWarningYes = this.deleteGTType
            this.clickWarningNo = null
        }
    }

    deleteGTType(){
        // this.dmscope.$broadcast('DELETE_NC_TYPE');
        let params ={
            businessUnit:   this.domain.gtType.businessUnit,
            typeCode:       this.domain.gtType.typeCode,
        }
        this.dataService.deleteGTType(params).then(data =>{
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
                if ( this.domain.gtTypeListGridData && this.domain.gtTypeListGridData.length > 0 ) {
                    let rowIndex = this.domain.gtTypeListGridData.indexOf( this.domain.gtType );
                    if ( rowIndex > -1 ) {
                        this.domain.gtTypeListGridData.splice( rowIndex, 1 );
                    }
                    this.domain.gtType = null;
                    this.$state.go( 'app.gttype.gttypelist', {}, { "reload": 'app.gttype.gttypelist' });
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
        this.domain.currentSelectedRecord = record;
        this.domain.setGTType(record);
        this.domain.gtTypeOriginal = angular.copy(this.domain.gtType);
        this.domain.originalGTType = angular.copy(this.domain.gtType);
        this.dmscope.$broadcast('RECORD_CHANGED');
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
        if(this.domain.gtType && this.domain.gtType.typeCode){
            let params = {
                businessUnit: this.domain.gtType.businessUnit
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

    isGTTypeModuleViewOnly(){
        if(this.domain.gtType.gtTypePk != 0 && this.domain.saveDataDisable == true){
            if(this.domain.accessType != "E" || this.domain.gtType.businessUnit != this.userData.businessUnit){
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

    setCommentTextInReqObj(gtTypeReq){
        gtTypeReq.isCommentRevised = this.domain.gtType.isCommentRevised;
        if(this.domain.gtType && this.domain.gtType.isCommentRevised == "T"){
            gtTypeReq.commentText = this.removeHeadAndBodyTagsFromHTML(this.domain.gtType.commentText);
        }
    }

    checkGoingIsTotallyNewState () {
        let goingToState = super.getGoingToState();
        if ( !goingToState.includes("app.gttype")) {
            return true;
        }
        return false;
    }

    validateDispositionForce(){
        if(this.domain.gtType.fillDisNew == "T" || this.domain.gtType.fillDisWpd == "T" || 
            this.domain.gtType.fillDisSpr == "T" || this.domain.gtType.fillDisWd == "T"){
                return true;
        }
        this.warningMessage = this.vari[0].DISPOSITION_CODE_REQUIRED;
        angular.element("#parentWarningMess").modal("show")
        this.preventWarningMessageClickOk = function(){ 
            this.$state.go( 'app.gttype.gttypecodeusage.force');
        }
        return false
    }
}

export default GTTypeController;