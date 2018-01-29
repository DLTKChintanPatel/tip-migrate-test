'use strict';
import $log from 'hlog';

class caApprovalsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCAApprovalsData(param) {
        return this.dataService.getCAApprovals(param).then(result => result.data);
    }

    markNotApplicable(param){
        return this.dataService.createOrUpdateCaApproval(param).then(result => result.data);
    }

    validateApprovedGrp(param){
        return this.dataService.validateApprovedGrp(param).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    updateApprovalComment(request) {
        return this.dataService.updateCAApprovalComment(request).then(result => result.data);
    }

    sortApprovals(request){
        return this.dataService.sortCaApprovals(request).then(result => result.data);
    }

    getApprovalsGridColumns(lang){
        let columns = [
           {            
               alignment: 'center',
               dataField: 'revision',
               caption: lang.REVISION
           },
           {            
                alignment: 'center',
                dataField: 'presp',
                caption: lang.RESPONSIBLE_APPRO
            },
            {            
                alignment: 'center',
                dataField: 'datetimeAppr',
                caption: lang.DATE_TIME_APPRO
            },
            {            
                alignment: 'center',
                dataField: 'approvedby',
                caption: lang.APPROVED_BY
            },
            {            
                alignment: 'center',
                dataField: 'na',
                caption: lang.N_A,
                dataType: 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.na == 'T')? true: false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue);
                },
                width: '10%'
            },
            {
                alignment: 'center',
                dataField: 'asmntOrder',
                caption: lang.TASK_SEQUENCE,
                sortOrder: 'asc',
                visible: false
            },     

       ];
       return columns;
   }

      static factory(dataService) {
        return new caApprovalsService(dataService);
    }
}

caApprovalsService.factory.$inject = ['dataService'];
export default caApprovalsService;
