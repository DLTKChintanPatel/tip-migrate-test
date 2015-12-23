'use strict';
import $log from 'hlog';
import TraceableConfigurationController from '../traceableConfiguration.controller';

class TcDetailController extends TraceableConfigurationController {
    constructor(tcDetailService, dataService, $state, $stateParams, $q, traceConfig) {
        super('tcDetail', dataService, $state, $stateParams, $q, traceConfig);
        // 31166: Traceable Configuration screen – HTML

        this.$state = $state;
        $log.info("TcDetailController!");
        this.tcDetailService = tcDetailService;

        this.serialNumber = "";
        this.operation = "";
        this.partNumber = "";
        this.isComplete = true;
        this.isDeviceApproval = true;
        this.upperLevelComments = "";
        this.isMissing = true;
        this.isAllRows = false;
        this.componentPartNumberFilter = "componentPartNumberFilter";
        this.blankTextArea = "blankTextArea";

        this.clickViewConfiguration = () => {
            $log.info("clickViewConfiguration");
            $state.go("app.traceableconfiguration.tcdetailconfiguration");
        };
        this.clickFirst = () => {
            $log.info("clickFirst");
        };
        this.clickPrevious = () => {
            $log.info("clickPrevious");
        };
        this.clickNext = () => {
            $log.info("clickNext");
        };
        this.clickLast = () => {
            $log.info("clickLast");
        };
        this.clickSave = () => {
            $log.info("clickSave");
            $state.go("app.traceableconfiguration.tclist");
        };
        this.clickUpperLevelCommentsPaperclip = () => {
            $log.info("clickUpperLevelCommentsPaperclip");
        };
        this.clickUpperLevelCommentsMagnifier = () => {
            $log.info("clickUpperLevelCommentsMagnifier");
        };
        this.clickComplete = () => {
            $log.info("clickComplete");
        };
        this.clickApproval = () => {
            $log.info("clickApproval");
            $state.go("app.traceableconfiguration.tcdeviceapproval");
        };
        this.clickDrillUp = () => {
            $log.info("clickDrillUp");
        };
        this.clickDrillDown = () => {
            $log.info("clickDrillDown");
        };
        this.clickApplyChanges = () => {
            $log.info("clickApplyChanges");
        };
        this.clickComponentPlus = () => {
            $log.info("clickComponentPlus");
        };
        this.clickComponentMinus = () => {
            $log.info("clickComponentMinus");
        };
        this.clickComponentX = () => {
            $log.info("clickComponentX");
        };
        this.clickblankTextAreaPaperClip = () => {
            $log.info("clickblankTextAreaPaperClip");
        };
        this.clickblankTextAreaMagnifier = () => {
            $log.info("clickblankTextAreaMagnifier");
        };
        this.clickDeviceApprovalQuestionCancel = () => {
            $log.info("clickDeviceApprovalQuestionCancel");
            angular.element('#myModal').modal('hide');
        };
        this.clickDeviceApprovalQuestionOk = () => {
            $log.info("clickDeviceApprovalQuestionOk");
            angular.element('#myModal').on('hidden.bs.modal', function (e) {
                $state.go("app.traceableconfiguration.tcdeviceapproval");
            });
            angular.element('#myModal').modal('hide');
        };

        this.activate();
    }

     RenderGrid(){
            var serialNumbers = [
                { key: 0, value: '' },
                { key: 1, value: 'GE1234' },
                { key: 2, value: 'GE1235' },
                { key: 3, value: 'GE1236' }
            ];
            var lotCodes = [
                { key: 0, value: '' },
                { key: 1, value: 'L1222' },
                { key: 2, value: 'L12234' }
            ];
            var heatCodes = [
                { key:'', value:''},
                { key:'HC0710', value:'HC0710'},
                { key:'HC680', value:'HC680'},
                { key:'HEATAA', value:'HEATAA'}
            ];

            var lookups = {
                serialNumbers: {
                    dataSource: serialNumbers,
                    valueExpr: 'key',
                    displayExpr: 'value'
                },
                lotCodes : {
                    dataSource: lotCodes,
                    valueExpr: 'key',
                    displayExpr: 'value'
                },
                heatCodes:{
                    dataSource: heatCodes,
                    valueExpr: 'key',
                    displayExpr: 'value'}
            };

            let result = {
                columns:this.tcDetailService.getTcDetailsColumns(lookups),
                dataSource: this.lowerConfigurationList,
                editing: {
                    editMode: 'cell',
                    editEnabled: true
                },
                paging:{pageSize:4},
                rowAlternationEnabled:true,
                wordWrapEnabled:true
            };
            return result;
        }
        
   activate() {
        //Do we need to check on three parms for this.
        if (angular.isObject(this.$stateParams.data)) {
            //make sure we have these
            this.entryStateParameters = this.$stateParams.data;
            //these are called in parrallel
            this.getGridAndData();
        }
    }
    
        getUpperLevelComments(mtsnValue) {
        $log.info('getUpperLevelComments');
        $log.info(angular.toJson(mtsnValue));

        if (angular.isDefined(mtsnValue) && mtsnValue > 0) {
            $log.info('ip memo()');

            let parms = {
                moduleType: "SN",
                rStatus: "A",
                mtsn: mtsnValue
            };

            return this.tcDetailService.getTcUpperLevelMemo(parms)
                .then(data => {
                    this.upperLevelComments = data.text;
                    return this.upperLevelComments;
                });
        }
        else {
            this.upperLevelComments = '';
        }
    }
    
      getGridAndData() {
        $log.info('tc details getData()', this.$stateParams.data);

        return this.tcDetailService.getTcDetail(this.$stateParams.data)
            .then(data => {

                this.data = data;

                //add to ipDataObject
                this.traceConfig.addTcData(this.data);
                this.serialNumber = data.ulSerialNumber;
                this.operation = data.ulOperation;
                this.partNumber = data.ulPartNumber;
                this.isComplete = data.isConfigComplete;
                this.isDeviceApproval = data.deviceApproved;

                //Set the Defect Code dropdown items list
       //         this.defectCode = data.defectCodeList;

                this.lowerConfigurationList = data.lowerConfigurationList;
                $log.info('lowerConfigurationList', this.lowerConfigurationList);

                //load grid
                this.gridConfiguration = this.RenderGrid();
                this.getUpperLevelComments(data.ulConfigMTSN);

                return this.gridConfiguration;
            });
    }
}

export default TcDetailController;
