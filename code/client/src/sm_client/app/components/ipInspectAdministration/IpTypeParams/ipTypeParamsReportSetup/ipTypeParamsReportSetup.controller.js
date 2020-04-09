// LINT_TAG 9C1BBF14D7F0CB9B28ADDF7923E32B6BC7A588968E5C6EEDB6A7295BE191191C
'use strict';
import $log from 'hlog';
import IpTypeParamsController from '../ipTypeParams.controller';

class IpTypeParamsActivationController extends IpTypeParamsController {
    constructor(ipTypeParamsReportSetupService, dataService, $state, iptypeparamsdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('ipTypeParamsReportSetup', dataService, iptypeparamsdomain, ipTypeParamsReportSetupService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = iptypeparamsdomain;
        this.ipTypeParamsReportSetupService = ipTypeParamsReportSetupService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService
        this.$timeout = $timeout;
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("ipTypeParamsReportSetup tip:logout");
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
            self.loadIpTypeReportMemoData("reportHeaderComments","reportHeaderCommentsText", self.domain.selectedListRow ? self.domain.selectedListRow.pageHeaderMtsn : 0);
            self.loadIpTypeReportMemoData("reportFooterComments","reportFooterCommentsText", self.domain.selectedListRow ? self.domain.selectedListRow.pageFooterMtsn : 0);
         });
        
        this.loadIpTypeReportMemoData("reportHeaderComments","reportHeaderCommentsText", this.domain.selectedListRow ? this.domain.selectedListRow.pageHeaderMtsn : 0);
        this.loadIpTypeReportMemoData("reportFooterComments","reportFooterCommentsText", this.domain.selectedListRow ? this.domain.selectedListRow.pageFooterMtsn : 0);


    }

    loadIpTypeReportMemoData(elementId,modelProperty, mtsn){
        if(this.domain.selectedListRow){
            let memoTextReqDto = {
                "moduleType": "IP",
                "rStatus": "A",
                "mtsn": mtsn,
                "businessUnit": this.domain.selectedListRow.businessUnit
            };

            if (this.domain.selectedListRow.businessUnit && memoTextReqDto.mtsn != null && memoTextReqDto.mtsn != 0) {
                return this.ipTypeParamsReportSetupService.getMemoText(memoTextReqDto)
                    .then(data => {
                        if (data && data.memoHtml !== null && data.memoHtml !== "") {
                            this[modelProperty] = data.memoHtml;
                            this.domain.selectedListRow[modelProperty] = this[modelProperty]
                        }
                        else{
                            this[modelProperty] = "";
                        }
                    });
            }
            else{
                this[modelProperty] = "";
            }
        }
    }

    reportHeaderChanged(){
        this.domain.selectedListRow.reportHeaderCommentsText = this.reportHeaderCommentsText;
        this.domain.selectedListRow.isHeaderTextRevised = "T";
        this.$timeout(() => {
            this.dataChanged();
        }, 0);
    }

    reportFooterChanged(){
        this.domain.selectedListRow.reportFooterCommentsText = this.reportFooterCommentsText;
        this.domain.selectedListRow.isFooterTextRevised = "T";
        this.$timeout(() => {
            this.dataChanged();
        }, 0);
    }

    cleanup ( eventType, event ) {
       return this.cleanupHandlerEvent ( eventType, event ) ;
    }

    getEditorConfigHeader() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.reportHeaderChanged();
                }
            });
        };
        editorConfig.readOnly = '!vm.domain.setScreenAccess()';
        editorConfig.bindingOptions = {
            "value":    'vm.reportHeaderCommentsText',
            "readOnly": '!vm.domain.setScreenAccess()',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigFooter() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 350;
        // editorConfig.readOnly = 'vm.zoomElement.isReadOnly';
        editorConfig.onContentReady = (e) => {
            let instance = e.component;
            let quillInstane = instance.getQuillInstance();
            quillInstane.on('text-change', function(delta, oldDelta, source) {
                if (source == 'user') {
                    self.reportFooterChanged();
                }
            });
        };
        editorConfig.readOnly = '!vm.domain.setScreenAccess()';
        editorConfig.bindingOptions = {
            "value":    'vm.reportFooterCommentsText',
            "readOnly": '!vm.domain.setScreenAccess()',
            "disabled": 'false'
        };
        return editorConfig;
    }
  
}

export default IpTypeParamsActivationController;
