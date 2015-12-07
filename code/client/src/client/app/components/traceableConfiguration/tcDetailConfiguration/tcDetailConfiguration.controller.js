'use strict';
import $log from 'hlog';

class TcDetailConfigurationController {
    constructor($log, $state){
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
        }
    }

    get gridConfiguration(){
        var columns = [
            {
                alignment: "center",
                dataField:'ID',
                visible:false
            },
            {
                alignment: "center",
                dataField:'Number',
            },
            {
                alignment: "center",
                dataField:'SerialNumber'
            },
            {
                alignment: "center",
                dataField:'LotCode'
            },
            {
                alignment: "center",
                dataField:'HeatCode'
            },
            {
                alignment: "center",
                dataField:'PartNumber'
            },
            {
                alignment: "center",
                caption: 'Ref Designator',
                dataField:'ReferenceDesignator'
            },
            {
                alignment: "center",
                caption: 'NC Number',
                dataField:'NonconformanceNumber'
            },
            {
                alignment: "center",
                caption: 'NC Status',
                dataField:'NonconformanceStatus'
            }]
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
            },
        ];
        let result = {
            columns:columns,
            dataSource:dataSource,
            paging:{pageSize:4},
            rowAlternationEnabled:true,
            wordWrapEnabled:true
        };
        this.$log.debug("woot", result);
        return result;
    };
}


export default TcDetailConfigurationController;
