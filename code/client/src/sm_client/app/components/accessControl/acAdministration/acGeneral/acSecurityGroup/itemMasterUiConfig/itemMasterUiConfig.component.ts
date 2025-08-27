// LINT_TAG 5B0C8D6CA356B416A2B30A9FD6D687DB8DB64678637E1A63133CCB217CBE1B0B
'use strict';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../../../sharedTools/tipSharedService.service';
import BaseComponentController from '../../../../../baseComponent.controller';
import MessageDialogBoxService from '../../../../../messageDialogBox/messageDialogBox.service';
import { AcSecurityGroupDomain } from '../acSecurityGroup.domain';
import { AcSecurityGroupService } from '../acSecurityGroup.service';
import { ItemMasterUiConfigDomain } from './itemMasterUiConfig.domain';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { LanguageOptionsComponent } from 'src/sm_client/app/components/common/languageOptionsAngular/languageOptions.component';

@Component({
    selector: 'item-master-ui-config',
    templateUrl: './itemMasterUiConfig.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        LanguageOptionsComponent
    ],    
})
export class ItemMasterUiConfigComponent extends BaseComponentController implements OnInit, OnDestroy{
    acSecurityGroupDomain: AcSecurityGroupDomain;
    itemmasteruiconfigdomain: ItemMasterUiConfigDomain;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    domain: AcSecurityGroupDomain;
    languageOptionClassName: string;

