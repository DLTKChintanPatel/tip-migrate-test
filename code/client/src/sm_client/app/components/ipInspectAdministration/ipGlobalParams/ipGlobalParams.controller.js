// LINT_TAG CFE6CEE65CEF4B962D4F8B6ED9711068F3EA959AA59F03BBA3982BFF0A8BDC2F
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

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

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }
        let self = this;

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );
        if(!this.domain.isAqlListDataLoaded){
            this.getAqlSampleListByPlanCode();
        }
        this.loadDefaultListsData();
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
                    this.domain.aqlArrayList = [];
                    this.domain.aqlArrayList =  data.data.aqlSampleList;
                    deferred.resolve();
                }
                this.domain.isAqlListDataLoaded = true;
            } );
        }
        return deferred.promise;
    }

    loadDefaultListsData () {
        if(!this.domain.isDefaultListsLoaded){
            this.domain.classCodeElementArrayList = [];
            this.classCodeList = [];
            this.methodList = [];
            this.domain.methodElementArrayList = [];
            this.levelList = [];
            this.domain.inspectionLevelList = [];
            this.autoLevelList = [];
            this.domain.autoLevelElementArrayList = [];
            let deferred = this.$q.defer();
            this.dataService.getDescriptionListsData().then( data =>{
                if ( data.data.message ) {
                    this.warningMessage = data.data.message;
                    angular.element( "#ipGlobalParamsParentWarningModal" ).modal( "show" );
                    deferred.reject();
                } else {
                    this.classCodeList = data.data.classCodeList;
                    this.methodList = data.data.methodList;
                    this.levelList = data.data.inspectionLevelList;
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
        }
    }

    // Navigation
    prevRecord () {
        $log.info( 'prevRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentIpGlobalParamsRecordIndex > 0 ) {
                this.domain.currentIpGlobalParamsRecordIndex--;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex], this.Scope );
            }
        }
    }

    nextRecord () {
        $log.info( 'nextRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentIpGlobalParamsRecordIndex < this.domain.currentGridResults.length - 1 ) {
                this.domain.currentIpGlobalParamsRecordIndex++;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex], this.Scope );
            }
        }
    }

    firstRecord () {
        $log.info( 'firstRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentIpGlobalParamsRecordIndex = 0;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex], this.Scope );
            }
        }
    }

    lastRecord () {
        $log.info( 'lastRecord' );
        if ( !this.checkIfUnsavedDataAvailable() ) {
            if ( this.domain.currentGridResults && this.domain.currentGridResults.length > 1 ) {
                this.domain.currentIpGlobalParamsRecordIndex = this.domain.currentGridResults.length - 1;
                this.setRecord( this.domain.currentGridResults[this.domain.currentIpGlobalParamsRecordIndex], this.Scope );
            }
        }
    }

    checkIfUnsavedDataAvailable () {
        if ( this.domain.recordModfied) {
            this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
            angular.element( "#ipGlobalParamsParentWarningModal" ).modal( "show" );
            return true;
        }
        return false;
    }

    setRecord ( record, scope ) {
        this.domain.selectedListRow = record;
        this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
        this.domain.dataChanged = false;
        this.domain.saveDataDisable = true;
        this.ipGlobalParamsScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' );
    }

    dataChanged(){
        this.domain.dataChanged = true
        this.domain.saveDataDisable = false;
    }

    cancelEdit(){
        this.domain.saveDataDisable = true;
        this.domain.selectedListRow = angular.copy(this.domain.originalRecord);
        this.ipGlobalParamsScope.$broadcast( 'RECORD_CHANGED_OR_SAVED_OR_CANCELED' ); 
    }

    checkSaveDataFlag () {
        return this.domain.saveDataDisable;
    }

}

export default IpGlobalParamsController;
