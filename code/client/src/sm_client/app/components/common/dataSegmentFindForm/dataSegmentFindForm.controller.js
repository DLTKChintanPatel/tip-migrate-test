// LINT_TAG BA2D9703D1B0722F2BABC5FFC008F6387369D0DEC4C9D203ADC12150991EB455
'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
var parentScope = {};
var lookupParams = {};
var singleSelect = false;

class DataSegmentFindFormController {
	constructor($stateParams, $state, $q, $scope, dataService, datasegmentservice, $timeout){
        this.name = 'dataSegmentFindForm';
        this.$timeout = $timeout;
        this.dataService = dataService
        this.$state = $state;
        this.dataSegmentService = datasegmentservice;
        this.dataSegmentListGridContainer = 'dataSegmentListGridContainer'
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }
    
    initialize(){
        this.dataSegmentListGridData = [];
        this.segmentTypeList = this.dataSegmentService.getSegmentTypeList(this.vari[0]);
        this.findForm ={}
    }

    isNullOrEmpty(field){
        if(field == '' || field == null || field == 0){
            return true
        }
        return false
    }

    findDataSegment(){
        let self = this;
        angular.element('#fdatasegmentResult').trigger('click');
        
        self.dataSegmentListGridData = [];
        let params = {
            label: self.segmentName,
            elementType: self.segmentType? self.segmentType.id : "",
            businessUnit: self.userData.businessUnit,
            appliesToNc: lookupParams.appliesTo == 'NC' ? "T" : null,
            appliesToCh: lookupParams.appliesTo == 'CH' ? "T" : null,
            appliesToCh: lookupParams.appliesTo == 'CA' ? "T" : null,
            appliesToRi: lookupParams.appliesTo == 'RI' ? "T" : null,
            appliesToOperation: lookupParams.appliesTo == 'OPERATION' ? 'T' : null,
            appliesToIp: lookupParams.appliesTo == 'IP' ? 'T' : null
        };
        self.dataService.findCustomElement(params).then(data =>{
            if(data.data.message){
                self.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            }
            else{
                self.dataSegmentListGridConfig = self.getDataSegmentListGridConfig();
                self.dataSegmentListGridData = data.data.customElements;
            }
        });
    }

    getDataSegmentListGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getDataSegmentListGridColumns(this.vari[0], );
        gridConfig.height = 320
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {   
            $log.info('onContentReady');
            superOnContentReady(e); 
            var dataGrid = getGridInstance(this.dataSegmentListGridContainer);
            if ( singleSelect ) {
                dataGrid.option( 'selection.mode', 'single' );
            } else{
                dataGrid.option( 'selection.mode', 'multiple' );
            }
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.dataSegmentRowData = e.component.getSelectedRowsData(0)[0];
            }     
        }
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            this.dataSegmentRowData = e.data;
        }
        return gridConfig; 
    }

    addNewDataSegment() {
        angular.element('#dataSegmentQuery').modal('hide');
        this.$state.go('app.datasegment.datasegmentdetail', { redirectToState: this.$state.current.name });
    }

    getDataSegmentListGridColumns(lang){
        let self = this;
        let columns = [
            {            
                alignment: 'center',
                dataField: 'label',
                caption: lang.SEGMENT_NAME
            },
            {            
                alignment: 'center',
                dataField: 'elementType',
                caption: lang.SEGMENT_TYPE,
                cellTemplate: function (container, options) {
                    let segmentType = self.segmentTypeList.find( x => x.id === options.data.elementType );
                    container[0].innerText = options.data.elementType ? segmentType.name : "";
                }
            },
            {            
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang.BUSINESS_UNIT
            },
            {            
                alignment: 'center',
                dataField: 'appliesToOperation',
                caption: lang.APPLIES_TO_OPERATION,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToOperation == 'T' || data.appliesToOperation == true)? true: false;
                    return cellvalue;
                }
            },
            {            
                alignment: 'center',
                dataField: 'appliesToNc',
                caption: lang.APPLIES_TO_NC_NAME,
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true)? true: false;
                    return cellvalue;
                }
            },
            {            
                alignment: 'center',
                dataField: 'appliesToRi',
                caption: lang.APPLIES_TO_RI,
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToRi == 'T' || data.appliesToRi == true)? true: false;
                    return cellvalue;
                }
            },
            {            
                alignment: 'center',
                dataField: 'appliesToIp',
                caption: lang.APPLIES_TO_IP,
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToIp == 'T' || data.appliesToIp == true)? true: false;
                    return cellvalue;
                }
            },
            {            
                alignment: 'center',
                dataField: 'appliesToCh',
                caption: lang.APPLIES_TO_CH,
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToCh == 'T' || data.appliesToCh == true)? true: false;
                    return cellvalue;
                }
            }
        ]
        return columns;
    }

    dataSegmentGridClickOK(){
        let dataGrid = getGridInstance(this.dataSegmentListGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        parentScope.dataSegmentFindFormGridClickOK(selectedRows);
        angular.element('#dataSegmentQuery').modal('hide');  
        this.dataSegmentGridClickCancel();
    }

    dataSegmentGridClickCancel(){
        this.clearFields();
        if ( parentScope.dataSegmentFindFormClickCancel ) {
            parentScope.dataSegmentFindFormClickCancel();
        }
    }

    clearFields(){
        this.findForm ={} ;
        this.segmentName = "";
        this.segmentType = "";
        this.dataSegmentRowData = {};
    }

}

export function openDataSegmentFindForm( pageScope, selectionModeSingle, params, timedelay) {
    angular.element('#dataSegmentQuery').modal('show');
    timedelay(function() {
        angular.element('#queryButton').trigger('click');
    });
    parentScope = pageScope;
    lookupParams = params;
    if ( selectionModeSingle ) {
        if ( selectionModeSingle == true ) {
            singleSelect = true;
        }
        else {
            singleSelect = false;
        }
    } else {
        singleSelect = false;
    }
}

export default DataSegmentFindFormController;