    constructor(acSecurityGroupService : AcSecurityGroupService, angularDataService: AngularDataService, acSecurityGroupDomain: AcSecurityGroupDomain, navigationService: NavigationService, tipSharedService: TipSharedService, itemmasteruiconfigdomain: ItemMasterUiConfigDomain){
        super("acSecurityGroupItemMaster", angularDataService, navigationService, acSecurityGroupDomain,  tipSharedService);
        this.domain = acSecurityGroupDomain;
        this.acSecurityGroupDomain = acSecurityGroupDomain;
        this.itemmasteruiconfigdomain = itemmasteruiconfigdomain;
        this.angularDataService = angularDataService;
        // this.itemmasteruiconfigservice = itemmasteruiconfigservice;
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.itemmasteruiconfigdomain.securityGroupRecord = this.acSecurityGroupDomain.currentSelectedRecord;
        this.itemmasteruiconfigdomain.securityGroup = this.acSecurityGroupDomain.currentSelectedRecord.securityGroup;
        this.itemmasteruiconfigdomain.setUiConfig(null);
        this.itemmasteruiconfigdomain.viewOnly = this.acSecurityGroupDomain.viewOnly;

        if ( !this.vari ) {
            this.initLanguage();
        }

        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });

        this.subscribeToEventQueueService(this.domain, 'RECORD_CHANGED', () => {
            this.itemmasteruiconfigdomain.securityGroup = this.acSecurityGroupDomain.currentSelectedRecord.securityGroup;
            this.getUiConfig();
        });

        this.subscribeToEventQueueService(this.domain, 'SAVE_DATA', () => {
            this.saveData();
        });

        this.subscribeToEventQueueService(this.itemmasteruiconfigdomain, 'ITEM_MASTER_UI_CONFIG_EDITED', () => {
            if (this.itemmasteruiconfigdomain.securityGroup) {
                this.dataModified();
            }
        });

        // this.getNcProcessReportTypeList();

        this.getUiConfig();
    }

    ngOnDestroy(): void {
        super.onDestroy();
        this.languageOptionClassName = "pull-right form-inline;"
    }

    ngOnInit(): void {
        super.onInit();
    }

    // focusIntegrationModuleField(id) {
    //     if (this.$state.current.name == 'app.nctypesetup.nctypesetupintegration.module') {
    //         setTimeout(() => {
    //             $(`#${id}`).focus();
    //         }, 100);
    //     } else {
    //         this.navigationService.goToState('app.nctypesetup.nctypesetupintegration.module', { "focusId": id });
    //     }
    // }

    getUiConfig () {
        let params = {
            "securityGroup": this.acSecurityGroupDomain.currentSelectedRecord.securityGroup
        };
        this.angularDataService.getItemMasterUiConfig(params).pipe(map(response => response.body )).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.itemmasteruiconfigdomain.setUiConfig(data.itemMasterUiConfig);
                this.itemmasteruiconfigdomain.dispatchEvent('UPDATE_UI_CONFIG');
            }
        });
    }

    // save data
    saveData() {
        let uiConfigReq:any = {};
        // this.setCommentTextInReqObj(uiConfigReq);
        // // this.scope.$broadcast('SAVE_DATA');

        if ( !this.itemmasteruiconfigdomain.uiConfig.acItemMasterUiConfigPk) {
        // if (!this.itemmasteruiconfigdomain.uiConfig.typeCode || this.itemmasteruiconfigdomain.uiConfig.typeCode.length < 2) {
            //     this.warningMessage = this.vari[0].PLEASE_ENTER_VALID_NC_TYPE;
            //     angular.element("#parentWarningMess").modal("show");
            //     this.preventWarningMessageClickOk = function() {
            //         setTimeout( function () {
            //             $("#uiConfigFld").focus();
            //         }, 300 );
            //     };
            //     return;
            // } else if (!this.validateDispositionForce()) {
            //     return;
            // }
            uiConfigReq = this.itemmasteruiconfigdomain.uiConfig;
            uiConfigReq.acItemMasterUiConfigPk = this.itemmasteruiconfigdomain.uiConfig.acItemMasterUiConfigPk ? this.itemmasteruiconfigdomain.uiConfig.acItemMasterUiConfigPk : 0;
        } else {
            // if (!this.validateDispositionForce()) {
            //     return;
            // }
            uiConfigReq.acItemMasterUiConfigPk = this.itemmasteruiconfigdomain.uiConfig.acItemMasterUiConfigPk ? this.itemmasteruiconfigdomain.uiConfig.acItemMasterUiConfigPk : 0;
            // uiConfigReq.typeCode = this.itemmasteruiconfigdomain.uiConfig.typeCode;
            uiConfigReq.uiConfigRev = this.itemmasteruiconfigdomain.uiConfig.uiConfigRev;

            // uiConfigReq.notiTempltWarnUser = this.itemmasteruiconfigdomain.uiConfig.notiTempltWarnUser;
            // uiConfigReq.notiTempltEscalation = this.itemmasteruiconfigdomain.uiConfig.notiTempltEscalation;
            // uiConfigReq.notiTempltAssigned = this.itemmasteruiconfigdomain.uiConfig.notiTempltAssigned;
            // uiConfigReq.notiTempltApproved = this.itemmasteruiconfigdomain.uiConfig.notiTempltApproved;
            // uiConfigReq.notiTempltTaskCompleted = this.itemmasteruiconfigdomain.uiConfig.notiTempltTaskCompleted;
            // uiConfigReq.notiTempltReassigned = this.itemmasteruiconfigdomain.uiConfig.notiTempltReassigned;
            // uiConfigReq.useEmailForNc = this.itemmasteruiconfigdomain.uiConfig.useEmailForNc;

            for (var prop in this.itemmasteruiconfigdomain.uiConfig) {
                //if (this.itemmasteruiconfigdomain.uiConfig[prop] != this.itemmasteruiconfigdomain.originalUiConfig[prop] ) {
                uiConfigReq[prop] = this.itemmasteruiconfigdomain.uiConfig[prop];
                // }
            }
        }

        uiConfigReq.securityGroup = this.acSecurityGroupDomain.currentSelectedRecord.securityGroup;

        // if (uiConfigReq.invokeTraceControl != 'N' && uiConfigReq.promptForTraceability != 'T') {
        //     this.warningMessage = this.getVariMessage('TRACEABILITY_PROMPT_REQUIRED_WHEN_ITEM_MASTER_TRACEABILITY_ENABLED');
        //     angular.element('#parentWarningMess').modal('show');
        //     this.preventWarningMessageClickOk = () => {
        //         this.focusIntegrationModuleField('promptForTraceability');
        //     };
        //     return;
        // }

        let params = {
            "itemMasterUiConfig": uiConfigReq,
        };
        this.angularDataService.updateItemMasterUiConfig(params).pipe(map(response => response.body )).subscribe(data =>{
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            // if (data.data.message == "NC_TYPE_EXIST") {
            //     this.warningMessage = this.vari[0].NC_TYPE_EXIST;
            //     angular.element("#parentWarningMess").modal("show");
            //     this.preventWarningMessageClickOk = null;
            // } else if (data.data.message == "NC_TYPE_HIST_EXIST") {
            //     this.warningYesNoMessage = this.vari[0].NC_TYPE_HIST_EXIST;
            //     angular.element("#warningMessYesNo").modal("show");
            //     this.typeHist = data.data.uiConfigHist;
            //     this.itemmasteruiconfigdomain.uiConfig.uiConfigRev = this.typeHist.uiConfigRev;
            //     this.clickWarningYes = this.setHistoryToData;
            //     this.clickWarningNo = this.saveData;
            // } else if (data.data.message) {
            //     this.warningMessage = data.data.message;
            //     angular.element("#parentWarningMess").modal("show");
            //     this.preventWarningMessageClickOk = null;
            } else {
                if (data.itemMasterUiConfig) {
                    // this.useHistory = false;
                    this.itemmasteruiconfigdomain.uiConfig = data.itemMasterUiConfig;
                    // this.itemmasteruiconfigdomain.uiConfig.isCommentRevised = "F";
                    // this.itemmasteruiconfigdomain.uiConfig.isAttachmentModified = "F";
                    // this.itemmasteruiconfigdomain.uiConfig.commentText = "";
                    this.itemmasteruiconfigdomain.originalUiConfig = lodash.cloneDeep(this.itemmasteruiconfigdomain.uiConfig);
                    // if ( !params.newUiConfig ) {
                    //     this.itemmasteruiconfigdomain.uiConfigListGridData[this.itemmasteruiconfigdomain.currentRecordIndex] = data.data.uiConfig;
                    // } else {
                    //     this.itemmasteruiconfigdomain.uiConfigListGridData.push( data.data.uiConfig );
                    //     this.itemmasteruiconfigdomain.currentRecordIndex = this.itemmasteruiconfigdomain.uiConfigListGridData.length - 1;
                    // }
                    this.acSecurityGroupDomain.recordEdited = false;
                    this.acSecurityGroupDomain.saveDataDisable = true;
                    this.itemmasteruiconfigdomain.dispatchEvent('SAVE_CONFIGURATION');
                    this.itemmasteruiconfigdomain.uiConfigEdited = false;
                }
            }
        });
    }

    // cancelData() {
    //     this.itemmasteruiconfigdomain.resetUiConfig(this.userData);
    //     this.scope.$broadcast('CANCEL_DATA');
    // }

    // createNewUiConfig() {
    //     this.itemmasteruiconfigdomain.setDefaults(this.userData);
    //     this.dataModified();
    //     this.navigationService.goToState( 'app.nctypesetup.nctypesetupactivation.general', { "focus": "uiConfigFld" }, { "reload": 'app.nctypesetup.nctypesetupactivation.general' });
    // }

    // deleteRecord() {
    //     if (this.itemmasteruiconfigdomain.uiConfig && this.itemmasteruiconfigdomain.uiConfig.acItemMasterUiConfigPk > 0) {
    //         this.warningYesNoMessage = this.vari[0].DELETE_RECORD_CONFIRM;
    //         angular.element( "#warningMessYesNo" ).modal( "show" );
    //         this.clickWarningYes = this.deleteUiConfig;
    //         this.clickWarningNo = null;
    //     }
    // }

    // deleteUiConfig() {
    //     // this.scope.$broadcast('DELETE_NC_TYPE');
    //     let params = {
    //         "businessUnit": this.itemmasteruiconfigdomain.uiConfig.businessUnit,
    //         "typeCode":     this.itemmasteruiconfigdomain.uiConfig.typeCode,
    //     };
    //     this.angularDataService.deleteUiConfig(params).then(data =>{
    //         if (data.data.message) {
    //             if (data.data.message == "NC_TYPE_NOT_FOUND") {
    //                 this.warningMessage = this.vari[0][data.data.message];
    //             } else if (data.data.message.includes("NC_TYPE:")) {
    //                 this.warningMessage = this.vari[0].NC_TYPE_IS_CHILD_DOC_TYPE;
    //                 this.warningMessage = this.warningMessage.replace( "%1%", data.data.message );
    //                 this.warningMessage = this.warningMessage.replace( "NC_TYPE:", "" );
    //             } else {
    //                 this.warningMessage = data.data.message;
    //             }
    //             angular.element("#parentWarningMess").modal("show");
    //             this.preventWarningMessageClickOk = null;
    //         } else {
    //             if ( this.itemmasteruiconfigdomain.uiConfigListGridData && this.itemmasteruiconfigdomain.uiConfigListGridData.length > 0 ) {
    //                 let rowIndex = this.itemmasteruiconfigdomain.uiConfigListGridData.indexOf( this.itemmasteruiconfigdomain.uiConfig );
    //                 if ( rowIndex > -1 ) {
    //                     this.itemmasteruiconfigdomain.uiConfigListGridData.splice( rowIndex, 1 );
    //                 }
    //                 this.itemmasteruiconfigdomain.uiConfig = null;
    //                 this.navigationService.goToState( 'app.nctypesetup.nctypesetupnctypelist', {}, { "reload": 'app.nctypesetup.nctypesetupnctypelist' });
    //             }
    //         }
    //     });
    // }

    // prevRecord() {
    //     if (this.itemmasteruiconfigdomain.originalGridData && this.itemmasteruiconfigdomain.originalGridData.length > 1 && this.itemmasteruiconfigdomain.currentRecordIndex > 0) {
    //         this.itemmasteruiconfigdomain.currentRecordIndex--;
    //         this.setRecord(this.itemmasteruiconfigdomain.originalGridData[this.itemmasteruiconfigdomain.currentRecordIndex]);
    //     }
    // }

    // nextRecord() {
    //     if (this.itemmasteruiconfigdomain.originalGridData && this.itemmasteruiconfigdomain.originalGridData.length > 1 && this.itemmasteruiconfigdomain.currentRecordIndex < this.itemmasteruiconfigdomain.originalGridData.length - 1) {
    //         this.itemmasteruiconfigdomain.currentRecordIndex++;
    //         this.setRecord(this.itemmasteruiconfigdomain.originalGridData[this.itemmasteruiconfigdomain.currentRecordIndex]);
    //     }
    // }

    // firstRecord() {
    //     if (this.itemmasteruiconfigdomain.originalGridData && this.itemmasteruiconfigdomain.originalGridData.length > 1) {
    //         this.itemmasteruiconfigdomain.currentRecordIndex = 0;
    //         this.setRecord(this.itemmasteruiconfigdomain.originalGridData[this.itemmasteruiconfigdomain.currentRecordIndex]);
    //     }
    // }

    // lastRecord() {
    //     if (this.itemmasteruiconfigdomain.originalGridData && this.itemmasteruiconfigdomain.originalGridData.length > 1) {
    //         this.itemmasteruiconfigdomain.currentRecordIndex = this.itemmasteruiconfigdomain.originalGridData.length - 1;
    //         this.setRecord(this.itemmasteruiconfigdomain.originalGridData[this.itemmasteruiconfigdomain.currentRecordIndex]);
    //     }
    // }

    // setRecord(record) {
    //     this.itemmasteruiconfigdomain.uiConfig = record;
    //     this.itemmasteruiconfigdomain.uiConfigOriginal = angular.copy(this.itemmasteruiconfigdomain.uiConfig);
    //     this.itemmasteruiconfigdomain.originalUiConfig = angular.copy(this.itemmasteruiconfigdomain.uiConfig);
    //     this.scope.$broadcast('RECORD_CHANGED');
    // }

    // allowPrev () {
    //     return ( this.itemmasteruiconfigdomain.originalGridData && this.itemmasteruiconfigdomain.saveDataDisable && this.itemmasteruiconfigdomain.currentRecordIndex > 0 ) ? true : false;
    // }

    // allowNext () {
    //     return ( this.itemmasteruiconfigdomain.originalGridData && this.itemmasteruiconfigdomain.saveDataDisable && this.itemmasteruiconfigdomain.currentRecordIndex < ( this.itemmasteruiconfigdomain.originalGridData.length - 1 ) ) ? true : false;
    // }

    dataModified() {
        this.itemmasteruiconfigdomain.uiConfigEdited = true;
        this.acSecurityGroupDomain.recordEdited = true;
        this.acSecurityGroupDomain.saveDataDisable = false;
    }

    // getNcProcessReportTypeList() {
    //     if (this.itemmasteruiconfigdomain.uiConfig && this.itemmasteruiconfigdomain.uiConfig.typeCode) {
    //         let params = {
    //             "businessUnit": this.itemmasteruiconfigdomain.uiConfig.businessUnit
    //         };
    //         this.angularDataService.getNcProcessReportTypeRecordsList(params).then(data =>{
    //             if (data.data.message) {
    //                 this.warningMessage = data.data.message;
    //                 angular.element( "#parentWarningMess" ).modal( "show" );
    //                 this.preventWarningMessageClickOk = null;
    //             } else {
    //                 this.itemmasteruiconfigdomain.processReportList = data.data.processReportList ? data.data.processReportList :  [];
    //             }
    //         });
    //     }
    // }

    // setHistoryToData() {
    //     this.useHistory = true;
    //     this.saveData();
    // }

    // isUiConfigModuleViewOnly() {
    //     if (this.itemmasteruiconfigdomain.uiConfig.acItemMasterUiConfigPk != 0 && this.itemmasteruiconfigdomain.saveDataDisable == true) {
    //         if (this.itemmasteruiconfigdomain.accessType != "E" || this.itemmasteruiconfigdomain.uiConfig.businessUnit != this.userData.businessUnit) {
    //             this.itemmasteruiconfigdomain.screenIsViewOnly = true;
    //             this.itemmasteruiconfigdomain.createNewDisable = true;
    //             this.itemmasteruiconfigdomain.deleteDisable = true;
    //             this.itemmasteruiconfigdomain.saveDataDisable = true;
    //             return true;
    //         } else {
    //             this.itemmasteruiconfigdomain.createNewDisable = false;
    //             this.itemmasteruiconfigdomain.deleteDisable = false;
    //             this.itemmasteruiconfigdomain.saveDataDisable = true;
    //             this.itemmasteruiconfigdomain.screenIsViewOnly = false;
    //             return false;
    //         }
    //     } else {
    //         this.itemmasteruiconfigdomain.screenIsViewOnly = false;
    //         return false;
    //     }
    // }

    // removeHeadAndBodyTagsFromHTML ( memoText ) {
    //     if (memoText) {
    //         let htmlText = memoText;
    //         $log.info( 'Original text :' + htmlText );
    //         let wrapped = $( "<div>" + htmlText + "</div>" );
    //         wrapped.find( "meta" ).remove();
    //         wrapped.find( "title" ).remove();
    //         memoText = wrapped.html();
    //         $log.info( 'Modified text with Head and Body removed :' + memoText );
    //         return memoText;
    //     } else {
    //         return memoText;
    //     }
    // }

    // setCommentTextInReqObj(uiConfigReq) {
    //     uiConfigReq.isCommentRevised = this.itemmasteruiconfigdomain.uiConfig.isCommentRevised;
    //     if (this.itemmasteruiconfigdomain.uiConfig && this.itemmasteruiconfigdomain.uiConfig.isCommentRevised == "T") {
    //         uiConfigReq.commentText = this.removeHeadAndBodyTagsFromHTML(this.itemmasteruiconfigdomain.uiConfig.commentText);
    //     }
    // }

    // checkGoingIsTotallyNewState () {
    //     let goingToState = super.getGoingToState();
    //     if ( !goingToState.includes("app.nctypesetup")) {
    //         return true;
    //     }
    //     return false;
    // }

    // validateDispositionForce() {
    //     if (this.itemmasteruiconfigdomain.uiConfig.fillDisNew == "T" || this.itemmasteruiconfigdomain.uiConfig.fillDisWpd == "T" ||
    //         this.itemmasteruiconfigdomain.uiConfig.fillDisSpr == "T" || this.itemmasteruiconfigdomain.uiConfig.fillDisWd == "T") {
    //         return true;
    //     }
    //     this.warningMessage = this.vari[0].DISPOSITION_CODE_REQUIRED;
    //     angular.element("#parentWarningMess").modal("show");
    //     this.preventWarningMessageClickOk = function() {
    //         this.navigationService.goToState( 'app.nctypesetup.nctypesetupcodeusage.force');
    //     };
    //     return false;
    // }
}

