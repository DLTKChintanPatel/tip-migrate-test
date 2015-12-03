'use strict';
import $log from 'hlog';

class TcDetailController {
    constructor($log){
        $log.debug("TcDetailController!");

        var vm = this;
        vm.name = 'tcDetail';
        vm.serialNumber = "GE12345";
        vm.operation = "ASBLT";
        vm.partNumber = "UWA12345-001";
        vm.upperLevelComments = "upperLevelComments";
        vm.isMissing = true;
        vm.isAllRows = false;
        vm.isComplete = true;
        vm.isDeviceApproval = true;
        vm.componentPartNumberFilter = "componentPartNumberFilter";
        vm.blankTextArea = "blankTextArea";

        vm.gridConfiguration = {

        };

        vm.clickViewConfiguration = () => {
            $log.debug("clickViewConfiguration");
        };
        vm.clickFirst = () => {
            $log.debug("clickFirst");
        };
        vm.clickPrevious = () => {
            $log.debug("clickPrevious");
        };
        vm.clickNext = () => {
            $log.debug("clickNext");
        };
        vm.clickLast = () => {
            $log.debug("clickLast");
        };
        vm.clickSave = () => {
            $log.debug("clickSave");
        };
        vm.clickUpperLevelCommentsPaperclip = () => {
            $log.debug("clickUpperLevelCommentsPaperclip");
        };
        vm.clickUpperLevelCommentsMagnifier = () => {
            $log.debug("clickUpperLevelCommentsMagnifier");
        };
        vm.clickComplete = () => {
            $log.debug("clickComplete");
        };
        vm.clickApproval = () => {
            $log.debug("clickApproval");
        };
        vm.clickDrillUp = () => {
            $log.debug("clickDrillUp");
        };
        vm.clickDrillDown = () => {
            $log.debug("clickDrillDown");
        };
        vm.clickApplyChanges = () => {
            $log.debug("clickApplyChanges");
        };
        vm.clickComponentPlus = () => {
            $log.debug("clickComponentPlus");
        };
        vm.clickComponentMinus = () => {
            $log.debug("clickComponentMinus");
        };
        vm.clickComponentX = () => {
            $log.debug("clickComponentX");
        };
        vm.clickblankTextAreaPaperClip = () => {
            $log.debug("clickblankTextAreaPaperClip");
        };
        vm.clickblankTextAreaMagnifier = () => {
            $log.debug("clickblankTextAreaMagnifier");
        };
        
    }
}


export default TcDetailController;
