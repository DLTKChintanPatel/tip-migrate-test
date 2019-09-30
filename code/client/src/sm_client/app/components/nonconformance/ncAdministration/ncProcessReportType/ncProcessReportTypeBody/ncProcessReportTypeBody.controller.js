// LINT_TAG 70C8AB4015AA71CFB89A6C521F9DBF05DAE27E06F8EF39A4A6BE56F5CE4F1F27
'use strict';
import $log from 'hlog';
import ncProcessReportTypeController from '../ncProcessReportType.controller';

class ncProcessReportTypeBodyController extends ncProcessReportTypeController {
    constructor(ncProcessReportTypeBodyService, dataService, $state, ncprocessreporttypedomain, $stateParams, $q, $scope, $timeout) {
        super('ncProcessReportTypeBody', dataService, ncprocessreporttypedomain, ncProcessReportTypeBodyService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = ncprocessreporttypedomain;
        this.ncProcessReportTypeBodyService = ncProcessReportTypeBodyService;

        $( "#closingMemo" ).prop('contenteditable', false );
        $( "#reportMemo" ).prop('contenteditable', false );

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.recordChange();
        }

        this.closingMemoText = "";
        this.reportMemoText = "";

        var self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.recordChange();
        } );

        $scope.$on( 'SAVE_DATA', function ( ) {
            self.saveData(self.record, "", false, "", false, self.closingMemoText, self.closingEdited, self.reportMemoText, self.footerEdited );
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited && !self.domain.newRecord ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );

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
    }

    recordChange(){
        this.record = angular.copy(this.domain.currentSelectedRecord);        

        if(this.domain.viewOnly || this.record.businessUnit != this.userData.businessUnit){
            $( "#closingMemo" ).prop('contenteditable', false );
            $( "#reportMemo" ).prop('contenteditable', false );
        }else{
            $( "#closingMemo" ).prop('contenteditable', true );
            $( "#reportMemo" ).prop('contenteditable', true );
        }

        this.closingEdited = false;
        this.footerEdited = false;

        if(this.record.closeMtsn && this.record.closeMtsn > 0){
            let params = {
                rStatus: "A",
                mtsn: this.record.closeMtsn,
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
                        this.closingMemoText = data.data.memoHtml;
                    }
                } );
        }else{
            this.closingMemoText = "";
        }

        if(this.record.pageFooterMtsn && this.record.pageFooterMtsn > 0){
            let params = {
                rStatus: "A",
                mtsn: this.record.pageFooterMtsn,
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
    }

    closingMemoEdit(){
        this.closingEdited = true;
        this.domain.recordIsEdited();
    }

    reportMemoEdit(){
        this.footerEdited = true;
        this.domain.recordIsEdited();
    }

    changeShowCa(){
        if(this.record.showCauseCa == "T"){
            this.record.showBlankWca = "F";
        }
        this.domain.recordIsEdited();
    }

    showDisp(){
        if(this.record.showDisposition == "T"){
            this.record.showBlankWd = "F";
        }
        this.domain.recordIsEdited();
    }

    showApp(){
        if(this.record.showApprovals == "T"){
            this.record.showBlankWa = "F";
        }
        this.domain.recordIsEdited();
    }

    showClose(){
        if(this.record.showClosure == "T"){
            this.record.showBlankWcl = "F";
        }
        this.domain.recordIsEdited();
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
            "value":    'vm.closingMemoText',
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
            "value":    'vm.reportMemoText',
            "readOnly": 'vm.isMemoesViewOnly()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    isMemoesViewOnly(){
        return this.domain.viewOnly || this.record.businessUnit != this.userData.businessUnit;
    }
    
}

export default ncProcessReportTypeBodyController;