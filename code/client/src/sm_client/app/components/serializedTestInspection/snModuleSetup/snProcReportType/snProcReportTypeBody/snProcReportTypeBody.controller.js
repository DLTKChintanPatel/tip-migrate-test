// LINT_TAG F8613AED6A21981D9A8CCBADD1B6672D55BA1F875A124DF2BABD6D69AA9691FE
'use strict';
import $log from 'hlog';
import SnProcReportTypeController from '../snProcReportType.controller';

class SnProcReportTypeBodyCommentsController extends SnProcReportTypeController {
    constructor(snProcReportTypeBodyService, dataService, $state, snprocreporttypedomain, $stateParams, $q, $scope, $location, $timeout) {
        super('snProcReportTypeBody', dataService, snprocreporttypedomain, snProcReportTypeBodyService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = snprocreporttypedomain;
        this.snProcReportTypeBodyService = snProcReportTypeBodyService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("snProcReportTypeBody tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });


        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event,arg){
            self.loadBodyTextData();
         });

        $scope.$on('RECORD_EDITABLE', function(event,arg){
            $('#footerText').attr('contenteditable',!self.isSnProcReportTypeViewOnly());
        });
        
        this.loadBodyTextData();

    }

    loadBodyTextData(){
        if(this.domain.selectedListRow){
            $('#footerText').attr('contenteditable', !this.isSnProcReportTypeViewOnly());
            let memoTextReqDto = {
                "moduleType": "SN",
                "rStatus": "A",
                "mtsn": this.domain.selectedListRow.pageFooterMtsn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };

            if (this.domain.selectedListRow.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.snProcReportTypeBodyService.getMemoText(memoTextReqDto)
                    .then(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this.footerText = data.memoHtml;
                            $("#footerText").html(this.footerText);
                            this.domain.selectedListRow.bodyText = this.footerText
                        }
                        else{
                            $("#footerText").html("");
                        }
                    });
            }
            else{
                $("#footerText").html("");
            }
        }
        else{
            $('#footerText').attr('contenteditable',false);
        }
    }

    snParamsAttachmentSaveEvent(attachmentGrp){
        this.domain.selectedListRow.attachmentGrp = attachmentGrp;
        this.dataModified()
    }

    textChanged(){
        this.domain.selectedListRow.bodyText = $("#footerText").html();
        this.domain.selectedListRow.isTextRevised = "T";
        this.dataModified();
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.selectedListRow.isTextRevised == "T") {
                    event.preventDefault();
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element( '#snProcReportTypeBodyWarningModal' ).modal( 'show' );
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

export default SnProcReportTypeBodyCommentsController;
