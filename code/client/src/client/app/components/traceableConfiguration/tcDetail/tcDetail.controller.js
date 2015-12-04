'use strict';
import $log from 'hlog';

class TcDetailController {
    constructor($log, $state){
        this.$log = $log;
        this.$state = $state;
        $log.debug("TcDetailController!");

        this.name = 'tcDetail';
        this.serialNumber = "GE12345";
        this.operation = "ASBLT";
        this.partNumber = "UWA12345-001";
        this.upperLevelComments = "upperLevelComments";
        this.isMissing = true;
        this.isAllRows = false;
        this.isComplete = true;
        this.isDeviceApproval = true;
        this.componentPartNumberFilter = "componentPartNumberFilter";
        this.blankTextArea = "blankTextArea";

        this.gridConfiguration = {
        };

        this.clickViewConfiguration = () => {
            $log.debug("clickViewConfiguration");
            $state.go("app.traceableconfiguration.tcdetailconfiguration");
        };
        this.clickFirst = () => {
            $log.debug("clickFirst");
        };
        this.clickPrevious = () => {
            $log.debug("clickPrevious");
        };
        this.clickNext = () => {
            $log.debug("clickNext");
        };
        this.clickLast = () => {
            $log.debug("clickLast");
        };
        this.clickSave = () => {
            $log.debug("clickSave");
            $state.go("app.traceableconfiguration.tclist");
        };
        this.clickUpperLevelCommentsPaperclip = () => {
            $log.debug("clickUpperLevelCommentsPaperclip");
        };
        this.clickUpperLevelCommentsMagnifier = () => {
            $log.debug("clickUpperLevelCommentsMagnifier");
        };
        this.clickComplete = () => {
            $log.debug("clickComplete");
        };
        this.clickApproval = () => {
            $log.debug("clickApproval");
            $state.go("app.traceableconfiguration.tcdeviceapproval");
        };
        this.clickDrillUp = () => {
            $log.debug("clickDrillUp");
        };
        this.clickDrillDown = () => {
            $log.debug("clickDrillDown");
        };
        this.clickApplyChanges = () => {
            $log.debug("clickApplyChanges");
        };
        this.clickComponentPlus = () => {
            $log.debug("clickComponentPlus");
        };
        this.clickComponentMinus = () => {
            $log.debug("clickComponentMinus");
        };
        this.clickComponentX = () => {
            $log.debug("clickComponentX");
        };
        this.clickblankTextAreaPaperClip = () => {
            $log.debug("clickblankTextAreaPaperClip");
        };
        this.clickblankTextAreaMagnifier = () => {
            $log.debug("clickblankTextAreaMagnifier");
        };
        this.clickDeviceApprovalQuestionCancel = () => {
            $log.debug("clickDeviceApprovalQuestionCancel");
            $('#myModal').modal('hide');
        };        
        this.clickDeviceApprovalQuestionOk = () => {
            $log.debug("clickDeviceApprovalQuestionOk");
            $('#myModal').on('hidden.bs.modal', function (e) {
                $state.go("app.traceableconfiguration.tcdeviceapproval");
            });
            $('#myModal').modal('hide');
        };
        
    }
}


export default TcDetailController;
