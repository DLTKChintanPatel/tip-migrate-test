// // LINT_TAG 7CEC76CA9AD314146E7425B8691434236177C95EDD67F4EA85D56E2FDBDF49A9
// 'use strict';
// import $log from 'hlog';
// import ShopFloorExecutionController from '../shopFloorExecution.controller';
//
// class SfeOperationNotesController extends ShopFloorExecutionController {
//     constructor ( sfeOperationNotesService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout, tcDetailService, notificationService) {
//         super( 'sfeOperationNotes', dataService, shopfloorexecutiondomain, sfeOperationNotesService, $state, $stateParams, $q, $scope, $timeout, tcDetailService, notificationService);
//
//         this.operationNotesService = sfeOperationNotesService;
//         this.isReadOnly = this.domain.currentOperationInfo.isOperationReadOnly;
//
//         this.domain.operationNotes = null;
//
//         this.domain.operationAttachSettings = {
//             "isViewOnly":          true,
//             "moduleType":          "SN",
//             "canInsertAttachment": false,
//             "maxAttachmentSize":   0,
//             "allowProprietary":    false,
//             "canShowProprietary":  false,
//             "businessUnit":        "",
//             "attachmentGrp":       0,
//             "viewingDoc":          false
//         };
//
//         this.domain.tabSaved = true;
//
//         this.activate();
//
//         $scope.$on( 'tip:logout', ( event ) => {
//             $log.info( "sfe opNotes tip:logout" );
//             this.removeOrAddListeners( false );
//             var doLogout = this.cleanup( "tip:logout" );
//             if ( angular.isUndefined( doLogout ) ) {
//                 doLogout = true;
//             }
//             if ( doLogout ) {
//                 this.logout( true );
//             } else {
//                 this.springlogout();
//             }
//         } );
//
//         this.domain.tab = 'OPN';
//
//         var self = this;
//         $scope.$on( 'LOAD_OPERATIONS', function ( event, arg ) {
//             self.getOperationNotesData();
//         } );
//
//         $scope.$on( 'OPERATION_CHANGED', function ( event, arg ) {
//             self.getOperationNotesData();
//         } );
//
//         if ( !this.vari ) {
//             $scope.$on( 'LANGUAGE_READY', function () {
//                 self.vari = self.dataService.returnLanguage();
//             } );
//         }
//
//         this.domain.fullScreenDisable = true;
//     }
//
//     activate () {
//         super.activate();
//         // if(this.domain.getSfeOperationNotesData() != null){
//         //    this.operationNotes = this.domain.getSfeOperationNotesData();
//         // }else{
//         this.domain.tabSaved = true;
//         this.getOperationNotesData();
//         // };
//     }
//
//     getOperationNotesData () {
//         if ( this.domain.currentOperationInfo.woOperationStepRecord ) {
//             let request = {
//                 "stepSn":       this.domain.currentOperationInfo.woOperationStepRecord.stepSn,
//                 "businessUnit": this.domain.currentOperationInfo.woOperationStepRecord.businessUnit
//             };
//
//             this.operationNotesService.getOperationNotes( request )
//                 .then( data => {
//                     $log.info( 'Received: ', data );
//                     if ( data.message && data.messageType == 'ERROR' ) {
//                         self.$state.go( 'error', { "data": data.message } );
//                     } else {
//                         this.domain.operationNotes = data;
//                         this.domain.setSfeOperationNotesData( data );
//                     }
//                 } );
//         }
//     }
//
//     saveOperationData () {
//         let request = {
//             "stepSn":       this.domain.currentOperationInfo.woOperationStepRecord.stepSn,
//             "text":         this.domain.operationNotes.text,
//             "businessUnit": this.userData.businessUnit
//         };
//
//         this.operationNotesService.updateOperationNotes( request )
//             .then( data => {
//                 $log.info( 'Received: ', data );
//                 if ( data.message && data.messageType == 'ERROR' ) {
//                     self.$state.go( 'error', { "data": data.message } );
//                 } else {
//                     this.domain.operationNotes = data;
//                     this.domain.setSfeOperationNotesData( data );
//                     this.domain.tabSaved = true;
//                 }
//             } );
//     }
//
//     cleanup ( eventType, event ) {
//         $log.info( "cleanup eventType =" + eventType );
//         var doLogout = true;
//         if ( this.domain.operationNotes ) {
//             switch ( eventType ) {
//                 case "stateChange":
//                     super.cleanup();
//                     $log.info( "goingtostate=", super.getGoingToState() );
//                     if ( !this.domain.tabSaved ) {
//                         this.warningMessage = this.vari[0].OPERATION_NOTES_MODIFIED;
//                         angular.element( "#warningModalOperationNotes" ).modal( "show" );
//                         event.preventDefault();
//                     }
//
//                     doLogout = false;
//                     break;
//                 case "tip:download":
//                     doLogout = false;
//                     break;
//                 case "unloadHandler":
//                     super.cleanup("unloadHandler");
//                     break;
//                 case "tip:logout":
//                     $log.info( "unloadHandler" );
//                     super.cleanup();
//                     if ( !this.domain.tabSaved ) {
//                         this.warningMessage = this.vari[0].OPERATION_NOTES_MODIFIED;
//                         angular.element( "#warningModalOperationNotes" ).modal( "show" );
//                         event.preventDefault();
//                     }
//                     doLogout = false;
//                     break;
//             }
//         }
//         return doLogout;
//     }
//
//     warningModalOperationNotesclickOK () {
//         this.saveOperationData();
//     }
// }
//
// export default SfeOperationNotesController;
