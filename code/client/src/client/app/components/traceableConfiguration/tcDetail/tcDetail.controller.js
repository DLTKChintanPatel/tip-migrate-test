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
        vm.isComplete = false;
        vm.isDeviceApproval = false;
        vm.componentPartNumberFilter = "componentPartNumberFilter";
        vm.blankTextArea = "blankTextArea";

        vm.clickViewConfiguration = () => {
            
        };
        
    }
}


export default TcDetailController;
