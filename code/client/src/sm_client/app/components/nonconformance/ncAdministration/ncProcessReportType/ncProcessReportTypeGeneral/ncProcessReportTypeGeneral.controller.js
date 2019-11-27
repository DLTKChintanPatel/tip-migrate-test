// LINT_TAG 2BC5DEF3A6049F534970CE3EC621A69B9AD6560A3E6CEB486C9AB2592B9D614
'use strict';
import $log from 'hlog';
import ncProcessReportTypeController from '../ncProcessReportType.controller';

class ncProcessReportTypeGeneralController extends ncProcessReportTypeController {
    constructor(ncProcessReportTypeGeneralService, dataService, $state, ncprocessreporttypedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('ncProcessReportTypeGeneral', dataService, ncprocessreporttypedomain, ncProcessReportTypeGeneralService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = ncprocessreporttypedomain;
        this.ncProcessReportTypeGeneralService = ncProcessReportTypeGeneralService;

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecord);
        }

        // if(this.domain.recordEdited){
        //     this.record = {};
        //     this.createRecord();
        // }

        var self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.domain.currentSelectedRecord = angular.copy(self.domain.currentSelectedRecord);
        } );

        $scope.$on( 'CREATE_DATA', function ( ) {
            // self.record = {};
            // self.createRecord();
        } );

        $scope.$on( 'SAVE_DATA', function ( ) {
            if(self.domain.currentSelectedRecord.ncRptType && self.domain.currentSelectedRecord.ncRptType != ""){          
                if(self.domain.currentSelectedRecord.ncRptTypeOrder && self.domain.currentSelectedRecord.ncRptTypeOrder != ""){
                    // self.saveData(self.domain.currentSelectedRecord, "", false, "", false, "", false, "", false);
                    self.saveData(self.domain.currentSelectedRecord,self.domain.currentSelectedRecord.reportMemoText, self.domain.currentSelectedRecord.headerEdited, self.domain.currentSelectedRecord.introductionMemoText, self.domain.currentSelectedRecord.introductionEdited, self.domain.currentSelectedRecord.closingMemoText, self.domain.currentSelectedRecord.closingEdited, self.domain.currentSelectedRecord.reportFooterMemoText, self.domain.currentSelectedRecord.footerEdited );
                }else{
                    self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_REPORT_SETUP_ORDER);
                    angular.element('#warningMess').modal('show');
                }
            }else{
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_REPORT_SETUP_TYPE);
                angular.element('#warningMess').modal('show');
            }
        } );

        // $scope.$on( '$stateChangeStart', function ( event ) {
        //     if ( self.domain.recordEdited ) {
        //         event.preventDefault();
        //         self.scope.$emit("SET_WARNING_MESS",self.vari[0].SAVE_DATA_WARNING);
        //         angular.element('#warningMess').modal('show');
        //     }
        //     // transitionTo() promise will be rejected with
        //     // a 'transition prevented' error
        // } );

        $scope.$on('tip:logout', () => {
            $log.info("ncProcessReportTypeGeneral tip:logout");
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
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                let goingToState = super.getGoingToState();
                if (this.domain.recordEdited && (goingToState.includes("app.ncprocessreporttype.ncprocessreporttypelist") || !goingToState.includes("app.ncprocessreporttype"))) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    // createRecord(){
    //     this.domain.currentSelectedRecord = {
    //         businessUnit: this.userData.businessUnit,
    //         addPageHeader: "F",
    //         addPageFooter: "F",
    //         allowReportNew: "T",
    //         allowReportSpr: "T",
    //         allowReportWpd: "T",
    //         allowReportWca: "T",
    //         allowReportWd: "T",
    //         allowReportWa: "T",
    //         allowReportWcl: "T",
    //         allowReportCls: "T",
    //         allowReportVd: "T",
    //         defaultPopupCheckbox: "F",
    //         excludeProcessingDates: "F",
    //         groupReportBy: "S",
    //         ncRptIntExt: "I",
    //         ncEnableSupEmailDest: "F",
    //         printTaskPlanEnd: "F",
    //         reportIdType: "F",
    //         showActionHist: "F",
    //         showApprovals: "F",
    //         showAttention: "F",
    //         showAuthor: "F",
    //         showAuthTile: "F",
    //         showBlankWcl: "F",
    //         showBlankWa: "F",
    //         showBlankWd: "F",
    //         showBlankWca: "F",
    //         showCloseMtsn: "F",
    //         showCauseCa: "F",
    //         showClosure: "F",
    //         showCreatePre: "F",
    //         showDisposition: "F",
    //         showIdentification: "F",
    //         showIntroMtsn: "F",
    //         showInvestigationText: "F",
    //         showPartCost: "F",
    //         showReportTitle: "F",
    //         suppressSubassy: "F",
    //         pageHeaderMtsn: 0,
    //         pageFooterMtsn: 0,
    //         introMtsn: 0,
    //         closeMtsn: 0,
    //     }
    // }
    
}

export default ncProcessReportTypeGeneralController;