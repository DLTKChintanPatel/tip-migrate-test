// LINT_TAG 104A2D7259006010A4BFB0CED1020B891AD5C790C4ECB3C6568621FD65F62139

import ComponentController from '../components.controller';
import { openApqSubscriptionPrompt } from './apqSubscription/apqSubscription.controller';

class AdvProductQualityController extends ComponentController {
    constructor ( name, dataService, advProductQualityDomain, advProductQualityService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super( name, dataService, $state, $q, $scope, advProductQualityDomain);
        this.domain = advProductQualityDomain;
        this.dataService = dataService;
        this.scope = $scope;
        this.vari = this.dataService.returnLanguage();
        this.advProductQualityService = advProductQualityService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.findFormLoaded = {};
        this.userData = this.dataService.getUser().getUserData();
        this.getApqAuxiliaryData();
    }

    drilldownAssignedTo() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.domain.getApqRecord().apqWhoResp, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    drilldownRevisedBy() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.domain.getApqRecord().whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    isEditingRecord() {
        //ToDO
        return false;
    }

    allowPrev() {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentApqRecordIndex > 0 );
    }

    allowNext() {
        return ( this.domain.currentGridResults && !this.isEditingRecord() && this.domain.currentApqRecordIndex < ( this.domain.currentGridResults.length - 1 ) );
    }

    canCreateApqRecord() {
        //ToDO
        return true;
    }

    canDeleteApqRecord() {
        //ToDO
        return true;
    }

    saveOrCancelEnabled() {
        //ToDO
        return true;
    }

    prevRecord () {
        this.navigateApqRecord ( -1 );
    }

    nextRecord () {
        this.navigateApqRecord ( 1 );
    }

    firstRecord () {
        this.navigateApqRecord ( 0 );
    }

    lastRecord () {
        this.navigateApqRecord( this.domain.currentGridResults.length );
    }

    createApqRecord() {
        //ToDO
    }

    deleteApqRecord() {
        //ToDO
    }

    saveChanges() {
        //ToDO
    }

    cancelChanges() {
        //ToDO
    }

    downloadReport() {
        //ToDO
    }

    navigateApqRecord ( indexMove ) {
        if ( this.domain.currentGridResults ) {
            if ( indexMove == 0 ) {
                this.selectApqGridRow( 0 );
            } else if ( indexMove >= this.domain.currentGridResults.length - 1 ) {
                this.selectApqGridRow( this.domain.currentGridResults.length - 1 );
            } else {
                this.selectApqGridRow( this.domain.currentApqRecordIndex + indexMove );
            }
        }
    }

    selectApqGridRow ( index ) {
        if ( index > -1 ) {
            if ( this.domain.getApqRecord() && this.domain.getApqRecord().apqsn > 0 ) {
                // todo
                // this.unlockApq( this.domain.getApqRecord().apqsn );
            }

            this.domain.currentApqRecordIndex = index;
            this.setCurrentRecord( this.domain.currentGridResults[this.domain.currentApqRecordIndex] );
        }
    }

    setCurrentRecord ( record ) {
        this.domain.selectedApqListRow = record;
        this.domain.setApqData({});
        this.getApqData( record )
            .then( data => {
                if ( data.message ) {
                    this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if ( data.apqRecord ) {
                    this.domain.setApqData(data);
                    this.scope.$broadcast( 'APQ_RECORD_CHANGED' );
                }
            } );
    }

    showMessageBox(message, option) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), option);
    }

    getApqData(record) {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "apqsn":        record.apqsn,
        };
        return this.advProductQualityService.getApqData( params ).then( result => result );
    }

    navigateToIdentification () {
        // TODO
        // this.$state.go( 'app.correctiveaction.caidentification', {} );
    }

    getApqAuxiliaryData () {
        if ( this.objectIsEmpty(this.domain.apqPwadmin) ) {
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.advProductQualityService.getApqAuxiliaryData(params)
                .then(data => {
                    if (data.message) {
                        this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.apqPwadmin) {
                            this.domain.apqPwadmin = data.apqPwadmin;
                            this.scope.$broadcast( 'APQPWADMIN_LOADED' );
                        }
                    }
                });
        } else {
            this.scope.$broadcast( 'APQPWADMIN_LOADED' );
        }
    }

    subscriptionEnabled () {
        return this.domain.getApqRecord() && this.domain.getApqRecord().apqsn && this.domain.apqPwadmin && (this.domain.apqPwadmin.allowSubscribeOwnLogin === 'T' || this.domain.apqPwadmin.allowSubscribeAllLogin === 'T');
    }

    openSubscriptionPromp() {
        this.findFormLoaded.subscriptionPrompt = true;
        let params = {
            "apqsn":                  this.domain.getApqRecord().apqsn,
            "allowSubscribeOwnLogin": this.domain.apqPwadmin.allowSubscribeOwnLogin,
            "allowSubscribeAllLogin": this.domain.apqPwadmin.allowSubscribeAllLogin
        };
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            openApqSubscriptionPrompt(params);
        }, 0);
    }
}

export default AdvProductQualityController;
