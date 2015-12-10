'use strict';
import $log from 'hlog';

class TcDetailController {
    constructor($state){
        // 31166: Traceable Configuration screen – HTML

        this.$state = $state;
        $log.info("TcDetailController!");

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
            $('#myModal').modal('hide');
        };
        this.clickDeviceApprovalQuestionOk = () => {
            $log.info("clickDeviceApprovalQuestionOk");
            $('#myModal').on('hidden.bs.modal', function (e) {
                $state.go("app.traceableconfiguration.tcdeviceapproval");
            });
            $('#myModal').modal('hide');
        };

        function RenderGrid(){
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
            }

            var columns = [
                {
                    alignment: "center",
                    dataField:'ID',
                    visible:false
                },
                {
                    alignment: "center",
                    caption:'Serial Number',
                    cellTemplate: function (container, options) {
                        //$log.info("SerialNumber", [container, options]);
                        var data = options.data.SerialNumber;
                        //$log.info('SerialNumber', data);
                        if (data !== null && data !== 0 ) {
                            container[0].innerText = options.displayValue;
                            container.css('background-color', '#01FFFF');
                        }
                    },
                    dataField:'SerialNumber',
                    lookup: lookups.serialNumbers
                },
                {
                    alignment: "center",
                    caption:'Lot Code',
                    cellTemplate: function (container, options) {
                        var data = options.data.LotCode;
                        //$log.info('lotCode', data);
                        if (data !== null && data !== 0 ) {
                            container[0].innerText = options.displayValue;
                            container.css('background-color', '#01FFFF');
                        }
                    },
                    dataField:'LotCode',
                    lookup: lookups.lotCodes
                },
                {
                    alignment: "center",
                    caption:'Heat Code',
                    cellTemplate: function (container, options) {
                        if(options.displayValue){
                            var data = options.data.HeatCode;
                            container[0].innerText = options.displayValue;
                            container.css('background-color', '#01FFFF');
                        }
                    },
                    dataField:'HeatCode',
                    lookup: lookups.heatCodes
                },
                {
                    alignment: "center",
                    caption:'Quantity',
                    cssClass: 'readonly',
                    dataField:'Quantity',
                    allowEditing: false
                },
                {
                    alignment: "center",
                    caption:'Part Number',
                    dataField:'PartNumber'
                },
                {
                    alignment: "center",
                    caption:'Description',
                    cssClass: 'readonly',
                    dataField:'Description',
                    allowEditing: false
                },
                {
                    alignment: "center",
                    caption:'Ref Designator',
                    cssClass: 'readonly',
                    dataField:'ReferenceDesignator',
                    allowEditing: false
                },
                {
                    alignment: "center",
                    caption:'Design Revision',
                    cssClass: 'readonly',
                    dataField:'DesignRevision',
                    allowEditing: false
                }
            ]

            var dataSource = [
            {
                ID:0,
                SerialNumber:1,
                LotCode:0,
                HeatCode:'',
                Quantity:1,
                PartNumber:"ABC",
                Description:"Bracket",
                ReferenceDesignator:"R17",
                DesignRevision:"B",
            },
            {
                ID:1,
                SerialNumber:0,
                LotCode:1,
                HeatCode:'',
                Quantity:3,
                PartNumber:"123",
                Description:"Clip",
                ReferenceDesignator:"",
                DesignRevision:"",
            },
            {
                ID:2,
                SerialNumber:0,
                LotCode:2,
                HeatCode:'',
                Quantity:3,
                PartNumber:"456",
                Description:"Module",
                ReferenceDesignator:"",
                DesignRevision:"",
            },
            {
                ID:3,
                SerialNumber:0,
                LotCode:0,
                HeatCode:'HC0710',
                Quantity:1,
                PartNumber:"TYY77",
                Description:"Module",
                ReferenceDesignator:"",
                DesignRevision:"",
            },
            {
                ID:4,
                SerialNumber:0,
                LotCode:0,
                HeatCode:'',
                Quantity:1,
                PartNumber:"TYY77",
                Description:"Module",
                ReferenceDesignator:"",
                DesignRevision:"",
            },
            {
                ID:5,
                SerialNumber:0,
                LotCode:0,
                HeatCode:'',
                Quantity:1,
                PartNumber:"TYY77",
                Description:"Module",
                ReferenceDesignator:"",
                DesignRevision:"",
            },
            ]

            // Lookup Data for drop downs
            var serialNumbers = [
                { key: 1, value: 'GE1234' },
                { key: 2, value: 'GE1235' },
                { key: 3, value: 'GE1236' }
            ];

            let result = {
                columns:columns,
                dataSource:dataSource,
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
        this.gridConfiguration = RenderGrid();
    }
}


export default TcDetailController;
