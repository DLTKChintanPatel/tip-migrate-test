'use strict';
import $log from 'src/client/hiram-logger.js';
import TraceableConfigurationController from '../traceableConfiguration.controller';
import GridController from '../../grid/grid.controller';
const REST = new WeakMap();

//31168: View Traceable Configuration screen
class TcDetailConfigurationController extends TraceableConfigurationController {
    constructor(tcDetailService, dataService, $state, $stateParams, $q, traceConfig, $scope) {
        super('tcDetailConfiguration', dataService, $state, $stateParams, $q, traceConfig, $scope);

        REST.set(this, dataService); 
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
        this.gridContainer = 'gridContainer';
        this.clickOk = () =>{
            $log.info("clickOk");
            // if(!this.isFromPartReplacement){
                 $state.go('app.traceableconfiguration.tcdetail', { data: this.tcdata });
            // }
            // else{
            //     $state.go('app.partreplacement', {}, { reload: 'app.partreplacement' });
            // }
        }

        this.activate();
        this.vari;
        var self = this;
        $scope.$parent.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });  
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
        // parms.businessUnit = this.tcdata.businessUnit ? this.tcdata.businessUnit:this.$stateParams.data[0].businessUnit;
        // parms.partNumber = this.tcdata.ulPartNumber ? this.tcdata.ulPartNumber:this.$stateParams.data[0].partNumber;
        // parms.serialNumber = this.tcdata.ulSerialNumber ? this.tcdata.ulSerialNumber:this.$stateParams.data[0].serialNumber;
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
            this.vari = REST.get(this).returnLanguage();
            // console.log(this.vari[0]);   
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
                tableCell.innerText = data? data : "";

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
        let config = new GridController().getGridDefaultConfig();
        config['bindingOptions'] = {
            // dataSource: 'vm.gridData'
            dataSource: 'vm.results'
        }
        config['columns'] = columns;
        config['paging'] = {pageSize:8};
        config['wordWrapEnabled'] = false;
		config['stateStoring'] = {
			enabled: true,
                savingTimeout: 5000,
                type: 'custom',
                customLoad: () => {
                    return this.dataService.getGridLayout(super.getUser(), 'tcdetailconfiguration');
                },
                customSave: (e) => {
                    return this.dataService.setGridLayout(super.getUser(), 'tcdetailconfiguration',e)                    ;
                }
		}
        config['headerFilter'] = {
            // visible: 'none'
        }
        config['sorting'] = { mode: 'none' };
        // let config = {
        //     bindingOptions: {
        //         // dataSource: 'vm.gridData'
        //         dataSource: 'vm.results'
        //     },            
        //     columns: columns,
        //     paging: {pageSize:8},
        //     rowAlternationEnabled: true,
        //     wordWrapEnabled: false,
        //     allowColumnReordering: true,
        //     allowColumnResizing: true,           
        //     sorting: { mode: 'none' }
        // };
        return config;
    }
}

export default TcDetailConfigurationController;
