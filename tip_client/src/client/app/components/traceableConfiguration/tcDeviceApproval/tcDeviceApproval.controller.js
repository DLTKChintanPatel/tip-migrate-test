'use strict';
import $log from 'src/client/hiram-logger.js';
import TraceableConfigurationController from '../traceableConfiguration.controller';
const REST = new WeakMap();

//31170: TC Device Approval screen
class TcDeviceApprovalController extends TraceableConfigurationController {
    constructor(tcDetailService, dataService, $state, $stateParams, $q, traceConfig, $scope) {
        super('tcdeviceapproval', dataService, $state, $stateParams, $q, traceConfig, $scope);   

        REST.set(this, dataService);  
        this.tcdata = this.traceConfig.getTcData();     
        this.tcDetailService = tcDetailService;   
        this.exceptionTxt = '';
        this.tcdata.isSerialized = this.tcdata.ulSerialNumber? true:false; 
        this.useDeviceHistoryRecordsOnly = this.tcdata.useDevHistRecsOnly === 'T'; //JPC 5/3/16 ID#32538
        this.deviceApproved = this.tcdata.deviceApproved === 'T';
        this.approveDeviceHistoryButtonDisabled = !this.deviceApproved; //If approved then enable it so it can be disapproved. 
        this.setApproveDeviceHistoryButtonLabel(this.deviceApproved);
        console.log('getUser().getUserData()',dataService.getUser().getUserData());
        console.log('tcdata',this.tcdata);

        super.activate();
        this.vari = REST.get(this).returnLanguage();
        var self = this;
        $scope.$parent.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });  
        
    }
    setApproveDeviceHistoryButtonLabel(deviceApproved) {
        if (deviceApproved) {
            this.approveDeviceHistoryButtonLabel = "Disapprove Device History";                        
        } else {
            this.approveDeviceHistoryButtonLabel = "Approve Device History";            
        }        
    }
    onclickOK(){
        $log.info('onclickOK Onclick');
        $log.info('parameters back to TC Detail:', this.tcdata);
        this.$state.go("app.traceableconfiguration.tcdetail", { data: this.tcdata });
    }

    onclickExceptions(){
        $log.info('onclickExceptions Onclick');
        let param = {
            loginId: this.tcdata.loginId,
            businessUnit: this.tcdata.businessUnit,
            masterBusinessUnit: this.tcdata.masterBusinessUnit, 
            orderNum: this.tcdata.orderNum,
            partNumber: this.tcdata.ulPartNumber,     
            serialNumber: this.tcdata.ulSerialNumber,
            dateCode: null,
            heatCode: null, 
            lotCode: this.tcdata.isSerialized? null : this.tcdata.ulLotCode, 
            traceCode: null,
            checkException: true,
            useDeviceHistoryRecordsOnly: this.useDeviceHistoryRecordsOnly,
            isSerialised : this.tcdata.isSerialized            
        };
        console.log(param);
        this.tcDetailService.getCheckDeviceApproval(param).then(response =>{
            // private Boolean deviceHistoryExists;
            // private Boolean deviceApproved;
            // private Boolean isConfigComplete;
            
            this.exceptionTxt = response.results.join("\n");
            $log.info('Exception Text:', this.exceptionTxt);
            this.approveDeviceHistoryButtonDisabled = !response.canApprove;
        });
        //this.exceptionTxt = '*** DEVICE HISTORY EXCEPTIONS WERE FOUND - CANNOT APPROVE ***';
    }

    onclickApproval(){
        $log.info('onclickApproval Onclick');
        let param = {
            loginId: this.tcdata.loginId,
            businessUnit: this.tcdata.businessUnit,
            masterBusinessUnit: this.tcdata.masterBusinessUnit, 
            orderNum: this.tcdata.orderNum,
            partNumber: this.tcdata.ulPartNumber,     
            serialNumber: this.tcdata.ulSerialNumber,
            dateCode: null,
            heatCode: null, 
            lotCode: this.tcdata.isSerialized? null :  this.tcdata.ulLotCode, 
            traceCode: null,
            approved: !this.deviceApproved            
        };       
        this.tcDetailService.getapproveDeviceApproval(param).then(response => {
            this.deviceApproved = !this.deviceApproved;
            this.exceptionTxt = response.results.join("\n");
            this.tcdata.deviceApproved = this.deviceApproved === true ? "T" : "F";
            this.setApproveDeviceHistoryButtonLabel(this.deviceApproved);
            if (!this.deviceApproved) {
                this.approveDeviceHistoryButtonDisabled = true;     
            }
        });
    }

    onclickClear(){
        $log.info('onclickClear Onclick');
        this.exceptionTxt = '';
    }
}

export default TcDeviceApprovalController;
