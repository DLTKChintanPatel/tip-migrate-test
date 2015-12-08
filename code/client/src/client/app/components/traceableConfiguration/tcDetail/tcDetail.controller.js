'use strict';
import $log from 'hlog';

class TcDetailController {
    constructor($log, $state){
        // 31166: Traceable Configuration screen – HTML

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
                { key:0, value:''},
                { key:1, value:'HC0710'},
                { key:2, value:'HC680'},
                { key:3, value:'HEATAA'}
            ];

            var lookups = {
                serialNumber: {
                    dataSource: serialNumbers,
                    valueExpr: 'key',
                    displayExpr: 'value'
                },
                lotCodes : {
                    dataSource: lotCodes,
                    valueExpr: 'key',
                    displayExpr: 'value'
                },
                heatCode:{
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
                        //$log.debug("SerialNumber", [container, options]);
                        var data = options.data.SerialNumber;
                        //$log.debug('SerialNumber', data);
                        if (data !== null && data !== 0 ) {
                            container[0].innerText = options.displayValue;
                            container.css('background-color', '#01FFFF');
                        }
                    },
                    dataField:'SerialNumber',
                    lookup: lookups.serialNumber,
                },
                {
                    alignment: "center",
                    caption:'Lot Code',
                    cellTemplate: function (container, options) {
                        var data = options.data.LotCode;
                        //$log.debug('lotCode', data);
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
                        var data = options.data.HeatCode;
                        //$log.debug('heatCode', data);
                        if (data !== null && data !== 0 ) {
                            container[0].innerText = options.displayValue;
                            container.css('background-color', '#01FFFF');
                        }
                    },
                    dataField:'HeatCode'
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
                HeatCode:'',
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
