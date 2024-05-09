'use strict';
import $log from '../../../../hiram-logger.js';
import TraceableConfigurationController from '../traceableConfiguration.controller';

//31168: View Traceable Configuration screen
class TcDetailConfigurationController extends TraceableConfigurationController {
    constructor(tcDetailService, dataService, $state, $stateParams, $q, traceConfig, $scope) {
        super('tcDetailConfiguration', dataService, $state, $stateParams, $q, traceConfig, $scope);
        this.tcDetailService = tcDetailService;
        this.tcdata = this.traceConfig.getTcData();   
        
        this.serialNumber = this.tcdata.ulSerialNumber;
        this.noSerial = this.serialNumber? false:true;
        this.operation = this.tcdata.ulOperation;
        this.partNumber = this.tcdata.ulPartNumber;
        this.lotCode = this.tcdata.ulLotCode;
        this.isIncludeNonconformances = false;
        this.gridData = null;
        this.gridConfiguration = this.getGridConfiguration();
        this.tcdata.isSerialized = (!this.tcdata.ulSerialNumber) ? false: true;
        $log.info('tcData',  this.tcdata);  
        this.clickOk = () =>{
            $log.info("clickOk");
            $state.go("app.traceableconfiguration.tcdetail", { data: this.tcdata });
        };

        this.activate();
    }   
    clickHideMessage() {
        angular.element('#warningMess').modal('hide');        
    }          
    activate(){
        super.activate();
        //Call the server right away.
        this.getViewConfigurationData(this.isIncludeNonconformances);
    }    
    getViewConfigurationData(includeNcs){
        let parms = {};
        parms.businessUnit = this.tcdata.businessUnit;
        parms.partNumber = this.tcdata.ulPartNumber;
        parms.serialNumber = this.tcdata.ulSerialNumber;
        parms.workOrder =  this.tcdata.ulOrderNum;
        parms.includeNCs = includeNcs;
        parms.ulLotCode = this.tcdata.ulLotCode;
        this.tcDetailService.getViewConfiguation(parms).then(result => { 
            $log.info('getViewConfiguation returned result:',  result);   
            if (result.message != null) {
                this.warningMessage = result.message;
                angular.element('#warningMess').modal('show');                   
            }
            this.gridData = result.viewConfigurationList;     
        });        
    }
    getGridConfiguration(){
        var columns = [
        {
            alignment: 'center',
            dataField: 'ID',
            visible:false
        },
        {
            alignment: 'center',
            dataField: 'levelNumber',
            caption: '#'
        },
        {
            alignment: 'center',
            caption: 'Serial Number',
            dataField: 'serialNumber'
        },
        {
            alignment: 'center',
            caption: 'Lot Code',
            dataField: 'lotCode'
        },
        {
            alignment: 'center',
            caption: 'Heat Code',
            dataField: 'heatCode'
        },
        {
            alignment: 'center',
            caption: 'Part Number',
            dataField: 'partNumber'
        },
        {
            alignment: 'center',
            dataField: 'llRefDesignator',
            caption: 'Ref Designator'
        },
        {
            alignment: 'center',
            dataField: 'ncnumber',
            caption: 'NC Number'
        },
        {
            alignment: 'center',
            caption: 'NC Status',
            cellTemplate: function (container, options) {
                //$log.info('NCStatus', [
                //    {"container":container},
                //    {"options":options}
                //]);
                var data = options.displayValue;
                var tableCell = container[0];
                tableCell.innerText = data;

                var cssClass = "";
                if (data != null && data != "CLS" ) {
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
            dataField:'ncStatus'
        }];
        let config = {
            bindingOptions: {
                dataSource: 'vm.gridData'
            },            
            columns: columns,
            paging: {pageSize:8},
            rowAlternationEnabled: true,
            wordWrapEnabled: false,
            allowColumnReordering: true,
            allowColumnResizing: true, 
            stateStoring: {
                enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'tcdetailconfiguration');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'tcdetailconfiguration',e)                    ;
                }
            },          
            sorting: { mode: 'none' }
        };

        return config;
    }
}

export default TcDetailConfigurationController;
