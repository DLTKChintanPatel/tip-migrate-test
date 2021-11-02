// LINT_TAG 338C3CFE027C3C54DE52AA641C4BA1D0439714058A8F2D77B41B0E2DC576FAA4
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class IpGlobalParamsController extends ComponentController {
    constructor ( name, dataService, ipglobalparamsdomain, ipglobalparamsservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = ipglobalparamsdomain;
        this.Scope = $scope.vm;
        this.ipGlobalParamsScope = $scope;
        this.$state = $state;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.ipGlobalParamsService = ipglobalparamsservice;
        this.vari = this.dataService.returnLanguage();
        this.domain.allAttachmentBarSettings = [];
        this.hasSavedAttachmentBars = false;

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );
        if (!this.domain.isAqlListDataLoaded) {
            this.getAqlSampleListByPlanCode();
        }
        this.loadDefaultListsData();

        super.activate();
    }

    getAqlSampleListByPlanCode () {
        var deferred = this.$q.defer();
        if ( this.domain.selectedListRow && this.domain.selectedListRow.sampMthdDflt && this.domain.selectedListRow.businessUnit ) {
            let params = {
                "businessUnit": this.domain.selectedListRow.businessUnit,
                "planCode":     this.domain.selectedListRow.sampMthdDflt
            };
            this.dataService.getAqlSampleList( params ).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( "#riCommonCriteriaDetailWarningModal" ).modal( "show" );
                    deferred.reject();
                } else {
                    let initAqlArrayList = [];
                    for (let item of data.data.aqlSampleList) {
                        if (initAqlArrayList.indexOf(item.aql) == -1) {
                            initAqlArrayList.push(item.aql);
                        }
                    }
                    let index = 0;
                    this.domain.aqlArrayList = [];
                    for (let item of initAqlArrayList) {
                        this.domain.aqlArrayList.push({
                            "aql":   item,
                            "order": index++
                        });
                    }
                    deferred.resolve();
                }
                this.domain.isAqlListDataLoaded = true;
            } );
        }
        return deferred.promise;
    }

    loadDefaultListsData () {
        if (!this.domain.isDefaultListsLoaded) {
            this.domain.classCodeElementArrayList = [];
            this.classCodeList = [];
            this.methodList = [];
            this.domain.methodElementArrayList = [];
            this.levelList = [];
            this.domain.inspectionLevelList = [];
            this.autoLevelList = [];
            this.domain.autoLevelElementArrayList = [];
            let deferred = this.$q.defer();
            let params = {
                "appliesToModule":     "IP"
            };
            this.dataService.getDescriptionListsData(params).then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( "#ipGlobalParamsParentWarningModal" ).modal( "show" );
                    deferred.reject();
                } else {
                    this.classCodeList = data.data.classCodeList;
                    this.methodList = data.data.methodList;
                    this.levelList = data.data.inspectionLevelList;
                    // this.autoLevelList = angular.copy(data.data.autoInspectionList.filter(level => level.sampleType == 'AUTO'));
                    this.autoLevelList = data.data.autoInspectionList;

                    this.generateElementArrayFromObjects( this.classCodeList, this.domain.classCodeElementArrayList, "classification" );
                    this.generateElementArrayFromObjects( this.methodList, this.domain.methodElementArrayList, "planCode" );
                    this.generateElementArrayFromObjects( this.levelList, this.domain.inspectionLevelList, "inspectionLevel" );
                    this.generateElementArrayFromObjects( this.autoLevelList, this.domain.autoLevelElementArrayList, "autoLevel" );
                    deferred.resolve();
                }
                this.domain.isDefaultListsLoaded = true;
            } );
            return deferred.promise;
        }
    }

    generateElementArrayFromObjects ( objectArrayToBeConverted, resultElementArrayList, fieldName ) {
        if ( objectArrayToBeConverted ) {
            resultElementArrayList.length = 0;
            resultElementArrayList.push( "" );
            for ( let i = 0; i < objectArrayToBeConverted.length; i++ ) {
                resultElementArrayList.push( objectArrayToBeConverted[i][fieldName] );
            }
            resultElementArrayList.sort();
        }
    }

    // Navigation
    prevRecord () {
        $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentIpGlobalParamsRecordIndex > 0 ) {
                this.domain.currentIpGlobalParamsRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex] );
            }
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentIpGlobalParamsRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentIpGlobalParamsRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex] );
            }
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentIpGlobalParamsRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex] );
            }
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentIpGlobalParamsRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex] );
            }
        }
    }

    allowPrev() {
        return !this.domain.dataChanged && this.domain.currentGridResults && this.domain.currentGridResults.length && this.domain.currentIpGlobalParamsRecordIndex > 0;
    }

    allowNext() {
        return !this.domain.dataChanged && this.domain.currentGridResults && this.domain.currentGridResults.length && this.domain.currentIpGlobalParamsRecordIndex < (this.domain.currentGridResults.length - 1);
    }

    checkIfUnsavedDataAvailable () {
        if ( this.domain.dataChanged) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element( "#ipGlobalParamsParentWarningModal" ).modal( "show" );
            return true;
        }
        return false;
    }

    setRecord ( record ) {
        this.domain.selectedListRow = record;
        this.domain.selectedListRow.aqlDflt = parseFloat(this.domain.selectedListRow.aqlDflt);
        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
        this.domain.dataChanged = false;
        this.domain.saveDataDisable = true;
        this.domain.screenEditable = false;
        this.getAqlSampleListByPlanCode();
        this.ipGlobalParamsScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    dataChanged() {
        this.domain.dataChanged = true;
        this.domain.saveDataDisable = false;
    }

    cancelEdit() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.dataChanged = false;
            this.domain.saveDataDisable = true;
            this.domain.screenEditable = false;
            this.domain.selectedListRow = angular.copy(this.domain.originalRecord);
            this.ipGlobalParamsScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
        });
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

    createNewRevision() {
        if (this.domain.selectedListRow.isActive != 'T') {
            this.warningYesNoMessage =  this.vari[0].PREVIOUS_REVISION_WILL_REVERT_ALL_PARAMS_TO_MATCH_SETTINGS_OF_THE_HIGHLIGHTED_REVISION;
            angular.element( "#ipGlobalParamsYesNoParentWarningModal" ).modal( "show" );
            this.softWarningMessageClickYes = this.enableScreens;
        } else {
            this.enableScreens();
        }
    }

    enableScreens() {
        this.domain.originalRecord = (this.domain.selectedListRow) ? angular.copy(this.domain.selectedListRow) : null;
        this.dataChanged();
        this.domain.screenEditable = true;
        this.ipGlobalParamsScope.$broadcast( 'NAV_TO_ACTIVATION' );
        this.ipGlobalParamsScope.$broadcast( 'INITIATE_NEW_RECORD' );
    }

    saveRecord() {
        if (this.isNullOrEmpty(this.domain.selectedListRow.dfltKeyValue)) {
            this.warningMessage = this.getVariMessage("SUBSTITUTE_VALUE_TO_BE_USED_WHEN_PART_NUMBER_OPERATION_CODE_PROCESS_CODE_NULL_CAN_NOT_BE_BLANK");
            angular.element( "#ipGlobalParamsParentWarningModal" ).modal( "show" );
            if (!this.$state.current.name.includes("app.ipglobalparams.ipglobalparamsvalidation")) {
                this.$state.go("app.ipglobalparams.ipglobalparamsvalidation");
            }
            return;
        }
        this.warningYesNoMessage =  this.vari[0].DO_YOU_WISH_TO_IMPLEMENT_THESE_CHANGES_TO_IP_SETUP;
        angular.element( "#ipGlobalParamsYesNoParentWarningModal" ).modal( "show" );
        this.softWarningMessageClickYes = this.saveDataToDb;
    }

    saveDataToDb () {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            $log.info( "saveDataToDb" );
            this.domain.selectedListRow.commentText = this.removeHeadAndBodyTagsFromHTML( this.domain.selectedListRow.commentText );
            this.domain.selectedListRow.aqlDflt = parseFloat(this.domain.selectedListRow.aqlDflt);
            let params = {
                "ipSetup":      this.domain.selectedListRow,
                "businessUnit": this.domain.selectedListRow.businessUnit,
            //     "isCreating":           ( this.domain.selectedListRow.ipSetupPk != 0 && this.domain.selectedListRow.ipSetupPk > 0 ) ? false : true,
            //     "isUpdating":            this.domain.selectedListRow.ipSetupPk > 0 ? true : false,
            };
            this.dataService.saveUpdateIpSetupRecord( params ).then( data =>{
                $log.info( "saveDataToDb result: ", data );
                if ( data.data.message && data.data.message != "NO_MODIFICATION_MADE" ) {
                    this.warningMessage = data.data.message;
                    angular.element( "#ipGlobalParamsParentWarningModal" ).modal( "show" );
                } else {
                    if (data.data.message == "NO_MODIFICATION_MADE") {
                        this.cancelEdit();
                    } else {
                        //data.data.ipSetup.aqlDflt = `${data.data.ipSetup.aqlDflt}`;
                        this.domain.originalRecord.isActive = 'F';
                        this.domain.globalParamsGridData.unshift( data.data.ipSetup );
                        let index = this.domain.globalParamsGridData.findIndex(row => row.ipSetupPk == this.domain.selectedListRow.ipSetupPk && row.businessUnit == this.domain.selectedListRow.businessUnit);
                        if (index !== -1) {
                            this.domain.globalParamsGridData[index] = angular.copy(this.domain.originalRecord);
                        }
                        this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex] = angular.copy(this.domain.originalRecord);
                        this.domain.currentGridResults.unshift(data.data.ipSetup);
                        this.domain.currentIpGlobalParamsRecordIndex = 0;
                        this.domain.selectedListRow.isActive = "F";
                        this.setRecord( this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex] );
                    }
                }
            } );
        });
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

    cleanupHandlerEvent ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if ( this.domain.dataChanged && !super.getGoingToState().includes("ipglobalparams")) {
                    event.preventDefault();
                    this.parentScope.ipGlobalParamsScope.vm.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#ipGlobalParamsParentWarningModal' ).modal( 'show' );
                } else {
                    if (!this.hasSavedAttachmentBars) {
                        event.preventDefault();
                        let goingToState = super.getGoingToState();
                        let goingToStateParams = super.getGoingToStateParams();
                        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                            this.hasSavedAttachmentBars = true;
                            this.$state.go(goingToState, goingToStateParams);
                        });
                    } else {
                        this.hasSavedAttachmentBars = false;
                    }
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

export default IpGlobalParamsController;
