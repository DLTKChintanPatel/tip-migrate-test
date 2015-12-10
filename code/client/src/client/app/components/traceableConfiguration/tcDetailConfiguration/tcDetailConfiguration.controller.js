'use strict';
import $log from 'hlog';

class TcDetailConfigurationController {
    constructor($log, $state){
        // 31168: View Traceable Configuration screen – HTML

        this.name = 'tcDetailConfiguration';
        this.$log = $log;
        this.$state = $state;

        this.serialNumber = "GE12345";
        this.operation = "ASBLT";
        this.partNumber = "UWA12345-001";
        this.isIncludeNonconformances = true;
        this.excludeNonconformances = false;
        this.clickOk = ()=>{
            $log.debug("clickOk");
            $state.go("app.traceableconfiguration.tcdetail");
        };

        function RenderGrid(){
            var columns = [
            {
                alignment: 'center',
                dataField: 'ID',
                visible:false
            },
            {
                alignment: 'center',
                dataField: 'Number',
                caption: '#'
            },
            {
                alignment: 'center',
                dataField: 'SerialNumber'
            },
            {
                alignment: 'center',
                dataField: 'LotCode'
            },
            {
                alignment: 'center',
                dataField: 'HeatCode'
            },
            {
                alignment: 'center',
                dataField: 'PartNumber'
            },
            {
                alignment: 'center',
                dataField: 'ReferenceDesignator',
                caption: 'Ref Designator'
            },
            {
                alignment: 'center',
                dataField: 'NonconformanceNumber',
                caption: 'NC Number'
            },
            {
                alignment: 'center',
                caption: 'NC Status',
                cellTemplate: function (container, options) {
                    //$log.debug('NCStatus', [
                    //    {"container":container},
                    //    {"options":options}
                    //]);
                    var data = options.displayValue;
                    var tableCell = container[0];
                    tableCell.innerText = data;

                    var cssClass = "";
                    if (data === "NEW" ) {
                        cssClass = "redGridRow";
                        options.row.cells.forEach(function(data){
                            if(data.cellElement){
                                data.cellElement.addClass(cssClass);
                            }
                        });
                        angular.element(tableCell).addClass(cssClass);
                    }
                    if (data === "CLS" ) {
                        cssClass = "greenGridRow";
                        options.row.cells.forEach(function(data){
                            if(data.cellElement){
                                data.cellElement.addClass(cssClass);
                            }
                        });
                        angular.element(tableCell).addClass(cssClass);
                    }
                },
                dataField:'NonconformanceStatus'
            }];

            var dataSource = [
                {
                    ID:0,
                    Number:1,
                    SerialNumber:"GE12345",
                    LotCode:"",
                    HeatCode: "",
                    PartNumber:"UWA12345-001",
                    ReferenceDesignator:"",
                    NonconformanceNumber:"",
                    NonconformanceStatus:""
                },{
                    ID:1,
                    Number:2,
                    SerialNumber:"GE24467",
                    LotCode:"",
                    HeatCode: "",
                    PartNumber:"ABC",
                    ReferenceDesignator:"R17",
                    NonconformanceNumber:"",
                    NonconformanceStatus:""
                },{
                    ID:2,
                    Number:2,
                    SerialNumber:"",
                    LotCode:"L1222",
                    HeatCode: "",
                    PartNumber:"123",
                    ReferenceDesignator:"",
                    NonconformanceNumber:"",
                    NonconformanceStatus:""
                },{
                    ID:3,
                    Number:2,
                    SerialNumber:"",
                    LotCode:"L12234",
                    HeatCode: "",
                    PartNumber:"456",
                    ReferenceDesignator:"",
                    NonconformanceNumber:"",
                    NonconformanceStatus:""
                },{
                    ID:4,
                    Number:3,
                    SerialNumber:"GE13567",
                    LotCode:"",
                    HeatCode: "",
                    PartNumber:"DE3445-001",
                    ReferenceDesignator:"",
                    NonconformanceNumber:"",
                    NonconformanceStatus:""
                },{
                    ID:5,
                    Number:3,
                    SerialNumber:"GE16853",
                    LotCode:"",
                    HeatCode: "",
                    PartNumber:"GHE33567-015",
                    ReferenceDesignator:"",
                    NonconformanceNumber:"",
                    NonconformanceStatus:""
                },{
                    ID:6,
                    Number:null,
                    SerialNumber:"",
                    LotCode:"",
                    HeatCode: "",
                    PartNumber:"",
                    ReferenceDesignator:"",
                    NonconformanceNumber:"PD1234",
                    NonconformanceStatus:"NEW"
                },{
                    ID:7,
                    Number:null,
                    SerialNumber:"",
                    LotCode:"",
                    HeatCode: "",
                    PartNumber:"",
                    ReferenceDesignator:"",
                    NonconformanceNumber:"PD1124",
                    NonconformanceStatus:"CLS"
                }
            ];

            let result = {
                columns:columns,
                dataSource:dataSource,
                paging:{pageSize:8},
                rowAlternationEnabled:true,
                wordWrapEnabled:true,
                sorting: { mode: 'none' }
            };

            return result;
        }
        this.gridConfiguration = RenderGrid();
    }
}


export default TcDetailConfigurationController;
