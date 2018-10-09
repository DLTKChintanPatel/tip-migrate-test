// LINT_TAG 802B402DD5FF87F64BE7903DFB8494BDC5F51E10D85D7E851587ECA05BA3A0C2
'use strict';
import ncProcessReportTypeController from '../ncProcessReportType.controller';

class ncProcessReportTypeGeneralController extends ncProcessReportTypeController {
    constructor(ncProcessReportTypeGeneralService, dataService, $state, ncprocessreporttypedomain, $stateParams, $q, $scope, $timeout) {
        super('ncProcessReportTypeGeneral', dataService, ncprocessreporttypedomain, ncProcessReportTypeGeneralService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = ncprocessreporttypedomain;
        this.ncProcessReportTypeGeneralService = ncProcessReportTypeGeneralService;

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if(this.domain.recordEdited){
            this.record = {};
            this.createRecord();
        }

        var self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );

        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = {};
            self.createRecord();
        } );

        $scope.$on( 'SAVE_DATA', function ( ) {
            if(self.record.ncRptType && self.record.ncRptType != ""){          
                if(self.record.ncRptTypeOrder && self.record.ncRptTypeOrder != ""){
                    self.saveData(self.record, "", false, "", false, "", false, "", false);

                }else{
                    self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_REPORT_SETUP_ORDER);
                    angular.element('#warningMess').modal('show');
                }
            }else{
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_REPORT_SETUP_TYPE);
                angular.element('#warningMess').modal('show');
            }
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );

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

    createRecord(){
        this.record = {
            businessUnit: this.userData.businessUnit,
            addPageHeader: "F",
            addPageFooter: "F",
            allowReportNew: "T",
            allowReportSpr: "T",
            allowReportWpd: "T",
            allowReportWca: "T",
            allowReportWd: "T",
            allowReportWa: "T",
            allowReportWcl: "T",
            allowReportCls: "T",
            allowReportVd: "T",
            defaultPopupCheckbox: "F",
            excludeProcessingDates: "F",
            groupReportBy: "S",
            ncRptIntExt: "I",
            ncEnableSupEmailDest: "F",
            printTaskPlanEnd: "F",
            reportIdType: "F",
            showActionHist: "F",
            showApprovals: "F",
            showAttention: "F",
            showAuthor: "F",
            showAuthTile: "F",
            showBlankWcl: "F",
            showBlankWa: "F",
            showBlankWd: "F",
            showBlankWca: "F",
            showCloseMtsn: "F",
            showCauseCa: "F",
            showClosure: "F",
            showCreatePre: "F",
            showDisposition: "F",
            showIdentification: "F",
            showIntroMtsn: "F",
            showInvestigationText: "F",
            showPartCost: "F",
            showReportTitle: "F",
            suppressSubassy: "F",
            pageHeaderMtsn: 0,
            pageFooterMtsn: 0,
            introMtsn: 0,
            closeMtsn: 0,
        }
    }
    
}

export default ncProcessReportTypeGeneralController;