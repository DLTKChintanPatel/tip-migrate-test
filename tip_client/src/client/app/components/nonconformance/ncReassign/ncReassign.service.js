/**
 * Created by cmorton on 12/10/15.
 */
'use strict';
import $log from '../../../../hiram-logger.js';

class NcReassignService {

    constructor(dataService) {
        this.dataService = dataService;
    }

    getApprovalGridColumnDefinitions(){
        return [
            {
                alignment: "center",
                dataField: 'approvalGroup',
                caption: 'Approval Group'
            },{
                alignment: "center",
                dataField: 'description',
                caption: 'Description'
            },{
                alignment: "center",
                datafield: 'loginId',
                //dataField: 'escalationEmail',
                caption: 'NC Escalation Email User'
            },{
                alignment: "center",
                dataField: 'businessUnit',
                caption: 'Business Unit'
            }
        ];
    }

    getResultGridColumnDefinitions(){
        return [
            {
                alignment: "center",
                dataField: 'loginId',
                caption: 'Login ID'
            },{
                alignment: "center",
                dataField: 'firstName',
                caption: 'First Name'
            },{
                alignment: "center",
                dataField: 'lastName',
                caption: 'Last Name'
            },{
                alignment: "center",
                dataField: 'phone',
                caption: 'Telephone'
            },{
                alignment: "center",
                dataField: 'email',
                caption: 'Email'
            }
        ];
    }

    getData(queryData){
        return this.dataService.getNonConformanceReassignPersonOrApprovalGroup(queryData).then(result => {
            let data = result.data;
            $log.info('Got ',data);
            if(angular.equals(queryData.searchItem,0)) {
                return data.findPersonResponse;
            }else{
                return data.findApprGrpResponse;
            }
        });
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NcReassignService(dataService);
    }
}
export default NcReassignService;
