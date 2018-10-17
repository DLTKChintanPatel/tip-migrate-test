// LINT_TAG B00F919398A3B04BD2F8AF1AA206DD49CBCB3F1E091236134157FE436CF754CC
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class BusinessUnitSetupController extends ComponentController {
    constructor(name, dataService, businessUnitSetupDomain, businessUnitSetupService, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.dataService = dataService;
        this.businessUnitSetupScope = $scope;
        this.domain = businessUnitSetupDomain;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.buscope = $scope;
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        let self = this;
        $scope.$on('tip:logout', () => {
            $log.info("BusinessUnitSetupController tip:logout");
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
        // this.activate();
    }

    // switchTabs(tab) {
    //     if (tab == "SECURITY_GROUP_LIST") {
    //         if (this.domain.accessTypeChanged) {
    //             this.showWarningForSaveOrCancel(true);
    //         } else {
    //             this.$state.go('app.accesscontrol.menuitemaccess.securitygrouplist');
    //         }
    //     } else if (tab == "MENU_ITEM_ACCESS") {
    //         if (!this.domain.currentSelectedModule) {
    //             this.showWarningForModuleSelect();
    //         } else {
    //             this.$state.go('app.accesscontrol.menuitemaccess.menuitemaccessdetails');
    //         }
    //     }
    // }

    // moduleTypeChanged(previousModule){
    //     if(this.domain.accessTypeChanged){
    //         this.domain.currentSelectedModule = previousModule;
    //         this.showWarningForSaveOrCancel();
    //         return;
    //     }
    //     this.menuItemAccessScope.$broadcast('MODULE_TYPE_CHANGED');
    // }

    // setRecord(record) {
    //     this.domain.currentSelectedSecurityGroupRecord = record;
    //     this.menuItemAccessScope.$broadcast('SECURITY_GROUP_RECORD_CHANGED');
    // }

    // showWarningForSaveOrCancel( switchTab = false ) {
    //     if (switchTab) {
    //         this.warningMessage = this.vari[0].PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_LEAVING_THIS_TAB;
    //     } else {
    //         this.warningMessage = this.vari[0].PLEASE_SAVE_OR_CANCEL_YOUR_CHANGES_BEFORE_CONTINUING;
    //     }
    //     angular.element("#menuItemAccessWarningModal").modal("show");
    // }

    // showWarningForModuleSelect() {
    //     this.warningMessage = this.vari[0].PREVENT_UM_0007;
    //     angular.element("#menuItemAccessWarningModal").modal("show");
    // }

    prevRecord() {
        // if (this.domain.accessTypeChanged) {
        //     this.showWarningForSaveOrCancel();
        //     return;
        // }
        if (this.domain.businessUnitList && this.domain.businessUnitList.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.businessUnitList[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        // if (this.domain.accessTypeChanged) {
        //     this.showWarningForSaveOrCancel();
        //     return;
        // }
        if (this.domain.businessUnitList && this.domain.businessUnitList.length > 1 && this.domain.currentRecordIndex < this.domain.businessUnitList.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.businessUnitList[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        // if (this.domain.accessTypeChanged) {
        //     this.showWarningForSaveOrCancel();
        //     return;
        // }
        if (this.domain.businessUnitList && this.domain.businessUnitList.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.businessUnitList[this.domain.currentRecordIndex]);
        }

    }

    lastRecord() {
        // if (this.domain.accessTypeChanged) {
        //     this.showWarningForSaveOrCancel();
        //     return;
        // }
        if (this.domain.businessUnitList && this.domain.businessUnitList.length > 1) {
            this.domain.currentRecordIndex = this.domain.businessUnitList.length - 1;
            this.setRecord(this.domain.businessUnitList[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record){
        this.domain.setCurrentRecord(record);
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = false;
        this.domain.saveDataDisable = true;
        this.domain.edited = false;
        this.buscope.$broadcast('RECORD_CHANGED');
    }

    allowPrev () {
        return ( this.domain.businessUnitList && this.domain.saveDataDisable && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.businessUnitList && this.domain.saveDataDisable && this.domain.currentRecordIndex < ( this.domain.businessUnitList.length - 1 ) ) ? true : false;
    }

    dataModified() {
        this.domain.saveDataDisable = false;
    }

    cancelData(){
        this.domain.resetBuObj();
        this.buscope.$broadcast('CANCEL_DATA');
    }

     // save data
     saveData(){
        let buObjReq = {}
        this.setCommentTextInReqObj(buObjReq)
        // this.ncscope.$broadcast('SAVE_DATA');
        
        if( !this.domain.currentBuRecord.gbusinessUnitPk){
            if(!this.domain.currentBuRecord.businessUnit || this.domain.currentBuRecord.businessUnit.length < 3){
                this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_NC_TYPE;
                angular.element("#parentWarningMess").modal("show")
                // this.preventWarningMessageClickOk = function(){ 
                //     setTimeout( function () {
                //         $("#ncTypeFld").focus();
                // }, 300 );}
                // return;
            }
            // else if(!this.validateDispositionForce()){
            //     return;
            // }
            buObjReq = this.domain.currentBuRecord
            buObjReq.gbusinessUnitPk = this.domain.currentBuRecord.gbusinessUnitPk? this.domain.currentBuRecord.gbusinessUnitPk : 0;
        }
        else{
            // if(!this.validateDispositionForce()){
            //     return;
            // }
            buObjReq.gbusinessUnitPk = this.domain.currentBuRecord.gbusinessUnitPk? this.domain.currentBuRecord.gbusinessUnitPk : 0;
            buObjReq.businessUnit = this.domain.currentBuRecord.businessUnit;
            buObjReq.businessUnitRev = this.domain.currentBuRecord.businessUnitRev;
            for(var prop in this.domain.currentBuRecord){
                if(this.domain.currentBuRecord[prop] != this.domain.originalRecord[prop] ){
                    buObjReq[prop] = this.domain.currentBuRecord[prop];
                }
            }
        }

        let params = {
            businessUnitObj :   buObjReq,
            isCreating:         buObjReq.gbusinessUnitPk? false: true,
            isUpdating:         buObjReq.gbusinessUnitPk? true: false,
            // useHistory:         this.useHistory
        }
        this.dataService.saveOrUpdateBusinessUnit(params).then(data =>{
            // if(data.data.message == "NC_TYPE_EXIST"){
            //     this.warningMessage = this.vari[0].NC_TYPE_EXIST;
            //     angular.element("#parentWarningMess").modal("show")
            //     this.preventWarningMessageClickOk = null
            // }
            // else if(data.data.message == "NC_TYPE_HIST_EXIST"){
            //     this.warningYesNoMessage = this.vari[0].NC_TYPE_HIST_EXIST;
            //     angular.element("#warningMessYesNo").modal("show")
            //     this.typeHist = data.data.ncTypeHist;
            //     this.domain.ncType.typeRev = this.typeHist.typeRev;
            //     this.clickWarningYes = this.setHistoryToData;
            //     this.clickWarningNo = this.saveData;
            // }
            // else
             if(data.data.message){
                this.warningMessage = data.data.message;
                angular.element("#parentWarningMess").modal("show")
                this.preventWarningMessageClickOk = null
            }
            else{
                if(data.data.businessUnitResponseObj){
                    // this.useHistory = false
                    this.domain.currentBuRecord = data.data.businessUnitResponseObj;
                    this.domain.currentBuRecord.isCommentRevised = "F";
                    this.domain.currentBuRecord.commentText ="";
                    this.domain.originalNcType = angular.copy(this.domain.currentBuRecord);
                    if ( !params.isCreating ) {
                        this.domain.businessUnitList[this.domain.currentRecordIndex] = data.data.businessUnitResponseObj;
                    } else {
                        this.domain.businessUnitList.push( data.data.businessUnitResponseObj );
                        this.domain.currentRecordIndex = this.domain.businessUnitList.length - 1;
                    }
                    this.domain.createNewDisable = false;
                    this.domain.deleteDisable = false;
                    this.domain.saveDataDisable = true;
                }
            }
        })
    }

    setCommentTextInReqObj(buObjReq){
        buObjReq.isCommentRevised = this.domain.currentBuRecord.isCommentRevised;
        if(this.domain.currentBuRecord && this.domain.currentBuRecord.isCommentRevised == "T"){
            buObjReq.commentText = this.removeHeadAndBodyTagsFromHTML(this.domain.currentBuRecord.commentText);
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

}

export default BusinessUnitSetupController;
