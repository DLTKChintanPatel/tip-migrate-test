// LINT_TAG 5D6E246D3FAD4741F5071DE364BB6F0C54949C4C22F14DE39096AA6CD386C8A6
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class IpTypeParamsController extends ComponentController {
    constructor ( name, dataService, iptypeparamsdomain, iptypeparamsservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = iptypeparamsdomain;
        this.Scope = $scope.vm;
        this.ipTypeParamsScope = $scope;
        this.$state = $state;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.ipTypeParamsService = iptypeparamsservice;
        this.vari = this.dataService.returnLanguage();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );
        // this.loadDefaultListsData();
    }

    // getAqlSampleListByPlanCode () {
    //     var deferred = this.$q.defer();
    //     if ( this.domain.selectedListRow && this.domain.selectedListRow.sampMthdDflt && this.domain.selectedListRow.businessUnit ) {
    //         let params = {
    //             "businessUnit": this.domain.selectedListRow.businessUnit,
    //             "planCode":     this.domain.selectedListRow.sampMthdDflt
    //         };
    //         this.dataService.getAqlSampleList( params ).then( data =>{
    //             if ( data.data.message ) {
    //                 this.warningMessage = data.data.message;
    //                 angular.element( "#riCommonCriteriaDetailWarningModal" ).modal( "show" );
    //                 deferred.reject();
    //             } else {
    //                 this.domain.aqlArrayList = [];
    //                 this.domain.aqlArrayList =  data.data.aqlSampleList;
    //                 deferred.resolve();
    //             }
    //             this.domain.isAqlListDataLoaded = true;
    //         } );
    //     }
    //     return deferred.promise;
    // }

    // loadDefaultListsData () {
    //     if(!this.domain.isDefaultListsLoaded){
    //         this.domain.classCodeElementArrayList = [];
    //         this.classCodeList = [];
    //         this.methodList = [];
    //         this.domain.methodElementArrayList = [];
    //         this.levelList = [];
    //         this.domain.inspectionLevelList = [];
    //         this.autoLevelList = [];
    //         this.domain.autoLevelElementArrayList = [];
    //         let deferred = this.$q.defer();
    //         this.dataService.getDescriptionListsData().then( data =>{
    //             if ( data.data.message ) {
    //                 this.warningMessage = data.data.message;
    //                 angular.element( "#ipTypeParamsParentWarningModal" ).modal( "show" );
    //                 deferred.reject();
    //             } else {
    //                 this.classCodeList = data.data.classCodeList;
    //                 this.methodList = data.data.methodList;
    //                 this.levelList = data.data.inspectionLevelList;
    //                 this.autoLevelList = data.data.autoInspectionList;
    //                 this.generateElementArrayFromObjects( this.classCodeList, this.domain.classCodeElementArrayList, "classification" );
    //                 this.generateElementArrayFromObjects( this.methodList, this.domain.methodElementArrayList, "planCode" );
    //                 this.generateElementArrayFromObjects( this.levelList, this.domain.inspectionLevelList, "inspectionLevel" );
    //                 this.generateElementArrayFromObjects( this.autoLevelList, this.domain.autoLevelElementArrayList, "autoLevel" );
    //                 deferred.resolve();
    //             }
    //             this.domain.isDefaultListsLoaded = true;
    //         } );
    //         return deferred.promise;
    //     }

    // }

    // generateElementArrayFromObjects ( objectArrayToBeConverted, resultElementArrayList, fieldName ) {
    //     if ( objectArrayToBeConverted ) {
    //         resultElementArrayList.length = 0;
    //         resultElementArrayList.push( "" );
    //         for ( let i = 0; i < objectArrayToBeConverted.length; i++ ) {
    //             resultElementArrayList.push( objectArrayToBeConverted[i][fieldName] );
    //         }
    //     }
    // }

    // Navigation
    prevRecord () {
        $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentIpTypeParamsRecordIndex > 0 ) {
                this.domain.currentIpTypeParamsRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpTypeParamsRecordIndex] );
            }
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentIpTypeParamsRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentIpTypeParamsRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpTypeParamsRecordIndex] );
            }
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentIpTypeParamsRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpTypeParamsRecordIndex] );
            }
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentIpTypeParamsRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpTypeParamsRecordIndex] );
            }
        }
    }

    checkIfUnsavedDataAvailable () {
        if ( this.domain.dataChanged) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element( "#ipTypeParamsParentWarningModal" ).modal( "show" );
            return true;
        }
        return false;
    }

    setRecord ( record ) {
        this.domain.selectedListRow = record;
        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
        this.domain.dataChanged = false;
        this.domain.saveDataDisable = true;
        this.domain.screenEditable = false;
        this.ipTypeParamsScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    dataChanged(){
        this.domain.dataChanged = true
        this.domain.saveDataDisable = false;
    }

    cancelEdit(){
        this.domain.dataChanged = false
        this.domain.saveDataDisable = true;
        this.domain.screenEditable = false;
        this.domain.selectedListRow = angular.copy(this.domain.originalRecord);
        this.ipTypeParamsScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' ); 
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    // createNewRevision(){
    //     if(this.domain.selectedListRow.isActive != 'T'){
    //         this.warningYesNoMessage =  this.vari[0].PREVIOUS_REVISION_WILL_REVERT_ALL_PARAMS_TO_MATCH_SETTINGS_OF_THE_HIGHLIGHTED_REVISION;
    //         angular.element( "#ipTypeParamsYesNoParentWarningModal" ).modal( "show" );
    //         this.softWarningMessageClickYes = this.enableScreens;
    //     }
    //     else{
    //         this.enableScreens();
    //     }
    // }

    // enableScreens(){
    //     this.dataChanged();
    //     this.domain.screenEditable = true;
    //     this.ipTypeParamsScope.$broadcast( 'NAV_TO_ACTIVATION' ); 
    // }

    deleteWarning(){
        this.warningYesNoMessage = this.vari[0].ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_RECORD;
        angular.element( "#ipTypeParamsYesNoParentWarningModal" ).modal( "show" );
        this.softWarningMessageClickYes = this.deleteRecord
    }

    deleteRecord(){
        if(this.userData.businessUnitObj.ipTypeCodeDefault == this.domain.selectedListRow.typeCode){
            this.warningMessage = this.vari[0].CANNOT_DELETE_THIS_IP_TYPE_AS_IT_IS_BEING_USED_AS_INTERFACE_IP_TYPE_FOR_BUSINESS_UNIT;
            angular.element( "#ipTypeParamsParentWarningModal" ).modal( "show" );
        }
        else{
            this.saveDataToDb(true);
        }
    }

    saveRecord(){
        if(!this.domain.selectedListRow.typeCode){
            this.warningMessage = this.vari[0].PLEASE_ENTER_IP_TYPE;
            angular.element( "#ipTypeParamsParentWarningModal" ).modal( "show" );
            return
        }
        this.saveDataToDb(false);
    }

    saveDataToDb (isDeleting) {
        $log.info( "saveDataToDb" );
        this.domain.selectedListRow.commentsText = this.removeHeadAndBodyTagsFromHTML( this.domain.selectedListRow.commentsText );
        this.domain.selectedListRow.reportHeaderCommentsText = this.removeHeadAndBodyTagsFromHTML( this.domain.selectedListRow.reportHeaderCommentsText );
        this.domain.selectedListRow.reportFooterCommentsText = this.removeHeadAndBodyTagsFromHTML( this.domain.selectedListRow.reportFooterCommentsText );
        let params = {
            "ipTypeRecord":          this.domain.selectedListRow,
            "businessUnit":          this.domain.selectedListRow.businessUnit,
            "isCreating":           ( this.domain.selectedListRow.ipTypePk != 0 && this.domain.selectedListRow.ipTypePk > 0 ) ? false : true,
            "isUpdating":             !isDeleting && this.domain.selectedListRow.ipTypePk > 0 ? true : false,
            "isDeleting":             isDeleting? isDeleting : false
        };
        this.dataService.saveIpdateDeleteIpType( params ).then( data =>{
            $log.info( "saveDataToDb result: ", data );
            if ( data.data.message) {
                this.warningMessage = this.vari[0][data.data.message]?  this.vari[0][data.data.message]:data.data.message;
                angular.element( "#ipTypeParamsParentWarningModal" ).modal( "show" );
            } else {
                // if(data.data.message == "NO_MODIFICATION_MADE"){
                //     this.cancelEdit()
                // }

                if ( params.isUpdating ) {
                    this.domain.currentGridResults[this.domain.currentIpTypeParamsRecordIndex] = data.data.ipTypeRecord;
                } else if(params.isCreating) {
                    this.domain.ipTypeParamsGridData.push( data.data.ipTypeRecord );
                    this.domain.currentIpTypeParamsRecordIndex = this.domain.ipTypeParamsGridData.length - 1;
                } else if(params.isDeleting) {
                    // if ( this.domain.ipTypeParamsGridData && this.domain.ipTypeParamsGridData.length > 0 ) {
                    //     let rowIndex = this.domain.ipTypeParamsGridData.indexOf( this.domain.selectedListRow );
                    //     if ( rowIndex > -1 ) {
                    //         this.domain.ipTypeParamsGridData.splice( rowIndex, 1 );
                    //     }
                    // }
                    if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 0 ) {
                        let rowIndex = this.domain.currentGridResults.indexOf( this.domain.selectedListRow );
                        if ( rowIndex > -1 ) {
                            this.domain.currentGridResults.splice( rowIndex, 1 );
                        }
                    }
                    this.domain.selectedListRow = null;
                    this.domain.originalRecord = null;
                    this.$state.go( "app.iptypeparams.iptypeparamslist", {},  { "reload": 'app.iptypeparams.iptypeparamslist' } );
                    return;
                }
                
                this.setRecord( data.data.ipTypeRecord);
            }
        } );
    }

    removeHeadAndBodyTagsFromHTML ( memoText ) {
        let htmlText = memoText;
        $log.info( 'Original text :' + htmlText );
        let wrapped = $( "<div>" + htmlText + "</div>" );
        wrapped.find( "meta" ).remove();
        wrapped.find( "title" ).remove();
        memoText = wrapped.html();
        $log.info( 'Modified text with Head and Body removed :' + memoText );
        return memoText;
    }


    createNewRecord(){
            // this.domain.recordCreationInProcess = true;
            this.domain.deleteDisable = true;
            this.domain.createNewDisable = true;
            this.domain.selectedListRow = {};
            this.domain.selectedListRow.activateCompReplacement = "F";
            this.domain.selectedListRow.activateFaiButton = "F";
            this.domain.selectedListRow.activateFaiRslt = "F";
            this.domain.selectedListRow.activateSupersededParts = "F";
            this.domain.selectedListRow.activateTimeTrac =  "T";
            this.domain.selectedListRow.addPageFooter =  "F";
            this.domain.selectedListRow.addPageHeader = "F";
            this.domain.selectedListRow.allowCauseCode = 'T';
            this.domain.selectedListRow.allowDefectCode = "T";
            this.domain.selectedListRow.allowModPartRev = "T";
            this.domain.selectedListRow.allowNcWoMrb = "F";
            this.domain.selectedListRow.alwDtEntOnLot = "F";
            this.domain.selectedListRow.alwPfEdAftMeas = "P";
            this.domain.selectedListRow.attachmentGrp = 0;
            this.domain.selectedListRow.businessUnit = this.userData.businessUnit;
            this.domain.selectedListRow.checkForOpenNc = "M";
            this.domain.selectedListRow.checkPartRev = "F";
            this.domain.selectedListRow.commCodeValidate = "F";
            this.domain.selectedListRow.contractValidate = "F";
            this.domain.selectedListRow.createSnTransRecord = "T";
            this.domain.selectedListRow.createTraceableTransRecord = "T";
            this.domain.selectedListRow.createWorkorderTransRecord = "T";
            this.domain.selectedListRow.critInstHeaderToNc = "T";
            this.domain.selectedListRow.critInstToNc = "T";
            this.domain.selectedListRow.critRemrkHeaderToNc = "T";
            this.domain.selectedListRow.critRmrkToNc = "T";
            this.domain.selectedListRow.cricAutoSaveFreq = 1;
            this.domain.selectedListRow.country = "USA";
            this.domain.selectedListRow.defaultManProcRefToWo = "F";
            this.domain.selectedListRow.defaultReportLayout = "S";
            this.domain.selectedListRow.defPassCritFaiComplete = "F";
            this.domain.selectedListRow.dfltCritStatusOnPass = "";
            this.domain.selectedListRow.dfltCritStatusOnFail = "";
            this.domain.selectedListRow.dfltNewInspType = "L";
            this.domain.selectedListRow.dispLotNmbrLabl = "F";//
            this.domain.selectedListRow.dispIpNcBthHst = "B";
            this.domain.selectedListRow.editContract = "T";
            this.domain.selectedListRow.editExpirDate = "F";//
            this.domain.selectedListRow.editPn = "T";
            this.domain.selectedListRow.editProject = "T";
            this.domain.selectedListRow.enableConfigUpdate = "T";
            this.domain.selectedListRow.faiProcessType = "S";
            this.domain.selectedListRow.filterOpcodeFindForm = "F";
            this.domain.selectedListRow.firstArticleKeyRel = "O";
            this.domain.selectedListRow.firstReceipt = "F";
            this.domain.selectedListRow.forceFiIfFirst = "F";
            this.domain.selectedListRow.forceWoSn = "T";
            this.domain.selectedListRow.fracasIdValidate = "O";
            this.domain.selectedListRow.frcCmpltLotPop = "F";
            this.domain.selectedListRow.frcDefectCodeFailCrit = "M";
            this.domain.selectedListRow.holdOpenInMrb = "F"; //
            this.domain.selectedListRow.hostOrderNumValidate = "O";
            this.domain.selectedListRow.ipTypePk = 0;
            this.domain.selectedListRow.labelPrompt = "F";
            this.domain.selectedListRow.labelSn = 0;
            this.domain.selectedListRow.locationValidate = "O";
            this.domain.selectedListRow.lockInspectedBy = "F";
            this.domain.selectedListRow.lockManProcRef = "F";
            this.domain.selectedListRow.lockProcessCode = "F";
            this.domain.selectedListRow.lockWorkSupervisorFld = "F";
            this.domain.selectedListRow.manPartNumValidate = "O";            
            this.domain.selectedListRow.manProcessRefValidate = "O";
            this.domain.selectedListRow.notifyFai = "T";
            this.domain.selectedListRow.partgroupValidate = "O";
            this.domain.selectedListRow.pcValidate = "O";
            this.domain.selectedListRow.plannerValidate = "O";
            this.domain.selectedListRow.preventCompleteWoNc = "T";
            this.domain.selectedListRow.prmptBfLblPrint = "F";
            this.domain.selectedListRow.productGroupValidate = "O";
            this.domain.selectedListRow.productSubGroupValidate = "O";
            this.domain.selectedListRow.programValidate = "O";
            this.domain.selectedListRow.projectValidate = "O";
            this.domain.selectedListRow.prvntCmpltOnNcr = "T";
            this.domain.selectedListRow.prvntInspCmplt = "T";
            this.domain.selectedListRow.requireSerialMeasurements = "T";
            this.domain.selectedListRow.reqResultText = "N";
            this.domain.selectedListRow.reqPassFail = "M";
            this.domain.selectedListRow.requireStepOrder = "F";
            this.domain.selectedListRow.requireStepOrderSub = "F";
            this.domain.selectedListRow.reqInspectRemarkAttach = "T";
            this.domain.selectedListRow.rnmbrValidate = "N";
            this.domain.selectedListRow.rstatus = "A";
            this.domain.selectedListRow.rStatus = "A";
            this.domain.selectedListRow.salesOrdLineNumValidate = "O";
            this.domain.selectedListRow.salesOrdNumValidate = "O";
            this.domain.selectedListRow.saveNumInIpSpc = "F";
            this.domain.selectedListRow.statusRequired = "T";
            this.domain.selectedListRow.specGrpOrd = 1;
            this.domain.selectedListRow.pgrpGrpOrd = 1;
            this.domain.selectedListRow.commGrpOrd = 1;
            this.domain.selectedListRow.processGrpOrd = 1;
            this.domain.selectedListRow.operationGrpOrd = 1;
            this.domain.selectedListRow.supplierPartNumValidate = "O";
            this.domain.selectedListRow.typeCode = null;
            this.domain.selectedListRow.typeLotPopup = "N";
            this.domain.selectedListRow.typeRev = 1;
            this.domain.selectedListRow.useDefectLocRel = "F";
            this.domain.selectedListRow.useDefIfnoCrit = "T";
            this.domain.selectedListRow.useProcessToDefect = "F";
            this.domain.selectedListRow.useProjectToProgram = "F";
            this.domain.selectedListRow.useSerialFromSn = "T";
            this.domain.selectedListRow.usingNcTrace = "T";
            this.domain.selectedListRow.warnIpCantComplete = "T";
            this.domain.selectedListRow.wdsBarCode = "F";
            this.domain.selectedListRow.workSupervisorValidate = "O";
            this.domain.selectedListRow.prevFailCritFaiComplete = "F";
            this.domain.selectedListRow.noCritCmnt1 = "No Inspection Criteria Exists for this Inspection";
            this.domain.selectedListRow.noCritCmnt2 = "Please contact your Supervisor";
            this.domain.selectedListRow.statusRequried = "T";
            this.domain.selectedListRow.critRmrkHeaderToNc = "T";
            $( "#ipTypeComments" ).html( "" );
            $( "#reportHeaderComments" ).html( "" );
            $( "#reportFooterComments" ).html( "" );
            this.dataChanged();
            this.$state.go( "app.iptypeparams.iptypeparamsactivation", {},  { "reload": 'app.iptypeparams.iptypeparamsactivation' } );
    }


    getHistoryList(){
        let params = {
            businessUnit: this.domain.selectedListRow.businessUnit,
            typeCode: this.domain.selectedListRow.typeCode
        }
        this.dataService.getIpTypeHistoryList(params).then(data =>{
            if(data.data.message){
                this.warningMessage = data.data.message
                angular.element( '#ipTypeParamsParentWarningModal' ).modal( 'show' );
            }
            else{
                this.domain.showIpTypeHistory = true
                this.domain.ipTypeParamsGridData = data.data.types? data.data.types : []
                this.domain.selectedListRow = null;
                this.$state.go( "app.iptypeparams.iptypeparamslist", {},  { "reload": 'app.iptypeparams.iptypeparamslist' } );
            }
        })
    }

    getHistoryList(){
        let params = {
            businessUnit: this.domain.selectedListRow.businessUnit,
            typeCode: this.domain.selectedListRow.typeCode
        }
        this.dataService.getIpTypeHistoryList(params).then(data =>{
            if(data.data.message){
                this.warningMessage = data.data.message
                angular.element( '#ipTypeParamsParentWarningModal' ).modal( 'show' );
            }
            else{
                this.domain.showIpTypeHistory = true
                this.domain.ipTypeParamsGridData = data.data.types? data.data.types : []
                this.domain.selectedListRow = null;
                this.$state.go( "app.iptypeparams.iptypeparamslist", {},  { "reload": 'app.iptypeparams.iptypeparamslist' } );
            }
        })
    }

    getIpTypeList(){
        this.domain.showIpTypeHistory = false;
        this.domain.selectedListRow = null;
        this.domain.originalRecord = null;
        this.domain.ipTypeParamsGridData = [];
        this.$state.go( "app.iptypeparams.iptypeparamslist", {},  { "reload": 'app.iptypeparams.iptypeparamslist' } );
    }

    cleanupHandlerEvent ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.domain.dataChanged && !super.getGoingToState().includes("iptypeparams")) {
                    event.preventDefault();
                    this.parentScope.ipTypeParamsScope.vm.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#ipTypeParamsParentWarningModal' ).modal( 'show' );
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }

}

export default IpTypeParamsController;
