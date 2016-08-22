'use strict';
import $log from 'hlog';

class IpDetailService {
    constructor(dataService, $q) {
        this.dataService = dataService;
        this.$q = $q;
    }
    unlock(qryParms) {
        return this.dataService.inspectionUnlock(qryParms).then(result => result.data);
        // const url = REST.get(this).getUrl() + '/Nonconformances/Unlock';
        // return HTTP.get(this).put(url, data).then(result => result.data);
    }
    saveInspection(saveRequest, hideLoadPanel, sync) {
        return this.dataService.saveInspection(saveRequest, hideLoadPanel, sync).then(result => result.data);   
    }
    
    deleteInspectionRow(deleteRequest) {
        return this.dataService.deleteInspectionRow(deleteRequest).then(result => result.data);           
    }
    getIpInspectionMemo(qryParms) {
        return this.dataService.getIpInspectionDetailsMemo(qryParms).then(result => result.data);
    }
    getIpInspectionDetails(qryParms) {
        return this.dataService.getIpInspectionDetails(qryParms).then(result => result.data);
    }
    getCommonCriteriaLookup(){
        return this.dataService.getCommonCriteriaLookup().then(result => result.data);
    }
    getSingleCommonCriteriaLookup(qryParms) {
        return this.dataService.getSingleCommonCriteriaLookup(qryParms).then(result => result.data);        
    }
    setInsertCommonCriteria(qryParms) {
        return this.dataService.setInsertCommonCriteria(qryParms).then(result => result.data);                
    }        
    getStandardRemarkData(){
        return this.dataService.getIpStandardRemarkData().then(result => result.data);
    }
    getIpStandardRemarkMemo(qryParms){
        let parms = {
            rStatus: 'A',
            mtsn: qryParms.standardTextMtsn,
            moduleType: 'G',
            businessUnit: qryParms.businessUnit  //JPC 3/8/16 Standard Remarks can be lbu or mbu. 
        }
        return this.dataService.getIpStandardRemarkMemo(parms).then(result => result.data);
    }
    getIpStandardRemarkColumns(){
        return [
            {
                alignment: "center",
                allowEditing: false,
                caption: 'Description',
                dataField: 'shortDesc'
            }, {
                alignment: "center",
                allowEditing: false,
                caption: 'Business Unit',
                dataField: 'businessUnit'
            }
        ];
    }
    getIpInspectionDetailsColumns(lookups, isSerialized) {
        return [
            {
                allowEditing: false,
                caption: 'Criteria Code',
                cssClass: 'readonly',
                dataField: 'critCode',                
                width: '70px'
            }, {
                allowEditing: false,
                caption: 'Description',
                cssClass: 'readonly',
                dataField: 'critDesc',
                // width: '141px'
            }, {
                caption: 'Serial Number',
                dataField: 'serialNumber',
                lookup: lookups.serialNumber,
                width: '143px',
                visible: isSerialized,
                cellTemplate: function (container, options) {
                    if (options.data.serialAutoPop) {
                        //container.css('background-color', '#D3D3D3');
                        container.addClass('readonly'); 
                    }                       
                    container[0].innerText = options.data.serialNumber;
                }                
            }, {
                caption: 'Piece',
                dataField: 'piece',
                width: '57px',
                cellTemplate: function (container, options) {
                    if (options.data.serialAutoPop) {
                        container.addClass('readonly'); 
                    }
                    container[0].innerText = options.data.piece;
                }                
            }, {
                caption: 'Variable Actual',
                dataField: 'measure',
                dataType: 'number',
                format: 'decimal',
                width: '57px',
                cellTemplate: function (container, options) {
                    if (options.data.measurementType === 'V') {
                        //container.css('background-color', '#3693F8');
                        container.addClass('ge-blue-background');  //Gets overridden every even row.
                    } else {
                        container.addClass('readonly'); 
                        //container.css('background-color', '#D3D3D3');                        
                    }
                    container[0].innerText = options.data.measure;
                }
            }, {
                caption: 'Pass/Fail',
                dataField: 'attribute',
                lookup: lookups.passfail,
                width: '63px',
                cellTemplate: function (container, options) {
                    if (options.data.measurementType === 'A') {
                        //container.css('background-color', '#3693F8');
                        container.addClass('ge-blue-background');  //Gets overridden every even row.
                    } else {
                        container.addClass('readonly'); 
                        //container.css('background-color', '#D3D3D3');                        
                    }
                    container[0].innerText = options.data.attribute;
                } 
            }, {
                allowEditing: false,
                caption: 'Target',
                cssClass: 'readonly',
                dataField: 'target',
                width: '51px'
            }, {
                allowEditing: false,
                caption: 'Sample Qty',
                cssClass: 'readonly',
                dataField: 'sampleSize',
                width: '57px'
            }, {
                caption: 'Pass Qty',
                dataField: 'measurePassQty',
                width: '57px',
                cellTemplate: function (container, options) {
                    container[0].innerText = options.data.measurePassQty;
                    if (options.data.measurePassQty > 0) {
                        container.css('background-color', '#01FF33');
                    }
                }
            }, {
                caption: 'Fail Qty',
                dataField: 'measureFailQty',
                width: '57px',
                cellTemplate: function (container, options) {
                    container[0].innerText = options.data.measureFailQty;
                    if (options.data.measureFailQty > 0) {
                        container.css('background-color', 'red');
                    }
                }
            }, {
                caption: 'Status',
                dataField: 'operationStatus',
                lookup: lookups.statusCodes,
                width: '66px'
            }, {
                caption: 'Defect Code',
                dataField: 'defectCode',
                lookup: lookups.defectCode,
                width: '66px'
            }, {
                allowEditing: false,
                caption: 'Row Order',
                cssClass: 'readonly',
                dataField: 'rowOrder',
                width: '57px'
            }, {
                allowEditing: false,
                caption: 'Failed Row',
                cssClass: 'readonly',                
                dataField: 'failed',                
                visible: false
            }
        ];
    }
    //mwi 6/6/2016 #31965 - get the nc list information for any open NCs associated to the inspection
    getOpenNcData(ipsn, businessUnit){
        var deferred = this.$q.defer();
        this.dataService.getOpenNcData(ipsn, businessUnit).then(response => {
            deferred.resolve(response.data);
        });
        return deferred.promise;
    }
    //mwi 6/6/2016 #31965 - setup the columns for the CreateNcPrompt popup grid
    getCreateNcPromptColumns(){
        return [
            {
                alignment: "center",
                allowEditing: false,
                caption: 'Serial Number',
                dataField: 'sn'
            }, {
                alignment: "center",
                allowEditing: false,
                caption: 'NC Number',
                dataField: 'ncnumber'
            },{
                alignment: "center",
                allowEditing: false,
                caption: 'NC Summary',
                dataField: 'ncSummary'
            },{
                alignment: "center",
                allowEditing: false,
                caption: 'Status',
                dataField: 'ncStatus'
            }
        ];
    }
    getIpToolUsage(ipsn, critCode){
        return this.dataService.getIpToolUsage(ipsn, critCode).then(result => result.data);
    }
    getIpToolUsageColumns(){
        return [
            {
                alignment: "center",
                allowEditing: false,
                caption: 'Tool Number',
                dataField: 'toolNum'
            }, {
                alignment: "center",
                allowEditing: false,
                caption: 'Description',
                dataField: 'toolNumDesc'
            }
        ];
    }

    static factory(dataService, $q) {
        return new IpDetailService(dataService, $q);
    }
}

IpDetailService.factory.$inject = ['dataService', '$q'];

export default IpDetailService;
