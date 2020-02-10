// LINT_TAG 70C8AB4015AA71CFB89A6C521F9DBF05DAE27E06F8EF39A4A6BE56F5CE4F1F27
'use strict';
import $log from 'hlog';
import ncProcessReportTypeController from '../ncProcessReportType.controller';
import { openZoomMemoForm } from '../../../../common/zoomMemoForm/zoomMemoForm.controller';

class ncProcessReportTypeBodyController extends ncProcessReportTypeController {
    constructor(ncProcessReportTypeBodyService, dataService, $state, ncprocessreporttypedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('ncProcessReportTypeBody', dataService, ncprocessreporttypedomain, ncProcessReportTypeBodyService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = ncprocessreporttypedomain;
        this.ncProcessReportTypeBodyService = ncProcessReportTypeBodyService;
        this.recordChange();

        $( "#closingMemo" ).prop('contenteditable', false );
        $( "#reportMemo" ).prop('contenteditable', false );

        // this.record = {};
        // if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
        //     this.recordChange();
        // }

        // this.domain.currentSelectedRecord.closingMemoText = "";
        // this.domain.currentSelectedRecord.reportFooterMemoText = "";

        var self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.recordChange();
        } );

        $scope.$on( 'SAVE_DATA', function ( ) {
            // self.saveData(self.domain.currentSelectedRecord, "", false, "", false, self.domain.currentSelectedRecord.closingMemoText, self.domain.currentSelectedRecord.closingEdited, self.domain.currentSelectedRecord.reportMemoText, self.domain.currentSelectedRecord.footerEdited );
            self.saveData(self.domain.currentSelectedRecord,self.domain.currentSelectedRecord.reportMemoText, self.domain.currentSelectedRecord.headerEdited, self.domain.currentSelectedRecord.introductionMemoText, self.domain.currentSelectedRecord.introductionEdited, self.domain.currentSelectedRecord.closingMemoText, self.domain.currentSelectedRecord.closingEdited, self.domain.currentSelectedRecord.reportFooterMemoText, self.domain.currentSelectedRecord.footerEdited );
        } );

        // $scope.$on( '$stateChangeStart', function ( event ) {
        //     if ( self.domain.recordEdited && !self.domain.newRecord ) {
        //         event.preventDefault();
        //         self.scope.$emit("SET_WARNING_MESS",self.vari[0].SAVE_DATA_WARNING);
        //         angular.element('#warningMess').modal('show');
        //     }
        //     // transitionTo() promise will be rejected with
        //     // a 'transition prevented' error
        // } );

