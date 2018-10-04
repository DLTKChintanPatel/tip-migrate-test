// LINT_TAG 1A0D354ACEED85C56F777638F560D0CA3A9CFA612F797642C2413025BC2204EF
'use strict';
import $log from 'hlog';
import ncProcessReportTypeController from '../ncProcessReportType.controller';

class ncProcessReportTypeIntroductionController extends ncProcessReportTypeController {
    constructor(ncProcessReportTypeIntroductionService, dataService, $state, ncprocessreporttypedomain, $stateParams, $q, $scope, $timeout) {
        super('ncProcessReportTypeIntroduction', dataService, ncprocessreporttypedomain, ncProcessReportTypeIntroductionService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = ncprocessreporttypedomain;
        this.ncProcessReportTypeIntroductionService = ncProcessReportTypeIntroductionService;

        $( "#reportHeaderMemo" ).prop('contenteditable', false );
        $( "#introductionMemo" ).prop('contenteditable', false );

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.recordChange();
        }

        this.reportMemoText = "";
        this.introductionMemoText = "";

        var self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.recordChange();
        } );

        $scope.$on( 'SAVE_DATA', function ( ) {
            self.saveData(self.record, self.reportMemoText, self.headerEdited, self.introductionMemoText, self.introductionEdited, "", false, "", false);
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited && !self.domain.newRecord) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );

        $scope.$on('tip:logout', () => {
            $log.info("ncProcessReportTypeIntroduction tip:logout");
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

    recordChange(){
        this.record = angular.copy(this.domain.currentSelectedRecord);        

        if(this.domain.viewOnly || this.record.businessUnit != this.userData.businessUnit){
            $( "#reportHeaderMemo" ).prop('contenteditable', false );
            $( "#introductionMemo" ).prop('contenteditable', false );
        }else{
            $( "#reportHeaderMemo" ).prop('contenteditable', true );
            $( "#introductionMemo" ).prop('contenteditable', true );
        }

        this.headerEdited = false;
        this.introductionEdited = false;

        if(this.record.pageHeaderMtsn && this.record.pageHeaderMtsn > 0){
            let params = {
                rStatus: "A",
                mtsn: this.record.pageHeaderMtsn,
                moduleType: "NC",
                businessUnit: this.userData.businessUnit
            };
            this.dataService.getMemo( params )
                .then( data => {
                    $log.info( 'getMemo: ', data );
                    if ( data.data.message ) {
                        this.scope.$emit("SET_WARNING_MESS",data.data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.reportMemoText = data.data.memoHtml;
                    }
                } );
        }else{
            this.reportMemoText = "";
        }

        if(this.record.introMtsn && this.record.introMtsn > 0){
            let params = {
                rStatus: "A",
                mtsn: this.record.introMtsn,
                moduleType: "NC",
                businessUnit: this.userData.businessUnit
            };
            this.dataService.getMemo( params )
                .then( data => {
                    $log.info( 'getMemo: ', data );
                    if ( data.data.message ) {
                        this.scope.$emit("SET_WARNING_MESS",data.data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.introductionMemoText = data.data.memoHtml;
                    }
                } );
        }else{
            this.introductionMemoText = "";
        }
    }

    reportMemoEdit(){
        this.headerEdited = true;
        this.domain.recordIsEdited();
    }

    introductionMemoEdit(){
        this.introductionEdited = true;
        this.domain.recordIsEdited();
    }
    
}

export default ncProcessReportTypeIntroductionController;