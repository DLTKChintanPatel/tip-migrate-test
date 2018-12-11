// LINT_TAG 2A382A3ACAA265101C4077AC0626039C817CDCB70513783A17E5C9372B5FB948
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

    // // Navigation
    // prevRecord () {
    //     $log.info( 'prevRecord' );
    //     if ( !this.checkIfUnsavedDataAvailable() ) {
    //         if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentIpGlobalParamsRecordIndex > 0 ) {
    //             this.domain.currentIpGlobalParamsRecordIndex--;
    //             this.setRecord( this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex] );
    //         }
    //     }
    // }

    // nextRecord () {
    //     $log.info( 'nextRecord' );
    //     if ( !this.checkIfUnsavedDataAvailable() ) {
    //         if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentIpGlobalParamsRecordIndex < this.domain.currentGridResults.length - 1 ) {
    //             this.domain.currentIpGlobalParamsRecordIndex++;
    //             this.setRecord( this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex] );
    //         }
    //     }
    // }

    // firstRecord () {
    //     $log.info( 'firstRecord' );
    //     if ( !this.checkIfUnsavedDataAvailable() ) {
    //         if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
    //             this.domain.currentIpGlobalParamsRecordIndex = 0;
    //             this.setRecord( this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex] );
    //         }
    //     }
    // }

    // lastRecord () {
    //     $log.info( 'lastRecord' );
    //     if ( !this.checkIfUnsavedDataAvailable() ) {
    //         if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
    //             this.domain.currentIpGlobalParamsRecordIndex = this.domain.currentGridResults.length - 1;
    //             this.setRecord( this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex] );
    //         }
    //     }
    // }

    // checkIfUnsavedDataAvailable () {
    //     if ( this.domain.recordModfied) {
    //         this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
    //         angular.element( "#ipTypeParamsParentWarningModal" ).modal( "show" );
    //         return true;
    //     }
    //     return false;
    // }

    // setRecord ( record ) {
    //     this.domain.selectedListRow = record;
    //     this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
    //     this.domain.dataChanged = false;
    //     this.domain.saveDataDisable = true;
    //     this.domain.screenEditable = false;
    //     this.ipTypeParamsScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    // }

    // dataChanged(){
    //     this.domain.dataChanged = true
    //     this.domain.saveDataDisable = false;
    // }

    // cancelEdit(){
    //     this.domain.dataChanged = false
    //     this.domain.saveDataDisable = true;
    //     this.domain.screenEditable = false;
    //     this.domain.selectedListRow = angular.copy(this.domain.originalRecord);
    //     this.ipTypeParamsScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' ); 
    // }

    // checkSaveDataFlag () {
    //     return this.domain.saveDataDisable;
    // }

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

    // saveRecord(){
    //     this.warningYesNoMessage =  this.vari[0].DO_YOU_WISH_TO_IMPLEMENT_THESE_CHANGES_TO_IP_SETUP;
    //     angular.element( "#ipTypeParamsYesNoParentWarningModal" ).modal( "show" );
    //     this.softWarningMessageClickYes = this.saveDataToDb;
    // }

    // saveDataToDb () {
    //     $log.info( "saveDataToDb" );
    //     this.domain.selectedListRow.commentText = this.removeHeadAndBodyTagsFromHTML( this.domain.selectedListRow.commentText );
    //     let params = {
    //          "ipSetup":          this.domain.selectedListRow,
    //     "businessUnit":          this.domain.selectedListRow.businessUnit,
    //     //     "isCreating":           ( this.domain.selectedListRow.ipSetupPk != 0 && this.domain.selectedListRow.ipSetupPk > 0 ) ? false : true,
    //     //     "isUpdating":            this.domain.selectedListRow.ipSetupPk > 0 ? true : false,
    //     };
    //     this.dataService.saveUpdateIpSetupRecord( params ).then( data =>{
    //         $log.info( "saveDataToDb result: ", data );
    //         if ( data.data.message && data.data.message != "NO_MODIFICATION_MADE" ) {
    //             this.warningMessage = data.data.message;
    //             angular.element( "#ipTypeParamsParentWarningModal" ).modal( "show" );
    //         } else {
    //             if(data.data.message == "NO_MODIFICATION_MADE"){
    //                 this.cancelEdit()
    //             }
    //             else{
    //                 this.domain.globalParamsGridData.unshift( data.data.ipSetup );
    //                 this.domain.currentIpGlobalParamsRecordIndex = 0;
    //                 this.domain.selectedListRow.isActive = "F";
    //                 this.setRecord( data.data.ipSetup );
    //             }
    //         }
    //     } );
    // }

    // removeHeadAndBodyTagsFromHTML ( memoText ) {
    //     let htmlText = memoText;
    //     $log.info( 'Original text :' + htmlText );
    //     let wrapped = $( "<div>" + htmlText + "</div>" );
    //     wrapped.find( "meta" ).remove();
    //     wrapped.find( "title" ).remove();
    //     memoText = wrapped.html();
    //     $log.info( 'Modified text with Head and Body removed :' + memoText );
    //     return memoText;
    // }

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