        $scope.$on('tip:logout', () => {
            $log.info("ncProcessReportTypeBody tip:logout");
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

        this.closingMemoEdit = () => {
            this.domain.currentSelectedRecord.closingEdited = true;
            this.domain.recordIsEdited();
        }; 
    
        this.reportMemoEdit = () => {
            this.domain.currentSelectedRecord.footerEdited = true;
            this.domain.recordIsEdited();
        };
    }

    recordChange(){
        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecord);        

        if(this.domain.viewOnly || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit){
            $( "#closingMemo" ).prop('contenteditable', false );
            $( "#reportMemo" ).prop('contenteditable', false );
        }else{
            $( "#closingMemo" ).prop('contenteditable', true );
            $( "#reportMemo" ).prop('contenteditable', true );
        }

        // this.domain.currentSelectedRecord.closingEdited = false;
        // this.domain.currentSelectedRecord.footerEdited = false;

        if(this.domain.currentSelectedRecord && !this.domain.currentSelectedRecord.closingEdited){
            let params = {
                rStatus: "A",
                mtsn: this.domain.currentSelectedRecord.closeMtsn,
                moduleType: "NC",
                businessUnit: this.userData.businessUnit
            };
            if(this.domain.currentSelectedRecord.closeMtsn && this.domain.currentSelectedRecord.closeMtsn > 0){
                this.dataService.getMemo( params )
                .then( data => {
                    $log.info( 'getMemo: ', data );
                    if ( data.data.message ) {
                        this.scope.$emit("SET_WARNING_MESS",data.data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.domain.currentSelectedRecord.closingEdited = false;
                        this.domain.currentSelectedRecord.closingMemoText = data.data.memoHtml;
                    }
                } );
            } else {
                this.domain.currentSelectedRecord.closingMemoText = "";
            }
        }

        if(this.domain.currentSelectedRecord.pageFooterMtsn && !this.domain.currentSelectedRecord.footerEdited){
            let params = {
                rStatus: "A",
                mtsn: this.domain.currentSelectedRecord.pageFooterMtsn,
                moduleType: "NC",
                businessUnit: this.userData.businessUnit
            };
            if(this.domain.currentSelectedRecord.pageFooterMtsn && this.domain.currentSelectedRecord.pageFooterMtsn > 0){
                this.dataService.getMemo( params )
                .then( data => {
                    $log.info( 'getMemo: ', data );
                    if ( data.data.message ) {
                        this.scope.$emit("SET_WARNING_MESS",data.data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.domain.currentSelectedRecord.footerEdited = false;
                        this.domain.currentSelectedRecord.reportFooterMemoText = data.data.memoHtml;
                    }
                } );
            } else {
                this.domain.currentSelectedRecord.reportFooterMemoText = "";
            }
        }
    }

    changeShowCa(){
        if(this.domain.currentSelectedRecord.showCauseCa == "T"){
            this.domain.currentSelectedRecord.showBlankWca = "F";
        }
        this.domain.recordIsEdited();
    }

    showDisp(){
        if(this.domain.currentSelectedRecord.showDisposition == "T"){
            this.domain.currentSelectedRecord.showBlankWd = "F";
        }
        this.domain.recordIsEdited();
    }

    showApp(){
        if(this.domain.currentSelectedRecord.showApprovals == "T"){
            this.domain.currentSelectedRecord.showBlankWa = "F";
        }
        this.domain.recordIsEdited();
    }

    showClose(){
        if(this.domain.currentSelectedRecord.showClosure == "T"){
            this.domain.currentSelectedRecord.showBlankWcl = "F";
        }
        this.domain.recordIsEdited();
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                let goingToState = super.getGoingToState();
                if (this.domain.recordEdited &&  (goingToState.includes("app.ncprocessreporttype.ncprocessreporttypelist") || !goingToState.includes("app.ncprocessreporttype"))) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    getEditorConfigClose() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.closingMemoEdit();
                }
            });
        };
        editorConfig.readOnly = 'vm.isMemoesViewOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.closingMemoText',
            "readOnly": 'vm.isMemoesViewOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigReport() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.reportMemoEdit();
                }
            });
        };
        editorConfig.readOnly = 'vm.isMemoesViewOnly()';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.currentSelectedRecord.reportFooterMemoText',
            "readOnly": 'vm.isMemoesViewOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    isMemoesViewOnly(){
        return this.domain.viewOnly || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }

    openZoomMemo( ) {
        this.closingMemoTextElement = {
            "id":            "pageHeader",
            "isReadOnly":    this.domain.isScreenReadOnly,
            "dataSource":    this.domain.currentSelectedRecord,
            "bindValue":     'closingMemoText',
            "ngChangeEvent": this.closingMemoEdit,
        };

        this.zoomElement = this.closingMemoTextElement;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }

    openZoomMemo1( ) {
        this.reportFooterMemoTextElement = {
            "id":            "pageIntro",
            "isReadOnly":    this.domain.isScreenReadOnly,
            "dataSource":    this.domain.currentSelectedRecord,
            "bindValue":     'reportFooterMemoText',
            "ngChangeEvent": this.reportMemoEdit,
        };

        this.zoomElement = this.reportFooterMemoTextElement;
        angular.element( "#zoomMemo" ).modal( "show" );
        openZoomMemoForm( this );
    }
    
}

export default ncProcessReportTypeBodyController;